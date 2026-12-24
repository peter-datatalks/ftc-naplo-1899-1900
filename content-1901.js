// Napló 1901 – Act III, based on "Új FTC Napló – Az 1901. év történései"
// (compiled by the Fradi Múzeum) and the sources it cites.
// Dialogue and choices are game fiction; reveals follow the diary.
(() => {
const NAPLO = { label: { hu: `Új FTC Napló – 1901 (Fradi Múzeum)`, en: `New FTC Diary – 1901 (Fradi Museum)` } };
const SV = pg => ({ label: `Sport-Világ, 1901, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1901/?pg=${pg}&layout=s` });
const PH474 = { label: `Pesti Hírlap, Apr 1901, p. 474`, url: `https://adt.arcanum.com/hu/view/PestiHirlap_1901_04/?pg=474&layout=s` };
const BH516 = { label: `Budapesti Hírlap, Apr 1901, p. 516`, url: `https://adt.arcanum.com/hu/view/BudapestiHirlap_1901_04/?pg=516&layout=s` };
const BH321 = { label: `Budapesti Hírlap, Jun 1901, p. 321`, url: `https://adt.arcanum.com/hu/view/BudapestiHirlap_1901_06/?pg=321&layout=s` };
const BH346 = { label: `Budapesti Hírlap, Jun 1901, p. 346`, url: `https://adt.arcanum.com/hu/view/BudapestiHirlap_1901_06/?pg=346&layout=s` };
const KS744 = { label: `Képes Sport, 1985, p. 744`, url: `https://adt.arcanum.com/hu/view/KepesSport_1985_2/?pg=744&layout=s` };

const SCENES_1901 = [
  // 1 ── The federation
  {
    id: 'y1901-mlsz', art: 'federation',
    alt: { hu: `Rajz: urak egy hosszú asztal körül, előttük alapszabály-tervezet`, en: `Drawing: gentlemen round a long table with draft statutes in front of them` },
    date: { hu: `1901. január 19., szombat`, en: `Saturday, 19 January 1901` },
    title: { hu: `Megalakul a szövetség`, en: `The federation is born` },
    body: {
      hu: [`Az FTC vezetői régóta szorgalmazzák, hogy a labdarúgóknak saját szövetségük és bajnokságuk legyen. Az alapszabály-tervezetet az FTC első kapitánya, Horváth Ferenc állította össze.`, `Ma tartják az alakuló közgyűlést. Két kérdésben kell döntened.`],
      en: [`The FTC's leaders have long pushed for footballers to have their own federation and championship. The draft statutes were drawn up by the FTC's first captain, Ferenc Horváth.`, `Today is the founding meeting. You have two questions to decide.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Kit támogatsz főtitkárnak?`, en: `Who do you back as general secretary?` },
          options: [
            { label: { hu: `Horváth Ferencet – ő írta az alapszabályt`, en: `Ferenc Horváth – he wrote the statutes` }, eff: { goodwill: 2 },
              reply: { hu: `Nem vagy egyedül: a szavazatszámlálásnál kiderül, hogy a tisztikarból ő kapta a legtöbb szavazatot.`, en: `You're not alone: the count shows he received the most votes of all the officers.` } },
            { label: { hu: `Egy semleges jelöltet, hogy ne legyen sértődés`, en: `A neutral candidate, so nobody takes offence` }, eff: {},
              reply: { hu: `Diplomatikus – de a többség másképp gondolja. Horváth Ferenc így is elsöprő támogatást kap.`, en: `Diplomatic – but the majority think otherwise. Ferenc Horváth wins overwhelming support anyway.` } },
          ],
        },
        {
          prompt: { hu: `Február 4.: kiírják az első bajnokságot, két osztállyal. Melyikbe sorolják az FTC-t?`, en: `4 February: the first championship is announced, in two divisions. Where is the FTC placed?` },
          options: [
            { label: { hu: `A II. osztályba – hiszen csak egy éve játszunk`, en: `Division II – after all, we've only been playing for a year` }, retry: true,
              reply: { hu: `Az előző év hazai és nemzetközi eredményei ennél többet érnek. Próbáld újra!`, en: `Last year's home and international results count for more than that. Try again!` } },
            { label: { hu: `Az I. osztályba, a legjobbak közé`, en: `Division I, among the best` }, eff: { goodwill: 2, members: 5 },
              reply: { hu: `Az FTC a BTC, a Műegyetem, a MUE és a BSC mellett az I. osztályban kezd.`, en: `The FTC starts in Division I alongside BTC, the Technical University club, MUE and BSC.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `1901. január 19-én hivatalosan is megalakult a Magyar Labdarúgók Szövetsége – az MLSZ, amelyet az FTC vezetői kezdeményeztek. Az első tisztikarba Horváth Ferenc főtitkárként került be, és ő kapta a legtöbb szavazatot. Február 4-én kiírták az első magyar labdarúgó-bajnokságot: az FTC az I. osztályba került a Budapesti Torna Club (BTC), a Műegyetemi FC, a Magyar Úszó Egyesület (MUE) és a Budapesti Sport Club (BSC) társaságában. Január 15-től a Sport-Világ az FTC hivatalos lapja lett – így maradt fenn sok korabeli jegyzőkönyv is.`,
        en: `On 19 January 1901 the Hungarian Football Federation – the MLSZ, initiated by the FTC's leaders – was officially founded. Ferenc Horváth joined its first board as general secretary, receiving the most votes of anyone. On 4 February the first Hungarian football championship was announced: the FTC was placed in Division I with the Budapest Gymnastics Club (BTC), the Technical University FC, the Hungarian Swimming Association (MUE) and the Budapest Sport Club (BSC). From 15 January the sports paper Sport-Világ became the FTC's official bulletin – which is why so many minutes from the time survive.`,
      },
      sources: [SV(10), SV(18), NAPLO],
    },
    card: { hu: `Az MLSZ születése`, en: `Birth of the federation` },
  },

  // 2 ── Abroad for the first time
  {
    id: 'y1901-cricketers', art: 'firstmatch',
    photo: { src: 'photos/1901/team-soroksari.jpg',
      caption: { hu: `Az FTC I. csapata a Soroksári úti pályán. A képen 1900 áll, de a Napló szerint ez az 1901-es csapat.`, en: `The FTC first team at the Soroksári út ground. The photo is labelled 1900, but according to the Diary this is the 1901 team.` },
      alt: { hu: `Csíkos mezes labdarúgók három sorban egy deszkafal előtt`, en: `Footballers in striped shirts in three rows in front of a wooden fence` } },
    alt: { hu: `Rajz: játékosok egy kerítéssel övezett pályán`, en: `Drawing: players on a fenced pitch` },
    date: { hu: `1901. március 24–25.`, en: `24–25 March 1901` },
    title: { hu: `Először külföldön`, en: `Abroad for the first time` },
    body: {
      hu: [`Hétvégén két „első” vár a csapatra: az első külföldi mérkőzés Bécsben, a Cricketerek ellen – nem titkoltan tanulni mennek –, másnap pedig az első vidéki meccs.`, `A vidéki meccsen az ellenfél egyik játékosa megsérül, és nem tud tovább játszani. Mit teszel?`],
      en: [`Two "firsts" await the team this weekend: the first match abroad, against the Cricketers in Vienna – the trip is openly about learning – and the next day the first match outside the capital.`, `In that match one of the opponents is injured and can't carry on. What do you do?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Lehívunk egy saját játékost, hogy egyenlő legyen a létszám`, en: `We call one of our own players off, to keep the numbers even` }, eff: { goodwill: 3 },
            reply: { hu: `A közönség megtapsolja a gesztust – és a lapok is megírják.`, en: `The crowd applauds the gesture – and the papers report it.` } },
          { label: { hu: `Tovább játszunk, ez a futball`, en: `Play on – that's football` }, eff: { goodwill: -1 },
            reply: { hu: `Tizenegyen tíz ellen – a győzelem így nem ér sokat.`, en: `Eleven against ten – a win like that isn't worth much.` } },
          { label: { hu: `A bíróra bízzuk`, en: `We leave it to the referee` }, eff: {},
            reply: { hu: `A bíró már eddig is sok vitát okozott ezen a napon…`, en: `The referee has already caused plenty of arguments today…` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `1901. március 24-én az FTC először játszott nagypályán nemzetközi mérkőzést, először Budapesten kívül és először külföldön: Bécsben, a Cricketerek ellen. A cél a tanulás volt, hogy a játékosok testközelből érezzék egy nagyobb futballhagyományú ország erős csapatának játékát – az eredményt a hozzáértők is sajnálták. Másnap jött az első vidéki mérkőzés, ahol a bíró ismét a játék része volt. Az FTC vezetői sportszerűen az ellenfél játékosának sérülése után egy saját embert lehívtak a pályáról, hogy egyenlő létszámban küzdhessenek. Május 5-én a bécsiek „Old Cricketer” néven visszavágóra jöttek Budapestre.`,
        en: `On 24 March 1901 the FTC played its first international match on a full-size pitch – its first outside Budapest and its first abroad: in Vienna, against the Cricketers. The aim was to learn, to feel at close quarters how a strong team from a country with a longer football tradition played – even the experts regretted the result. The next day came the first match outside the capital, where the referee again became part of the game. In a sporting gesture, after an opponent was injured the FTC's leaders called one of their own players off so the sides could play with equal numbers. On 5 May the Viennese came to Budapest for a return match, as "Old Cricketer".`,
      },
      sources: [SV(79), { label: `Sportkönyvek 252, p. 38`, url: `https://adt.arcanum.com/hu/view/Sportkonyvek_252/?pg=38&layout=s` }, NAPLO],
    },
    card: { hu: `Bécsi tanulópénz`, en: `A lesson in Vienna` },
  },

  // 3 ── The first championship match (newspaper detective)
  {
    id: 'y1901-names', art: 'firstxi',
    clip: { src: 'photos/1901/mue-report.jpg', alt: { hu: `Újságkivágás: az MUE–FTC bajnoki mérkőzés tudósítása az összeállításokkal, végeredmény 5:3 az MUE javára`, en: `Newspaper cutting: report of the MUE v FTC league match with the line-ups; final score 5–3 to MUE` } },
    alt: { hu: `Rajz: régi újságkivágások egy íróasztalon, nagyítóval`, en: `Drawing: old newspaper cuttings on a desk, with a magnifying glass` },
    date: { hu: `1901. április 21. – május 1.`, en: `21 April – 1 May 1901` },
    title: { hu: `Ki kicsoda az újságban?`, en: `Who's who in the paper?` },
    body: {
      hu: [`Április 21-én lejátszották az első magyar bajnoki mérkőzést: FTC–MUE. Félidőben 2:0-ra vezetett a csapat…`, `A tudósítások olvasása rejtvényfejtés: az egyik lap előszeretettel magyarította a neveket, akkor is, ha a játékos nem kérte, egy másik pedig egyenesen kitalált neveket közölt. Derítsd ki, kiket takarnak a nyomtatott nevek!`],
      en: [`On 21 April the first Hungarian league match was played: FTC v MUE. At half-time the team led 2–0…`, `Reading the reports is a puzzle: one paper liked to Magyarise names, whether or not the player wanted it, and another printed names that were simply made up. Work out who is behind the printed names!`],
    },
    play: {
      type: 'detective',
      items: [
        {
          printed: `Fekete`, fixed: `Schwarcz (Fekete) Leó`,
          clue: { hu: `Fedezet. A „fekete” németül „schwarz”…`, en: `A half-back. "Fekete" is Hungarian for black – "schwarz" in German…` },
          options: [
            { label: { hu: `Schwarcz Leó, magyarított névvel`, en: `Leó Schwarcz, with his name Magyarised` }, ok: true },
            { label: { hu: `Egy új, ismeretlen játékos`, en: `A new, unknown player` } },
            { label: { hu: `Feketeházy, a II. csapatból`, en: `Feketeházy, from the second team` } },
          ],
        },
        {
          printed: `Biró`, fixed: `Braun József`,
          clue: { hu: `Jobbszélső. Egy másik lap ugyanezt a játékost „Bauernek”, egy harmadik „Pogánynak” nevezte.`, en: `Right winger. Another paper called the same player "Bauer", and a third "Pogány".` },
          options: [
            { label: { hu: `Valóban egy Biró nevű játékos`, en: `Really a player called Biró` } },
            { label: { hu: `Braun József, a kerékpárversenyt is nyerő futballista`, en: `József Braun, the footballer who also won a cycle race` }, ok: true },
            { label: { hu: `A mérkőzés bírója`, en: `The match referee` } },
          ],
        },
        {
          printed: `Protschkó`, fixed: `Procskó (Pápay) Mihály`,
          clue: { hu: `Kapus. Egy évvel korábban még csatárként szerepelt az első mérkőzésen.`, en: `Goalkeeper. A year earlier he played as a forward in the very first match.` },
          options: [
            { label: { hu: `Procskó Mihály, akit Pápay néven is ismerünk`, en: `Mihály Procskó, also known as Pápay` }, ok: true },
            { label: { hu: `Egy cseh vendégkapus`, en: `A Czech guest goalkeeper` } },
            { label: { hu: `Pokorny József elírt neve`, en: `A misprint of József Pokorny` } },
          ],
        },
        {
          printed: `Kőhalmi`, fixed: `Pokorny József`,
          clue: { hu: `A május 1-i BTC-meccs egyik tudósításában bukkan fel – azon a poszton, ahol mindig ugyanaz a csatár játszott.`, en: `Turns up in one report of the 1 May match against BTC – in the position always filled by the same forward.` },
          options: [
            { label: { hu: `Kovács Géza`, en: `Géza Kovács` } },
            { label: { hu: `Borbás Gáspár`, en: `Gáspár Borbás` } },
            { label: { hu: `Pokorny József – a lap fantáziája`, en: `József Pokorny – the paper's imagination at work` }, ok: true },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Az első bajnoki mérkőzésen az FTC hat perc alatt két gólt lőtt, és félidőben 2:0-ra vezetett, ám a MUE fordított: 5:3 lett a vége. Kikapott a II. csapat is. A legrészletesebb tudósítást ezúttal a Pesti Hírlap adta, csakhogy előszeretettel magyarított: Fekete = Schwarcz Leó, Biró = Braun József. A május 1-i, BTC elleni vereségről egy másik lap még merészebb volt: Braunból Pogány, Pokornyból Kőhalmi, Kovácsból Ligeti, Borbásból Boda lett. A Napló szerint „nyilván nem volt egy szerkesztő, aki kemény szóval hatott volna oda”.`,
        en: `In the first league match the FTC scored twice in six minutes and led 2–0 at half-time, but MUE came back to win 5–3. The second team lost too. This time the most detailed report came from the Pesti Hírlap – but it liked to Magyarise names: Fekete = Leó Schwarcz, Biró = József Braun. Another paper's report of the 1 May defeat by BTC went further still: Braun became Pogány, Pokorny became Kőhalmi, Kovács became Ligeti and Borbás became Boda. As the Diary puts it, there was clearly no editor around to put a stop to it.`,
      },
      sources: [PH474, BH516, NAPLO],
    },
    card: { hu: `Álnevek a lapban`, en: `Aliases in print` },
  },

  // 4 ── First league win
  {
    id: 'y1901-bsc', art: 'tournament',
    clip: { src: 'photos/1901/bsc-report.jpg', alt: { hu: `Újságkivágás: „Bajnoki labdarúgó-mérkőzés” – az FTC 5:1-re győz a BSC ellen`, en: `Newspaper cutting: "League football match" – FTC beat BSC 5–1` } },
    alt: { hu: `Rajz: játékosok egy szeles pályán`, en: `Drawing: players on a windswept pitch` },
    date: { hu: `1901. június 16., vasárnap`, en: `Sunday, 16 June 1901` },
    title: { hu: `Az első bajnoki győzelem`, en: `The first league win` },
    body: {
      hu: [`A tavaszi idény utolsó mérkőzése a Csömöri úti versenypályán, a Budapesti Sport Club ellen. Eddig egy döntetlen (2:2 a Műegyetem ellen) az egyetlen bajnoki pont.`, `Erős szél fúj. Te irányítod a fehér-zöld játékost: rúgj gólt a jobb oldali kapuba!`],
      en: [`The last match of the spring season, at the Csömöri út track, against the Budapest Sport Club. So far a draw (2–2 against the Technical University) is the only league point.`, `A strong wind is blowing. You control the white-green player: score in the goal on the right!`],
    },
    play: { type: 'match', opp: `Budapesti SC`, short: `BSC`, oppColor: '#5b4a6b', oppSpeed: 1.6, dur: 45 },
    reveal: {
      text: {
        hu: `Előbb a II. csapatok játszottak, a BSC 2:1-re nyert. Utána jött az első csapatok mérkőzése, ahol mindkét csapatnak nagy széllel kellett megküzdenie. Az első félidőben a szél az FTC-nek kedvezett, és három gólt lőtt; fordulás után a BSC csak egyszer talált be, az FTC viszont még kettőt: 5:1. Megszületett az első bajnoki győzelem – ráadásul fölényesen. A II. csapatban már feltűntek a későbbi nagy csapat ismerős nevei: Manglitz, Lissauer, Feketeházy.`,
        en: `First the second teams played, and BSC won 2–1. Then came the first teams, both battling a strong wind. In the first half the wind favoured the FTC, who scored three; after the break BSC managed only one, while the FTC added two more: 5–1. The first league win – and an emphatic one. Familiar names of the great team to come were already appearing in the second XI: Manglitz, Lissauer, Feketeházy.`,
      },
      sources: [BH321, BH346, NAPLO],
    },
    card: { hu: `Első bajnoki siker`, en: `First league win` },
  },

  // 5 ── The small-pitch tournament
  {
    id: 'y1901-tournament', art: 'tournament',
    photo: { src: 'photos/1901/tournament.jpg',
      caption: { hu: `A Sport-Világ kispályás tornájának résztvevői, 1901 szeptembere`, en: `Players at the Sport-Világ small-pitch tournament, September 1901` },
      alt: { hu: `Nagy csoportkép: több tucat játékos egy pálya szélén, háttérben épület`, en: `Large group photo: dozens of players at the side of a pitch, a building behind them` } },
    alt: { hu: `Rajz: kispályás mérkőzés zászlókkal`, en: `Drawing: a small-pitch match with flags` },
    date: { hu: `1901. szeptember 22., vasárnap`, en: `Sunday, 22 September 1901` },
    title: { hu: `Kispályán a nagyok ellen`, en: `Small pitch, big rivals` },
    body: {
      hu: [`A Sport-Világ immár második alkalommal rendezi meg kispályás labdarúgótornáját: 8 egylet 13 csapata indul. Az FTC két csapattal nevez.`, `Hogyan osztod el a játékosokat?`],
      en: [`For the second time, Sport-Világ is holding its small-pitch football tournament: 13 teams from 8 clubs. The FTC enters two teams.`, `How do you divide the players?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `A legjobbak az „A” csapatba – menjünk a győzelemért!`, en: `The best in the "A" team – let's go for the win!` }, eff: { goodwill: 2 },
            reply: { hu: `Az A csapat menetel – és végre a BTC is legyőzhetőnek bizonyul.`, en: `The A team marches on – and BTC finally turn out to be beatable.` } },
          { label: { hu: `Egyenlő erejű csapatok – mindenki kapjon esélyt`, en: `Two equal teams – everyone gets a chance` }, eff: { members: 5 },
            reply: { hu: `Mindenki játszik, sokan kedvet kapnak – de a dobogó messzebb kerül.`, en: `Everyone plays and many catch the bug – but the podium drifts out of reach.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `A tornán az FTC „A” csapata a második helyen végzett. Figyelemre méltó: ha csak kispályán is, de először sikerült legyőzni a BTC együttesét. Az FTC csapata: áll Gabrovitz, Procskó, Berán, ül Kovács, Pokorny, Borbás.`,
        en: `The FTC's "A" team finished second. Remarkably – even if only on a small pitch – it was the first time they beat the BTC side. The FTC team: standing Gabrovitz, Procskó, Berán; seated Kovács, Pokorny, Borbás.`,
      },
      sources: [SV(326), KS744, NAPLO],
    },
    card: { hu: `Ezüst kispályán`, en: `Silver on a small pitch` },
  },

  // 6 ── The badge
  {
    id: 'y1901-crest', art: 'signatures',
    clip: { src: 'photos/1901/crest-sportvilag.jpg', alt: { hu: `Újságkivágás 1901-ből: a Ferenczvárosi Torna-Club rovatfeje kerek jelvénnyel („Bpest IX. ker.”, 1899) és a tisztikar névsora`, en: `Newspaper cutting from 1901: the Ferenczvárosi Torna-Club notice heading with a round badge ("Bpest IX. ker.", 1899) and the list of officers` } },
    alt: { hu: `Rajz: tollal aláírt jegyzőkönyv az asztalon`, en: `Drawing: minutes signed in ink on a desk` },
    date: { hu: `1901. november 8., péntek`, en: `Friday, 8 November 1901` },
    title: { hu: `Emlék és jelvény`, en: `A memorial and a badge` },
    body: {
      hu: [`Augusztusban elhunyt Antony Tamás ácsmester, alapító tag, a Soroksári úti pálya egyik építője – a klub első halottja.`, `Ma ülésezik a választmány. Két napirendi pont vár rád.`],
      en: [`In August the master carpenter Tamás Antony died – a founding member and one of the builders of the Soroksári út ground, the first member the club had lost.`, `Today the committee meets. Two items are on the agenda.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `1. pont: hogyan emlékezzen a klub Antony Tamásra?`, en: `Item 1: how should the club remember Tamás Antony?` },
          options: [
            { label: { hu: `Jegyzőkönyvben örökítjük meg az érdemeit`, en: `Record his services in the minutes` }, eff: { goodwill: 2 },
              reply: { hu: `A választmány első napirendi pontként állít neki emléket.`, en: `The committee honours him as its very first item.` } },
            { label: { hu: `Elég egy rövid megemlékezés`, en: `A short tribute will do` }, eff: { goodwill: 1 },
              reply: { hu: `Méltó – de a pálya, amit épített, többet érdemel.`, en: `Fitting – but the ground he built deserves more.` } },
          ],
        },
        {
          prompt: { hu: `5. pont: elkészülnek a klub jelvényei. Ki állja a költségét?`, en: `Item 5: the club's badges are ready. Who pays for them?` },
          options: [
            { label: { hu: `Elfogadjuk Vajda Károly alelnök felajánlását`, en: `Accept vice-president Károly Vajda's offer` }, eff: { goodwill: 2 },
              reply: { hu: `Vajda Károly anyagi áldozatvállalásával készül el a jelvény.`, en: `The badge is made at Károly Vajda's own expense.` } },
            { label: { hu: `A klubpénztárból fizetjük`, en: `Pay from club funds` }, eff: { funds: -10 },
              reply: { hu: `Kifizetitek – de így kevesebb jut a pályára.`, en: `You pay – but that leaves less for the ground.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `A november 8-i választmányi ülés első pontja emléket állított az elhunyt Antony Tamásnak. Az 5. pontban történt első alkalommal említés a klub jelvényeiről (címeréről), amely Vajda Károly alelnök anyagi áldozatvállalásával készült. December 8-án – sporttörténeti pillanat – a Sport-Világban először jelent meg nyomtatásban az FTC jelvénye: kerek, csíkos pajzs, körben a klub neve, alul „Bpest IX. ker.” és 1899.`,
        en: `The first item of the committee meeting on 8 November honoured the late Tamás Antony. Item 5 was the first mention of the club's badges (its crest), made at the personal expense of vice-president Károly Vajda. On 8 December – a moment in sporting history – the FTC's badge appeared in print for the first time, in Sport-Világ: a round striped shield with the club's name around it, "Bpest IX. ker." and 1899 below.`,
      },
      sources: [SV(376), SV(404), SV(408), NAPLO],
    },
    card: { hu: `Az első jelvény`, en: `The first badge` },
  },

  // 7 ── The play-off
  {
    id: 'y1901-playoff', art: 'derby',
    clip: { src: 'photos/1901/playoff-report.jpg', alt: { hu: `Újságkivágás: „Ferenczvárosi Torna-Club 10:2 győz a Rákos-Szt.-Mihályi S. T. ellen” – osztályozó, 1901. dec. 22.`, en: `Newspaper cutting: "Ferenczvárosi Torna-Club win 10–2 against Rákos-Szt.-Mihályi S. T." – play-off, 22 Dec 1901` } },
    alt: { hu: `Rajz: havas pálya, játékosok sállal`, en: `Drawing: a snowy pitch, players wearing scarves` },
    date: { hu: `1901. december 22., vasárnap`, en: `Sunday, 22 December 1901` },
    title: { hu: `Osztályozó a hóban`, en: `A play-off in the snow` },
    body: {
      hu: [`Az FTC harmadik lett a bajnokságban – az MLSZ mégis osztályozóra kötelezi az I. osztályban maradásért, mert a visszalépett Műegyetem nem hajlandó kiállni.`, `Az FTC pályája addigra szó szerint korcsolyapálya, ezért az Erzsébet királyné úton játszanak, a II. osztály második helyezettje ellen. Válaszolj a pályán!`],
      en: [`The FTC finished third in the championship – yet the federation orders it into a play-off to stay in Division I, because the Technical University club, which withdrew, refuses to take part.`, `By now the FTC's own ground is literally an ice rink, so the match is played on Erzsébet királyné út, against the runners-up of Division II. Give your answer on the pitch!`],
    },
    play: { type: 'match', opp: `Rákosszentmihályi ST`, short: `RSZT`, oppColor: '#6b5a3e', oppSpeed: 1.5, dur: 45, snow: true },
    reveal: {
      text: {
        hu: `Az FTC a maga módján válaszolt az őket osztályozóra utasító MLSZ urainak: 10:2 (félidőben 4:1). A mérkőzést az FTC folytonos támadása jellemezte. Kuriózum is akadt, amit a tudósító kisebbfajta szenzációként tálalt: Berán József csapatkapitány fejjel lőtt gólt – az első fejesgólt a bajnokságban. Néhány héttel korábban, december 1-jén először találkozott az FTC és az MTK: 5:1 lett a vége – kevesen gondolták, hogy a következő évtizedek örökrangadója született meg.`,
        en: `The FTC gave the federation's officials its answer in its own way: 10–2 (4–1 at half-time). The match was one long FTC attack. There was a curiosity too, which the reporter presented as a minor sensation: captain József Berán scored with his head – the first headed goal in the championship. A few weeks earlier, on 1 December, the FTC had met MTK for the first time and won 5–1 – few could have guessed it was the start of a rivalry that would last for generations.`,
      },
      sources: [SV(415), SV(431), NAPLO],
    },
    card: { hu: `Tíz gól a hóban`, en: `Ten goals in the snow` },
  },
];

ACTS.push({
  id: '1901', year: 1901, cover: 'federation', scenes: SCENES_1901,
  coverPhoto: { src: 'photos/1901/team-1901.jpg',
    caption: { hu: `Ők játszottak 1901-ben. Állnak: Békés G., Malaky M., Horn K. L., Horváth F., Berán J., Mertl (Maros) F., Malaky J.; ülnek: Schwarcz L., Pokorny J., Kárpáti B., Procskó M., Borbás G., Kovács G.`, en: `They played in 1901. Standing: G. Békés, M. Malaky, L. K. Horn, F. Horváth, J. Berán, F. Mertl (Maros), J. Malaky; seated: L. Schwarcz, J. Pokorny, B. Kárpáti, M. Procskó, G. Borbás, G. Kovács.` },
    alt: { hu: `Csapatkép: csíkos mezes játékosok két sorban, középen öltönyös vezető, előttük labda, a képen aláírások`, en: `Team photo: players in striped shirts in two rows with a suited official in the middle and a ball in front; signatures on the picture` } },
  num: { hu: `III. felvonás`, en: `Act III` },
  title: { hu: `Az első bajnokság`, en: `The First Championship` },
  blurb: { hu: `Megalakul az MLSZ, az első bajnoki meccsek, az első jelvény – és egy osztályozó a hóban.`, en: `The federation is founded, the first league matches, the first badge – and a play-off in the snow.` },
  start: { members: 150, funds: 60, goodwill: 20 },
  end: {
    title: { hu: `Összesítés – 1901`, en: `The year in review – 1901` },
    lead: { hu: `Az első magyar bajnokság éve: az FTC kezdeményezte a szövetséget, harmadik lett, és egy 10:2-es osztályozóval őrizte meg I. osztályú helyét.`, en: `The year of the first Hungarian championship: the FTC initiated the federation, finished third, and kept its Division I place with a 10–2 play-off win.` },
    facts: {
      hu: [
        `A klub csapatai 38 mérkőzést játszottak: 21 győzelem, 3 döntetlen, 14 vereség, 129:111-es gólarány.`,
        `Az I. csapat 22 mérkőzéséből 11-et nyert, 3 döntetlen és 8 vereség mellett (77:66); a 8 bajnokin (az osztályozóval együtt) 3 győzelem, 1 döntetlen, 4 vereség, 30:30.`,
        `A Sport-Világ kispályás tornáján az FTC a II. helyen végzett; a II. csapat 13 meccséből 8-at megnyert.`,
        `Az atlétikai érmek elsősorban Gabrovitz Emil, Manglitz Ferenc és Berán József nevéhez fűződnek; Békés Géza „plunging”-ban szerezte a klub első úszóérmét.`,
        `A május 18-i közgyűlésen a klub tiszta vagyona 1256 korona 48 fillér volt; elnök dr. Springer Ferenc. Megalakult az ország első senior (öregfiúk) labdarúgócsapata is.`,
      ],
      en: [
        `The club's teams played 38 matches: 21 wins, 3 draws, 14 defeats, 129 goals for and 111 against.`,
        `The first team won 11 of 22 matches, with 3 draws and 8 defeats (77–66); in the 8 league matches (play-off included) it had 3 wins, 1 draw and 4 defeats, 30–30.`,
        `The FTC finished second in the Sport-Világ small-pitch tournament; the second team won 8 of its 13 matches.`,
        `The athletics medals came mainly from Emil Gabrovitz, Ferenc Manglitz and József Berán; Géza Békés won the club's first swimming medal, in "plunging".`,
        `At the general meeting on 18 May the club's net assets were 1,256 korona 48 fillér; the president was Dr Ferenc Springer. The FTC also founded the country's first senior (veterans') football team.`,
      ],
    },
    
    
  },
});
})();
