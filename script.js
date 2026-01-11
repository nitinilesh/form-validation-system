const form = document.getElementById("signupForm");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  validateForm();
});

function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirmPassword").value;
  const phone = document.getElementById("phone").value.trim();
  const terms = document.getElementById("terms").checked;

  let isValid = true;

  document.querySelectorAll(".error").forEach((e) => (e.textContent = ""));
  //name
  if (name.length < 3) {
    showError(0, "Enter at least 3 characters");
    isValid = false;
  }
  //email validation(regex)
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    showError(1, "Enter a valid email");
    isValid = false;
  }
  //password rule
  const passwordPattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  if (!passwordPattern.test(password)) {
    showError(2, "8+ chars with number & symbol");
    isValid = false;
  }
  //confirm password
  if (password !== confirm) {
    showError(3, "Passwords do not match");
    isValid = false;
  }
  //phone number validation
  const phonePattern = /^[6-9]\d{9}$/;
  if (!phonePattern.test(phone)) {
    showError(4, "Incorrect phone number");
    isValid = false;
  }
  if (!terms) {
    showError(5, "You must accept the terms");
    isValid = false;
  }
  if (isValid) {
    alert("Form submitted successfully!");
    form.reset();
  }
}
//showError function
function showError(index, message) {
  document.getElementsByClassName("error")[index].textContent = message;
}
