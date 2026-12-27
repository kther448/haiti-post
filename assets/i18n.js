'use strict';
// English and Spanish interface text, keyed by the French original. Kreyòl stays next to the French in each script.
(()=>{const lang=document.documentElement.lang||'fr',i=lang==='en'?0:lang==='es'?1:-1;
const text={
 "Aucun match dans le flux.": [
  "No games in the feed.",
  "No hay partidos en el flujo."
 ],
 "Flux indisponible.": [
  "Feed unavailable.",
  "Flujo no disponible."
 ],
 "Taux indicatif": [
  "Indicative rate",
  "Tipo orientativo"
 ],
 "Données temporairement indisponibles.": [
  "Data temporarily unavailable.",
  "Datos no disponibles temporalmente."
 ],
 "Population": [
  "Population",
  "Población"
 ],
 "PIB": [
  "GDP",
  "PIB"
 ],
 "Espérance de vie": [
  "Life expectancy",
  "Esperanza de vida"
 ],
 "Population urbaine": [
  "Urban population",
  "Población urbana"
 ],
 "Mode clair": [
  "Light mode",
  "Modo claro"
 ],
 "Mode sombre": [
  "Dark mode",
  "Modo oscuro"
 ],
 "Écouter l’article": [
  "Listen to article",
  "Escuchar artículo"
 ],
 "Arrêter la lecture": [
  "Stop reading",
  "Detener la lectura"
 ],
 "Nom": [
  "Name",
  "Nombre"
 ],
 "E-mail": [
  "Email",
  "Correo electrónico"
 ],
 "Votre messagerie va s’ouvrir. Vérifiez le message avant de l’envoyer.": [
  "Your email app will open. Check the message before sending it.",
  "Se abrirá su aplicación de correo. Verifique el mensaje antes de enviarlo."
 ],
 "Désactiver les alertes": [
  "Turn off alerts",
  "Desactivar las alertas"
 ],
 "Activer les alertes": [
  "Turn on alerts",
  "Activar las alertas"
 ],
 "Alerte info": [
  "Breaking news",
  "Última hora"
 ],
 "Nouvel article": [
  "New article",
  "Nuevo artículo"
 ],
 "Fermer": [
  "Close",
  "Cerrar"
 ],
 "Alertes désactivées.": [
  "Alerts turned off.",
  "Alertas desactivadas."
 ],
 "Alertes activées pendant la consultation du site.": [
  "Alerts are on while the site is open.",
  "Alertas activadas mientras el sitio está abierto."
 ],
 "Préférences et cache de lecture réinitialisés. Vos favoris sont conservés.": [
  "Preferences and reading cache reset. Your saved articles are kept.",
  "Preferencias y caché de lectura restablecidas. Se conservan sus artículos guardados."
 ],
 "Lien copié": [
  "Link copied",
  "Enlace copiado"
 ],
 "Copiez ce lien :": [
  "Copy this link:",
  "Copie este enlace:"
 ],
 "Vidéo indisponible": [
  "Video unavailable",
  "Vídeo no disponible"
 ],
 "Correction AyitiPost": [
  "AyitiPost correction",
  "Corrección AyitiPost"
 ],
 "Article : ": [
  "Article: ",
  "Artículo: "
 ],
 "Erreur constatée :": [
  "Error noticed:",
  "Error detectado:"
 ],
 "Saisissez un mot-clé pour rechercher dans les articles.": [
  "Enter a keyword to search the articles.",
  "Introduzca una palabra clave para buscar en los artículos."
 ],
 "Recherche en cours…": [
  "Searching…",
  "Buscando…"
 ],
 "La recherche est momentanément indisponible.": [
  "Search is temporarily unavailable.",
  "La búsqueda no está disponible en este momento."
 ],
 "La date de fin doit être postérieure à la date de début.": [
  "The end date must be after the start date.",
  "La fecha final debe ser posterior a la fecha inicial."
 ],
 "Chargement…": [
  "Loading…",
  "Cargando…"
 ],
 "Les archives sont momentanément indisponibles.": [
  "The archives are temporarily unavailable.",
  "El archivo no está disponible en este momento."
 ],
 "Enregistré": [
  "Saved",
  "Guardado"
 ],
 "Enregistrer": [
  "Save",
  "Guardar"
 ],
 "Stockage local indisponible": [
  "Local storage unavailable",
  "Almacenamiento local no disponible"
 ],
 "Article retiré": [
  "Article removed",
  "Artículo eliminado"
 ],
 "Article enregistré": [
  "Article saved",
  "Artículo guardado"
 ],
 "Aucun article enregistré pour le moment.": [
  "No saved articles yet.",
  "Todavía no hay artículos guardados."
 ],
 "Retirer": [
  "Remove",
  "Eliminar"
 ],
 "Brouillon préparé. Vérifiez votre téléchargement et faites-le valider avant toute publication.": [
  "Draft prepared. Check your download and have it approved before publishing.",
  "Borrador preparado. Verifique la descarga y solicite su validación antes de publicarlo."
 ],
 "Utilisez un chemin local /assets/uploads/ se terminant par .jpg, .jpeg, .png ou .webp.": [
  "Use a local /assets/uploads/ path ending in .jpg, .jpeg, .png or .webp.",
  "Use una ruta local /assets/uploads/ que termine en .jpg, .jpeg, .png o .webp."
 ],
 "Une image exige un chemin valide, une description, un crédit et un lien vers la source.": [
  "An image needs a valid path, a description, a credit and a link to the source.",
  "Una imagen requiere una ruta válida, una descripción, un crédito y un enlace a la fuente."
 ],
 "Les liens de photo et de licence doivent être en HTTPS.": [
  "Photo and license links must use HTTPS.",
  "Los enlaces de la foto y de la licencia deben usar HTTPS."
 ],
 "Identifiant YouTube invalide.": [
  "Invalid YouTube ID.",
  "Identificador de YouTube no válido."
 ],
 "Renseignez le titre, le résumé, l’auteur, le texte et les sources.": [
  "Fill in the title, summary, author, text and sources.",
  "Indique el título, el resumen, el autor, el texto y las fuentes."
 ],
 "Date invalide.": [
  "Invalid date.",
  "Fecha no válida."
 ],
 "Impossible de préparer le brouillon.": [
  "The draft could not be prepared.",
  "No se pudo preparar el borrador."
 ]
};
window.AP={lang,locale:{fr:'fr-FR',ht:'fr-FR',en:'en-US',es:'es-ES'}[lang]||'fr-FR',tr:(fr,ht)=>{if(lang==='ht')return ht;if(i<0)return fr;const key=fr.trim(),hit=text[key]||text[fr];return hit?fr.replace(fr===key||text[fr]?fr:key,()=>hit[i]):fr}};
})();
