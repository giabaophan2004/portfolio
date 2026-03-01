// Animate skills
document.querySelectorAll(".fill").forEach(bar => {
  const level = bar.getAttribute("data-level");
  setTimeout(() => {
    bar.style.width = level + "%";
  }, 300);
});

// Contact form
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const msg = document.getElementById("formMsg");

    if (!name || !email || !message) {
      msg.style.color = "red";
      msg.textContent = "Vui lòng nhập đầy đủ thông tin.";
      return;
    }

    msg.style.color = "green";
    msg.textContent = "Gửi liên hệ thành công!";
    form.reset();
  });
}
const contactForm = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    formMsg.style.color = "green";
    formMsg.innerText = "Cảm ơn bạn đã liên hệ. Tôi sẽ phản hồi sớm!";
    contactForm.reset();
  });
}
