document.addEventListener('DOMContentLoaded', () => {
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('.page-section');
  const sidebar = document.getElementById('sidebar');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const langToggleBtn = document.getElementById('lang-toggle-btn');
  const langToggleMobile = document.getElementById('lang-toggle-mobile');
  const toastEl = document.getElementById('toast');

  const dict = {
    ar: {
      dir: 'rtl',
      nav_home: 'الرئيسية',
      nav_explore: 'الاستكشاف',
      nav_videos: 'فيديوهات YouTube',
      nav_sensitivity: 'أكواد الحساسية',
      nav_tournaments: 'البطولات',
      nav_teams: 'الفرق',
      nav_messages: 'الرسائل',
      nav_notifications: 'الإشعارات',
      nav_ai: 'المساعد الذكي',
      nav_vip: 'VIP والعملات',
      nav_profile: 'الملف الشخصي',
      nav_admin: 'لوحة الإدارة',
      btn_login: 'تسجيل الدخول',
      btn_publish: 'نشر',
      home_title: 'موجز المنشورات',
      tab_latest: 'الأحدث',
      tab_trending: 'الرائج',
      tab_following: 'أتابعهم',
      trending_title: 'الأكثر تداولاً',
      toggle_label: 'EN'
    },
    en: {
      dir: 'ltr',
      nav_home: 'Home',
      nav_explore: 'Explore',
      nav_videos: 'YouTube Videos',
      nav_sensitivity: 'Sensitivity Codes',
      nav_tournaments: 'Tournaments',
      nav_teams: 'Teams',
      nav_messages: 'Messages',
      nav_notifications: 'Notifications',
      nav_ai: 'AI Assistant',
      nav_vip: 'VIP & Coins',
      nav_profile: 'Profile',
      nav_admin: 'Admin Panel',
      btn_login: 'Sign In',
      btn_publish: 'Post',
      home_title: 'Feed',
      tab_latest: 'Latest',
      tab_trending: 'Trending',
      tab_following: 'Following',
      trending_title: 'Trending',
      toggle_label: 'AR'
    }
  };

  let currentLang = localStorage.getItem('pt_lang') || 'ar';

  function applyLanguage(lang) {
    const t = dict[lang] || dict.ar;
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (t[key]) el.textContent = t[key];
    });
    if (langToggleMobile) langToggleMobile.textContent = t.toggle_label;
    localStorage.setItem('pt_lang', lang);
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    setTimeout(() => toastEl.classList.add('hidden'), 3000);
  }

  // التنقل بين الأقسام
  navItems.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-section');
      navItems.forEach((i) => i.classList.remove('active'));
      btn.classList.add('active');
      sections.forEach((sec) => {
        sec.classList.toggle('active', sec.id === `section-${target}`);
      });
      sidebar.classList.remove('open');
    });
  });

  // قائمة الهاتف
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
  }

  // تبديل اللغة
  [langToggleBtn, langToggleMobile].forEach((btn) => {
    if (!btn) return;
    btn.addEventListener('click', () => {
      currentLang = currentLang === 'ar' ? 'en' : 'ar';
      applyLanguage(currentLang);
      showToast(currentLang === 'ar' ? 'تم التبديل إلى العربية' : 'Switched to English');
    });
  });

  // تشغيل اللغة المحفوظة
  applyLanguage(currentLang);
});
