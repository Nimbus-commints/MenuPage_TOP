function aboutPage() {
  const contentDiv = document.createElement("div");
  contentDiv.classList.add("about-page");

  const header = document.createElement("h1");
  header.textContent = "Contact Us";

  const contactContainer = document.createElement("div");
  contactContainer.classList.add("contact-container");

  const contactPerson = document.createElement("h2");
  contactPerson.textContent = "Principal Chef";
  const chefName = document.createElement("p");
  chefName.textContent = "Chef Soft Paws";
  const chefNumber = document.createElement("p");
  chefNumber.textContent = "Phone: 123-456-7890";
  const chefEmail = document.createElement("p");
  chefEmail.textContent = "Email: littlepawsfishy@catmail.com";
  contactContainer.appendChild(contactPerson);
  contactContainer.appendChild(chefName);
  contactContainer.appendChild(chefNumber);
  contactContainer.appendChild(chefEmail);

  contentDiv.appendChild(header);
  contentDiv.appendChild(contactContainer);
  return contentDiv;
}

export { aboutPage };
// This file defines the about page functionality for the MenuPage_TOP application.
// It creates an about page with contact information for the principal chef.
