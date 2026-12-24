// Napló 1899 – Act 1 content.
// Dialogue and choices are game fiction. Every "reveal" is based on
// "Új FTC Napló – Az 1899. év történései" (compiled by the Fradi Múzeum),
// with the sources that diary cites.

const NAPLO = {
  label: { hu: `Új FTC Napló – 1899 (Fradi Múzeum)`, en: `New FTC Diary – 1899 (Fradi Museum)` },
};
const SRC = {
  sv129: { label: `Sport-Világ, 1899, p. 129`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1899/?pg=129&layout=s` },
  sv139: { label: `Sport-Világ, 1899, p. 139`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1899/?pg=139&layout=s` },
  sv153: { label: `Sport-Világ, 1899, p. 153`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1899/?pg=153&layout=s` },
  sv164: { label: `Sport-Világ, 1899, p. 164`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1899/?pg=164&layout=s` },
  md:    { label: `museum-digital: FTC`, url: `https://hu.museum-digital.org/singleimage.php?objektnum=39524&imagenr=55235` },
  nb6:   { label: `FTC Napló 1899 (Nagy Béla), p. 6`, url: `https://library.hungaricana.hu/hu/view/FTCnaplo_1899/?pg=6&layout=s` },
  nb7:   { label: `FTC Napló 1899 (Nagy Béla), p. 7`, url: `https://library.hungaricana.hu/hu/view/FTCnaplo_1899/?pg=7&layout=s` },
  nb9:   { label: `FTC Napló 1899 (Nagy Béla), p. 9`, url: `https://library.hungaricana.hu/hu/view/FTCnaplo_1899/?pg=9&layout=s` },
  nb11:  { label: `FTC Napló 1899 (Nagy Béla), p. 11`, url: `https://library.hungaricana.hu/hu/view/FTCnaplo_1899/?pg=11&layout=s` },
  ph70:  { label: `Pesti Hírlap, June 1899, p. 70`, url: `https://adt.arcanum.com/hu/view/PestiHirlap_1899_06/?pg=70&layout=s` },
  bh82:  { label: `Budapesti Hírlap, June 1899, p. 82`, url: `https://adt.arcanum.com/hu/view/BudapestiHirlap_1899_06/?pg=82&layout=s` },
  fk10:  { label: `Fővárosi Közlöny, 1899/2, p. 10`, url: `https://adt.arcanum.com/hu/view/FovarosiKozlony_1899_2/?pg=10&layout=s` },
  fk48:  { label: `Fővárosi Közlöny, 1899/2, p. 48`, url: `https://adt.arcanum.com/hu/view/FovarosiKozlony_1899_2/?pg=48&layout=s` },
  mu317: { label: `Magyar Újság, July 1899, p. 317`, url: `https://adt.arcanum.com/hu/view/MagyarUjsag1891_1899_07/?pg=317&layout=s` },
  bk397: { label: `Belügyi Közlöny, 1899, p. 397`, url: `https://adt.arcanum.com/hu/view/BelugyiKozlony_1899/?pg=397&layout=s` },
};

const UI = {
  hu: {
    gameTitle: `Napló {from}–{to}`,
    subtitle: `Az FTC első évtizedei`,
    act: `I. felvonás`,
    kicker: `Történelmi játék a Fradi Múzeum Új FTC Naplója alapján`,
    intro: `Ferencváros, a 19. század vége. Egy rongylabdától a bajnoki címekig – lapozd végig a klub első évtizedeit évről évre, hozz döntéseket, és nézd meg, mi történt valójában. Ahol a Napló közöl fotót, azt is láthatod.`,
    illustration: `Illusztráció`,
    sealAlt: `Rajzolt F. T. C. bélyegző (illusztráció, nem a klub címere)`,
    photoCredit: `Fotó: Új FTC Napló, Fradi Múzeum`,
    clipping: `Korabeli újságkivágás a Naplóból`,
    onTo: `Tovább:`,
    gapNote: `Az {years}. évi naplókötetek még nem kerültek be a játékba.`,
    moreSoonH: `Folytatás következik`,
    moreSoon: `A Napló további évei hamarosan kerülnek be a játékba.`,
    chooseAct: `Válassz felvonást`,
    play: `Kezdés`,
    restartAct: `Elölről`,
    seasonFacts: `Az év a számok tükrében`,
    backToCover: `Vissza a címlapra`,
    matchHint: `Mozgás: nyilak vagy WASD – érintőképernyőn tartsd az ujjad oda, ahová futnál. Rúgj gólt a jobb oldali kapuba! 45 másodperc.`,
    detectiveHint: `Kattints egy gyanús névre a kivágásban, és válaszd ki, kit takar.`,
    excerpt: `Részlet – a névsor többi része kihagyva`,
    lineup: `Szerkesztői üzenet: az FTC első csapata`,
    progress: `lap`,
    newGame: `Új napló`,
    continue: `Folytatás`,
    members: `Tagok`,
    funds: `Pénztár`,
    goodwill: `Jóindulat`,
    korona: `korona`,
    archive: `Archívum`,
    reveal: `Mi történt valójában?`,
    next: `Lapozz tovább →`,
    finishAct: `Az év összesítése →`,
    start: `Kezdés`,
    skip: `Kihagyom`,
    again: `Újra`,
    sources: `Források`,
    source: `Forrás`,
    cardAdded: `Új lap az archívumban`,
    locked: `Még nem fedezted fel`,
    close: `Bezárás`,
    disclaimer: `A párbeszédek és a döntések a játék kitalációi. A „Mi történt valójában?” lapok a Fradi Múzeum Új FTC Naplóján és az abban idézett forrásokon alapulnak.`,
    page: `lap`,
    stepsLeft: `Hátralévő lépések`,
    goal: `Cél`,
    week: `Hét`,
    endWeek: `Hét lezárása`,
    resting: `— pihen —`,
    locked_task: `még nem kezdhető`,
    done_task: `kész`,
    left: `BAL`,
    right: `JOBB`,
    go: `RAJT!`,
    you: `Te (FTC)`,
    rival: `Ellenfél`,
    pickDoc: `Válassz egy iratot, aztán a címzettet.`,
    endTitle: `Összesítés – 1899`,
    endLead: `Az 1899-es év sporteseményeket még nem, annál több szervező- és építőmunkát hozott: egyre több tagot és az első pályát, ahol megkezdődhettek a rendszeres edzések.`,
    cardsFound: `Felfedezett archívumlapok`,
    nextAct: `Folytatás következik: 1900 – Az első szezon`,
    nextActText: `Táncmulatság a klubkasszáért, az első mérkőzés az Óbudai TE ellen, a fehér-zöldből zöld-fehér lesz – és december 23-án az első derbi: FTC – Ujpesti FC 2:1.`,
    restart: `Új napló kezdése`,
    lang: `English`,
  },
  en: {
    gameTitle: `Diary {from}–{to}`,
    subtitle: `The FTC's first decades`,
    act: `Act I`,
    kicker: `A history game based on the Fradi Museum's New FTC Diary`,
    intro: `Ferencváros, Budapest, at the end of the 19th century. From a rag ball to league titles – page through the club's early decades one year at a time, make decisions, and see what really happened. Where the Diary prints a photo, you'll see it too.`,
    illustration: `Illustration`,
    sealAlt: `Drawn F. T. C. stamp (an illustration, not the club crest)`,
    photoCredit: `Photo: New FTC Diary, Fradi Museum`,
    clipping: `Period newspaper cutting from the Diary`,
    onTo: `On to`,
    gapNote: `The Diary volumes for {years} are not in the game yet.`,
    moreSoonH: `To be continued`,
    moreSoon: `More years from the Diary are coming soon.`,
    chooseAct: `Choose an act`,
    play: `Play`,
    restartAct: `Start over`,
    seasonFacts: `The season in numbers`,
    backToCover: `Back to the cover`,
    matchHint: `Move with the arrow keys or WASD – on a touch screen, hold your finger where you want to run. Score in the goal on the right! 45 seconds.`,
    detectiveHint: `Click a suspicious name in the cutting and choose who it really is.`,
    excerpt: `Excerpt – the rest of the list is left out`,
    lineup: `Editor's note: the FTC's first team`,
    progress: `page`,
    newGame: `New diary`,
    continue: `Continue`,
    members: `Members`,
    funds: `Funds`,
    goodwill: `Goodwill`,
    korona: `korona`,
    archive: `Archive`,
    reveal: `What really happened?`,
    next: `Turn the page →`,
    finishAct: `The year in review →`,
    start: `Start`,
    skip: `Skip`,
    again: `Again`,
    sources: `Sources`,
    source: `Source`,
    cardAdded: `New page in the archive`,
    locked: `Not discovered yet`,
    close: `Close`,
    disclaimer: `Dialogue and decisions are game fiction. The "What really happened?" pages are based on the Fradi Museum's New FTC Diary and the sources it cites.`,
    page: `page`,
    stepsLeft: `Steps left`,
    goal: `Goal`,
    week: `Week`,
    endWeek: `End the week`,
    resting: `— resting —`,
    locked_task: `can't start yet`,
    done_task: `done`,
    left: `LEFT`,
    right: `RIGHT`,
    go: `GO!`,
    you: `You (FTC)`,
    rival: `Rival`,
    pickDoc: `Pick a document, then where to send it.`,
    endTitle: `The year in review – 1899`,
    endLead: `1899 brought no sporting results yet, but plenty of organising and building: more and more members, and a first ground where regular training could begin.`,
    cardsFound: `Archive pages discovered`,
    nextAct: `Coming next: 1900 – The first season`,
    nextActText: `A dance to fill the club's coffers, the first match against Óbudai TE, white-green becoming green-white – and on 23 December the first derby: FTC – Ujpesti FC 2:1.`,
    restart: `Start a new diary`,
    lang: `Magyar`,
  },
};

const SCENES = [
  // 1 ── Prologue
  {
    id: 'grund',
    date: { hu: `Az 1890-es évek vége`, en: `The late 1890s` },
    title: { hu: `A Mester utcai grund`, en: `The lot on Mester utca` },
    body: {
      hu: [
        `Ferencváros, Budapest IX. kerülete. A Mester utcában, a Rezső téren és a házak közötti grundokon rongylabda pattog: dobják, hajítják, de leginkább rúgják.`,
        `A Mester utcai fiúkat a környéken csak „tizenegyek bandájaként” ismerik. A Tűzoltó utcai Sturza-gyár telkén futnak, ugranak, dobnak, és napestig rúgják a labdát.`,
        `Ez még nem egyesület – csak tizenegy gyerek, aki imádja a sportot.`,
      ],
      en: [
        `Ferencváros, Budapest's 9th district. On Mester utca, on Rezső tér and on every empty lot between the houses, a rag ball is bouncing: thrown, hurled, but above all kicked.`,
        `Locally, the boys of Mester utca are known as the "Band of Eleven". On the lot of the Sturza factory on Tűzoltó utca they run, jump, throw, and kick the ball from dawn to dusk.`,
        `This isn't a club yet – just eleven kids who love sport.`,
      ],
    },
    play: {
      type: 'kickabout',
      hint: {
        hu: `Mozgás: nyilak vagy WASD – érintőképernyőn tartsd az ujjad oda, ahová futnál. Rúgd a rongylabdát a két kabát közé! 40 másodperced van.`,
        en: `Move with the arrow keys or WASD – on a touch screen, hold your finger where you want to run. Kick the rag ball between the two coats! You have 40 seconds.`,
      },
    },
    reveal: {
      text: {
        hu: `A „bandát” három Sturza fiú, három Békés testvér, Kidling János, Coray Franci, Weisz Pista, Malaky Jani és Janisch Gyula alkotta. Tanulmányaik befejezése után a már meglévő egyesületekben sportoltak tovább, mert nem tudtak meglenni sport nélkül. Ők lettek a ferencvárosi sport magva.`,
        en: `The "band" was made up of three Sturza boys, three Békés brothers, János Kidling, Franci Coray, Pista Weisz, Jani Malaky and Gyula Janisch. After leaving school they kept playing at existing clubs, because they couldn't live without sport. They became the seed of sport in Ferencváros.`,
      },
      sources: [NAPLO],
    },
    card: { hu: `A tizenegyek bandája`, en: `The Band of Eleven` },
  },

  // 2 ── Gabrovitz returns
  {
    id: 'gabrovitz',
    date: { hu: `Az alapítás előtt`, en: `Before the founding` },
    title: { hu: `Hazatér Gabrovitz Kornél`, en: `Gabrovitz Kornél comes home` },
    body: {
      hu: [
        `Prágából hazaérkezik Gabrovitz Kornél, az egykori Mester utcai diák. A prágai Slaviánál már angol edző dolgozik, és ő közelről látta, hogyan működik egy angol típusú klub.`,
        `Felkeresi régi barátját, Weisz Pistát, akit közben a BTC-be sodort az élet. Mit mondasz neki?`,
      ],
      en: [
        `Gabrovitz Kornél, a former Mester utca schoolboy, comes home from Prague. At Slavia Prague there is already an English coach, and he has seen up close how an English-style club works.`,
        `He looks up his old friend Pista Weisz, who in the meantime has ended up at BTC. What do you say to him?`,
      ],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          {
            label: { hu: `„Alakítsunk mi is klubot itt a Ferencvárosban!”`, en: `"Let's start a club of our own, here in Ferencváros!"` },
            eff: { members: 4, goodwill: 2 },
            reply: { hu: `Pista szeme felcsillan. Kiderül, hogy kitűnő szervező: sorra rábeszéli a régi barátokat.`, en: `Pista's eyes light up. He turns out to be a superb organiser and talks the old friends round one by one.` },
          },
          {
            label: { hu: `„Gyere vissza, és focizzunk megint a grundon, mint régen!”`, en: `"Come back and play on the lot with us, like the old days!"` },
            eff: { members: 2, goodwill: 1 },
            reply: { hu: `Pista nevet – a grund már kevés nekik. Végül a klub ötlete győz, és összeszedi a régieket.`, en: `Pista laughs – the lot isn't enough for them any more. In the end the idea of a club wins, and he rounds up the old gang.` },
          },
          {
            label: { hu: `„Maradjunk a BTC-ben, ott már minden adott.”`, en: `"Let's just stay at BTC, they've got everything already."` },
            eff: { members: 1 },
            reply: { hu: `Pista elgondolkodik… aztán mégis a saját klub mellett dönt, és összeszedi a régi barátokat.`, en: `Pista thinks it over… then decides on a club of their own after all, and rounds up the old friends.` },
          },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `Gabrovitz kiadta a jelszót: alakítsunk mi is klubot itt a Ferencvárosban! Weisz Pistát kereste meg, hogy szervezzenek egy „Ferencvárosi BTC-t”. Pista vevő volt az ötletre, kitűnő szervezőnek bizonyult, és rövidesen az összes régi barátot rábeszélte.`,
        en: `Gabrovitz gave the call: let's start a club of our own here in Ferencváros! He approached Pista Weisz to organise a "Ferencváros BTC". Pista loved the idea, proved an excellent organiser, and soon persuaded all the old friends.`,
      },
      sources: [NAPLO],
    },
    card: { hu: `„Ferencvárosi BTC”?`, en: `"Ferencváros BTC"?` },
  },

  // 3 ── Patrons
  {
    id: 'patrons',
    date: { hu: `1899 tavasza`, en: `Spring 1899` },
    title: { hu: `Pénz nélkül csak ötlet marad`, en: `Without money it's just an idea` },
    body: {
      hu: [
        `A lelkes fiatalok közül csak a Sturza fiúk szülei jómódúak, a többiektől nem várható anyagi támogatás. Mecénások kellenek.`,
        `A kerület lakóinak jó része kispolgár és kisiparos. Két embert keresel fel. Mivel győzöd meg őket?`,
      ],
      en: [
        `Of all the eager young men, only the Sturza boys' parents are well off; nobody else can chip in. They need patrons.`,
        `Many of the district's residents are small shopkeepers and craftsmen. You visit two people. How do you win them over?`,
      ],
    },
    play: {
      type: 'steps',
      steps: [
        {
          head: {
            name: `Gráf József`,
            role: { hu: `pékmester`, en: `master baker` },
            desc: { hu: `A Ferencvárosi Polgári Körben sokan hallgatnak a szavára. Büszke ferencvárosi.`, en: `Many members of the Ferencváros Citizens' Circle listen to him. A proud local.` },
          },
          options: [
            { label: { hu: `„A kerület becsülete: legyen végre saját klubja Ferencvárosnak!”`, en: `"For the district's honour: Ferencváros deserves a club of its own!"` },
              eff: { funds: 30, goodwill: 3 }, reply: { hu: `Gráf mester a mellényzsebébe nyúl – elsőként.`, en: `Master Gráf reaches into his waistcoat pocket – the first to do so.` } },
            { label: { hu: `„Az ifjúság egészsége: rendes pálya a grund helyett.”`, en: `"For the young people's health: a proper ground instead of a vacant lot."` },
              eff: { funds: 20, goodwill: 1 }, reply: { hu: `Gráf bólint, és ad egy szép összeget.`, en: `Gráf nods and gives a handsome sum.` } },
            { label: { hu: `„Jó üzlet: a sportolók is esznek kenyeret.”`, en: `"Good business: athletes eat bread too."` },
              eff: { funds: 10 }, reply: { hu: `Gráf felhúzza a szemöldökét, de azért ad valamennyit.`, en: `Gráf raises an eyebrow, but gives a little anyway.` } },
          ],
        },
        {
          head: {
            name: `dr. Springer Ferenc`,
            role: { hu: `ügyvéd`, en: `lawyer` },
            desc: { hu: `A kerületi polgárság szellemi vezére. A rendet és a világos szabályokat szereti.`, en: `The intellectual leader of the district's citizens. He likes order and clear rules.` },
          },
          options: [
            { label: { hu: `„Rendes egyesület lesz: alapszabállyal, választmánnyal, közgyűléssel.”`, en: `"It will be a proper club, with statutes, a committee and general meetings."` },
              eff: { goodwill: 4, funds: 10 }, reply: { hu: `Springer elmosolyodik: „Ebben partner vagyok.”`, en: `Springer smiles: "Then count me in."` } },
            { label: { hu: `„A kerület becsülete a tét!”`, en: `"The district's honour is at stake!"` },
              eff: { goodwill: 2 }, reply: { hu: `Springer egyetért, bár a részletekre is kíváncsi.`, en: `Springer agrees, though he wants the details too.` } },
            { label: { hu: `„Jó mulatság lesz, meglátja!”`, en: `"It'll be great fun, you'll see!"` },
              eff: { goodwill: 0 }, reply: { hu: `Springer udvariasan végighallgat… aztán kéri a tervet írásban.`, en: `Springer listens politely… then asks for the plan in writing.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Elsőként Gráf József pékmestert sikerült támogatónak megnyerni. Ő a Ferencvárosi Polgári Körbe tömörült tagság nagy részét maga mögé állította, és ha kellett, példamutatóan mindig elsőként nyúlt a pénztárcájához. Ezután a kerületi polgárság szellemi vezérét, dr. Springer Ferenc ügyvédet keresték meg, aki egyetértett az ötlettel és felkarolta. Kiderült: ha jó ügyről van szó, a kerület munkásaira ugyanúgy számíthatnak, mint a jómódú polgárokra.`,
        en: `The first supporter they won over was the master baker József Gráf. He brought most of the Ferencváros Citizens' Circle with him and, whenever needed, was always the first to reach for his wallet. Next they approached the lawyer Dr. Ferenc Springer, the intellectual leader of the district's citizens, who backed the idea. It turned out that for a good cause the district's workers could be counted on just as much as its wealthy citizens.`,
      },
      sources: [NAPLO],
    },
    card: { hu: `A mecénások`, en: `The patrons` },
  },

  // 4 ── Signature sheet
  {
    id: 'signatures',
    date: { hu: `1899. április 15., szombat`, en: `Saturday, 15 April 1899` },
    title: { hu: `Aláírási ív a Gutgesell vendéglőben`, en: `A signature sheet at the Gutgesell restaurant` },
    body: {
      hu: [
        `A tervezgetés után jönnek a tettek. A Gutgesell vendéglőben összegyűlnek az alapítás hívei, és körbeadják az aláírási ívet. Aki aláírja, elkötelezi magát a leendő klub mellett.`,
        `Tippelj: ki írta alá elsőként az ívet?`,
      ],
      en: [
        `After all the planning, it's time to act. Supporters of the club gather at the Gutgesell restaurant and pass round a signature sheet. Whoever signs commits to the club-to-be.`,
        `Take a guess: who signed the sheet first?`,
      ],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Gabrovitz Kornél, az ötletgazda`, en: `Kornél Gabrovitz, whose idea it was` }, eff: { members: 20 },
            reply: { hu: `Nem ő volt az első – de ott volt a lelkesek között. Este húsz név áll az íven.`, en: `He wasn't first – but he was among the keenest. By evening there are twenty names on the sheet.` } },
          { label: { hu: `Weisz Pista, a szervező`, en: `Pista Weisz, the organiser` }, eff: { members: 20 },
            reply: { hu: `Nem ő volt az első – de ő hozta a legtöbb aláírót. Este húsz név áll az íven.`, en: `He wasn't first – but he brought in the most signatures. By evening there are twenty names on the sheet.` } },
          { label: { hu: `Hermann László, a Lónyay utcai tanító`, en: `László Hermann, the Lónyay utca schoolteacher` }, eff: { members: 20, goodwill: 2 },
            reply: { hu: `Talált! Este húsz név áll az íven – az első a tanító úré.`, en: `Correct! By evening there are twenty names on the sheet – the teacher's is the first.` } },
          { label: { hu: `Gráf József, a pékmester`, en: `József Gráf, the master baker` }, eff: { members: 20, goodwill: 1 },
            reply: { hu: `Majdnem! Ő is az elsők között írt alá. Este húsz név áll az íven.`, en: `Close! He was among the first to sign. By evening there are twenty names on the sheet.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `Az 1899. április 15-én kelt aláírási íven az első név Hermann László fővárosi tanítóé, aki már 15 éve tanított a Lónyay utcai elemi iskolában. 1861-ben született, tehát nem a fiatalabb korosztályt képviselte – ahogy az utána aláíró Vajda Károly és Gráf József sem. A gyűlésről a Sport-Világ, a kor népszerű sporthetilapja is beszámolt.`,
        en: `The first name on the signature sheet dated 15 April 1899 is that of László Hermann, a Budapest schoolteacher who had taught at the Lónyay utca elementary school for 15 years. Born in 1861, he was no youngster – and neither were the next to sign, Károly Vajda and József Gráf. Sport-Világ, the popular sports weekly of the day, reported on the meeting.`,
      },
      sources: [SRC.sv129, SRC.sv139, SRC.nb6, SRC.md],
    },
    card: { hu: `Az első aláíró`, en: `The first signature` },
  },

  // 5 ── Founding assembly
  {
    id: 'founding',
    date: { hu: `1899. május 3., szerda`, en: `Wednesday, 3 May 1899` },
    title: { hu: `Az alakuló közgyűlés`, en: `The founding general meeting` },
    body: {
      hu: [
        `Április 30-án a lapok már közlik az alakuló közgyűlés pontos időpontját. Május 3-án eljön a nagy nap.`,
        `Két kérdésben kell dönteni: mi legyen a klub neve, és milyen színekben sportoljon?`,
      ],
      en: [
        `On 30 April the papers announce the exact date of the founding general meeting. On 3 May the big day arrives.`,
        `Two questions to settle: what will the club be called, and what colours will it wear?`,
      ],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `A klub neve:`, en: `The club's name:` },
          options: [
            { label: { hu: `Ferencvárosi BTC`, en: `Ferencváros BTC` }, eff: {},
              reply: { hu: `Morajlás a teremben: saját klub kell, nem egy másik fiókja. A név végül: Ferencvárosi Torna Club.`, en: `Murmurs in the room: it should be a club of its own, not a branch of another. The name in the end: Ferencvárosi Torna Club.` } },
            { label: { hu: `Ferencvárosi Torna Club`, en: `Ferencvárosi Torna Club` }, eff: { goodwill: 2 },
              reply: { hu: `Taps a teremben. Megszületett az FTC.`, en: `Applause in the room. The FTC is born.` } },
            { label: { hu: `Mester utcai Tizenegyek`, en: `The Mester utca Eleven` }, eff: {},
              reply: { hu: `A régiek nevetnek – de a klub az egész kerületé lesz. A név végül: Ferencvárosi Torna Club.`, en: `The old gang laughs – but the club will belong to the whole district. The name in the end: Ferencvárosi Torna Club.` } },
          ],
        },
        {
          prompt: { hu: `A színek – a nemzeti színekből választanak párost:`, en: `The colours – a pair chosen from the national colours:` },
          options: [
            { label: { hu: `piros–fehér`, en: `red–white` }, swatch: ['#b3261e', '#f7f3ea'], retry: true, eff: {},
              reply: { hu: `Foglalt! A BTC már piros-fehérben sportol. Válassz mást.`, en: `Taken! BTC already wears red and white. Choose again.` } },
            { label: { hu: `piros–zöld`, en: `red–green` }, swatch: ['#b3261e', '#1d6b3c'], eff: {},
              reply: { hu: `Lehetett volna… de a történet másként alakult: fehér-zöld lett.`, en: `It could have been… but history went another way: white-green.` } },
            { label: { hu: `fehér–zöld`, en: `white–green` }, swatch: ['#f7f3ea', '#1d6b3c'], eff: { goodwill: 2 },
              reply: { hu: `Fehér-zöld! Ebből hamarosan zöld-fehér lesz.`, en: `White-green! Soon it will become green-white.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `1899. május 3-án hivatalosan is megalakult a Ferencvárosi Torna Club, az FTC. A közgyűlés időpontját április 30-án a Sport-Világ közölte. A klub színeit a nemzeti színekből választották, és mivel a piros-fehér már foglalt volt (a BTC-é), a fehér-zöld mellett döntöttek. Hogy mikor lett belőle zöld-fehér? Egészen hamar: 1900 őszén a lapok már így említették a klub színeit.`,
        en: `On 3 May 1899 the Ferencvárosi Torna Club – FTC – was officially founded. Sport-Világ had announced the date of the meeting on 30 April. The club's colours were taken from the national colours, and since red-white was already taken (by BTC), they chose white-green. When did it become green-white? Very soon: by the autumn of 1900 the papers were already describing the club's colours that way.`,
      },
      sources: [SRC.sv153, SRC.sv164, { label: { hu: `Új FTC Napló – 1900 (Fradi Múzeum)`, en: `New FTC Diary – 1900 (Fradi Museum)` } }],
    },
    card: { hu: `Fehér-zöld`, en: `White-green` },
  },

  // 6 ── Membership drive
  {
    id: 'recruit',
    date: { hu: `1899. május 4. – június 4.`, en: `4 May – 4 June 1899` },
    title: { hu: `Tagtoborzás`, en: `The membership drive` },
    body: {
      hu: [
        `Az új egyesület azonnal tagokat toboroz, és erre az alapító tagjait is kifejezetten megkéri.`,
        `Tíz lépésed van. Merre indulsz? Egy helyen többször is járhatsz, de másodszorra már kevesebben csatlakoznak.`,
      ],
      en: [
        `The new club starts recruiting at once, and specifically asks its founding members to help.`,
        `You have ten steps. Where do you go? You can visit a place more than once, but fewer people join the second time.`,
      ],
    },
    play: {
      type: 'recruit',
      target: 129,
      steps: 10,
      locations: [
        { id: 'mester', name: `Mester utca`, base: 13, desc: { hu: `A régi grund és iskola – itt mindenki ismeri a bandát.`, en: `The old lot and school – everyone here knows the band.` } },
        { id: 'soroksari', name: `Soroksári út`, base: 12, desc: { hu: `Gyárak és műhelyek. A munkásokra is lehet számítani.`, en: `Factories and workshops. The workers can be counted on too.` } },
        { id: 'raday', name: `Ráday utca`, base: 10, desc: { hu: `Boltok, kisiparosok, mesterek.`, en: `Shops, craftsmen, tradesmen.` } },
        { id: 'bakats', name: `Bakáts tér`, base: 9, desc: { hu: `Vasárnap délelőtt nyüzsög a tér.`, en: `The square is buzzing on Sunday mornings.` } },
        { id: 'kor', name: { hu: `Polgári Kör`, en: `Citizens' Circle` }, base: 7, bonus: 'goodwill', desc: { hu: `Gráf József köre. Minél nagyobb a jóindulat, annál többen jönnek.`, en: `József Gráf's circle. The more goodwill you have, the more people join.` } },
        { id: 'lonyay', name: `Lónyay utca`, base: 7, desc: { hu: `Iskola, tanítók, szülők.`, en: `A school, teachers, parents.` } },
        { id: 'friend', name: { hu: `„Hozz egy barátot!”`, en: `"Bring a friend!"` }, friend: true, desc: { hu: `Megkéred a tagokat, hogy toborozzanak ők is. Minél több a tag, annál jobban megéri.`, en: `Ask the members to recruit too. The more members you have, the better it works.` } },
      ],
    },
    reveal: {
      text: {
        hu: `A tagtoborzás sikerrel járt. Nagy Béla, az FTC felejthetetlen krónikása gyűjtésének köszönhetően név szerint ismerjük mind a 129 alapító tagot.`,
        en: `The membership drive was a success. Thanks to the research of Béla Nagy, FTC's unforgettable chronicler, we know all 129 founding members by name.`,
      },
      sources: [SRC.nb11],
    },
    card: { hu: `129 alapító tag`, en: `129 founding members` },
  },

  // 7 ── First competition
  {
    id: 'sprint',
    date: { hu: `1899. június 4., vasárnap`, en: `Sunday, 4 June 1899` },
    title: { hu: `Az első verseny`, en: `The first competition` },
    body: {
      hu: [
        `Megjelenik az első tudósítás egy olyan versenyről, amelyen az FTC is részt vesz. Nem futballmeccs ez, hanem nemzetközi atlétikai viadal.`,
        `Állj rajthoz! Nyomd felváltva a ← és → gombot (vagy koppints felváltva a BAL és JOBB gombra).`,
      ],
      en: [
        `The first report appears of a competition the FTC takes part in. It isn't a football match but an international athletics meeting.`,
        `Take your mark! Press ← and → alternately (or tap the LEFT and RIGHT buttons in turn).`,
      ],
    },
    play: { type: 'sprint' },
    reveal: {
      text: {
        hu: `Másnap az újság részletesen beszámolt az eredményekről, és felsorolta a dobogós helyezetteket – köztük azonban még nem találjuk az új klub, az FTC versenyzőit. Az első sikerekre még várni kellett.`,
        en: `The next day the paper reported the results in detail and listed the podium finishers – but no athletes from the new club, the FTC, were among them yet. The first successes were still to come.`,
      },
      sources: [SRC.ph70, SRC.bh82],
    },
    card: { hu: `Az első rajt`, en: `The first start` },
  },

  // 8 ── Petition and statutes
  {
    id: 'documents',
    date: { hu: `1899. július 4–21.`, en: `4–21 July 1899` },
    title: { hu: `Kérvény és alapszabály`, en: `A petition and the statutes` },
    body: {
      hu: [
        `Egy klubnak pálya kell, és hivatalos elismerés. Két irat vár elküldésre – de vajon hová?`,
      ],
      en: [
        `A club needs a ground, and official recognition. Two documents are waiting to be sent – but where to?`,
      ],
    },
    play: {
      type: 'documents',
      docs: [
        { id: 'ground', target: 'city', label: { hu: `Kérvény „játszó-tér” átengedése ügyében`, en: `Petition for the grant of a "playground"` },
          ok: { hu: `ELFOGADVA`, en: `ACCEPTED` } },
        { id: 'statutes', target: 'minister', label: { hu: `A Ferencvárosi Torna Club alapszabálya`, en: `Statutes of the Ferencvárosi Torna Club` },
          ok: { hu: `JÓVÁHAGYVA`, en: `APPROVED` } },
      ],
      targets: [
        { id: 'city', label: { hu: `Budapest főváros közgyűlése`, en: `Budapest city general assembly` },
          wrong: { hu: `A városi közgyűlés a fővárosi ügyekben dönt – például a telkekről. Ez az irat máshová való.`, en: `The city assembly decides on municipal matters – such as plots of land. This document belongs elsewhere.` } },
        { id: 'minister', label: { hu: `A belügyminiszter`, en: `The Minister of the Interior` },
          wrong: { hu: `A minisztériumnak nincs telke a Ferencvárosban kiadásra… ezt a várostól kell kérni.`, en: `The ministry has no plots in Ferencváros to hand out… you have to ask the city for that.` } },
        { id: 'sportvilag', label: { hu: `A Sport-Világ szerkesztősége`, en: `The Sport-Világ editorial office` },
          wrong: { hu: `Az újság szívesen ír a klubról, de engedélyt nem adhat.`, en: `The paper will happily write about the club, but it can't grant permission.` } },
        { id: 'mlsz', label: { hu: `Magyar Labdarúgó Szövetség`, en: `Hungarian Football Federation` },
          wrong: { hu: `Ilyen még nincs! Az MLSZ csak 1901-ben alakul meg – részben épp az FTC kezdeményezésére.`, en: `It doesn't exist yet! The federation is only founded in 1901 – partly on the FTC's own initiative.` } },
      ],
    },
    reveal: {
      text: {
        hu: `Július 4-én a Fővárosi Közlöny, a főváros hivatalos lapja közölte, hogy a másnapi rendes közgyűlés tárgysorozatába felvették az FTC „játszó-tér” átengedése ügyében benyújtott kérvényét. Július 5-én Budapest főváros közgyűlése elfogadta a kérvényt. Július 21-én a belügyminiszter jóváhagyta – bemutatási záradékkal látta el – a klub alapszabályát, amit iktatószámokkal a Belügyi Közlöny is közölt.`,
        en: `On 4 July the Fővárosi Közlöny, the city's official gazette, announced that the FTC's petition for the grant of a "playground" had been put on the agenda of the next day's general assembly. On 5 July the Budapest city assembly approved it. On 21 July the Minister of the Interior approved the club's statutes, which the Belügyi Közlöny (the interior ministry's gazette) also published with their reference numbers.`,
      },
      sources: [SRC.fk10, SRC.fk48, SRC.mu317, SRC.bk397],
    },
    card: { hu: `Pecsét és záradék`, en: `Seal and approval` },
  },

  // 9 ── Building the ground
  {
    id: 'build',
    date: { hu: `1899. augusztus 5. – szeptember 16.`, en: `5 August – 16 September 1899` },
    title: { hu: `Pálya a Soroksári úton`, en: `A ground on Soroksári út` },
    body: {
      hu: [
        `Augusztus 5-én választmányi ülés: dr. Springer Ferenc elnök bejelenti, hogy a telekigénylés sikerrel járt. A területet Ullmann István városi mérnök irányításával alakítják át, és szeptember 16-tól megkezdődhet rajta a klub sportélete.`,
        `A munka javát a tagok maguk végzik, ki-ki a szakértelme szerint. Hat heted van – oszd be az embereket!`,
      ],
      en: [
        `5 August, committee meeting: chairman Dr. Ferenc Springer announces that the request for land has succeeded. The site will be converted under the direction of city engineer István Ullmann, and from 16 September the club can start using it.`,
        `The members do most of the work themselves, each according to his trade. You have six weeks – put your people to work!`,
      ],
    },
    play: {
      type: 'build',
      weeks: 6,
      rule: {
        hu: `A játék szabálya: a kerítés csak akkor kezdhető, ha a földmunka legalább félig kész; az ülőhelyek a kész kerítés mentén épülnek. A szakember a saját munkájában sokkal gyorsabb, és az ácsnak faanyag is kell: ehhez a pénztár számít.`,
        en: `Game rule: the fence can only start once the earthworks are at least half done; the seats go up along the finished fence. A craftsman is much faster at his own trade, and the carpenter needs timber – that's where your funds count.`,
      },
    },
    reveal: {
      text: {
        hu: `Szeptember 16-án az FTC birtokba vette első sporttelepét a Soroksári úton. A szükséges földmunkákat javarészt a tagok végezték el, és a szakmunkákba is bekapcsolódtak, ki-ki a szakértelme szerint. A pályát határoló kerítést és a nézők ülőhelyeit Antony Tamás ácsmester, a szabadtéri öltöző zuhanyozóját Lányi Emil vízvezeték-szerelő készítette.`,
        en: `On 16 September the FTC took possession of its first sports ground on Soroksári út. The members did most of the earthworks themselves and joined in the skilled work too, each according to his trade. The fence around the pitch and the spectators' seats were built by master carpenter Tamás Antony, and the shower in the open-air changing room by plumber Emil Lányi.`,
      },
      sources: [SRC.nb7, SRC.nb9],
    },
    card: { hu: `Az első pálya`, en: `The first ground` },
  },

  // 10 ── No match yet
  {
    id: 'nomatch',
    date: { hu: `1899. november 9., csütörtök`, en: `Thursday, 9 November 1899` },
    title: { hu: `Meccs még nincs`, en: `No match yet` },
    body: {
      hu: [
        `Az új pályán már idén szerettek volna mérkőzést játszani, de nem sikerül. Hasonló nehézségek a többi sportágban is mutatkoznak.`,
        `Mit teszel?`,
      ],
      en: [
        `They hoped to play a match on the new ground this year, but it isn't happening. The other sports are facing similar difficulties.`,
        `What do you do?`,
      ],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Felhívást intézünk a tagokhoz.`, en: `We issue an appeal to the members.` }, eff: { goodwill: 3, members: 5 },
            reply: { hu: `A felhívás körbejár a kerületben. A tagok kitartanak, sőt, néhányan még csatlakoznak is.`, en: `The appeal goes round the district. The members stick together – a few more even join.` } },
          { label: { hu: `Kitartás: edzünk tovább, tavasszal jön az első meccs.`, en: `Patience: keep training, the first match will come in spring.` }, eff: { goodwill: 2 },
            reply: { hu: `A pálya nem marad üresen: aki teheti, minden szabad délutánját ott tölti.`, en: `The ground doesn't stand empty: anyone who can spends every free afternoon there.` } },
          { label: { hu: `Bármi áron kiírunk egy meccset még idén!`, en: `We'll arrange a match this year, whatever it takes!` }, eff: { goodwill: -1 },
            reply: { hu: `Nem sikerül ellenfelet és időpontot egyeztetni. A kapkodás csak bosszúságot szül.`, en: `No opponent or date can be agreed. The rush only causes frustration.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `Az új pályán már 1899-ben szerettek volna mérkőzést játszani, ám ez akkor még nem valósult meg, és a többi sportágban is hasonló nehézségek mutatkoztak. Nagy Béla talált erről egy dokumentumot, egy „Felhívást”. Az FTC első labdarúgó-mérkőzésére 1900. március 25-ig kellett várni.`,
        en: `They had hoped to play a match on the new ground in 1899, but it didn't happen, and the other sports faced similar difficulties. Béla Nagy found a document about this – an "Appeal". The FTC's first football match had to wait until 25 March 1900.`,
      },
      sources: [SRC.nb9],
    },
    card: { hu: `Felhívás`, en: `The Appeal` },
  },

  // 11 ── Winter plans
  {
    id: 'dinner',
    date: { hu: `1899. december 7., csütörtök`, en: `Thursday, 7 December 1899` },
    title: { hu: `Társas vacsora a Károlyi-féle vendéglőben`, en: `A club dinner at Károlyi's restaurant` },
    body: {
      hu: [
        `Az év végén megtartják a klub első társas vacsoráját. Az asztalra kerül a kérdés: mivel foglalkozzon a klub a téli hónapokban?`,
      ],
      en: [
        `At the end of the year the club holds its first dinner together. The question comes up: what should the club do during the winter months?`,
      ],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Korcsolyázás!`, en: `Skating!` }, eff: { goodwill: 2 },
            reply: { hu: `Koccintanak rá: ha a pálya télen befagy, ott lesz a jég.`, en: `They raise a glass to it: when the ground freezes in winter, there's the ice.` } },
          { label: { hu: `Torna és gimnasztika fedett helyen.`, en: `Gymnastics indoors.` }, eff: { goodwill: 1 },
            reply: { hu: `Jó ötlet – de fedett terem még nincs. A végén más döntés születik: korcsolyázás.`, en: `A good idea – but there's no hall yet. In the end they decide on something else: skating.` } },
          { label: { hu: `Pihenjünk tavaszig.`, en: `Let's rest until spring.` }, eff: {},
            reply: { hu: `A fiatalok tiltakoznak: sport nélkül nem bírnak ki egy telet sem. Korcsolyázás lesz.`, en: `The young members protest: they can't get through a winter without sport. Skating it is.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `A Károlyi-féle vendéglőben december 7-én megtartották az első társas vacsorát, ahol egyebek mellett elhatározták, hogy a téli hónapokban a korcsolyázással is elkezdenek foglalkozni.`,
        en: `On 7 December the first club dinner was held at Károlyi's restaurant, where among other things they decided to take up skating during the winter months.`,
      },
      sources: [SRC.nb9],
    },
    card: { hu: `Téli tervek`, en: `Winter plans` },
  },
];
