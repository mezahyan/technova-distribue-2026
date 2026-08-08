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
import {
  ajouterAuPanier,
  modifierQuantite,
  retirerDuPanier,
  viderPanier,
  getPanier,
} from "./panier.js";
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
  const produits = getProduits();
  afficherProduits(produits);
  afficherStatistiquesAccueil(produits);
  // Initialiser la barre de recherche / filtres sur la page d'accueil
  initialiserRecherche();

  const listeProduits = document.getElementById("liste-produits");
  if (!listeProduits) {
    return;
  }

  listeProduits.addEventListener("click", (event) => {
    const boutonAjouter = event.target.closest("button.bouton-ajouter");
    if (!boutonAjouter || !listeProduits.contains(boutonAjouter)) {
      return;
    }

    const carteProduit = boutonAjouter.closest("article[data-id]");
    if (!carteProduit) {
      return;
    }

    const idProduit = Number(carteProduit.dataset.id);
    if (Number.isNaN(idProduit)) {
      return;
    }

    ajouterAuPanier(idProduit);
    mettreAJourCompteurPanier();
  });
}

/**
 * Question 3.1.5 - Calcule les statistiques de l'inventaire (module
 * statistiques.js) et les affiche à la fois dans les zones #stat-... de la
 * page et dans la console du navigateur (comme au module 8).
 * @param {Array<Object>} produits
 */
function afficherStatistiquesAccueil(produits) {
  // TODO Question 3.1.5
  const valeurInventaire = calculerValeurInventaire(produits);
  const prixMoyen = calculerPrixMoyen(produits);
  const produitPlusCher = trouverProduitPlusCher(produits);
  const produitMoinsCher = trouverProduitMoinsCher(produits);
  const nombreProduitsEnRupture = compterProduitsEnRupture(produits);

  let statNombre = document.getElementById("stat-nombre");
  if (statNombre) {
    statNombre.textContent = String(produits.length);
  }

  let statValeurInventaire = document.getElementById("stat-valeur");
  if (statValeurInventaire) {
    statValeurInventaire.textContent = valeurInventaire.toFixed(2) + " $";
  }

  let statPrixMoyen = document.getElementById("stat-moyenne");
  if (statPrixMoyen) {
    statPrixMoyen.textContent = prixMoyen.toFixed(2) + " $";
  }

  let statPlusCher = document.getElementById("stat-plus-cher");
  if (statPlusCher) {
    statPlusCher.textContent = produitPlusCher
      ? `${produitPlusCher.nom} (${produitPlusCher.prix})`
      : "-";
  }

  let statMoinsCher = document.getElementById("stat-moins-cher");
  if (statMoinsCher) {
    statMoinsCher.textContent = produitMoinsCher
      ? `${produitMoinsCher.nom} (${produitMoinsCher.prix})`
      : "-";
  }

  // Affichage des produits en rupture dans le champ #stat-rupture
  let statRupture = document.getElementById("stat-rupture");
  if (statRupture) {
    statRupture.textContent = String(nombreProduitsEnRupture);
  }

  console.log("Valeur totale de l'inventaire :", valeurInventaire.toFixed(2));
  console.log("Prix moyen des produits :", prixMoyen.toFixed(2));
  console.log("Produit le plus cher :", produitPlusCher.nom);
  console.log("Produit le moins cher :", produitMoinsCher.nom);
  console.log("Nombre de produits en rupture :", nombreProduitsEnRupture);
}

/**
 * Question 3.4.5 - Initialise la page panier : affiche le panier, gère les
 * clics sur les boutons +/- et "Retirer" (délégation d'évènement sur
 * #corps-panier), le bouton "Vider le panier", et la soumission du
 * formulaire de commande (validation, question 3.5.3 et 3.5.4).
 */
function initialiserPagePanier() {
  // Affiche le panier initialement
  afficherPanier();

  // Délégation d'évènements sur le corps du tableau pour +/- et Retirer
  const corps = document.getElementById("corps-panier");
  if (corps) {
    corps.addEventListener("click", (event) => {
      const btnPlus = event.target.closest(".bouton-plus");
      const btnMoins = event.target.closest(".bouton-moins");
      const btnSupprimer = event.target.closest(".bouton-supprimer");
      const ligne = event.target.closest("tr");
      if (!ligne) return;
      const id = Number(ligne.dataset.id || ligne.getAttribute("data-id"));
      if (Number.isNaN(id)) return;

      const panier = getPanier();
      const item = panier.find((p) => p.idProduit === id);

      if (btnPlus) {
        const nouvelle = item ? item.quantite + 1 : 1;
        modifierQuantite(id, nouvelle);
        afficherPanier();
        mettreAJourCompteurPanier();
        afficherMessage(
          "message-panier",
          "La quantité de cet article a été augmentée",
          "succes",
        );
        return;
      }

      if (btnMoins) {
        const nouvelle = item ? item.quantite - 1 : 0;
        modifierQuantite(id, nouvelle);
        afficherPanier();
        mettreAJourCompteurPanier();
        afficherMessage(
          "message-panier",
          "La quantité de cet article a été diminuée",
          "succes",
        );
        return;
      }

      if (btnSupprimer) {
        retirerDuPanier(id);
        afficherPanier();
        mettreAJourCompteurPanier();
        afficherMessage(
          "message-panier",
          "L'article a été retiré du panier",
          "succes",
        );
        return;
      }
    });
  }

  // Vider le panier
  const btnVider = document.getElementById("vider-panier");
  if (btnVider) {
    btnVider.addEventListener("click", () => {
      viderPanier();
      afficherPanier();
      mettreAJourCompteurPanier();
      afficherMessage("message-panier", "Le Panier a été vidé", "succes");
    });
  }

  // Gestion de la soumission du formulaire de commande (form#form-commande)
  const formCommande = document.getElementById("form-commande");
  if (formCommande) {
    formCommande.addEventListener("submit", (e) => {
      // Validation des champs de la commande
      const nom = document.getElementById("nom-client");
      const courriel = document.getElementById("courriel-client");
      const telephone = document.getElementById("telephone-client");
      const adresse = document.getElementById("adresse-client");

      let valide = true;
      let premierInvalide = null;

      if (!validerChampRequis(nom.value)) {
        afficherErreurChamp(nom, false);
        if (!premierInvalide) premierInvalide = nom;
        valide = false;
      } else {
        afficherErreurChamp(nom, true);
      }

      if (!validerCourriel(courriel.value)) {
        afficherErreurChamp(courriel, false);
        if (!premierInvalide) premierInvalide = courriel;
        valide = false;
      } else {
        afficherErreurChamp(courriel, true);
      }

      if (!validerTelephone(telephone.value)) {
        afficherErreurChamp(telephone, false);
        if (!premierInvalide) premierInvalide = telephone;
        valide = false;
      } else {
        afficherErreurChamp(telephone, true);
      }

      if (!validerChampRequis(adresse.value)) {
        afficherErreurChamp(adresse, false);
        if (!premierInvalide) premierInvalide = adresse;
        valide = false;
      } else {
        afficherErreurChamp(adresse, true);
      }

      if (!valide) {
        e.preventDefault();
        afficherMessage(
          "message-commande",
          "Veuillez corriger les champs en erreur.",
          "erreur",
        );
        if (premierInvalide) premierInvalide.focus();
        return;
      }

      // Tous les champs valides → traiter la commande
      e.preventDefault();
      viderPanier();
      afficherPanier();
      mettreAJourCompteurPanier();
      formCommande.reset();
      afficherMessage(
        "message-commande",
        "Commande confirmée. Merci !",
        "succes",
      );
    });
  }
}

/**
 * Question 3.5.4 - Initialise la page contact : valide et traite la
 * soumission du formulaire de contact.
 */
function initialiserPageContact() {
  // Gestion de la soumission du formulaire de contact
  const formContact = document.getElementById("form-contact");
  if (!formContact) return;

  formContact.addEventListener("submit", (e) => {
    const nom = document.getElementById("nom-contact");
    const courriel = document.getElementById("courriel-contact");
    const sujet = document.getElementById("sujet-contact");
    const messageChamp = document.getElementById("message-contact");

    let valide = true;
    let premierInvalide = null;

    if (!validerChampRequis(nom.value)) {
      afficherErreurChamp(nom, false);
      if (!premierInvalide) premierInvalide = nom;
      valide = false;
    } else {
      afficherErreurChamp(nom, true);
    }

    if (!validerCourriel(courriel.value)) {
      afficherErreurChamp(courriel, false);
      valide = false;
    } else {
      afficherErreurChamp(courriel, true);
    }

    if (!validerChampRequis(sujet.value)) {
      afficherErreurChamp(sujet, false);
      valide = false;
    } else {
      afficherErreurChamp(sujet, true);
    }

    if (!validerChampRequis(messageChamp.value)) {
      afficherErreurChamp(messageChamp, false);
      if (!premierInvalide) premierInvalide = messageChamp;
      valide = false;
    } else {
      afficherErreurChamp(messageChamp, true);
    }

    if (!valide) {
      e.preventDefault();
      afficherMessage(
        "confirmation-contact",
        "Veuillez corriger le champs en erreur.",
        "erreur",
      );
      if (premierInvalide) premierInvalide.focus();
      return;
    }

    // Tous les champs valides: on affiche la confirmation et on réinitialise
    e.preventDefault();
    formContact.reset();
    afficherMessage(
      "confirmation-contact",
      "Message envoyé. Nous vous répondrons bientôt.",
      "succes",
    );
  });
}
