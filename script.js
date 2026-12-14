
// GHAR SEVA APP

// User type selection
function showLogin(type) {
  const loginBox = document.getElementById("loginBox");
  const loginTitle = document.getElementById("loginTitle");

  if (!loginBox || !loginTitle) return;

  loginBox.style.display = "block";

  loginTitle.innerText =
    type === "customer"
      ? "Customer Login"
      : "Worker Login";
}

// Mobile number validation
function login() {
  const mobile = document.getElementById("mobile");

  if (!mobile) return;

  const number = mobile.value.trim();

  if (!/^[6-9][0-9]{9}$/.test(number)) {
    alert("Please enter a valid 10 digit mobile number");
    return;
  }

  alert("Login system Firebase se connect hona baki hai.");
}

// Service selection
function selectService(service) {
  alert(service + " service selected!");
}

// Welcome message
console.log("Welcome to Ghar Seva!");
