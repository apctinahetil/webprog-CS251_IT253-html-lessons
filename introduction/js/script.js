function showGreeting() {
  const output = document.getElementById("dom-output");
  const now = new Date();
  output.innerHTML = "Hello from JavaScript DOM! Current time: " + now.toLocaleTimeString();
}

function toggleAccentColor() {
  const heading = document.getElementById("profile-heading");
  if (heading.style.color === "navy") {
    heading.style.color = "#800000";
  } else {
    heading.style.color = "navy";
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const greetBtn = document.getElementById("greet-btn");
  const colorBtn = document.getElementById("color-btn");
  if (greetBtn) {
    greetBtn.addEventListener("click", showGreeting);
  }
  if (colorBtn) {
    colorBtn.addEventListener("click", toggleAccentColor);
  }
});
