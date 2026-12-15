# AyitiPost — Édition numérique

Site Jekyll sur GitHub Pages. Les articles publiés sont des fichiers Markdown statiques, avec URLs individuelles. Aucun serveur Supabase nécessaire.

## Activation de la rédaction (propriétaire)
1. Connecter [Pages CMS](https://app.pagescms.org/) à GitHub et autoriser uniquement ce dépôt.
2. Sélectionner `kther448/haiti-post`, branche main. Le fichier `.pages.yml` configure articles, médias, journalistes et paramètres.
3. Inviter uniquement des membres de confiance par e-mail. Le plan gratuit ne garantit pas une séparation entre auteur, validateur et éditeur. Le dépôt est public : **un brouillon enregistré, une photo uploadée ou une donnée personnelle peut être visible sur GitHub même si le site ne l'affiche pas.** Préparer les contenus confidentiels hors dépôt. Ne pas enregistrer de secrets.
4. Créer un article, renseigner titre, résumé, auteur, date, rubrique, texte, sources et crédits. La case `published` reste décochée jusqu'à validation. Cocher puis enregistrer pour publier. Le déploiement de GitHub Pages peut prendre quelques minutes. Les articles avec date future requièrent une reconstruction du site après cette date.
5. Dans Paramètres, saisir l'adresse officielle, le formulaire de contributions, la newsletter, la diffusion en direct et les liens sociaux vérifiés. Les liens sociaux préremplis suivent le nom @ayitipost mais n'ont pas été vérifiés.
6. Si souhaité, configurer Cloudflare Web Analytics et saisir le jeton **public** du snippet. Renseigner les classements populaires uniquement selon des statistiques réelles (pas de comptage automatique des plus lus). Les services externes restent désactivés tant qu'ils ne sont pas configurés. Ne pas saisir de clé secrète.
7. Vérifier les mentions légales et la confidentialité, publier de vrais articles, puis activer `launch_ready`. Avant cela, noindex est conservé. Le sitemap et le RSS sont générés automatiquement. Soumettre le sitemap à Search Console après vérification de propriété. Google News et la visibilité ne sont pas garantis.
8. Les images d'article sont limitées à 2 MB à l'upload. Les compresser en WebP/JPEG avant envoi; le site ne réencode pas automatiquement les médias.

Les fichiers du site sont servis à partir de `main` par GitHub Pages. Pour un domaine personnalisé, mettre à jour url/baseurl dans `_config.yml` après sa configuration. Les anciennes pages de démonstration ne sont pas des articles publiés et renvoient vers les dernières nouvelles.

## Contrôles après activation
Vérifier un brouillon non publié, puis un article approuvé avec image et vidéo; contrôler la navigation, la recherche, le partage, le sitemap, le RSS et les affichages mobile/desktop. Les formulaires, comptes et statistiques ne sont pas actifs sans configuration externe.
