// Scénarios à expérimenter en équipe. Aucun résultat client n'est présumé.
export const experiments = [
  {
    id: "mentorat",
    topic: "Mentorat",
    method: "Agentic Loops",
    question:
      "Comment aider un développeur à résoudre son premier bug sans lui donner la réponse ?",
    example:
      "Un agent reproduit le bug et vérifie chaque tentative de correction. Le développeur et son mentor discutent des causes et des choix de conception.",
    trial:
      "Sur un ticket d’apprentissage, le binôme écrit d’abord le comportement attendu. L’agent cherche un cas qui échoue, exécute les tests et explique l’écart sans modifier le code. Le développeur choisit une piste et relance la boucle.",
    decision:
      "Après deux essais infructueux, le binôme reprend la main. Le mentor demande au développeur d’expliquer la cause du bug, puis de traiter un cas voisin sans aide.",
    measure:
      "Comparer le temps consacré à reproduire le bug et la capacité à résoudre le cas suivant en autonomie.",
  },
  {
    id: "collaboration",
    topic: "Collaboration",
    method: "Agent Swarms",
    question: "Que faut-il vérifier ensemble avant une migration ?",
    example:
      "Trois agents explorent en parallèle les dépendances, les tests et les risques de déploiement. L’équipe confronte leurs conclusions et décide par où commencer.",
    trial:
      "Choisir une bibliothèque à mettre à jour. Un agent inventorie les usages, un autre repère les changements incompatibles et le troisième identifie les scénarios sans test. Chaque constat doit renvoyer à un fichier ou à un test précis.",
    decision:
      "Les développeurs vérifient les sources et tranchent les désaccords. Ils choisissent le premier périmètre à migrer et définissent ensemble les conditions de retour en arrière.",
    measure:
      "Comparer le temps de préparation, le nombre de fausses alertes et les incompatibilités découvertes après la revue.",
  },
  {
    id: "livraison",
    topic: "Livraison",
    method: "Software Factory",
    question:
      "Comment garder du temps pour la revue de code quand les livraisons s’enchaînent ?",
    example:
      "L’équipe automatise les vérifications répétitives. Les agents préparent les tests et la note de version. Les développeurs gardent la décision de livrer.",
    trial:
      "Partir d’une demande de modification courante. Un agent propose des tests à partir des critères d’acceptation. La chaîne d’intégration les exécute et un second agent prépare une synthèse des changements et des points à vérifier.",
    decision:
      "Une personne de l’équipe vérifie les tests et la synthèse, puis décide de la mise en production. Une vérification en échec bloque la livraison.",
    measure:
      "Suivre le délai avant mise en production, le temps de revue et les régressions. Vérifier que le travail économisé ne se déplace pas vers les relecteurs.",
  },
];
