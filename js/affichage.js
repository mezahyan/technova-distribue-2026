// ============================================================
// affichage.js
// Partie 3.4 - Manipulation avancée du DOM (Module 11)
//
// Consigne : les cartes de produits et les lignes du tableau du panier
// doivent être créées avec document.createElement()/append() (comme dans
// le laboratoire "Créateur de cartes d'affaires"), pas avec innerHTML.
// ============================================================

import { getProduitParId } from "./produits.js";
import { getPanier, getNombreArticles } from "./panier.js";

/**
 * Question 3.4.1 - Construit dynamiquement une carte HTML pour un produit.
 * La carte doit être un <article class="carte-produit"> et contenir :
 * une image, un badge de stock (classe badge-stock, + rupture si stock à 0),
 * le nom (h3), la description (p.description), le prix (p.prix) et un
 * bouton (.bouton-ajouter), désactivé si le produit est en rupture.
 * N'oubliez pas de mettre l'id du produit dans un attribut data-id sur
 * l'article, pour pouvoir le retrouver plus tard.
 * @param {Object} produit - Le produit à afficher.
 * @returns {HTMLElement} L'élément <article> représentant la carte produit.
 */
export function creerCarteProduit(produit) {
  // TODO Question 3.4.1
}

/**
 * Question 3.4.1 - Affiche une liste de produits dans le conteneur
 * #liste-produits (vider le conteneur avant d'afficher les nouvelles cartes).
 * Si la liste est vide, afficher un message à l'utilisateur.
 * @param {Array<Object>} listeProduits - Les produits à afficher.
 */
export function afficherProduits(listeProduits) {
  // TODO Question 3.4.1
}

/**
 * Question 3.4.3 - Met à jour le compteur d'articles (#compteur-panier)
 * affiché dans l'en-tête, sur toutes les pages.
 */
export function mettreAJourCompteurPanier() {
  // TODO Question 3.4.3
}

/**
 * Question 3.4.2 - Affiche le contenu du panier dans le tableau
 * #corps-panier de panier.html (une ligne <tr> par article, avec des
 * boutons +/- pour la quantité et un bouton pour retirer l'article).
 * Doit aussi mettre à jour le total affiché (#total-panier).
 */
export function afficherPanier() {
  // TODO Question 3.4.2
}

/**
 * Question 3.4.6 - Affiche un message (succès ou erreur) créé dynamiquement
 * dans un conteneur donné, puis le retire après quelques secondes.
 * @param {string} conteneurId - id de l'élément où insérer le message.
 * @param {string} texte - Texte du message.
 * @param {"succes"|"erreur"} [type="succes"] - Type de message.
 */
export function afficherMessage(conteneurId, texte, type = "succes") {
  // TODO Question 3.4.6
}
