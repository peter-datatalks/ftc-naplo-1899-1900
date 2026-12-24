// Napló 1906 – Act VIII, based on "Új FTC Napló – Az 1906. év történései"
// (compiled by the Fradi Múzeum) and the sources it cites.
// Dialogue and choices are game fiction; reveals follow the diary.
(() => {
const NAPLO = { label: { hu: `Új FTC Napló – 1906 (Fradi Múzeum)`, en: `New FTC Diary – 1906 (Fradi Museum)` } };
const NS = pg => ({ label: `Nemzeti Sport, 1906, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/NemzetiSport_1906/?pg=${pg}&layout=s` });
const SV = pg => ({ label: `Sport-Világ, 1906, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1906/?pg=${pg}&layout=s` });
const AU443 = { label: `Az Újság, Feb 1906, p. 443`, url: `https://adt.arcanum.com/hu/view/AzUjsag_1906_02/?pg=443&layout=s` };
const SK27 = { label: `Sportkönyvek 653, p. 27`, url: `https://adt.arcanum.com/hu/view/Sportkonyvek_653/?pg=27&layout=s` };
const SK11 = { label: `Sportkönyvek 35, p. 11`, url: `https://adt.arcanum.com/hu/view/Sportkonyvek_035/?pg=11&layout=s` };
const PH330 = { label: `Pesti Hírlap, Mar 1906, p. 330`, url: `https://adt.arcanum.com/hu/view/PestiHirlap_1906_03-2/?pg=330&layout=s` };
const PN152 = { label: `Pesti Napló, May 1906, p. 152`, url: `https://adt.arcanum.com/hu/view/PestiNaplo_1906_05/?pg=152&layout=s` };
const AU179 = { label: `Az Újság, May 1906, p. 179`, url: `https://adt.arcanum.com/hu/view/AzUjsag_1906_05-1/?pg=179&layout=s` };
const PH114 = { label: `Pesti Hírlap, Aug 1906, p. 114`, url: `https://adt.arcanum.com/hu/view/PestiHirlap_1906_08/?pg=114&layout=s` };
const PH267 = { label: `Pesti Hírlap, Jun 1906, p. 267`, url: `https://adt.arcanum.com/hu/view/PestiHirlap_1906_06-2/?pg=267&layout=s` };
const FN59 = { label: `FTC Napló 1899, p. 59`, url: `https://library.hungaricana.hu/hu/view/FTCnaplo_1899/?pg=59&layout=s` };
const AU274 = { label: `Az Újság, Dec 1906, p. 274`, url: `https://adt.arcanum.com/hu/view/AzUjsag_1906_12-1/?pg=274&layout=s` };

const SCENES_1906 = [
  // 1 ── A sixteen-year-old debut
  {
    id: 'y1906-schlosser', art: 'recruit',
    alt: { hu: `Rajz: egy vékony fiatal játékos az öltöző sarkában`, en: `Drawing: a slight young player in the corner of a dressing room` },
    date: { hu: `1906. február 25., vasárnap`, en: `Sunday, 25 February 1906` },
    title: { hu: `„Minden gyümölcsnek érnie kell”`, en: `"Every fruit must ripen"` },
    body: {
      hu: [`Az MLSZ őszi-tavaszi bajnokságra tér át, így tavasszal az MTK elnöke, Brüll Alfréd ezüstserlegéért játszanak. Az első ellenfél a Postás – akit ekkor még mindenki az 1905. évi bajnoknak hisz.`, `A balösszekötő posztjára egy alig 16 éves úszó-futballista jelentkezik: Schlosser Imre.`],
      en: [`The federation is switching to an autumn–spring league, so in the spring the clubs play for a silver cup donated by MTK president Alfréd Brüll. The first opponents are Postás – whom everyone still believes to be the 1905 champions.`, `A barely 16-year-old swimmer-turned-footballer is in line for inside-left: Imre Schlosser.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Beállítod a fiatal Schlossert?`, en: `Do you pick young Schlosser?` },
          options: [
            { label: { hu: `Igen – a tehetségnek pálya kell`, en: `Yes – talent needs a pitch` }, eff: { goodwill: 1 },
              reply: { hu: `Schlosser pályára lép. A lapok szerint a csatársor ettől „gyengült”…`, en: `Schlosser plays. The papers say the forward line is "weaker" for it…` } },
            { label: { hu: `Inkább egy rutinos játékost`, en: `Better an experienced player` }, eff: {},
              reply: { hu: `A vezetők másképp döntenek: a fiatal Schlosser játszik.`, en: `The leaders decide otherwise: young Schlosser plays.` } },
          ],
        },
        {
          prompt: { hu: `1:0-s vereség. Schlosser az öltöző sarkában pityereg. Mit mondasz neki?`, en: `A 1–0 defeat. Schlosser is sobbing in a corner of the dressing room. What do you tell him?` },
          options: [
            { label: { hu: `„Ne sírj, fiam! Minden gyümölcsnek érnie kell.”`, en: `"Don't cry, son! Every fruit must ripen."` }, eff: { goodwill: 3 },
              reply: { hu: `Pontosan ezt mondta neki Malaky Mihály – Schlosser évtizedekkel később is emlékezett rá.`, en: `That is exactly what Mihály Malaky told him – Schlosser still remembered it decades later.` } },
            { label: { hu: `„Így nem lesz belőled futballista!”`, en: `"You'll never make a footballer like this!"` }, eff: { goodwill: -2 },
              reply: { hu: `Kemény szavak egy 16 évesnek. Szerencsére a vezetők türelmesebbek.`, en: `Harsh words for a 16-year-old. Luckily the leaders are more patient.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Az FTC 1:0-ra kikapott a Postástól, a korábban gólgazdag csatársor nem talált a kapuba. Schlosser önéletrajzi könyvében maga is elismerte, hogy rosszul játszott: lámpaláz gyötörte, gyönge fizikuma pedig nagy hátrány volt a robusztus postásokkal szemben. Malaky Mihály vigasztalta meg, majd visszaküldték a II. csapatba érni. Májusban újra elővették, és szépen játszott. Októberben Prágában már a válogatottban lépett pályára, novemberben az osztrákok ellen pedig második válogatott mérkőzésén első gólját is megszerezte.`,
        en: `The FTC lost 1–0 to Postás; the usually prolific forward line failed to score. In his autobiography Schlosser admitted he had played badly: he had stage fright, and his slight build was a big handicap against the robust Postás players. Mihály Malaky consoled him, and he was sent back to the second team to ripen. In May he was brought back and played well. In October he made his debut for the national team in Prague, and in November, against Austria, he scored his first international goal in only his second cap.`,
      },
      sources: [AU443, NS(133), SK27, SK11, NAPLO],
    },
    card: { hu: `Schlosser bemutatkozik`, en: `Schlosser's debut` },
  },

  // 2 ── Four defeats in one day
  {
    id: 'y1906-mtk', art: 'derby',
    clip: { src: 'photos/1906/mtk-report.jpg', alt: { hu: `Újságkivágás: „Magyar Testgyakorlók Köre – Ferencvárosi Torna Club 4:2 (félidő 3:1)”, alatta a II., III. és öregfiúcsapatok MTK-győzelmei`, en: `Newspaper cutting: "Magyar Testgyakorlók Köre v Ferencvárosi Torna Club 4–2 (half-time 3–1)", followed by MTK wins in the second-team, third-team and old boys' matches` } },
    alt: { hu: `Rajz: kék-fehér és zöld-fehér játékosok küzdenek a labdáért`, en: `Drawing: blue-and-white and green-and-white players battle for the ball` },
    date: { hu: `1906. március 25., vasárnap`, en: `Sunday, 25 March 1906` },
    title: { hu: `Négy meccs, egy nap`, en: `Four matches, one day` },
    body: {
      hu: [`Nagy FTC–MTK nap: délelőtt a Csömöri úton a III. csapatok és – először – az öregfiúk, délután a Millenárison a II. csapatok, végül az első csapatok a Brüll-serlegért.`, `A közönség egész napra hideg élelmet hoz. Két gondod is van.`],
      en: [`A big FTC v MTK day: in the morning at Csömöri út the third teams and – for the first time – the old boys; in the afternoon at the Millenáris the second teams, and finally the first teams, for the Brüll Cup.`, `The crowd brings a cold lunch for the whole day. You have two problems.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Két meghatározó játékosod beteg. Játszanak?`, en: `Two of your key players are ill. Do they play?` },
          options: [
            { label: { hu: `Igen – ez rangadó, kellenek`, en: `Yes – it's the big match, we need them` }, eff: { goodwill: 1 },
              reply: { hu: `Pályára lépnek – de nem az igaziak.`, en: `They play – but they aren't themselves.` } },
            { label: { hu: `Nem, a tartalékok jönnek`, en: `No, the reserves come in` }, eff: {},
              reply: { hu: `A vezetők mégis beállítják őket. Kapusod ráadásul rossz napot fog ki…`, en: `The leaders pick them anyway. And your goalkeeper is having a bad day…` } },
          ],
        },
        {
          prompt: { hu: `Az MTK „öregfiai” gyanúsan fiatalnak tűnnek. Mit teszel?`, en: `MTK's "old boys" look suspiciously young. What do you do?` },
          options: [
            { label: { hu: `A szövetséghez fordulunk, hogy rendezze a kérdést`, en: `We take it to the federation to settle the question` }, eff: { goodwill: 2 },
              reply: { hu: `A „vén” ferencvárosiak éppen ezt határozzák el.`, en: `That is exactly what the genuinely "old" Ferencváros players decide to do.` } },
            { label: { hu: `Mosolygunk rajta, ez csak egy barátságos meccs`, en: `We laugh it off – it's only a friendly` }, eff: { goodwill: 1 },
              reply: { hu: `Nagyvonalú – de a 4:0 után már kevésbé mulatságos.`, en: `Generous – but after a 4–0 it's less amusing.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Totális MTK-siker: mind a négy fronton a kék-fehérek győztek. Az első csapatok 4:2-re (félidő 3:1), a II. csapatok 2:0-ra, a III. csapatok és az öregfiúk 4:0-ra. Az MTK – bár már bajnok is volt – története során először győzte le az FTC első csapatát. Az FTC két meghatározó játékosa betegen játszott, a kapus rossz napot fogott ki; a II. csapatok meccsén a bíró sértegette a játékosokat, ezért feljelentették. A Napló szerint az ellenfelek az FTC-hez mérték magukat. Az őszi bajnokin az FTC 2:0-ra visszavágott.`,
        en: `A total MTK triumph: the blue-and-whites won on all four fronts. The first teams 4–2 (3–1 at half-time), the second teams 2–0, the third teams and the old boys 4–0. MTK – though already former champions – beat the FTC first team for the first time in their history. Two key FTC players had played while ill and the goalkeeper had a bad day; in the second-team match the referee insulted the players and was reported for it. As the Diary puts it, opponents measured themselves against the FTC. In the autumn league match the FTC took revenge, 2–0.`,
      },
      sources: [PH330, NS(196), NS(198), NS(621), NAPLO],
    },
    card: { hu: `Fekete vasárnap`, en: `A black Sunday` },
  },

  // 3 ── Which paper is right? (newspaper detective)
  {
    id: 'y1906-names', art: 'documents',
    alt: { hu: `Rajz: régi újságkivágások egy íróasztalon, nagyítóval`, en: `Drawing: old newspaper cuttings on a desk, with a magnifying glass` },
    date: { hu: `1906. május 6., vasárnap`, en: `Sunday, 6 May 1906` },
    title: { hu: `Melyik lapnak higgyünk?`, en: `Which paper do we believe?` },
    body: {
      hu: [`Az FTC II. sok gólt lő a 33 FC II. csapatának, hármat kap. De mennyit? Ahány újság, annyi eredmény.`, `Az év során másutt is akadt rejtély a lapokban. Derítsd ki, mi az igazság!`],
      en: [`FTC II score a lot of goals against 33 FC II and concede three. But how many? Every paper prints a different score.`, `There were other puzzles in the papers during the year. Work out the truth!`],
    },
    play: {
      type: 'detective',
      items: [
        {
          printed: `5:3 – 8:3 – 9:3 – 10:3`, fixed: `10:3`,
          clue: { hu: `Négy lap, négy eredmény ugyanarról a meccsről. A Napló úgy dönt: legyünk maximalisták!`, en: `Four papers, four scores for the same match. The Diary decides: let's be maximalists!` },
          options: [
            { label: { hu: `5:3 – az első tudósítás számít`, en: `5–3 – the first report counts` } },
            { label: { hu: `10:3 – a legtöbbet fogadjuk el`, en: `10–3 – we accept the highest` }, ok: true },
            { label: { hu: `8:3 – az átlag`, en: `8–3 – the average` } },
          ],
        },
        {
          printed: `Bosán emlékverseny`, fixed: `Berán emlékverseny`,
          clue: { hu: `Január 11., választmányi ülés. A verseny az előző évben elhunyt kiváló sportoló emlékére szól.`, en: `11 January, committee meeting. The event is in memory of the outstanding sportsman who died the year before.` },
          options: [
            { label: { hu: `Berán József emlékére – sajtóhiba`, en: `In memory of József Berán – a misprint` }, ok: true },
            { label: { hu: `Egy Bosán nevű mecénás díja`, en: `A prize from a patron called Bosán` } },
            { label: { hu: `Egy boszniai vendégcsapat tornája`, en: `A tournament for a Bosnian guest team` } },
          ],
        },
        {
          printed: `Hegedüs Jenő (FTC)`, fixed: `Hegedüs Jenő (Vándorkedv KE)`,
          clue: { hu: `Augusztus 5., kerékpárverseny a Millenárison. A verseny előtti és utáni hetekben is egy másik egylet tagjaként említik.`, en: `5 August, a cycle race at the Millenáris. In the weeks before and after he is listed as a member of another club.` },
          options: [
            { label: { hu: `Az FTC új kerékpárosa`, en: `The FTC's new cyclist` } },
            { label: { hu: `Ligeti Gyula álneve`, en: `Gyula Ligeti under another name` } },
            { label: { hu: `A Vándorkedv Kerékpár Egylet versenyzője`, en: `A rider from the Vándorkedv Cycling Club` }, ok: true },
          ],
        },
        {
          printed: `Olimpiai próbaverseny`, fixed: `Olimpiai próbaverseny – nem sajtóhiba!`,
          clue: { hu: `Április 5., Rudas-fürdő. 1906 tavaszán a sportvilág lázasan készül Athénba.`, en: `5 April, Rudas baths. In spring 1906 the sporting world is busy preparing for Athens.` },
          options: [
            { label: { hu: `Elírás, „országos” akart lenni`, en: `A slip – it should say "national"` } },
            { label: { hu: `Valódi olimpiai válogató az athéni játékokra`, en: `A genuine trial for the Athens Games` }, ok: true },
            { label: { hu: `Egy uszoda neve`, en: `The name of a swimming pool` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Május 6-án az FTC első csapata 8:0-ra verte a 33 FC-t, a II. csapat eredményét a lapok 5:3, 8:3, 9:3 és 10:3 arányban közölték – a Napló a legtöbbet, a 10:3-at fogadja el. A januári választmányi beszámoló „Bosán emlékversenye” valójában az előző évben elhunyt Berán József emlékverseny. Hegedüs Jenőt tévesen jelölték FTC-sportolónak. Az április 5-i olimpiai próbaverseny viszont tényleg az volt: 1906-ban Athénban rendeztek játékokat. Az FTC úszói három elsőséget szereztek, ami kettő lett, mert az elsőként célba érő Váczi Imrét kizárták.`,
        en: `On 6 May the FTC first team beat 33 FC 8–0; the papers gave the second team's score as 5–3, 8–3, 9–3 and 10–3 – the Diary accepts the highest, 10–3. The "Bosán memorial event" in the January committee report was really the memorial event for József Berán, who had died the previous year. Jenő Hegedüs was wrongly listed as an FTC rider. The Olympic trial on 5 April, however, was exactly that: in 1906 Games were held in Athens. The FTC swimmers won three events, which became two when Imre Váczi, first to finish, was disqualified.`,
      },
      sources: [NS(291), PN152, AU179, NS(26), PH114, SV(122), NS(218), NAPLO],
    },
    card: { hu: `Ahány lap, annyi gól`, en: `A score for every paper` },
  },

  // 4 ── The Silver Ball
  {
    id: 'y1906-silverball', art: 'ball',
    alt: { hu: `Rajz: ezüstlabda trófea egy posztóval borított asztalon`, en: `Drawing: a silver ball trophy on a cloth-covered table` },
    date: { hu: `1906. június 10., vasárnap`, en: `Sunday, 10 June 1906` },
    title: { hu: `Az Ezüstlabda harmadszor`, en: `The Silver Ball, third time` },
    body: {
      hu: [`A Margitszigeten az Ezüstlabda – Polónyi Géza igazságügy-miniszter vándordíja – döntőjét játsszák. Az FTC harmadik győzelméért indul, az ellenfél a Postás.`, `A meccs 1:1-gyel ér véget, a szabályok szerint újra kell játszani.`],
      en: [`On Margaret Island the Silver Ball final is played – the challenge trophy of Géza Polónyi, Minister of Justice. The FTC is going for its third win; the opponents are Postás.`, `The match ends 1–1, and under the rules it must be replayed.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `A nyári tilalmi idő miatt engedély kell az ismétléshez. Mit kérsz a szövetségtől?`, en: `Because of the summer close season, a replay needs permission. What do you ask the federation?` },
          options: [
            { label: { hu: `Engedélyt június 24-re`, en: `Permission for 24 June` }, eff: { goodwill: 1 },
              reply: { hu: `A szövetség egyhangúlag hozzájárul.`, en: `The federation agrees unanimously.` } },
            { label: { hu: `Halasszuk őszre`, en: `Let's put it off until autumn` }, eff: {},
              reply: { hu: `A rendezőbizottság nem akar várni – kitűzik június 24-re.`, en: `The organising committee doesn't want to wait – it's set for 24 June.` } },
          ],
        },
        {
          prompt: { hu: `Június 24., délután fél hat. A Postás nem jelenik meg. Két nappal korábban a szövetség elvette tőlük az 1905. évi bajnoki címet.`, en: `24 June, half past five. Postás don't turn up. Two days earlier the federation stripped them of the 1905 title.` },
          options: [
            { label: { hu: `Átvesszük a díjat – a szabály szabály`, en: `We accept the trophy – rules are rules` }, eff: { goodwill: 2, members: 3 },
              reply: { hu: `A díjat az FTC kapja meg.`, en: `The trophy goes to the FTC.` } },
            { label: { hu: `Felajánlunk egy új időpontot`, en: `We offer another date` }, eff: { goodwill: 1 },
              reply: { hu: `Sportszerű ajánlat – de a díjat a szabályok szerint így is az FTC kapja.`, en: `A sporting offer – but under the rules the trophy goes to the FTC anyway.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `A június 10-i döntőben az FTC a második félidőben jobb volt, de csatárai több jó helyzetet kihagytak: 1:1. Az MLSZ engedélyével június 24-re tűzték ki az új döntőt, ám a Postás nem állt ki, így az 1906. évi Ezüstlabda győztese a Ferencvárosi Torna Club lett. A Napló szerint a távolmaradás oka nyilván a sértődött düh volt. Ugyanezen a vasárnapon tartották a klub közgyűlését is: az elnök maradt, alelnök Kánitz Henrik és dr. Schneider Béla lett. A tavaszi Brüll-serlegben az FTC a 4. helyen végzett.`,
        en: `In the final on 10 June the FTC were the better side in the second half, but their forwards missed several good chances: 1–1. With the federation's permission a new final was set for 24 June, but Postás did not turn up, so the 1906 Silver Ball went to the Ferencvárosi Torna Club. As the Diary sees it, the absence was clearly down to wounded pride. The club's general meeting was held that same Sunday: the president stayed on, and Henrik Kánitz and Dr Béla Schneider became vice-presidents. In the spring Brüll Cup the FTC finished 4th.`,
      },
      sources: [NS(368), NS(371), PH267, NAPLO],
    },
    card: { hu: `Ezüstlabda játék nélkül`, en: `A Silver Ball by walkover` },
  },

  // 5 ── Manglitz, the first individual champion
  {
    id: 'y1906-manglitz', art: 'sprint',
    photo: { src: 'photos/1906/manglitz-walk.jpg',
      caption: { hu: `Manglitz Ferenc: 10 km gyaloglás, cél előtt (1906)`, en: `Ferenc Manglitz: 10 km walk, just before the finish (1906)` },
      alt: { hu: `Fehér trikós gyalogló egy országúton, körülötte kerékpárosok, nézők és egy lovaskocsi`, en: `A walker in a white vest on a country road, surrounded by cyclists, spectators and a horse-drawn carriage` } },
    alt: { hu: `Rajz: gyalogló atléta egy poros országúton`, en: `Drawing: a race walker on a dusty road` },
    date: { hu: `1906. szeptember 8., szombat`, en: `Saturday, 8 September 1906` },
    title: { hu: `Az első egyéni bajnoki cím`, en: `The first individual title` },
    body: {
      hu: [`Manglitz Ferenc, az FTC hátvédje, ezen a nyáron szinte minden gyaloglóversenyt megnyert, ahol elindult – Brünnben még Morvaország és Szilézia bajnokságát is.`, `Most Aradon, a Magyarország-bajnokságon áll rajthoz: a táv 30 kilométer.`],
      en: [`Ferenc Manglitz, the FTC full-back, has won almost every walking race he entered this summer – in Brno he even took the championship of Moravia and Silesia.`, `Now he lines up in Arad for the Hungarian championship: the distance is 30 kilometres.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Milyen taktikát javasolsz?`, en: `What tactics do you suggest?` },
          options: [
            { label: { hu: `Erős tempó az elejétől, hadd szakadjanak le!`, en: `A hard pace from the start – let them drop off!` }, eff: { goodwill: 1 },
              reply: { hu: `Manglitz így is tesz – az első 10 km-en olyan iramot diktál, hogy a végén már alig bírja.`, en: `Manglitz does just that – he sets such a pace over the first 10 km that he is struggling by the end.` } },
            { label: { hu: `Egyenletes tempó, a hajrá a végére`, en: `An even pace, with a finish at the end` }, eff: { goodwill: 2 },
              reply: { hu: `A szakíró is ezt ajánlaná – de Manglitz a saját fejével gondolkodik.`, en: `That's what the expert would recommend – but Manglitz has his own ideas.` } },
          ],
        },
        {
          prompt: { hu: `Mekkora előnnyel nyer Manglitz?`, en: `By how much does Manglitz win?` },
          options: [
            { label: { hu: `Néhány másodperccel, célfotóval`, en: `By a few seconds, in a photo finish` }, retry: true,
              reply: { hu: `Közel sem volt ilyen szoros. Próbáld újra!`, en: `It was nowhere near that close. Try again!` } },
            { label: { hu: `Csaknem 36 perccel`, en: `By almost 36 minutes` }, eff: { members: 5, goodwill: 2 },
              reply: { hu: `Így van: 3 óra 18 perc 10,6 mp, a második csaknem 36 perccel később ért célba.`, en: `Correct: 3 hours 18 minutes 10.6 seconds; the runner-up finished almost 36 minutes later.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Sporttörténelmi nap: megszületett az FTC első egyéni magyar bajnoki címe. Manglitz Ferenc a 30 km-es gyaloglást 3 óra 18 perc 10,6 másodperccel, csaknem 36 perc előnnyel nyerte. A tudósító mégis elégedetlen volt: az eredményt gyengének tartotta, a taktikát elhibázottnak, mert Manglitz az első 10 km-en túl erős tempót diktált. Augusztusban az FTC 20 km-es versenyén új rekorddal győzött – és délután még súlyt is lökött, diszkoszt is vetett. Októberben Prágában a válogatottban is pályára lépett.`,
        en: `A historic day: the FTC's first individual Hungarian championship. Ferenc Manglitz won the 30 km walk in 3 hours 18 minutes 10.6 seconds, almost 36 minutes clear. Yet the reporter was not satisfied: he thought the time weak and the tactics wrong, because Manglitz had set too hard a pace over the first 10 km. In August he had won the FTC's 20 km race in record time – and in the afternoon put the shot and threw the discus too. In October he played for the national team in Prague.`,
      },
      sources: [NS(538), FN59, NS(509), NS(511), NAPLO],
    },
    card: { hu: `Manglitz, a bajnok`, en: `Manglitz the champion` },
  },

  // 6 ── The Diana Prize in Vienna
  {
    id: 'y1906-diana', art: 'documents',
    photo: { src: 'photos/1906/diana-team.jpg',
      caption: { hu: `A Diana-díjban győztes csapat. A Napló szerint a díjat Váczi Imre, Donáth Leó, Olasz Andor és Tóbiás Zoltán nyerte.`, en: `The team that won the Diana Prize. According to the Diary the prize was won by Imre Váczi, Leó Donáth, Andor Olasz and Zoltán Tóbiás.` },
      alt: { hu: `Négy úszó trikóban egy asztal mellett, amelyen a díj áll`, en: `Four swimmers in costumes beside a table with the trophy on it` } },
    alt: { hu: `Rajz: úszók a rajtkövön`, en: `Drawing: swimmers on the starting blocks` },
    date: { hu: `1906. november 18., vasárnap`, en: `Sunday, 18 November 1906` },
    title: { hu: `Sportszerűség osztrák módra`, en: `Sportsmanship, Austrian style` },
    body: {
      hu: [`Egy éve a bécsi rendezők menet közben módosították a szabályokat, és a mieink elestek a Diana-díjtól. Az úszók most újra Bécsbe utaznak, hogy végre hazahozzák.`, `A díj csapatdíj, az egyéni számok eredményei alapján adják.`],
      en: [`A year ago the Viennese organisers changed the rules mid-competition, and our swimmers were denied the Diana Prize. Now they are off to Vienna again to bring it home at last.`, `It is a team prize, awarded on the results of the individual events.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Kiket viszel Bécsbe?`, en: `Whom do you take to Vienna?` },
          options: [
            { label: { hu: `A legjobbakat: Váczit, Donáthot, Olaszt és Tóbiást`, en: `The best: Váczi, Donáth, Olasz and Tóbiás` }, eff: { goodwill: 2 },
              reply: { hu: `Erős csapat – és a junior hátúszásra a fiatal Nagy Józsefet is viszitek.`, en: `A strong team – and you take young József Nagy for the junior backstroke too.` } },
            { label: { hu: `Csak Váczit, ő úgyis mindent megnyer`, en: `Just Váczi – he wins everything anyway` }, retry: true,
              reply: { hu: `Csapatdíjról van szó, egy ember kevés hozzá. Próbáld újra!`, en: `It's a team prize – one man isn't enough. Try again!` } },
          ],
        },
        {
          prompt: { hu: `December 2., Bécs: Kankovszky Artúr megnyeri a búvárúszást, de célba érés után újra a víz alá merül. A rendezők „kimentik”, és kizárják. Mit teszel?`, en: `2 December, Vienna: Artúr Kankovszky wins the underwater swim, but after finishing he dives under again. The organisers "rescue" him and disqualify him. What do you do?` },
          options: [
            { label: { hu: `A szövetségen keresztül tiltakozunk`, en: `We protest through the federation` }, eff: { goodwill: 2 },
              reply: { hu: `A magyar úszók összezárnak, a szövetség bojkottal fenyeget.`, en: `The Hungarian swimmers close ranks, and their federation threatens a boycott.` } },
            { label: { hu: `Lenyeljük, és hazautazunk`, en: `We swallow it and go home` }, eff: { goodwill: -1 },
              reply: { hu: `A felháborodás így is akkora, hogy a kizárást visszavonják – egyelőre.`, en: `The outcry is so great that the disqualification is withdrawn anyway – for now.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `November 18-án a cél teljesült: Váczi Imre, Donáth Leó, Olasz Andor és Tóbiás Zoltán megnyerte a Diana-díjat, a junior hátúszást pedig Nagy József nyerte. Két héttel később az Eugene Wolf-díjért Donáth Leó megnyerte a számát, Kankovszky Artúr pedig a búvárúszást – a célba érés utáni merülése miatt azonban „kimentették” és kizárták. A felháborodásra visszavonták, a MASZ bojkottal fenyegetett, az osztrák szövetség mégis úgy döntött, hogy „nem bizonyítható be minden kétséget kizárólag” a segítség. Az FTC elsőségét nem igazolták, a díjat nem adták ki, 1907-ben pedig a nevezését sem fogadták el.`,
        en: `On 18 November the goal was achieved: Imre Váczi, Leó Donáth, Andor Olasz and Zoltán Tóbiás won the Diana Prize, and József Nagy won the junior backstroke. Two weeks later, for the Eugene Wolf Prize, Leó Donáth won his event and Artúr Kankovszky the underwater swim – but because he dived again after finishing he was "rescued" and disqualified. After an outcry this was withdrawn, and the Hungarian federation threatened a boycott, yet the Austrian federation ruled that it could not be proven beyond all doubt that Kankovszky had needed outside help – and still the FTC's win was not confirmed, the prize was not awarded, and in 1907 the club's entry was refused.`,
      },
      sources: [NS(699), NS(690), NS(727), NS(731), NS(728), NAPLO],
    },
    card: { hu: `A Diana-díj`, en: `The Diana Prize` },
  },

  // 7 ── BTC beaten
  {
    id: 'y1906-btc', art: 'rough',
    clip: { src: 'photos/1906/btc-report.jpg', alt: { hu: `Újságkivágás: „FTC.–BTC. 4:1” – a mérkőzés tudósítása állandó esőben, a csapatok összeállításával`, en: `Newspaper cutting: "FTC v BTC 4–1" – report of the match played in constant rain, with the line-ups` } },
    alt: { hu: `Rajz: játékosok sáros, esős pályán`, en: `Drawing: players on a muddy pitch in the rain` },
    date: { hu: `1906. december 9., vasárnap`, en: `Sunday, 9 December 1906` },
    title: { hu: `Ki a legjobb csapat?`, en: `Who is the best team?` },
    body: {
      hu: [`Az FTC 100 százalékos teljesítménnyel, a tabella élén telel – az utolsó őszi meccsen 15:0-ra verte a Typographiát. A bajnokságban nem induló BTC viszont minden élcsapatot megvert, és magát tartja a legjobbnak.`, `Állandó esőben, felázott pályán kezdődik a mérkőzés a Millenárison. Te irányítod a fehér-zöld játékost: rúgj gólt a jobb oldali kapuba!`],
      en: [`The FTC spends the winter top of the table with a perfect record – they beat Typographia 15–0 in the last autumn match. But BTC, who have stayed out of the league, have beaten every top club and consider themselves the best.`, `The match kicks off at the Millenáris in constant rain on a waterlogged pitch. You control the white-green player: score in the goal on the right!`],
    },
    play: { type: 'match', opp: `Budapesti TC`, short: `BTC`, oppColor: '#b0262c', oppSpeed: 1.8, dur: 45 },
    reveal: {
      text: {
        hu: `Csattanós válasz: az FTC 4:1-re biztosan legyőzte a BTC-t, mintegy 1500 néző előtt. A ferencvárosiak a nehéz talajon is jól kezelték a labdát; a csatársor legjobbja Koródy volt, a védelemben Rumbold tűnt ki. A Nemzeti Sport nem kímélte a magát legjobbnak nevező, de a bajnokságot szabotáló BTC-t. Este ünnepi lakoma következett: dr. Springer Ferenc emlékérmet adott át a válogatott Manglitznak, Gorszkynak, Bródynak és Schlossernek, a kiállításon pedig Manglitz egymaga 20 tiszteletdíjat és 150 érmet mutatott be.`,
        en: `An emphatic answer: the FTC beat BTC 4–1, in front of about 1,500 spectators. The Ferencváros players handled the ball well even on the heavy ground; the best forward was Koródy, and Rumbold stood out in defence. Nemzeti Sport did not spare BTC, who called themselves the best yet sabotaged the championship. That evening came a celebration dinner: Dr Ferenc Springer presented commemorative medals to the internationals Manglitz, Gorszky, Bródy and Schlosser, and at an exhibition Manglitz alone displayed 20 trophies and 150 medals.`,
      },
      sources: [NS(742), AU274, NS(740), NS(698), NAPLO],
    },
    card: { hu: `4:1 a BTC ellen`, en: `4–1 against BTC` },
  },
];

ACTS.push({
  id: '1906', year: 1906, cover: 'ball', scenes: SCENES_1906,
  coverPhoto: { src: 'photos/1906/team-slavia.jpg',
    caption: { hu: `Ferencvárosi TC – Slavia, 1906. szeptember. Elöl az FTC játékosai, balról: Dobronyi, Koródy, Gorszky, Rumbold, Weinber, Bródy, Halász, Weisz, Schlosser, mögötte Pákay és Kovács.`, en: `Ferencvárosi TC v Slavia, September 1906. In front, the FTC players, from the left: Dobronyi, Koródy, Gorszky, Rumbold, Weinber, Bródy, Halász, Weisz, Schlosser, with Pákay and Kovács behind.` },
    alt: { hu: `Közös csapatkép: elöl ülő és térdelő játékosok csíkos sportszárban, mögöttük csillagos mezes cseh játékosok és kalapos urak`, en: `Joint team photo: players sitting and kneeling at the front in striped socks, with Czech players in star-badged shirts and men in hats behind them` } },
  num: { hu: `VIII. felvonás`, en: `Act VIII` },
  title: { hu: `Az ifjú Schlosser éve`, en: `The Year of Young Schlosser` },
  blurb: { hu: `Egy 16 éves bemutatkozik, Manglitz bajnok lesz, az Ezüstlabda harmadszor – és a BTC is térdre kényszerül.`, en: `A 16-year-old makes his debut, Manglitz becomes champion, a third Silver Ball – and even BTC are brought to their knees.` },
  start: { members: 230, funds: 100, goodwill: 32 },
  end: {
    title: { hu: `Összesítés – 1906`, en: `The year in review – 1906` },
    lead: { hu: `Átmeneti év a labdarúgásban, mégis tele sikerrel: Ezüstlabda, veretlen ősz, az első egyéni bajnoki cím és egy fiatal tehetség, akiről még sokat hallunk.`, en: `A transitional year for football, yet full of success: the Silver Ball, an unbeaten autumn, the first individual title, and a young talent we will hear much more about.` },
    facts: {
      hu: [
        `Az FTC sportolói az év során 52 első, 42 második és 19 harmadik helyet szereztek; ebből 9 győzelem nemzetközi versenyen született.`,
        `A labdarúgók megnyerték az Ezüstlabdát, a Brüll-serlegben 4. helyen végeztek, az 1906/07-es bajnokság őszi idényét pedig 100 százalékkal, az élen zárták.`,
        `Manglitz Ferenc a 30 km-es gyaloglásban megszerezte a klub első egyéni magyar bajnoki címét.`,
        `Októberben Prágában Manglitz Ferenc és Schlosser Imre játszott a válogatottban, novemberben az osztrákok ellen már négy ferencvárosi volt a győztes csapatban.`,
        `Az úszók megnyerték a bécsi Diana-díjat; a MUE decemberi versenyén 16 számból 9-et nyertek. A vízilabdacsapat tudatosan kihagyta a bajnokságot, a vívók december 29-én tartották első estélyüket.`,
      ],
      en: [
        `The FTC's sportsmen won 52 firsts, 42 seconds and 19 thirds during the year; 9 of those wins came in international events.`,
        `The footballers won the Silver Ball, finished 4th in the Brüll Cup, and ended the autumn half of the 1906/07 league top of the table with a perfect record.`,
        `Ferenc Manglitz won the club's first individual Hungarian title, in the 30 km walk.`,
        `Imre Schlosser and Ferenc Manglitz played for Hungary in Prague in October; in November four Ferencváros players were in the side that beat Austria.`,
        `The swimmers won the Diana Prize in Vienna and took 9 of 16 events at the MUE gala in December. The water polo team deliberately sat out the championship, and the fencers held their first evening display on 29 December.`,
      ],
    },
  },
});
})();
