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
  {
    id: 1,
    nom: "Nuggets de poulet croustillants",
    description:
      "Une boîte de nuggets de poulet dorés et croustillants, accompagnés de quelques frites, avec une panure bien dorée et un aspect appétissant.",
    prix: 6.5,
    categorie: "Fast-food",
    image: "img/Nuggets_de_poulet_croustillants.jpg",
    stock: 12,
  },
  {
    id: 2,
    nom: "Tacos bœuf et légumes",
    description:
      "Deux tacos garnis de viande hachée épicée, de fromage fondu, de tomates fraîches et de laitue croquante, nappés de sauce blanche.",
    prix: 7.5,
    categorie: "Fast-food",
    image: "img/Tacos_bœuf_et_legumes.jpg",
    stock: 20,
  },
  {
    id: 3,
    nom: "Burger gourmand",
    description:
      "Un burger avec un bun doré parsemé de graines de sésame, steak juteux, feuille de laitue et tranche de tomate, accompagné de frites croustillantes.",
    prix: 9.5,
    categorie: "Fast-food",
    image: "img/Burger_gourmand.jpg",
    stock: 8,
  },
  {
    id: 4,
    nom: "Pizza quatre fromages",
    description:
      "Une part de pizza généreuse avec une croûte fine, une couche de sauce tomate et du fromage fondu bien gratiné.",
    prix: 12.99,
    categorie: "Fast-food",
    image: "img/Pizza.jpg",
    stock: 0,
  },
  {
    id: 5,
    nom: "Poulet frit et frites",
    description:
      "Une boîte de poulet frit croustillant accompagnée de frites dorées, avec une panure bien croustillante.",
    prix: 10.5,
    categorie: "Fast-food",
    image: "img/Poulet_frit_frites.jpg",
    stock: 15,
  },
  {
    id: 6,
    nom: "Frites croustillantes",
    description:
      "Un tas de frites dorées et croustillantes, bien épaisses, avec une texture légèrement brillante.",
    prix: 3.9,
    categorie: "Accompagnement",
    image: "img/Frites_croustillantes.jpg",
    stock: 30,
  },
  {
    id: 7,
    nom: "Wrap grillé au fromage",
    description:
      "Un wrap bien chaud, grillé avec des marques de cuisson, rempli de viande hachée, de fromage fondu et d’une sauce crémeuse.",
    prix: 7.8,
    categorie: "Fast-food",
    image: "img/Wrap_grille_au_fromage.jpg",
    stock: 10,
  },
  {
    id: 8,
    nom: "Empanadas maison",
    description:
      "Chaussons dorés et brillants au four, remplis d’une garniture savoureuse, posés sur une planche en bois.",
    prix: 5.5,
    categorie: "Dessert",
    image: "img/Empanadas_maison.jpg",
    stock: 18,
  },
];

/**
 * Question 3.2.2 - Retourne la liste complète des produits.
 * @returns {Array<Object>} La liste des produits.
 */
export function getProduits() {
  // TODO Question 3.2.2

  // Retourne la liste complète des produits
  return produits;
}

/**
 * Question 3.2.2 - Retourne un produit selon son identifiant.
 * @param {number} id - Identifiant du produit recherché.
 * @returns {Object|undefined} Le produit trouvé, ou undefined.
 */
export function getProduitParId(id) {
  // TODO Question 3.2.2

  // Utilisation de la méthode find() pour rechercher le produit par son id
  const produit = produits.find((produit) => produit.id === id);

  // Vérification si le produit a été trouvé, sinon afficher un message d'erreur dans la console
  if (!produit) {
    console.error(`Produit avec l'id ${id} non trouvé.`);
  }

  return produit;
}

/**
 * Question 3.2.3 - Filtre les produits selon une catégorie donnée.
 * @param {string} categorie - Catégorie à filtrer ("Toutes" pour ne rien filtrer).
 * @returns {Array<Object>} Les produits de la catégorie choisie.
 */
export function filtrerParCategorie(categorie) {
  // TODO Question 3.2.3

  // Si la catégorie est "Toutes", on retourne tous les produits
  if (categorie.toLowerCase() === "toutes") {
    return produits;
  } else {
    // Sinon, on filtre les produits par la catégorie donnée (insensible à la casse)
    //la fonction toLowerCase() est utilisée pour comparer les catégories en minuscules, afin d'éviter les problèmes de casse.
    return produits.filter(
      (produit) => produit.categorie.toLowerCase() === categorie.toLowerCase(),
    );
  }
}

/**
 * Question 3.2.4 - Recherche les produits dont le nom contient le texte donné
 * (recherche insensible à la casse).
 * @param {string} texte - Texte recherché.
 * @returns {Array<Object>} Les produits correspondants.
 */
export function rechercherParNom(texte) {
  // TODO Question 3.2.4

  // Convertir le texte en minuscules pour la comparaison
  const texteMinuscule = texte.toLowerCase();

  return produits.filter((produit) => {
    // Convertir le nom du produit en minuscules pour la comparaison
    const nomMinuscule = produit.nom.toLowerCase();

    // Vérifier si le nom du produit contient le texte recherché
    return nomMinuscule.includes(texteMinuscule);
  });
}

/**
 * Question 3.6.2 (question de recherche) - Retourne la liste des catégories
 * uniques présentes dans l'inventaire. Indice : recherchez l'objet Set de
 * Javascript et documentez son fonctionnement dans votre rapport.
 * @returns {Array<string>} Les catégories uniques.
 */
export function getCategories() {
  // TODO Question 3.6.2

  // Utilisation d'un Set pour stocker les catégories uniques
  const toutesLesCategories = new Set();

  // Parcourir tous les produits et ajouter leur catégorie au Set
  for (const produit of produits) {
    toutesLesCategories.add(produit.categorie);
  }

  // Convertir le Set en tableau
  const tableauCategories = [...toutesLesCategories];

  // Retourner le tableau des catégories uniques
  return tableauCategories;
}
