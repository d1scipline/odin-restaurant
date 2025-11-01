export default function menu() {
  content.innerHTML = "";
  const title = document.createElement("h1");

  title.textContent = "Adam's Menu";
  content.appendChild(title);

  const card = document.createElement("div");
  card.setAttribute("class", "card");

  const salmonHeader = document.createElement("h2");
  salmonHeader.textContent = "Ember-Grilled Salmon";
  const salmonPar = document.createElement("p");
  salmonPar.textContent =
    "Fresh Atlantic salmon grilled over hickory wood, served with lemon-dill butter, roasted garlic potatoes, and charred asparagus.";
  card.appendChild(salmonHeader);
  card.appendChild(salmonPar);

  const risottoHeader = document.createElement("h2");
  risottoHeader.textContent = "Wild Mushroom Risotto";
  const risottoPar = document.createElement("p");
  risottoPar.textContent =
    "Creamy Arborio rice simmered with porcini, shiitake, and oyster mushrooms, finished with truffle oil and shaved Parmesan.";
  card.appendChild(risottoHeader);
  card.appendChild(risottoPar);

  const burgerHeader = document.createElement("h2");
  burgerHeader.textContent = "Heritage Burger";
  const burgerPar = document.createElement("p");
  burgerPar.textContent =
    "Grass-fed beef patty topped with smoked cheddar, caramelized onions, and house pickles on a brioche bun. Served with rosemary fries.";
  card.appendChild(burgerHeader);
  card.appendChild(burgerPar);

  const duckHeader = document.createElement("h2");
  duckHeader.textContent = "Maple-Glazed Duck Breast";
  const duckPar = document.createElement("p");
  duckPar.textContent =
    "Pan-seared duck glazed with maple-bourbon reduction, paired with sweet potato mash and wilted kale.";
  card.appendChild(duckHeader);
  card.appendChild(duckPar);

  content.appendChild(card);
}
