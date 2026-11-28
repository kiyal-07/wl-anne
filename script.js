const annee = 2026;

const compteARebours = document.getElementById("compte-a-rebours");
const dateCible = new Date(annee, 11, 1);

const mettreAJour = function () {
  const instant = new Date();
  const difference = dateCible - instant;
  const joursRestants = Math.floor(difference / (1000 * 60 * 60 * 24));
  const heuresRestantes = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutesRestantes = Math.floor((difference / (1000 * 60)) % 60);
  const secondesRestantes = Math.floor((difference / 1000) % 60);
  if (dateCible > instant) {
    compteARebours.textContent =
      "C'est décembre dans " +
      joursRestants +
      " jours, " +
      heuresRestantes +
      " heures, " +
      minutesRestantes +
      " minutes et " +
      secondesRestantes +
      " secondes !";
  } else {
    compteARebours.textContent = "C'est décembre !";
  }
};
mettreAJour();
setInterval(mettreAJour, 1000);

const calendrier = document.getElementById("calendrier");
const messageFinal = document.getElementById("messageFinal");
const maintenant = new Date();
const noel = new Date(annee, 11, 25);
const afterNoel = new Date(annee + 1, 0, 1);
const lienBible = document.getElementById("lien-bible");
const versionId = 93;
const versionCode = "LSG";

const versets = [
  "PSA.139.14", // 1
  "JER.29.11", // 2
  "JER.1.5", // 3
  "EPH.2.10", // 4
  "ISA.43.1", // 5
  "PHP.4.13", // 6
  "PRO.3.5-6", // 7
  "ROM.8.28", // 8
  "2TI.1.7", // 9
  "MAT.5.14", // 10
  "PSA.37.4", // 11
  "ISA.40.31", // 12
  "COL.3.23", // 13
  "PRO.31.25", // 14
  "HAB.2.2", // 15
  "PSA.32.8", // 16
  "GAL.6.9", // 17
  "2CO.5.17", // 18
  "JOS.1.9", // 19
  "1CO.15.58", // 20
  "EPH.3.20", // 21
  "PSA.1.3", // 22
  "PHP.1.6", // 23
  "LUK.2.11", // 24
];
let indice;
const after = new Date(annee, 11, 24);
if (maintenant < dateCible) {
  indice = 0;
} else if (maintenant > after) {
  indice = 23;
} else {
  indice = maintenant.getDate() - 1;
}
// versets[indice]
const adresse = `https://www.bible.com/fr/bible/${versionId}/${versets[indice]}.${versionCode}`;
lienBible.href = adresse;

// Pour le message de Noël

const dateDuJour = new Date(
  maintenant.getFullYear(),
  maintenant.getMonth(),
  maintenant.getDate(),
);
const modal = document.getElementById("modal");
const texteMessage = document.getElementById("texte-message");
const boutonFermer = document.getElementById("fermer");

const messages = [
  "Bienvenue, ANNE-ESTHER. Pendant 24 jours, tu vas découvrir ce que le ciel dit de toi. Commence par ceci : « Je te loue de ce que je suis une créature si merveilleuse. » (Psaume 139:14) Ni un accident ni un hasard : une merveille. Dis-le à voix haute : « Je suis merveilleusement faite. » 💙",

  "Ton avenir n'est pas un point d'interrogation. « Car je connais les projets que j'ai formés sur vous, dit l'Éternel, projets de paix et non de malheur, afin de vous donner un avenir et de l'espérance. » (Jérémie 29:11) Quelle espérance as-tu laissée de côté ? Remets-la sur la table aujourd'hui.",

  "Tu étais connue avant même d'exister. Dieu dit à Jérémie qu'il le connaissait avant sa naissance (Jérémie 1:5), et il en va de même pour toi. Ta valeur ne dépend pas de ce que tu as accompli : elle vient de celui qui t'a pensée.",

  "Tu es un chef-d'œuvre. « Car nous sommes son ouvrage, ayant été créés en Jésus-Christ pour de bonnes œuvres, que Dieu a préparées d'avance, afin que nous les pratiquions. » (Éphésiens 2:10) Quel don en toi sous-estimes-tu ? Écris-le aujourd'hui.",

  "Tu as un nom, et il est connu. Dieu dit : « Je t'ai appelé par ton nom : tu es à moi » (Ésaïe 43:1). Tu n'es pas une parmi la foule. Prononce ton prénom à voix haute et rappelle-toi à qui tu appartiens.",

  "Tu es plus forte que tu ne le crois. « Je puis tout par celui qui me fortifie. » (Philippiens 4:13) Pas toute seule : par lui. Quel objectif te semble trop grand ? Fais-en le tout premier pas aujourd'hui.",

  "Tu n'as pas à tout comprendre. « Confie-toi en l'Éternel de tout ton cœur, et ne t'appuie pas sur ta sagesse. Reconnais-le dans toutes tes voies, et il aplanira tes sentiers. » (Proverbes 3:5-6) Quel plan dois-tu lui confier aujourd'hui ?",

  "Même ce qui t'a blessée peut devenir un levier. Paul affirme que toutes choses concourent au bien de ceux qui aiment Dieu (Romains 8:28). Tout n'est pas bon, mais Dieu sait en tirer du bien. Quelle épreuve a fait de toi la personne que tu es aujourd'hui ?",

  "La peur ne vient pas de lui. « Ce n'est pas un esprit de timidité que Dieu nous a donné, mais un esprit de force, d'amour et de sagesse. » (2 Timothée 1:7) Où dois-tu oser aujourd'hui ? Un message, une demande, un « oui » que tu retardes.",

  "Tu es lumière. Jésus dit : « Vous êtes la lumière du monde. » (Matthieu 5:14) Pas « tu le seras un jour » : tu l'es déjà. Là où tu vas aujourd'hui, quelqu'un a besoin de ta lumière. Laisse-la se voir.",

  "Tes désirs ne sont pas des caprices. « Mets ton plaisir en l'Éternel, et il te donnera ce que ton cœur désire. » (Psaume 37:4) Prends cinq minutes pour écrire trois désirs que tu n'oses pas dire à voix haute, puis présente-les-lui.",

  "Il te renouvelle quand tu t'épuises. « Ceux qui se confient en l'Éternel renouvellent leur force. Ils prennent le vol comme les aigles. » (Ésaïe 40:31) Il y a des temps de repos avant les envols. Accorde-toi le tien aujourd'hui, sans culpabilité.",

  "Ce que tu fais compte, même quand c'est ordinaire. Paul invite à tout faire de bon cœur, comme pour le Seigneur (Colossiens 3:23). Choisis une tâche toute simple aujourd'hui et fais-la avec excellence : elle a plus de valeur que tu ne le penses.",

  "Tu peux te tenir debout avec dignité. Le portrait de la femme sage dit qu'elle est revêtue de force et de dignité, et qu'elle regarde l'avenir avec confiance (Proverbes 31:25). Ta confiance n'est pas de l'orgueil : c'est de la foi. Redresse les épaules.",

  "Écris ta vision. « Écris la vision, grave-la sur des tables, afin qu'on puisse la lire couramment. » (Habacuc 2:2) Prends une feuille : où te vois-tu dans un an ? Écris-le noir sur blanc. Ce qui est écrit devient plus clair, et plus proche.",

  "Tu n'avances pas à l'aveugle. « Je t'instruirai et te montrerai la voie que tu dois suivre ; je te conseillerai, j'aurai le regard sur toi. » (Psaume 32:8) Demande-lui une direction pour une décision en attente, puis écoute, sans te presser.",

  "Ne te lasse pas de bien faire. « Ne nous lassons pas de faire le bien ; car nous moissonnerons au temps convenable, si nous ne nous relâchons pas. » (Galates 6:9) Ce que tu sèmes en silence portera du fruit. Continue.",

  "Tu n'es pas ton passé. « Si quelqu'un est en Christ, il est une nouvelle créature ; les choses anciennes sont passées ; voici, toutes choses sont devenues nouvelles. » (2 Corinthiens 5:17) Quelle étiquette de ton passé es-tu prête à déposer aujourd'hui ?",

  "Sois forte et courageuse. Dieu l'a dit à Josué, et il te le dit aussi : ne t'effraie pas, car il est avec toi partout où tu iras (Josué 1:9). Où as-tu besoin de courage cette semaine ? Nomme-le, puis avance d'un pas.",

  "Ton effort n'est pas vain. Paul écrit que ton travail n'est pas vain dans le Seigneur (1 Corinthiens 15:58). Même quand tu ne vois rien pousser, ce que tu fais par amour et par foi compte. Remercie-toi pour trois efforts de cette année.",

  "Il peut faire plus que ce que tu demandes. Paul parle de celui qui peut faire « infiniment au-delà de tout ce que nous demandons ou pensons ». (Éphésiens 3:20) Agrandis ta prière aujourd'hui : demande plus grand que d'habitude.",

  "Tu es faite pour porter du fruit. Le juste est comme un arbre planté près d'un cours d'eau, qui donne son fruit en sa saison (Psaume 1:3). Ta saison viendra. D'ici là, enracine-toi : la prière, la Parole, des personnes qui te font grandir.",

  "Ce qu'il a commencé en toi, il le terminera. Paul est persuadé que « celui qui a commencé en vous cette bonne œuvre la rendra parfaite » (Philippiens 1:6). Tu n'es pas en retard, tu es en chemin. Relis ces 22 jours : quelle vérité veux-tu garder ?",

  "Demain, c'est Noël : « Il vous est né aujourd'hui, dans la ville de David, un Sauveur, qui est le Christ, le Seigneur. » (Luc 2:11) Tu étais dans ses pensées avant ce premier Noël. Après ces 24 jours, retiens ceci, ANNE-ESTHER : tu es aimée, appelée et capable. Joyeux Noël ! 💙",
];

for (let i = 1; i <= 24; i++) {
  const caseJour = document.createElement("div");

  caseJour.className = "caseJour";
  caseJour.textContent = i;
  calendrier.appendChild(caseJour);

  let dateCase = new Date(annee, 11, i);
  let estOuverte = maintenant >= dateCase;

  if (!estOuverte) {
    caseJour.classList.add("verrouillage");
  }
  caseJour.addEventListener("click", function () {
    let message;
    if (estOuverte) {
      message = messages[i - 1] || "Un message t'attend, reviens bientôt.";
    } else {
      message = "Patience ! Cette case s'ouvrira le " + i + " décembre.";
    }

    texteMessage.textContent = message;
    modal.classList.add("visible");
  });
}
modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    modal.classList.remove("visible");
  }
});
boutonFermer.addEventListener("click", function () {
  modal.classList.remove("visible");
});
if (dateDuJour.getTime() === noel.getTime()) {
  messageFinal.textContent =
    "Joyeux Noël, ANNE-ESTHER ! 🎄\n\nTu es aimée, appelée et capable. Que cette fête te rappelle à quel point tu comptes. 💙";
} else if (dateDuJour > noel && dateDuJour < afterNoel) {
  messageFinal.textContent =
    "Que la joie de Noël t'accompagne, ANNE-ESTHER. 💙\n\nTu peux rouvrir chaque case quand tu as besoin de te rappeler qui tu es.";
} else if (dateDuJour >= afterNoel) {
  messageFinal.textContent =
    "Bonne année, ANNE-ESTHER ! 🎉\n\nTu as parcouru 24 jours de vérités sur toi. Garde-les toute l'année : « Je te loue de ce que je suis une créature si merveilleuse. » (Psaume 139:14)\n\nTu peux rouvrir chaque case quand tu veux. 💙";
} else {
  messageFinal.textContent = "C'est bientôt Noël ! 🎅";
}
