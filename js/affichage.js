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

  console.log("Création de la carte pour le produit :", produit.nom);

  // Création de l'élément <article> pour la carte produit
  const article = document.createElement("article");
  article.classList.add("carte-produit");
  article.setAttribute("data-id", produit.id);

  // Création de l'image du produit
  const image = document.createElement("img");
  image.src = produit.image;
  image.alt = produit.description;
  article.appendChild(image); // Ajout de l'image à l'article

  // Création du badge de stock
  const badgeStock = document.createElement("span");
  badgeStock.classList.add("badge-stock");

  // Ajout de la classe "rupture" si le stock est à 0
  if (produit.stock === 0) {
    badgeStock.classList.add("rupture");
    badgeStock.textContent = "Rupture de stock";
  } else {
    badgeStock.textContent = `En stock : ${produit.stock}`;
  }
  article.appendChild(badgeStock);

  // Création du nom du produit
  const nom = document.createElement("h3");
  nom.textContent = produit.nom;
  article.appendChild(nom);

  // Création de la description du produit
  const description = document.createElement("p");
  description.classList.add("description");
  description.textContent = produit.description;
  article.appendChild(description);

  // Création du prix du produit
  const prix = document.createElement("p");
  prix.classList.add("prix");
  prix.textContent = `${produit.prix.toFixed(2)} $`; // Affichage du prix avec deux décimales et le symbole "$"
  article.appendChild(prix);

  // Création du bouton "Ajouter au panier"
  const boutonAjouter = document.createElement("button");
  boutonAjouter.classList.add("bouton-ajouter");
  boutonAjouter.textContent = "Ajouter au panier";
  // Désactivation du bouton si le produit est en rupture de stock
  if (produit.stock === 0) {
    boutonAjouter.disabled = true;
  }
  article.appendChild(boutonAjouter);

  // Retour de l'élément <article> représentant la carte produit
  return article;
}

/**
 * Question 3.4.1 - Affiche une liste de produits dans le conteneur
 * #liste-produits (vider le conteneur avant d'afficher les nouvelles cartes).
 * Si la liste est vide, afficher un message à l'utilisateur.
 * @param {Array<Object>} listeProduits - Les produits à afficher.
 */
export function afficherProduits(listeProduits) {
  // TODO Question 3.4.1

  // Récupérer le conteneur #liste-produits
  const conteneurListeProduits = document.getElementById("liste-produits");

  // Vérifier si le conteneur existe avant de continuer
  if (!conteneurListeProduits) {
    console.error("Le conteneur #liste-produits n'existe pas dans le DOM.");
    return null;
  }

  conteneurListeProduits.innerHTML = ""; // Vider le conteneur avant d'afficher les nouvelles cartes

  if (listeProduits.length === 0) {
    const message = document.createElement("p");
    message.textContent = "Désolé, aucun produit trouvé.";
    message.classList.add("message-produit-vide");
    conteneurListeProduits.appendChild(message);
  } else {
    listeProduits.forEach((produit) => {
      const carte = creerCarteProduit(produit);
      conteneurListeProduits.appendChild(carte);
    });
  }
}

/**
 * Question 3.4.3 - Met à jour le compteur d'articles (#compteur-panier)
 * affiché dans l'en-tête, sur toutes les pages.
 */
export function mettreAJourCompteurPanier() {
  const nombreArticles = getNombreArticles();

  // Récupérer le conteneur #compteur-panier
  const compteur = document.getElementById("compteur-panier");

  // Vérifier si le conteneur existe avant de continuer
  if (!compteur) {
    console.error("Le conteneur #compteur-panier n'existe pas dans le DOM.");
    return null;
  }

  console.log(
    "Mise à jour du compteur d'articles dans le panier :",
    nombreArticles,
  );

  compteur.textContent = String(nombreArticles);
}

/**
 * Question 3.4.2 - Affiche le contenu du panier dans le tableau
 * #corps-panier de panier.html (une ligne <tr> par article, avec des
 * boutons +/- pour la quantité et un bouton pour retirer l'article).
 * Doit aussi mettre à jour le total affiché (#total-panier).
 */
export function afficherPanier() {
  // TODO Question 3.4.2
  console.log("Affichage du panier...");

  const panier = getPanier();
  const corpsPanier = document.getElementById("corps-panier");
  const totalPanier = document.getElementById("total-panier");

  // Vérifier si le conteneur existe avant de continuer
  if (!corpsPanier || !totalPanier) {
    console.error(
      "Le conteneur #corps-panier ou #total-panier n'existe pas dans le DOM.",
    );
    return null;
  }

  corpsPanier.innerHTML = ""; // Vider le conteneur avant d'afficher les nouvelles lignes
  totalPanier.textContent = "0.00 $"; // Réinitialiser le total à 0

  console.log("Nombre d'articles dans le panier :", getNombreArticles());

  // Vérifier si le panier est vide
  if (panier.length === 0) {
    const message = document.createElement("tr");
    message.innerHTML =
      '<td colspan="5" class="message-produit-vide">Votre panier est vide.</td>'; // Message affiché sur toute la largeur du tableau
    corpsPanier.appendChild(message);
    totalPanier.textContent = "0.00 $";
  } else {
    // Parcourir les articles du panier et créer une ligne pour chacun

    // POur calculer le total du panier
    let total = 0;

    panier.forEach((article) => {
      // Récupérer les détails du produit correspondant à l'article du panier
      const produit = getProduitParId(article.idProduit);

      console.log("Détails du produit correspondant :", produit);

      if (produit) {
        // Création d'une ligne <tr> pour l'article
        const ligne = document.createElement("tr");
        // Stocker l'id produit sur la ligne pour faciliter la délégation
        ligne.dataset.id = String(article.idProduit);

        // Ajouter la colonne Nom
        const tdNom = document.createElement("td");
        tdNom.textContent = produit.nom;
        ligne.appendChild(tdNom);

        // Ajouter la colonne Prix unitaire
        const tdPrixUnitaire = document.createElement("td");
        tdPrixUnitaire.textContent = `${produit.prix.toFixed(2)} $`;
        ligne.appendChild(tdPrixUnitaire);

        // Ajouter la colonne Quantité avec boutons +/-
        const tdQuantite = document.createElement("td");
        const controleQuantite = document.createElement("div");
        controleQuantite.classList.add("controle-quantite");

        const boutonMoins = document.createElement("button");
        boutonMoins.classList.add("bouton-moins");
        boutonMoins.textContent = "-";

        const spanQuantite = document.createElement("span");
        spanQuantite.classList.add("quantite");
        // Utiliser la quantité stockée dans le panier (article.quantite)
        spanQuantite.textContent = String(article.quantite);

        const boutonPlus = document.createElement("button");
        boutonPlus.classList.add("bouton-plus");
        boutonPlus.textContent = "+";

        controleQuantite.appendChild(boutonMoins);
        controleQuantite.appendChild(spanQuantite);
        controleQuantite.appendChild(boutonPlus);
        tdQuantite.appendChild(controleQuantite);
        ligne.appendChild(tdQuantite);

        // Ajouter la colonne Total pour cet article
        const tdTotalArticle = document.createElement("td");
        const totalArticle = produit.prix * article.quantite;
        console.log(
          `Calcul du total pour l'article ${produit.nom} : ${produit.prix} * ${article.quantite} = ${totalArticle}`,
        );

        tdTotalArticle.textContent = `${totalArticle.toFixed(2)} $`;

        ligne.appendChild(tdTotalArticle);

        // Ajouter la colonne Retirer avec un bouton
        const tdRetirer = document.createElement("td");
        const boutonRetirer = document.createElement("button");
        boutonRetirer.textContent = "Retirer";
        boutonRetirer.classList.add("bouton-supprimer");
        tdRetirer.appendChild(boutonRetirer);
        ligne.appendChild(tdRetirer);

        // Ajouter la ligne au corps du tableau
        corpsPanier.appendChild(ligne);

        // Ajouter le total de cet article au total général du panier
        total += totalArticle;
      }
    });

    // Mettre à jour le total du panier affiché
    totalPanier.textContent = `${total.toFixed(2)} $`;
  }

  console.log("Affichage du panier terminé.");
}

/**
 * Question 3.4.6 - Affiche un message (succès ou erreur) créé dynamiquement
 * dans un conteneur donné, puis le retire après quelques secondes.
 * @param {string} conteneurId - id de l'élément où insérer le message.
 * @param {string} texte - Texte du message.
 * @param {"succes"|"erreur"} [type="succes"] - Type de message.
 */
export function afficherMessage(conteneurId, texte, type = "succes") {
  const conteneur = document.getElementById(conteneurId);
  if (!conteneur) {
    console.error(`Conteneur de message introuvable : ${conteneurId}`);
    return null;
  }

  const message = document.createElement("div");
  // Utiliser la classe complète attendue par le CSS : "message-succes" ou "message-erreur"
  const classe = type === "erreur" ? "message-erreur" : "message-succes";
  message.classList.add(classe);
  // Accessibilité : annoncer le message aux technologies d'assistance
  message.setAttribute("role", "status");
  message.setAttribute("aria-live", "polite");
  message.textContent = texte;

  conteneur.appendChild(message);

  window.setTimeout(() => {
    if (message.parentElement === conteneur) {
      conteneur.removeChild(message);
    }
  }, 5000);

  return message;
}
