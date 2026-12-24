// Napló 1903 – Act V, based on "Új FTC Napló – Az 1903. év történései"
// (compiled by the Fradi Múzeum) and the sources it cites.
// Dialogue and choices are game fiction; reveals follow the diary.
(() => {
const NAPLO = { label: { hu: `Új FTC Napló – 1903 (Fradi Múzeum)`, en: `New FTC Diary – 1903 (Fradi Museum)` } };
const MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const mm = m => String(m).padStart(2, '0');
// paper: arcanum code, name; part: optional volume suffix such as '-2'
const ARC = (code, name) => (m, pg, part = '') => ({ label: `${name}, ${MON[m]} 1903, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/${code}_1903_${mm(m)}${part}/?pg=${pg}&layout=s` });
const MN = ARC('MagyarNemzetJokaiBeksicsUgron', 'Magyar Nemzet');
const PH = ARC('PestiHirlap', 'Pesti Hírlap');
const BH = ARC('BudapestiHirlap', 'Budapesti Hírlap');
const HZ = ARC('Hazank', 'Hazánk');
const PN = ARC('PestiNaplo', 'Pesti Napló');
const MO = ARC('Magyarorszag', 'Magyarország');
const SV = pg => ({ label: `Sport-Világ, 1903, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1903/?pg=${pg}&layout=s` });
const SV04 = pg => ({ label: `Sport-Világ, 1904, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1904/?pg=${pg}&layout=s` });
const SK35 = pg => ({ label: `Sportkönyvek 35, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/Sportkonyvek_035/?pg=${pg}&layout=s` });

const SCENES_1903 = [
  // 1 ── Top of the table
  {
    id: 'y1903-top', art: 'firstxi',
    photo: { src: 'photos/1903/team-spring.jpg',
      caption: { hu: `Az FTC 1903 tavaszi alapcsapata. Felső sor balról: Berán, Weinber, Manglitz; középen: Gorszky, Koltai (Kolhanek), Bródy; alul: Braun, Novotny, Pokorny, Kovács, Borbás.`, en: `The FTC's regular team in spring 1903. Back row from left: Berán, Weinber, Manglitz; middle: Gorszky, Koltai (Kolhanek), Bródy; front: Braun, Novotny, Pokorny, Kovács, Borbás.` },
      alt: { hu: `Sötét mezes labdarúgók három sorban, háttérben nézők egy kerítés mögött`, en: `Footballers in dark shirts in three rows, spectators behind a fence in the background` } },
    alt: { hu: `Rajz: játékosok egy szigeti pályán, fák között`, en: `Drawing: players on an island pitch among trees` },
    date: { hu: `1903. március 15., vasárnap`, en: `Sunday, 15 March 1903` },
    title: { hu: `Először az élen`, en: `Top for the first time` },
    body: {
      hu: [`A csapat összetétele állandósult, és nagy formában van: március 1-jén 3:1-re verte az MTK-t. Ma a MAC ellen játszik, annak margitszigeti pályáján.`, `Kezdésnél azonban csak kilenc ferencvárosi van a pályán. Mit teszel?`],
      en: [`The team has settled and is in fine form: on 1 March it beat MTK 3–1. Today it plays MAC, on their ground on Margaret Island.`, `At kick-off, though, only nine FTC players are on the pitch. What do you do?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Kezdünk kilenccel – a többiek majd beállnak`, en: `We start with nine – the others will join in` }, eff: { goodwill: 2 },
            reply: { hu: `Az atléták támadnak, de a védelem kitart, amíg a két hiányzó is megérkezik.`, en: `The athletes attack, but the defence holds until the two missing men arrive.` } },
          { label: { hu: `Kérjük a bírót, hogy várjon`, en: `Ask the referee to wait` }, eff: {},
            reply: { hu: `A bíró az órájára néz – és sípol. Kilenccel kell kezdeni.`, en: `The referee looks at his watch – and blows. You'll have to start with nine.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `A ferencvárosiak kilenc emberrel kezdtek, de miután a két hiányzó is beállt, ostrom alá vették az atléták kapuját: az első félidőben kettő, a másodikban négy gól – 6:0. Az FTC története során először került a bajnoki táblázat élére, ráadásul a II. csapat is. Március 22-én a MUE-t is legyőzte (2:0), március 25-én ugyan kikapott a BTC-től (1:3), de május 24-én a Törekvés elleni 8:1-gyel az FTC zárta az első helyen a tavaszt.`,
        en: `The FTC started with nine men, but once the two latecomers joined in, they laid siege to the MAC goal: two in the first half, four in the second – 6–0. For the first time in its history the FTC went top of the league table – and so did its second team. On 22 March it beat MUE 2–0 too, and although it lost 3–1 to BTC on 25 March, an 8–1 win over Törekvés on 24 May meant the FTC ended the spring in first place.`,
      },
      sources: [PH(3, 6, '-2'), BH(3, 371), MN(3, 258), MN(3, 34), SV(220), NAPLO],
    },
    card: { hu: `Az első helyen`, en: `In first place` },
  },

  // 2 ── The autumn derby
  {
    id: 'y1903-btc', art: 'derby',
    photo: { src: 'photos/1903/team-btc-oct.jpg',
      caption: { hu: `Az FTC a BTC elleni rangadón. Hátul: Berán, Oláh, Manglitz; középen: Deutsch, Gorszky, Lissauer; elöl: Braun, Borbás, Pokorny, Kovács G., Weisz. Bal szélen civilben Weinber I József, jobbra Horváth Ferenc.`, en: `The FTC for the derby against BTC. Back: Berán, Oláh, Manglitz; middle: Deutsch, Gorszky, Lissauer; front: Braun, Borbás, Pokorny, G. Kovács, Weisz. In everyday clothes, József Weinber I on the left and Ferenc Horváth on the right.` },
      alt: { hu: `Csíkos mezes csapat három sorban egy hálós kerítés előtt, két oldalt kalapos urak`, en: `A team in striped shirts in three rows in front of a wire fence, with men in hats on either side` } },
    alt: { hu: `Rajz: két csapat egy zsúfolt pálya közepén`, en: `Drawing: two teams in the middle of a packed ground` },
    date: { hu: `1903. október 4., vasárnap`, en: `Sunday, 4 October 1903` },
    title: { hu: `Rangadó a trónért`, en: `A derby for the throne` },
    body: {
      hu: [`A kétszeres bajnok BTC revánsra vágyik: ha győz, visszaveheti a vezetést, ha az FTC nyer, a trónfosztás megkérdőjelezhetetlen. A meccs előtti héten egész Budapest erről beszél.`, `A 6. percben a BTC vezetést szerez. Pokorny egyenlít – de a bíró nem adja meg a gólt. Mit teszel?`],
      en: [`Two-time champions BTC want revenge: a win would put them back on top, an FTC win would make the change of guard undeniable. All Budapest has talked of nothing else all week.`, `In the 6th minute BTC take the lead. Pokorny equalises – but the referee disallows the goal. What do you do?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Tovább küzdünk – majd a pályán egyenlítünk`, en: `Fight on – we'll equalise on the pitch` }, eff: { goodwill: 2 },
            reply: { hu: `A második félidő még hevesebb – az FTC szép passzjátékkal ostromol.`, en: `The second half is even fiercer – the FTC attack with fine passing.` } },
          { label: { hu: `Levonulunk a pályáról`, en: `We walk off the pitch` }, eff: { goodwill: -3 },
            reply: { hu: `Ezzel csak a BTC-nek és a rosszakaróinknak adnánk igazat.`, en: `That would only prove BTC and our critics right.` } },
          { label: { hu: `Majd az MLSZ-nél tisztázzuk`, en: `We'll sort it out at the federation` }, eff: {},
            reply: { hu: `A bíró ítéletén utólag nem lehet változtatni – ezt tavaly már megtanultuk.`, en: `A referee's decision can't be changed afterwards – we learned that last year.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `A végletekig kiélezett mérkőzést a BTC nyerte 2:1-re. A kirohanó BTC-kapus Pokorny lábába kapaszkodott, Pokorny mégis a hálóba vitte a labdát – a postás Steiner bíró azonban nem ismerte el a gólt. A Hazánk tudósítója szerint a bíró egyoldalú ítélete szerint lett 2:1, „de a pártatlan igazság szerint 2:2”. Más lapok megvédték a bírót. A Sport-Világ tovább ment: FTC-játékosok megbüntetését követelte, felhozva a szeptemberi FTC–MUE edzőmeccs verekedését, amelynek egyik szereplője Braun volt.`,
        en: `BTC won a desperately tight match 2–1. The BTC goalkeeper rushed out and clung to Pokorny's leg, but Pokorny still carried the ball into the net – yet referee Steiner, of Postás, refused to allow the goal. According to Hazánk's reporter, the referee's one-sided decision made it 2–1, "but by impartial justice 2–2". Other papers defended the referee. Sport-Világ went further, demanding punishment for FTC players and dragging up a fight in a September FTC v MUE practice match, in which one of those involved was Braun.`,
      },
      sources: [MN(10, 8), HZ(10, 80), MN(10, 66), SV(347), NAPLO],
    },
    card: { hu: `Gól, ami nem volt`, en: `The goal that wasn't` },
  },

  // 3 ── Ladies on court
  {
    id: 'y1903-tennis', art: 'patrons',
    alt: { hu: `Rajz: hosszú szoknyás hölgyek teniszütővel egy salakos pályán`, en: `Drawing: ladies in long skirts with tennis rackets on a clay court` },
    date: { hu: `1903. október 11., vasárnap`, en: `Sunday, 11 October 1903` },
    title: { hu: `Hölgyek a teniszpályán`, en: `Ladies on court` },
    body: {
      hu: [`Május 1-jén új sportpályát avatott az FTC: teniszpályát az Üllői út 41. alatt, amely gyorsan népszerű lett. A válogatott ma Bécsben játszik, így bajnoki nincs – a klub megtartja első teniszversenyét.`, `A házi versenyre hölgyek is jelentkeznek.`],
      en: [`On 1 May the FTC opened a new sports ground: a tennis court at Üllői út 41, which quickly became popular. The national team plays in Vienna today, so there's no league match – and the club holds its first tennis tournament.`, `Ladies are entering the members' tournament too.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Elindulhatnak a hölgyek?`, en: `Can the ladies take part?` },
          options: [
            { label: { hu: `Csak nézőként`, en: `Only as spectators` }, retry: true,
              reply: { hu: `A tagok másképp döntöttek – a tenisz lett az első sportág a klubban, amelyet a hölgyek is űzhettek. Próbáld újra!`, en: `The members decided otherwise – tennis became the first sport at the club that women could play. Try again!` } },
            { label: { hu: `Természetesen – ütőt a kézbe!`, en: `Of course – rackets at the ready!` }, eff: { members: 5, goodwill: 3 },
              reply: { hu: `Merényi Mariska, Mátrai Irma és Berán Vilma pályára lép.`, en: `Mariska Merényi, Irma Mátrai and Vilma Berán step on court.` } },
          ],
        },
        {
          prompt: { hu: `Este hír jön Bécsből: 4:2-es vereség. Ki lőtte mindkét magyar gólt?`, en: `In the evening news comes from Vienna: a 4–2 defeat. Who scored both Hungarian goals?` },
          options: [
            { label: { hu: `Pokorny József`, en: `József Pokorny` }, retry: true,
              reply: { hu: `Nem ő. Gondolj arra, ki szerezte áprilisban a legelső magyar válogatott gólt!`, en: `Not him. Think of who scored Hungary's very first international goal in April!` } },
            { label: { hu: `Borbás Gáspár`, en: `Gáspár Borbás` }, eff: { goodwill: 2 },
              reply: { hu: `Úgy van – ismét Borbás!`, en: `That's right – Borbás again!` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Az első, tagoknak rendezett teniszversenyen örvendetes módon hölgyek is indultak – ezt a napot tekinthetjük a klubban a női versenysport kezdetének. Az első fecskék Merényi Mariska, Mátrai Irma és Berán Vilma voltak; Vilma kisasszony a válogatott hátvéd, Berán József húga. Ugyanezen a napon a válogatott két FTC-játékossal 4:2-re kikapott Bécsben, mindkét gólt Borbás Gáspár szerezte. Április 5-én, az első magyar földön rendezett válogatott mérkőzésen is ő lőtte az első magyar gólt a csehek elleni 2:1-es győzelemkor.`,
        en: `Happily, women took part in the first members' tennis tournament – this day can be seen as the start of women's competitive sport at the club. The pioneers were Mariska Merényi, Irma Mátrai and Vilma Berán – Miss Vilma was the sister of the international full-back József Berán. The same day the national team, with two FTC players, lost 4–2 in Vienna; both goals came from Gáspár Borbás. On 5 April, in the first international on Hungarian soil, he had also scored Hungary's first ever goal, in a 2–1 win over Bohemia.`,
      },
      sources: [HZ(5, 69), PN(10, 305), SK35(9), SK35(10), NAPLO],
    },
    card: { hu: `Az első teniszezőnők`, en: `The first women players` },
  },

  // 4 ── A war of numbers (newspaper detective)
  {
    id: 'y1903-numbers', art: 'documents',
    alt: { hu: `Rajz: újságok és egy kézzel vezetett eredménytáblázat`, en: `Drawing: newspapers and a hand-written results table` },
    date: { hu: `1903. október 18. – december 19.`, en: `18 October – 19 December 1903` },
    title: { hu: `Számháború`, en: `A war of numbers` },
    body: {
      hu: [`Ősszel a gólok és pontok körül is csata folyik. Az FTC hivatalos lapja immár a Nemzeti Sport, a Sport-Világ pedig kevésbé szimpatizál a klubbal.`, `Derítsd ki, melyik szám a helyes!`],
      en: [`In the autumn there's a battle over goals and points too. The FTC's official paper is now Nemzeti Sport, while Sport-Világ is less sympathetic to the club.`, `Work out which figure is right!`],
    },
    play: {
      type: 'detective',
      items: [
        {
          printed: `FTC–Törekvés 13:0 · 14:1`, fixed: `14:0`,
          clue: { hu: `Október 18. A Magyar Nemzet 13:0-t, a Sport-Világ 14:1-et írt. Melyik lapot tekinti a Napló irányadónak?`, en: `18 October. Magyar Nemzet printed 13–0, Sport-Világ 14–1. Which paper does the Diary go by?` },
          options: [
            { label: { hu: `14:0 – a Nemzeti Sport, az FTC hivatalos lapja szerint`, en: `14–0 – according to Nemzeti Sport, the FTC's official paper` }, ok: true },
            { label: { hu: `14:1 – a Sport-Világ az MLSZ lapja`, en: `14–1 – Sport-Világ is the federation's paper` } },
            { label: { hu: `13:0 – a legóvatosabb szám`, en: `13–0 – the most cautious figure` } },
          ],
        },
        {
          printed: `Törekvés–FTC (jan. 25.) 4:1`, fixed: `3:1`,
          clue: { hu: `Február 2-án a lap a Törekvés visszavágójáról írva a január 25-i edzőmeccset 4:1-nek mondta. Mit közölt ugyanez a lap akkor?`, en: `On 2 February, writing about Törekvés's return match, a paper put the practice match of 25 January at 4–1. What had the same paper reported at the time?` },
          options: [
            { label: { hu: `4:1 – így helyes`, en: `4–1 – that's right` } },
            { label: { hu: `3:1 – a lap saját korábbi tudósítása szerint`, en: `3–1 – according to the paper's own earlier report` }, ok: true },
            { label: { hu: `Döntetlen lett`, en: `It was a draw` } },
          ],
        },
        {
          printed: `MUE–FTC: tréningmeccs`, fixed: `bajnoki, 11:1`,
          clue: { hu: `November 15. A MUE-tól csak hárman jelentek meg, kölcsönjátékosokkal barátságos meccset játszottak. A bíró viszont bajnokiként adta le a jegyzőkönyvet.`, en: `15 November. Only three MUE players turned up, and a friendly was played with borrowed players. But the referee filed the report as a league match.` },
          options: [
            { label: { hu: `Csak edzőmeccs volt, nem számít`, en: `Only a practice match – it doesn't count` } },
            { label: { hu: `A MUE fellebbezését elutasították: bajnoki, az FTC 11:1-es győzelme`, en: `MUE's appeal was rejected: a league match, an 11–1 FTC win` }, ok: true },
            { label: { hu: `Újrajátszották`, en: `It was replayed` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `A Törekvés elleni gólparádét nehezen tudták számolni a sajtó derék munkatársai: a Napló a hivatalos lap közlését fogadja el, tehát FTC–Törekvés 14:0. A november 15-i MUE-meccset eleinte tréningnek számolták, de a bíró bajnokinak adta le a jegyzőkönyvet; a MUE fellebbezését december 19-én elutasították, így a 11:1-es FTC-győzelem bajnokinak számított. December elején a lapok már gólarányt számolgattak – az egyik a nem hivatalos FTC–MUE meccs góljait is beleszámolta. A Napló szerint jobb volt ezt a szakértőkre bízni.`,
        en: `The press struggled to count the goals against Törekvés: the Diary accepts the official paper's figure, so FTC 14–0 Törekvés. The MUE match of 15 November was at first counted as practice, but the referee filed it as a league match; MUE's appeal was rejected on 19 December, so the FTC's 11–1 win counted in the league. In early December the papers were already working out goal averages – one even counted the goals of the unofficial FTC v MUE match. As the Diary says, it was better left to the experts.`,
      },
      sources: [SV(362), SV(44), MO(11, 351), MN(12, 23), NAPLO],
    },
    card: { hu: `Hány gól volt?`, en: `How many goals?` },
  },

  // 5 ── The Braun affair and Horváth's resignation
  {
    id: 'y1903-green-table', art: 'federation',
    alt: { hu: `Rajz: zöld posztós tárgyalóasztal, rajta iratok és tintatartó`, en: `Drawing: a green baize meeting table with papers and an inkwell` },
    date: { hu: `1903. október 25. – november 14.`, en: `25 October – 14 November 1903` },
    title: { hu: `A zöld asztalnál`, en: `At the green table` },
    body: {
      hu: [`Az MLSZ október 22-én megvonta Braun Ferenc játékjogát a szeptemberi verekedés miatt. Hogy ezt miként közölték a klubbal, ma már nem deríthető ki.`, `Az FTC kapitánya, Horváth Ferenc egyben az MLSZ főtitkára – és hetek óta támadások célpontja.`],
      en: [`On 22 October the federation withdrew Ferenc Braun's right to play, over the September fight. How the club was told can no longer be established.`, `The FTC's captain, Ferenc Horváth, is also general secretary of the federation – and has been under attack for weeks.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Október 25., 33 FC ellen. Braun a jobbszélen, ahogy mindig?`, en: `25 October, against 33 FC. Braun on the right wing, as always?` },
          options: [
            { label: { hu: `Igen – a legerősebb csapat kell`, en: `Yes – we need our strongest team` }, eff: { goodwill: -1 },
              reply: { hu: `Az FTC 5:2-re nyer… de a Sport-Világ tudósítása már Braun eltiltásával kezdődik.`, en: `The FTC win 5–2… but Sport-Világ's report opens with Braun's ban.` } },
            { label: { hu: `Nem, inkább kihagyjuk`, en: `No, better leave him out` }, eff: { goodwill: 1 },
              reply: { hu: `Utólag bölcs döntés lett volna – csakhogy a klubnál a jelek szerint senki sem tudott az eltiltásról.`, en: `It would have been wise in hindsight – but apparently nobody at the club knew about the ban.` } },
          ],
        },
        {
          prompt: { hu: `November 14., rendkívüli MLSZ-közgyűlés. A lemondott Horváth Ferencet az első körben újraválasztják. Mit tesz?`, en: `14 November, extraordinary federation meeting. Ferenc Horváth, who has resigned, is re-elected in the first round. What does he do?` },
          options: [
            { label: { hu: `Köszönettel visszautasítja`, en: `Declines with thanks` }, eff: { goodwill: 3 },
              reply: { hu: `Számára ez a valódi elégtétel: a rivális klubok képviselői is mellette szavaztak.`, en: `For him this is true vindication: even rival clubs' delegates voted for him.` } },
            { label: { hu: `Elfogadja és marad`, en: `Accepts and stays` }, eff: {},
              reply: { hu: `A támadások folytatódnának – és előbb-utóbb a klubra is visszahullanának.`, en: `The attacks would go on – and sooner or later rebound on the club.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Horváth Ferenc a jelek szerint nem tudott az MLSZ döntéséről, és csapatba állította Braunt; az MLSZ hivatalos közlönye épp a meccs napján közölte az eltiltást. A háttérben tavaszi vita állt: Hajós Alfréd, a BTC játékosa, első olimpiai bajnokunk, a Sport-Világban részrehajlással vádolta Horváthot. Egy vizsgálóbizottság mindenben felmentette, ám október 28-án az MLSZ tanácsa bizalmatlanságot szavazott neki. Újraválasztását visszautasította, utódja Gillemot Ferenc lett. Horváth és Malaky Mihály távozott az MLSZ-ből – és minden energiájukat a klubra fordíthatták.`,
        en: `Ferenc Horváth apparently didn't know of the federation's decision and picked Braun; the federation's official bulletin published the ban on the very day of the match. Behind it all lay a spring quarrel: Alfréd Hajós of BTC, Hungary's first Olympic champion, had accused Horváth of bias in Sport-Világ. An inquiry cleared him completely, but on 28 October the federation council voted no confidence in him. He declined re-election and Ferenc Gillemot succeeded him. Horváth and Mihály Malaky left the federation – free to devote all their energy to the club.`,
      },
      sources: [MN(9, 167), MN(10, 331), SV(368), PH(11, 5, '-2'), SV(394), NAPLO],
    },
    card: { hu: `Lemondás és elégtétel`, en: `Resignation and vindication` },
  },

  // 6 ── The title match
  {
    id: 'y1903-mtk', art: 'tournament',
    clip: { src: 'photos/1903/mtk-report.jpg', alt: { hu: `Újságkivágás: „Első osztályú bajnokság döntő mérkőzése” – az FTC 3:0-ra győz a Magyar Testgyakorlók ellen, és megnyeri a bajnokságot`, en: `Newspaper cutting: "Deciding match of the first-division championship" – the FTC beat Magyar Testgyakorlók 3–0 and win the championship` } },
    alt: { hu: `Rajz: viharos ég alatt játszó csapatok`, en: `Drawing: teams playing under a stormy sky` },
    date: { hu: `1903. november 22., vasárnap`, en: `Sunday, 22 November 1903` },
    title: { hu: `Bajnokavató az MTK ellen`, en: `Title day against MTK` },
    body: {
      hu: [`Az utolsó bajnoki mérkőzés napja – az ellenfél az MTK, amely már ekkor nagy riválissá vált. Győzelemmel a pályán eldőlhet a bajnoki cím.`, `Vihar készülődik. Rúgj gólt a jobb oldali kapuba!`],
      en: [`The day of the last league match – against MTK, already a great rival. A win could settle the title on the pitch.`, `A storm is brewing. Score in the goal on the right!`],
    },
    play: { type: 'match', opp: `MTK`, short: `MTK`, oppColor: '#2f5fa8', oppSpeed: 1.7, dur: 45 },
    reveal: {
      text: {
        hu: `A viharban egyszer félbe is kellett szakítani a játékot. Az első félidő gól nélkül telt, a másodikban Weisz kétszer, Pokorny egyszer talált be: 3:0. A pályán eldőlt a bajnokság, és november 26-án nagy lakomát rendeztek. Másnap azonban az MLSZ Braun szereplése miatt két pontot elvett az FTC-től, így a BTC-nek elég lett volna legyőznie a 33 FC-t. November 29-én a BTC–33 FC döntetlennel végződött – bajnok lett az FTC. Vagy mégsem? A számolgatás még csak most kezdődött.`,
        en: `The storm forced one stoppage. The first half was goalless; in the second Weisz scored twice and Pokorny once: 3–0. The title was won on the pitch, and on 26 November the club held a great feast. The next day, however, the federation docked the FTC two points over Braun, so BTC needed only to beat 33 FC. On 29 November BTC v 33 FC ended in a draw – the FTC were champions. Or were they? The arithmetic was only just beginning.`,
      },
      sources: [PH(11, 227, '-2'), BH(11, 606), MN(11, 427), NAPLO],
    },
    card: { hu: `Bajnok a pályán`, en: `Champions on the pitch` },
  },

  // 7 ── The Silver Ball
  {
    id: 'y1903-silverball', art: 'tournament',
    clip: { src: 'photos/1903/silverball-report.jpg', alt: { hu: `Újságkivágás: „Margitszigeti ezüstlabda” – az FTC 3:0-ra győz a 33 FC ellen`, en: `Newspaper cutting: "Margaret Island silver ball" – the FTC beat 33 FC 3–0` } },
    alt: { hu: `Rajz: ezüst labda alakú vándordíj egy asztalon`, en: `Drawing: a silver ball-shaped challenge trophy on a table` },
    date: { hu: `1903. december 13., vasárnap`, en: `Sunday, 13 December 1903` },
    title: { hu: `Az Ezüstlabda`, en: `The Silver Ball` },
    body: {
      hu: [`December 7-én az MLSZ elutasította az FTC fellebbezését – de a BTC-től is elvett két pontot jogosulatlan játékos szerepeltetése miatt. Az FTC így két ponttal végzett a BTC előtt: bajnok!`, `Hátravan még Polónyi Géza képviselő új vándordíja, az Ezüstlabda. A december 6-i döntő 1:1 lett a 33 FC ellen, most jön az újrajátszás a Margitszigeten.`],
      en: [`On 7 December the federation rejected the FTC's appeal – but also docked BTC two points for fielding an ineligible player. That left the FTC two points clear of BTC: champions!`, `One prize remains: the new challenge trophy offered by MP Géza Polónyi, the Silver Ball. The final on 6 December against 33 FC ended 1–1; now comes the replay on Margaret Island.`],
    },
    play: { type: 'match', opp: `33 FC`, short: `33FC`, oppColor: '#6b3a3a', oppSpeed: 1.6, dur: 45 },
    reveal: {
      text: {
        hu: `Az FTC mérkőzés nélkül jutott a döntőbe: az első fordulóban erőnyerő volt, a Műegyetem pedig nem állt ki az elődöntőre. Az újrajátszáson a 32. percben Pokorny lövése Steiner lábáról pördült a 33-asok kapujába, fordulás után Bródy, a 43. percben Kovács volt eredményes: 3:0. Az új bajnokcsapat a magasba emelhette az Ezüstlabdát, a Magyar Kupa elődjének is felfogható vándordíjat. A bajnoki cím a BTC fellebbezései után 1904. február 10-én vált végérvényessé.`,
        en: `The FTC reached the final without playing: they had a bye in the first round, and the Technical University side failed to turn up for the semi-final. In the replay, in the 32nd minute Pokorny's shot spun off Steiner's foot into the 33 FC goal, Bródy scored after the break, and Kovács added a third in the 43rd minute: 3–0. The new champions could lift the Silver Ball, a forerunner of the Hungarian Cup. After BTC's appeals, the league title became final on 10 February 1904.`,
      },
      sources: [PH(12, 103, '-1'), MO(12, 160), MN(12, 194), SV(418), SV04(7), SV04(55), NAPLO],
    },
    card: { hu: `Bajnokság és Ezüstlabda`, en: `Title and Silver Ball` },
  },
];

ACTS.push({
  id: '1903', year: 1903, cover: 'tournament', scenes: SCENES_1903,
  coverPhoto: { src: 'photos/1903/champions-silverball.jpg',
    caption: { hu: `Az 1903-as bajnokcsapat az Ezüstlabdával, mögöttük a klub vezérkara Dr. Springer Ferenc elnökkel. Középen balról: Berán, Oláh, Gorszky, Bródy, Manglitz, Lissauer; elöl balról: Scheibel, Braun, Borbás, Pokorny, Kovács, Weisz.`, en: `The 1903 champions with the Silver Ball, the club's leaders behind them with president Dr Ferenc Springer. Middle row from left: Berán, Oláh, Gorszky, Bródy, Manglitz, Lissauer; front from left: Scheibel, Braun, Borbás, Pokorny, Kovács, Weisz.` },
    alt: { hu: `Csíkos mezes játékosok két sorban egy ezüst serleg körül, mögöttük cilinderes urak`, en: `Players in striped shirts in two rows around a silver trophy, top-hatted gentlemen behind them` } },
  num: { hu: `V. felvonás`, en: `Act V` },
  title: { hu: `Az első bajnoki cím`, en: `The First Title` },
  blurb: { hu: `Az FTC megtöri a BTC egyeduralmát – a pályán és a zöld asztalnál –, és elhódítja az Ezüstlabdát.`, en: `The FTC break BTC's grip on the title – on the pitch and at the green table – and win the Silver Ball.` },
  start: { members: 180, funds: 60, goodwill: 25 },
  end: {
    title: { hu: `Összesítés – 1903`, en: `The year in review – 1903` },
    lead: { hu: `Az első bajnoki cím éve: az FTC megtörte a BTC egyeduralmát, és első alkalommal elnyerte az Ezüstlabdát is.`, en: `The year of the first title: the FTC ended BTC's dominance and won the Silver Ball at the first attempt.` },
    facts: {
      hu: [
        `Bajnok az FTC: 14 mérkőzés, 10 győzelem, 1 döntetlen, 3 vereség, 62:12-es gólarány, 21 pont – két ponttal a BTC előtt.`,
        `Az FTC megnyerte a Polónyi Géza által kiírt Ezüstlabda első kiírását, amely a Magyar Kupa elődjének is felfogható.`,
        `A Challenge Cup 1902/03-as kiírásában az FTC bejutott a bécsi hármas döntőbe, ahol a harmadik helyen végzett.`,
        `Manglitz Ferenc az I. csapat kihagyhatatlan hátvédje és válogatott lett; atlétikában magyar bajnoki ezüstérmet nyert 1 mérföldes síkfutásban.`,
        `Elkészült a klub első teniszpályája az Üllői út 41. alatt; a tenisz lett az első sportág a klubban, amelyet hölgyek is űzhettek.`,
      ],
      en: [
        `The FTC were champions: 14 matches, 10 wins, 1 draw, 3 defeats, 62 goals for and 12 against, 21 points – two clear of BTC.`,
        `The FTC won the first Silver Ball, offered by Géza Polónyi and seen as a forerunner of the Hungarian Cup.`,
        `In the 1902/03 Challenge Cup the FTC reached the three-team final in Vienna and finished third.`,
        `Ferenc Manglitz became an automatic choice at full-back and an international; in athletics he won a Hungarian championship silver over one mile.`,
        `The club's first tennis court was built at Üllői út 41; tennis became the first sport at the club open to women.`,
      ],
    },
  },
});
})();
