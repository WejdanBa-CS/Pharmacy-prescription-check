/* =========================================================
   MediScript — client-side logic
   Client-side UI. Persistence can be replaced with a backend later.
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
      navHome: 'Home',
      navOverview: 'Overview',
      navPrescription: 'Prescription',
      navAccount: 'Account',
      navHow: 'How it works',
      navFeatures: 'Features',
      navSteps: 'Steps',
      navForm: 'Form',
      navPreview: 'Preview',
      localSession: 'Academic project',
      homePageTitle: 'MediScript | Home',
      homeEyebrow: 'King Khalid University · Academic prototype',
      homeLead:
        'A clear digital workspace for writing prescriptions, previewing them live, and keeping a personal medicine record.',
      homeCtaRx: 'Create a prescription',
      homeCtaAccount: 'Open my account',
      homeNote: 'Educational prototype — not for real patient care.',
      homeVisualLabel: 'Digital prescription',
      homeVisualTitle: 'Patient · Doctor · Medicines',
      homeVisualSub: 'Live preview · Print · Medicine log',
      howEyebrow: 'Workflow',
      howTitle: 'How MediScript works',
      howCopy:
        'Four simple steps from patient details to a printable prescription and a personal medicine log.',
      how1Title: 'Enter patient details',
      how1Copy: 'Add the patient name, age, gender, and optional medical record number.',
      how2Title: 'Add doctor information',
      how2Copy: 'Record the attending physician, specialization, and prescription date.',
      how3Title: 'List medicines',
      how3Copy: 'Add each medicine with dosage, frequency, and duration. The preview updates as you type.',
      how4Title: 'Save, print, and track',
      how4Copy: 'Save the prescription, print it when ready, and review medicines in your account history.',
      featEyebrow: 'Capabilities',
      featTitle: 'What you can do',
      featCopy: 'Clear forms, bilingual interface, and a guided prescription workflow.',
      feat1Title: 'Guided prescription form',
      feat1Copy: 'Three-step entry for patient, doctor, and medicines with inline validation.',
      feat2Title: 'Live prescription preview',
      feat2Copy: 'See a printable paper layout update instantly while you fill the form.',
      feat3Title: 'Personal medicine history',
      feat3Copy: 'Saved prescriptions sync into your account log. Add, pause, or remove medicines.',
      feat4Title: 'English & Arabic',
      feat4Copy: 'Switch language anytime. Arabic uses a full right-to-left layout.',
      feat5Title: 'Print-ready output',
      feat5Copy: 'Generate a clean prescription layout ready to print for review or demos.',
      feat6Title: 'Optional image attach',
      feat6Copy: 'Attach a PNG or JPG prescription image next to the digital preview for demos.',
      ctaBandTitle: 'Ready to start?',
      ctaBandCopy: 'Open the prescription workspace or review medicines in your account.',
      accountEyebrow: 'User account',
      accountTitle: 'My medicine record',
      accountCopy:
        'Review your profile and keep a personal log of medicines you take. Saved prescriptions are added here automatically.',
      medSummary: 'Medicine summary',
      activeMeds: 'Active',
      totalMeds: 'Total logged',
      accountHint: 'No medicines logged yet',
      accountHintActive: 'You have active medicines in your record',
      profileHeading: 'Profile',
      profileSub: 'Basic account details for your MediScript profile.',
      userFullName: 'Full name',
      userEmail: 'Email',
      userPhone: 'Phone',
      userAllergies: 'Known allergies',
      phUserName: 'e.g. Alex Johnson',
      phUserEmail: 'e.g. alex@email.com',
      phUserPhone: 'e.g. 05xxxxxxxx',
      phAllergies: 'e.g. Penicillin',
      profileNote: 'Educational prototype profile',
      saveProfile: 'Save profile',
      addToLogHeading: 'Add to my medicines',
      addToLogSub: 'Log a medicine you currently take, even without a new prescription.',
      startedAt: 'Started on',
      goCreateRx: 'Create a prescription',
      addToLog: 'Add to log',
      medLogHeading: 'Medicine history',
      medLogSub: 'All medicines linked to this account, including those saved from prescriptions.',
      filterAria: 'Filter medicine history',
      filterAll: 'All',
      filterActive: 'Active',
      filterStopped: 'Stopped',
      loadDemoMeds: 'Load sample medicines',
      thStarted: 'Started',
      thSource: 'Source',
      thStatus: 'Status',
      actions: 'Actions',
      emptyLog: 'No medicines in your account yet',
      statusActive: 'Active',
      statusStopped: 'Stopped',
      sourcePrescription: 'Prescription',
      sourceManual: 'Manual',
      actionStop: 'Mark stopped',
      actionResume: 'Mark active',
      actionRemove: 'Remove',
      toastProfileSaved: 'Profile saved',
      toastLogAdded: 'Medicine added to your account',
      toastLogUpdated: 'Medicine log updated',
      toastLogRemoved: 'Medicine removed from history',
      toastNeedLogName: 'Enter a medicine name',
      toastDemoMeds: 'Sample medicines loaded',
      accountPageTitle: 'MediScript | Account',
      eyebrow: 'New prescription',
      heroTitle: 'Patient prescription entry',
      heroCopy:
        'Complete the form step by step. The live preview updates as you type and can be printed when ready.',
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
      step2Sub: 'Specialization & date',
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
      prescriptionDate: 'Prescription date',
      phDoctor: 'e.g. Dr. Sarah Adams',
      phSpec: 'e.g. Family Medicine',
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
      toastSaved: 'Prescription saved',
      toastCleared: 'Data cleared',
      toastConfirmClear: 'Clear all prescription data?',
      toastPreparing: 'Preparing…',
      toastBadImage: 'Please choose a PNG or JPG image',
      toastImageAttached: 'Prescription image attached',
      toastImageRemoved: 'Image removed',
      toastDemo: 'Demo data loaded (placeholder)',
      progressAria: 'Prescription completion {n} percent',
      removeMedAria: 'Remove {name}',
      pageTitle: 'MediScript | Prescription',
    },
    ar: {
      skip: 'تخطّي إلى المحتوى',
      brandSub: 'مساحة عمل الوصفات',
      brandHomeAria: 'الصفحة الرئيسية لـ MediScript',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
      primaryNav: 'القائمة الرئيسية',
      navHome: 'الرئيسية',
      navOverview: 'نظرة عامة',
      navPrescription: 'الوصفة',
      navAccount: 'الحساب',
      navHow: 'طريقة العمل',
      navFeatures: 'المميزات',
      navSteps: 'الخطوات',
      navForm: 'النموذج',
      navPreview: 'المعاينة',
      localSession: 'مشروع أكاديمي',
      homePageTitle: 'MediScript | الرئيسية',
      homeEyebrow: 'جامعة الملك خالد · نموذج أكاديمي',
      homeLead:
        'مساحة عمل رقمية واضحة لكتابة الوصفات ومعاينتها مباشرة والاحتفاظ بسجل شخصي للأدوية.',
      homeCtaRx: 'إنشاء وصفة',
      homeCtaAccount: 'فتح حسابي',
      homeNote: 'نموذج تعليمي — غير مخصص للرعاية الطبية الفعلية.',
      homeVisualLabel: 'وصفة طبية رقمية',
      homeVisualTitle: 'مريض · طبيب · أدوية',
      homeVisualSub: 'معاينة مباشرة · طباعة · سجل أدوية',
      howEyebrow: 'سير العمل',
      howTitle: 'كيف يعمل MediScript',
      howCopy: 'أربع خطوات بسيطة من بيانات المريض إلى وصفة قابلة للطباعة وسجل أدوية شخصي.',
      how1Title: 'إدخال بيانات المريض',
      how1Copy: 'أضف اسم المريض والعمر والجنس ورقم السجل الطبي اختياريًا.',
      how2Title: 'إضافة بيانات الطبيب',
      how2Copy: 'سجّل الطبيب المعالج والتخصص وتاريخ الوصفة.',
      how3Title: 'قائمة الأدوية',
      how3Copy: 'أضف كل دواء مع الجرعة والتكرار والمدة. تتحدث المعاينة أثناء الكتابة.',
      how4Title: 'حفظ وطباعة ومتابعة',
      how4Copy: 'احفظ الوصفة، اطبعها عند الجاهزية، وراجع الأدوية في سجل حسابك.',
      featEyebrow: 'القدرات',
      featTitle: 'ماذا يمكنك أن تفعل',
      featCopy: 'نماذج واضحة وواجهة ثنائية اللغة وسير عمل موجّه لإنشاء الوصفات.',
      feat1Title: 'نموذج وصفة موجّه',
      feat1Copy: 'إدخال بثلاث خطوات للمريض والطبيب والأدوية مع تحقق فوري من الحقول.',
      feat2Title: 'معاينة مباشرة للوصفة',
      feat2Copy: 'شاهد تخطيط الورقة القابل للطباعة يتحدث فورًا أثناء تعبئة النموذج.',
      feat3Title: 'سجل أدوية شخصي',
      feat3Copy: 'الوصفات المحفوظة تُضاف لسجل الحساب. أضف أو أوقف أو احذف الأدوية.',
      feat4Title: 'العربية والإنجليزية',
      feat4Copy: 'بدّل اللغة في أي وقت. العربية تستخدم تخطيطًا كاملًا من اليمين لليسار.',
      feat5Title: 'إخراج جاهز للطباعة',
      feat5Copy: 'أنشئ تخطيط وصفة واضحًا جاهزًا للطباعة للمراجعة أو العروض.',
      feat6Title: 'إرفاق صورة اختياري',
      feat6Copy: 'أرفق صورة وصفة PNG أو JPG بجانب المعاينة الرقمية للعروض التوضيحية.',
      ctaBandTitle: 'جاهز للبدء؟',
      ctaBandCopy: 'افتح مساحة عمل الوصفة أو راجع الأدوية في حسابك.',
      accountEyebrow: 'حساب المستخدم',
      accountTitle: 'سجل أدويتي',
      accountCopy:
        'راجع ملفك الشخصي واحتفظ بسجل للأدوية التي تتناولها. تُضاف الوصفات المحفوظة إلى هذا السجل تلقائيًا.',
      medSummary: 'ملخص الأدوية',
      activeMeds: 'نشطة',
      totalMeds: 'إجمالي المسجّل',
      accountHint: 'لا توجد أدوية مسجّلة بعد',
      accountHintActive: 'لديك أدوية نشطة في سجلك',
      profileHeading: 'الملف الشخصي',
      profileSub: 'بيانات الحساب الأساسية لملفك في MediScript.',
      userFullName: 'الاسم الكامل',
      userEmail: 'البريد الإلكتروني',
      userPhone: 'الجوال',
      userAllergies: 'الحساسية المعروفة',
      phUserName: 'مثال: أحمد العتيبي',
      phUserEmail: 'مثال: ahmed@email.com',
      phUserPhone: 'مثال: 05xxxxxxxx',
      phAllergies: 'مثال: البنسلين',
      profileNote: 'ملف تعليمي ضمن النموذج الأكاديمي',
      saveProfile: 'حفظ الملف',
      addToLogHeading: 'إضافة إلى أدويتي',
      addToLogSub: 'سجّل دواءً تتناوله حاليًا حتى بدون وصفة جديدة.',
      startedAt: 'تاريخ البدء',
      goCreateRx: 'إنشاء وصفة',
      addToLog: 'إضافة للسجل',
      medLogHeading: 'سجل الأدوية',
      medLogSub: 'جميع الأدوية المرتبطة بهذا الحساب، بما فيها المحفوظة من الوصفات.',
      filterAria: 'تصفية سجل الأدوية',
      filterAll: 'الكل',
      filterActive: 'نشطة',
      filterStopped: 'موقوفة',
      loadDemoMeds: 'تحميل أدوية تجريبية',
      thStarted: 'البدء',
      thSource: 'المصدر',
      thStatus: 'الحالة',
      actions: 'إجراءات',
      emptyLog: 'لا توجد أدوية في حسابك بعد',
      statusActive: 'نشط',
      statusStopped: 'موقوف',
      sourcePrescription: 'وصفة',
      sourceManual: 'يدوي',
      actionStop: 'تعليم كـ موقوف',
      actionResume: 'تعيين كـ نشط',
      actionRemove: 'حذف',
      toastProfileSaved: 'تم حفظ الملف',
      toastLogAdded: 'تمت إضافة الدواء إلى حسابك',
      toastLogUpdated: 'تم تحديث سجل الأدوية',
      toastLogRemoved: 'تم حذف الدواء من السجل',
      toastNeedLogName: 'أدخل اسم الدواء',
      toastDemoMeds: 'تم تحميل أدوية تجريبية',
      accountPageTitle: 'MediScript | الحساب',
      eyebrow: 'وصفة جديدة',
      heroTitle: 'إدخال وصفة المريض',
      heroCopy:
        'أكمل النموذج خطوة بخطوة. تتحدث المعاينة المباشرة أثناء الكتابة ويمكن طباعتها عند الجاهزية.',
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
      step2Sub: 'التخصص والتاريخ',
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
      prescriptionDate: 'تاريخ الوصفة',
      phDoctor: 'مثال: د. سارة الأحمد',
      phSpec: 'مثال: طب الأسرة',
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
      toastSaved: 'تم حفظ الوصفة',
      toastCleared: 'تم مسح البيانات',
      toastConfirmClear: 'هل تريد مسح كل بيانات الوصفة؟',
      toastPreparing: 'جاري التحضير…',
      toastBadImage: 'يرجى اختيار صورة PNG أو JPG',
      toastImageAttached: 'تم إرفاق صورة الوصفة',
      toastImageRemoved: 'تمت إزالة الصورة',
      toastDemo: 'تم تحميل بيانات تجريبية',
      progressAria: 'اكتمال الوصفة {n} بالمئة',
      removeMedAria: 'إزالة {name}',
      pageTitle: 'MediScript | الوصفة',
    },
  };

  const USER_KEY = 'mediscriptUser';
  const LOG_KEY = 'mediscriptMedicineLog';
  const page = document.body?.dataset?.page || 'prescription';

  let currentLang = localStorage.getItem('mediscriptLang') || 'en';
  let medicines = [];
  let currentStep = 1;
  let medicineLog = [];
  let logFilter = 'all';

  // PLACEHOLDER sample medicines for the account page demo
  const PLACEHOLDER_MED_LOG = [
    {
      id: 'demo-1',
      name: 'Metformin',
      dosage: '500 mg',
      frequency: 'Twice daily',
      duration: 'Ongoing',
      startedAt: '2024-01-12',
      status: 'active',
      source: 'manual',
    },
    {
      id: 'demo-2',
      name: 'Atorvastatin',
      dosage: '20 mg',
      frequency: 'Once daily',
      duration: 'Ongoing',
      startedAt: '2024-03-02',
      status: 'active',
      source: 'prescription',
    },
    {
      id: 'demo-3',
      name: 'Amoxicillin',
      dosage: '500 mg',
      frequency: 'Three times daily',
      duration: '7 days',
      startedAt: '2023-11-18',
      status: 'stopped',
      source: 'prescription',
    },
  ];

  const fields = [
    'patientName',
    'patientAge',
    'patientGender',
    'recordNumber',
    'doctorName',
    'specialization',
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
    if (page === 'account') document.title = t('accountPageTitle');
    else if (page === 'home') document.title = t('homePageTitle');
    else document.title = t('pageTitle');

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
    if (page === 'account') {
      renderMedicineLog();
      updateAccountSummary();
    } else if (page === 'prescription') {
      displayMedicines();
      updatePreview();
    }
  }

  function uid() {
    return 'med-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
  }

  function loadMedicineLog() {
    try {
      const raw = localStorage.getItem(LOG_KEY);
      medicineLog = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(medicineLog)) medicineLog = [];
    } catch (err) {
      medicineLog = [];
    }
  }

  function saveMedicineLog() {
    localStorage.setItem(LOG_KEY, JSON.stringify(medicineLog));
  }

  function loadUserProfile() {
    try {
      return JSON.parse(localStorage.getItem(USER_KEY) || '{}') || {};
    } catch (err) {
      return {};
    }
  }

  function saveUserProfile(profile) {
    localStorage.setItem(USER_KEY, JSON.stringify(profile));
  }

  /** Merge prescription medicines into the account medicine history. */
  function mergePrescriptionIntoLog(rxMedicines, meta = {}) {
    loadMedicineLog();
    const startedAt = meta.date || new Date().toISOString().slice(0, 10);

    rxMedicines.forEach((med) => {
      const name = String(med.name || '').trim();
      if (!name) return;
      const existing = medicineLog.find(
        (item) => item.name.toLowerCase() === name.toLowerCase() && item.status === 'active'
      );
      if (existing) {
        existing.dosage = med.dosage || existing.dosage;
        existing.frequency = med.frequency || existing.frequency;
        existing.duration = med.duration || existing.duration;
        existing.source = 'prescription';
      } else {
        medicineLog.unshift({
          id: uid(),
          name,
          dosage: med.dosage || '',
          frequency: med.frequency || '',
          duration: med.duration || '',
          startedAt,
          status: 'active',
          source: 'prescription',
        });
      }
    });

    saveMedicineLog();

    // Sync patient name into profile when empty
    const profile = loadUserProfile();
    if (meta.patientName && !profile.fullName) {
      profile.fullName = meta.patientName;
      if (meta.patientAge) profile.age = meta.patientAge;
      if (meta.patientGender) profile.gender = meta.patientGender;
      saveUserProfile(profile);
    }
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
      mergePrescriptionIntoLog(medicines, {
        date: $('prescriptionDate').value,
        patientName: $('patientName').value.trim(),
        patientAge: $('patientAge').value.trim(),
        patientGender: $('patientGender').value,
      });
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
        if (!href || !href.startsWith('#')) {
          closeMenu();
          return;
        }
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        const y = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: y, behavior: 'smooth' });
        closeMenu();
      });
    });

    if (page === 'prescription' || page === 'home') {
      const sectionIds =
        page === 'home'
          ? ['homeHero', 'howItWorks', 'features']
          : ['hero', 'steps', 'workspace', 'previewColumn'];
      const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
      const pageLink =
        page === 'home'
          ? document.querySelector('.nav-link[href="index.html"]')
          : document.querySelector('.nav-link[href="prescription.html"]');

      function updateActiveNav() {
        const scrollPos = window.scrollY + 120;
        let current = sectionIds[0] || '';
        sections.forEach((sec) => {
          if (sec.offsetTop <= scrollPos) current = sec.id;
        });
        document.querySelectorAll('.nav-link[data-section]').forEach((link) => {
          link.classList.toggle('active', link.dataset.section === current);
        });
        if (pageLink) {
          pageLink.classList.toggle('active', current === sectionIds[0]);
        }
        topbar?.classList.toggle('is-scrolled', window.scrollY > 8);
      }

      window.addEventListener('scroll', updateActiveNav, { passive: true });
      updateActiveNav();
    } else {
      window.addEventListener(
        'scroll',
        () => topbar?.classList.toggle('is-scrolled', window.scrollY > 8),
        { passive: true }
      );
    }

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

  function bindPrescriptionEvents() {
    document.querySelectorAll('#prescriptionForm input, #prescriptionForm select').forEach((el) => {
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

  function updateAccountSummary() {
    const active = medicineLog.filter((m) => m.status === 'active').length;
    if ($('activeMedCount')) $('activeMedCount').textContent = String(active);
    if ($('totalMedCount')) $('totalMedCount').textContent = String(medicineLog.length);
    if ($('accountHint')) {
      $('accountHint').textContent = medicineLog.length ? t('accountHintActive') : t('accountHint');
    }
  }

  function renderMedicineLog() {
    const list = $('medicineLogList');
    if (!list) return;

    const rows = medicineLog.filter((item) => {
      if (logFilter === 'all') return true;
      return item.status === logFilter;
    });

    if (!rows.length) {
      list.innerHTML = `<tr class="empty-row"><td colspan="8">${escapeHtml(t('emptyLog'))}</td></tr>`;
      updateAccountSummary();
      return;
    }

    list.innerHTML = rows
      .map((item) => {
        const started = item.startedAt
          ? new Date(item.startedAt + 'T00:00:00').toLocaleDateString(localeTag())
          : '—';
        const sourceLabel =
          item.source === 'prescription' ? t('sourcePrescription') : t('sourceManual');
        const statusLabel = item.status === 'active' ? t('statusActive') : t('statusStopped');
        const toggleLabel = item.status === 'active' ? t('actionStop') : t('actionResume');
        const nextStatus = item.status === 'active' ? 'stopped' : 'active';

        return (
          `<tr data-id="${escapeHtml(item.id)}">` +
          `<td><b>${escapeHtml(item.name)}</b></td>` +
          `<td>${escapeHtml(item.dosage || '—')}</td>` +
          `<td>${escapeHtml(item.frequency || '—')}</td>` +
          `<td>${escapeHtml(item.duration || '—')}</td>` +
          `<td>${escapeHtml(started)}</td>` +
          `<td><span class="source-tag">${escapeHtml(sourceLabel)}</span></td>` +
          `<td><span class="status-badge ${item.status === 'active' ? 'is-active' : 'is-stopped'}">${escapeHtml(statusLabel)}</span></td>` +
          `<td><div class="log-actions">` +
          `<button type="button" data-action="toggle" data-next="${nextStatus}">${escapeHtml(toggleLabel)}</button>` +
          `<button type="button" class="danger-action" data-action="remove">${escapeHtml(t('actionRemove'))}</button>` +
          `</div></td>` +
          `</tr>`
        );
      })
      .join('');

    list.querySelectorAll('button[data-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const row = btn.closest('tr');
        const id = row?.dataset.id;
        const item = medicineLog.find((m) => m.id === id);
        if (!item) return;

        if (btn.dataset.action === 'toggle') {
          item.status = btn.dataset.next;
          saveMedicineLog();
          renderMedicineLog();
          showToast(t('toastLogUpdated'), 'success');
        }

        if (btn.dataset.action === 'remove') {
          medicineLog = medicineLog.filter((m) => m.id !== id);
          saveMedicineLog();
          renderMedicineLog();
          showToast(t('toastLogRemoved'), 'success');
        }
      });
    });

    updateAccountSummary();
  }

  function fillProfileForm() {
    const profile = loadUserProfile();
    if ($('userFullName')) $('userFullName').value = profile.fullName || '';
    if ($('userEmail')) $('userEmail').value = profile.email || '';
    if ($('userPhone')) $('userPhone').value = profile.phone || '';
    if ($('userAge')) $('userAge').value = profile.age || '';
    if ($('userGender')) $('userGender').value = profile.gender || '';
    if ($('userAllergies')) $('userAllergies').value = profile.allergies || '';
  }

  function initAccountPage() {
    loadMedicineLog();
    fillProfileForm();

    if ($('logStartedAt') && !$('logStartedAt').value) {
      $('logStartedAt').value = new Date().toISOString().slice(0, 10);
    }

    $('profileForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = $('saveProfileBtn');
      setButtonLoading(btn, true, t('toastSaving'));
      setTimeout(() => {
        saveUserProfile({
          fullName: $('userFullName').value.trim(),
          email: $('userEmail').value.trim(),
          phone: $('userPhone').value.trim(),
          age: $('userAge').value.trim(),
          gender: $('userGender').value,
          allergies: $('userAllergies').value.trim(),
        });
        setButtonLoading(btn, false);
        showToast(t('toastProfileSaved'), 'success');
      }, 450);
    });

    $('logMedicineForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('logMedicineName').value.trim();
      if (!name) {
        showToast(t('toastNeedLogName'), 'error');
        return;
      }

      const btn = $('addLogMedBtn');
      setButtonLoading(btn, true, t('toastSaving'));
      setTimeout(() => {
        medicineLog.unshift({
          id: uid(),
          name,
          dosage: $('logDosage').value.trim(),
          frequency: $('logFrequency').value.trim(),
          duration: $('logDuration').value.trim(),
          startedAt: $('logStartedAt').value || new Date().toISOString().slice(0, 10),
          status: 'active',
          source: 'manual',
        });
        saveMedicineLog();
        ['logMedicineName', 'logDosage', 'logFrequency', 'logDuration'].forEach((id) => {
          if ($(id)) $(id).value = '';
        });
        setButtonLoading(btn, false);
        renderMedicineLog();
        showToast(t('toastLogAdded'), 'success');
      }, 400);
    });

    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        logFilter = btn.dataset.filter || 'all';
        document.querySelectorAll('.filter-btn').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        renderMedicineLog();
      });
    });

    $('loadDemoMedsBtn')?.addEventListener('click', () => {
      medicineLog = PLACEHOLDER_MED_LOG.map((item) => ({ ...item, id: uid() }));
      saveMedicineLog();
      if (!$('userFullName').value) {
        saveUserProfile({
          fullName: 'Alex Johnson',
          email: 'alex@email.com',
          phone: '0550000000',
          age: '32',
          gender: 'Female',
          allergies: 'Penicillin',
        });
        fillProfileForm();
      }
      renderMedicineLog();
      showToast(t('toastDemoMeds'), 'success');
    });

    renderMedicineLog();
  }

  document.addEventListener('DOMContentLoaded', () => {
    setupLanguageSwitch();
    setupNavigation();
    setupReveal();

    if (page === 'account') {
      initAccountPage();
      applyLanguage(currentLang);
    } else if (page === 'prescription') {
      bindPrescriptionEvents();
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
    } else {
      applyLanguage(currentLang);
    }
  });
})();
