// ===============================
// PART 1: EVENT HANDLING
// ===============================

// Light/Dark Mode Toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// ===============================
// PART 2: INTERACTIVE ELEMENTS
// ===============================

// Fish Orders Counter
let orderCount = 0;
const orderCountDisplay = document.getElementById("orderCount");
const addOrder = document.getElementById("addOrder");
const resetOrder = document.getElementById("resetOrder");

addOrder.addEventListener("click", () => {
  orderCount++;
  orderCountDisplay.textContent = orderCount;
});

resetOrder.addEventListener("click", () => {
  orderCount = 0;
  orderCountDisplay.textContent = orderCount;
});

// FAQ Toggle Section
const faqButtons = document.querySelectorAll(".faq-toggle");

faqButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const content = btn.nextElementSibling;
    content.style.display =
      content.style.display === "block" ? "none" : "block";
  });
});

// ===============================
// PART 3: FORM VALIDATION
// ===============================

const form = document.getElementById("orderForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const formMessage = document.getElementById("formMessage");

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let isValid = true;

  if (nameInput.value.trim() === "") {
    nameError.textContent = "Name is required.";
    isValid = false;
  } else nameError.textContent = "";

  if (!isValidEmail(emailInput.value)) {
    emailError.textContent = "Please enter a valid email.";
    isValid = false;
  } else emailError.textContent = "";

  if (passwordInput.value.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters.";
    isValid = false;
  } else passwordError.textContent = "";

  if (isValid) {
    formMessage.textContent = "✅ Order submitted successfully!";
    formMessage.style.color = "green";
    form.reset();
  } else {
    formMessage.textContent = "❌ Please fix the errors above.";
    formMessage.style.color = "red";
  }
});

// ===============================
// PART 4: ANIMATIONS & FUNCTIONS
// ===============================

// Function to toggle a CSS class (reusable)
function toggleAnimation(element, className) {
  element.classList.toggle(className);
}

// Trigger fish fast swim animation
const fish1 = document.getElementById("fish1");
const fishSwimBtn = document.getElementById("fishSwimBtn");

fishSwimBtn.addEventListener("click", () => {
  toggleAnimation(fish1, "fast-swim");
});

// Example of local vs global scope
let globalMessage = "I am global";

function showScopeExample() {
  let localMessage = "I am local";
  console.log(globalMessage); // accessible
  console.log(localMessage);  // accessible
}

showScopeExample();
// console.log(localMessage); // ❌ Error, local scope not accessible

// Function with parameters and return
function calculateTotalOrders(currentOrders, newOrders) {
  return currentOrders + newOrders;
}

// Example usage
let total = calculateTotalOrders(orderCount, 5);
console.log("Total orders after adding 5:", total);
