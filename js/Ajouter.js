
import { showpalnt } from "./plants.js";
import { updateStats } from "./statictic.js";


import { valideregex } from "./validation.js";

const plante = JSON.parse(localStorage.getItem("data"));


const Recherche = document.getElementById("Recherche");
const Categorie = document.getElementById("category");
const sort = document.getElementById("sort");


const form = document.getElementById("forms");

export function Ajouter() {

    const plante = JSON.parse(localStorage.getItem("data"));

    form.addEventListener("submit", function (e) {

        e.preventDefault();
        if (!valideregex()) return;
        const plant = {
            id: Date.now(),
            name: document.getElementById("name").value.trim(),
            image: document.getElementById("image").value.trim(),
            quantity: Number(document.getElementById("Quantite").value),
            price: Number(document.getElementById("prix").value),
            category: document.getElementById("category").value,
        };

        plante.unshift(plant);
        localStorage.setItem("data", JSON.stringify(plante));

        showpalnt(plante);
        updateStats();
        
        form.reset();
        form.classList.add("hidden");

    });
}
   
export function sortname() {
    sort.addEventListener("change", function (e) {
        const sortnom = e.target.value
             
        if (sortnom === "Nom (A-Z)") {
            plante.sort((a, b) => {
                return a.name.localeCompare(b.name);
            })
                
            console.log(plante)
        } else if (sortnom === "Nom (Z-A)") {
            plante.sort((a, b) => {
                return b.name.localeCompare(a.name)
            })
        } else if (sortnom === "Prix croissant") {
            plante.sort((a, b) => {
                return Number(a.price) - Number(b.price);

            })
                
        } else if (sortnom === "Prix décroissant") {
            plante.sort((a, b) => {
                return Number(b.price) - Number(a.price);
            })
        }
        showpalnt(plante);
    })
}

let results = plante ;

export function filterCategorie() {
    Categorie.addEventListener("change", function (e) {
        const change = e.target.value;
        console.log(change);

        let res;

        if (change === "all") {
            res = plante;
            results = plante;
        } else {
            res = plante.filter(catigories => {
                if (catigories.category === change) {
                    return true;
                } else {
                    return false;
                }
            });
            results = res;
            console.log(res)
        }

        showpalnt(res);
    });
}

export function filterRecherche() {
    Recherche.addEventListener("input", function (e) {
        const inputs = e.target.value;

        const reultat = results.filter(recherche => {
          

                return (recherche.name.toUpperCase().includes(inputs.toUpperCase()))

        })
    


        console.log(reultat);
        showpalnt(reultat);
    })

}

