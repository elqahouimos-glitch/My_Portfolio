// متغير لتتبع اللغة الحالية للموقع (الافتراضي: العربية 'ar')
let currentLang = "ar";

// دالة التبديل الفوري بين اللغة العربية والإنجليزية
function toggleLanguage() {
  // عكس اللغة الحالية (إذا كانت عربية تصبح إنجليزية والعكس)
  currentLang = currentLang === "ar" ? "en" : "ar";

  // الوصول إلى وسم html الرئيسي لتغيير اللغة والاتجاه (RTL / LTR)
  const htmlTag = document.getElementById("htmlRoot");
  htmlTag.setAttribute("lang", currentLang);
  htmlTag.setAttribute("dir", currentLang === "ar" ? "rtl" : "ltr");

  // تحديث نص زر تبديل اللغة في شريط التنقل
  const langBtn = document.getElementById("langToggleBtn");
  langBtn.textContent = currentLang === "ar" ? "🌐 English" : "🌐 العربية";

  // جلب جميع العناصر التي تحتوي على نصوص مترجمة (data-ar و data-en)
  const translatableElements = document.querySelectorAll("[data-ar][data-en]");

  // المرور على كل عنصر وتحديث نصه حسب اللغة المختارة
  translatableElements.forEach((element) => {
    element.textContent = element.getAttribute(`data-${currentLang}`);
  });
}
// =========================================================
// برمجة التبديل بين الوضع الليلي والنهاري وحفظ الاختيار
// =========================================================

// الوصول إلى زر تبديل المظهر
const themeBtn = document.getElementById("themeToggleBtn");

// دالة التبديل بين الوضع الليلي (الافتراضي) والوضع النهاري
function toggleTheme() {
  // إضافة أو إزالة كلاس light-mode من جسم الصفحة
  document.body.classList.toggle("light-mode");

  // التحقق من الوضع الحالي لتحديث الأيقونة وحفظ الاختيار في المتصفح
  if (document.body.classList.contains("light-mode")) {
    // تغيير الأيقونة إلى قمر للعودة للوضع الليلي
    themeBtn.textContent = "🌙";
    // حفظ اختيار الوضع النهاري في ذاكرة المتصفح
    localStorage.setItem("portfolio-theme", "light");
  } else {
    // تغيير الأيقونة إلى شمس للانتقال للوضع النهاري
    themeBtn.textContent = "☀️";
    // حفظ اختيار الوضع الليلي في ذاكرة المتصفح
    localStorage.setItem("portfolio-theme", "dark");
  }
}

// استرجاع المظهر المحفوظ تلقائياً عند إعادة فتح الصفحة
window.addEventListener("DOMContentLoaded", () => {
  // قراءة المظهر المحفوظ من ذاكرة المتصفح
  const savedTheme = localStorage.getItem("portfolio-theme");
  // إذا كان الزائر قد اختار الوضع النهاري سابقاً، نفعّله فوراً
  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeBtn.textContent = "🌙";
  }
});
// =========================================================
// برمجة فتح وإغلاق قائمة التنقل على شاشات الهواتف
// =========================================================

// دالة تبديل ظهور القائمة المنسدلة عند الضغط على زر ☰
function toggleMobileMenu() {
  // الوصول إلى قائمة الروابط
  const navLinks = document.querySelector(".nav-links");
  // الوصول إلى زر القائمة لتغيير شكله
  const menuBtn = document.getElementById("menuToggleBtn");

  // إضافة أو إزالة كلاس active لإظهار أو إخفاء القائمة
  navLinks.classList.toggle("active");

  // تغيير شكل الأيقونة بين الثلاثة خطوط (☰) وعلامة الإغلاق (✖)
  if (navLinks.classList.contains("active")) {
    menuBtn.textContent = "✖";
  } else {
    menuBtn.textContent = "☰";
  }
}

// إغلاق قائمة الهاتف تلقائياً بمجرد أن يضغط المستخدم على أي رابط بداخلها
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    const navLinks = document.querySelector(".nav-links");
    const menuBtn = document.getElementById("menuToggleBtn");
    navLinks.classList.remove("active");
    menuBtn.textContent = "☰";
  });
});
// =========================================================
// تشغيل زر الصعود للأعلى ونموذج التواصل
// =========================================================
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
});

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// =========================================================
// إرسال نموذج التواصل عبر Formspree بدون مغادرة الصفحة
// =========================================================
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitContactBtn");

if (contactForm) {
  contactForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const formId = "moewlnoq";
    const endpoint = "https://" + "formspree" + ".io/f/" + formId;

    submitBtn.disabled = true;
    formStatus.style.color = "#38bdf8";
    formStatus.textContent = "جاري الإرسال... / Sending...";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: new FormData(contactForm),
        headers: {
          Accept: "application/json"
        }
      });

      if (response.ok) {
        formStatus.style.color = "#10b981";
        formStatus.textContent = "✅ تم إرسال رسالتك بنجاح! سأرد عليك قريباً. / Message sent successfully!";
        contactForm.reset();
      } else {
        formStatus.style.color = "#ef4444";
        formStatus.textContent = "❌ حدث خطأ أثناء الإرسال، حاول مرة أخرى.";
      }
    } catch (error) {
      formStatus.style.color = "#ef4444";
      formStatus.textContent = "❌ تعذر الاتصال بالخادم، تحقق من الإنترنت.";
    } finally {
      submitBtn.disabled = false;
    }
  });
}
