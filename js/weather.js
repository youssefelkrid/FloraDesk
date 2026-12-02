import { getdata } from "./api.js";
import { showpalnt } from "./plants.js";



const Recherche = document.getElementById("Recherche");
const Categorie = document.getElementById("category");
const sort = document.getElementById("sort");
const plante = JSON.parse(localStorage.getItem("data"));

const form = document.getElementById("form")
form.addEventListener("submit", function (e) {
  e.preventDefault();

  

  const plant = {
    id: Date.now(),
    name: document.getElementById("name").value.trim(),
    image: document.getElementById("image").value.trim(),
    quantity: Number(document.getElementById("Quantité").value),
    price: Number(document.getElementById("prix").value),
    category: document.getElementById("category").value,
  };

  plante.push(plant);
  localStorage.setItem("data", JSON.stringify(plantes));

  showpalnt(plante);   

  form.reset();
  
});
export function sortname(){
    sort.addEventListener("change", function(e){
       const sortnom = e.target.value
      
        if(sortnom === "Nom (A-Z)" ){
            plante.sort((a,b) => {
                 return a.name.localeCompare(b.name);
            })
            console.log(plante)
        }else if(sortnom ==="Nom (Z-A)"){
            plante.sort((a,b) => {
                return b.name.localeCompare(a.name)
            })
        }else if(sortnom === "Prix croissant"){
            plante.sort((a,b) => {
                return Number(a.price) - Number(b.price) ;
               
            })
             
        }else if(sortnom === "Prix décroissant"){
            plante.sort((a,b) => {
                return Number(b.price) -  Number(a.price);
            })
        }
        showpalnt(plante);
    })
}


export function filterCategorie() {
    Categorie.addEventListener("change", function (e) {
        const change = e.target.value;
        console.log(change);

        let res;

        if (change === "all") {            
            res = plante;
        } else {
            res = plante.filter(catigories => {   
                if (catigories.category === change) {
                    return true;
                } else {
                    return false;
                }
            });
            console.log(res)                                   
        }

        showpalnt(res);                           
    });
}

export function filterRecherche() {
    Recherche.addEventListener("input", function (e) {
        const input = e.target.value
        const reultat = plante.filter(recherche => {
            return recherche.name.toUpperCase().includes(input.toUpperCase())
        })

        showpalnt(reultat);
    })
}

