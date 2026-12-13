---
brief: "Pour Stimshop et Orano, j’ai développé une application mobile qui permet aux techniciens de mesurer l’épaisseur de tuyaux et de réservoirs."
client: "clt-stimshop"
heroImage: "../../assets/images/umix-menu.jpg"
heroImageAlt: "Menu UMIT donnant accès aux capteurs, au journal et à la synchronisation"
name: "Application mobile UMIT"
running: false
slug: "umit"
startDate: "2020-09-10"
endDate: "2021-02-15"
roles:
  - "role-moa"
  - "role-moe"
  - "role-cto"
categories:
  - "cat-iot"
  - "cat-mobile-app"
technos:
  - "tech-react-native"
  - "tech-sqlite"
  - "tech-watermelon"
---

Sur le terrain, le technicien dispose d’un boîtier UMIT et de son téléphone. Une fois la mesure prise, il doit pouvoir examiner le signal, conserver le résultat et le retrouver lors d’une prochaine visite.

## Du signal à la mesure

J’ai développé l’application en React Native. Elle détecte les boîtiers à proximité en Bluetooth, puis traite sur le téléphone le signal transmis par le capteur. L’algorithme A-Scan en déduit une épaisseur.

Dans l’exemple ci-dessous, le technicien peut lire **4,80 mm** et examiner la courbe dont provient cette valeur avant d’enregistrer la mesure.

![Recherche des capteurs Bluetooth à proximité](../../assets/images/umix-detection.jpg)
![Courbe du signal et épaisseur mesurée de 4,80 mm](../../assets/images/umix-mesure.jpg)

## Retrouver la courbe après la visite

Le journal local permet de filtrer les mesures par date et par capteur. En ouvrant une ligne, on retrouve la courbe qui accompagne le résultat. La synchronisation avec [UcheckIn](/project/plateforme-ucheckin) permet ensuite de transmettre les données au serveur que j’ai développé pour Stimshop.

![Journal des mesures filtré par date avec le détail d’un relevé](../../assets/images/umix-journal-mesures.jpg)
![Écran de synchronisation des capteurs et des mesures avec le serveur](../../assets/images/umix-synchro.jpg)
