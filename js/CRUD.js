

 export function Supprimer(id) {
  if (!confirm("tu es sûr de vouloir supprimer cette carte ?")) return;

  const plantes = JSON.parse(localStorage.getItem("data"));

  const nouvelles = plantes.filter(p => Number(p.id) !== Number(id));

  localStorage.setItem("data", JSON.stringify(nouvelles));
  showpalnt(nouvelles);
}

const popup = document.getElementById("forms");
const fermer = document.getElementById("fermer");
function openPopup() {
  popup.classList.remove("hidden");
  popup.classList.add("flex");
}

function closePopup() {
  popup.classList.add("hidden");
  popup.classList.remove("flex");
}
fermer.addEventListener("click", closePopup);

 export function ouvrirModifier(id) {
  const plantes = JSON.parse(localStorage.getItem("data"));
  const plante = plantes.find(p => Number(p.id) === Number(id));
  if (!plante) return;

  document.getElementById("plantId").value = plante.id;
  document.getElementById("plantName").value = plante.name;
  document.getElementById("plantQuantity").value = plante.quantity;
  document.getElementById("plantCategory").value = plante.category;
  document.getElementById("plantImage").value = plante.image;
  document.getElementById("plantPrice").value = plante.price;
  document.getElementById("formTitle").textContent = "Modifier la plante";
   openPopup();
}



