document.addEventListener("DOMContentLoaded", () => {

  // ========================
  // Sidebar toggle (Show Contacts button)
  // ========================
 const elementToggleFunc = function (elem) { 
  elem.classList.toggle("active"); 
}

const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

sidebarBtn.addEventListener("click", function() {
  elementToggleFunc(sidebar);
})

  // ========================
  // Navbar page navigation
  // ========================
  const navLinks = document.querySelectorAll("[data-nav-link]");
  const pages = document.querySelectorAll("article[data-page]");

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.forEach(nav => nav.classList.remove("active"));
      link.classList.add("active");

      const targetPage = link.textContent.trim().toLowerCase();
      pages.forEach(page => {
        if (page.dataset.page === targetPage) {
          page.classList.add("active");
        } else {
          page.classList.remove("active");
        }
      });
    });
  });

  // ========================
  // Form button enable/disable
  // ========================
  const formInputs = document.querySelectorAll("[data-form-input]");
  const formBtn = document.querySelector("[data-form-btn]");

  formInputs.forEach(input => {
    input.addEventListener("input", () => {
      const allFilled = Array.from(formInputs).every(inp => inp.value.trim() !== "");
      formBtn.disabled = !allFilled;
    });
  });
});
