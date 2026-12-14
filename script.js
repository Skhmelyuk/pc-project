const builds = {
  learning: {
    title: "Навчання та код",
    price: "18 000 грн",
    details: [
      ["Процесор", "AMD Ryzen 5"],
      ["Пам’ять", "16 ГБ DDR4"],
      ["Накопичувач", "512 ГБ SSD"],
      ["Відеокарта", "Вбудована"],
    ],
  },
  gaming: {
    title: "Ігри та графіка",
    price: "28 000 грн",
    details: [
      ["Процесор", "Intel Core i5"],
      ["Пам’ять", "16 ГБ DDR4"],
      ["Накопичувач", "1 ТБ SSD"],
      ["Відеокарта", "GeForce RTX"],
    ],
  },
};

const cards = document.querySelectorAll(".build-card");
const filters = document.querySelectorAll(".filter");
const backdrop = document.getElementById("modalBackdrop");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");
const modalDetails = document.getElementById("modalDetails");
const copyStatus = document.getElementById("copyStatus");
let activeBuild = null;

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const budget = button.dataset.budget;
    cards.forEach((card) => {
      const isVisible =
        budget === "all" || Number(card.dataset.price) <= Number(budget);
      card.classList.toggle("hidden", !isVisible);
    });
  });
});

function openBuild(buildId) {
  activeBuild = builds[buildId];
  modalTitle.textContent = activeBuild.title;
  modalPrice.textContent = activeBuild.price;
  modalDetails.innerHTML = activeBuild.details
    .map(
      ([name, value]) =>
        `<li><span>${name}</span><strong>${value}</strong></li>`,
    )
    .join("");
  copyStatus.textContent = "";
  backdrop.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("modalClose").focus();
}

function closeBuild() {
  backdrop.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll(".view-build").forEach((button) => {
  button.addEventListener("click", () => openBuild(button.dataset.build));
});

const modalClose = document.getElementById("modalClose");
modalClose.addEventListener("click", closeBuild);

backdrop.addEventListener("click", (event) => {
  if (event.target === backdrop) closeBuild();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !backdrop.hidden) closeBuild();
});

document.getElementById("copyButton").addEventListener("click", async () => {
  if (!activeBuild) return;
  const text =
    `${activeBuild.title} — ${activeBuild.price}\n` +
    activeBuild.details.map(([name, value]) => `${name}: ${value}`).join("\n");

  try {
    await navigator.clipboard.writeText(text);
    copyStatus.textContent = "Список скопійовано!";
  } catch (error) {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
    copyStatus.textContent = "Список скопійовано!";
  }
});

const menuButton = document.getElementById("menuButton");
const mainNav = document.getElementById("mainNav");
menuButton.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});
