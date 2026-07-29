// ============================================================
// main.js
// Point d'entrée de l'application - initialise chaque page
//
// La structure de routage ci-dessous est fournie : elle détecte sur
// quelle page on se trouve (en cherchant un élément clé) et appelle la
// fonction d'initialisation appropriée. Vous devez compléter le contenu
// de chaque fonction en utilisant les modules importés.
// ============================================================

import { getProduits } from "./produits.js";
import {
  calculerValeurInventaire,
  calculerPrixMoyen,
  trouverProduitPlusCher,
  trouverProduitMoinsCher,
  compterProduitsEnRupture,
} from "./statistiques.js";
import {
  afficherProduits,
  mettreAJourCompteurPanier,
  afficherPanier,
  afficherMessage,
} from "./affichage.js";
import { initialiserRecherche } from "./recherche.js";
import { ajouterAuPanier, modifierQuantite, retirerDuPanier, viderPanier } from "./panier.js";
import {
  validerCourriel,
  validerTelephone,
  validerChampRequis,
  afficherErreurChamp,
} from "./validation.js";

document.addEventListener("DOMContentLoaded", () => {
  mettreAJourCompteurPanier();

  if (document.getElementById("liste-produits")) {
    initialiserPageAccueil();
  }
  if (document.getElementById("corps-panier")) {
    initialiserPagePanier();
  }
  if (document.getElementById("form-contact")) {
    initialiserPageContact();
  }
});

/**
 * Question 3.2.5, 3.3.x, 3.4.x - Initialise la page d'accueil : affiche les
 * produits, active la recherche/filtre, calcule et affiche les statistiques,
 * et gère le clic sur les boutons "Ajouter au panier" (délégation d'évènement
 * sur #liste-produits, voir question 3.4.4).
 */
function initialiserPageAccueil() {
  // TODO Question 3.4.4 et suivantes
}

/**
 * Question 3.1.5 - Calcule les statistiques de l'inventaire (module
 * statistiques.js) et les affiche à la fois dans les zones #stat-... de la
 * page et dans la console du navigateur (comme au module 8).
 * @param {Array<Object>} produits
 */
function afficherStatistiquesAccueil(produits) {
  // TODO Question 3.1.5
}

/**
 * Question 3.4.5 - Initialise la page panier : affiche le panier, gère les
 * clics sur les boutons +/- et "Retirer" (délégation d'évènement sur
 * #corps-panier), le bouton "Vider le panier", et la soumission du
 * formulaire de commande (validation, question 3.5.3 et 3.5.4).
 */
function initialiserPagePanier() {
  // TODO Question 3.4.5, 3.5.3, 3.5.4
}

/**
 * Question 3.5.4 - Initialise la page contact : valide et traite la
 * soumission du formulaire de contact.
 */
function initialiserPageContact() {
  // TODO Question 3.5.4
}
