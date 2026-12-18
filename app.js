const themeSelect = document.getElementById("theme-select");
const html = document.documentElement;

const savedTheme = localStorage.getItem("bheread-theme") || "dark";
html.setAttribute("data-theme", savedTheme);

// Aplica o tema salvo (ou "dark" se for a primeira visita)
if (themeSelect) {
  themeSelect.value = savedTheme;

  // Só mexe no <select> se ele existir na página atual (config.html)
  themeSelect.addEventListener("change", (event) => {
    const newTheme = event.target.value;
    html.setAttribute("data-theme", newTheme);
    localStorage.setItem("bheread-theme", newTheme);
  });
}