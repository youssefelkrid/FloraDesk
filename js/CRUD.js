import { showpalnt } from "./plants.js";
import { updateStats } from "./statictic.js";

 export function Supprimer(id) {
  if (!confirm("tu es sûr de vouloir supprimer cette carte ?")) return;

  const plantes = JSON.parse(localStorage.getItem("data"));

  const index = plantes.findIndex(item => Number(item.id) === Number(id))
  console.log(index)
  plantes.splice(index,1)
    localStorage.setItem("data", JSON.stringify(plantes));
   showpalnt(plantes);
   updateStats();
}
const popup = document.getElementById("popups");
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
document.getElementById("form").addEventListener("submit", (e) => {
  e.preventDefault();

  const plantes = JSON.parse(localStorage.getItem("data"));
  const id = document.getElementById("plantId").value; 
  
  const plante = plantes.find(p => Number(p.id) === Number(id));
  if (!plante) return;

  plante.name = document.getElementById("plantName").value;
  plante.quantity = Number(document.getElementById("plantQuantity").value);
  plante.category = document.getElementById("plantCategory").value;
  plante.image = document.getElementById("plantImage").value;
  plante.price = Number(document.getElementById("plantPrice").value);

  localStorage.setItem("data", JSON.stringify(plantes));
  

  closePopup();
  showpalnt(plantes);  
});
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


