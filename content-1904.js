// Napló 1904 – Act VI, based on "Új FTC Napló – Az 1904. év történései"
// (compiled by the Fradi Múzeum) and the sources it cites.
// Dialogue and choices are game fiction; reveals follow the diary.
(() => {
const NAPLO = { label: { hu: `Új FTC Napló – 1904 (Fradi Múzeum)`, en: `New FTC Diary – 1904 (Fradi Museum)` } };
const MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const mm = m => String(m).padStart(2, '0');
// part: optional volume suffix of the arcanum id, e.g. '_1' or '-1'
const ARC = (code, name) => (m, pg, part = '') => ({ label: `${name}, ${MON[m]} 1904, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/${code}_1904${code === 'AzUjsag' ? '-' : '_'}${mm(m)}${part}/?pg=${pg}&layout=s` });
const PN = ARC('PestiNaplo', 'Pesti Napló');
const BN = ARC('BudapestiNaplo', 'Budapesti Napló');
const HZ = ARC('Hazank', 'Hazánk');
const AU = ARC('AzUjsag', 'Az Újság');
const SV = pg => ({ label: `Sport-Világ, 1904, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1904/?pg=${pg}&layout=s` });
const NS = (date, pg) => ({ label: `Nemzeti Sport, ${date} 1904, p. ${pg}` });
const NS05 = pg => ({ label: `Nemzeti Sport, 1905, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/NemzetiSport_1905/?pg=${pg}&layout=s` });
const FTCN40 = { label: { hu: `FTC napló (Hungaricana), 40. o.`, en: `FTC diary (Hungaricana), p. 40` }, url: `https://library.hungaricana.hu/hu/view/FTCnaplo_1899/?pg=40&layout=s` };

const SCENES_1904 = [
  // 1 ── At last against BTC
  {
    id: 'y1904-btc', art: 'derby',
    clip: { src: 'photos/1904/btc-report.jpg', alt: { hu: `Újságkivágás: „FTC–BTC 2:0” – a bajnoki nyitány tudósítása az összeállításokkal`, en: `Newspaper cutting: "FTC–BTC 2:0" – report of the season opener with the line-ups` } },
    alt: { hu: `Rajz: zsúfolt lelátó a Millenáris versenypálya mellett`, en: `Drawing: a packed stand beside the Millenáris track` },
    date: { hu: `1904. február 21., vasárnap`, en: `Sunday, 21 February 1904` },
    title: { hu: `Végre a BTC ellen`, en: `At last against BTC` },
    body: {
      hu: [`Február 10-én végérvényessé vált az első bajnoki cím. Az új bajnokság a legnagyobb rangadóval kezdődik: FTC–BTC, az első három év bajnokcsapatai.`, `Az FTC története során még sosem győzte le a BTC-t, csak egy döntetlen jutott. Rendkívül sokan jöttek ki a Millenárisra. Rúgj gólt a jobb oldali kapuba!`],
      en: [`On 10 February the first league title became final. The new season opens with the biggest derby of all: FTC v BTC, the champions of the first three years.`, `The FTC have never beaten BTC – a single draw is all they have to show. A huge crowd has come to the Millenáris. Score in the goal on the right!`],
    },
    play: { type: 'match', opp: `Budapesti TC`, short: `BTC`, oppColor: '#a8323a', oppSpeed: 1.8, dur: 45 },
    reveal: {
      text: {
        hu: `Megtört a jég: az FTC 2:0-ra legyőzte a BTC-t – története során először. Az első gólt Lissauer szerezte a 20. percben, egy 25 méteres szép lövéssel, a második félidőben pedig Borbás egyedül lefutva növelte az előnyt. A bíró Ordódy Béla (BEAC) volt. Egy héttel később 13:0 lett a Fővárosi TC ellen: két mérkőzés, két győzelem, 15:0-s gólarány – parádés kezdés. A második csapatnak kevésbé ment: a Szövetségi-díj védőjétől, a BTC II-től kikapott.`,
        en: `The ice was broken: the FTC beat BTC 2–0 – for the first time in their history. Lissauer scored the first in the 20th minute with a fine 25-metre shot, and in the second half Borbás ran through alone to double the lead. The referee was Béla Ordódy (BEAC). A week later came 13–0 against Fővárosi TC: two matches, two wins, 15 goals to nil – a dazzling start. The second team fared worse, losing to BTC II, holders of the Federation Prize.`,
      },
      sources: [NS(`28 Feb`, `8–9`), SV(79), NAPLO],
    },
    card: { hu: `Az első győzelem a BTC ellen`, en: `First win over BTC` },
  },

  // 2 ── Telegrams and misprints (newspaper detective)
  {
    id: 'y1904-wac', art: 'documents',
    clip: { src: 'photos/1904/wac-correction.jpg', alt: { hu: `Újságkivágás: „A bécsi match” – Horváth Ferenc helyreigazítása: a WAC 2:1-re győzött, a második félidő 0:0`, en: `Newspaper cutting: "The Vienna match" – Ferenc Horváth's correction: WAC won 2–1, the second half 0–0` } },
    alt: { hu: `Rajz: távirati szalag és újságok egy szerkesztőségi asztalon`, en: `Drawing: telegraph tape and newspapers on an editor's desk` },
    date: { hu: `1904. március 20. – augusztus`, en: `20 March – August 1904` },
    title: { hu: `Hamis távirat`, en: `A false telegram` },
    body: {
      hu: [`Március 20-án az FTC Bécsben játszott a bécsi bajnok WAC ellen. A Sport-Világ csak egy hét múlva közölt tudósítást, aki nem akart várni, a hétközi lapokat vette meg.`, `Csakhogy nem mindegyik közölt jó adatot – és később sem. Derítsd ki, mi az igazság!`],
      en: [`On 20 March the FTC played the Vienna champions WAC in Vienna. Sport-Világ only printed its report a week later; anyone who couldn't wait bought the weekday papers.`, `But not all of them printed the right facts – then or later. Work out the truth!`],
    },
    play: {
      type: 'detective',
      items: [
        {
          printed: `WAC–FTC 5:0`, fixed: `2:1`,
          clue: { hu: `Két lap is „Bécsből táviratozott” súlyos vereséget közölt. Az FTC kapitánya, Horváth Ferenc mindkettőt helyreigazításra kötelezte.`, en: `Two papers printed a heavy defeat "telegraphed from Vienna". The FTC captain, Ferenc Horváth, made both of them print a correction.` },
          options: [
            { label: { hu: `2:1 a WAC-nak – minden gól az első félidőben esett`, en: `2–1 to WAC – all the goals came in the first half` }, ok: true },
            { label: { hu: `5:0 – a távirat nem téved`, en: `5–0 – the telegram can't be wrong` } },
            { label: { hu: `5:1 – csak egy gól maradt ki`, en: `5–1 – one goal was left out` } },
          ],
        },
        {
          printed: `Waizner Imre`, fixed: `Váczi (Waizner) Imre`,
          clue: { hu: `Az FTC fiatal mellúszója nyáron Siófokon ezen a néven nyert, Vöslauban viszont már Váczi Imreként.`, en: `The FTC's young breaststroke swimmer won at Siófok in the summer under this name – but at Vöslau as Imre Váczi.` },
          options: [
            { label: { hu: `Két különböző úszó`, en: `Two different swimmers` } },
            { label: { hu: `Ugyanaz az úszó, két néven`, en: `The same swimmer, under two names` }, ok: true },
            { label: { hu: `Egy MUE-versenyző`, en: `A MUE swimmer` } },
          ],
        },
        {
          printed: `Ujváry Ferenc`, fixed: `Ujváry István`,
          clue: { hu: `Augusztus 14., a BSC atlétikai versenye: az FTC sprintere a két rövid távon indult.`, en: `14 August, the BSC athletics meeting: the FTC sprinter ran in both short events.` },
          options: [
            { label: { hu: `Ujváry István – a cikk tévesen írta Ferencnek`, en: `István Ujváry – the article got his first name wrong` }, ok: true },
            { label: { hu: `Ujváry Ferenc, új tag`, en: `Ferenc Ujváry, a new member` } },
            { label: { hu: `Varga Ferenc, a magasugró`, en: `Ferenc Varga, the high jumper` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Bár kikapott, az FTC jó hírét keltette a magyar labdarúgásnak Bécsben. Két hétközi lap azonban a 2:1-es eredményből 5:0-t csinált, a tisztes küzdelemből súlyos vereséget. A Napló szerint aki táviratozott, valószínűleg nem nézte a meccset, inkább költött. Horváth Ferenc nem hagyta ennyiben: mindkét lap közölte a helyreigazítást – a WAC az első félidőben szerezte 2:1-es előnyét, a második 0:0 lett. Nyáron az úszók és atléták neveivel is akadt kavarodás.`,
        en: `Although they lost, the FTC did Hungarian football credit in Vienna. Two weekday papers, however, turned a 2–1 result into 5–0 – a creditable fight into a heavy defeat. As the Diary suggests, whoever sent the telegram probably hadn't watched the match but made it up. Ferenc Horváth didn't let it go: both papers printed a correction – WAC had taken their 2–1 lead in the first half, and the second ended 0–0. In the summer the names of swimmers and athletes caused confusion too.`,
      },
      sources: [SV(109), PN(3, 485), BN(3, 321), PN(3, 527), BN(3, 349), SV(305), NAPLO],
    },
    card: { hu: `5:0 helyett 2:1`, en: `2–1, not 5–0` },
  },

  // 3 ── The Silver Ball again
  {
    id: 'y1904-silverball', art: 'tournament',
    photo: { src: 'photos/1904/britannia-berlin.jpg',
      caption: { hu: `A Britannia Berlin–FTC barátságos meccs résztvevői, 1904. május 23. Elöl az FTC játékosai balról: Berán, Braun, Weisz, Pokorny, Oláh, Gorszky, Kovács, Borbás, Lissauer, Manglitz, Bródy.`, en: `The players of the Britannia Berlin v FTC friendly, 23 May 1904. In front, the FTC players from left: Berán, Braun, Weisz, Pokorny, Oláh, Gorszky, Kovács, Borbás, Lissauer, Manglitz, Bródy.` },
      alt: { hu: `Két csapat két sorban: elöl ülnek a csíkos mezes ferencvárosiak, mögöttük állnak a berliniek`, en: `Two teams in two rows: the FTC players in striped shirts seated in front, the Berlin players standing behind` } },
    alt: { hu: `Rajz: ezüst labda alakú vándordíj egy asztalon`, en: `Drawing: a silver ball-shaped challenge trophy on a table` },
    date: { hu: `1904. május 15., vasárnap`, en: `Sunday, 15 May 1904` },
    title: { hu: `Megvédeni az Ezüstlabdát`, en: `Defending the Silver Ball` },
    body: {
      hu: [`Április 10-én az addig pontveszteség nélküli MTK-t simán, 3:0-ra verte az FTC, május 12-én pedig egy pont előnnyel az élen zárta a tavaszt. A Sport-Világ szavazásán is a többség az FTC bajnoki címét várta.`, `Ma az Ezüstlabda döntője a Műegyetemi FC ellen, a Margitszigeten. A kiíró, Polónyi Géza is ott van.`],
      en: [`On 10 April the FTC beat previously unbeaten MTK 3–0 with ease, and on 12 May finished the spring top by one point. In a Sport-Világ readers' poll, most expected the FTC to win the title.`, `Today is the Silver Ball final against the Technical University FC, on Margaret Island. The trophy's donor, Géza Polónyi, is there too.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `A MFC három nap után revánsra éhes. Hogyan kezdjetek?`, en: `Three days on, the Technical University side are hungry for revenge. How do you start?` },
          options: [
            { label: { hu: `Rohamozzunk az első perctől`, en: `Attack from the first minute` }, eff: { goodwill: 2 },
              reply: { hu: `Izgalmas, fordulatos mérkőzés kezdődik – mindkét kapu forog veszélyben.`, en: `An exciting, end-to-end match begins – both goals are in danger.` } },
            { label: { hu: `Óvatosan, hiszen mi vagyunk a védők`, en: `Carefully – we're the holders` }, eff: { goodwill: 1 },
              reply: { hu: `Az egyetemiek bátran támadnak – nem lesz könnyű nap.`, en: `The students attack boldly – it won't be an easy afternoon.` } },
          ],
        },
        {
          prompt: { hu: `Nyolc nap múlva pünkösdhétfő: a hazánkban turnézó berlini bajnokcsapat az FTC-t is kihívja. Elfogadjuk?`, en: `Eight days later is Whit Monday: the touring Berlin champions challenge the FTC too. Do we accept?` },
          options: [
            { label: { hu: `Igen – az MTK után mi is mérkőzzünk meg velük`, en: `Yes – after MTK, we'll take them on too` }, eff: { goodwill: 2, funds: 5 },
              reply: { hu: `A közös csoportkép máig megvan.`, en: `The joint team photograph survives to this day.` } },
            { label: { hu: `Nem, a csapatnak pihennie kell`, en: `No, the team needs a rest` }, eff: {},
              reply: { hu: `Kár – ritkán jön német bajnok Budapestre.`, en: `A pity – German champions rarely come to Budapest.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Az elődöntőben az FTC a második félidőben győzte le a Postást, tavaszi egyetlen hazai legyőzőjét. A döntőt – a kiíró eredeti szándéka szerint ezúttal tavasszal – rendkívüli érdeklődés kísérte, és az FTC 3:2-re nyert a Műegyetemi FC ellen. A Ferencvárosi Torna Club így megvédte az Ezüstlabdát. Pünkösdhétfőn, az MTK után, az FTC is megmérkőzött a turnézó berlini bajnokcsapattal, a Britanniával.`,
        en: `In the semi-final the FTC beat Postás – the only side to beat them at home that spring – in the second half. The final, played in the spring this time as the donor had originally intended, drew enormous interest, and the FTC beat the Technical University FC 3–2. So the Ferencvárosi Torna Club kept the Silver Ball. On Whit Monday, after MTK, the FTC also took on the touring Berlin champions, Britannia.`,
      },
      sources: [SV(132), SV(157), AU(5, 256, '_1'), NS(`22 May`, `9–10`), NS(`29 May`, 11), NAPLO],
    },
    card: { hu: `Ezüstlabda másodszor`, en: `The Silver Ball again` },
  },

  // 4 ── Borbás and St. Louis
  {
    id: 'y1904-borbas', art: 'sprint',
    alt: { hu: `Rajz: futók a célegyenesben, egyikük mellel szakítja át a célszalagot`, en: `Drawing: runners on the home straight, one breasting the tape` },
    date: { hu: `1904. július 9–10.`, en: `9–10 July 1904` },
    title: { hu: `A balszélső, aki sprintelni kezdett`, en: `The winger who took up sprinting` },
    body: {
      hu: [`Olimpiai próbaverseny: a tét a kiküldetés az 1904-es St. Louis-i olimpiára. Három ferencvárosi indul, köztük Manglitz Ferenc és a gyorslábú balszélső, Borbás Gáspár.`, `Borbás különedzés nélkül áll rajthoz a sprinterek nagyágyúi ellen.`],
      en: [`An Olympic trial: the prize is a place on the team for the 1904 St. Louis Olympics. Three FTC athletes take part, including Ferenc Manglitz and the speedy left winger Gáspár Borbás.`, `Borbás lines up against the top sprinters without any special athletics training.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Első nap, 200 méter. Mit tanácsolsz Borbásnak?`, en: `Day one, 200 metres. What do you advise Borbás?` },
          options: [
            { label: { hu: `Fuss úgy, mintha a balszélen lódulnál meg!`, en: `Run as if you were bursting down the left wing!` }, eff: { goodwill: 2 },
              reply: { hu: `Nagy meglepetés: Borbás megnyeri a 200 métert!`, en: `A big surprise: Borbás wins the 200 metres!` } },
            { label: { hu: `Csak tapasztalatot szerezz`, en: `Just gain some experience` }, eff: {},
              reply: { hu: `Borbás bólint – aztán mindenkit lefut.`, en: `Borbás nods – then outruns everyone.` } },
          ],
        },
        {
          prompt: { hu: `Második nap, 100 méter döntő. Mező Béla és Schuberth Ernő is rajthoz áll. Ki nyer?`, en: `Day two, 100 metres final. Béla Mező and Ernő Schuberth are in it too. Who wins?` },
          options: [
            { label: { hu: `Mező Béla, a MAC sztárja`, en: `Béla Mező, MAC's star` }, retry: true,
              reply: { hu: `Ő csak második lett. A nap szenzációja valaki más volt – próbáld újra!`, en: `He only came second. The sensation of the day was someone else – try again!` } },
            { label: { hu: `Borbás Gáspár, mellel`, en: `Gáspár Borbás, by a chest` }, eff: { goodwill: 3, members: 5 },
              reply: { hu: `Mindkét nagyágyút megelőzi – ez a nap szenzációja.`, en: `He beats both of the big guns – the sensation of the day.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Borbás Gáspár az első napon nagy meglepetésre megnyerte a 200 métert, a második napon pedig 12 másodperccel a 100 métert is, mellel megelőzve Mező Bélát és Schuberth Ernőt – a tudósítás szerint ez volt a nap szenzációja. Július 14-én a MOB vezetői valóban javaslatba hozták kiküldetését – igaz, csak harmadsorban. Az utazás végül nem az anyagiak, hanem édesapja, id. dr. Borbás Gáspár miatt maradt el. Egy dolgot mégis bizonyított a nap: különedzés nélkül is méltó ellenfele volt a legjobb hazai sprintereknek.`,
        en: `On the first day Gáspár Borbás surprisingly won the 200 metres, and on the second he won the 100 metres too, in 12 seconds, beating Béla Mező and Ernő Schuberth by a chest – the sensation of the day, according to the report. On 14 July the Olympic committee did indeed put him forward for the trip – though only in the third tier. In the end the trip fell through not for lack of money but because of his father, Dr Gáspár Borbás senior. Still, the day proved that even without special training he was a match for Hungary's best sprinters.`,
      },
      sources: [NS(`17 Jul`, `3–4`), FTCN40, NAPLO],
    },
    card: { hu: `Sprintbajnok balszélső`, en: `The sprinting winger` },
  },

  // 5 ── Water polo
  {
    id: 'y1904-waterpolo', art: 'ball',
    alt: { hu: `Rajz: vízipólózók egy uszodában, labdával a víz felett`, en: `Drawing: water polo players in a pool, a ball above the water` },
    date: { hu: `1904. szeptember 3., szombat`, en: `Saturday, 3 September 1904` },
    title: { hu: `Labda a vízben`, en: `A ball in the water` },
    body: {
      hu: [`Áprilisban kiírták Magyarország első vízipóló-bajnokságát, és az FTC vezetői saját csapatot hoztak létre. Az atlétikai osztály vezetője, Balogh Hugó szinte a teljes labdarúgócsapatot is benevezte.`, `Ma az első mérkőzés a nagy esélyes Balaton Úszó Egylet ellen. Kiket állítasz a vízbe?`],
      en: [`In April Hungary's first water polo championship was announced, and the FTC's leaders formed a team of their own. The head of the athletics section, Hugó Balogh, entered almost the entire football team too.`, `Today is the first match, against the favourites, the Balaton Swimming Club. Who do you put in the water?`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          options: [
            { label: { hu: `Főleg úszókat – a víz nem a futballpálya`, en: `Mostly swimmers – the water isn't a football pitch` }, eff: { goodwill: 2 },
              reply: { hu: `Okos döntés – a labdarúgók közül csak Horn K. Lajos kerül a csapatba.`, en: `A wise choice – of the footballers, only Lajos K. Horn makes the team.` } },
            { label: { hu: `A labdarúgókat – ők tudnak bánni a labdával`, en: `The footballers – they know how to handle a ball` }, eff: { goodwill: -1 },
              reply: { hu: `A labdát ismerik – a vizet kevésbé.`, en: `They know the ball – the water rather less.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Nem borult a papírforma: a Balaton fölényes, 12:0-s győzelmet aratott, a ferencvárosiak mindössze kétszer dobtak kapura. Az FTC-ben a „vízi jártassággal” rendelkező úszók domináltak, a labdarúgók közül csak Horn K. Lajos játszott. Érdekesség: a Kistétény-Budafoki SC kapusa Pokorny József volt, az FTC válogatott középcsatára, aki külön engedéllyel védhetett lakóhelye csapatában. Szeptember 10-én az FTC félidőben 3:0-ra vezetett Kistétény ellen, mégis kikapott, és a négy csapat közül a negyedik helyen végzett.`,
        en: `There was no upset: Balaton won 12–0, and the FTC managed only two shots at goal. The FTC side was dominated by swimmers with "water experience"; of the footballers, only Lajos K. Horn played. A curiosity: the Kistétény-Budafok SC goalkeeper was József Pokorny, the FTC's international centre forward, allowed by special permission to keep goal for his home town. On 10 September the FTC led Kistétény 3–0 at half-time but still lost, and finished fourth of the four teams.`,
      },
      sources: [NS(`17 Apr`, 13), NS(`18 Sep`, 11), SV(340), NAPLO],
    },
    card: { hu: `Az első vízipólócsapat`, en: `The first water polo team` },
  },

  // 6 ── The autumn of scandal
  {
    id: 'y1904-scandal', art: 'rough',
    alt: { hu: `Rajz: dulakodó játékosok, a bíró közéjük lép`, en: `Drawing: players scuffling, the referee stepping in` },
    date: { hu: `1904. szeptember 11. – november 5.`, en: `11 September – 5 November 1904` },
    title: { hu: `Bombák és botrányok`, en: `Bombshells and scandals` },
    body: {
      hu: [`Egy héttel az őszi rajt előtt robban a kor legnagyobb átigazolási bombája: Borbás Gáspár a MAC-ba lép, pedig választmányi tag és a II. football-kapitány. Ősszel bajnokin nem is játszhat új csapatában.`, `Szeptember 18-án Oláh és Borbás nélkül jön a 33 FC. A végén elszabadulnak az indulatok.`],
      en: [`A week before the autumn season, the biggest transfer bombshell of the age: Gáspár Borbás joins MAC, although he is on the committee and second football captain. He can't even play league matches for his new club this autumn.`, `On 18 September, without Oláh and Borbás, the FTC face 33 FC. Near the end tempers boil over.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Kiss, a 33 FC játékosa és Bródy egymásnak esik. Mit teszel kapitányként?`, en: `Kiss of 33 FC and Bródy go for each other. What do you do as captain?` },
          options: [
            { label: { hu: `Azonnal szétválasztom őket`, en: `Separate them at once` }, eff: { goodwill: 2 },
              reply: { hu: `A bíró is közbelép – de a pálya körül a közönség már tombol.`, en: `The referee steps in too – but round the pitch the crowd is already in uproar.` } },
            { label: { hu: `Bródy majd elintézi`, en: `Bródy can handle himself` }, eff: { goodwill: -3 },
              reply: { hu: `Rossz ötlet: ebből lesz az ősz „futballbotránya”.`, en: `A bad idea: this becomes the autumn's "football scandal".` } },
          ],
        },
        {
          prompt: { hu: `Az MLSZ vizsgálatot indít. Hogyan áll ki a klub?`, en: `The federation opens an inquiry. How does the club respond?` },
          options: [
            { label: { hu: `Megvédjük a klub érdekeit, de a rendet is tiszteljük`, en: `Defend the club's interests, but respect order` }, eff: { goodwill: 2 },
              reply: { hu: `A futballosztály is foglalkozik az üggyel – hosszú hetek jönnek.`, en: `The football section takes up the case – long weeks lie ahead.` } },
            { label: { hu: `Mindent tagadunk`, en: `Deny everything` }, eff: { goodwill: -2 },
              reply: { hu: `A sajtó egésze a büntetést követeli – ez nem fog menni.`, en: `The whole press is demanding punishment – that won't work.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `A 33 FC 2:1-re nyert a Soroksári úton – hatalmas és fájdalmas meglepetés. A meccs végén Kiss és Bródy összeverekedett, a közönség egy része is a pályára tódult. Az MLSZ október 1-jén Bródy Sándort 1905. június 18-ig eltiltotta, és első alkalommal betiltotta az FTC pályáját. A 33 FC fellebbezett, de november 5-én a rendkívüli közgyűlés – igaz, egyetlen szavazattal – helybenhagyta az ítéletet. A Napló szerint ez bizony futballháború volt.`,
        en: `33 FC won 2–1 at Soroksári út – a huge and painful surprise. At the end Kiss and Bródy came to blows, and part of the crowd poured onto the pitch. On 1 October the federation banned Sándor Bródy until 18 June 1905 and, for the first time, closed the FTC's ground. 33 FC appealed, but on 5 November an extraordinary general meeting upheld the verdict – by a single vote. As the Diary puts it, this really was a football war.`,
      },
      sources: [SV(325), NS(`25 Sep`, 10), AU(9, 248, '_2'), NS(`9 Oct`, 14), HZ(10, 166), NS(`13 Nov`, 14), NAPLO],
    },
    card: { hu: `Futballháború`, en: `A football war` },
  },

  // 7 ── The last match
  {
    id: 'y1904-final', art: 'derby',
    photo: { src: 'photos/1904/second-team.jpg',
      caption: { hu: `Az FTC II. csapata abban az összeállításban, amelyben november 27-én a BTC II. ellen játszott – és megnyerte az 1904. évi Szövetségi-díjat. Középen Dobronyi Béla kapus; jobbra dr. Schneider Béla titkár, balra Horváth Ferenc.`, en: `The FTC second team in the line-up that played BTC II on 27 November – and won the 1904 Federation Prize. In the middle, goalkeeper Béla Dobronyi; on the right club secretary Dr Béla Schneider, on the left Ferenc Horváth.` },
      alt: { hu: `Csapatkép: játékosok három sorban, két oldalt és hátul kalapos urak`, en: `Team photo: players in three rows, with men in hats at the sides and behind` } },
    alt: { hu: `Rajz: telt házas Millenáris, a pályán két csapat`, en: `Drawing: a full Millenáris, two teams on the pitch` },
    date: { hu: `1904. november 27., vasárnap`, en: `Sunday, 27 November 1904` },
    title: { hu: `Egy pont hiányzott`, en: `One point short` },
    body: {
      hu: [`November 13-án mindenki bajnoknak hitte az FTC-t. Ám az MLSZ helyt adott az MTK óvásának – jogosulatlan játékos miatt megkapta a MAFC elleni meccs két pontját.`, `Az utolsó fordulóban, a BTC ellen legalább egy pont kell a bajnoki címhez. Manglitz késik, tíz emberrel kezdtek. Rúgj gólt a jobb oldali kapuba!`],
      en: [`On 13 November everyone thought the FTC were champions. But the federation upheld MTK's protest – an ineligible player gave them the two points from their match against MAFC.`, `In the last round, against BTC, the FTC need at least a point for the title. Manglitz is late, so they kick off with ten men. Score in the goal on the right!`],
    },
    play: { type: 'match', opp: `Budapesti TC`, short: `BTC`, oppColor: '#a8323a', oppSpeed: 1.8, dur: 45 },
    reveal: {
      text: {
        hu: `Nem sikerült: közel kétezer néző előtt a BTC 2:0-ra nyert, így – a zöld asztalnál is megsegítve – egy ponttal az MTK lett a bajnok. Az FTC vezetői a 33 FC elleni meccshez nyúltak vissza: Depold László jogosulatlan szereplését kifogásolták. Végül úgy döntöttek, hogy akinek igazolójegye van, biztosan játszhat – az ügy december 20-án zárult. Örömre is akadt ok: a II. csapat legyőzte a BTC II-t, és megnyerte az 1904. évi Szövetségi-díjat.`,
        en: `It wasn't to be: in front of nearly two thousand spectators BTC won 2–0, so – helped at the green table too – MTK were champions by a point. The FTC's leaders went back to the 33 FC match, objecting that László Depold had played without eligibility. In the end it was ruled that a player holding a registration card could certainly play – the case closed on 20 December. There was joy too: the second team beat BTC II and won the 1904 Federation Prize.`,
      },
      sources: [NS(`4 Dec`, `9–10`), NS(`4 Dec`, 13), NS05(12), { label: `Tempó Fradi – 1904: a Szövetségi-díjért`, url: `http://www.tempofradi.hu/1904-a-szovetsegi-dijert` }, NAPLO],
    },
    card: { hu: `Ezüst a zöld asztal után`, en: `Silver after the green table` },
  },
];

ACTS.push({
  id: '1904', year: 1904, cover: 'derby', scenes: SCENES_1904,
  coverPhoto: { src: 'photos/1904/team-autumn.jpg',
    caption: { hu: `Az FTC 1904 őszén. Hátul balról: Bródy (civilben), Berán, Fritz, Manglitz, Horváth Ferenc; középen: Weisz, Gorszky, Lissauer; elöl: Scheibel, Braun, Pokorny, Pákay, Kovács.`, en: `The FTC in autumn 1904. Back row from left: Bródy (in everyday clothes), Berán, Fritz, Manglitz, Ferenc Horváth; middle: Weisz, Gorszky, Lissauer; front: Scheibel, Braun, Pokorny, Pákay, Kovács.` },
    alt: { hu: `Csíkos mezes csapat három sorban egy rácsos kerítés előtt, mögöttük kalapos urak`, en: `A team in striped shirts in three rows in front of a lattice fence, men in hats behind them` } },
  num: { hu: `VI. felvonás`, en: `Act VI` },
  title: { hu: `A zöld asztal éve`, en: `The Year of the Green Table` },
  blurb: { hu: `Első győzelem a BTC ellen, újra Ezüstlabda, egy sprintercsoda és egy őszi futballháború – a bajnoki cím egy ponton múlik.`, en: `A first win over BTC, the Silver Ball again, a sprinting sensation and an autumn football war – the title comes down to a single point.` },
  start: { members: 200, funds: 70, goodwill: 28 },
  end: {
    title: { hu: `Összesítés – 1904`, en: `The year in review – 1904` },
    lead: { hu: `Az FTC megvédte az Ezüstlabdát, a bajnokságban azonban – a zöld asztalnál is eldőlt küzdelemben – egy ponttal az MTK mögött második lett.`, en: `The FTC kept the Silver Ball, but in a title race also settled at the green table they finished second, a point behind MTK.` },
    facts: {
      hu: [
        `Bajnoki 2. hely: 16 mérkőzés, 11 győzelem, 2 döntetlen, 3 vereség, 48:16-os gólarány, 24 pont – egy ponttal a bajnok MTK mögött.`,
        `Az FTC másodszor is megnyerte Polónyi Géza vándordíját, az Ezüstlabdát; a bajnokság gólkirálya Pokorny József lett 16 góllal.`,
        `A II. csapat megnyerte az 1904. évi Szövetségi-díjat.`,
        `Borbás Gáspár ezen a nyáron Magyarország egyik legjobb sprinterévé lépett elő; újjászerveződött az úszóélet, Váczi (Waizner) Imre, Erdős Miksa, Horváth Károly és Donáth Leó révén.`,
        `Megalakult a vízilabdacsapat, amely az első magyar bajnokságban a 4. helyen végzett; az Üllői úti teniszpályán ismét háziversenyt tartottak, hölgyek részvételével.`,
      ],
      en: [
        `Second in the league: 16 matches, 11 wins, 2 draws, 3 defeats, 48 goals for and 16 against, 24 points – one behind champions MTK.`,
        `The FTC won Géza Polónyi's Silver Ball for the second time; József Pokorny was the league's top scorer with 16 goals.`,
        `The second team won the 1904 Federation Prize.`,
        `That summer Gáspár Borbás became one of Hungary's best sprinters; swimming was revived, with Imre Váczi (Waizner), Miksa Erdős, Károly Horváth and Leó Donáth.`,
        `The water polo team was founded and finished 4th in the first Hungarian championship; the Üllői út tennis courts again hosted a members' tournament, with women taking part.`,
      ],
    },
  },
});
})();
