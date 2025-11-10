document.addEventListener("DOMContentLoaded", function() {
  const form = document.getElementById("contactForm");
  const response = document.getElementById("formResponse");

  if (form) {
    form.addEventListener("submit", function(e) {
      e.preventDefault();
      const name = document.getElementById("name").value;
      response.textContent = `Thank you, ${name}! Your message has been received. 💌`;
      form.reset();
    });
  }
});
