/* ======== LES DICTÉES ========
   Pour ajouter une dictée : copier un bloc { ... }, le coller à la fin de la liste
   (avant le ];), mettre une virgule après le bloc précédent, puis changer id, num, titre et phrases.
   - Chaque phrase est une liste de groupes de mots entre guillemets, séparés par des virgules.
   - Garder la ponctuation (virgules, point final) : la page la dit à voix haute.
   - Pour préciser une prononciation (ex. une date) : ["En 1670,", "En mille six cent soixante-dix,"]
     = [texte affiché, texte prononcé].
   - Le titre est dicté en premier. La page s'ouvre sur la dernière dictée de la liste.
   Après une modification, augmenter VERSION dans sw.js (ex. dictees-1 → dictees-2). */
var DICTEES = [
  {id:"dictee-1", num:1, titre:"Les relations dans un écosystème", phrases:[
    ["Dans un écosystème,","les animaux et les plantes","vivent ensemble."],
    ["La symbiose","est une relation","entre deux êtres vivants."],
    ["Le mutualisme","aide les deux partenaires,","mais le parasitisme","aide un seul partenaire","et fait du mal à l’autre."],
    ["Le commensalisme","aide un être vivant","sans faire de mal à l’autre."],
    ["Chaque animal","fait une adaptation","pour vivre","dans son environnement."],
    ["Par exemple,","une araignée aime le soleil","et construit sa toile."]
  ]},
  {id:"dictee-2", num:2, titre:"Les opérations et les nombres", phrases:[
    ["En classe,","les élèves attentifs","utilisent les quatre opérations."],
    ["Une addition","donne une somme,","tandis qu’une soustraction","donne une différence."],
    ["En multipliant deux facteurs,","on obtient leur produit."],
    ["Une division","permet de partager une quantité","en parts égales."],
    ["Avant de calculer,","une estimation","aide à prévoir le résultat","avec des arrondis."],
    ["Dans les nombres décimaux,","la virgule sépare la partie entière","des dixièmes,","des centièmes","et des millièmes."]
  ]},
  {id:"dictee-3", num:3, titre:"De l’Europe en Amérique du Nord", phrases:[
    ["Au dix-septième siècle,","la Grande-Bretagne","utilise le mercantilisme","pour accroître sa richesse."],
    ["La métropole vend","les ressources de ses colonies,","comme le poisson,","le bois","et les fourrures,","afin d’obtenir","de l’or et de l’argent."],
    [["En 1670,","En mille six cent soixante-dix,"],"le roi accorde un monopole","à la Compagnie de la Baie d’Hudson."],
    ["Les explorateurs","viennent au Canada","de l’Europe."],
    ["La concurrence","entre les Britanniques et les Français","est féroce."]
  ]},
  {id:"dictee-4", num:4, titre:"Le réveillon de Scrooge", phrases:[
    ["Autrefois,","à Londres,","la neige tombait doucement","sur les toits."],
    ["Dans son bureau glacial,","Scrooge comptait ses pièces d’or","pendant que son employé,","Bob Cratchit,","grelottait","près d’une bougie presque éteinte."],
    ["Dehors,","les enfants chantaient","des cantiques joyeux","et les passants souriaient."],
    ["Mais le vieil avare","ne s’arrêtait jamais","pour les écouter."],
    ["Il grognait,","il refusait tout cadeau","et il détestait cette fête."]
  ]}
];
