const Quantité = document.getElementById("Quantité");
const Références = document.getElementById("Références")
const stocks = document.getElementById("stock");

export function updateStats() {
const plante = JSON.parse(localStorage.getItem("data"));
    Références.textContent = plante.length;


    const totals = plante.reduce((total, plant) => total + plant.quantity, 0);
    Quantité.textContent = totals;


const total = plante.reduce((total, plant) => total + plant.price, 0);
stocks.textContent = `${total} DH`;


}

