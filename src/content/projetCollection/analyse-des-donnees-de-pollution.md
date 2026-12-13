---
brief: "Pour Æxdo, j’ai développé une carte interactive qui révèle comment la pollution d’un terrain varie avec la profondeur."
client: "clt-aexdo"
heroImage: "../../assets/images/aexdo-hero.png"
heroImageAlt: "Diagramme de Voronoï représentant les analyses par filière d’élimination"
name: "Analyse des données de pollution"
running: true
slug: "analyse-des-donnees-de-pollution"
startDate: "2022-01-10"
roles:
  - "role-moe"
  - "role-cto"
categories:
  - "cat-saas"
technos:
  - "tech-react"
  - "tech-js"
links:
  - "lnk-video-aexdo"
  - "lnk-aexdo-app"
---

Sur un chantier, on connaît la concentration d’un polluant à l’endroit où l’on a prélevé un échantillon. Mais entre deux sondages, que peut-on représenter sur une carte ?

## Donner un territoire à chaque sondage

Dans [Æxdo](/project/aexdo), j’ai utilisé un **diagramme de Voronoï**. Chaque point du terrain est rattaché au sondage le plus proche. La frontière entre deux couleurs indique où l’on change de sondage de référence. Elle ne permet pas, à elle seule, de délimiter une zone polluée.

L’utilisateur choisit une profondeur, puis ce qu’il veut étudier. Il peut comparer la nature des couches du sous-sol, la concentration d’un polluant ou les filières d’élimination des terres.

![Cellules de Voronoï superposées à la vue aérienne du site et tableau des volumes par filière](../../assets/images/aexdo-voronoi.jpg)

## Passer de la couleur au chiffre

La carte indique où se trouvent les terres d’une filière donnée. Les graphiques permettent d’en apprécier la part dans l’ensemble du chantier. Pour retrouver les volumes précis, l’équipe peut consulter le tableau associé à la même sélection.

![Répartition des terres par filière sous forme de diagramme en anneau et d’histogramme](../../assets/images/aexdo-graphiques.jpg)

Une autre vue permet de suivre un seul polluant. En changeant de profondeur, on peut comparer les zones où sa concentration est la plus élevée.

![Vue de la dispersion d’un polluant avec les zones de concentration superposées au plan](../../assets/images/aexdo-dispersion.jpg)
