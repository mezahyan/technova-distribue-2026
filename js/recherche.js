// ============================================================
// recherche.js
// Partie 3.3 - Recherche d'éléments HTML et évènements (Module 10)
// ============================================================

import { filtrerParCategorie, getCategories } from "./produits.js";
import { afficherProduits } from "./affichage.js";

// Fonction interne appelée chaque fois que l'utilisateur tape dans la
// recherche ou change le filtre de catégorie.
function appliquerFiltres() {
  // TODO Question 3.3.4
  // 1. Lire la valeur du champ #recherche-nom et du menu #filtre-categorie
  // 2. Filtrer les produits (filtrerParCategorie, puis un filtre sur le nom)
  // 3. Appeler afficherProduits() avec le résultat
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
}

// Question de recherche 3.6.5-b (optionnelle, au choix de l'équipe) :
// si vous ajoutez un menu déroulant #tri-prix dans index.html, vous pouvez
// trier le tableau resultats avant de l'envoyer à afficherProduits(), à
// l'aide de Array.prototype.sort(). Documentez votre choix dans le rapport.
