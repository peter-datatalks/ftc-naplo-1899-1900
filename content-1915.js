// Napló 1915 – Act XVII, based on "Új FTC Napló – Az 1915. év történései"
// (compiled by the Fradi Múzeum) and the sources it cites.
// Dialogue and choices are game fiction; reveals follow the diary.
(() => {
const NAPLO = { label: { hu: `Új FTC Napló – 1915 (Fradi Múzeum)`, en: `New FTC Diary – 1915 (Fradi Museum)` } };
const ARC = (label, vol, pg) => ({ label, url: `https://adt.arcanum.com/hu/view/${vol}/?pg=${pg}&layout=s` });
const PH = (mon, vol, pg) => ARC(`Pesti Hírlap, ${mon} 1915, p. ${pg}`, vol, pg);

const SCENES_1915 = [
  // 1 ── Peace in Hungarian football
  {
    id: 'y1915-peace', art: 'federation',
    alt: { hu: `Rajz: két küldöttség egy tárgyalóasztal két oldalán`, en: `Drawing: two delegations on either side of a negotiating table` },
    date: { hu: `1915. január 29. – február 28.`, en: `29 January – 28 February 1915` },
    title: { hu: `Béke a zöld asztalnál`, en: `Peace at the green table` },
    body: {
      hu: [`A magyar futball két táborra szakadt: az FTC körül tömörülő „Békepárt” és az MTK vezette „Igazságpárt” ősszel külön sorozatot rendezett. A Napló szerint a vita gyökere a pályák kihasználtsága, vagyis a bevétel volt.`, `Januárban a Békepárt kompromisszumos javaslatait elutasítják. Mit teszel?`],
      en: [`Hungarian football has split into two camps: the "Peace Party" grouped around the FTC and the "Justice Party" led by MTK ran separate competitions in the autumn. According to the Diary, the root of the quarrel was the use of the grounds – in other words, gate money.`, `In January the Peace Party's compromise proposals are rejected. What do you do?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Elindítjuk a saját tavaszi ligánkat`, en: `We launch our own spring league` }, eff: { goodwill: 1 },
            reply: { hu: `Így terveztétek, Magyar Liga vagy Magyar Amatőr Liga néven – és február 3-án a Törekvés is átáll hozzátok.`, en: `That was the plan, as the Hungarian League or Hungarian Amateur League – and on 3 February Törekvés come over to your side.` } },
          { label: { hu: `Tovább tárgyalunk, bármi áron`, en: `We keep talking, whatever it takes` }, eff: {},
            reply: { hu: `Türelmes – de a saját liga terve nyomást is jelent, és februárban a túloldal enged.`, en: `Patient – but the plan for your own league also puts on pressure, and in February the other side gives way.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `A Békepárt januárban is kompromisszumos javaslatokkal élt, holott az általa szervezett Auguszta serleg sokkal sikeresebb volt, mint az ellenoldal kezdeményezései. Elutasították őket, ezért tavaszra saját sorozatot terveztek. Február 3-án szakadás történt az Igazságpártban: a Törekvés kihátrált az MTK mögül. Február 23-án meghátrált az MTK is, és létrejött a béke a magyar futballban. Február 28-án útjára indulhatott a labda: az erősen tartalékos FTC 2:0-ra győzte le a harapós 33-asokat. Schlosser Imre ekkor katonai kiképzésen volt.`,
        en: `The Peace Party kept putting forward compromises in January, even though its Auguszta Cup had been far more successful than anything the other side organised. They were rejected, so it planned its own competition for the spring. On 3 February the Justice Party split: Törekvés deserted MTK. On 23 February MTK backed down too, and peace came to Hungarian football. On 28 February the ball could roll again: a much-weakened FTC beat a combative 33 FC 2–0. Imre Schlosser was away at military training.`,
      },
      sources: [PH(`Jan`, 'PestiHirlap_1915_01', 710), ARC(`Magyarország, Feb 1915, p. 72`, 'Magyarorszag_1915_02', 72), ARC(`Magyarország, Feb 1915, p. 407`, 'Magyarorszag_1915_02', 407), ARC(`Az Újság, Mar 1915, p. 10`, 'AzUjsag_1915-03', 10), NAPLO],
    },
    card: { hu: `Létrejön a béke`, en: `Peace is made` },
  },

  // 2 ── Lakatos, Frigyes, Földes (newspaper detective)
  {
    id: 'y1915-lakatos', art: 'firstxi',
    clip: { src: 'photos/1915/ttc-report.jpg', alt: { hu: `Újságkivágás: „Amateur liga. FTC–TTC 9:0 (4:0)” – az összeállításban Frigyes, Földes és Lakatos neve, a gólokat „Lakatos 4, Pataky 4 és Naphegyi” lőtte`, en: `Newspaper cutting: "Amateur league. FTC v TTC 9–0 (4–0)" – the line-up names Frigyes, Földes and Lakatos; the goals were scored by "Lakatos 4, Pataky 4 and Naphegyi"` } },
    alt: { hu: `Rajz: régi újságkivágások egy íróasztalon, nagyítóval`, en: `Drawing: old newspaper cuttings on a desk, with a magnifying glass` },
    date: { hu: `1915. március 21–25.`, en: `21–25 March 1915` },
    title: { hu: `Ki az a Lakatos?`, en: `Who is Lakatos?` },
    body: {
      hu: [`A tavaszi liga, más néven Hadi kupa javában zajlik, az FTC hibátlan. Március 25-én, Gyümölcsoltó Boldogasszony ünnepén újra a „békebeli csatársor” játszik – és kilencig meg sem áll.`, `A tudósítások olvasása megint rejtvényfejtés: a lapok következetlenül magyarosítják a neveket. Derítsd ki, kik rejlenek a nyomtatott nevek mögött!`],
      en: [`The spring league, also called the War Cup, is in full swing, and the FTC have a perfect record. On 25 March, Lady Day, the "peacetime forward line" plays again – and doesn't stop until it reaches nine.`, `Reading the reports is a puzzle once more: the papers Magyarise names, and not consistently. Work out who is behind the printed names!`],
    },
    play: {
      type: 'detective',
      items: [
        {
          printed: `Lakatos`, fixed: `Schlosser Imre`,
          clue: { hu: `Csatár, négy gólt lőtt. A „Schlosser” németül lakatost jelent…`, en: `A forward who scored four. "Schlosser" is German for locksmith – "lakatos" in Hungarian…` },
          options: [
            { label: { hu: `Egy újonc a II. csapatból`, en: `A newcomer from the second team` } },
            { label: { hu: `Schlosser Imre, magyarított névvel`, en: `Imre Schlosser, with his name Magyarised` }, ok: true },
            { label: { hu: `A BAK egyik kölcsönjátékosa`, en: `A player on loan from BAK` } },
          ],
        },
        {
          printed: `Frigyes`, fixed: `Fritz Alajos`,
          clue: { hu: `Kapus. Májusban egy másik tudósítás már „Frigyessy” néven említi.`, en: `Goalkeeper. In May another report calls him "Frigyessy".` },
          options: [
            { label: { hu: `Fritz Alajos`, en: `Alajos Fritz` }, ok: true },
            { label: { hu: `Ungár Gyula, szabadságon a frontról`, en: `Gyula Ungár, on leave from the front` } },
            { label: { hu: `Egy Frigyes nevű tartalékkapus`, en: `A reserve keeper called Frigyes` } },
          ],
        },
        {
          printed: `Földes`, fixed: `Feldmann Gyula`,
          clue: { hu: `Hátvéd, akinek a játéka a tudósító szerint „még tréningre szorul”. A „Feld” németül mezőt, földet jelent.`, en: `A full-back whose play, the reporter says, "still needs training". "Feld" is German for field – "föld" in Hungarian.` },
          options: [
            { label: { hu: `Farkas István`, en: `István Farkas` } },
            { label: { hu: `Egy vidéki vendégjátékos`, en: `A guest player from the provinces` } },
            { label: { hu: `Feldmann Gyula`, en: `Gyula Feldmann` }, ok: true },
          ],
        },
        {
          printed: `Toldi`, fixed: `Tóth Potya István`,
          clue: { hu: `Jobbszélső egy júniusi edzőmeccs tudósításában. A Napló szerint Miklós már nem, Géza még nem lehetett… Egy másik lap a valódi nevét írja.`, en: `Right winger in the report of a June practice match. As the Diary jokes, it can't have been the legendary hero Toldi. Another paper prints his real name.` },
          options: [
            { label: { hu: `Tóth Potya István`, en: `István "Potya" Tóth` }, ok: true },
            { label: { hu: `Egy temesvári vendég`, en: `A guest from Temesvár` } },
            { label: { hu: `Telkes László`, en: `László Telkes` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Március 25-én az FTC 1800 néző előtt 9:0-ra (félidőben 4:0) győzte le a TTC-t, Lakatos és Pataky négy-négy gólt lőtt. Lakatos nem volt más, mint Schlosser Imre, aki már március 21-én, a BAK elleni 4:1-en is két góllal „mutatkozott be”. A lapok következetlenül magyarosítottak: Schlosserből Lakatos lett, de Weisz maradt Weisz, nem lett Fehér; Fritzből Frigyes, Feldmannból Földes, később Blumból Virág, Wienerből Vámos. Naphegyiből a meccs alatt Nagyhegyi lett – ezt a Napló nagyvonalúan sajtóhibának tekinti.`,
        en: `On 25 March, in front of 1,800 spectators, the FTC beat TTC 9–0 (4–0 at half-time), with Lakatos and Pataky scoring four each. Lakatos was none other than Imre Schlosser, who had already "made his debut" with two goals in the 4–1 win over BAK on 21 March. The papers were inconsistent: Schlosser became Lakatos, yet Weisz stayed Weisz rather than becoming Fehér; Fritz became Frigyes and Feldmann became Földes, and later Blum became Virág and Wiener Vámos. During the match Naphegyi turned into Nagyhegyi – which the Diary generously treats as a misprint.`,
      },
      sources: [PH(`Mar`, 'PestiHirlap_1915_03', 642), ARC(`Az Újság, Mar 1915, p. 510`, 'AzUjsag_1915-03', 510), ARC(`Pesti Napló, Jun 1915, p. 66`, 'PestiNaplo_1915_06', 66), NAPLO],
    },
    card: { hu: `Lakatos = Schlosser`, en: `Lakatos = Schlosser` },
  },

  // 3 ── The War Cup
  {
    id: 'y1915-mtk', art: 'derby',
    clip: { src: 'photos/1915/league-won.jpg', alt: { hu: `Újságkivágás: „A FTC. megnyerte az amateur ligabajnokságot” – FTC–Főv. TK 8:0 (4:0)`, en: `Newspaper cutting: "The FTC have won the amateur league championship" – FTC v Fővárosi TK 8–0 (4–0)` } },
    alt: { hu: `Rajz: zöld-fehér és kék-fehér játékosok a labdáért küzdenek`, en: `Drawing: green-and-white and blue-and-white players battle for the ball` },
    date: { hu: `1915. május 16., vasárnap`, en: `Sunday, 16 May 1915` },
    title: { hu: `Egy pont a Hadi kupáért`, en: `One point for the War Cup` },
    body: {
      hu: [`Húsvéthétfőn, április 5-én 15 ezer néző előtt az MTK 3:1-re nyerte a Húsvéti serleg döntőjét. A Hadi kupában viszont az FTC áll jobban: május 9-én a szintén hibátlan BTC-t is legyőzte.`, `Most az MTK jön, és az FTC két ponttal vezet. Egy pont is elég, hogy az előny megmaradjon. Te irányítod a zöld-fehér játékost!`],
      en: [`On Easter Monday, 5 April, MTK won the Easter Cup final 3–1 in front of 15,000. In the War Cup, though, the FTC are better placed: on 9 May they also beat BTC, who had a perfect record too.`, `Now MTK are coming, and the FTC lead by two points. A single point will keep the lead intact. You control the green-and-white player!`],
    },
    play: { type: 'match', opp: `MTK`, short: `MTK`, oppColor: '#1f4e9c', oppSpeed: 1.8, dur: 45 },
    reveal: {
      text: {
        hu: `Mindkét csapat elérte a célját: 1:1 lett az első és a második csapatok mérkőzésén is. Az FTC összeállításában a kapuban Frigyessy állt – Fritz Alajos magyarított neve –, Virág (Blum) és Lakatos (Schlosser) társaságában. Június 6-án csak döntetlen lett a kispestiekkel, a kupagyőzelem még váratott magára. Június 13-án viszont az FTC 8:0-ra (félidőben 4:0) verte a Fővárosi TK-t, megnyerte az amatőr ligabajnokságot, és ha nem is hivatalosan, visszavette a bajnoki címet az MTK-tól. A II. csapat a Szövetségi díjat nyerte.`,
        en: `Both teams got what they wanted: the first and second teams both drew 1–1. In goal for the FTC was "Frigyessy" – Alajos Fritz's Magyarised name – alongside "Virág" (Blum) and "Lakatos" (Schlosser). On 6 June there was only a draw against Kispest, so the cup had to wait. But on 13 June the FTC beat Fővárosi TK 8–0 (4–0 at half-time), won the amateur league and, if not officially, took the title back from MTK. The second team won the Federation Prize.`,
      },
      sources: [PH(`May`, 'PestiHirlap_1915_05', 377), ARC(`Budapesti Hírlap, May–Jun 1915, p. 353`, 'BudapestiHirlap_1915_05-06', 353), PH(`Jun`, 'PestiHirlap_1915_06', 346), PH(`Apr`, 'PestiHirlap_1915_04', 122), NAPLO],
    },
    card: { hu: `Hadi kupa-győztes`, en: `War Cup winners` },
  },

  // 4 ── The water polo team, depleted
  {
    id: 'y1915-waterpolo', art: 'nomatch',
    alt: { hu: `Rajz: üres uszodapart, a padon néhány összehajtott trikó`, en: `Drawing: an empty poolside with a few folded vests on a bench` },
    date: { hu: `1915. június 5., szombat`, en: `Saturday, 5 June 1915` },
    title: { hu: `Hiányzó társak`, en: `Missing teammates` },
    body: {
      hu: [`Március 6-án a háborúban szerzett sebeibe belehalt Hégner Jenő, a világverő vízipólócsapat egyik erőssége, aki tavaly nyáron Angliában még a sprintszámokat is nyerte.`, `Az FTC vízilabdázói az évben most ugranak először vízbe, a Kegyesrendi Főgimnázium ellen. Rémi Károly és Hégner Jenő hősi halált halt, az Ádám testvérek a fronton harcolnak. Hogyan áll ki a csapat?`],
      en: [`On 6 March Jenő Hégner, one of the pillars of the world-beating water polo team, died of wounds received in the war; last summer in England he had still been winning the sprint races.`, `The FTC's water polo players are about to enter the water for the first time this year, against the Piarist Grammar School. Károly Rémi and Jenő Hégner have been killed in action and the Ádám brothers are fighting at the front. How will the team line up?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Megkérjük Ordódy Bélát, a sokoldalú sportembert, hogy ugorjon be`, en: `We ask Béla Ordódy, the all-round sportsman, to step in` }, eff: { goodwill: 2 },
            reply: { hu: `Ordódy vállalja – így meglesz a létszám.`, en: `Ordódy agrees – so the team has enough players.` } },
          { label: { hu: `Lemondjuk a mérkőzést`, en: `We call the match off` }, eff: { goodwill: -1 },
            reply: { hu: `Érthető – de a csapat a nehéz időkben is vízbe ugrik.`, en: `Understandable – but the team takes to the water even in hard times.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `Hégner Jenő halála újabb nagy veszteség volt a Ferencvárosi Torna Club számára. Június 5-én a vízilabdázók közül azok szálltak vízbe, akik rendelkezésre állhattak: Rémi Károly és Hégner Jenő hősi halált halt, az Ádám testvérek a fronton harcoltak. Hogy a létszám meglegyen, az allround sportember Ordódy Béla is beugrott a Kegyesrendi Főgimnázium legénysége elleni mérkőzésre. Bajnokság 1915-ben sem volt, a csapat mindössze két bemutató mérkőzést játszott, és mindkettőt fölényesen megnyerte.`,
        en: `Jenő Hégner's death was another great loss for the Ferencvárosi Torna Club. On 5 June the water polo players who were available took to the water: Károly Rémi and Jenő Hégner had been killed in action, and the Ádám brothers were fighting at the front. To make up the numbers, the all-round sportsman Béla Ordódy also jumped in for the match against the Piarist Grammar School team. There was no championship in 1915; the team played just two exhibition matches and won both comfortably.`,
      },
      sources: [PH(`Jun`, 'PestiHirlap_1915_06', 148), ARC(`Az Újság, 1915, p. 340`, 'AzUjsag_1915-07', 340), NAPLO],
    },
    card: { hu: `Emlékezés Hégner Jenőre`, en: `Remembering Jenő Hégner` },
  },

  // 5 ── The first youth championships
  {
    id: 'y1915-youth', art: 'sprint',
    photo: { src: 'photos/1915/brausz-polevault.jpg',
      caption: { hu: `Brausz Mihály a rekordmagasság felett`, en: `Mihály Brausz clearing a record height` },
      alt: { hu: `Rúdugró a léc fölött, testével vízszintesen átfordulva, háttérben a pálya`, en: `A pole vaulter over the bar, body turned horizontal, with the ground behind him` } },
    alt: { hu: `Rajz: fiatal atléták a rajtvonalnál`, en: `Drawing: young athletes at the start line` },
    date: { hu: `1915. június 27., vasárnap`, en: `Sunday, 27 June 1915` },
    title: { hu: `Az első ifjúsági bajnokság`, en: `The first youth championships` },
    body: {
      hu: [`A felnőtt atléták többsége katona, az itthon maradottak edző nélkül maradtak. Az ifjúsági korosztályt viszont nem érinti a bevonulás – nekik szervezik a legtöbb versenyt.`, `A MASZ kiírja az első ifjúsági magyar bajnokságot. Kikre építesz?`],
      en: [`Most senior athletes are in the army, and those at home have been left without a coach. The youth age group, though, is not called up – most of the meetings are organised for them.`, `The athletics federation announces the first Hungarian youth championships. Who do you build on?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Az ugróinkra – egész tavasszal versenyről versenyre készültek`, en: `Our jumpers – they've been preparing meeting by meeting all spring` }, eff: { goodwill: 2, members: 3 },
            reply: { hu: `Telitalálat: az FTC három ifjúsági bajnokot avat.`, en: `Spot on: the FTC crown three youth champions.` } },
          { label: { hu: `Csak a sprinterekre`, en: `Only the sprinters` }, eff: {},
            reply: { hu: `A sprinterek is jók – de az ugrók is meglepetést tartogatnak.`, en: `The sprinters are good too – but the jumpers have a surprise in store.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `Az első ifjúsági magyar bajnokságon az FTC három bajnokot avathatott: Árokszállásy Béla, Pesti (Serf) Egyed és Brausz Mihály lett bajnok – utóbbit a tudósítás Békési Mihályként említi. Emellett három ezüst- és négy bronzérem is született. Október 2-án az ifjúsági atléták a MAC előtt megnyerték a klasszikus Csurgay vándordíjat: Pesti Egyed magasugrásban, Árokszállásy Béla távolugrásban, Brausz Mihály rúdugrásban, Perényi Gyula sprintben győzött. A felnőttek hadibajnokságán Solymár Károly 110 m gáton lett bajnok.`,
        en: `At the first Hungarian youth championships the FTC crowned three champions: Béla Árokszállásy, Egyed Pesti (Serf) and Mihály Brausz – the report calls the last "Mihály Békési". There were also three silver and four bronze medals. On 2 October the youth athletes won the classic Csurgay Challenge Trophy ahead of MAC: Egyed Pesti won the high jump, Béla Árokszállásy the long jump, Mihály Brausz the pole vault and Gyula Perényi the sprint. At the senior war championships Károly Solymár won the 110 m hurdles.`,
      },
      sources: [ARC(`Sportkönyvek 701, p. 70`, 'Sportkonyvek_701', 70), ARC(`Az Érdekes Újság, 1915/2, p. 82`, 'AzErdekesUjsag_1915-2', 82), ARC(`Pesti Hírlap, Oct 1915, p. 77`, 'PestiHirlap_1915_10', 77), PH(`Sep`, 'PestiHirlap_1915_09', 352), NAPLO],
    },
    card: { hu: `Három ifjú bajnok`, en: `Three young champions` },
  },

  // 6 ── A match for soldiers
  {
    id: 'y1915-soldiers', art: 'recruit',
    alt: { hu: `Rajz: katonasapkás nézők egy futballpálya mellett`, en: `Drawing: spectators in army caps beside a football pitch` },
    date: { hu: `1915. július 4., vasárnap`, en: `Sunday, 4 July 1915` },
    title: { hu: `Honvédek a közösök ellen`, en: `Honvéd against Common Army` },
    body: {
      hu: [`Már megint első valamiben az FTC: nyilvános – tehát nem laktanyában zajló – labdarúgó-mérkőzést szervez katonáknak.`, `A „honvéd” és a „közös” csapat áll ki egymás ellen, és mindkettőben jócskán akadnak FTC-játékosok. Kinek szurkolsz?`],
      en: [`Once again the FTC are first at something: they organise a public football match for soldiers – one held in the open rather than inside a barracks.`, `A "Honvéd" (Hungarian army) team takes on a "Common" (joint Austro-Hungarian army) team, and both have plenty of FTC players. Who do you cheer for?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `A honvédeknek`, en: `The Honvéd team` }, eff: { goodwill: 1 },
            reply: { hu: `Jó tipp: a honvédek nyernek.`, en: `Good call: the Honvéd team win.` } },
          { label: { hu: `A közös hadsereg csapatának`, en: `The Common Army team` }, eff: {},
            reply: { hu: `Derekasan küzdenek, de ezúttal a honvédek győznek.`, en: `They fight bravely, but this time the Honvéd team win.` } },
          { label: { hu: `Mindkettőnek – mindkettőben ferencvárosiak játszanak`, en: `Both – there are Ferencváros players on each side` }, eff: { goodwill: 2 },
            reply: { hu: `Diplomatikus. A mérkőzés nagy sikert arat.`, en: `Diplomatic. The match is a great success.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `Az éppen folyó háború adta az aktualitást, hogy az FTC a katonáknak nyilvános labdarúgó-mérkőzést szervezzen – ebben is első volt. Így jött létre a „honvéd” és a „közös” csapatok találkozója. Az előre közölt összeállításokból kitűnt, hogy mindkét csapatban jócskán szerepeltek FTC-játékosok. A mérkőzés a honvédek győzelmével végződött, és nagy sikert aratott. Ugyanezen a napon véglegesen eldőlt a Szövetségi díj sorsa az FTC II javára.`,
        en: `The ongoing war was the reason the FTC organised a public football match for soldiers – another first for the club. So the "Honvéd" and "Common Army" teams met. The line-ups published in advance showed plenty of FTC players on both sides. The match ended in a win for the Honvéd team and was a great success. On the same day the Federation Prize was finally settled in favour of the FTC second team.`,
      },
      sources: [ARC(`Pesti Hírlap, Jul 1915, p. 108`, 'PestiHirlap_1915_07', 108), ARC(`Magyarország, Jul 1915, p. 68`, 'Magyarorszag_1915_07', 68), ARC(`Pesti Hírlap, Jul 1915, p. 130`, 'PestiHirlap_1915_07', 130), NAPLO],
    },
    card: { hu: `Meccs a katonáknak`, en: `A match for soldiers` },
  },

  // 7 ── Schlosser leaves
  {
    id: 'y1915-schlosser', art: 'signatures',
    photo: { src: 'photos/1915/schlosser-honved.jpg',
      caption: { hu: `Schlosser Imre mint honvéd (1915 eleje)`, en: `Imre Schlosser as a Honvéd soldier (early 1915)` },
      alt: { hu: `Ovális portré: katonai köpenyes, sapkás férfi egy ajtó előtt`, en: `Oval portrait: a man in a military greatcoat and cap in front of a door` } },
    alt: { hu: `Rajz: lezárt boríték egy íróasztalon`, en: `Drawing: a sealed envelope on a desk` },
    date: { hu: `1915. november 4. – december 15.`, en: `4 November – 15 December 1915` },
    title: { hu: `Egy levél, amely mindent megváltoztat`, en: `A letter that changes everything` },
    body: {
      hu: [`Szeptember 19-én a klub és a játékostársak köszöntötték Schlosser Imrét, aki tíz éve mutatkozott be az FTC-ben. Október 31-én ő szerezte a csapat egyetlen gólját – sokáig az utolsót zöld-fehérben.`, `A válogatott mérkőzés előtt jegyet kér a szövetség egyik vezetőjétől, Malaky Mihálytól, nem kap, és megsértődik. Te vagy dr. Springer Ferenc elnök, és időben értesülsz. Mit teszel?`],
      en: [`On 19 September the club and his teammates honoured Imre Schlosser, who had made his FTC debut ten years before. On 31 October he scored the team's only goal – for a long time his last in green and white.`, `Before an international match he asks a federation official, Mihály Malaky, for a ticket, is refused and takes offence. You are the president, Dr Ferenc Springer, and you hear about it in time. What do you do?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Azonnal leülök mindkettőjükkel, és kibékítem őket`, en: `I sit down with both of them at once and make peace` }, eff: { goodwill: 2 },
            reply: { hu: `A Napló is ezt kérdezi: mi lett volna, ha Springer időben értesül? A valóságban a levél nem hozzá jutott el.`, en: `The Diary asks the same: what if Springer had heard in time? In reality the letter never reached him.` } },
          { label: { hu: `Hivatalos levélben kérem Schlossert, hogy maradjon`, en: `I write officially asking Schlosser to stay` }, eff: { goodwill: 1 },
            reply: { hu: `Schlosser saját bevallása szerint épp ilyen hivatalos levélre várt – de az akkor nem érkezett meg.`, en: `By his own account Schlosser was waiting for exactly such an official letter – but at the time it never came.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `Schlosser önéletrajza szerint a hivatali főnökének kért volna jegyet, de nem kapott, sőt a szövetség funkcionáriusa, Malaky Mihály meg is sértette. Kilépési szándékát levélben jelezte, gyakorlatilag Malakynak, nem dr. Springer Ferenc elnöknek címezve. November 21-én már az MTK pályán látták, december 1-jén megtette belépési nyilatkozatát, és az MTK előre aláíratta vele, hogy a hat hónapos várakozási idő alatt nem vonja vissza. December 15-én hivatalossá vált a klubváltás. Az ügy évekre meghatározta a két klub viszonyát.`,
        en: `According to Schlosser's autobiography, he wanted a ticket for his superior at work but was refused – and the federation official, Mihály Malaky, even insulted him. He announced his intention to leave in a letter addressed in effect to Malaky, not to the president, Dr Ferenc Springer. By 21 November he had been seen at the MTK ground; on 1 December he made his application to join, and MTK had him sign in advance that he would not withdraw it during the six-month waiting period. On 15 December the transfer became official. The affair shaped relations between the two clubs for years.`,
      },
      sources: [ARC(`Sportkönyvek 653, p. 57`, 'Sportkonyvek_653', 57), ARC(`Budapesti Hírlap, Nov–Dec 1915, p. 424`, 'BudapestiHirlap_1915_11-12', 424), PH(`Dec`, 'PestiHirlap_1915_12', 371), NAPLO],
    },
    card: { hu: `Schlosser távozik`, en: `Schlosser leaves` },
  },
];

ACTS.push({
  id: '1915', year: 1915, cover: 'derby', scenes: SCENES_1915,
  coverPhoto: { src: 'photos/1915/team-easter.jpg',
    caption: { hu: `Az FTC csapata 1915 tavaszán. Állnak balról: Farkas, Hegyi, Wiener, Szandovics, Schlosser, Pataky, Feldmann, dr. Borbás; ülnek: Tóth Potya, Fritz, Binder.`, en: `The FTC team in spring 1915. Standing from left: Farkas, Hegyi, Wiener, Szandovics, Schlosser, Pataky, Feldmann, Dr Borbás; seated: Potya Tóth, Fritz, Binder.` },
    alt: { hu: `Csapatkép: nyolc álló és három ülő játékos sötét, fehér gallérú mezben egy kapu előtt, háttérben lelátó`, en: `Team photo: eight standing and three seated players in dark shirts with white collars in front of a goal, a stand behind them` } },
  num: { hu: `XVII. felvonás`, en: `Act XVII` },
  title: { hu: `A Hadi kupa éve`, en: `The War Cup Year` },
  blurb: { hu: `Kibékül a magyar futball, az FTC megnyeri a tavaszi Hadi kupát – az év végén pedig Schlosser Imre átlép az MTK-ba.`, en: `Hungarian football makes peace, the FTC win the spring War Cup – and at the end of the year Imre Schlosser moves to MTK.` },
  start: { members: 220, funds: 90, goodwill: 30 },
  end: {
    title: { hu: `Összesítés – 1915`, en: `The year in review – 1915` },
    lead: { hu: `Háborús év a pályán is: az FTC tavasszal visszaszerezte az elsőséget, ősszel azonban lecsúszott a második helyről – és elvesztette legnagyobb csillagát.`, en: `A wartime year on the pitch too: the FTC regained first place in the spring, but slipped from second in the autumn – and lost their biggest star.` },
    facts: {
      hu: [
        `A háború miatt 1915-ben sem volt hivatalos bajnokság; az egyfordulós hadibajnokság (Amatőr liga, Hadi kupa) tavaszi sorozatát az FTC nyerte meg.`,
        `A II. csapat tavasszal és ősszel is megnyerte a Szövetségi díjat; az ILSZ-bajnokságban 1914/15-ben az ifjúsági I. csapat második, a II. csapat első lett.`,
        `Az első ifjúsági magyar atlétikai bajnokságon három FTC-arany született (Árokszállásy Béla, Brausz Mihály, Pesti Egyed), mezei futásban Szigeti (Némethy) Jenő lett ifjúsági bajnok, a felnőttek hadibajnokságán Solymár Károly megvédte címét.`,
        `Az atléták összesen 49 első, 48 második és 44 harmadik helyet értek el; a kerékpárosok 10 első helyet, a legértékesebb Pirity Jenő hadibajnoki ezüstérme.`,
        `Vízilabdában nem volt bajnokság, a csapat két bemutató mérkőzést nyert fölényesen; a többi szakosztály a háborús viszonyok között nem működött.`,
      ],
      en: [
        `Because of the war there was no official championship in 1915 either; the FTC won the spring edition of the single-round war championship (Amateur League, War Cup).`,
        `The second team won the Federation Prize in both spring and autumn; in the 1914/15 youth federation championship the first youth team was second and the second team first.`,
        `At the first Hungarian youth athletics championships the FTC won three golds (Béla Árokszállásy, Mihály Brausz, Egyed Pesti), Jenő Szigeti (Némethy) became youth cross-country champion, and Károly Solymár defended his title at the senior war championships.`,
        `The athletes recorded 49 wins, 48 second places and 44 thirds; the cyclists won 10 races, the most valuable result being Jenő Pirity's silver in the war championship.`,
        `There was no water polo championship – the team won two exhibition matches comfortably; the other sections could not operate under wartime conditions.`,
      ],
    },
  },
});
})();
