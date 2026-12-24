// Napló 1917 – Act XIX, based on "Új FTC Napló – Az 1917. év történései"
// (compiled by the Fradi Múzeum) and the sources it cites.
// Dialogue and choices are game fiction; reveals follow the diary.
(() => {
const NAPLO = { label: { hu: `Új FTC Napló – 1917 (Fradi Múzeum)`, en: `New FTC Diary – 1917 (Fradi Museum)` } };
const A = (paper, label, pg) => ({ label: `${label}, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/${paper}/?pg=${pg}&layout=s` });
const SPK = pg => A('Sportkonyvek_035', 'Sportkönyvek 35', pg);

const SCENES_1917 = [
  // 1 ── The Weinber letter
  {
    id: 'y1917-letter', art: 'documents',
    alt: { hu: `Rajz: levelek és jegyzőkönyvek egy íróasztalon`, en: `Drawing: letters and minutes on a desk` },
    date: { hu: `1917. január 30., kedd`, en: `Tuesday, 30 January 1917` },
    title: { hu: `A Weinber-levél`, en: `The Weinber letter` },
    body: {
      hu: [`Hetek óta a Schlosser-ügytől hangos a sajtó. Január 14-én Weinber János nyílt levélben professzionalizmussal vádolta az FTC-t, majd kilépett a klubból.`, `Ma megjelenik a választmány ülésén, és azt állítja: a levelet az MTK-tól kapta legépelve, csak aláírta – és pénzt is kapott érte.`],
      en: [`For weeks the press has talked of nothing but the Schlosser affair. On 14 January János Weinber accused the FTC of professionalism in an open letter, then left the club.`, `Today he appears at the committee meeting and claims he was handed the letter ready-typed by MTK and merely signed it – and was paid for it.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Mit kezdesz Weinber vallomásával és a pénzzel?`, en: `What do you do with Weinber's statement and the money?` },
          options: [
            { label: { hu: `Jegyzőkönyvbe vesszük, és a pénzzel együtt az MLSZ-hez küldjük`, en: `Take it down in the minutes and send it to the federation along with the money` }, eff: { goodwill: 2 },
              reply: { hu: `Ez a hivatalos út – a szövetség döntsön.`, en: `That's the official route – let the federation decide.` } },
            { label: { hu: `Azonnal a lapokhoz visszük`, en: `Take it straight to the newspapers` }, eff: { goodwill: -1 },
              reply: { hu: `A sajtó nagy része amúgy is az FTC ellen hangol – ez csak olaj a tűzre.`, en: `Most of the press is already against the FTC – this would only add fuel to the fire.` } },
          ],
        },
        {
          prompt: { hu: `És az MTK-val?`, en: `And MTK?` },
          options: [
            { label: { hu: `Minden kapcsolatot megszakítunk a szövetség ítéletéig`, en: `Break off all contact until the federation gives its verdict` }, eff: { goodwill: 1 },
              reply: { hu: `A választmány is így dönt.`, en: `That is what the committee decides too.` } },
            { label: { hu: `Folytatjuk, mintha mi sem történt volna`, en: `Carry on as if nothing had happened` }, eff: {},
              reply: { hu: `Ebben a hangulatban ez aligha menne.`, en: `In this atmosphere that would hardly work.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Az FTC választmánya jegyzőkönyvet vett fel, és Weinber „júdáspénzével” együtt az MLSZ-hez küldte, a szövetség ítéletéig pedig megszakított minden kapcsolatot az MTK-val. Az MTK tagadta Weinber változatát. Február 10-én a fegyelmi eljárás végén Schlosser Imrét felmentették a profi vádak alól. Másnap az MLSZ rendkívüli közgyűlése az MTK álláspontját fogadta el, és elítélte a fegyelmi bizottság eljárását, mire a szövetség teljes elnöksége lemondott.`,
        en: `The FTC committee drew up minutes and sent them to the federation together with Weinber's "thirty pieces of silver", and broke off all contact with MTK pending the verdict. MTK denied Weinber's version. On 10 February the disciplinary hearing cleared Imre Schlosser of the professionalism charges. The next day an extraordinary general meeting of the federation sided with MTK and condemned the disciplinary committee, whereupon the federation's entire board resigned.`,
      },
      sources: [A('BudapestiHirlap_1917_01', 'Budapesti Hírlap, Jan 1917', 507), A('BudapestiHirlap_1917_02-03', 'Budapesti Hírlap, Feb–Mar 1917', 157), A('BudapestiHirlap_1917_02-03', 'Budapesti Hírlap, Feb–Mar 1917', 179), NAPLO],
    },
    card: { hu: `A Weinber-levél`, en: `The Weinber letter` },
  },

  // 2 ── The boycott
  {
    id: 'y1917-boycott', art: 'federation',
    alt: { hu: `Rajz: vezetők egy zöld posztós asztal körül`, en: `Drawing: officials round a green baize table` },
    date: { hu: `1917. március 13., kedd`, en: `Tuesday, 13 March 1917` },
    title: { hu: `Nem állunk ki`, en: `We will not play` },
    body: {
      hu: [`Februárban a vasárnapok is a zöld asztal mellett teltek: az FTC új Amatőr Ligát fontolgatott, és a belügyminiszterhez fordult.`, `A sorsolás szerint március 25-én FTC–MTK hadibajnoki mérkőzés következik. Mit dönt a választmány?`],
      en: [`In February even the Sundays were spent at the green table: the FTC considered a new Amateur League and appealed to the Minister of the Interior.`, `The fixture list has FTC v MTK in the war championship on 25 March. What does the committee decide?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Nem állunk ki az MTK ellen, amíg az ügy nem tisztázódik`, en: `We will not face MTK until the affair is cleared up` }, eff: { goodwill: 1, members: 3 },
            reply: { hu: `A szurkolók melletted állnak – a sportsajtó viszont nekitámad a klubnak.`, en: `The supporters are behind you – but the sports press lays into the club.` } },
          { label: { hu: `Kiállunk – a pályán döntsön a futball`, en: `We play – let football decide it on the pitch` }, eff: { goodwill: -1 },
            reply: { hu: `A választmány azonban szavatartó: a január 30-i döntést nem vonja vissza.`, en: `But the committee keeps its word: it does not go back on its decision of 30 January.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `A választmány megerősítette: az FTC nem áll ki az MTK ellen. A Sporthírlap vezércikkben dr. Springer Ferencet nevezte meg minden baj forrásaként, „kerékkötőként”. Az MLSZ úgy intézkedett, hogy az FTC aznap a BTC-vel játsszon: 2:2 lett. Március 31-én az FTC az MLSZ tisztújító közgyűlésére sem ment el. Ősszel is kitartottak: októberben akár a kizárás árán is, novemberben pedig az MLSZ új elnökének javaslatára két héttel elhalasztották a meccset – decemberben aztán a méteres hó szólt közbe.`,
        en: `The committee confirmed that the FTC would not face MTK. In an editorial the Sporthírlap named Dr Ferenc Springer as the root of all evil, a man "putting a spoke in the wheel". The federation ruled that the FTC should play BTC that day instead: 2–2. On 31 March the FTC stayed away from the federation's election meeting too. They held firm in the autumn as well – in October even at the risk of expulsion; in November the federation's new president had the match put back two weeks, and in December a metre of snow intervened.`,
      },
      sources: [A('PestiNaplo_1917_03', 'Pesti Napló, Mar 1917', 120), A('PestiHirlap_1917_03', 'Pesti Hírlap, Mar 1917', 174), A('PestiHirlap_1917_03', 'Pesti Hírlap, Mar 1917', 185), A('BudapestiHirlap_1917_10-12', 'Budapesti Hírlap, Oct–Dec 1917', 388), NAPLO],
    },
    card: { hu: `A bojkott`, en: `The boycott` },
  },

  // 3 ── The War Cup
  {
    id: 'y1917-warcup', art: 'tournament',
    clip: { src: 'photos/1917/warcup-table.jpg', alt: { hu: `Táblázat: „A) csoport” – élen az FTC 5 mérkőzésből 4 győzelemmel, 1 döntetlennel, 10:3-as gólaránnyal, 9 ponttal, mögötte a Törekvés, a MAC, a Kispest, a BTC és a BAK`, en: `Table: "Group A" – the FTC top with 4 wins and 1 draw from 5 matches, goals 10–3, 9 points, ahead of Törekvés, MAC, Kispest, BTC and BAK` } },
    alt: { hu: `Rajz: ezüstserleg egy díszes asztalon`, en: `Drawing: a silver cup on a decorated table` },
    date: { hu: `1917. május 27., vasárnap`, en: `Sunday, 27 May 1917` },
    title: { hu: `A Háborús serleg`, en: `The War Cup` },
    body: {
      hu: [`Gyengén indult a tavasz: a Kispest egy góllal nyert. Április 1-jén a MAC ellen végre győzelem jött – a harctérről hazatért Blum Zoltán és Binder Nándor is újra pályára lépett.`, `Pünkösdvasárnap nem bajnoki pont, hanem a Háborús serleg a tét. Az ellenfél ismét a MAC.`],
      en: [`The spring began poorly: Kispest won by a single goal. On 1 April a win over MAC came at last – with Zoltán Blum and Nándor Binder, back from the front, playing again.`, `On Whit Sunday it isn't league points at stake but the War Cup. The opponents are MAC once more.`],
    },
    play: { type: 'match', opp: `MAC`, short: `MAC`, oppColor: '#2b4c8c', oppSpeed: 1.6, dur: 45 },
    reveal: {
      text: {
        hu: `Pünkösdvasárnap az FTC fölényesen legyőzte a MAC-ot, és ezzel a győzelemmel a Háborús serleg a ferencvárosiaké lett. Az év összesítése a gyenge bajnoki szereplés mellett külön kiemeli ezt a sikert. Pünkösdhétfőn a prágai Slavia vendégeskedett az Üllői úton, és 3:1-re nyert; az FTC egyetlen gólját a harctérről szabadságra hazatért Tóth Potya István szerezte. A második csapat közben Szegeden győzött, Temesváron azonban súlyos vereséget szenvedett.`,
        en: `On Whit Sunday the FTC beat MAC comfortably, and with that win the War Cup belonged to Ferencváros. The year's summary singles it out alongside a disappointing league campaign. On Whit Monday Slavia Prague visited Üllői út and won 3–1; the FTC's only goal came from István "Potya" Tóth, home from the front on leave. Meanwhile the second team won in Szeged but suffered a heavy defeat in Temesvár.`,
      },
      sources: [A('PestiHirlap_1917_05', 'Pesti Hírlap, May 1917', 279), A('PestiHirlap_1917_05', 'Pesti Hírlap, May 1917', 373), A('AzUjsag_1917_05', 'Az Újság, May 1917', 378), NAPLO],
    },
    card: { hu: `Háborús serleg`, en: `The War Cup` },
  },

  // 4 ── Weisz in the national team
  {
    id: 'y1917-national', art: 'firstxi',
    photo: { src: 'photos/1917/national-team.jpg',
      caption: { hu: `„A büszke magyar tizenegy (álló sorban) 6:2-re kiütötte az osztrákokat” – 1917. június 3. A csapatban három FTC-játékos szerepelt: Feldmann, Blum és Weisz.`, en: `"The proud Hungarian eleven (standing) knocked out the Austrians 6–2" – 3 June 1917. Three FTC players were in the team: Feldmann, Blum and Weisz.` },
      alt: { hu: `Csoportkép: két csapat labdarúgói és kísérők egy pálya szélén, sűrű tömeg előtt`, en: `Group photo: footballers from two teams and officials at the side of a pitch, in front of a dense crowd` } },
    alt: { hu: `Rajz: címeres mezben felsorakozott válogatott`, en: `Drawing: a national team lined up in crested shirts` },
    date: { hu: `1917. június 3., vasárnap`, en: `Sunday, 3 June 1917` },
    title: { hu: `Tizennégy év után`, en: `Fourteen years on` },
    body: {
      hu: [`Május 6-án Bécsben döntetlen lett a magyar–osztrák. A visszavágón, Budapesten, Feldmann Gyula mellett Blum Zoltán és Weisz Ferenc is a válogatottban játszik.`, `Weisz szerepeltetése kisebb szenzáció. Mióta nem játszott a nemzeti csapatban?`],
      en: [`On 6 May Hungary v Austria in Vienna ended in a draw. For the return match in Budapest, Zoltán Blum and Ferenc Weisz join Gyula Feldmann in the national team.`, `Weisz's selection is a minor sensation. How long ago was his national-team debut?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Két éve`, en: `Two years` }, retry: true,
            reply: { hu: `Jóval régebben – Weisz már a magyar válogatott első éveiben is játszott. Próbáld újra!`, en: `Much longer ago – Weisz was already playing in the national team's early years. Try again!` } },
          { label: { hu: `Tizennégy éve`, en: `Fourteen years` }, eff: { goodwill: 2 },
            reply: { hu: `Úgy van – és a veterán góllal köszöni meg a lehetőséget.`, en: `Exactly – and the veteran says thank you with a goal.` } },
          { label: { hu: `Most debütál`, en: `He's making his debut now` }, retry: true,
            reply: { hu: `Nem, ő a mezőny egyik legtapasztaltabbja. Próbáld újra!`, en: `No, he's one of the most experienced men on the pitch. Try again!` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `Fényes magyar győzelem született: 6:2 (félidőben 5:1) a Hungária úton, 22 000 néző előtt. Weisz Ferenc 14 évvel válogatottbeli bemutatkozása után ismét címeres mezt húzott, és a 41. percben gólt is szerzett. Június 15-től azonban Feldmann Gyula már az MTK-ban szerepelhetett. A Napló szerint – talán Schlosser esetéből okulva – szívélyesen próbált elbúcsúzni volt klubjától. Júliusban Bécsben 4:1-re nyert a válogatott.`,
        en: `It was a resounding Hungarian win: 6–2 (5–1 at half-time) on Hungária út, in front of 22,000. Fourteen years after his international debut, Ferenc Weisz wore the national shirt again – and scored in the 41st minute. From 15 June, however, Gyula Feldmann was free to play for MTK. According to the Diary he tried to part from his old club on friendly terms – perhaps having learned from the Schlosser affair. In July the national team won 4–1 in Vienna.`,
      },
      sources: [SPK(24), SPK(25), A('PestiHirlap_1917_06', 'Pesti Hírlap, Jun 1917', 243), NAPLO],
    },
    card: { hu: `Weisz visszatér`, en: `Weisz returns` },
  },

  // 5 ── Off the podium
  {
    id: 'y1917-fourth', art: 'nomatch',
    clip: { src: 'photos/1917/league-table.jpg', alt: { hu: `Táblázat: az 1916/17-es hadibajnokság I. osztályának végeredménye – 1. MTK 42, 2. Törekvés 34, 3. UTE 27, 4. FTC 26 pont (22 meccs, 11 győzelem, 4 döntetlen, 7 vereség, 29:23)`, en: `Table: final standings of the 1916/17 war championship, Division I – 1 MTK 42, 2 Törekvés 34, 3 UTE 27, 4 FTC 26 points (22 played, 11 won, 4 drawn, 7 lost, 29–23)` } },
    alt: { hu: `Rajz: üres lelátó egy borús délutánon`, en: `Drawing: an empty stand on a grey afternoon` },
    date: { hu: `1917. június 24., vasárnap`, en: `Sunday, 24 June 1917` },
    title: { hu: `Le a dobogóról`, en: `Off the podium` },
    body: {
      hu: [`Az UTE 1905 óta vár erre a napra: most először győzi le az FTC-t, és először kerül elé a tabellán.`, `A bajnokságok kezdete óta először szorul le a csapat a dobogóról. Hogyan építenéd újra a csapatot?`],
      en: [`UTE have been waiting for this day since 1905: for the first time they beat the FTC, and for the first time they climb above them in the table.`, `For the first time since the championship began, the team drops off the podium. How would you rebuild?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Bízzunk a rutinos öregekben`, en: `Trust the experienced old hands` }, eff: { goodwill: 2 },
            reply: { hu: `Ősszel valóban Payer Imre és Weisz Ferenc góljai hoznak győzelmet – „jó az öreg a háznál”.`, en: `In the autumn it is indeed goals from Imre Payer and Ferenc Weisz that bring a win – there's no substitute for experience.` } },
          { label: { hu: `Adjunk esélyt a fiataloknak`, en: `Give the youngsters a chance` }, eff: { members: 4 },
            reply: { hu: `Az ifjúsági csapatok sorra nyernek – de a háború idején a sajtó ritkán ír róluk.`, en: `The youth teams keep winning – though in wartime the papers rarely report on them.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `Az 1916/17-es hadibajnokságban az FTC története addigi legrosszabb helyezését érte el: negyedik lett. Az utolsó fordulóban legalább győzelemmel búcsúzott a kieső Fővárosi TK ellen. Az új, 1917/18-as idény augusztus 26-án a BAK legyőzésével indult, és a csapat három bajnokin is veretlen maradt, míg szeptember 30-án a botrányos hangulatú meccsen a Vasas 2:0-ra nem nyert. Október 28-án a veterán Payer Imre és Weisz Ferenc góljai hoztak újabb győzelmet.`,
        en: `In the 1916/17 war championship the FTC recorded its worst finish to date: fourth. In the final round it at least signed off with a win over the relegated Fővárosi TK. The new 1917/18 season began on 26 August with a win over BAK, and the team stayed unbeaten for three league games until Vasas won 2–0 on 30 September, in a match marred by trouble. On 28 October goals from the veterans Imre Payer and Ferenc Weisz brought another win.`,
      },
      sources: [A('AzEst_1917_06', 'Az Est, Jun 1917', 157), A('BudapestiHirlap_1917_07', 'Budapesti Hírlap, Jul 1917', 35), A('AzEst_1917_10', 'Az Est, Oct 1917', 7), NAPLO],
    },
    card: { hu: `A negyedik hely`, en: `Fourth place` },
  },

  // 6 ── Athletics
  {
    id: 'y1917-athletics', art: 'sprint',
    photo: { src: 'photos/1917/erdelyi.jpg',
      caption: { hu: `Erdélyi (Ertl) Mihály FTC-mezben – 1917 őszén az ifjúsági mezei futóbajnokság egyéni győztese`, en: `Mihály Erdélyi (Ertl) in an FTC vest – individual winner of the youth cross-country championship in autumn 1917` },
      alt: { hu: `Fiatal futó fehér trikóban, mellén FTC-felirattal, fák előtt`, en: `A young runner in a white vest with "FTC" on the chest, standing in front of trees` } },
    alt: { hu: `Rajz: futók a célegyenesben`, en: `Drawing: runners in the home straight` },
    date: { hu: `1917. szeptember 9., vasárnap`, en: `Sunday, 9 September 1917` },
    title: { hu: `A bajnokságok napja`, en: `Championship day` },
    body: {
      hu: [`A háború a legtöbb szakosztályt megbénította, de az atléták szinte minden vasárnap versenyeznek – sokszor maga az FTC rendez futó- és gyaloglóversenyt a Népligetben.`, `Ma rendezik az atlétikai bajnokságokat. Kire figyelsz?`],
      en: [`The war has brought most sections to a standstill, but the athletes compete almost every Sunday – often at running and walking races the FTC itself organises in the Népliget.`, `Today are the athletics championships. Whom are you watching?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Brausz Mihályra az ugrószámokban`, en: `Mihály Brausz in the jumps` }, eff: { goodwill: 2 },
            reply: { hu: `Jó választás: magasugrásban és rúdugrásban is bajnok lesz.`, en: `Good choice: he becomes champion in both the high jump and the pole vault.` } },
          { label: { hu: `Némethy Jenőre a középtávon`, en: `Jenő Némethy over the middle distances` }, eff: { goodwill: 2 },
            reply: { hu: `Telitalálat: 800 és 1500 méteren is ő nyer.`, en: `Spot on: he wins both the 800 and the 1500 metres.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `A bajnokságok napján az FTC lett a legsikeresebb egyesület: négy arany, két ezüst és két bronz. Brausz Mihály magasugrásban és rúdugrásban, Némethy Jenő 800 és 1500 méteren nyert. Októberben a 10 km-es gyaloglóbajnokság dobogóján csak ferencvárosiak álltak, Róna Sándorral az élen. És egy különös hír: a BEAC diszkoszvetőjének, Ambrózy Károlynak a frontra is magával vitt FTC-tiszteletdíja, egy cigarettatárca, felfogta az ellenséges golyót.`,
        en: `On championship day the FTC was the most successful club: four golds, two silvers and two bronzes. Mihály Brausz won the high jump and pole vault, Jenő Némethy the 800 and 1500 metres. In October the podium of the 10 km walking championship was all Ferencváros, with Sándor Róna on top. And a remarkable piece of news: a cigarette case that BEAC discus thrower Károly Ambrózy had won as an FTC prize, and carried with him even at the front, stopped an enemy bullet.`,
      },
      sources: [A('BudapestiHirlap_1917_09', 'Budapesti Hírlap, Sep 1917', 146), A('PestiHirlap_1917_10', 'Pesti Hírlap, Oct 1917', 96), A('AzErdekesUjsag_1917-2', 'Az Érdekes Újság, 1917', 740), NAPLO],
    },
    card: { hu: `Négy bajnoki cím`, en: `Four titles` },
  },

  // 7 ── Mistakes in the papers (detective)
  {
    id: 'y1917-papers', art: 'documents',
    photo: { src: 'photos/1917/springer.jpg',
      caption: { hu: `Dr. Springer Ferenc, udvari tanácsos`, en: `Dr Ferenc Springer, court councillor` },
      alt: { hu: `Bajuszos, idős férfi díszmagyarban, tollas kalpaggal`, en: `An elderly moustached man in Hungarian gala dress with a plumed cap` } },
    alt: { hu: `Rajz: régi újságkivágások egy íróasztalon, nagyítóval`, en: `Drawing: old newspaper cuttings on a desk, with a magnifying glass` },
    date: { hu: `1917. október 15., hétfő`, en: `Monday, 15 October 1917` },
    title: { hu: `Tetten ért pontatlanságok`, en: `Caught out in print` },
    body: {
      hu: [`A Sporthírlap – amely ekkoriban egyáltalán nem rokonszenvez vele – hírül adja: dr. Springer Ferencet a király udvari tanácsosi címmel tüntette ki.`, `Az FTC vezetői minden lapot elolvasnak. Járj utána te is, mi az igazság az év néhány hírében!`],
      en: [`The Sporthírlap – no friend of his at this time – reports that the King has made Dr Ferenc Springer a court councillor.`, `The FTC's leaders read every paper. Find out for yourself what the truth is behind some of the year's reports!`],
    },
    play: {
      type: 'detective',
      items: [
        {
          printed: `A király kitüntette`, fixed: `A kormány terjesztette fel`,
          clue: { hu: `Egy másik lap szerint a minisztertanács még csak tárgyalta a kitüntetendők listáját.`, en: `According to another paper, the cabinet was still only discussing the list of those to be honoured.` },
          options: [
            { label: { hu: `Igaz, a király már kinevezte`, en: `True, the King had already appointed him` } },
            { label: { hu: `Még csak a kormány terjesztette fel; a kinevezés 1918 tavaszán jött`, en: `The government had only nominated him; the appointment came in spring 1918` }, ok: true },
            { label: { hu: `Az egész kitalált hír`, en: `The whole story was invented` } },
          ],
        },
        {
          printed: `Feldmann (FTC)`, fixed: `Feldmann (MTK)`,
          clue: { hu: `A júliusi bécsi válogatott összeállításában. Június közepén Feldmann elköszönt a klubtól.`, en: `In the line-up for the July international in Vienna. In mid-June Feldmann said goodbye to the club.` },
          options: [
            { label: { hu: `Helyes, még az FTC játékosa`, en: `Correct, he was still an FTC player` } },
            { label: { hu: `Hibás – ekkor már az MTK-ban játszott`, en: `Wrong – by then he was playing for MTK` }, ok: true },
          ],
        },
        {
          printed: `Diósgyőri Vasutasok TK`, fixed: `Diósgyőri Vasgyári TK`,
          clue: { hu: `Az FTC augusztus 12-i miskolci ellenfele. A rövid tudósítás a játékosok nevét nem, csak a csapatét közölte – azt is rosszul.`, en: `The FTC's opponents in Miskolc on 12 August. The brief report gave no player names, only the club's – and got that wrong.` },
          options: [
            { label: { hu: `Diósgyőri Vasgyári TK (DVTK)`, en: `Diósgyőri Vasgyári TK (DVTK)` }, ok: true },
            { label: { hu: `Valóban egy vasutascsapat`, en: `Really a railwaymen's club` } },
            { label: { hu: `A miskolci honvédek`, en: `The Miskolc army team` } },
          ],
        },
        {
          printed: `1:0 – két góllal`, fixed: `1:0 vagy 2:0`,
          clue: { hu: `Szeptember 16., MAC ellen. Az egyik gólt biztosan Okos Béla lőtte; a lapok egy része 1:0-t, más része 2:0-t írt.`, en: `16 September, against MAC. One goal was certainly scored by Béla Okos; some papers said 1–0, others 2–0.` },
          options: [
            { label: { hu: `Valóban 1:0, egyetlen góllal`, en: `Really 1–0, with a single goal` } },
            { label: { hu: `Bizonytalan: 1:0 vagy 2:0 – a két gól és az 1:0 nem fér össze`, en: `Uncertain: 1–0 or 2–0 – two goals and 1–0 don't add up` }, ok: true },
            { label: { hu: `Döntetlen lett`, en: `It was a draw` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Springer Ferencet 1917 októberében „csupán” a magyar kormány terjesztette fel; a király általi kinevezés 1918 tavaszán történt meg. A júliusi bécsi válogatott összeállításában Feldmann tévesen szerepelt FTC-játékosként, a miskolci ellenfél pedig helyesen a Diósgyőri Vasgyári TK volt. A MAC elleni győzelem arányáról a lapok nem egyeztek: Okos Béla „okos gólja” biztos, a másodikat Gábor Bélának tulajdonították. A Napló szerint a legötletesebb tudósítás 1:0-s győzelmet írt két második félidei góllal.`,
        en: `In October 1917 Ferenc Springer had "only" been nominated by the Hungarian government; the King's appointment came in spring 1918. In the line-up for the July international in Vienna, Feldmann was wrongly listed as an FTC player, and the opponents in Miskolc were properly the Diósgyőri Vasgyári TK. The papers disagreed on the margin of the win over MAC: Béla Okos's goal is certain, while the second was credited to Béla Gábor. The Diary's favourite was the report of a 1–0 win with two second-half goals.`,
      },
      sources: [A('Vilag_1917_10', 'Világ, Oct 1917', 58), A('PestiHirlap_1918_04', 'Pesti Hírlap, Apr 1918', 6), SPK(25), A('AzUjsag_1917_08', 'Az Újság, Aug 1917', 205), A('PestiNaplo_1917_09', 'Pesti Napló, Sep 1917', 244), NAPLO],
    },
    card: { hu: `Sajtóhibák`, en: `Misprints` },
  },
];

ACTS.push({
  id: '1917', year: 1917, cover: 'federation', scenes: SCENES_1917,
  num: { hu: `XIX. felvonás`, en: `Act XIX` },
  title: { hu: `A nagy pör éve`, en: `The Year of the Great Dispute` },
  blurb: { hu: `A Schlosser-ügy és az MTK-bojkott, a Háborús serleg, Weisz visszatérése – és rekordév az atlétikában.`, en: `The Schlosser affair and the MTK boycott, the War Cup, Weisz's return – and a record year in athletics.` },
  start: { members: 200, funds: 60, goodwill: 18 },
  end: {
    title: { hu: `Összesítés – 1917`, en: `The year in review – 1917` },
    lead: { hu: `A háború harmadik teljes évében a futballcsapat leszorult a dobogóról, de megnyerte a Háborús serleget, az atléták pedig az ország legerősebb szakosztályává tették az FTC-t.`, en: `In the third full year of the war the football team fell off the podium but won the War Cup, while the athletes made the FTC the strongest section in the country.` },
    facts: {
      hu: [
        `Az 1916/17. évi hadibajnokságban az FTC a negyedik helyen végzett – története addigi legrosszabb helyezése.`,
        `Sikerült viszont megnyerni a Háborús serleget (Hadiserleget).`,
        `Az atléták 100 első, 65 második és 65 harmadik helyezést értek el, és rekordot jelentő kilenc országos bajnoki címet nyertek, köztük hetet a felnőttek között.`,
        `A háború a többi sportágat gyakorlatilag ellehetetlenítette: a kerékpározók 6 dobogós helyet értek el kisebb versenyeken, az úszók közül Szőke Béla egy első és három második helyet, köztük egy bajnoki ezüstöt; a vízilabdacsapat nem működött.`,
        `Az év eredménylistáján összesen 105 első, 71 második és 67 harmadik hely szerepelt.`,
      ],
      en: [
        `In the 1916/17 war championship the FTC finished fourth – its worst finish to date.`,
        `It did, however, win the War Cup.`,
        `The athletes recorded 100 first, 65 second and 65 third places, and won a record nine national titles, seven of them at senior level.`,
        `The war brought the other sports to a virtual standstill: the cyclists managed 6 podium places at minor races, and among the swimmers Béla Szőke took one first and three seconds, including a championship silver; the water polo team did not operate.`,
        `The year's results list totalled 105 first, 71 second and 67 third places.`,
      ],
    },
  },
});
})();
