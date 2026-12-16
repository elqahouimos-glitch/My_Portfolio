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
// =========================================================
// تشغيل محرر الأكواد التفاعلي الحي (Live Code Playground)
// =========================================================
const defaultHTML = `<div class="card">
  <h2>مرحباً بك في محرر ELAROUUI 🚀</h2>
  <p>قم بتعديل الكود في الأعلى وشاهد التغيير فوراً!</p>
  <button id="demoBtn">اضغط للتجربة</button>
</div>`;

const defaultCSS = `body {
  font-family: sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
  background: #f1f5f9;
}
.card {
  background: #0f172a;
  color: white;
  padding: 20px 30px;
  border-radius: 12px;
  text-align: center;
  border-bottom: 4px solid #f97316;
}
button {
  background: #f97316;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
}`;

const defaultJS = `document.getElementById("demoBtn").addEventListener("click", () => {
  alert("أهلاً بك! الكود يعمل بنجاح 🎉");
});`;

const htmlInput = document.getElementById("htmlCode");
const cssInput = document.getElementById("cssCode");
const jsInput = document.getElementById("jsCode");
const previewFrame = document.getElementById("livePreview");
const lineNumbers = document.getElementById("lineNumbers");

function initPlayground() {
  if (!htmlInput) return;
  htmlInput.value = defaultHTML;
  cssInput.value = defaultCSS;
  jsInput.value = defaultJS;

  [htmlInput, cssInput, jsInput].forEach((input) => {
    input.addEventListener("input", () => {
      updateLineNumbers(input);
      runPlaygroundCode();
    });
    input.addEventListener("scroll", () => {
      lineNumbers.scrollTop = input.scrollTop;
    });
  });

  updateLineNumbers(htmlInput);
  runPlaygroundCode();
}

function switchEditorTab(lang, btn) {
  document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
  document.querySelectorAll(".code-input").forEach((t) => t.classList.remove("active"));

  btn.classList.add("active");
  const activeInput = document.getElementById(`${lang}Code`);
  activeInput.classList.add("active");
  updateLineNumbers(activeInput);
}

function updateLineNumbers(textarea) {
  const lines = textarea.value.split("\n").length;
  lineNumbers.innerHTML = Array.from({ length: lines }, (_, i) => i + 1).join("<br>");
}

function runPlaygroundCode() {
  const fullCode = `
    <!doctype html>
    <html>
      <head><style>${cssInput.value}</style></head>
      <body>
        ${htmlInput.value}
        <script>${jsInput.value}<\/script>
      </body>
    </html>
  `;
  previewFrame.srcdoc = fullCode;
}

function resetPlaygroundCode() {
  htmlInput.value = defaultHTML;
  cssInput.value = defaultCSS;
  jsInput.value = defaultJS;
  const activeInput = document.querySelector(".code-input.active");
  updateLineNumbers(activeInput);
  runPlaygroundCode();
}

function downloadPlaygroundCode() {
  const fullCode = `<!doctype html>
<html>
<head>
  <meta charset="UTF-8">
  <title>ELAROUUI Playground Export</title>
  <style>\n${cssInput.value}\n</style>
</head>
<body>
${htmlInput.value}
<script>\n${jsInput.value}\n<\/script>
</body>
</html>`;

  const blob = new Blob([fullCode], { type: "text/html" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "elarouui-project.html";
  link.click();
}

initPlayground();
