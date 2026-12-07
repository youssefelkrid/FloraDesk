

const pupap = document.getElementById("popup");
const Ajouterplant = document.getElementById("Ajouterplant");
const btnfermer = document.getElementById("btnfermer")
const container = document.getElementById("plant_card");
Ajouterplant.addEventListener("click", () => {
  pupap.classList.remove("hidden")
  pupap.classList.add("fixed");
});
btnfermer.addEventListener("click", () => {
  pupap.classList.add("hidden")
  pupap.classList.remove("fixed")

})

export function showpalnt(plants) {
  const container = document.getElementById("plant_card");
  container.innerHTML = "";

  plants.forEach(element => {
    container.innerHTML += `
      <div data-id="${element.id}"
           class="plant-card w-[245px] overflow-hidden rounded-2xl border border-[#e3e9df] bg-white shadow-sm">

        <div class="h-40 w-full bg-[#e0eadf]">
          <img src="${element.image}" alt="${element.name}" class="h-full w-full object-cover">
        </div>

        <div class="p-4">
          <h3 class="text-base font-bold text-gray-800">${element.name}</h3>

          <span class="mt-2 inline-block rounded-full bg-[#eaf2e9] px-3 py-1 text-[11px] font-medium text-[#356b50]">
            ${element.category}
          </span>
          

          <div class="mt-4 flex items-center justify-between">
            <p class="text-sm text-gray-500"> quantity : ${element.quantity}</p>
            <p class="text-sm font-bold text-[#294c38]">  ${element.price} DH </p>
          </div>
          ${element.quantity < 5 ?
        `<span class="bg-red-100 text-red-600 px-2 py-1 rounded-lg text-xs">
        Stock critique
    </span>`
        : ""
      }

          <div class="mt-4 flex gap-2">
            <button  class="flex-1 rounded-lg border border-[#8bb9a0] py-2 text-xs font-semibold text-[#356b50] transition hover:bg-[#eaf2e9]" data-action = "Modifier" >Modifier</button>
             <button   class="flex-1 rounded-lg border border-[#e9c9bd] py-2 text-xs font-semibold text-[#b54730] transition hover:bg-[#fff1ec]" data-action = "Supprimer">Supprimer</button>
            
        
          </div>
        </div>
      </div>
    `;
  });
}


    




