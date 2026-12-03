/* =========================================================
   MediScript — client-side logic
   No backend. Data stays in this browser (localStorage).
   ========================================================= */

(() => {
  'use strict';

  // ---------- Helpers ----------
  const $ = (id) => document.getElementById(id);

  /** Escape text before inserting into HTML (prevents XSS). */
  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function todayLabelText() {
    return new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }

  function showToast(message, type = 'default') {
    const toast = $('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('is-error', 'is-success', 'show');
    if (type === 'error') toast.classList.add('is-error');
    if (type === 'success') toast.classList.add('is-success');
    // Force reflow so the show animation restarts
    void toast.offsetWidth;
    toast.classList.add('show');
    clearTimeout(window.toastTimer);
    window.toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  function setButtonLoading(btn, isLoading, loadingText) {
    if (!btn) return;
    btn.classList.toggle('is-loading', isLoading);
    btn.disabled = isLoading;
    const label = btn.querySelector('.btn-label');
    if (label) {
      if (isLoading) {
        label.dataset.original = label.dataset.original || label.textContent;
        if (loadingText) label.textContent = loadingText;
      } else if (label.dataset.original) {
        label.textContent = label.dataset.original;
      }
    }
  }

  // ---------- State ----------
  let medicines = [];
  let currentStep = 1;

  const fields = [
    'patientName',
    'patientAge',
    'patientGender',
    'recordNumber',
    'doctorName',
    'specialization',
    'licenseNumber',
    'prescriptionDate',
  ];

  const required = [
    'patientName',
    'patientAge',
    'patientGender',
    'doctorName',
    'specialization',
    'prescriptionDate',
  ];

  // PLACEHOLDER demo data (for teammates / demos only — not real patients)
  const PLACEHOLDER_DEMO = {
    patientName: 'Alex Johnson',
    patientAge: '32',
    patientGender: 'Female',
    recordNumber: 'MR-2024-0018',
    doctorName: 'Dr. Sarah Adams',
    specialization: 'Family Medicine',
    licenseNumber: 'LIC-45892',
  };

  // ---------- Step navigation ----------
  function setStep(step) {
    currentStep = step;

    document.querySelectorAll('.form-panel').forEach((panel) => {
      panel.classList.toggle('hidden', Number(panel.dataset.panel) !== step);
    });

    document.querySelectorAll('.step').forEach((btn) => {
      const n = Number(btn.dataset.step);
      btn.classList.toggle('active', n === step);
      btn.classList.toggle('done', n < step);
      if (n === step) btn.setAttribute('aria-current', 'step');
      else btn.removeAttribute('aria-current');
    });

    const formColumn = document.querySelector('.form-column');
    if (formColumn) {
      const top = formColumn.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top, behavior: 'smooth' });
    }

    // Focus first input in the new panel for keyboard users
    const panel = document.querySelector(`.form-panel[data-panel="${step}"]`);
    const firstInput = panel?.querySelector('input, select, button');
    firstInput?.focus({ preventScroll: true });
  }

  // ---------- Validation ----------
  function validateField(id) {
    const el = $(id);
    if (!el) return true;
    const field = el.closest('.field');
    if (!field) return true;

    let bad = !String(el.value).trim();

    // Extra rule for age
    if (id === 'patientAge' && !bad) {
      const age = Number(el.value);
      bad = Number.isNaN(age) || age < 0 || age > 130;
    }

    field.classList.toggle('invalid', bad);
    field.classList.toggle('valid', !bad && required.includes(id));
    return !bad;
  }

  function validatePanel(step) {
    const ids =
      step === 1
        ? ['patientName', 'patientAge', 'patientGender']
        : step === 2
          ? ['doctorName', 'specialization', 'prescriptionDate']
          : [];

    let valid = true;
    ids.forEach((id) => {
      if (!validateField(id)) valid = false;
    });
    return valid;
  }

  // ---------- Preview + progress ----------
  function updatePreview() {
    $('previewPatient').textContent = $('patientName').value || 'Not specified';
    $('previewAge').textContent = $('patientAge').value || '—';
    $('previewGender').textContent = $('patientGender').value || '—';
    $('previewDoctor').textContent = $('doctorName').value || 'Not specified';
    $('previewSpecialization').textContent = $('specialization').value || '—';
    $('paperRecord').textContent = $('recordNumber').value || '0000';

    const date = $('prescriptionDate').value;
    $('paperDate').textContent = date
      ? new Date(date + 'T00:00:00').toLocaleDateString('en-US')
      : '—';

    const area = $('previewMedicines');
    if (medicines.length) {
      area.innerHTML = medicines
        .map(
          (m) =>
            `<div class="preview-medicine"><b>${escapeHtml(m.name)}</b>` +
            `<span>${escapeHtml(m.dosage)} · ${escapeHtml(m.frequency)}<br>${escapeHtml(m.duration)}</span></div>`
        )
        .join('');
    } else {
      area.innerHTML =
        '<div class="paper-empty">Medications will appear here after they are added</div>';
    }

    updateProgress();
  }

  function updateProgress() {
    const filled = required.filter((id) => $(id)?.value.trim()).length;
    let score = Math.round((filled / required.length) * 75) + (medicines.length ? 25 : 0);
    score = Math.min(score, 100);

    $('progressValue').textContent = score + '%';
    const fill = $('progressFill');
    if (fill) fill.style.width = score + '%';
    const track = $('progressRing');
    if (track) {
      track.setAttribute('aria-valuenow', String(score));
      track.setAttribute('aria-label', `Prescription completion ${score} percent`);
    }

    const pill = $('statusPill');
    pill.classList.remove('is-progress', 'is-ready');
    if (score === 100) {
      pill.textContent = 'Ready to review';
      pill.classList.add('is-ready');
      $('progressHint').textContent = 'All required details are complete';
    } else if (score > 0) {
      pill.textContent = 'In progress';
      pill.classList.add('is-progress');
      $('progressHint').textContent = 'Complete the details to finish the prescription';
    } else {
      pill.textContent = 'Draft';
      $('progressHint').textContent = 'Start by entering patient details';
    }
  }

  // ---------- Medicines ----------
  function displayMedicines() {
    const list = $('medicineList');
    if (!medicines.length) {
      list.innerHTML =
        '<tr class="empty-row"><td colspan="5">No medicines added yet</td></tr>';
    } else {
      list.innerHTML = medicines
        .map(
          (m, i) =>
            `<tr>` +
            `<td><b>${escapeHtml(m.name)}</b></td>` +
            `<td>${escapeHtml(m.dosage)}</td>` +
            `<td>${escapeHtml(m.frequency)}</td>` +
            `<td>${escapeHtml(m.duration)}</td>` +
            `<td><button type="button" class="delete-med" data-index="${i}" aria-label="Remove ${escapeHtml(m.name)}">×</button></td>` +
            `</tr>`
        )
        .join('');
    }

    document.querySelectorAll('.delete-med').forEach((btn) => {
      btn.onclick = () => {
        medicines.splice(Number(btn.dataset.index), 1);
        displayMedicines();
        updatePreview();
        showToast('Medicine removed', 'success');
      };
    });

    updatePreview();
  }

  function addMedicine() {
    const ids = ['medicineName', 'dosage', 'frequency', 'duration'];
    const values = ids.map((id) => $(id).value.trim());
    const hint = $('medicineHint');

    if (values.some((v) => !v)) {
      if (hint) hint.textContent = 'Please fill medicine name, dosage, frequency, and duration.';
      showToast('Complete the medicine details first', 'error');
      return;
    }

    if (hint) hint.textContent = '';
    medicines.push({
      name: values[0],
      dosage: values[1],
      frequency: values[2],
      duration: values[3],
    });
    ids.forEach((id) => ($(id).value = ''));
    displayMedicines();
    showToast('Medicine added successfully', 'success');
    $('medicineName').focus();
  }

  // ---------- Save / load / clear ----------
  function save() {
    // Require at least patient + doctor panels before saving
    if (!validatePanel(1) || !validatePanel(2)) {
      showToast('Please complete the required patient and doctor fields', 'error');
      setStep(!validatePanel(1) ? 1 : 2);
      return;
    }
    if (!medicines.length) {
      showToast('Add at least one medicine before saving', 'error');
      setStep(3);
      return;
    }

    const btn = $('saveBtn');
    setButtonLoading(btn, true, 'Saving…');

    // Fake short delay so the loading state is visible (no real backend)
    setTimeout(() => {
      const data = {
        fields: Object.fromEntries(fields.map((id) => [id, $(id).value])),
        medicines,
        savedAt: new Date().toISOString(),
      };
      localStorage.setItem('mediscriptPrescription', JSON.stringify(data));
      updatePreview();
      setButtonLoading(btn, false);
      showToast('Prescription saved on this device', 'success');
    }, 650);
  }

  function load() {
    // Fill today's date label (was missing in HTML before — caused a crash)
    if ($('todayLabel')) {
      $('todayLabel').textContent = todayLabelText();
    }

    const saved = localStorage.getItem('mediscriptPrescription');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        fields.forEach((id) => {
          if ($(id)) $(id).value = data.fields?.[id] || '';
        });
        medicines = Array.isArray(data.medicines) ? data.medicines : [];
        displayMedicines();
      } catch (err) {
        console.warn('Could not load saved prescription', err);
      }
    }

    if (!$('prescriptionDate').value) {
      $('prescriptionDate').value = new Date().toISOString().slice(0, 10);
    }

    // Mark already-filled required fields as valid on load
    required.forEach((id) => {
      if ($(id)?.value.trim()) validateField(id);
    });

    updatePreview();
  }

  function clearAll() {
    if (!confirm('Clear all prescription data?')) return;
    fields.forEach((id) => {
      if ($(id)) $(id).value = '';
      $(id)?.closest('.field')?.classList.remove('invalid', 'valid');
    });
    medicines = [];
    localStorage.removeItem('mediscriptPrescription');
    $('prescriptionImage').value = '';
    $('imagePreview').classList.add('hidden');
    if ($('medicineHint')) $('medicineHint').textContent = '';
    displayMedicines();
    setStep(1);
    if (!$('prescriptionDate').value) {
      $('prescriptionDate').value = new Date().toISOString().slice(0, 10);
    }
    updatePreview();
    showToast('Data cleared', 'success');
  }

  function printPrescription() {
    const btn = $('printBtn');
    setButtonLoading(btn, true, 'Preparing…');
    updatePreview();
    setTimeout(() => {
      setButtonLoading(btn, false);
      window.print();
    }, 400);
  }

  // ---------- Mobile menu + smooth scroll + active section ----------
  function setupNavigation() {
    const toggle = $('navToggle');
    const nav = $('mainNav');
    const topbar = $('topbar');

    function closeMenu() {
      if (!nav || !toggle) return;
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
    }

    function openMenu() {
      if (!nav || !toggle) return;
      nav.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close menu');
    }

    toggle?.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      if (open) closeMenu();
      else openMenu();
    });

    // Smooth scroll for in-page nav links
    document.querySelectorAll('.nav-link, .brand-lockup').forEach((link) => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (!href || !href.startsWith('#')) return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        const y = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: y, behavior: 'smooth' });
        closeMenu();
      });
    });

    // Highlight active section while scrolling
    const sectionIds = ['hero', 'steps', 'workspace', 'previewColumn'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    function updateActiveNav() {
      const scrollPos = window.scrollY + 120;
      let current = sectionIds[0];
      sections.forEach((sec) => {
        if (sec.offsetTop <= scrollPos) current = sec.id;
      });
      document.querySelectorAll('.nav-link').forEach((link) => {
        link.classList.toggle('active', link.dataset.section === current);
      });
      topbar?.classList.toggle('is-scrolled', window.scrollY > 8);
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();

    // Close menu on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  // ---------- Scroll reveal (IntersectionObserver) ----------
  function setupReveal() {
    const items = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  // ---------- Image upload ----------
  function setupImageUpload() {
    $('prescriptionImage')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;

      if (!/^image\/(png|jpe?g)$/i.test(file.type)) {
        showToast('Please choose a PNG or JPG image', 'error');
        e.target.value = '';
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        $('imagePreview').classList.remove('hidden');
        $('imagePreview').querySelector('img').src = reader.result;
        showToast('Prescription image attached', 'success');
      };
      reader.readAsDataURL(file);
    });

    $('removeImage')?.addEventListener('click', () => {
      $('prescriptionImage').value = '';
      $('imagePreview').classList.add('hidden');
      showToast('Image removed', 'success');
    });
  }

  // ---------- Wire up events ----------
  function bindEvents() {
    document.querySelectorAll('input, select').forEach((el) => {
      el.addEventListener('input', () => {
        const field = el.closest('.field');
        field?.classList.remove('invalid');
        if (required.includes(el.id) && el.value.trim()) validateField(el.id);
        else field?.classList.remove('valid');
        updatePreview();
      });
      el.addEventListener('change', () => {
        if (required.includes(el.id)) validateField(el.id);
        updatePreview();
      });
      el.addEventListener('blur', () => {
        if (required.includes(el.id) && el.value.trim()) validateField(el.id);
      });
    });

    document.querySelectorAll('.next-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (validatePanel(currentStep)) {
          setStep(Number(btn.dataset.next));
        } else {
          showToast('Please complete the required fields', 'error');
        }
      });
    });

    document.querySelectorAll('.prev-btn').forEach((btn) => {
      btn.addEventListener('click', () => setStep(Number(btn.dataset.prev)));
    });

    // Allow clicking stepper circles to jump (validate before going forward)
    document.querySelectorAll('.step').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = Number(btn.dataset.step);
        if (target === currentStep) return;
        if (target > currentStep) {
          // Must pass every panel before the target
          for (let s = 1; s < target; s += 1) {
            if (!validatePanel(s)) {
              setStep(s);
              showToast('Please complete the required fields', 'error');
              return;
            }
          }
        }
        setStep(target);
      });
    });

    $('addMedicineBtn')?.addEventListener('click', addMedicine);
    $('saveBtn')?.addEventListener('click', save);
    $('clearBtn')?.addEventListener('click', clearAll);
    $('printBtn')?.addEventListener('click', printPrescription);

    // Enter key on medicine fields adds a row
    document.addEventListener('keydown', (e) => {
      if (
        e.key === 'Enter' &&
        ['INPUT', 'SELECT'].includes(document.activeElement?.tagName) &&
        currentStep === 3
      ) {
        e.preventDefault();
        addMedicine();
      }
    });
  }

  // ---------- Boot ----------
  document.addEventListener('DOMContentLoaded', () => {
    bindEvents();
    setupNavigation();
    setupReveal();
    setupImageUpload();
    load();

    // Optional: expose placeholder demo for teammates in the console
    // Usage: MediScriptDemo.fill()  or  MediScriptDemo.clear()
    window.MediScriptDemo = {
      fills() {
        Object.entries(PLACEHOLDER_DEMO).forEach(([id, value]) => {
          if ($(id)) $(id).value = value;
        });
        if (!medicines.length) {
          medicines = [
            {
              name: 'Paracetamol',
              dosage: '500 mg',
              frequency: 'Twice daily',
              duration: '7 days',
            },
          ];
        }
        required.forEach(validateField);
        displayMedicines();
        updatePreview();
        showToast('Demo data loaded (placeholder)', 'success');
      },
      clear: clearAll,
    };
  });
})();
