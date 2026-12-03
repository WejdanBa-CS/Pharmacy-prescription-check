/* =========================================================
   MediScript — client-side logic
   No backend. Data stays in this browser (localStorage).
   Supports English / Arabic UI switching.
   ========================================================= */

(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // ---------- i18n dictionary ----------
  const STRINGS = {
    en: {
      skip: 'Skip to content',
      brandSub: 'Prescription workspace',
      brandHomeAria: 'MediScript home',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      primaryNav: 'Primary',
      navOverview: 'Overview',
      navSteps: 'Steps',
      navForm: 'Form',
      navPreview: 'Preview',
      localSession: 'Local session',
      eyebrow: 'New prescription',
      heroTitle: 'Patient prescription entry',
      heroCopy:
        'Complete the form on the left. The preview on the right updates as you type and can be printed when ready.',
      statusLabel: 'Status',
      statusDraft: 'Draft',
      statusProgress: 'In progress',
      statusReady: 'Ready to review',
      complete: 'complete',
      hintStart: 'Start by entering patient details',
      hintProgress: 'Complete the details to finish the prescription',
      hintReady: 'All required details are complete',
      stepsNav: 'Prescription creation steps',
      step1Title: 'Patient',
      step1Sub: 'Basic information',
      step2Title: 'Doctor',
      step2Sub: 'Specialization & license',
      step3Title: 'Medications',
      step3Sub: 'Prescribed treatment',
      formAria: 'Prescription form',
      patientHeading: 'Patient details',
      patientSub: 'Enter the patient information accurately.',
      patientName: 'Patient name',
      patientAge: 'Age',
      patientGender: 'Gender',
      recordNumber: 'Medical record number',
      selectGender: 'Select gender',
      genderMale: 'Male',
      genderFemale: 'Female',
      phPatientName: 'e.g. Alex Johnson',
      phAge: 'e.g. 32',
      phRecord: 'e.g. MR-2024-0018',
      errRequired: 'This field is required',
      errAge: 'Enter a valid age (0–130)',
      errGender: 'Select gender',
      errSpec: 'Enter the specialization',
      errDate: 'Select a date',
      okLooksGood: 'Looks good',
      requiredNote: 'Required fields',
      next: 'Next',
      back: 'Back',
      doctorHeading: 'Doctor details',
      doctorSub: 'Add the doctor responsible for this prescription.',
      doctorName: 'Doctor name',
      specialization: 'Specialization',
      licenseNumber: 'License number',
      prescriptionDate: 'Prescription date',
      phDoctor: 'e.g. Dr. Sarah Adams',
      phSpec: 'e.g. Family Medicine',
      phLicense: 'e.g. LIC-45892',
      medsHeading: 'Prescribed medications',
      medsSub: 'Add the medication, dosage, frequency, and duration.',
      addMedGroup: 'Add a medicine',
      medicineName: 'Medicine name',
      dosage: 'Dosage',
      frequency: 'Frequency',
      duration: 'Duration',
      phMedicine: 'e.g. Paracetamol',
      phDosage: '500 mg',
      phFrequency: 'Twice daily',
      phDuration: '7 days',
      addMedicine: '+ Add medicine',
      thMedicine: 'Medicine',
      thDosage: 'Dosage',
      thFrequency: 'Frequency',
      thDuration: 'Duration',
      remove: 'Remove',
      noMeds: 'No medicines added yet',
      savePrescription: 'Save prescription',
      previewAria: 'Live prescription preview',
      previewLabel: 'Prescription preview',
      paperBrandSub: 'Digital medical prescription',
      labelPatient: 'Patient',
      labelAgeGender: 'Age / Gender',
      notSpecified: 'Not specified',
      prescribedMeds: 'Prescribed medications',
      medsPlaceholder: 'Medications will appear here after they are added',
      attendingPhysician: 'Attending physician',
      signature: 'Signature',
      paperFooter: 'This prescription was issued electronically by MediScript',
      clearData: 'Clear data',
      printPrescription: 'Print prescription',
      attachImage: 'Attach prescription image',
      attachHint: 'Optional — PNG or JPG',
      attachedImageAlt: 'Attached prescription image',
      removeImage: 'Remove image',
      footerNote: 'Academic project — Digital prescription system',
      toastMedRemoved: 'Medicine removed',
      toastMedAdded: 'Medicine added successfully',
      toastFillMed: 'Complete the medicine details first',
      toastFillMedHint: 'Please fill medicine name, dosage, frequency, and duration.',
      toastRequired: 'Please complete the required fields',
      toastPatientDoctor: 'Please complete the required patient and doctor fields',
      toastNeedMed: 'Add at least one medicine before saving',
      toastSaving: 'Saving…',
      toastSaved: 'Prescription saved on this device',
      toastCleared: 'Data cleared',
      toastConfirmClear: 'Clear all prescription data?',
      toastPreparing: 'Preparing…',
      toastBadImage: 'Please choose a PNG or JPG image',
      toastImageAttached: 'Prescription image attached',
      toastImageRemoved: 'Image removed',
      toastDemo: 'Demo data loaded (placeholder)',
      progressAria: 'Prescription completion {n} percent',
      removeMedAria: 'Remove {name}',
      pageTitle: 'MediScript | Digital Prescription System',
    },
    ar: {
      skip: 'تخطّي إلى المحتوى',
      brandSub: 'مساحة عمل الوصفات',
      brandHomeAria: 'الصفحة الرئيسية لـ MediScript',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
      primaryNav: 'القائمة الرئيسية',
      navOverview: 'نظرة عامة',
      navSteps: 'الخطوات',
      navForm: 'النموذج',
      navPreview: 'المعاينة',
      localSession: 'جلسة محلية',
      eyebrow: 'وصفة جديدة',
      heroTitle: 'إدخال وصفة المريض',
      heroCopy:
        'أكمل النموذج على اليسار. تتحدث المعاينة على اليمين أثناء الكتابة ويمكن طباعتها عند الجاهزية.',
      statusLabel: 'الحالة',
      statusDraft: 'مسودة',
      statusProgress: 'قيد الإكمال',
      statusReady: 'جاهز للمراجعة',
      complete: 'مكتمل',
      hintStart: 'ابدأ بإدخال بيانات المريض',
      hintProgress: 'أكمل البيانات لإنهاء الوصفة',
      hintReady: 'اكتملت جميع الحقول المطلوبة',
      stepsNav: 'خطوات إنشاء الوصفة',
      step1Title: 'المريض',
      step1Sub: 'المعلومات الأساسية',
      step2Title: 'الطبيب',
      step2Sub: 'التخصص والرخصة',
      step3Title: 'الأدوية',
      step3Sub: 'العلاج الموصوف',
      formAria: 'نموذج الوصفة',
      patientHeading: 'بيانات المريض',
      patientSub: 'أدخل معلومات المريض بدقة.',
      patientName: 'اسم المريض',
      patientAge: 'العمر',
      patientGender: 'الجنس',
      recordNumber: 'رقم السجل الطبي',
      selectGender: 'اختر الجنس',
      genderMale: 'ذكر',
      genderFemale: 'أنثى',
      phPatientName: 'مثال: أحمد العتيبي',
      phAge: 'مثال: 32',
      phRecord: 'مثال: MR-2024-0018',
      errRequired: 'هذا الحقل مطلوب',
      errAge: 'أدخل عمرًا صحيحًا (0–130)',
      errGender: 'اختر الجنس',
      errSpec: 'أدخل التخصص',
      errDate: 'اختر التاريخ',
      okLooksGood: 'يبدو جيدًا',
      requiredNote: 'حقول مطلوبة',
      next: 'التالي',
      back: 'رجوع',
      doctorHeading: 'بيانات الطبيب',
      doctorSub: 'أضف الطبيب المسؤول عن هذه الوصفة.',
      doctorName: 'اسم الطبيب',
      specialization: 'التخصص',
      licenseNumber: 'رقم الرخصة',
      prescriptionDate: 'تاريخ الوصفة',
      phDoctor: 'مثال: د. سارة الأحمد',
      phSpec: 'مثال: طب الأسرة',
      phLicense: 'مثال: LIC-45892',
      medsHeading: 'الأدوية الموصوفة',
      medsSub: 'أضف اسم الدواء والجرعة والتكرار والمدة.',
      addMedGroup: 'إضافة دواء',
      medicineName: 'اسم الدواء',
      dosage: 'الجرعة',
      frequency: 'التكرار',
      duration: 'المدة',
      phMedicine: 'مثال: باراسيتامول',
      phDosage: '500 ملغ',
      phFrequency: 'مرتين يوميًا',
      phDuration: '7 أيام',
      addMedicine: '+ إضافة دواء',
      thMedicine: 'الدواء',
      thDosage: 'الجرعة',
      thFrequency: 'التكرار',
      thDuration: 'المدة',
      remove: 'حذف',
      noMeds: 'لم تتم إضافة أدوية بعد',
      savePrescription: 'حفظ الوصفة',
      previewAria: 'معاينة الوصفة',
      previewLabel: 'معاينة الوصفة',
      paperBrandSub: 'وصفة طبية رقمية',
      labelPatient: 'المريض',
      labelAgeGender: 'العمر / الجنس',
      notSpecified: 'غير محدد',
      prescribedMeds: 'الأدوية الموصوفة',
      medsPlaceholder: 'ستظهر الأدوية هنا بعد إضافتها',
      attendingPhysician: 'الطبيب المعالج',
      signature: 'التوقيع',
      paperFooter: 'صدرت هذه الوصفة إلكترونيًا عبر MediScript',
      clearData: 'مسح البيانات',
      printPrescription: 'طباعة الوصفة',
      attachImage: 'إرفاق صورة الوصفة',
      attachHint: 'اختياري — PNG أو JPG',
      attachedImageAlt: 'صورة الوصفة المرفقة',
      removeImage: 'إزالة الصورة',
      footerNote: 'مشروع أكاديمي — نظام وصفات رقمية',
      toastMedRemoved: 'تمت إزالة الدواء',
      toastMedAdded: 'تمت إضافة الدواء بنجاح',
      toastFillMed: 'أكمل تفاصيل الدواء أولًا',
      toastFillMedHint: 'يرجى تعبئة اسم الدواء والجرعة والتكرار والمدة.',
      toastRequired: 'يرجى إكمال الحقول المطلوبة',
      toastPatientDoctor: 'يرجى إكمال بيانات المريض والطبيب المطلوبة',
      toastNeedMed: 'أضف دواءً واحدًا على الأقل قبل الحفظ',
      toastSaving: 'جاري الحفظ…',
      toastSaved: 'تم حفظ الوصفة على هذا الجهاز',
      toastCleared: 'تم مسح البيانات',
      toastConfirmClear: 'هل تريد مسح كل بيانات الوصفة؟',
      toastPreparing: 'جاري التحضير…',
      toastBadImage: 'يرجى اختيار صورة PNG أو JPG',
      toastImageAttached: 'تم إرفاق صورة الوصفة',
      toastImageRemoved: 'تمت إزالة الصورة',
      toastDemo: 'تم تحميل بيانات تجريبية',
      progressAria: 'اكتمال الوصفة {n} بالمئة',
      removeMedAria: 'إزالة {name}',
      pageTitle: 'MediScript | نظام الوصفات الرقمية',
    },
  };

  let currentLang = localStorage.getItem('mediscriptLang') || 'en';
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

  function t(key) {
    return STRINGS[currentLang]?.[key] || STRINGS.en[key] || key;
  }

  function localeTag() {
    return currentLang === 'ar' ? 'ar-SA' : 'en-US';
  }

  function todayLabelText() {
    return new Date().toLocaleDateString(localeTag(), {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }

  function genderLabel(value) {
    if (value === 'Male') return t('genderMale');
    if (value === 'Female') return t('genderFemale');
    return value || '—';
  }

  function applyLanguage(lang) {
    currentLang = lang === 'ar' ? 'ar' : 'en';
    localStorage.setItem('mediscriptLang', currentLang);

    const html = document.documentElement;
    html.lang = currentLang;
    html.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('pageTitle');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!key) return;
      el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (key) el.setAttribute('aria-label', t(key));
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (key) el.setAttribute('alt', t(key));
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    const toggle = $('navToggle');
    if (toggle && toggle.getAttribute('aria-expanded') !== 'true') {
      toggle.setAttribute('aria-label', t('openMenu'));
    }

    if ($('todayLabel')) $('todayLabel').textContent = todayLabelText();
    displayMedicines();
    updatePreview();
  }

  function showToast(message, type = 'default') {
    const toast = $('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('is-error', 'is-success', 'show');
    if (type === 'error') toast.classList.add('is-error');
    if (type === 'success') toast.classList.add('is-success');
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
        delete label.dataset.original;
      }
    }
  }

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

    const panel = document.querySelector(`.form-panel[data-panel="${step}"]`);
    const firstInput = panel?.querySelector('input, select, button');
    firstInput?.focus({ preventScroll: true });
  }

  function validateField(id) {
    const el = $(id);
    if (!el) return true;
    const field = el.closest('.field');
    if (!field) return true;

    let bad = !String(el.value).trim();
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

  function updatePreview() {
    const patientName = $('patientName').value;
    const doctorName = $('doctorName').value;

    $('previewPatient').textContent = patientName || t('notSpecified');
    $('previewAge').textContent = $('patientAge').value || '—';
    $('previewGender').textContent = genderLabel($('patientGender').value);
    $('previewDoctor').textContent = doctorName || t('notSpecified');
    $('previewSpecialization').textContent = $('specialization').value || '—';
    $('paperRecord').textContent = $('recordNumber').value || '0000';

    const date = $('prescriptionDate').value;
    $('paperDate').textContent = date
      ? new Date(date + 'T00:00:00').toLocaleDateString(localeTag())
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
      area.innerHTML = `<div class="paper-empty">${escapeHtml(t('medsPlaceholder'))}</div>`;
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
      track.setAttribute('aria-label', t('progressAria').replace('{n}', String(score)));
    }

    const pill = $('statusPill');
    pill.classList.remove('is-progress', 'is-ready');
    if (score === 100) {
      pill.textContent = t('statusReady');
      pill.classList.add('is-ready');
      $('progressHint').textContent = t('hintReady');
    } else if (score > 0) {
      pill.textContent = t('statusProgress');
      pill.classList.add('is-progress');
      $('progressHint').textContent = t('hintProgress');
    } else {
      pill.textContent = t('statusDraft');
      $('progressHint').textContent = t('hintStart');
    }
  }

  function displayMedicines() {
    const list = $('medicineList');
    if (!medicines.length) {
      list.innerHTML = `<tr class="empty-row"><td colspan="5">${escapeHtml(t('noMeds'))}</td></tr>`;
    } else {
      list.innerHTML = medicines
        .map(
          (m, i) =>
            `<tr>` +
            `<td><b>${escapeHtml(m.name)}</b></td>` +
            `<td>${escapeHtml(m.dosage)}</td>` +
            `<td>${escapeHtml(m.frequency)}</td>` +
            `<td>${escapeHtml(m.duration)}</td>` +
            `<td><button type="button" class="delete-med" data-index="${i}" aria-label="${escapeHtml(
              t('removeMedAria').replace('{name}', m.name)
            )}">×</button></td>` +
            `</tr>`
        )
        .join('');
    }

    document.querySelectorAll('.delete-med').forEach((btn) => {
      btn.onclick = () => {
        medicines.splice(Number(btn.dataset.index), 1);
        displayMedicines();
        updatePreview();
        showToast(t('toastMedRemoved'), 'success');
      };
    });

    updatePreview();
  }

  function addMedicine() {
    const ids = ['medicineName', 'dosage', 'frequency', 'duration'];
    const values = ids.map((id) => $(id).value.trim());
    const hint = $('medicineHint');

    if (values.some((v) => !v)) {
      if (hint) hint.textContent = t('toastFillMedHint');
      showToast(t('toastFillMed'), 'error');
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
    showToast(t('toastMedAdded'), 'success');
    $('medicineName').focus();
  }

  function save() {
    if (!validatePanel(1) || !validatePanel(2)) {
      showToast(t('toastPatientDoctor'), 'error');
      setStep(!validatePanel(1) ? 1 : 2);
      return;
    }
    if (!medicines.length) {
      showToast(t('toastNeedMed'), 'error');
      setStep(3);
      return;
    }

    const btn = $('saveBtn');
    setButtonLoading(btn, true, t('toastSaving'));

    setTimeout(() => {
      const data = {
        fields: Object.fromEntries(fields.map((id) => [id, $(id).value])),
        medicines,
        savedAt: new Date().toISOString(),
      };
      localStorage.setItem('mediscriptPrescription', JSON.stringify(data));
      updatePreview();
      setButtonLoading(btn, false);
      showToast(t('toastSaved'), 'success');
    }, 650);
  }

  function load() {
    const saved = localStorage.getItem('mediscriptPrescription');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        fields.forEach((id) => {
          if ($(id)) $(id).value = data.fields?.[id] || '';
        });
        medicines = Array.isArray(data.medicines) ? data.medicines : [];
      } catch (err) {
        console.warn('Could not load saved prescription', err);
      }
    }

    if (!$('prescriptionDate').value) {
      $('prescriptionDate').value = new Date().toISOString().slice(0, 10);
    }

    required.forEach((id) => {
      if ($(id)?.value.trim()) validateField(id);
    });
  }

  function clearAll() {
    if (!confirm(t('toastConfirmClear'))) return;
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
    showToast(t('toastCleared'), 'success');
  }

  function printPrescription() {
    const btn = $('printBtn');
    setButtonLoading(btn, true, t('toastPreparing'));
    updatePreview();
    setTimeout(() => {
      setButtonLoading(btn, false);
      window.print();
    }, 400);
  }

  function setupLanguageSwitch() {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
    });
  }

  function setupNavigation() {
    const toggle = $('navToggle');
    const nav = $('mainNav');
    const topbar = $('topbar');

    function closeMenu() {
      if (!nav || !toggle) return;
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', t('openMenu'));
    }

    function openMenu() {
      if (!nav || !toggle) return;
      nav.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', t('closeMenu'));
    }

    toggle?.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      if (open) closeMenu();
      else openMenu();
    });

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

    const sectionIds = ['hero', 'steps', 'workspace', 'previewColumn'];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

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

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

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

  function setupImageUpload() {
    $('prescriptionImage')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;

      if (!/^image\/(png|jpe?g)$/i.test(file.type)) {
        showToast(t('toastBadImage'), 'error');
        e.target.value = '';
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        $('imagePreview').classList.remove('hidden');
        $('imagePreview').querySelector('img').src = reader.result;
        showToast(t('toastImageAttached'), 'success');
      };
      reader.readAsDataURL(file);
    });

    $('removeImage')?.addEventListener('click', () => {
      $('prescriptionImage').value = '';
      $('imagePreview').classList.add('hidden');
      showToast(t('toastImageRemoved'), 'success');
    });
  }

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
        if (validatePanel(currentStep)) setStep(Number(btn.dataset.next));
        else showToast(t('toastRequired'), 'error');
      });
    });

    document.querySelectorAll('.prev-btn').forEach((btn) => {
      btn.addEventListener('click', () => setStep(Number(btn.dataset.prev)));
    });

    document.querySelectorAll('.step').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = Number(btn.dataset.step);
        if (target === currentStep) return;
        if (target > currentStep) {
          for (let s = 1; s < target; s += 1) {
            if (!validatePanel(s)) {
              setStep(s);
              showToast(t('toastRequired'), 'error');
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

  document.addEventListener('DOMContentLoaded', () => {
    bindEvents();
    setupLanguageSwitch();
    setupNavigation();
    setupReveal();
    setupImageUpload();
    load();
    applyLanguage(currentLang);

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
        showToast(t('toastDemo'), 'success');
      },
      clear: clearAll,
    };
  });
})();
