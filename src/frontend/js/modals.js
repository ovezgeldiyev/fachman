const closeBtns = document.querySelectorAll(".modallClose").forEach((e) => {
  e.addEventListener("click", function (x) {
    var ModalId = x.target.dataset.modal;
    document.querySelector("#" + ModalId).classList.remove("active");
    document.body.classList.remove("active");
  });
});
const modallBtn = document.querySelectorAll(".modallBtn");
const modallItems = document.querySelectorAll(".modall");
modallBtn.forEach((e) => {
  onTabClick2(modallBtn, modallItems, e);
});
function onTabClick2(modallBtns, modallItems, item) {
  item.addEventListener("click", function (e) {
    let currentBtn = item;
    let tabId = currentBtn.getAttribute("data-tab");
    let currentTab = document.querySelector(tabId);
    if (e.srcElement.classList.contains("active")) {
      e.srcElement.classList.remove("active");
    } else if (!currentBtn.classList.contains("active")) {
      modallBtns.forEach(function (item) {
        item.classList.remove("active");
      });
      modallItems.forEach(function (item) {
        item.classList.remove("active");
      });
      currentTab.classList.add("active");
      document.body.classList.add("active");
      menu.classList.remove("active");
      menuBtn.classList.remove("active");
      header.classList.remove("active");
    }
  });
  // Add ESC key functionality
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      modallItems.forEach(function (item) {
        if (item.classList.contains("active")) {
          item.classList.remove("active");
          document.body.classList.remove("active");
        }
      });
    }
  });
  window.addEventListener("click", (event) => {
    modallItems.forEach((black) => {
      if (black == event.target) {
        black.classList.remove("active");
        document.body.classList.remove("active");
      }
    });
  });
  const forms = document.querySelectorAll(".modall__inner-form");
  forms.forEach((form) => {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const modal = form.closest(".modall");
      if (modal) {
        modal.classList.remove("active");
        document.body.classList.remove("active");
      }
    });
  });
}
