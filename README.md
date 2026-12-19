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

## Édition bilingue et programmes
La navigation française est à la racine, l’édition kreyòl est sous /ht/. Chaque article doit indiquer `lang: fr` ou `lang: ht`. Deux versions traduites peuvent partager une `translation_key` unique ; seules les translations réellement publiées sont liées. Le champ `programme` rattache l’article à une série ; le champ `article_type` distingue actualité, opinion, analyse, entretien, vérification et contenu sponsorisé. La note de correction est visible sur l’article.

Le sitemap d’actualités /news-sitemap.xml est limité aux articles admissibles des 48 dernières heures à la date de construction. Un nouveau build est nécessaire pour actualiser cette fenêtre. Le RSS kreyòl est à /ht/feed.xml.

Le préparateur local /studio/ ne stocke pas les brouillons sur le serveur et ne permet pas de publication. Les exports ont `published: false` et doivent être transférés de manière sûre au responsable. N’utilisez pas le dépôt public pour des brouillons confidentiels. Pour publier, validez le contenu et utilisez Pages CMS/GitHub. Les dates futures ne suffisent pas à programmer un déploiement : un nouveau build reste nécessaire.

L’e-mail officiel communiqué est info@ayiti-post.com. Vérifier la réception avant lancement. La newsletter, l’analytics, le direct, le canal WhatsApp officiel et le formulaire sécurisé nécessitent leurs propres services et URLs. Les documents juridiques sont provisoires. Ne pas activer `launch_ready` avant validation de la rédaction et publication des premiers articles.

## Contrôles après activation
Vérifier un brouillon non publié, puis un article approuvé avec image et vidéo; contrôler la navigation, la recherche, le partage, le sitemap, le RSS et les affichages mobile/desktop. Les formulaires, comptes et statistiques ne sont pas actifs sans configuration externe.

## Édition publique — 19 décembre 2026
L’indexation est activée sur les pages publiques. Les pages de rédaction, brouillons locaux, recherche et favoris restent non indexables. Dans Search Console, vérifier le domaine et envoyer /sitemap.xml et /news-sitemap.xml ; le code public de vérification peut être renseigné dans les paramètres si nécessaire. L’apparition dans les résultats ou Google Actualités dépend des critères et systèmes du moteur de recherche.
Les préférences de lecture (thème et taille), la synthèse vocale si une voix de la langue existe et les alerter de nouvelles publications pendant la consultation sont conservées localement. /updates.json est interrogé toutes les deux minutes lorsque les alertes sont activées. Une installation compatible avec les navigateurs et une lecture hors connexion des articles déjà ouverts sont proposées via le manifeste et le service worker réseau d’abord ; les pages de rédaction et formulaires ne sont pas mises en cache.
Le formulaire de contact et le kit média ouvrent un message dans la messagerie du lecteur ; ils n’envoient pas ni ne stockent de données sur GitHub Pages. Les statistiques globales, abonnements e-mail, notifications lorsque le site est fermé et gestion des rôles restent dépendants d'un service externe, non activé. Le classement des plus lus est affiché seulement si des statistiques réelles ont été renseignées.
