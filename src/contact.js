export default function contact() {
  content.innerHTML = "";
  const title = document.createElement("h1");

  title.textContent = "Adam's Wealthy Restaurant";
  content.appendChild(title);

  const card = document.createElement("div");
  card.setAttribute("class", "card");
  const paragraph = document.createElement("p");
  paragraph.textContent =
    "Have a question, craving, or private event in mind? Our team at Adam’s Wealthy Restaurant is always happy to help. Reach out to us for reservations, inquiries, or special requests because fine dining and good conversation never go out of style.";
  card.appendChild(paragraph);

  const address = document.createElement("p");
  address.textContent = "123 Prosperity Avenue Capital City, Wealthshire 10001";
  card.appendChild(address);

  const email = document.createElement("p");
  email.textContent = "✉️ Email: reservations@adamswealthyrestaurant";
  card.appendChild(email);

  const phone = document.createElement("p");
  phone.textContent = "📞 Phone: (555) 123-4567";
  card.appendChild(phone);

  content.appendChild(card);
}
