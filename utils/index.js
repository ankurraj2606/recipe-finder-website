function loadPartials(selector, url, callback) {
  fetch(url)
    .then((res) => res.text())
    .then((html) => {
      document.querySelector(selector).innerHTML = html;
      if (typeof callback === "function") callback();
    });
}

const homeCardJSON = [
  {
    logo: "./assets/images/icon-whole-food-recipes.svg",
    heading: "Whole-food recipes",
    description: "Each dish uses everyday, unprocessed ingredients.",
  },
  {
    logo: "./assets/images/icon-minimum-fuss.svg",
    heading: "Minimum fuss",
    description:
      "All recipes are designed to make eating healthy quick and easy.",
  },
  {
    logo: "./assets/images/icon-search.svg",
    heading: "Search in seconds",
    description:
      "Filter by name or ingredient and jump straight to the recipe you need.",
  },
];
