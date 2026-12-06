import { getdata } from "./api.js";
import { ouvrirModifier, Supprimer } from "./CRUD.js";
import { showpalnt} from "./plants.js";
import { Quantite, References,stock } from "./statictic.js";
import { filterCategorie, filterRecherche, sortname } from "./Ajouter.js";
import {obtenirMeteo} from "./Meteo.js"
filterCategorie();
filterRecherche();
sortname();
let plantes = JSON.parse(localStorage.getItem("data")) || await getdata();
console.log(plantes)
showpalnt(plantes);
References();
Quantite();
stock();
obtenirMeteo();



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

