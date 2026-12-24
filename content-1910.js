// Napló 1910 – Act XII, based on "Új FTC Napló – Az 1910. év történései"
// (compiled by the Fradi Múzeum) and the sources it cites.
// Dialogue and choices are game fiction; reveals follow the diary.
(() => {
const NAPLO = { label: { hu: `Új FTC Napló – 1910 (Fradi Múzeum)`, en: `New FTC Diary – 1910 (Fradi Museum)` } };
const SV = pg => ({ label: `Sport-Világ, 1910, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1910/?pg=${pg}&layout=s` });
const NS1 = pg => ({ label: `Nemzeti Sport, 1910/1, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/NemzetiSport_1910_1/?pg=${pg}&layout=s` });
const NS2 = pg => ({ label: `Nemzeti Sport, 1910/2, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/NemzetiSport_1910_2/?pg=${pg}&layout=s` });
const AU45 = { label: `Az Újság, May 1910, p. 45`, url: `https://adt.arcanum.com/hu/view/AzUjsag_1910-05_2/?pg=45&layout=s` };
const TV421 = { label: `Tolnai Világlapja, 1910, p. 421`, url: `https://adt.arcanum.com/hu/view/TolnaiVilaglapja_1910_02/?pg=421&layout=s` };
const SV11_3 = { label: `Sport-Világ, 1911, p. 3`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1911/?pg=3&layout=s` };

const SCENES_1910 = [
  // 1 ── Bandy on the ice
  {
    id: 'y1910-bandy', art: 'ball',
    photo: { src: 'photos/1910/bandy-group.jpg',
      caption: { hu: `Csoportkép ütőkkel – a Napló az FTC jéghokicsapatának (bandy) indulásánál közli.`, en: `Group photo with sticks – printed in the Diary alongside the start of the FTC's ice hockey (bandy) team.` },
      alt: { hu: `Fehér pulóveres férfiak és egy fehér sapkás nő állnak egy ház előtt, kezükben ütő`, en: `Men in white sweaters and a woman in a white cap standing in front of a building, holding sticks` } },
    alt: { hu: `Rajz: befagyott pálya, korcsolyázók görbe ütőkkel és labdával`, en: `Drawing: a frozen pitch, skaters with curved sticks and a ball` },
    date: { hu: `1910. január 2., vasárnap`, en: `Sunday, 2 January 1910` },
    title: { hu: `Jéghoki labdával`, en: `Ice hockey with a ball` },
    body: {
      hu: [`Az FTC évek óta korcsolyapályát létesít télen – eddig csak szórakozásra. Most legyen sport is: csapatsport a jégen.`, `A „jéghockey” akkoriban a labdás változatot, a bandyt jelenti; a korongos játék idehaza még ismeretlen. A csapatot a futballisták alkotják.`],
      en: [`For years the FTC has set up a skating rink in winter – so far just for fun. Now it should be a sport too: a team sport on ice.`, `"Ice hockey" in those days means the ball version, bandy; the game with a puck is still unknown in Hungary. The team is made up of the footballers.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Ki álljon a kapuba?`, en: `Who should go in goal?` },
          options: [
            { label: { hu: `Schlosser Imre, a gólvágó`, en: `Imre Schlosser, the goalscorer` }, eff: { goodwill: 2 },
              reply: { hu: `Meglepő, de így lesz: a nagyobb labdával gólvágó Schlosser a jégen a kapusposztot választja.`, en: `Surprising, but true: Schlosser, who scores goals with the bigger ball, chooses to keep goal on the ice.` } },
            { label: { hu: `Egy védő a futballcsapatból`, en: `A defender from the football team` }, eff: {},
              reply: { hu: `Logikus lenne – de a kapuba más áll.`, en: `That would make sense – but someone else goes in goal.` } },
          ],
        },
        {
          prompt: { hu: `Ki legyen a csapatkapitány?`, en: `Who should be captain?` },
          options: [
            { label: { hu: `Dr. Gregersen Endre, a sportügyekben aktív ügyvéd`, en: `Dr Endre Gregersen, the lawyer active in sports affairs` }, eff: { goodwill: 1, funds: 5 },
              reply: { hu: `Megválasztják, és rögtön tárgyalni kezd a BKE-vel egy tréningpályáról.`, en: `He is elected and immediately starts negotiating with the skating club BKE for a training rink.` } },
            { label: { hu: `A legjobb korcsolyázó játékos`, en: `The best skater among the players` }, eff: {},
              reply: { hu: `Jó gondolat – de a csapatnak most szervező kell.`, en: `A good thought – but right now the team needs an organiser.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `1910 elején új sportág művelését kezdték el a klubban: a labdával űzött jéghokit, a bandyt. A csapat alakuló ülésén dr. Gregersen Endrét választották kapitánnyá, aki a BKE elnökségével tárgyalt a tréningpálya érdekében. A futballisták közül Rumbold, Schlosser (kapus), Dongó, Weinber, Weisz Ferenc és Koródy játszott a csapatban. Az év végi összesítés szerint 1910-ben két új szakosztály alakult: az evezősöké és a jéglabdásoké.`,
        en: `At the start of 1910 the club took up a new sport: ice hockey played with a ball – bandy. At the team's founding meeting Dr Endre Gregersen was elected captain, and he negotiated with the skating club's board for a training rink. From the footballers, Rumbold, Schlosser (in goal), Dongó, Weinber, Ferenc Weisz and Koródy were in the team. According to the year-end summary, two new sections were founded in 1910: rowing and bandy.`,
      },
      sources: [NS1(36), NAPLO],
    },
    card: { hu: `Schlosser a kapuban`, en: `Schlosser in goal` },
  },

  // 2 ── The title decider
  {
    id: 'y1910-final', art: 'derby',
    clip: { src: 'photos/1910/final-crowd.jpg', alt: { hu: `Újságkivágás: „A döntő mérkőzés közönsége” – tolongás a tribünök előtt; „A látogatók száma 14.300 volt.”`, en: `Newspaper cutting: "The crowd at the deciding match" – crushes in front of the stands; "The attendance was 14,300."` } },
    alt: { hu: `Rajz: zsúfolt lelátó, a nézők a kerítésen is ülnek`, en: `Drawing: a packed stand, spectators even sitting on the fence` },
    date: { hu: `1910. május 8., vasárnap`, en: `Sunday, 8 May 1910` },
    title: { hu: `A bajnoki döntő`, en: `The title decider` },
    body: {
      hu: [`Tavaszi menetelés: február 9-én először igazolt az FTC vidéki egyesületből labdarúgót (Payer Imre, Győr), visszatért dr. Borbás Gáspár, és március 27-én először győzött le angol csapatot – a Surrey Wanderers 3:0-ra kapott ki.`, `Most az MTK jön. Bár még vannak hátralévő meccsek, aki ezt nyeri, az a bajnok. Dönts a pályán!`],
      en: [`A spring march: on 9 February the FTC signed a footballer from a provincial club for the first time (Imre Payer, from Győr), Dr Gáspár Borbás returned, and on 27 March the club beat an English team for the first time – Surrey Wanderers lost 3–0.`, `Now MTK are next. There are still games to play, but whoever wins this one will be champions. Settle it on the pitch!`],
    },
    play: { type: 'match', opp: `MTK`, short: `MTK`, oppColor: '#2f5fa8', oppSpeed: 1.8, dur: 45 },
    reveal: {
      text: {
        hu: `14 300 ember zsúfolódott össze a mérkőzésre; a tudósítás szerint sokan alig láttak valamit. Akik láttak, igen élvezetes, bajnoki döntőhöz méltó játékot és ferencvárosi győzelmet: FTC–MTK 2:0 (félidőben 1:0). A tartalékcsapat is legyőzte az MTK második csapatát. Május 29-én az FTC megismételte előző évi 100%-os tavaszát: az őszi hárompontos hátrányból kétpontos előnyt kovácsolt, és ötödször lett bajnok. Dr. Borbás Gáspár bajnokként tért vissza hazai mérkőzésen is az anyaegyesületébe.`,
        en: `14,300 people squeezed in for the match; according to the report many of them could barely see a thing. Those who could saw a highly entertaining game worthy of a title decider – and an FTC win: FTC 2, MTK 0 (1–0 at half-time). The reserves beat MTK's second team too. On 29 May the FTC repeated the previous year's 100% spring: from three points behind in the autumn they finished two points clear and became champions for the fifth time. Dr Gáspár Borbás was back in a home match for his first club – as a champion.`,
      },
      sources: [NS1(473), NS1(474), NAPLO],
    },
    card: { hu: `Ötödször bajnok`, en: `Champions for the fifth time` },
  },

  // 3 ── Building the new ground
  {
    id: 'y1910-stadium', art: 'build',
    alt: { hu: `Rajz: épülő lelátó állványokkal, előtte részvények egy asztalon`, en: `Drawing: a grandstand under construction with scaffolding, share certificates on a table in front` },
    date: { hu: `1910. május 13. – június 20.`, en: `13 May – 20 June 1910` },
    title: { hu: `Részvények egy pályáért`, en: `Shares for a ground` },
    body: {
      hu: [`Megalakul a Ferencvárosi Versenypálya Rt., hogy felépítse az új Üllői úti pályát. A tervek készen vannak, az építkezéshez azonban 160 ezer korona kell.`, `Hogyan teremted elő a pénzt?`],
      en: [`The Ferencvárosi Versenypálya Rt. (Ferencváros Racecourse Company) is founded to build the new ground on Üllői út. The plans are ready, but construction needs 160,000 korona.`, `How will you raise the money?`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Honnan legyen a pénz?`, en: `Where should the money come from?` },
          options: [
            { label: { hu: `Részvényeket bocsátunk ki a szurkolóknak`, en: `Issue shares to the supporters` }, eff: { funds: 15, goodwill: 3 },
              reply: { hu: `A klub szimpatizánsai rekordidő alatt jegyzik le őket.`, en: `The club's supporters snap them up in record time.` } },
            { label: { hu: `Egyetlen nagy hitelt veszünk fel`, en: `Take out one big loan` }, eff: { funds: 5, goodwill: -1 },
              reply: { hu: `A bank csak akkor finanszíroz, ha a részvényekből elég fogy – a szurkolók nélkül nem megy.`, en: `The bank will only lend if enough shares are sold – it can't be done without the supporters.` } },
          ],
        },
        {
          prompt: { hu: `Június 2.: egy angol úriember, A. H. Bell, a Surrey Wanderers játékosa levélben részvényt kér. Mit felelsz?`, en: `2 June: an English gentleman, A. H. Bell, a Surrey Wanderers player, writes asking for a share. What is your answer?` },
          options: [
            { label: { hu: `Örömmel – legyen részvényes!`, en: `With pleasure – let him be a shareholder!` }, eff: { goodwill: 2, members: 2 },
              reply: { hu: `Mr. Bell kérését elfogadják – ő is részvényes lesz.`, en: `Mr Bell's request is accepted – he becomes a shareholder too.` } },
            { label: { hu: `Csak magyar szurkolók jegyezhetnek`, en: `Only Hungarian supporters may subscribe` }, eff: { goodwill: -1 },
              reply: { hu: `Kár lenne – Budapest és az FTC annyira megtetszett neki.`, en: `That would be a shame – he fell for Budapest and the FTC.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `A pályát Mattyók Aladár tervezte, a nagytribünt, a klubházat és a díszkapukat Janszky Béla és Szivessy Tibor építészek. A tervező szerint Springer Ferenc elnökletével mintegy negyven ülést tartottak, estétől hajnali négyig. Egy hónap alatt több mint 100 ezer korona értékű részvényt jegyeztek – a bank már 60 ezernél vállalta a finanszírozást. Részvényes lett Mr. Bell, a klub összes vezetője, sőt dr. Borbás Gáspár és Manglitz Ferenc is; a legnagyobb dr. Helvey Tivadar volt 200 részvénnyel. Az év végére az építkezés gyakorlatilag befejeződött.`,
        en: `The ground was designed by Aladár Mattyók; the main stand, clubhouse and ceremonial gates by the architects Béla Janszky and Tibor Szivessy. According to the designer, about forty meetings were held under Ferenc Springer's chairmanship, from evening until four in the morning. Within a month more than 100,000 korona of shares had been subscribed – the bank had promised finance once 60,000 was reached. Mr Bell became a shareholder, as did every club leader and even Dr Gáspár Borbás and Ferenc Manglitz; the largest was Dr Tivadar Helvey with 200 shares. By the end of the year construction was practically complete.`,
      },
      sources: [SV(196), NS1(556), SV(264), NAPLO],
    },
    card: { hu: `Szurkolói pénzből pálya`, en: `A ground built by the fans` },
  },

  // 4 ── Barnsley beaten
  {
    id: 'y1910-barnsley', art: 'firstmatch',
    photo: { src: 'photos/1910/barnsley-teams.jpg',
      caption: { hu: `A Ferencvárosi Torna Club (csíkos ingben) és az angol Barnsley (piros ingben) csapata. A korabeli felirat szerint az FTC pünkösdhétfőn szenzációs, 2:1-es győzelmet aratott.`, en: `Ferencvárosi Torna Club (striped shirts) and England's Barnsley (red shirts). According to the original caption the FTC won a sensational 2–1 victory on Whit Monday.` },
      alt: { hu: `Csoportkép: két csapat játékosai két sorban, mellettük kalapos urak`, en: `Group photo: players of both teams in two rows, gentlemen in hats beside them` } },
    alt: { hu: `Rajz: zöld-fehér játékos lövése, az angol kapus vetődik`, en: `Drawing: a green-and-white player shoots, the English goalkeeper dives` },
    date: { hu: `1910. május 16., pünkösdhétfő`, en: `Whit Monday, 16 May 1910` },
    title: { hu: `Legyőzve a Barnsley`, en: `Barnsley beaten` },
    body: {
      hu: [`Budapestre látogat az 1910-es angol kupadöntő egyik csapata, a profi Barnsley. A BTC-t 5:1-re, az MTK-t 7:0-ra verték.`, `Harmadik napon a magyar bajnok következik. Te irányítod a zöld-fehér játékost: rúgj gólt a jobb oldali kapuba!`],
      en: [`One of the teams from the 1910 English Cup final, professional Barnsley, visits Budapest. They beat BTC 5–1 and MTK 7–0.`, `On the third day it's the Hungarian champions' turn. You control the green-and-white player: score in the goal on the right!`],
    },
    play: { type: 'match', opp: `Barnsley`, short: `BARN`, oppColor: '#b22222', oppSpeed: 1.9, dur: 45 },
    reveal: {
      text: {
        hu: `A Ferencvárosi Torna Club labdarúgói 2:1-re legyőzték az angol profi Barnsley együttesét – a mérkőzés eredményére egész Európa felkapta a fejét. A Napló szerint ez az áldott nap egy időre elcsitította az irigy hangokat: az MTK válogatott kapusa, Domonkos László a meccs után a vállára kapta Fritz Alajost, Brüll Alfréd, az MTK elnöke pedig az FTC öltözőjében gratulált. Tíz nappal később, az első magyar–olasz válogatott meccsen hét FTC-játékos szerepelt, a vége 6:1 lett, a kapuban Fritz újoncként.`,
        en: `The footballers of Ferencvárosi Torna Club beat England's professional Barnsley 2–1 – a result that made all of football-loving Europe sit up. According to the Diary this blessed day silenced the envious voices for a while: MTK's international goalkeeper László Domonkos lifted Alajos Fritz onto his shoulders after the match, and MTK president Alfréd Brüll came to the FTC dressing room to congratulate them. Ten days later, in the first ever Hungary v Italy match, seven FTC players took part; it ended 6–1, with Fritz making his debut in goal.`,
      },
      sources: [SV(200), AU45, TV421, NAPLO],
    },
    card: { hu: `Angol profik felett`, en: `Over the English pros` },
  },

  // 5 ── Water polo goes to Europe
  {
    id: 'y1910-frankfurt', art: 'tournament',
    photo: { src: 'photos/1910/waterpolo-team.jpg',
      caption: { hu: `Az FTC vízipólócsapata, amely Boroszlóban 5:4-re legyőzte a Breslauer Schwimm-Club csapatát. 1. Domonkos, 2. Ádám, 3. Friedmann, 4. Freund, ülve Kankovszky.`, en: `The FTC water polo team that beat Breslauer Schwimm-Club 5–4 in Breslau. 1. Domonkos, 2. Ádám, 3. Friedmann, 4. Freund; seated, Kankovszky.` },
      alt: { hu: `Öt pólós fürdőruhában, címeres mezben, négy áll, egy középen ül`, en: `Five water polo players in swimsuits with a crest on the chest, four standing and one seated in the middle` } },
    alt: { hu: `Rajz: medence, labda a víz fölött, a háttérben zászlók`, en: `Drawing: a swimming pool, a ball above the water, flags in the background` },
    date: { hu: `1910. július 10–11.`, en: `10–11 July 1910` },
    title: { hu: `Pólósok Európában`, en: `Water polo takes on Europe` },
    body: {
      hu: [`1909-ben Speisegger Ernő, régi FTC-tag, beállt védeni egy edzésen, és a MUE azonnal hívta. „Nem lehet, mert én már régi FTC-tag vagyok” – felelte. Azóta ő a csapat intézője.`, `Az FTC-be igazolt Freund Jacques, Friedmann Tibor és Hégner Jenő. Frankfurtba hívják a csapatot – de a MUSZ két játékost eltiltott.`],
      en: [`In 1909 Ernő Speisegger, a long-standing FTC member, went in goal at a training session, and MUE invited him on the spot. "I can't, I've long been an FTC member," he replied. He has managed the team ever since.`, `Jacques Freund, Tibor Friedmann and Jenő Hégner have joined the FTC. The team is invited to Frankfurt – but the swimming federation has banned two of the players.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `A MUSZ az eltiltottakat végül „a németekre tekintettel” elengedi. Hogyan készülsz a frankfurti tornára?`, en: `In the end the federation lets the banned players travel "out of consideration for the Germans". How do you prepare for Frankfurt?` },
          options: [
            { label: { hu: `Minél több meccs, minél erősebb ellenfelek ellen`, en: `As many matches as possible, against the strongest opponents` }, eff: { goodwill: 2 },
              reply: { hu: `Ez a „Speisegger-módi” – Boroszló, Magdeburg, Bécs után jöhet Frankfurt.`, en: `That's the "Speisegger way" – after Breslau, Magdeburg and Vienna, now Frankfurt.` } },
            { label: { hu: `Csak hazai edzések`, en: `Training at home only` }, eff: {},
              reply: { hu: `Biztonságos, de így nem lesz nemzetközi rutin.`, en: `Safe, but it won't bring international experience.` } },
          ],
        },
        {
          prompt: { hu: `A döntőben a belgák vitatják az utolsó kapott góljukat. Egy angol szakértő dönt. Mit javasolsz?`, en: `In the final the Belgians dispute the last goal against them. An English expert is to decide. What do you propose?` },
          options: [
            { label: { hu: `Elfogadjuk a döntését, bármi legyen`, en: `We accept his decision, whatever it is` }, eff: { goodwill: 3 },
              reply: { hu: `A szakértő elveszi a gólt – a díjat a két csapat egy évig együtt birtokolja.`, en: `The expert disallows the goal – the two teams will share the trophy for a year.` } },
            { label: { hu: `Ragaszkodunk a győzelemhez`, en: `We insist on our win` }, eff: { goodwill: -1 },
              reply: { hu: `A vita így is a szakértő kezében marad.`, en: `The dispute stays in the expert's hands either way.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Frankfurtban a pólósok előbb a stafétában verték a gyors belgákat, majd a döntőben 4:3-ra legyőzték a Cercle Natation de Bruxelles-t, amely gyakorlatilag a belga válogatottal volt egyenlő. A belgák óvása nyomán az angol szakértő elvette az utolsó gólt, így a vándordíjat a két csapat egy évig együtt birtokolta; az FTC a Széchenyi Kávéház kirakatában mutatta meg szurkolóinak. A sikersorozat februárban Boroszlóban kezdődött, ahol a tudósítás szerint az FTC összes gólját Freund Jacques dobta.`,
        en: `In Frankfurt the water polo players first beat the speedy Belgians in the relay, then won the final 4–3 against Cercle Natation de Bruxelles, practically the Belgian national team. After a Belgian protest the English expert disallowed the last goal, so the two teams shared the challenge trophy for a year; the FTC displayed it for its fans in the window of the Széchenyi Café. The winning run had begun in February in Breslau, where according to the report Jacques Freund scored all the FTC's goals.`,
      },
      sources: [SV(20), NS1(163), NS2(69), SV(308), NAPLO],
    },
    card: { hu: `Pólósiker Frankfurtban`, en: `Water polo glory in Frankfurt` },
  },

  // 6 ── Aliases in the pool (newspaper detective)
  {
    id: 'y1910-aliases', art: 'documents',
    clip: { src: 'photos/1910/dresden-report.jpg', alt: { hu: `Újságkivágás: „Vízipóló-mérkőzés városok között” – a Ferencváros 2:1-re győz az Austria ellen Drezdában`, en: `Newspaper cutting: "Water polo match between cities" – Ferencváros beat Austria 2–1 in Dresden` } },
    alt: { hu: `Rajz: régi újságkivágások egy íróasztalon, nagyítóval`, en: `Drawing: old newspaper cuttings on a desk, with a magnifying glass` },
    date: { hu: `1910. július 17. – augusztus 15.`, en: `17 July – 15 August 1910` },
    title: { hu: `Álnevek a medencében`, en: `Aliases in the pool` },
    body: {
      hu: [`A drezdai tornára a MUSZ végül engedélyezi két eltiltott játékos indulását – álnéven. A lapokban így ismeretlen nevek bukkannak fel.`, `Egy úszóverseny tudósításában pedig egy jól ismert versenyző rossz keresztnévvel szerepel. Derítsd ki, ki kicsoda!`],
      en: [`For the Dresden tournament the federation finally lets two banned players compete – under aliases. So unfamiliar names turn up in the papers.`, `And in one swimming report a well-known swimmer appears with the wrong first name. Work out who's who!`],
    },
    play: {
      type: 'detective',
      items: [
        {
          printed: `Fazekas Tibor`, fixed: `Friedmann Tibor`,
          clue: { hu: `A MUE-ból érkezett ifjú tehetség. Az álnév annyira bevált, hogy később a rendes neve lett.`, en: `The young talent who came from MUE. The alias suited him so well that it later became his real name.` },
          options: [
            { label: { hu: `Friedmann Tibor, engedélyezett álnéven`, en: `Tibor Friedmann, under a permitted alias` }, ok: true },
            { label: { hu: `Egy új drezdai igazolás`, en: `A new signing made in Dresden` } },
            { label: { hu: `Fazekas, a csapat masszőre`, en: `Fazekas, the team's masseur` } },
          ],
        },
        {
          printed: `Fóthy Jenő`, fixed: `Hégner Jenő`,
          clue: { hu: `A másik eltiltott volt MUE-s. Ezt a nevet később alig használta. A drezdai tudósítás szerint félig leharapták az ujját.`, en: `The other banned ex-MUE player. He hardly used this name afterwards. According to the Dresden report, his finger was half bitten off.` },
          options: [
            { label: { hu: `Rémi Károly`, en: `Károly Rémi` } },
            { label: { hu: `Hégner Jenő, engedélyezett álnéven`, en: `Jenő Hégner, under a permitted alias` }, ok: true },
            { label: { hu: `Freund Jacques`, en: `Jacques Freund` } },
          ],
        },
        {
          printed: `Wenk István`, fixed: `Wenk János`,
          clue: { hu: `A BAK úszóversenyén második lett. Drezdában ő állt a pólócsapat kapujában.`, en: `Came second at the BAK swimming meeting. In Dresden he kept goal for the water polo team.` },
          options: [
            { label: { hu: `Wenk János – a lap elírta a keresztnevét`, en: `János Wenk – the paper got his first name wrong` }, ok: true },
            { label: { hu: `Wenk János bátyja`, en: `János Wenk's older brother` } },
            { label: { hu: `Egy BAK-os úszó`, en: `A BAK swimmer` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Augusztus 15-én Friedmann Tibor először volt Fazekas Tibor, Hégner Jenő pedig Fóthy Jenő: a MUSZ engedélyezte nekik az álnevek használatát. Fazekasnak annyira bejött, hogy később ez lett a rendes neve. Velük nyerte meg az FTC Drezdában a szász Király-díjat: a bécsi Austria elleni döntő 2:1 lett, rendkívül heves és goromba játékban, Hégner ujját félig leharapták. Az Austria legjobbja a magyar Rémi Károly volt, aki később az FTC-ben játszott. A Napló a július 17-i úszótudósításhoz is megjegyzi: az Istvánnak írt versenyző bizony Wenk János volt.`,
        en: `On 15 August Tibor Friedmann became Tibor Fazekas for the first time, and Jenő Hégner became Jenő Fóthy: the swimming federation had allowed them to use aliases. Fazekas liked his so much that it later became his real name. With them the FTC won the Saxon King's Prize in Dresden: the final against Austria of Vienna ended 2–1 in an extremely fierce and rough game, in which Hégner's finger was half bitten off. Austria's best player was the Hungarian Károly Rémi, who later played for the FTC. The Diary also notes, about the 17 July swimming report, that the swimmer printed as István was in fact János Wenk.`,
      },
      sources: [SV(351), NS2(183), SV(376), NAPLO],
    },
    card: { hu: `Fazekas és Fóthy`, en: `Fazekas and Fóthy` },
  },

  // 7 ── The goalkeeper who wasn't registered
  {
    id: 'y1910-33fc', art: 'nomatch',
    clip: { src: 'photos/1910/33fc-report.jpg', alt: { hu: `Újságkivágás: „A szezon utolsó mérkőzése. Ferencvárosi TC–33 FC 7:0 (2:0)” – a megsemmisített szeptemberi meccs megismétlése`, en: `Newspaper cutting: "The last match of the season. Ferencvárosi TC v 33 FC 7–0 (2–0)" – the replay of the annulled September match` } },
    alt: { hu: `Rajz: igazolási lapok és egy nagyító az asztalon`, en: `Drawing: registration forms and a magnifying glass on a desk` },
    date: { hu: `1910. október 2. – december 26.`, en: `2 October – 26 December 1910` },
    title: { hu: `A kapus, akit senki sem igazolt`, en: `The goalkeeper nobody registered` },
    body: {
      hu: [`Szenzáció a bajnokságban: a 33 FC 1:0-ra legyőzi a bajnokcsapatot. A 33-asok kapuját egy 16 éves fiú, Zsák Károly védi.`, `Malaky Mihály és Szeitler Károly gyanút fog: Zsák 1909 végén az FTC-be jelentkezett, aláírta az igazolási lapot…`],
      en: [`A sensation in the league: 33 FC beat the champions 1–0. In goal for 33 FC is a 16-year-old, Károly Zsák.`, `Mihály Malaky and Károly Szeitler grow suspicious: at the end of 1909 Zsák applied to join the FTC and signed the registration form…`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Mit teszel?`, en: `What do you do?` },
          options: [
            { label: { hu: `Utánanézünk az MLSZ nyilvántartásában`, en: `Check the federation's records` }, eff: { goodwill: 2 },
              reply: { hu: `Kiderül: Zsák igazolását a 33-asok sem jelentették be az MLSZ-nek.`, en: `It turns out 33 FC never registered Zsák with the federation either.` } },
            { label: { hu: `Elfogadjuk a vereséget – a labda gömbölyű`, en: `Accept the defeat – the ball is round` }, eff: { goodwill: 1 },
              reply: { hu: `Sportszerű – de két bajnoki pont múlik rajta.`, en: `Sporting – but two league points are at stake.` } },
          ],
        },
        {
          prompt: { hu: `Az MLSZ megsemmisíti az eredményt. Az újrajátszás karácsony másnapjára esik. Kiálltok?`, en: `The federation annuls the result. The replay falls on Boxing Day. Will you turn out?` },
          options: [
            { label: { hu: `Persze – ez az ősz utolsó bajnokija`, en: `Of course – it's the last league match of the autumn` }, eff: { goodwill: 2, members: 5 },
              reply: { hu: `Ünnep ide vagy oda, a csapat óriási formában lép pályára.`, en: `Holiday or not, the team takes the field in tremendous form.` } },
            { label: { hu: `Kérjünk új időpontot`, en: `Ask for a new date` }, eff: { goodwill: -1 },
              reply: { hu: `Nincs rá mód – le kell játszani.`, en: `There's no way round it – it has to be played.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Zsák Károlyt az FTC kapusa, Fritz Alajos vette pártfogásba. A fiú 1909 végén aláírta az FTC igazolási lapját, de az igazolás az MLSZ felé nem véglegesült; megunta a várakozást, és a 33-asokhoz ment, ahol 16 évesen kapus lett – csakhogy ott sem igazolták, így jogtalanul lépett pályára. Az MLSZ megsemmisítette az eredményt. December 26-án a Millenárison az FTC 7:0-ra (félidőben 2:0-ra) nyert a durván játszó 33 FC ellen, és gólaránnyal az MTK előtt, az élen várhatta a tavaszt.`,
        en: `Károly Zsák had been taken under the wing of the FTC goalkeeper, Alajos Fritz. At the end of 1909 the boy signed the FTC's registration form, but the registration was never finalised with the federation; tired of waiting, he went to 33 FC and became their goalkeeper at 16 – but they never registered him either, so he played illegally. The federation annulled the result. On 26 December at the Millenáris the FTC beat a rough 33 FC side 7–0 (2–0 at half-time), and spent the winter top of the table ahead of MTK on goal ratio.`,
      },
      sources: [SV(432), SV(475), SV11_3, NAPLO],
    },
    card: { hu: `Vereségből győzelem`, en: `A defeat turned into a win` },
  },
];

ACTS.push({
  id: '1910', year: 1910, cover: 'build', scenes: SCENES_1910,
  coverPhoto: { src: 'photos/1910/team-1910.jpg',
    caption: { hu: `A bajnokcsapat 1910 nyarán: a katonák egyenruhában, a többiek civilben. Állnak (balról): Weisz F., Borbás dr., Bródy, Weinber II., Manglitz, Szeitler, Kucsera, Koródy; elöl: Gorszky, Schlosser, Malaky Mihály, Rumbold, Fritz.`, en: `The champions in summer 1910: the soldiers in uniform, the others in civilian clothes. Standing (from left): F. Weisz, Dr Borbás, Bródy, Weinber II, Manglitz, Szeitler, Kucsera, Koródy; front: Gorszky, Schlosser, Mihály Malaky, Rumbold, Fritz.` },
    alt: { hu: `Csoportkép: hátul öltönyös és egyenruhás férfiak állnak, elöl szalmakalapos férfiak ülnek`, en: `Group photo: men in suits and uniforms standing behind, men with straw hats seated in front` } },
  num: { hu: `XII. felvonás`, en: `Act XII` },
  title: { hu: `Épül az Üllői út`, en: `Building Üllői út` },
  blurb: { hu: `Ötödik bajnoki cím, győzelem a profi Barnsley ellen, pólósiker Európában – és szurkolói részvényekből épülő új pálya.`, en: `A fifth league title, victory over professional Barnsley, water polo success in Europe – and a new ground built on supporters' shares.` },
  start: { members: 720, funds: 150, goodwill: 40 },
  end: {
    title: { hu: `Összesítés – 1910`, en: `The year in review – 1910` },
    lead: { hu: `Bajnoki cím, angol profik legyőzése, az első vízilabda-bajnoki cím – és szinte készen áll az új Üllői úti pálya, amelyet 1911-ben avatnak.`, en: `A league title, English professionals beaten, the first water polo championship – and the new Üllői út ground almost ready for its opening in 1911.` },
    facts: {
      hu: [
        `A csapat megnyerte története ötödik bajnoki címét; a gólkirály ismét Schlosser Imre lett 18 góllal.`,
        `Sorozatban harmadszor nyerte meg a Corinthian-vándordíjat, elnyerte a Ladányi-vándordíjat, az első Magyar Kupában pedig az elődöntőig jutott.`,
        `Úszásban 52 első, 44 második és 25 harmadik hely; Apor Lóránt országos bajnoki ezüstöt, Waszarits Tusi bronzot nyert – ő lett az FTC első bajnoki érmes hölgyversenyzője.`,
        `A vízilabdacsapat – viharos körülmények között – először lett Magyarország bajnoka, és Frankfurtban, illetve Drezdában két nemzetközi díjat is nyert.`,
        `Kóczán Mór gerelyvetésben világklasszis lett, Drubina István gyaloglásban országos csúcsot ért el; megalakult az evezős és a jéglabda (bandy) szakosztály.`,
      ],
      en: [
        `The team won the fifth league title in its history; Imre Schlosser was again top scorer, with 18 goals.`,
        `It won the Corinthian Challenge Trophy for the third time running, took the Ladányi Challenge Trophy, and reached the semi-finals of the first Hungarian Cup.`,
        `In swimming, 52 first, 44 second and 25 third places; Lóránt Apor won national championship silver and Tusi Waszarits bronze – the FTC's first woman to win a national championship medal.`,
        `The water polo team – amid much wrangling – became Champions of Hungary for the first time, and won two international prizes, in Frankfurt and Dresden.`,
        `Mór Kóczán became a world-class javelin thrower and István Drubina set a national walking record; the rowing and bandy sections were founded.`,
      ],
    },
  },
});
})();
