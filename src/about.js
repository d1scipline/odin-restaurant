export default function about() {
  content.innerHTML = "";
  const title = document.createElement("h1");

  title.textContent = "Adam's Wealthy Restaurant";
  content.appendChild(title);

  const card = document.createElement("div");
  card.setAttribute("class", "card");

  const paragraph = document.createElement("p");
  paragraph.textContent =
    "At Adam’s Wealthy Restaurant, we believe that dining is more than just a meal it’s an experience of unparalleled luxury. Inspired by the timeless philosophies of Adam Smith, our menu is a celebration of refinement and prosperity. We curate every dish with the finest ingredients, served with impeccable attention to detail. Here, exceptional taste meets wealth of spirit, and each bite reflects a dedication to excellence. Join us for a taste of the world’s finest offerings in the heart of Capital City.";
  card.appendChild(paragraph);
  content.appendChild(card);
}
