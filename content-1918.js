// Napló 1918 – Act XX, based on "Új FTC Napló – Az 1918. év történései"
// (compiled by the Fradi Múzeum) and the sources it cites.
// Dialogue and choices are game fiction; reveals follow the diary.
(() => {
const NAPLO = { label: { hu: `Új FTC Napló – 1918 (Fradi Múzeum)`, en: `New FTC Diary – 1918 (Fradi Museum)` } };
const A = (paper, label, pg) => ({ label: `${label}, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/${paper}/?pg=${pg}&layout=s` });
const SH1 = pg => A('Sporthirlap_1918_1', 'Sporthírlap, 1918/1', pg);
const SH2 = pg => A('Sporthirlap_1918_2', 'Sporthírlap, 1918/2', pg);

const SCENES_1918 = [
  // 1 ── Expelled
  {
    id: 'y1918-expelled', art: 'federation',
    alt: { hu: `Rajz: vezetők egy zöld posztós asztal körül`, en: `Drawing: officials round a green baize table` },
    date: { hu: `1918. február 10., vasárnap`, en: `Sunday, 10 February 1918` },
    title: { hu: `Kizárva`, en: `Expelled` },
    body: {
      hu: [`Január 28-án az MLSZ kizárta az FTC-t a bajnokságból, az 1917/18-as idényben elért eredményeit pedig megsemmisítette. A klub a belügyminiszterhez fellebbezett.`, `Ma délelőtt a játékosok küldöttsége Weisz Ferenc vezetésével felkeresi dr. Springer Ferenc elnököt: teremtsenek békét!`],
      en: [`On 28 January the federation expelled the FTC from the championship and annulled its results in the 1917/18 season. The club appealed to the Minister of the Interior.`, `This morning a players' delegation led by Ferenc Weisz calls on the president, Dr Ferenc Springer: make peace!`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Mit válaszolsz a játékosoknak?`, en: `What do you tell the players?` },
          options: [
            { label: { hu: `Elmondom, mit tárgyaltam eddig, és támogatom, ha ők is tárgyalnak`, en: `I tell them what I've negotiated so far, and back them if they want to talk too` }, eff: { goodwill: 2 },
              reply: { hu: `A játékosok még aznap este tárgyalnak – délután pedig nagy küzdelemben legyőzik a BAK-ot egy edzőmeccsen.`, en: `The players hold talks that very evening – and in the afternoon they beat BAK in a hard-fought practice match.` } },
            { label: { hu: `Ez a vezetők dolga, nem a játékosoké`, en: `That's for the officials, not the players` }, eff: { goodwill: -1 },
              reply: { hu: `A játékosok csalódottan távoznak – pedig ők csak futballozni szeretnének.`, en: `The players leave disappointed – all they want is to play football.` } },
          ],
        },
        {
          prompt: { hu: `Február 14., újabb tárgyalás: az MTK azt kéri, hogy az FTC kérjen előbb bocsánatot. Mit javasolsz?`, en: `14 February, more talks: MTK wants the FTC to apologise first. What do you propose?` },
          options: [
            { label: { hu: `Fejezzük ki egyszerre, közösen a sajnálkozásunkat`, en: `Let's both express our regret, together and at the same time` }, eff: { goodwill: 1 },
              reply: { hu: `Ez az FTC javaslata – de az MTK nem fogadja el.`, en: `That's the FTC's proposal – but MTK won't accept it.` } },
            { label: { hu: `Kérjünk mi bocsánatot elsőként`, en: `We apologise first` }, eff: { goodwill: -1, members: -3 },
              reply: { hu: `A klub tagsága ezt nehezen nyelné le. Az FTC végül nem ezt javasolja.`, en: `The membership would find that hard to swallow. In the end it isn't what the FTC proposes.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `A február 14-i tárgyaláson a felek nem fogadták el egymás javaslatát. Február 19-én dr. Springer Ferencet beszéd közben agyvérzés érte; hosszú lábadozás következett. Az FTC csak barátságos meccseket játszhatott azokkal, akik éppen ráértek. Március 21-én kiderült, hogy a korábbi szövetséges egyesületek már nem akarnak szembeszállni az MLSZ-szel – az FTC egyedül maradt. Másnap Malaky Mihály az MLSZ tanácsülésén kinyilvánította a klub békekészségét, ami szenzációként hatott.`,
        en: `At the talks on 14 February neither side accepted the other's proposal. On 19 February Dr Ferenc Springer suffered a stroke while giving a speech; a long recovery followed. The FTC could only play friendlies against whoever happened to be free. On 21 March it emerged that the clubs that had once backed the FTC no longer wanted to fight the federation – the FTC was on its own. The next day Mihály Malaky declared the club's readiness for peace at the federation's council meeting, which caused a sensation.`,
      },
      sources: [A('PestiHirlap_1918_01', 'Pesti Hírlap, Jan 1918', 255), SH1(26), SH1(31), A('PestiHirlap_1918_02', 'Pesti Hírlap, Feb 1918', 185), SH1(62), NAPLO],
    },
    card: { hu: `Kizárás`, en: `Expulsion` },
  },

  // 2 ── The peace document
  {
    id: 'y1918-peace', art: 'signatures',
    clip: { src: 'photos/1918/peace-document.jpg', alt: { hu: `Újságkivágás: az FTC és az MTK békenyilatkozata, „Budapest, 1918 április 4.”, a két egyesület vezetőinek aláírásával`, en: `Newspaper cutting: the FTC–MTK peace declaration, "Budapest, 4 April 1918", signed by the leaders of both clubs` } },
    alt: { hu: `Rajz: tollal aláírt okmány az asztalon`, en: `Drawing: a document signed in ink on a desk` },
    date: { hu: `1918. április 4., csütörtök`, en: `Thursday, 4 April 1918` },
    title: { hu: `A békeokmány`, en: `The peace document` },
    body: {
      hu: [`Húsvétkor az FTC saját serlegért rendezett mérkőzéseket; április 1-jén a BAK ellen 1:0-val megnyerte. Április 3-án zárt ajtók mögött, az MLSZ vezetőinek közvetítésével újra leült egymással az FTC és az MTK.`, `Ma mindkét választmány elfogadja a békeokmányt. Mi áll benne?`],
      en: [`At Easter the FTC staged matches for a cup of its own, winning it 1–0 against BAK on 1 April. On 3 April, behind closed doors and with the federation's leaders as mediators, the FTC and MTK sat down together again.`, `Today both committees approve the peace document. What does it say?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Csak az FTC kér bocsánatot`, en: `Only the FTC apologises` }, retry: true,
            reply: { hu: `Nem – éppen ezen akadtak el a februári tárgyalások. Próbáld újra!`, en: `No – that was exactly what sank the talks in February. Try again!` } },
          { label: { hu: `Mindkét klub visszavonja korábbi határozatát, és sajnálkozását fejezi ki`, en: `Both clubs withdraw their earlier decisions and express their regret` }, eff: { goodwill: 3, members: 5 },
            reply: { hu: `Így van – kölcsönösen, egyenrangú felekként.`, en: `That's right – mutually, as equals.` } },
          { label: { hu: `Az MTK kártérítést fizet`, en: `MTK pays compensation` }, retry: true,
            reply: { hu: `Pénzről szó sincs benne. Próbáld újra!`, en: `There's no mention of money. Try again!` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `Az FTC hatályon kívül helyezte az 1917. január 30-i határozatát az MTK-val való sportkapcsolat megszakításáról, visszavonta a meccslemondó beadványát, és sajnálkozását fejezte ki. Az MTK ugyanígy visszavonta 1917. február 2-i határozatát. A két egyesület vállalta, hogy keresi a zavartalan együttműködés módját. Április 5-én az MLSZ hatályon kívül helyezte az FTC kizárását, és megszűnt az MTK által indított sajtóper is. A sportbéke minden sportágra kiterjedt.`,
        en: `The FTC rescinded its decision of 30 January 1917 to break off sporting relations with MTK, withdrew its letter calling off the match, and expressed its regret. MTK likewise rescinded its decision of 2 February 1917. The two clubs undertook to find ways of working together without friction. On 5 April the federation annulled the FTC's expulsion, and the libel case brought by MTK was dropped too. The sporting peace extended to every sport.`,
      },
      sources: [SH1(78), SH1(79), A('PestiHirlap_1918_04', 'Pesti Hírlap, Apr 1918', 70), A('AzUjsag_1918_04', 'Az Újság, Apr 1918', 9), NAPLO],
    },
    card: { hu: `Béke az MTK-val`, en: `Peace with MTK` },
  },

  // 3 ── FTC v MTK before 20,000
  {
    id: 'y1918-mtk', art: 'derby',
    alt: { hu: `Rajz: zsúfolt lelátó egy rangadón`, en: `Drawing: a packed stand at a big match` },
    date: { hu: `1918. május 5., vasárnap`, en: `Sunday, 5 May 1918` },
    title: { hu: `Húszezren az Üllői úton`, en: `Twenty thousand at Üllői út` },
    body: {
      hu: [`Április 21-én az FTC újra bajnokit játszhatott: ezrek előtt 3:0-ra verte a Kispestet. Két nappal korábban hazatért az orosz hadifogságból Pataky Mihály, a békeidők nagyszerű középcsatára.`, `Most 20 000 néző várja az FTC–MTK-t. A második félidőben köveket dobálnak a pályára. Mit teszel?`],
      en: [`On 21 April the FTC was allowed to play a league match again, beating Kispest 3–0 in front of thousands. Two days earlier Mihály Pataky, the great peacetime centre-forward, had come home from captivity in Russia.`, `Now 20,000 are waiting for FTC v MTK. In the second half stones are thrown onto the pitch. What do you do?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Rendezőket küldök a dobálók közé, és csitítom a közönséget`, en: `Send stewards among the throwers and try to calm the crowd` }, eff: { goodwill: 1 },
            reply: { hu: `Néhány éretlen suhanc viszont nem hallgat senkire.`, en: `But a handful of foolish youths won't listen to anyone.` } },
          { label: { hu: `Hagyom – a bíró dolga`, en: `Leave it – that's the referee's job` }, eff: { goodwill: -2 },
            reply: { hu: `A bíró a játékosok testi épségét félti…`, en: `The referee fears for the players' safety…` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `Mindkét klub presztízskérdést csinált a mérkőzésből, és az MTK-nak sikerült jobban: 3:0-ra nyert. A bíró négy perccel korábban lefújta a meccset, mert féltette a játékosok testi épségét – néhány éretlen suhanc köveket dobált a pályára. Ez újabb FTC-ellenes hullámot indított el a sajtóban. Két héttel később a Hungária úton az MTK még fölényesebben győzött, pedig az FTC-ben már Payer Imre és a maradás mellett döntő Tóth Potya István is játszott.`,
        en: `Both clubs made the match a matter of prestige, and MTK came out on top: 3–0. The referee blew up four minutes early because he feared for the players' safety – a handful of foolish youths had thrown stones onto the pitch. It set off another anti-FTC wave in the press. Two weeks later, at Hungária út, MTK won even more comfortably, although the FTC now fielded Imre Payer and István "Potya" Tóth, who had decided to stay.`,
      },
      sources: [A('AzUjsag_1918_04', 'Az Újság, Apr 1918', 237), SH1(114), A('Budapest_1918-2', 'Budapest, 1918', 262), A('Vilag_1918_05', 'Világ, May 1918', 208), NAPLO],
    },
    card: { hu: `Kövek a pályán`, en: `Stones on the pitch` },
  },

  // 4 ── Two debutants against Switzerland
  {
    id: 'y1918-switzerland', art: 'firstxi',
    photo: { src: 'photos/1918/switzerland-1918.jpg',
      caption: { hu: `„Svájc csapatának látogatása Budapesten a háború alatt. Magyarország győzött 1918 május 12-én 2:1 arányban.” A magyar csapat, állnak: Wiener, Szabó, Deutsch, Ging, Vargha, Kertész II., Nemes, Schaffer; ülnek: Schlosser, Hőnich I., Stark.`, en: `"Switzerland's visit to Budapest during the war. Hungary won 2–1 on 12 May 1918." The Hungarian team, standing: Wiener, Szabó, Deutsch, Ging, Vargha, Kertész II, Nemes, Schaffer; seated: Schlosser, Hőnich I, Stark.` },
      alt: { hu: `Csoportkép: két csapat játékosai és vezetői egy kapu előtt, háttérben nagy, faszerkezetes klubház`, en: `Group photo: players and officials of two teams in front of a goal, with a large timber-framed clubhouse behind` } },
    alt: { hu: `Rajz: címeres mezben felsorakozott válogatott`, en: `Drawing: a national team lined up in crested shirts` },
    date: { hu: `1918. május 12., vasárnap`, en: `Sunday, 12 May 1918` },
    title: { hu: `Két újonc a címeres mezben`, en: `Two new caps` },
    body: {
      hu: [`Budapesten a svájci válogatott vendégeskedik. A magyar csapatban két ferencvárosi újonc kap helyet: Wiener János és Nemes Sándor.`, `Mióta nem játszott FTC-játékos a válogatottban?`],
      en: [`The Swiss national team is visiting Budapest. Two Ferencváros newcomers are picked for Hungary: János Wiener and Sándor Nemes.`, `How long has it been since an FTC player appeared for the national team?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Néhány hete`, en: `A few weeks` }, retry: true,
            reply: { hu: `Áprilisban az osztrákok ellen még FTC-játékos nélkül játszott a válogatott. Próbáld újra!`, en: `In April the national team played Austria without a single FTC player. Try again!` } },
          { label: { hu: `Több mint egy éve`, en: `More than a year` }, eff: { goodwill: 2 },
            reply: { hu: `Úgy van – Feldmann 1917 nyarán az MTK-ba távozott, azóta nem volt ferencvárosi a csapatban.`, en: `That's right – Feldmann left for MTK in summer 1917, and there had been no Ferencváros player in the side since.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `Több mint egy év után adott újra játékost az FTC a magyar válogatottba: Wiener János és Nemes Sándor is a Svájc elleni mérkőzésen mutatkozott be. Magyarország 2:1-re győzött. Június 2-án Bécsben már csak Nemes képviselte a klubot. Közben a sportbéke az atlétikára is kiterjedt: május 9-én az FTC atlétái először indultak az MTK versenyén, és három első helyet szereztek.`,
        en: `For the first time in more than a year the FTC had players in the Hungarian national team: János Wiener and Sándor Nemes both made their debuts against Switzerland. Hungary won 2–1. On 2 June in Vienna only Nemes represented the club. Meanwhile the sporting peace reached athletics too: on 9 May FTC athletes competed at an MTK meeting for the first time, and won three events.`,
      },
      sources: [A('AzUjsag_1918_05', 'Az Újság, May 1918', 105), A('Sportkonyvek_035', 'Sportkönyvek 35', 26), A('Sportkonyvek_047', 'Sportkönyvek 47', 260), SH1(121), NAPLO],
    },
    card: { hu: `Wiener és Nemes`, en: `Wiener and Nemes` },
  },

  // 5 ── Second place
  {
    id: 'y1918-second', art: 'tournament',
    clip: { src: 'photos/1918/league-table.jpg', alt: { hu: `Táblázat: az 1917/18-as hadibajnokság I. osztályának végeredménye – 1. MTK 43, 2. FTC 31 pont (22 meccs, 14 győzelem, 3 döntetlen, 5 vereség, 41:22), 3. Törekvés 30`, en: `Table: final standings of the 1917/18 war championship, Division I – 1 MTK 43, 2 FTC 31 points (22 played, 14 won, 3 drawn, 5 lost, 41–22), 3 Törekvés 30` } },
    alt: { hu: `Rajz: játékosok egy nyári pályán`, en: `Drawing: players on a summer pitch` },
    date: { hu: `1918. július 7., vasárnap`, en: `Sunday, 7 July 1918` },
    title: { hu: `Hajrá a második helyért`, en: `The race for second place` },
    body: {
      hu: [`A kizárás miatt az FTC nagy lemaradásban volt, ezért futószalagon pótolta a meccseit – június végén 24 órán belül kettőt is.`, `Az utolsó fordulóban az UTE ellen győzni kell a második helyhez; két hete döntetlen lett. Irányítsd a zöld-fehér játékost!`],
      en: [`Because of the expulsion the FTC had fallen far behind, so it made up its fixtures on a conveyor belt – at the end of June, two within 24 hours.`, `In the final round only a win over UTE will secure second place; two weeks ago it was a draw. Take control of the green-and-white player!`],
    },
    play: { type: 'match', opp: `Újpesti TE`, short: `UTE`, oppColor: '#6a3d8f', oppSpeed: 1.6, dur: 45 },
    reveal: {
      text: {
        hu: `Nem kellett sokat izgulni: az FTC 7000 néző előtt fölényesen, 5:0-ra (félidőben 2:0) győzte le a lila-fehéreket, és második lett ebben a kizárással is terhelt, hektikus bajnokságban – a negyedik hely után újra a dobogón. A második csapat egy góllal überelte: 6:0. A tartalékok megnyerték az 1917/18-as Szövetségi díjat. Nyáron vidéki túra következett Kecskeméttől Aradon és Szegeden át Miskolcig.`,
        en: `There was little to worry about: in front of 7,000 the FTC beat the purple-and-whites 5–0 (2–0 at half-time) and finished second in a hectic championship that had included an expulsion – back on the podium after the previous year's fourth place. The second team went one better: 6–0. The reserves won the 1917/18 Federation Prize. A summer tour followed, from Kecskemét via Arad and Szeged to Miskolc.`,
      },
      sources: [SH2(11), A('AzUjsag_1918_06', 'Az Újság, Jun 1918', 73), SH2(3), NAPLO],
    },
    card: { hu: `Ezüstérem`, en: `Runners-up` },
  },

  // 6 ── Wenk's double (newspaper detective)
  {
    id: 'y1918-wenk', art: 'documents',
    clip: { src: 'photos/1918/wenk-title.jpg', alt: { hu: `Újságkivágás: „A MUSZ versenye” – a 200 méteres mellúszás bajnokságát Wenk János (FTC) nyeri 3 p 10 8/10 mp-cel`, en: `Newspaper cutting: "The swimming federation's meeting" – the 200 m breaststroke championship won by János Wenk (FTC) in 3 min 10.8 sec` } },
    alt: { hu: `Rajz: régi újságkivágások egy íróasztalon, nagyítóval`, en: `Drawing: old newspaper cuttings on a desk, with a magnifying glass` },
    date: { hu: `1918. augusztus 11., vasárnap`, en: `Sunday, 11 August 1918` },
    title: { hu: `Wenk, Bródy vagy Domonkos?`, en: `Wenk, Bródy or Domonkos?` },
    body: {
      hu: [`A vízilabdázók hazatértek a frontról; köztük a frissen előléptetett főhadnagy, Wenk János, aki évek óta szinte egyedül viszi az FTC úszósportját. Ma a medencében és a pólómeccsen is bajnoki cím a tét.`, `A lapok azonban nem mindig tudták, kiről írnak. Derítsd ki, mi az igazság!`],
      en: [`The water polo players have come home from the front – among them the newly promoted first lieutenant János Wenk, who for years has carried the FTC's swimming almost single-handed. Today there are national titles at stake in the pool and in the water polo match.`, `The papers, though, didn't always know whom they were writing about. Find out the truth!`],
    },
    play: {
      type: 'detective',
      items: [
        {
          printed: `Bródy János`, fixed: `Wenk János`,
          clue: { hu: `Augusztus elején a 100 m mell győztese. Wenk sokat versenyzett Bródy álnéven – de akkor sem János, hanem Antal néven.`, en: `Winner of the 100 m breaststroke in early August. Wenk often raced under the alias Bródy – but as Antal, not János.` },
          options: [
            { label: { hu: `Egy ismeretlen úszó`, en: `An unknown swimmer` } },
            { label: { hu: `Wenk János, keverve az álnevével`, en: `János Wenk, muddled up with his alias` }, ok: true },
            { label: { hu: `Bródy Sándor, a hadifogságból szabadult FTC-tag`, en: `Sándor Bródy, the FTC member freed from captivity` } },
          ],
        },
        {
          printed: `Domonkos (kétszer)`, fixed: `Fazekas és Domonkos`,
          clue: { hu: `A Budapest-bajnokság döntőjének összeállításában Domonkos kétszer szerepel – az említést érdemlő játékos neve helyett.`, en: `In the line-up for the Budapest championship final Domonkos appears twice – in place of a player who deserved a mention.` },
          options: [
            { label: { hu: `Fazekas helyett írták Domonkost`, en: `Domonkos was printed instead of Fazekas` }, ok: true },
            { label: { hu: `Domonkos két posztot töltött be`, en: `Domonkos played in two positions` } },
          ],
        },
        {
          printed: `Springer Ferenc elhunyt`, fixed: `Springer Ferenc lábadozott`,
          clue: { hu: `Március 30-án egy lap elparentálta az agyvérzésen átesett elnököt, majd magyarázkodni kényszerült. Az aznap esti másik hír – hogy a király udvari tanácsossá nevezte ki – viszont igaz volt.`, en: `On 30 March one paper printed an obituary of the president, who had suffered a stroke – and then had to explain itself. The other news that evening – that the King had made him a court councillor – was true.` },
          options: [
            { label: { hu: `Hamis hír: júniusban már a teljes gyógyulás útján volt`, en: `False: by June he was on the way to a full recovery` }, ok: true },
            { label: { hu: `Igaz hír`, en: `True` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Wenk János megszerezte az FTC úszósportjának első országos bajnoki címét 200 méteres mellúszásban. Nem sokkal később visszaugrott a vízbe, és négy góljával a vízilabdacsapatot is bajnoki győzelemre vezette: FTC–MAFC 7:1. A kaput a csapat intézője, Speisegger Ernő védte. Az FTC így visszavette a bajnoki címet a MAFC-tól, amely egy évvel korábban az FTC távollétében nyerte el. A lapok közben Wenkből „Bródy Jánost”, Fazekasból „Domonkost” csináltak.`,
        en: `János Wenk won the FTC's first ever national swimming title, in the 200 m breaststroke. Shortly afterwards he jumped back in and scored four goals to lead the water polo team to the championship: FTC 7–1 MAFC. In goal was the team's manager, Ernő Speisegger. The FTC thus took the title back from MAFC, who had won it a year earlier in the FTC's absence. Meanwhile the papers had turned Wenk into "János Bródy" and Fazekas into "Domonkos".`,
      },
      sources: [SH2(42), SH2(35), A('Budapest_1918-1', 'Budapest, 1918', 601), A('Budapest_1918-2', 'Budapest, 1918', 4), NAPLO],
    },
    card: { hu: `Wenk kettős bajnoksága`, en: `Wenk's double` },
  },

  // 7 ── War's end
  {
    id: 'y1918-autumn', art: 'nomatch',
    photo: { src: 'photos/1918/aster-revolution.jpg',
      caption: { hu: `Őszirózsás forradalmárok Budapesten, 1918`, en: `Aster Revolution supporters in Budapest, 1918` },
      alt: { hu: `Katonák és civilek egy teherautó körül egy budapesti utcán, kezükben virágok és puskák`, en: `Soldiers and civilians round a lorry in a Budapest street, holding flowers and rifles` } },
    alt: { hu: `Rajz: üres, lezárt sporttelep ősszel`, en: `Drawing: an empty, locked sports ground in autumn` },
    date: { hu: `1918. október 21., hétfő`, en: `Monday, 21 October 1918` },
    title: { hu: `A háború vége`, en: `The end of the war` },
    body: {
      hu: [`Szeptember 29-én az FTC–MTK rangadót beárnyékolta az MTK válogatott kapusának, Knapp Miksának a halála: a spanyolnátha okozta tüdőgyulladás vitte el.`, `Ma a járvány miatt két hétre bezárják a színházakat, mulatókat és sporttelepeket. Mit kérsz a sportolóktól?`],
      en: [`On 29 September the FTC v MTK derby was overshadowed by the death of MTK's international goalkeeper Miksa Knapp, taken by pneumonia brought on by the Spanish flu.`, `Today theatres, nightclubs and sports grounds are closed for two weeks because of the epidemic. What do you ask of the club's sportsmen?`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          options: [
            { label: { hu: `Vigyázzanak magukra és egymásra, a sport várhat`, en: `Look after themselves and each other – sport can wait` }, eff: { goodwill: 2 },
              reply: { hu: `Bölcs döntés. A sportélet ideiglenesen megszűnik.`, en: `A wise decision. Sporting life is suspended for the time being.` } },
            { label: { hu: `Edzzenek tovább egyénileg`, en: `Keep training on their own` }, eff: { members: 2 },
              reply: { hu: `Néhányan így tesznek – de nyilvános verseny most nincs.`, en: `Some do – but there are no public events for now.` } },
          ],
        },
        {
          prompt: { hu: `November: véget ér a háború, sokan hazatérnek. Melyik szakosztályt indítod újra elsőként?`, en: `November: the war ends and many come home. Which section do you restart first?` },
          options: [
            { label: { hu: `A birkózókat`, en: `Wrestling` }, eff: { members: 5 },
              reply: { hu: `A MÁV Gépgyári SK birkózói testületileg átlépnek az FTC-be – december végén már két győzelem a szőnyegen.`, en: `The MÁV Gépgyár wrestlers join the FTC as a body – by the end of December there are two wins on the mat.` } },
            { label: { hu: `A tornászokat`, en: `Gymnastics` }, eff: { members: 3 },
              reply: { hu: `Hazatér a frontról a művezető, Záborszky Sándor, és újrakezdődnek az edzések.`, en: `The instructor, Sándor Záborszky, comes home from the front, and training resumes.` } },
            { label: { hu: `A jégkorongcsapatot`, en: `Ice hockey` }, eff: { members: 2 },
              reply: { hu: `Decemberben hírül adják: újraszervezik a csapatot.`, en: `In December it is announced that the team is being re-formed.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Október 30-án kitört az őszirózsás forradalom, másnap megalakult a Magyar Népköztársaság; a sportsajtó lelkesen üdvözölte. November 11-én véget ért az I. világháború. A pályán közben folytatódott a bajnokság: november 17-én a BTC elleni 4:0 után az FTC a tabella élére került, december 15-én pedig hátrányból fordítva 2:1-re verte a III. ker. TVE-t, és az élen telelt. Október 6-án Payer Imre gólja a magyar válogatott történetének 200. gólja volt.`,
        en: `On 30 October the Aster Revolution broke out, and the next day the Hungarian People's Republic was proclaimed; the sports press welcomed it warmly. On 11 November the First World War ended. On the pitch the championship carried on: after a 4–0 win over BTC on 17 November the FTC went top, and on 15 December it came from behind to beat III. ker. TVE 2–1 and stayed top for the winter. On 6 October Imre Payer had scored the 200th goal in the history of the Hungarian national team.`,
      },
      sources: [SH2(90), SH2(123), SH2(131), A('BudapestiHirlap_1918_12', 'Budapesti Hírlap, Dec 1918', 163), SH2(174), NAPLO],
    },
    card: { hu: `Járvány, forradalom, béke`, en: `Epidemic, revolution, peace` },
  },
];

ACTS.push({
  id: '1918', year: 1918, cover: 'signatures', scenes: SCENES_1918,
  num: { hu: `XX. felvonás`, en: `Act XX` },
  title: { hu: `Kizárás és béke`, en: `Expulsion and Peace` },
  blurb: { hu: `Kizárás a bajnokságból, béke az MTK-val, ezüstérem, Wenk kettős bajnoksága – és a háború vége.`, en: `Expulsion from the league, peace with MTK, second place, Wenk's double title – and the end of the war.` },
  start: { members: 200, funds: 50, goodwill: 15 },
  end: {
    title: { hu: `Összesítés – 1918`, en: `The year in review – 1918` },
    lead: { hu: `A kizárással kezdődött év békével, ezüstéremmel és a bajnokság élén zárult – miközben véget ért a négy szörnyű esztendeig tartó világháború.`, en: `A year that began with expulsion ended with peace, a silver medal and the FTC top of the table – as the four terrible years of world war came to an end.` },
    facts: {
      hu: [
        `Az 1917/18. évi hadibajnokságban az FTC visszakapaszkodott a dobogóra: második lett. A második csapat megnyerte a Szövetségi díjat.`,
        `Az atléták 114 első, 136 második és 111 harmadik helyezést értek el, és újra kilenc országos bajnoki címet nyertek, köztük hármat a felnőttek között.`,
        `Wenk János megnyerte az FTC úszósportjának első országos bajnoki címét; a szakosztály mind a 10 első és 1 második helyét ő szerezte. A vízilabdacsapat ötödször lett magyar bajnok.`,
        `A háború után újjáéledt a birkózó szakosztály (2 első, 1 harmadik hely), a kerékpárosok 8 első, 6 második és 2 harmadik helyezést értek el.`,
        `A Napló 25 nevet sorol fel: az FTC sportolói és vezetői, akik az I. világháborúban hősi halált haltak.`,
      ],
      en: [
        `In the 1917/18 war championship the FTC climbed back onto the podium, finishing second. The second team won the Federation Prize.`,
        `The athletes recorded 114 first, 136 second and 111 third places, and again won nine national titles, three of them at senior level.`,
        `János Wenk won the FTC's first national swimming title; all of the section's 10 first places and its one second place were his. The water polo team became Hungarian champions for the fifth time.`,
        `After the war the wrestling section came back to life (2 firsts, 1 third), and the cyclists recorded 8 first, 6 second and 2 third places.`,
        `The Diary lists 25 names: the FTC's sportsmen and officials who lost their lives in the First World War.`,
      ],
    },
  },
});
})();
