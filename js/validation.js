// ============================================================
// validation.js
// Partie 3.5 - Validation de formulaires à l'aide d'expressions
// régulières (regex)
// ============================================================

/**
 * Question 3.5.1 - Valide un format de courriel simple
 * (ex: nom@domaine.com).
 * @param {string} courriel
 * @returns {boolean}
 */
export function validerCourriel(courriel) {
  // TODO Question 3.5.1
}

/**
 * Question 3.5.1 - Valide un numéro de téléphone (ex: 613-555-1234,
 * 6135551234 ou 613.555.1234).
 * @param {string} telephone
 * @returns {boolean}
 */
export function validerTelephone(telephone) {
  // TODO Question 3.5.1
}

/**
 * Question 3.5.2 - Valide qu'un champ texte n'est pas vide
 * (attention aux espaces).
 * @param {string} valeur
 * @returns {boolean}
 */
export function validerChampRequis(valeur) {
  // TODO Question 3.5.2
}

/**
 * Question 3.5.3 - Ajoute ou retire la classe visuelle d'erreur
 * (.champ-invalide, voir CSS question 2.6) sur un champ selon sa validité.
 * @param {HTMLElement} champ - L'élément de formulaire à marquer.
 * @param {boolean} estValide - Résultat de la validation du champ.
 */
export function afficherErreurChamp(champ, estValide) {
  // TODO Question 3.5.3
}
