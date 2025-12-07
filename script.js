const menuToggle = document.getElementById('menuToggle');
const closeSidebar = document.getElementById('closeSidebar');
const sidebar = document.getElementById('sidebar');
const themeToggle = document.getElementById('themeToggle');
const languageSelector = document.getElementById('languageSelector');
const lessonForm = document.getElementById('lessonForm');
const lessonContent = document.getElementById('lessonContent');
const charCount = document.getElementById('charCount');
const fileAttachment = document.getElementById('fileAttachment');
const fileBrowse = document.getElementById('fileBrowse');
const fileUploadArea = document.getElementById('fileUploadArea');

const translations = {
    en: {
        "welcome-teacher": "Welcome, Teacher",
        "add-new-lesson-title": "Create New Lesson",
        "create-manage-content": "Build your lesson step by step",
        "lesson-info": "Quick Tips",
        "tip1": "• Keep titles clear and descriptive",
        "tip2": "• Use multimedia to engage students",
        "tip3": "• Add practical examples",
        "lesson-title": "Lesson Title",
        "class-level": "Grade Level",
        "lesson-content": "Lesson Content",
        "youtube-link": "Video Link (Optional)",
        "youtube-hint": "Video will be embedded directly in the lesson",
        "attachments": "Attachments",
        "lesson-type": "Visibility",
        "options-label": "Additional Options",
        "select-class": "-- Select grade --",
        "primary": "Elementary (K-5)",
        "middle": "Middle School (6-8)",
        "secondary": "High School (9-12)",
        "university": "College/University",
        "public-lesson": "Public",
        "restricted-lesson": "Restricted",
        "private-lesson": "Private",
        "public-desc": "Visible to all students",
        "restricted-desc": "Select students only",
        "private-desc": "Instructors only",
        "option-comments": "Allow student comments",
        "option-downloads": "Enable file downloads",
        "option-schedule": "Schedule publication",
        "option-quiz": "Add practice quiz",
        "no-files": "Drag & drop files here",
        "upload-sub": "or click to browse",
        "choose-files": "Choose Files",
        "supported-files": "Supports PDF, DOC, PPT, XLS up to 25MB each",
        "draft-warning": "⚠️ This is a draft. Review before publishing to students.",
        "confirm-ready": "✅ I confirm this lesson is ready",
        "save-draft": "Save Draft",
        "preview-lesson": "Preview",
        "cancel-btn": "Cancel",
        "save-lesson": "Publish Lesson",
        "characters": "characters",
        "teacher-profile": "Profile",
        "manage-lessons": "My Lessons",
        "add-new-lesson": "Add Lesson",
        "assignments": "Assignments",
        "search": "Search",
        "students": "Students",
        "resources": "Resources",
        "settings": "Settings",
        "logout": "Logout",
        "enter-title": "What will students learn?",
        "enter-content": "Start writing your lesson here...",
        "confirm-publish": "Please confirm the lesson is ready for publication",
        "success-message": "Lesson saved successfully!",
        "form-cleared": "Form cleared"
    },
    
    ar: {
        "welcome-teacher": "أهلاً، أيها المعلم",
        "add-new-lesson-title": "إنشاء درس جديد",
        "create-manage-content": "أنشئ درسك خطوة بخطوة",
        "lesson-info": "نصائح سريعة",
        "tip1": "• اجعل العناوين واضحة ووصفية",
        "tip2": "• استخدم الوسائط المتعددة لجذب الطلاب",
        "tip3": "• أضف أمثلة عملية",
        "lesson-title": "عنوان الدرس",
        "class-level": "المستوى الدراسي",
        "lesson-content": "محتوى الدرس",
        "youtube-link": "رابط فيديو (اختياري)",
        "youtube-hint": "سيتم تضمين الفيديو مباشرة في الدرس",
        "attachments": "المرفقات",
        "lesson-type": "الظهور",
        "options-label": "خيارات إضافية",
        "select-class": "-- اختر المستوى --",
        "primary": "المرحلة الابتدائية",
        "middle": "المرحلة المتوسطة",
        "secondary": "المرحلة الثانوية",
        "university": "الجامعة",
        "public-lesson": "عام",
        "restricted-lesson": "مقيد",
        "private-lesson": "خاص",
        "public-desc": "ظاهر لجميع الطلاب",
        "restricted-desc": "طلاب محددون فقط",
        "private-desc": "للمعلمين فقط",
        "option-comments": "السماح بتعليقات الطلاب",
        "option-downloads": "تمكين تحميل الملفات",
        "option-schedule": "جدولة النشر",
        "option-quiz": "إضافة اختبار تدريبي",
        "no-files": "اسحب وأفلت الملفات هنا",
        "upload-sub": "أو انقر للتصفح",
        "choose-files": "اختر الملفات",
        "supported-files": "يدعم PDF, DOC, PPT, XLS حتى 25 ميجابايت",
        "draft-warning": "⚠️ هذا مسودة. راجع قبل النشر للطلاب.",
        "confirm-ready": "✅ أؤكد أن هذا الدرس جاهز",
        "save-draft": "حفظ كمسودة",
        "preview-lesson": "معاينة",
        "cancel-btn": "إلغاء",
        "save-lesson": "نشر الدرس",
        "characters": "حرف",
        "teacher-profile": "الملف الشخصي",
        "manage-lessons": "دروسي",
        "add-new-lesson": "إضافة درس",
        "assignments": "المهام",
        "search": "بحث",
        "students": "الطلاب",
        "resources": "الموارد",
        "settings": "الإعدادات",
        "logout": "تسجيل الخروج",
        "enter-title": "ماذا سيتعلم الطلاب؟",
        "enter-content": "ابدأ كتابة الدرس هنا...",
        "confirm-publish": "الرجاء تأكيد أن الدرس جاهز للنشر",
        "success-message": "تم حفظ الدرس بنجاح!",
        "form-cleared": "تم مسح النموذج"
    },
    
    fr: {
        "welcome-teacher": "Bienvenue, Professeur",
        "add-new-lesson-title": "Créer une Nouvelle Leçon",
        "create-manage-content": "Construisez votre leçon étape par étape",
        "lesson-info": "Conseils Rapides",
        "tip1": "• Gardez les titres clairs et descriptifs",
        "tip2": "• Utilisez le multimédia pour engager les élèves",
        "tip3": "• Ajoutez des exemples pratiques",
        "lesson-title": "Titre de la Leçon",
        "class-level": "Niveau Scolaire",
        "lesson-content": "Contenu de la Leçon",
        "youtube-link": "Lien Vidéo (Optionnel)",
        "youtube-hint": "La vidéo sera intégrée directement dans la leçon",
        "attachments": "Pièces Jointes",
        "lesson-type": "Visibilité",
        "options-label": "Options Supplémentaires",
        "select-class": "-- Sélectionner le niveau --",
        "primary": "Élémentaire (K-5)",
        "middle": "Collège (6-8)",
        "secondary": "Lycée (9-12)",
        "university": "Université",
        "public-lesson": "Public",
        "restricted-lesson": "Restreint",
        "private-lesson": "Privé",
        "public-desc": "Visible pour tous les élèves",
        "restricted-desc": "Élèves sélectionnés uniquement",
        "private-desc": "Enseignants uniquement",
        "option-comments": "Autoriser les commentaires des élèves",
        "option-downloads": "Activer le téléchargement des fichiers",
        "option-schedule": "Planifier la publication",
        "option-quiz": "Ajouter un quiz pratique",
        "no-files": "Glissez-déposez les fichiers ici",
        "upload-sub": "ou cliquez pour parcourir",
        "choose-files": "Choisir les Fichiers",
        "supported-files": "Supporte PDF, DOC, PPT, XLS jusqu'à 25 Mo",
        "draft-warning": "⚠️ Ceci est un brouillon. Revoir avant de publier aux élèves.",
        "confirm-ready": "✅ Je confirme que cette leçon est prête",
        "save-draft": "Enregistrer comme brouillon",
        "preview-lesson": "Aperçu",
        "cancel-btn": "Annuler",
        "save-lesson": "Publier la Leçon",
        "characters": "caractères",
        "teacher-profile": "Profil",
        "manage-lessons": "Mes Leçons",
        "add-new-lesson": "Ajouter une Leçon",
        "assignments": "Devoirs",
        "search": "Rechercher",
        "students": "Élèves",
        "resources": "Ressources",
        "settings": "Paramètres",
        "logout": "Déconnexion",
        "enter-title": "Qu'est-ce que les élèves apprendront ?",
        "enter-content": "Commencez à écrire votre leçon ici...",
        "confirm-publish": "Veuillez confirmer que la leçon est prête à être publiée",
        "success-message": "Leçon enregistrée avec succès !",
        "form-cleared": "Formulaire effacé"
    }
};

function getCurrentLanguage() {
    return localStorage.getItem("language") || "en";
}

function setLanguage(lang) {
    if (!translations[lang]) return;

    localStorage.setItem("language", lang);
    document.documentElement.lang = lang;

    if (lang === "ar") {
        document.documentElement.dir = "rtl";
        document.body.style.direction = "rtl";
    } else {
        document.documentElement.dir = "ltr";
        document.body.style.direction = "ltr";
    }

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.getAttribute("data-i18n");
        const text = translations[lang][key];
        if (text) {
            element.textContent = text;
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
        const key = element.getAttribute("data-i18n-placeholder");
        const text = translations[lang][key];
        if (text) {
            element.placeholder = text;
        }
    });

    const classLevelSelect = document.getElementById("classLevel");
    if (classLevelSelect) {
        classLevelSelect.querySelectorAll("option").forEach((option) => {
            const key = option.getAttribute("data-i18n");
            if (key && translations[lang][key]) {
                option.textContent = translations[lang][key];
            }
        });
    }

    const fileBrowseBtn = document.getElementById("fileBrowse");
    if (fileBrowseBtn && translations[lang]["choose-files"]) {
        fileBrowseBtn.textContent = translations[lang]["choose-files"];
    }
}

function initDarkMode() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        document.documentElement.setAttribute('data-theme', 'dark');
    }
}

function toggleDarkMode() {
    const isDarkMode = document.body.classList.contains('dark-mode');
    if (isDarkMode) {
        document.body.classList.remove('dark-mode');
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    } else {
        document.body.classList.add('dark-mode');
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    }
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    if (!document.getElementById('confirmPublish').checked) {
        const currentLang = getCurrentLanguage();
        alert(translations[currentLang]['confirm-publish']);
        return;
    }
    
    const currentLang = getCurrentLanguage();
    alert(translations[currentLang]['success-message']);
    lessonForm.reset();
    if (charCount) charCount.textContent = '0';
}

function setupForm() {
    if (lessonContent && charCount) {
        lessonContent.addEventListener('input', () => {
            charCount.textContent = lessonContent.value.length;
        });
    }
    
    if (lessonForm) {
        lessonForm.addEventListener('submit', handleFormSubmit);
    }
    
    const previewBtn = document.getElementById('previewBtn');
    if (previewBtn) {
        previewBtn.addEventListener('click', () => {
            const currentLang = getCurrentLanguage();
            alert(translations[currentLang]['preview-lesson']);
        });
    }
    
    const cancelBtn = document.getElementById('cancelBtn');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            const currentLang = getCurrentLanguage();
            if (confirm(translations[currentLang]['form-cleared'])) {
                if (lessonForm) lessonForm.reset();
                if (charCount) charCount.textContent = '0';
            }
        });
    }
    
    const saveDraftBtn = document.getElementById('saveDraftBtn');
    if (saveDraftBtn) {
        saveDraftBtn.addEventListener('click', () => {
            const currentLang = getCurrentLanguage();
            alert(translations[currentLang]['save-draft']);
        });
    }
    
    if (fileBrowse && fileAttachment && fileUploadArea) {
        const fileLabel = document.getElementById('fileLabel');
        
        fileBrowse.addEventListener('click', () => fileAttachment.click());
        
        fileAttachment.addEventListener('change', () => {
            if (fileAttachment.files.length > 0) {
                const currentLang = getCurrentLanguage();
                fileLabel.textContent = `${fileAttachment.files.length} file(s) selected`;
            }
        });
        
        fileUploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            fileUploadArea.classList.add('dragover');
        });
        
        fileUploadArea.addEventListener('dragleave', () => {
            fileUploadArea.classList.remove('dragover');
        });
        
        fileUploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            fileUploadArea.classList.remove('dragover');
            fileAttachment.files = e.dataTransfer.files;
            fileLabel.textContent = `${fileAttachment.files.length} file(s) selected`;
        });
    }
}

function setupSidebar() {
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    if (closeSidebar) {
        closeSidebar.addEventListener('click', () => {
            sidebar.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
}

function init() {
    const currentLang = getCurrentLanguage();
    
    if (languageSelector) {
        languageSelector.value = currentLang;
        languageSelector.addEventListener("change", (e) => {
            setLanguage(e.target.value);
        });
    }
    
    setLanguage(currentLang);
    
    initDarkMode();
    
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleDarkMode);
    }
    
    setupSidebar();
    setupForm();
}

document.addEventListener("DOMContentLoaded", init);