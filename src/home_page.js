function homePage() {
  const contentDiv = document.createElement("div");
  contentDiv.classList.add("home-page");

  const header = document.createElement("h1");
  header.textContent = "Welcome to the Home Page of the Nimbus Restaurant";

  const paragraph = document.createElement("p");
  paragraph.textContent = "This is the home page of our Restaurant.";

  contentDiv.appendChild(header);
  contentDiv.appendChild(paragraph);
  return contentDiv;
}

export { homePage };
// This file defines the home page functionality for the MenuPage_TOP application.
// It creates a simple home page with a header and a paragraph.
// The homePage function clears the content area and adds new elements to it.
// It is intended to be used in conjunction with other modules in the application.
// The homePage function can be imported and called to display the home page content.
