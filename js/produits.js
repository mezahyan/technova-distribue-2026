// ============================================================
// produits.js
// Partie 3.2 - Objets, fonctions et modules (Module 9)
// ============================================================

// Les données de l'inventaire sont fournies afin que toutes les équipes
// travaillent avec le même jeu de données de départ. Vous pouvez modifier
// le thème de la boutique et les produits (voir énoncé, mise en contexte),
// mais vous devez conserver au minimum 8 produits et au moins 3 catégories,
// avec les mêmes propriétés (id, nom, description, prix, categorie, image, stock).
export const produits = [
  { id: 1, nom: "Casque audio sans fil",   description: "Casque circum-aural Bluetooth avec réduction de bruit active.", prix: 79.99,  categorie: "Audio",       image: "img/casque.png",    stock: 12 },
  { id: 2, nom: "Souris ergonomique",       description: "Souris sans fil ergonomique, capteur optique 1600 DPI.",        prix: 34.50,  categorie: "Accessoires", image: "img/souris.png",    stock: 20 },
  { id: 3, nom: "Clavier mécanique RGB",    description: "Clavier mécanique rétroéclairé avec interrupteurs bleus.",      prix: 89.99,  categorie: "Accessoires", image: "img/clavier.png",   stock: 8  },
  { id: 4, nom: "Montre connectée",         description: "Montre intelligente avec suivi d'activité et notifications.",   prix: 149.99, categorie: "Portable",    image: "img/montre.png",    stock: 0  },
  { id: 5, nom: "Enceinte Bluetooth",       description: "Enceinte portative résistante à l'eau, autonomie de 12h.",      prix: 59.99,  categorie: "Audio",       image: "img/enceinte.png",  stock: 15 },
  { id: 6, nom: "Chargeur sans fil",        description: "Socle de recharge à induction compatible Qi, 15W.",            prix: 24.99,  categorie: "Accessoires", image: "img/chargeur.png",  stock: 30 },
  { id: 7, nom: "Webcam HD",                description: "Webcam 1080p avec microphone intégré pour visioconférence.",    prix: 45.00,  categorie: "Accessoires", image: "img/webcam.png",    stock: 10 },
  { id: 8, nom: "Bloc d'alimentation portatif 20000mAh", description: "Batterie externe haute capacité, double port USB.", prix: 39.99,  categorie: "Portable",    image: "img/powerbank.png", stock: 18 },
];

/**
 * Question 3.2.2 - Retourne la liste complète des produits.
 * @returns {Array<Object>} La liste des produits.
 */
export function getProduits() {
  // TODO Question 3.2.2
}

/**
 * Question 3.2.2 - Retourne un produit selon son identifiant.
 * @param {number} id - Identifiant du produit recherché.
 * @returns {Object|undefined} Le produit trouvé, ou undefined.
 */
export function getProduitParId(id) {
  // TODO Question 3.2.2
}

/**
 * Question 3.2.3 - Filtre les produits selon une catégorie donnée.
 * @param {string} categorie - Catégorie à filtrer ("Toutes" pour ne rien filtrer).
 * @returns {Array<Object>} Les produits de la catégorie choisie.
 */
export function filtrerParCategorie(categorie) {
  // TODO Question 3.2.3
}

/**
 * Question 3.2.4 - Recherche les produits dont le nom contient le texte donné
 * (recherche insensible à la casse).
 * @param {string} texte - Texte recherché.
 * @returns {Array<Object>} Les produits correspondants.
 */
export function rechercherParNom(texte) {
  // TODO Question 3.2.4
}

/**
 * Question 3.6.2 (question de recherche) - Retourne la liste des catégories
 * uniques présentes dans l'inventaire. Indice : recherchez l'objet Set de
 * Javascript et documentez son fonctionnement dans votre rapport.
 * @returns {Array<string>} Les catégories uniques.
 */
export function getCategories() {
  // TODO Question 3.6.2
}
