import { getdata } from "./api.js";
import { showpalnt } from "./plants.js";
import { filterCategorie, filterRecherche, sortname } from "./weather.js";
sortname()
filterCategorie();
filterRecherche();
let plants = JSON.parse(localStorage.getItem("data"));
console.log(plants)
showpalnt(plants);

getdata();