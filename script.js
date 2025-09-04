// Example interactivity (for later expansion)
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".card button");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      alert("Thank you for choosing this equipment! Booking feature coming soon.");
    });
  });
});