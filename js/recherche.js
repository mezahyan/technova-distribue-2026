// ============================================================
// recherche.js
// Partie 3.3 - Recherche d'éléments HTML et évènements (Module 10)
// ============================================================

import { filtrerParCategorie, getCategories } from "./produits.js";
import { afficherProduits } from "./affichage.js";

// Fonction interne appelée chaque fois que l'utilisateur tape dans la
// recherche ou change le filtre de catégorie.
function appliquerFiltresssss() {
  // TODO Question 3.3.4
  console.log("appliquerFiltres() appelé");
  // 1. Lire la valeur du champ #recherche-nom et du menu #filtre-categorie
  const texteRecherche = document.getElementById("recherche-nom").value;
  const categorieFiltre = document.getElementById("filtre-categorie").value;

  // 2. Filtrer les produits (filtrerParCategorie, puis un filtre sur le nom)
  //On filtre d'abord par catégorie grace à la fonction filtrerParCategorie importée depuis produits.js.
  let resultatsFiltresParCategorie = filtrerParCategorie(categorieFiltre);

  // Ensuite, on filtre les résultats par nom en utilisant la méthode filter() sur le tableau resultatsFiltresParCategorie.
  let resultatsFiltresParNom = resultatsFiltresParCategorie.filter((produit) =>
    produit.nom.toLowerCase().includes(texteRecherche.toLowerCase()),
  );

  // 3. Appeler afficherProduits() avec le résultat
  afficherProduits(resultatsFiltresParNom);

  // Affichage des résultats du filtrage par nom et par catégorie dans la console pour le débogage
  console.log("Résultats filtrés :", resultatsFiltresParNom);
}

function appliquerFiltres() {
  // TODO Question 3.3.4
  console.log("appliquerFiltres() appelé");
  // 1. Lire la valeur du champ #recherche-nom et du menu #filtre-categorie
  const texteRecherche = document.getElementById("recherche-nom").value;
  const categorieFiltre = document.getElementById("filtre-categorie").value;
  const triPrix = document.getElementById("tri-prix").value;

  // 2. Filtrer les produits (filtrerParCategorie, puis un filtre sur le nom)
  //On filtre d'abord par catégorie grace à la fonction filtrerParCategorie importée depuis produits.js.
  let resultatsFiltresParCategorie = filtrerParCategorie(categorieFiltre);

  // Ensuite, on filtre les résultats par nom en utilisant la méthode filter() sur le tableau resultatsFiltresParCategorie.
  let resultatsFiltresParNom = resultatsFiltresParCategorie.filter((produit) =>
    produit.nom.toLowerCase().includes(texteRecherche.toLowerCase()),
  );

  // 3. Trier les résultats par prix si nécessaire
  trierParPrix(resultatsFiltresParNom, triPrix);

  // 4. Appeler afficherProduits() avec le résultat
  afficherProduits(resultatsFiltresParNom);

  // Affichage des résultats du filtrage par nom et par catégorie dans la console pour le débogage
  console.log("Résultats filtrés :", resultatsFiltresParNom);
}
/**
 * Question 3.3.1, 3.3.2 et 3.3.3 - Initialise la barre de recherche et le
 * filtre de catégorie de la page d'accueil :
 *  - remplir dynamiquement le menu #filtre-categorie à partir de
 *    getCategories() (createElement("option"))
 *  - attacher un évènement "input" sur #recherche-nom
 *  - attacher un évènement "change" sur #filtre-categorie
 */
export function initialiserRecherche() {
  // TODO Question 3.3.1 à 3.3.4
  console.log("initialiserRecherche() appelé");

  // 1. Remplir le menu #filtre-categorie avec les catégories disponibles
  const selectCategorie = document.getElementById("filtre-categorie");
  // Vérifier si le conteneur existe avant de continuer
  if (!selectCategorie) {
    console.error("Le conteneur #filtre-categorie n'existe pas dans le DOM.");
    return null;
  }

  const categories = getCategories();

  // Ajouter une option "Toutes" pour afficher tous les produits
  const optionToutes = document.createElement("option");
  optionToutes.value = "Toutes";
  optionToutes.textContent = "Toutes";
  selectCategorie.appendChild(optionToutes);

  // Ajouter les autres catégories
  categories.forEach((categorie) => {
    const option = document.createElement("option");
    option.value = categorie;
    option.textContent = categorie;
    selectCategorie.appendChild(option);
  });

  // 2. Attacher un évènement "input" sur #recherche-nom
  const inputRecherche = document.getElementById("recherche-nom");
  inputRecherche.addEventListener("input", appliquerFiltres);

  // 3. Attacher un évènement "change" sur #filtre-categorie
  selectCategorie.addEventListener("change", appliquerFiltres);

  // 4. Attacher un évènement "change" sur #tri-prix pour trier les résultats
  const selectTriPrix = document.getElementById("tri-prix");
  selectTriPrix.addEventListener("change", appliquerFiltres);
}

// Question de recherche 3.6.5-b (optionnelle, au choix de l'équipe) :
// si vous ajoutez un menu déroulant #tri-prix dans index.html, vous pouvez
// trier le tableau resultats avant de l'envoyer à afficherProduits(), à
// l'aide de Array.prototype.sort(). Documentez votre choix dans le rapport.

function trierParPrix(resultats, ordre) {
  // TODO Question 3.6.5-b (optionnelle)
  // Vérifie l'ordre de tri et applique le tri en conséquence
  if (ordre === "croissant") {
    return resultats.sort((a, b) => a.prix - b.prix);
  }

  if (ordre === "decroissant" || ordre === "décroissant") {
    return resultats.sort((a, b) => b.prix - a.prix);
  }

  // ordre non reconnu ou "defaut" → ne pas trier
  return resultats;
}
