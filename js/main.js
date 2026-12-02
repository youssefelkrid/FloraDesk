import { getdata } from "./api.js";
import { showpalnt } from "./plants.js";
import { filterCategorie, filterRecherche, sortname } from "./weather.js";
sortname()
filterCategorie();
filterRecherche();
let plants = JSON.parse(localStorage.getItem("data")) || await getdata();
showpalnt(plants);
console.log(plants)

