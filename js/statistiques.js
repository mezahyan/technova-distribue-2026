// ============================================================
// statistiques.js
// Partie 3.1 - Bases et boucles (Module 8)
//
// Consigne : les fonctions ci-dessous doivent être écrites à l'aide de
// boucles (for, for...of ou while), et non avec des méthodes de tableau
// comme reduce/map/filter (ces méthodes sont utilisées ailleurs, voir
// partie 3.6). Le but est de démontrer votre maîtrise des boucles de base.
// ============================================================

/**
 * Question 3.1.1 - Calcule la valeur totale de l'inventaire
 * (prix x stock pour chaque produit), à l'aide d'une boucle.
 * @param {Array<Object>} liste - Liste de produits.
 * @returns {number} La valeur totale.
 */
export function calculerValeurInventaire(liste) {
  // TODO Question 3.1.1
  let valeurTotaleInventaire = 0;
  for (let i = 0; i < liste.length; i++) {
    valeurTotaleInventaire += liste[i].prix * liste[i].stock;
  }
  return valeurTotaleInventaire;
}

/**
 * Question 3.1.2 - Calcule le prix moyen des produits de la liste,
 * à l'aide d'une boucle.
 * @param {Array<Object>} liste - Liste de produits.
 * @returns {number} Le prix moyen (0 si la liste est vide).
 */
export function calculerPrixMoyen(liste) {
  // TODO Question 3.1.2
  let sommePrix = 0;
  for (let i = 0; i < liste.length; i++) {
    sommePrix += liste[i].prix;
  }
  if (liste.length === 0) return 0; // Retourne 0 si la liste est vide
  let prixMoyen = sommePrix / liste.length;

  return prixMoyen;
}

/**
 * Question 3.1.3 - Trouve le produit le plus cher de la liste,
 * à l'aide d'une boucle.
 * @param {Array<Object>} liste - Liste de produits.
 * @returns {Object|null} Le produit le plus cher.
 */
export function trouverProduitPlusCher(liste) {
  // TODO Question 3.1.3
  let produitPlusCher = liste[0] || null; // Initialise avec le premier produit ou null si la liste est vide
  for (let i = 1; i < liste.length; i++) {
    if (liste[i].prix > produitPlusCher.prix) {
      produitPlusCher = liste[i];
    }
  }

  return produitPlusCher;
}

/**
 * Question 3.1.3 - Trouve le produit le moins cher de la liste,
 * à l'aide d'une boucle.
 * @param {Array<Object>} liste - Liste de produits.
 * @returns {Object|null} Le produit le moins cher.
 */
export function trouverProduitMoinsCher(liste) {
  // TODO Question 3.1.3
  let produitMoinsCher = liste[0] || null; // Initialise avec le premier produit ou null si la liste est vide
  for (let i = 1; i < liste.length; i++) {
    if (liste[i].prix < produitMoinsCher.prix) {
      produitMoinsCher = liste[i];
    }
  }

  return produitMoinsCher;
}

/**
 * Question 3.1.4 - Compte le nombre de produits en rupture de stock
 * (stock à 0), à l'aide d'une boucle et d'une condition.
 * @param {Array<Object>} liste - Liste de produits.
 * @returns {number} Le nombre de produits en rupture.
 */
export function compterProduitsEnRupture(liste) {
  // TODO Question 3.1.4
  let nombreProduitsEnRupture = 0;
  for (let i = 0; i < liste.length; i++) {
    if (liste[i].stock === 0) {
      nombreProduitsEnRupture++;
    }
  }

  return nombreProduitsEnRupture;
}
