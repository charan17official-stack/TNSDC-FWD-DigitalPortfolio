// Simple function for button click
function showAlert() {
  alert("Thank you for showing interest! Let's connect.");
}

// Add scroll effect
window.addEventListener("scroll", function() {
  let header = document.querySelector("header");
  header.classList.toggle("sticky", window.scrollY > 50);
});