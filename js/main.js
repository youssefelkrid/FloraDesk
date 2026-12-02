import { getdata } from "./api.js";
import { showpalnt } from "./plants.js";
import { Quantite, References,stock } from "./statictic.js";
import { filterCategorie, filterRecherche, sortname } from "./weather.js";
filterCategorie();
filterRecherche();
sortname();
let plantes = JSON.parse(localStorage.getItem("data")) || await getdata();
console.log(plantes)
showpalnt(plantes);
References();
Quantite();
stock();
