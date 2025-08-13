/* Dark mode */
function toggleDarkMode() {
  var element = document.body;
  element.classList.toggle("dark-mode");

  /* Save the dark mode state in localStorage */
  if (element.classList.contains("dark-mode")) {
    localStorage.setItem("darkMode", "enabled");
  }
  else {
    localStorage.setItem("darkMode", "disabled");
  }
}

/* Check if dark mode is toggled */
window.onload = function() {
  if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark-mode");
  }
}