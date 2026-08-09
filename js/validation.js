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

  // Validation simple d'un courriel : on vérifie qu'il y a du texte
  // non-espace avant et après un `@`, puis un point et un domaine.
  // Ce regex n'essaie pas de couvrir tous les cas valides selon la RFC,
  // mais convient pour la validation côté client dans ce projet.
  if (typeof courriel !== "string") return false;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(courriel.trim());
}

/**
 * Question 3.5.1 - Valide un numéro de téléphone (ex: 613-555-1234,
 * 6135551234 ou 613.555.1234).
 * @param {string} telephone
 * @returns {boolean}
 */
export function validerTelephone(telephone) {
  // TODO Question 3.5.1

  // Accepte les formats : 613-555-1234, 613.555.1234, 613 555 1234, 6135551234
  // On autorise séparateurs espace, tiret ou point entre blocs 3-3-4.
  if (typeof telephone !== "string") return false;
  const re = /^\s*\d{3}[-.\s]?\d{3}[-.\s]?\d{4}\s*$/;
  return re.test(telephone);
}

/**
 * Question 3.5.2 - Valide qu'un champ texte n'est pas vide
 * (attention aux espaces).
 * @param {string} valeur
 * @returns {boolean}
 */
export function validerChampRequis(valeur) {
  // TODO Question 3.5.2

  // Un champ requis est valide si, après suppression des espaces
  // en début/fin (avec la fonction trim), la chaîne n'est pas vide.
  if (typeof valeur !== "string") return false;
  return valeur.trim().length > 0;
}

/**
 * Question 3.5.3 - Ajoute ou retire la classe visuelle d'erreur
 * (.champ-invalide, voir CSS question 2.6) sur un champ selon sa validité.
 * @param {HTMLElement} champ - L'élément de formulaire à marquer.
 * @param {boolean} estValide - Résultat de la validation du champ.
 */
export function afficherErreurChamp(champ, estValide) {
  // TODO Question 3.5.3

  // `champ` est un élément de formulaire (input, textarea, select...).
  // On ajoute la classe `.champ-invalide` lorsque la validation échoue
  // et on la retire lorsque le champ devient valide.
  if (!champ || !champ.classList) return;

  const classe = "champ-invalide";
  const wrapper = champ.closest(".groupe-champ");
  if (estValide) {
    champ.classList.remove(classe);
    if (wrapper) wrapper.classList.remove(classe);
    champ.removeAttribute("aria-invalid");
  } else {
    champ.classList.add(classe);
    if (wrapper) wrapper.classList.add(classe);
    champ.setAttribute("aria-invalid", "true");
  }
}
