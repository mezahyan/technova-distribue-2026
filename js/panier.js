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

  //  Cette fonction lit et parse le panier depuis localStorage

  const panierJSON = localStorage.getItem(CLE_STOCKAGE);

  if (!panierJSON) {
    return [];
  }

  try {
    const panier = JSON.parse(panierJSON);
    if (Array.isArray(panier)) {
      return panier;
    }
  } catch (error) {
    console.error(
      "Impossible de charger le panier depuis localStorage :",
      error,
    );
  }

  return [];
}

function sauvegarderPanier(panier) {
  // TODO Question 3.6.1

  //écrit le panier en JSON

  localStorage.setItem(CLE_STOCKAGE, JSON.stringify(panier));
}

/**
 * Retourne le contenu actuel du panier.
 * @returns {Array<{idProduit: number, quantite: number}>}
 */
export function getPanier() {
  return chargerPanier();
}

/**
 * Ajoute un produit au panier. Si le produit y est déjà, augmente la quantité.
 * @param {number} idProduit - Identifiant du produit à ajouter.
 * @param {number} [quantite=1] - Quantité à ajouter.
 */
export function ajouterAuPanier(idProduit, quantite = 1) {
  // TODO Question 3.4.4
  const panier = chargerPanier();
  const article = panier.find((item) => item.idProduit === idProduit);

  if (article) {
    article.quantite += quantite; //Si le produit existe déjà dans le panier, on augmente sa quantité.
  } else {
    panier.push({ idProduit, quantite }); // Si le produit n'est pas dans le panier, on l'ajoute dans le panier
  }

  //On sauvegarge le produit dans le panier
  sauvegarderPanier(panier);

  //On retourne le panier
  return panier;
}

/**
 * Modifie la quantité d'un produit dans le panier. Retire l'article si la
 * quantité devient inférieure ou égale à 0.
 * @param {number} idProduit - Identifiant du produit.
 * @param {number} quantite - Nouvelle quantité.
 */
export function modifierQuantite(idProduit, quantite) {
  // TODO Question 3.4.5
  const panier = chargerPanier();
  const index = panier.findIndex((item) => item.idProduit === idProduit);
  if (index === -1) {
    return panier;
  }

  if (quantite > 0) {
    panier[index].quantite = quantite;
  } else {
    panier.splice(index, 1);
  }

  sauvegarderPanier(panier);
  return panier;
}

/**
 * Retire complètement un produit du panier.
 * @param {number} idProduit - Identifiant du produit à retirer.
 */
export function retirerDuPanier(idProduit) {
  // TODO Question 3.4.5
  const panier = chargerPanier();
  const nouveauPanier = panier.filter((item) => item.idProduit !== idProduit);
  sauvegarderPanier(nouveauPanier);
  return nouveauPanier;
}

/**
 * Vide complètement le panier.
 */
export function viderPanier() {
  // TODO Question 3.4.5
  const panierVide = [];
  sauvegarderPanier(panierVide);
  return panierVide;
}

/**
 * Retourne le nombre total d'articles dans le panier (somme des quantités).
 * @returns {number}
 */
export function getNombreArticles() {
  // TODO Question 3.4.3
  return chargerPanier().reduce(
    (total, article) => total + article.quantite,
    0,
  );
}
