---
brief: "Un cours, trois points de vue. Avec Fitlink, le club organise la séance, le coach la retrouve dans son agenda et l’adhérent réserve sa place."
heroImage: "../../assets/images/fitlink-hero.png"
heroImageAlt: "Première page d’accueil de la plateforme de réservation sportive"
name: "Fitlink"
running: true
slug: "fitlink"
startDate: "2022-11-15"
roles:
  - "role-moa"
  - "role-moe"
categories:
  - "cat-saas"
technos:
  - "tech-next"
  - "tech-react"
  - "tech-ts"
  - "tech-trpc"
  - "tech-postgres"
  - "tech-tailwind"
links:
  - "lnk-fitlink"
---

Prenons un cours de yoga le mardi soir. Le responsable du club lui attribue une salle. Le coach doit le retrouver parmi ses autres engagements. L’adhérent, lui, veut savoir si son abonnement lui permet de réserver une place.

J’ai construit Fitlink autour de ces trois points de vue. Les captures qui suivent montrent les premières interfaces de l’application.

## Trouver un cours et réserver sa place

La recherche commence autour d’une adresse. On peut explorer les clubs et les coachs sur une carte, puis affiner la sélection selon l’activité recherchée.

![Recherche de clubs et de coachs par activité et par distance autour de Paris](../../assets/images/fitlink-recherche-salle.png)

Une fois inscrit, l’adhérent retrouve ses abonnements, les cours auxquels il a accès et ses réservations. Il peut vérifier l’horaire, le lieu et le nom du coach avant de s’inscrire ou d’annuler.

![Espace membre regroupant les abonnements, le planning et les réservations](../../assets/images/fitlink-membre.png)

## Organiser la semaine du club

Le responsable peut gérer plusieurs clubs. Pour chacun, il définit les sites, les salles et les activités possibles dans chaque salle. C’est à partir de ces choix qu’il construit le planning de la semaine.

![Vue d’ensemble des clubs, des sites, des salles et des membres](../../assets/images/fitlink-dashboard-manager.png)

![Affectation des activités aux salles d’un club](../../assets/images/fitlink-gestion-club.png)

![Planning hebdomadaire des cours par salle](../../assets/images/fitlink-planning.png)

Le responsable peut aussi définir ses formules d’abonnement et publier une page de présentation. L’éditeur affiche le résultat à côté des champs à modifier.

![Gestion des offres d’abonnement du club](../../assets/images/fitlink-offres.png)

![Édition de la page publique du club avec aperçu des modifications](../../assets/images/fitlink-plannings.png)

## Faire cohabiter cours en club et séances privées

Le coach partage son temps entre les cours collectifs et ses propres rendez-vous. Son espace rassemble ses engagements et lui permet de présenter ses spécialités, ses certifications et ses lieux d’intervention.

![Tableau de bord du coach](../../assets/images/fitlink-dashboard-coach.png)

![Édition du profil public d’un coach avec ses spécialités et sa zone d’intervention](../../assets/images/fitlink-coach.png)

Pour une offre de coaching privé, il précise notamment le public, la durée de la séance et le tarif. Il peut ainsi distinguer ses prestations pour les particuliers de celles qu’il propose aux entreprises.

![Formulaire de création d’une offre de coaching avec durée et tarifs](../../assets/images/fitlink-offres-coach.png)
