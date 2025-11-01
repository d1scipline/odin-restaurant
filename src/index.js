import "./style.css";
import home from "./home.js";
import menu from "./menu.js";
import about from "./about.js";
import contact from "./contact.js";

const content = document.querySelector("#content");
const buttons = document.querySelectorAll("button");

buttons[0].addEventListener("click", home);
buttons[1].addEventListener("click", menu);
buttons[2].addEventListener("click", about);
buttons[3].addEventListener("click", contact);

home();
