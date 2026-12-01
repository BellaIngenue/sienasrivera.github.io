(function () {
  const button = document.querySelector(".theme-toggle");
  if (!button) return;
  button.addEventListener("click", function () {
    const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("studio-theme", next); } catch (e) {}
  });
})();
