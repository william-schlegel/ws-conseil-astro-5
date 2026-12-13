---
brief: "J’ai refondu la plateforme de Stimshop pour que ses clients puissent gérer ensemble leurs applications, leurs licences et leurs appareils connectés."
client: "clt-stimshop"
heroImage: "../../assets/images/ucheckin-hero.png"
heroImageAlt: "Tableau de bord UcheckIn avec les applications, licences et appareils"
name: "Plateforme UcheckIn"
running: false
slug: "plateforme-ucheckin"
startDate: "2021-12-20"
endDate: "2024-10-31"
roles:
  - "role-moa"
  - "role-moe"
categories:
  - "cat-saas"
technos:
  - "tech-next"
  - "tech-js"
  - "tech-ts"
  - "tech-keystone"
---

Au fil des années, [Stimshop](/project/stimshop-wi-us) a élargi sa gamme de produits. La première version d’UcheckIn ne couvrait plus tous les usages. Il fallait servir aussi bien les développeurs qui intégraient notre technologie que les équipes chargées de faire vivre les applications.

## Une application, plusieurs métiers

Un développeur pouvait télécharger le kit de développement, créer une application et gérer sa licence. Il pouvait ensuite inviter des collègues à prendre en charge les contenus. Pour un événement, par exemple, l’équipe pouvait préparer les signaux ultrasonores à détecter et les notifications associées.

## Une place pour les appareils de terrain

Avec [UMIT](/project/umit), une nouvelle question se posait. Comment retrouver au bureau les mesures enregistrées par un technicien sur son téléphone ? J’ai développé la partie serveur qui recevait les données lors de la synchronisation, ainsi que l’interface de gestion des appareils.

Pour cette refonte, j’ai utilisé **Keystone 6** pour la gestion des contenus et **Next.js** pour l’espace client, qui regroupait aussi les événements et les paiements en ligne.
