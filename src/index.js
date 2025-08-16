import { homePage } from "./home_page.js";
import { aboutPage } from "./about_page.js";
import { menuPage } from "./menu_page.js";

console.log("MenuPage_TOP/src/index.js loaded");

const buttonHome = document.querySelector("#btnHome");

buttonHome.addEventListener("click", () => {
  const contentArea = document.querySelector(".content");
  contentArea.innerHTML = ""; // Clear the content area
  contentArea.appendChild(homePage()); // Append the home page content
});
// This file is the entry point for the MenuPage_TOP application.
// It sets up an event listener for the home button to display the home page.
// The home page is created by the homePage function imported from home_page.js.
// The content area is cleared before appending the new home page content.
// The buttonHome event listener ensures that clicking the home button updates the displayed content.
// The home page is designed to be simple and informative, welcoming users to the application.
// The home page can be extended with more features as needed in the future.
// The home page functionality is modular, allowing for easy updates and maintenance.

const buttonAbout = document.querySelector("#btnAbout");

buttonAbout.addEventListener("click", () => {
  const contentArea = document.querySelector(".content");
  contentArea.innerHTML = ""; // Clear the content area
  contentArea.appendChild(aboutPage()); // Append the about page content
});
// This event listener for the about button updates the content area with the about page.

const buttonMenu = document.querySelector("#btnMenu");

buttonMenu.addEventListener("click", () => {
  const contentArea = document.querySelector(".content");
  contentArea.innerHTML = ""; // Clear the content area
  contentArea.appendChild(menuPage()); // Append the menu page content
});
// This event listener for the menu button updates the content area with the menu page.
