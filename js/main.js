import { getdata } from "./api.js";
import { ouvrirModifier, Supprimer } from "./CRUD.js";
import { showpalnt} from "./plants.js";
import { Ajouter, filterCategorie, filterRecherche, sortname } from "./Ajouter.js";
import {obtenirMeteo} from "./Meteo.js"
import {updateStats} from "./statictic.js"

filterCategorie();
filterRecherche();
sortname();
let plantes = JSON.parse(localStorage.getItem("data")) || await getdata();
console.log(plantes)
showpalnt(plantes);

obtenirMeteo();
Ajouter();
updateStats();


document.getElementById("plant_card").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  console.log(btn)
  if (!btn) return;

  const id = btn.closest(".plant-card").dataset.id;
  console.log(id)
  

  if (btn.dataset.action === "Supprimer") {
    Supprimer(id);
  }
   if (btn.dataset.action === "Modifier")
     ouvrirModifier(id);
});
// function countCategory() {

//     let categories = {};

//     plantes.forEach(plant => {

//         let name = plant.category;

//         if (categories[name]) {
//             categories[name]++;
//         } else {
//             categories[name] = 1;
//         }

//     });
       
//     console.log(categories);
// }

// countCategory();
