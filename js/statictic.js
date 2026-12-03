const Quantité = document.getElementById("Quantité");
const Références = document.getElementById("Références")
const stocks = document.getElementById("stock");
const plante = JSON.parse(localStorage.getItem("data"));
export function References(){
    Références.textContent = plante.length ;
}
export function Quantite(){
      const total = plante.reduce((total, plant) => total + plant.quantity, 0);
  Quantité.textContent = total;
}
export function stock(){
      const total = plante.reduce((total, plant) => total + plant.price, 0);
  stocks.textContent = `${total} DH`;
}
