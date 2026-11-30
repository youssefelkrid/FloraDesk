import { getdata } from "./api.js";
import { showpalnt } from "./plants.js";
let plants = JSON.parse(localStorage.getItem("data"));
console.log(plants)
showpalnt(plants);

getdata();