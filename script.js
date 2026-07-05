let selectedProduct = null;
let selectedPrice = 0;

// navigation entre interfaces
function showPage(page) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(page).classList.add("active");
}

// achat
function buy(product, price) {
  selectedProduct = product;
  selectedPrice = price;

  document.getElementById("buyInfo").innerHTML =
    `<p>Produit : <b>${product}</b></p><p>Prix : <b>${price}$</b></p>`;

  showPage("buyPage");
}

// paiement simulation
function confirmPayment() {
  let name = document.getElementById("name").value;
  let card = document.getElementById("card").value;

  if (name === "" || card === "") {
    document.getElementById("paymentStatus").innerText = "❌ Veuillez remplir tous les champs";
    return;
  }

  document.getElementById("paymentStatus").innerText =
    "✅ Paiement effectué avec succès ! Votre achat est confirmé.";

  setTimeout(() => {
    showPage("shop");
  }, 2000);
}

// chat simple
function sendMessage() {
  let msg = document.getElementById("message").value;

  if (msg === "") return;

  let chatBox = document.getElementById("chatBox");

  let userMsg = document.createElement("p");
  userMsg.innerText = "👤 Client : " + msg;

  let botMsg = document.createElement("p");
  botMsg.innerText = "🎨 Vendeur : Merci pour votre message !";

  chatBox.appendChild(userMsg);
  chatBox.appendChild(botMsg);

  document.getElementById("message").value = "";
}

