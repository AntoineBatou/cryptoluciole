# 🔍 SOUS LA LOUPE — numéro 13 : stUSDS (Sky)

> ✍️ Brouillon du Rédacteur (v2, 01/12, après la boucle 1 du vérificateur et l'addendum du defi-expert ; v1 dans `versions/sous-la-loupe.v1-redacteur.md`). Notation des blocs : `[p]` paragraphe · `[st]` sous-titre / amorce dorée « ⬡ … » · `[def | slug]` encadré de définition · `[liste]` puces · `[tableau | compare]` tableau comparatif · `[note]` méthode en petit · `[image | chemin | légende]` · `[avis]` encadré vert « 💡 Notre avis » · `[À VÉRIFIER]` chiffre ou fait à confirmer.
>
> Correspondance avec `issues.ts` : En bref → `bref` (un seul paragraphe) · tout jusqu'à « Le rendement » → `etapesCorps` · Le rendement → `rendementCorps` · Les risques → `risques` + `risquesCorps` · Pourquoi ça compte → `importanceCorps`.
>
> **Objectif** : le lecteur sait distinguer USDS, sUSDS et stUSDS, et comprend pourquoi les déposants de stUSDS n'ont pas pu retirer en novembre.
> **Thèse** : stUSDS n'est pas un livret en USDS, c'est un prêt en *first loss* à des emprunteurs qui bloquent du SKY ; avec des emprunteurs concentrés et des liquidations arrêtées, le blocage n'a pu se dénouer que quand le plus gros emprunteur a remboursé de lui-même.
> **Ce qui reste dehors** : le détail du contrat (Vat, `line`, `chi`, proxy), le module BEAM et BA Labs par leur nom, le vote des 25 M de Genesis Capital, la dette de la Sky Frontier Foundation (chiffre de forum), le « 97 % en dix positions », la citation de Rune, le verrou des SKY de Galaxy, la pénalité et les réglages d'enchère, Upbit, l'historique du ratio 145 % → 120 %.

**Titre (proposition)** : stUSDS : à qui tu prêtes vraiment quand tu déposes tes USDS chez Sky

---

[st] En bref

[p]
Sky propose trois jetons au nom presque identique, qui n'ont pas du tout le même risque :

[tableau | compare]
| | USDS | sUSDS | stUSDS |
|---|---|---|---|
| Ce que c'est | Le stablecoin de Sky, successeur du DAI | L'épargne de Sky : tu y places tes USDS | Un prêt : tes USDS financent des emprunteurs qui bloquent du SKY en garantie |
| D'où vient le rendement | Aucun | Les revenus de Sky : intérêts de ses emprunteurs et placements (bons du Trésor américain, prêts DeFi), reversés au taux fixé par sa gouvernance | • Les intérêts payés par les emprunteurs • complétés par Sky |
| Retrait | Sans objet : tu le détiens directement | À tout moment | Seulement la part qui n'est pas empruntée |
| Taux (au 01/12) | 0 % | **3,8 %** | **45 %** (50 % jusqu'au 30/11) |

[note]
Taux lus sur la chaîne le 30/11 (sUSDS) et le 01/12 au soir (stUSDS) [À VÉRIFIER le jour de l'envoi].


[p]
Avec **stUSDS**, **Sky** (ex-MakerDAO) te propose de prêter tes USDS, son stablecoin, à des emprunteurs qui bloquent du **SKY** (le jeton de gouvernance de Sky) en garantie. En échange de ton dépôt, tu reçois des jetons stUSDS, qui représentent ta part et ses intérêts. Sky te verse un taux élevé, mais tu ne peux retirer que la part qui n'est pas empruntée, et si un emprunteur ne rembourse pas, c'est toi qui encaisses la perte. En novembre, les déposants n'ont presque rien pu retirer pendant plusieurs semaines ; les retraits ont repris en partie le 30 novembre, quand le plus gros emprunteur a remboursé.

[st] Comment ça marche

[st] **⬡ À quoi sert ton dépôt ?**

[p]
**Ton dépôt finance des emprunts, comme dans un pool de prêt classique.** De l'autre côté, des détenteurs de SKY bloquent leurs jetons en garantie et empruntent des USDS en échange : c'est le principe d'un [CDP](https://www.cryptoluciole.com/glossaire/cdp).

[p]
Une subtilité technique, sans effet pour toi : les USDS que reçoivent les emprunteurs ne sont pas les tiens. Sky les crée au moment de l'emprunt, mais jamais au-delà du total des dépôts, et il garde tes USDS de côté tant que la dette court. Le résultat est le même que si tu les avais prêtés.

[p]
Comme sur tout pool de prêt, tu ne peux retirer que ce qui n'est pas emprunté : la part de ton dépôt qui correspond à une dette ne se libère que quand un emprunteur rembourse. Une différence avec un pool classique : tu es en première ligne. Si un jour le SKY d'un emprunteur ne suffit plus à couvrir sa dette, la perte est prélevée sur les dépôts de tous, au prorata.

[def | `first-loss`] **First loss**
La position de celui qui encaisse une perte avant tous les autres. C'est le rôle de la tranche junior dans un [tranching](https://www.cryptoluciole.com/glossaire/tranching).

[p]
Prenons **100 M USDS** déposés au total :

[liste]
- **les emprunteurs doivent 70 M** : les déposants peuvent retirer 30 M ;
- **la dette monte à 100 M** : plus personne ne peut retirer, même si les 100 M d'USDS sont toujours là ;
- **un emprunteur rembourse 10 M** : 10 M redeviennent disponibles, et le premier déposant qui les demande les récupère.

[p]
**Quand la dette atteint le total des dépôts, personne ne peut retirer.** Les retraits ne reprennent que si un emprunteur rembourse ou si un nouveau déposant apporte des USDS.

[def | `taux-utilisation`] **Taux d'utilisation**
La dette des emprunteurs divisée par les dépôts. À 70 %, 30 % des dépôts peuvent être retirés ; à 100 %, aucun.

[p]
**En résumé : avec sUSDS, tu épargnes et tu retires quand tu veux ; avec stUSDS, tu prêtes, tu es mieux payé, mais tu supportes les défauts des emprunteurs et la part prêtée reste bloquée tant qu'ils n'ont pas remboursé.**

[st] **⬡ Que s'est-il passé en novembre ?**

[p]
Le taux d'utilisation est passé d'environ 88 % à 99 % entre le 29 octobre et le 2 novembre, d'après les relevés publiés sur le forum de Sky par son conseiller en risques, puis il est resté autour de 100 %. Les retraits sont devenus presque impossibles. Chaque remboursement était aussitôt raflé par des robots : les 3 M remboursés le 23 novembre ont été retirés en moins d'une minute, d'après le forum.

[p]
Les emprunts reposaient sur très peu d'acteurs. Le plus gros, la société de Rune Christensen, le fondateur de MakerDAO, devait à lui seul environ **75 M USDS, près de la moitié de la dette totale**.

[st] **⬡ Pourquoi personne n'a forcé les emprunteurs à rembourser ?**

[p]
Parce que, dans ce type de prêt, rien ne les y oblige. Un [CDP](https://www.cryptoluciole.com/glossaire/cdp) n'a pas de date d'échéance : l'emprunteur garde sa dette aussi longtemps qu'il le veut, tant que sa garantie la couvre. Le seul moyen de le faire rembourser de force, c'est la [liquidation](https://www.cryptoluciole.com/glossaire/liquidation) : si la valeur de son SKY tombe trop bas, le protocole le vend pour rembourser la dette.

[p]
Or le prix du SKY n'a jamais approché ce seuil. Pour calculer ce qu'un emprunteur peut emprunter, Sky compte le SKY au plus à **0,025 $**, même quand il cote plus cher, et exige une garantie d'au moins 120 % de la dette : cette marge protège les déposants. Un emprunteur qui bloque 1 000 SKY peut donc emprunter au plus environ **21 USDS** (1 000 × 0,025 $ ÷ 1,2). Au cours du 1er décembre, 0,051 $ d'après DeFiLlama, ces 1 000 SKY valent **51 $**, soit 2,5 fois cette dette ; même au plus bas du mois, 0,040 $ le 23 novembre, ils en valaient environ deux fois.

[p]
Et même si le prix avait chuté jusque-là, rien ne se serait passé : chez stUSDS, **les liquidations sont désactivées depuis le lancement, en octobre 2025, quel que soit le prix du SKY**. Un emprunteur dont la garantie ne couvre plus sa dette garde simplement sa position ouverte. La gouvernance avait prévu de déclencher des liquidations à la main en cas de besoin ; d'après la chaîne, elle ne l'a jamais fait.

[p]
Restait le taux. Monté à 50 %, il rend l'emprunt très cher, mais n'oblige à rien : les intérêts impayés s'ajoutent simplement à la dette.

[p]
**Ni le prix, ni le protocole, ni le taux ne pouvaient donc contraindre un emprunteur à rembourser : les déposants dépendaient de leur bonne volonté.**

[st] **⬡ Comment les retraits ont-ils repris ?**

[p]
**Par la décision du plus gros emprunteur.** Le 30 novembre, la société de Rune Christensen a signé la vente d'environ **3,2 milliards de SKY**, soit 14 % de tous les SKY en circulation, à un groupe d'investisseurs mené par Galaxy Digital, pour environ **103 M$**, d'après la Sky Frontier Foundation. Tout l'argent sert à rembourser ses dettes :

[liste]
- environ **69 M$** pour sa dette envers les déposants de stUSDS ;
- environ **34 M$** pour un prêt que la fondation lui avait accordé.

[p]
Les acheteurs paient environ **0,032 $ le SKY, quelque 40 % sous le cours du 1er décembre**. Ce rabais va avec un engagement : ils ne pourront pas revendre ces SKY avant le 31 août 2027, puis les récupéreront en six tranches mensuelles, jusqu'en février 2028. La vente se règle en plusieurs étapes et doit se terminer dans la semaine.

[p]
Au 1er décembre [À VÉRIFIER le jour de l'envoi : ces montants changent à chaque retrait] :

[liste]
- **la dette** est passée d'environ 161,6 M le 23 novembre, d'après le forum, à **89,9 M** sur la chaîne ;
- **les dépôts** sont passés de 129,5 à **212 M** dans la journée : de nouveaux déposants arrivent, attirés par le taux ;
- **le taux d'utilisation** est tombé à **42 %** : les déposants peuvent de nouveau retirer environ **122 M USDS** au total ;
- **les nouveaux emprunts sont fermés** : personne ne peut emprunter davantage.

[p]
**C'est donc la bonne volonté d'un emprunteur qui a débloqué la situation : il a vendu ses SKY à prix cassé pour rembourser. Les nouveaux dépôts, attirés par le taux, ont fait le reste.**

[st] Le rendement

[p]
Le taux de stUSDS suit une formule fixée par Sky, qui vise un taux d'utilisation de 90 %. Au-dessus, le taux monte, pour pousser les emprunteurs à rembourser et attirer de nouveaux dépôts ; en dessous, il redescend progressivement.

[p]
Emprunteurs et déposants ont le même taux, mais il ne s'applique pas à la même somme. À 45 %, le 1er décembre au soir :

[liste]
- **les déposants** touchent 45 % sur tous les dépôts (212 M) : environ **95 M USDS par an** ;
- **les emprunteurs** paient 45 % sur leur seule dette (89,9 M) : environ **40 M par an** ;
- **l'écart**, environ **55 M par an**, est payé par Sky sur ses réserves, la même caisse qui paie l'épargne sUSDS. Il disparaît quand le taux d'utilisation atteint 100 %, puisque dette et dépôts sont alors égaux.

[image | drafts/issue-13/captures/stusds-taux.png | Taux versé aux déposants de stUSDS, du 1er septembre au 30 novembre, d'après DeFiLlama. En rouge, la période où plus aucun retrait n'était possible ; le taux plafonne à 50 %.]

[p]
D'après DeFiLlama, dont l'historique commence en juillet 2026, le taux est resté entre **5 et 11 %** jusqu'à début novembre, puis il a atteint **50 %**, le maximum que permet la formule, le 23 novembre ; il est redescendu à 45 % le 1er décembre, avec l'arrivée des nouveaux dépôts. **Ce taux mesure la difficulté à retirer, pas la qualité du placement.**

[p]
Au 1er décembre :

[liste]
- **sUSDS** : 3,8 %, payés par Sky sur ses revenus ; retirable à tout moment ;
- **stUSDS** : 45 %, retirable seulement dans la limite de ce qui n'est pas emprunté (environ 122 M USDS, à partager entre tous les déposants) ; on peut toujours y déposer.

[st] Les risques — 🔴 Élevé (stUSDS) · 🟢 Faible (sUSDS)

[p]
**Le risque dépend du jeton que tu détiens** : sUSDS et stUSDS partent du même USDS, mais l'un est une épargne, l'autre un prêt. 

[p]
**🟢 Faible pour sUSDS** : il est rémunéré par Sky et se retire à tout moment ; faible ne veut pas dire nul (contrats, décisions de gouvernance, maintien de l'USDS à 1 $). **🔴 Élevé pour stUSDS** : en plus des retraits qui dépendent des remboursements, pour trois raisons :

[liste]
- **Peu d'emprunteurs, et qui sont proches de Sky.** Le document des risques de sky.money mentionne lui-même « un petit nombre de gros emprunteurs » ; le plus gros était la société du fondateur de MakerDAO (on retrouve la problématique évoquée dans l'article sur WLFI)
- **Des liquidations désactivées, même si le SKY chute.** Si sa valeur passait sous celle d'une dette, personne ne vendrait la garantie, et la perte grossirait avec le temps. Les liquidations ne reprendront que sur décision de la gouvernance, qui n'a rien annoncé (le document des risques de sky.money le précise depuis le 19 novembre). En attendant, les intérêts impayés grossissent la dette : à 50 % par an et à prix du SKY inchangé, une garantie qui vaut 2,5 fois la dette n'en vaut plus que 1,7 fois au bout d'un an sans remboursement (2,5 ÷ 1,5).
- **Une perte partagée par tous.** Si une garantie ne couvre plus sa dette, c'est la gouvernance qui décide quand prélever la différence sur les dépôts, et tous les déposants la supportent au prorata, y compris ceux qui n'ont pas pu retirer à temps.


[avis]
💡 **Notre avis :**
Le taux de stUSDS, monté à 50 %, ne rémunère pas un placement sûr en dollars : il compense le risque de rester bloqué. Et plus de la moitié de ce rendement est payée par Sky, pas par les emprunteurs, tant que la dette reste inférieure aux dépôts. Le signal à surveiller n'est donc pas le taux, mais le retour des liquidations, ou un taux d'utilisation qui reste durablement sous 90 %. D'ici là, une fois les quelque 122 M disponibles retirés, les retraits dépendront à nouveau du prochain remboursement.

[p]
[→ Voir la fiche complète](https://www.cryptoluciole.com/protocoles/stusds)

---

## Notes du Rédacteur (hors texte, à ne pas assembler)

### Ce qui change en v2 (boucle 1 du vérificateur, 7,5/10)
1. Mécanisme : réponse en tête (« Ton dépôt sert de caution aux emprunts des autres »), dette créée par les emprunteurs dans la limite des dépôts, part engagée, perte au prorata. « Marché de prêt » et « capacité de prêt » supprimés partout (titre, tableau). Vocabulaire : **caution** = le dépôt en stUSDS ; **garantie** = le SKY des emprunteurs.
2. Qui paie : 65 M (50 % × 129,5 M) contre 45 M (50 % × 89,9 M), écart ≈ 20 M/an sur le surplus de Sky (addendum defi-expert, `vat.suck` sur le Vow), nul à 100 % d'utilisation. « Le déposant touche le taux que paie l'emprunteur » retiré ; En bref, tableau (« complétés par Sky ») et avis alignés. Baisse du taux « lente, par paliers », sans vitesse.
3. Vente Galaxy attribuée à la société de Rune, organisée par la SFF ; 69 M vers stUSDS, le reste (≈ 34 M) rembourse le prêt de la fondation. Dette SFF (≈ 40 M, forum) coupée.
4. Coupés : citation de Rune, renvoi à ÇA BRILLE, verrou 2027 ; le paragraphe du 19/11 devient une incise dans la puce « liquidations arrêtées ».
5. Ajout « le taux, monté à 50 %, ne les y obligeait pas non plus ».
6. Rendement : image `captures/stusds-taux.png` (remplace le graphique dépôts/dette, qui n'est plus demandé) ; fourchette DeFiLlama 5,1-8 % de juillet à début novembre, puis 50 % depuis le 23/11 ; comparaison sUSDS / stUSDS en puces.
7. « sur Ethereum » ; sous-titres gardés, puces « deux questions » retirées ; « nouveaux emprunts fermés » (on-chain 01/12) ; puce « sortie qui dépend des emprunteurs » fusionnée dans la phrase d'annonce des risques.

### Pour `meta.json` et l'assembleur
- `loupeNom` « stUSDS (Sky) » · `loupeSlug` « stusds » · `loupeSousTitre` « à qui tu prêtes en déposant tes USDS ».
- `risqueSens` « eleve » · `risqueBadges` : `[{"label":"stUSDS","niveau":"élevé","sens":"eleve"},{"label":"sUSDS","niveau":"faible","sens":"faible"}]`.
- Fiche `/protocoles/stusds` inexistante : page « en construction » ou retirer le lien. Mention « rédigé avec l'aide de l'IA » sur la fiche site.

### Chiffres et sources (pour le fact-checker)
- Source du rendement sUSDS (ajout du 01/12) : revenus de Sky = frais de stabilité des emprunteurs + allocations (Spark, Grove : bons du Trésor, prêts DeFi) ; SSR payé sur le surplus (Vow), comme l'écart stUSDS. À confirmer sur sky.money / Sky Atlas.
- Taux : sUSDS `ssr` 3,80 % (on-chain 30/11) ; stUSDS `str` = `duty` = 50,00 % (on-chain 01/12). Historique DeFiLlama, pool 9f71f0fd-cfac-54b1-865e-37338f481708 (depuis le 13/07/2026) : 5,1 % (27/09) à ~8 % ; 8 % (10/11), 24,7 % (19/11), 39,7 % (21/11), 50 % depuis le 23/11.
- Écart : 129,5 × 0,5 ≈ 65 M ; 89,9 × 0,5 ≈ 45 M ; écart ≈ 20 M (calcul, addendum defi-expert).
- Mécanique : StUsds.sol (`_setLine`, `_burn`, `cut`), User Risks 5.4. Nouveaux emprunts fermés : `stUSDS.line()` = 0 et `Vat.ilks.line` = 0, au 01/12 00:01 UTC ; date de fermeture inconnue.
- 88 → 99 % (29/10-02/11) : BA Labs, t/27161 #100. 3 M retirés en ~4 blocs : t/28450 #11.
- Blocage des SKY achetés : « locked and cannot be sold until August 31, 2027 », six mensualités du 01/09/2027 au 01/02/2028 (annonce SFF, insights.skyeco.com, 30/11 ; repéré dans Milk Road du 01/12). Galaxy organise la vente (pas la SFF).
- Calteram ≈ 75 M, 47 % ; vente ≈ 3,227 Md SKY, 14 % de l'offre, ≈ 103 M$, 69 M vers stUSDS, ≈ 34 M vers la SFF : communiqué SFF du 30/11. 103/3,227 ≈ 0,0319 $ ; −42 % contre 0,055 $.
- Liquidations : `clip.stopped` = 3, `kicks` = 0 ; promesse de liquidations manuelles : t/27315. Plafond 0,025 $, ratio 120 % (on-chain). 1 000 SKY → 20,8 USDS ; 55 $ (2,64×) ; 42 $ (2,0×), hypothèse : levier maximal.
- Dette 161,6 M (23/11, forum mn89) → 89,9 M ; dépôts 129,5 M ; 69 % ; 39,6 M retirables (on-chain 01/12) : **à relire le jour de l'envoi**.
- 2,6 ÷ 1,5 ≈ 1,76 : intérêts impayés capitalisés (User Risks), intérêt simple sur un an.
- « Un petit nombre de gros emprunteurs » et position laissée ouverte sous le seuil : User Risks (Skybase International), version du 19/11.

### Points qui demandent l'avis de Marc
1. **Longueur** : environ 1 400 mots de texte publié (hors tableau et encadrés), au-dessus des 1 300 visés : j'ai préféré garder les liaisons du mécanisme.
2. **« Surplus du protocole Sky, sa réserve de revenus »** : formulation simplifiée du Vow ; à valider.

### Passages que Marc couperait le plus probablement
- **Les 3 M retirés « en moins d'une minute »** : détail de forum ; gardé parce qu'il montre concrètement que chaque remboursement était raflé.
- **L'exemple des 1 000 SKY** : gardé parce qu'il prouve que le prix n'était pas en cause, ce qui porte la thèse.
- **La phrase « Le risque dépend d'abord du jeton… »** : recoupe le tableau ; gardée parce que Marc l'a demandée avant les badges au numéro 12.

### Glossaire
| Terme | Slug | Statut |
|---|---|---|
| First loss | `first-loss` | NOUVEAU |
| Taux d'utilisation | `taux-utilisation` | NOUVEAU |
| CDP, liquidation, tranching | existants | liens |
