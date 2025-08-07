// script.js

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  const alertBox = document.getElementById("formAlert");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // عرض رسالة نجاح وهمية
      alertBox.classList.remove("d-none");

      // إعادة تعيين النموذج
      form.reset();

      // إخفاء الرسالة بعد 3 ثوانٍ
      setTimeout(() => {
        alertBox.classList.add("d-none");
      }, 3000);
    });
  }
});
