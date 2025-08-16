function menuPage() {
  const contentDiv = document.createElement("div");
  contentDiv.classList.add("menu-page");

  const header = document.createElement("h1");
  header.textContent = "Menu Page of the Nimbus Restaurant";

  const menuContainer = document.createElement("div");
  menuContainer.classList.add("menu-container");

  const menuItem = document.createElement("h2");
  menuItem.textContent = "Fish on the Rocks!";

  const menuDescription = document.createElement("p");
  menuDescription.textContent =
    "Fresh fish served daily with a side of catnip on the rocks.";

  const menuPrice = document.createElement("p");
  menuPrice.textContent = "Price: $9.99";

  menuContainer.appendChild(menuItem);
  menuContainer.appendChild(menuDescription);
  menuContainer.appendChild(menuPrice);
  contentDiv.appendChild(header);
  contentDiv.appendChild(menuContainer);

  return contentDiv;
}

export { menuPage };
