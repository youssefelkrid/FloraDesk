const error_name = document.getElementById("error_name");
const error_quntite = document.getElementById("error_quantite");
const error_prix = document.getElementById("error_prix");
const nom = document.getElementById('name');
const prix = document.getElementById('prix');
const quantity = document.getElementById('Quantite');
function validerNom(nom) {
  return /^[\p{L}\s'-]{3,}$/u.test(nom.trim()) //unicode
}

function validerPrix(prix) {
  return /^\d+(.\d{1,2})?$/.test(prix.trim())
}

function validerQuantity(quantity) {
  return /^\d+$/.test(quantity.trim())
}
export function valideregex() {
  const nomOk = validerNom(nom.value)
  const prixOk = validerPrix(prix.value)
  const quantityOK = validerQuantity(quantity.value)

   error_name.textContent = nomOk ? '' : 'Le nom doit contenir au moins 3 lettres'
  error_prix.textContent = prixOk ? '' : 'Entrez un prix valide'
  error_quntite.textContent = quantityOK ? '' : 'Entrez une quantité valide'

  return nomOk && prixOk && quantityOK
}   