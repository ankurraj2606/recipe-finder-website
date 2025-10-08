document.addEventListener("DOMContentLoaded", () => {
  loadPartials("#header-page", "./partials/header.html", () => {
    const hamburgerBtn = document.getElementById("hamburgerBtn");
    const hamburgerMenu = document.getElementById("hamburgerMenu");

    if (hamburgerBtn && hamburgerMenu) {
      hamburgerBtn.addEventListener("click", () => {
        hamburgerMenu.classList.toggle("open");
      });
    } else {
      console.warn("Hamburger button or menu not found in header partial.");
    }
  });
  loadPartials("#footer-page", "./partials/footer.html");
});

document.addEventListener("DOMContentLoaded", () => {
  const detailCard = document.getElementById("detail-card");

  if (detailCard && Array.isArray(homeCardJSON)) {
    homeCardJSON.forEach((card) => {
      const cardContainer = document.createElement("div");
      cardContainer.classList.add("detail-card-container");

      const imageContainer = document.createElement("div");
      imageContainer.classList.add("detail-logo");

      const cardHeading = document.createElement("h4");
      cardHeading.classList.add("detail-card-heading");

      const cardDescription = document.createElement("p");
      cardDescription.classList.add("body-text");

      const img = document.createElement("img");

      cardHeading.textContent = card.heading;
      cardDescription.textContent = card.description;
      img.src = card.logo;
      img.alt = card.heading;

      imageContainer.appendChild(img);
      cardContainer.appendChild(imageContainer);
      cardContainer.appendChild(cardHeading);
      cardContainer.appendChild(cardDescription);
      detailCard.appendChild(cardContainer);
    });
  }
});
