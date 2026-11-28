
// Sélection des éléments
let form = document.getElementById("contactForm");
let message = document.getElementById("message");

// Événement Submit
form.addEventListener("submit", function (event) {

  // Empêcher le rechargement de la page
  event.preventDefault();

  // Récupération des valeurs
  let nom = document.getElementById("nom").value.trim();
  let email = document.getElementById("email").value.trim();
  let subject = document.getElementById("subject").value.trim();
  let msg = document.getElementById("msg").value.trim();

  // Vider l'ancien message
  message.innerHTML = "";

  // Création d'une alerte
  let box = document.createElement("div");

  // Vérification des champs
  if (nom === "" || email === "" || msg === "") {

    box.className = "alert alert-danger";
    box.textContent = "Please complete all required fields.";

  } else {

    box.className = "alert alert-success";

    box.textContent =
      "Thank you " + nom + "! Your message has been received.";

    // Réinitialiser le formulaire
    form.reset();
  }

  // Ajouter le message à la page
  message.appendChild(box);

});
