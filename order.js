
// ===================================
// 1. Sélection des éléments HTML
// ===================================

let form = document.getElementById("orderForm");
let foodSelect = document.getElementById("foodSelect");
let quantity = document.getElementById("quantity");
let drink = document.getElementById("drink");
let totalPrice = document.getElementById("totalPrice");

let deliveryBox = document.getElementById("deliveryBox");
let address = document.getElementById("address");
let city = document.getElementById("city");

let message = document.getElementById("message");
let orderList = document.getElementById("orderList");


// ===================================
// 2. Prix des aliments
// ===================================

const prices = {
  Pizza: 12,
  Tacos: 10,
  Cake: 8,
  Hamburger: 9,
  "Fried Chicken": 11,
  "Hot Dog": 7
};

const DRINK_PRICE = 2;


// ===================================
// 3. Calculer le total
// ===================================

function calculateTotal() {

  let qty = Number(quantity.value);
  let price = prices[foodSelect.value];

  if (
    price === undefined ||
    !Number.isInteger(qty) ||
    qty < 1 ||
    qty > 20
  ) {
    return 0;
  }

  let unit = price + (drink.checked ? DRINK_PRICE : 0);

  return unit * qty;
}


// Mettre à jour le prix affiché

function updateTotal() {

  let total = calculateTotal();

  totalPrice.textContent = "Total: $" + total.toFixed(2);
}


// ===================================
// 4. Delivery ou Pickup
// ===================================

function updateMode() {

  let selectedMode = document.querySelector(
    'input[name="mode"]:checked'
  );

  let isDelivery = selectedMode && selectedMode.value === "delivery";

  deliveryBox.classList.toggle("d-none", !isDelivery);

  address.required = isDelivery;
  city.required = isDelivery;
}


// ===================================
// 5. Afficher un message
// ===================================

function showMessage(text, type) {

  message.innerHTML = "";

  let box = document.createElement("div");

  box.className = "alert alert-" + type;
  box.textContent = text;

  message.appendChild(box);
}


// ===================================
// 6. Ajouter une commande
// ===================================

function addOrder(text) {

  let li = document.createElement("li");

  let span = document.createElement("span");
  span.textContent = text;

  let btn = document.createElement("button");

  btn.type = "button";
  btn.className = "btn btn-sm btn-danger";
  btn.textContent = "Delete";

  btn.addEventListener("click", function () {

    li.remove();

    saveOrders();

  });

  li.appendChild(span);
  li.appendChild(btn);

  orderList.appendChild(li);
}


// ===================================
// 7. Sauvegarder les commandes
// ===================================

function saveOrders() {

  let items = [];

  orderList.querySelectorAll("li span").forEach(function (span) {

    items.push(span.textContent);

  });

  localStorage.setItem("orders", JSON.stringify(items));
}


// ===================================
// 8. Charger les commandes sauvegardées
// ===================================

function loadOrders() {

  let saved = localStorage.getItem("orders");

  if (saved !== null) {

    try {

      let items = JSON.parse(saved);

      if (Array.isArray(items)) {

        items.forEach(function (item) {

          if (typeof item === "string") {
            addOrder(item);
          }

        });

      }

    } catch (error) {

      localStorage.removeItem("orders");

    }

  }
}


// ===================================
// 9. Pré-sélection depuis menu.html
// ===================================

let params = new URLSearchParams(window.location.search);

let selectedFood = params.get("food");

if (selectedFood && prices[selectedFood] !== undefined) {

  foodSelect.value = selectedFood;

}


// ===================================
// 10. Événements
// ===================================

// Changement de nourriture

foodSelect.addEventListener("change", updateTotal);


// Changement de quantité

quantity.addEventListener("input", updateTotal);


// Ajouter une boisson

drink.addEventListener("change", updateTotal);


// Changement de mode

document.querySelectorAll('input[name="mode"]').forEach(function (radio) {

  radio.addEventListener("change", updateMode);

});


// Réinitialisation du formulaire

form.addEventListener("reset", function () {

  setTimeout(function () {

    updateTotal();
    updateMode();

    message.innerHTML = "";

  }, 0);

});


// ===================================
// 11. Confirmation de la commande
// ===================================

form.addEventListener("submit", function (event) {

  event.preventDefault();

  // Validation HTML

  if (!form.checkValidity()) {

    form.reportValidity();
    return;

  }

  let firstName = document.getElementById("firstName").value.trim();

  let lastName = document.getElementById("lastName").value.trim();

  let qty = Number(quantity.value);

  // Vérifier les noms

  if (firstName === "" || lastName === "") {

    showMessage(
      "First name and last name are required.",
      "danger"
    );

    return;

  }

  // Vérifier la quantité

  if (!Number.isInteger(qty) || qty < 1 || qty > 20) {

    showMessage(
      "Quantity must be an integer between 1 and 20.",
      "danger"
    );

    return;

  }

  // Vérifier le choix du repas

  if (prices[foodSelect.value] === undefined) {

    showMessage(
      "Please choose a valid food.",
      "danger"
    );

    return;

  }

  // Calculer le prix

  let total = calculateTotal();

  // Confirmation

  let answer = confirm(
    "Are you sure you want to confirm your order?\nTotal: $" +
    total.toFixed(2)
  );

  if (answer) {

    // Ajouter la commande

    addOrder(
      qty + " x " + foodSelect.value + " - $" + total.toFixed(2)
    );

    // Sauvegarder

    saveOrders();

    // Réinitialiser le formulaire

    form.reset();

    // Afficher le message après le reset

    setTimeout(function () {

      showMessage(
        "Thank you " + firstName + "! Your order has been confirmed.",
        "success"
      );

    }, 0);

  } else {

    showMessage(
      "Your order has been cancelled.",
      "warning"
    );

  }

});


// ===================================
// 12. Initialisation
// ===================================

loadOrders();

updateMode();

updateTotal();
