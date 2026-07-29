// ============================================================
// panier.js
// Partie 3.6.1 - Gestion du panier d'achat
//
// Question de recherche 3.6.1 : ce module doit conserver le panier dans le
// localStorage du navigateur, afin que le panier ne soit pas perdu lorsque
// l'utilisateur recharge la page ou revient plus tard. Recherchez le
// fonctionnement de localStorage.getItem/setItem ainsi que JSON.stringify
// et JSON.parse, et expliquez ces notions dans votre rapport.
// ============================================================

const CLE_STOCKAGE = "technova-panier";

// Indice : ces deux fonctions internes (non exportées) peuvent vous servir
// de base pour lire/écrire le panier dans le localStorage.
function chargerPanier() {
  // TODO Question 3.6.1
}

function sauvegarderPanier(panier) {
  // TODO Question 3.6.1
}

/**
 * Retourne le contenu actuel du panier.
 * @returns {Array<{idProduit: number, quantite: number}>}
 */
export function getPanier() {
  // TODO
}

/**
 * Ajoute un produit au panier. Si le produit y est déjà, augmente la quantité.
 * @param {number} idProduit - Identifiant du produit à ajouter.
 * @param {number} [quantite=1] - Quantité à ajouter.
 */
export function ajouterAuPanier(idProduit, quantite = 1) {
  // TODO Question 3.4.4
}

/**
 * Modifie la quantité d'un produit dans le panier. Retire l'article si la
 * quantité devient inférieure ou égale à 0.
 * @param {number} idProduit - Identifiant du produit.
 * @param {number} quantite - Nouvelle quantité.
 */
export function modifierQuantite(idProduit, quantite) {
  // TODO Question 3.4.5
}

/**
 * Retire complètement un produit du panier.
 * @param {number} idProduit - Identifiant du produit à retirer.
 */
export function retirerDuPanier(idProduit) {
  // TODO Question 3.4.5
}

/**
 * Vide complètement le panier.
 */
export function viderPanier() {
  // TODO
}

/**
 * Retourne le nombre total d'articles dans le panier (somme des quantités).
 * @returns {number}
 */
export function getNombreArticles() {
  // TODO Question 3.4.3
}
