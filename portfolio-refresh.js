/* Portfolio interactions — no external SDKs, services, tracking or APIs. */
(() => {
  const supported = ["es","en"];
  let language = "es";
  try { const saved = localStorage.getItem("enzo-portfolio-lang"); if (supported.includes(saved)) language = saved; } catch (_) {}
  const updateLanguage = (lang) => {
    language = supported.includes(lang) ? lang : "es";
    document.documentElement.lang = language;
    document.querySelectorAll("[data-es][data-en]").forEach((node) => {
      const value = node.getAttribute("data-" + language);
      if (value.includes("<br") || value.includes("<em")) node.innerHTML = value;
      else node.textContent = value;
    });
    document.querySelectorAll("[data-lang-toggle]").forEach((button) => {
      button.textContent = language === "es" ? "EN" : "ES";
      button.setAttribute("aria-label", language === "es" ? "Switch to English" : "Cambiar a español");
    });
    const selected = document.querySelector(".gallery-tab.active");
    const image = document.getElementById("miralMainImage");
    if (selected && image) image.alt = selected.getAttribute("data-shot-alt-" + language) || image.alt;
    try { localStorage.setItem("enzo-portfolio-lang", language); } catch (_) {}
  };
  document.querySelectorAll("[data-lang-toggle]").forEach((button) => button.addEventListener("click", () => updateLanguage(language === "es" ? "en" : "es")));
  const main = document.getElementById("miralMainImage");
  const shots = [...document.querySelectorAll(".gallery-tab[data-shot]")];
  shots.forEach((tab) => tab.addEventListener("click", () => {
    const src = tab.getAttribute("data-shot");
    if (!main || !src) return;
    main.src = src;
    main.alt = tab.getAttribute("data-shot-alt-" + language) || "MIRAL";
    shots.forEach((item) => {
      const selected = item === tab;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
  }));
  document.querySelectorAll("[data-year]").forEach((node) => { node.textContent = String(new Date().getFullYear()); });
  updateLanguage(language);
})();