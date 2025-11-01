import image from "./assets/restaurant_01.png";

export default function home() {
  content.innerHTML = "";
  const title = document.createElement("h1");

  title.textContent = "Adam's Wealthy Restaurant";
  content.appendChild(title);

  const card = document.createElement("div");
  card.setAttribute("class", "card");

  const subtitle = document.createElement("h2");
  subtitle.textContent = "Delicious Food";

  const paragraph = document.createElement("p");
  paragraph.textContent =
    "Our restaurant has a wide variety of meals, cuisines from all around the world! A beautiful experience for our customers.";

  card.appendChild(subtitle);
  card.appendChild(paragraph);

  content.appendChild(card);

  const imageEl = document.createElement("img");
  imageEl.src = image;
  content.appendChild(imageEl);

  const card_2 = document.createElement("div");
  card_2.setAttribute("class", "card");
  const subtitle_2 = document.createElement("h2");
  subtitle_2.textContent = "Hours";
  const paragraph_2 = document.createElement("p");
  paragraph_2.textContent = "We are open from 10:00 to 23:00 everyday!";
  card_2.appendChild(subtitle_2);
  card_2.appendChild(paragraph_2);
  content.appendChild(card_2);
}
