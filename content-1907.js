// Napló 1907 – Act IX, based on "Új FTC Napló – Az 1907. év történései"
// (compiled by the Fradi Múzeum) and the sources it cites.
// Dialogue and choices are game fiction; reveals follow the diary.
(() => {
const NAPLO = { label: { hu: `Új FTC Napló – 1907 (Fradi Múzeum)`, en: `New FTC Diary – 1907 (Fradi Museum)` } };
const NS = pg => ({ label: `Nemzeti Sport, 1907, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/NemzetiSport_1907/?pg=${pg}&layout=s` });
const AU241 = { label: `Az Újság, Feb 1907, p. 241`, url: `https://adt.arcanum.com/hu/view/AzUjsag_1907_02/?pg=241&layout=s` };
const BH405 = { label: `Budapesti Hírlap, Feb 1907, p. 405`, url: `https://adt.arcanum.com/hu/view/BudapestiHirlap_1907_02/?pg=405&layout=s` };
const AU383 = { label: `Az Újság, Apr 1907, p. 383`, url: `https://adt.arcanum.com/hu/view/AzUjsag_1907_04/?pg=383&layout=s` };

const SCENES_1907 = [
  // 1 ── Snowed in
  {
    id: 'y1907-snow', art: 'nomatch',
    alt: { hu: `Rajz: hóval borított pálya, lapáttal a kezében egy pályamunkás`, en: `Drawing: a snow-covered pitch, a groundsman holding a shovel` },
    date: { hu: `1907. március 17., vasárnap`, en: `Sunday, 17 March 1907` },
    title: { hu: `Végre játék!`, en: `Football at last!` },
    body: {
      hu: [`Februárban vastag hó borította a pályákat. Az MLSZ dörgedelmesen felszólította a pályagondnokságokat a hó eltakarítására – az FTC le is takarította a Soroksári utat, mire újra, „métermagasan” behavazott.`, `Az FTC még egyetlen tavaszi bajnokit sem játszott. Most végre sorra kerül a 33 FC. Te irányítod a fehér-zöld játékost: rúgj gólt a jobb oldali kapuba!`],
      en: [`In February the pitches lay under thick snow. The federation sternly ordered all groundsmen to clear them – the FTC duly cleared Soroksári út, only for it to be snowed in again, "a metre deep".`, `The FTC have not yet played a single spring league match. At last it's 33 FC's turn. You control the white-green player: score in the goal on the right!`],
    },
    play: { type: 'match', opp: `33 FC`, short: `33FC`, oppColor: '#4a5d7a', oppSpeed: 1.4, dur: 45 },
    reveal: {
      text: {
        hu: `Megannyi próbálkozás után végre bajnokit rendeztek a Soroksári úton: az FTC – mint előre látható volt – könnyen nyert, 9:2. A két kapott gól azonban nem vetett jó fényt a védelemre, Dobronyi könnyelműen védett. Február 24-én a Typographia elleni meccs is elmaradt, március 3-án pedig a bíró a használhatatlan pálya miatt csak barátságos mérkőzést engedélyezett. A március 10-i, Vienna elleni nemzetközi meccsen derült ki, hogy Manglitz Ferenc súlyos betegséggel küzd. Az UTE (5:0) és a Typographia legyőzésével az FTC a 10. forduló után is 100 százalékos volt.`,
        en: `After so many attempts a league match was finally played at Soroksári út: as expected, the FTC won easily, 9–2. The two goals conceded did the defence no credit, though – Dobronyi kept goal carelessly. On 24 February the Typographia match had also been called off, and on 3 March the referee allowed only a friendly because the pitch was unplayable. At the international match against Vienna on 10 March it emerged that Ferenc Manglitz was seriously ill. With wins over UTE (5–0) and Typographia, the FTC still had a perfect record after ten rounds.`,
      },
      sources: [AU241, NS(98), BH405, NS(144), NS(172), NS(173), NAPLO],
    },
    card: { hu: `Hó után gólzápor`, en: `Goals after the snow` },
  },

  // 2 ── The MAC "hypnosis"
  {
    id: 'y1907-mac', art: 'rough',
    photo: { src: 'photos/1907/mac-match.jpg',
      caption: { hu: `Jelenet a MAC–FTC bajnoki mérkőzésről: a MAC első gólja. A Napló az őszi, 7:1-es mérkőzésnél közli.`, en: `A scene from the MAC v FTC league match: MAC's first goal. The Diary prints it with the 7–1 match in the autumn.` },
      alt: { hu: `Mérkőzésjelenet a kapu mögül: csíkos mezes kapus a kapufa mellett, a pályán játékosok, a háttérben zsúfolt lelátó`, en: `Match scene from behind the goal: a goalkeeper in a striped shirt by the post, players on the pitch, a packed stand behind` } },
    alt: { hu: `Rajz: játékosok egy durva, poros pályán`, en: `Drawing: players on a rough, dusty pitch` },
    date: { hu: `1907. április 21., vasárnap`, en: `Sunday, 21 April 1907` },
    title: { hu: `A 8:0 után`, en: `After the 8–0` },
    body: {
      hu: [`Egy hete az Ezüstlabda elődöntőjében a MAC a Margitszigeten 8:0-ra verte a közel egy éve veretlen FTC-t. A sárga-kékeknél két régi ferencvárosi is játszik: Borbás és Oláh.`, `Most a bajnokságban találkoztok – a FTC eddig 10 meccsből 10-et nyert.`],
      en: [`A week ago, in the Silver Ball semi-final on Margaret Island, MAC beat the FTC – unbeaten for almost a year – 8–0. Two former Ferencváros men play for the yellow-and-blues: Borbás and Oláh.`, `Now you meet in the league – so far the FTC have won all 10 of their matches.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Mit változtatsz a csapaton?`, en: `What do you change in the team?` },
          options: [
            { label: { hu: `Megerősítjük a fedezetsort Weisszel`, en: `We strengthen the half-back line with Weisz` }, eff: { goodwill: 2 },
              reply: { hu: `Az újonnan beállított Weisz-szel a fedezetsor nagyon megerősödik.`, en: `With Weisz newly brought in, the half-back line is much stronger.` } },
            { label: { hu: `Semmit – egy rossz nap bárkivel megesik`, en: `Nothing – anyone can have a bad day` }, eff: {},
              reply: { hu: `Bátor – de a vezetők mégis változtatnak a fedezetsoron.`, en: `Brave – but the leaders change the half-back line anyway.` } },
          ],
        },
        {
          prompt: { hu: `Mi kell a visszavágáshoz a csapat szerint?`, en: `What does the team think it needs to hit back?` },
          options: [
            { label: { hu: `Ki kell köszörülni a csorbát, minden áron!`, en: `We must restore our reputation, whatever it takes!` }, eff: { goodwill: 2, members: 3 },
              reply: { hu: `Elszánt csapat lép pályára a zsúfolt Millenárison.`, en: `A determined team takes the field at a packed Millenáris.` } },
            { label: { hu: `Csendben maradni és dolgozni`, en: `Keep quiet and work` }, eff: { goodwill: 1 },
              reply: { hu: `Csendben – de a közönség valami szenzációt vár.`, en: `Quietly – but the crowd is expecting something sensational.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `A 8:0 a tavasz szenzációja volt; a Napló szerint az egyik csapat szédületes napot fogott ki, a másiknak semmi sem sikerült. Egy héttel később mintegy négyezer néző zsúfolódott be a Millenárisra: az FTC kiheverte a pofont, és egy fantasztikus mérkőzésen 3:3-at ért el. A védelem, különösen a Weisz-szel megerősödött fedezetsor, elsőrendű játékot nyújtott. Ősszel azonban újra jött a MAC: 7:1. A tudósító tréfásan meg is jegyezte, mintha valami hipnózis hatása alatt állt volna a bajnokcsapat.`,
        en: `The 8–0 was the sensation of the spring; as the Diary puts it, one team had a dazzling day and nothing went right for the other. A week later some four thousand spectators packed into the Millenáris: the FTC had recovered from the blow, and drew 3–3 in a fantastic match. The defence, especially the half-back line strengthened by Weisz, played first-class football. In the autumn, however, MAC struck again: 7–1. The reporter joked that the champions seemed to be under some kind of hypnosis.`,
      },
      sources: [NS(240), AU383, NS(255), NS(624), NS(618), NAPLO],
    },
    card: { hu: `Pofon és felállás`, en: `Knocked down, back up` },
  },

  // 3 ── Champions on the pitch
  {
    id: 'y1907-title', art: 'derby',
    clip: { src: 'photos/1907/mtk-report.jpg', alt: { hu: `Újságkivágás: „FTC.–MTK. 2:2” – a bajnokságot eldöntő mérkőzés tudósítása a Millenárisról, az összeállításokkal`, en: `Newspaper cutting: "FTC v MTK 2–2" – report of the title-deciding match at the Millenáris, with the line-ups` } },
    alt: { hu: `Rajz: kék-fehér és zöld-fehér játékosok küzdenek a labdáért`, en: `Drawing: blue-and-white and green-and-white players battle for the ball` },
    date: { hu: `1907. május 26., vasárnap`, en: `Sunday, 26 May 1907` },
    title: { hu: `Bajnokok a pályán`, en: `Champions on the pitch` },
    body: {
      hu: [`Május 12-én egy győzelem a BAK ellen eldöntötte volna a bajnokságot – de a kicsi Soroksári úti pályán a BAK 4:3-ra nyert, a kapus három gólt gyakorlatilag maga ejtett be.`, `Minden az utolsó fordulón múlik: FTC–MTK a Millenárison. Az MTK-nak győznie kell, az FTC-nek a döntetlen is elég.`],
      en: [`On 12 May a win over BAK would have settled the title – but on the small Soroksári út pitch BAK won 4–3, with the goalkeeper practically letting in three goals himself.`, `Everything comes down to the last round: FTC v MTK at the Millenáris. MTK must win; a draw is enough for the FTC.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Ki álljon a kapuba?`, en: `Who should keep goal?` },
          options: [
            { label: { hu: `Fritz Alajos – pünkösdkor Bécsben jól védett`, en: `Alajos Fritz – he did well in Vienna at Whitsun` }, eff: { goodwill: 2 },
              reply: { hu: `Fritz visszatér a kapuba – és onnan sokáig kirobbanthatatlan lesz.`, en: `Fritz returns in goal – and will be hard to dislodge for years.` } },
            { label: { hu: `Dobronyi – egy rossz meccs nem a világ vége`, en: `Dobronyi – one bad game isn't the end of the world` }, eff: {},
              reply: { hu: `Lojális döntés – de a vezetők Fritzre bízzák a kaput.`, en: `A loyal choice – but the leaders give the goal to Fritz.` } },
          ],
        },
        {
          prompt: { hu: `Milyen taktikával játsszunk?`, en: `What tactics should we play?` },
          options: [
            { label: { hu: `Óvatosan, inkább a védelemre ügyelve`, en: `Cautiously, minding the defence` }, eff: { goodwill: 2, members: 5 },
              reply: { hu: `Okos: nektek a döntetlen is győzelemmel ér fel.`, en: `Clever: for you a draw is as good as a win.` } },
            { label: { hu: `Rohamozzunk, mint mindig`, en: `All-out attack, as always` }, eff: { goodwill: 1 },
              reply: { hu: `Kockázatos – az MTK épp a nyílt sisakos játékra vár.`, en: `Risky – MTK are just hoping for an open game.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Régóta nem volt bajnokin ekkora tömeg. Az MTK merészen támadott, az FTC tartózkodóbban, főleg a védelemre ügyelve játszott – és ez a taktika meg is szerezte neki az 1906/07. évi bajnokságot: 2:2. A védelem lelke a kiváló formában játszó Manglitz volt, Fritz meglepően jól védett. Az FTC 14 mérkőzésből 11 győzelemmel, 2 döntetlennel, 1 vereséggel, 70:20-as gólaránnyal, 24 ponttal végzett a MAC és az MTK (22) előtt. A Nemzeti Sport kiemelte: a győztes tizenegy egytől egyig az FTC-ben kezdte pályafutását. Július 4-én ünnepi lakomán köszöntötték a bajnokcsapatot.`,
        en: `There had not been such a crowd at a league match for a long time. MTK attacked boldly, while the FTC played more cautiously, minding their defence – and that tactic won them the 1906/07 championship: 2–2. The heart of the defence was Manglitz, in superb form, and Fritz kept goal surprisingly well. The FTC finished with 11 wins, 2 draws and 1 defeat from 14 matches, goals 70–20, 24 points, ahead of MAC and MTK (22). Nemzeti Sport stressed that every one of the winning eleven had begun his career at the FTC. On 4 July the champions were honoured at a celebration dinner.`,
      },
      sources: [NS(303), NS(319), NS(334), NS(354), NS(428), NAPLO],
    },
    card: { hu: `Bajnok 1906/07`, en: `Champions 1906/07` },
  },

  // 4 ── The cursed medals
  {
    id: 'y1907-medals', art: 'federation',
    alt: { hu: `Rajz: urak egy hosszú asztal körül, előttük érmek egy dobozban`, en: `Drawing: gentlemen round a long table with medals in a box in front of them` },
    date: { hu: `1907. június 28., péntek`, en: `Friday, 28 June 1907` },
    title: { hu: `Az elátkozott érmek`, en: `The cursed medals` },
    body: {
      hu: [`Januárban az MLSZ bejelentette: elkészültek a bajnoki érmek! Minden bajnokcsapatból az a 11 játékos kapja, aki a legtöbb mérkőzésen játszott.`, `Februárban az MLSZ új elnöke az FTC futballosztályának vezetője, Kárpáti Béla lett. Az érmekre viszont még várni kell.`],
      en: [`In January the federation announced that the championship medals were ready! In every champion team they would go to the 11 players with the most appearances.`, `In February the federation's new president was Béla Kárpáti, head of the FTC's football section. The medals, however, would keep everyone waiting.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Február 5., a magyar labdarúgás tízéves jubileuma – de az érmeket mégsem adják át. Miért?`, en: `5 February, the tenth anniversary of Hungarian football – yet the medals are not handed out. Why?` },
          options: [
            { label: { hu: `Elfogyott rá a pénz`, en: `The money ran out` }, retry: true,
              reply: { hu: `Nem a pénzzel volt baj, hanem egy műhelyi malőrrel. Próbáld újra!`, en: `Money wasn't the problem – it was a mishap in the workshop. Try again!` } },
            { label: { hu: `Megrepedt az acélforma, amellyel öntötték őket`, en: `The steel mould used to cast them cracked` }, eff: { goodwill: 1 },
              reply: { hu: `Így van – mintha az érmek el lettek volna átkozva.`, en: `Correct – as if the medals were cursed.` } },
          ],
        },
        {
          prompt: { hu: `A szövetség szerint a játékosok saját költségükön vehetnek gomblyukba tűzhető kitűzőt is. Mit tesz a klub?`, en: `The federation says players may also buy a buttonhole badge at their own expense. What does the club do?` },
          options: [
            { label: { hu: `Mindenki vegye meg magának – a dicsőség nem ingyen jár`, en: `Everyone buys his own – glory isn't free` }, eff: { funds: 2 },
              reply: { hu: `A szabály szerint így is van – a büszkeség pedig megéri az árát.`, en: `That's what the rule says – and the pride is worth the price.` } },
            { label: { hu: `A klub fizeti a bajnokok kitűzőit`, en: `The club pays for the champions' badges` }, eff: { funds: -5, goodwill: 3 },
              reply: { hu: `Nagyvonalú gesztus – a játékosok értékelik.`, en: `A generous gesture – the players appreciate it.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `1901 óta állt ez az adósság. 1907. február 5-én az MLSZ ünnepi közgyűlésen ünnepelte a magyar labdarúgás tízéves születésnapját, de az érmek öntéséhez használt acélforma megrepedt, így nem készültek el időre. Végül június 28-án, az MLSZ rendkívüli közgyűlésén a Röser-féle tanintézet dísztermében kiosztották az 1901 és 1905 között megnyert bajnoki érmeket – így a ferencvárosi bajnokok is hozzájutottak a magukéhoz. Ugyanennek az ülésnek a napirendjén gróf Apponyi Albert vallás- és közoktatásügyi miniszter tiszteletbeli taggá választása is szerepelt.`,
        en: `This debt had been outstanding since 1901. On 5 February 1907 the federation celebrated the tenth birthday of Hungarian football at a ceremonial general meeting, but the steel mould used to cast the medals had cracked, so they were not ready in time. Finally, on 28 June, at an extraordinary general meeting in the hall of the Röser school, the championship medals won between 1901 and 1905 were handed out – so the Ferencváros champions got theirs at last. The same meeting's agenda also included electing Count Albert Apponyi, Minister of Religion and Education, as an honorary member.`,
      },
      sources: [NS(41), NS(38), NS(83), NS(375), NAPLO],
    },
    card: { hu: `Érmek hat év után`, en: `Medals, six years late` },
  },

  // 5 ── Old words, new names (detective)
  {
    id: 'y1907-words', art: 'documents',
    alt: { hu: `Rajz: régi újságkivágások egy íróasztalon, nagyítóval`, en: `Drawing: old newspaper cuttings on a desk, with a magnifying glass` },
    date: { hu: `1907. augusztus 28., szerda`, en: `Wednesday, 28 August 1907` },
    title: { hu: `Régi szavak, kettős nevek`, en: `Old words, double names` },
    body: {
      hu: [`Véget ér az FTC első országos teniszversenye. A tudósítás tele van ma már alig érthető szakszavakkal.`, `Az év lapjaiban más rejtvények is akadnak: egy szövetség, amely nevet vált, de betűszót nem, és egy játékos két névvel. Fejtsd meg őket!`],
      en: [`The FTC's first national tennis tournament comes to an end. The report is full of jargon hardly anyone understands today.`, `The year's papers hold other puzzles too: a federation that changes its name but not its initials, and a player with two names. Solve them!`],
    },
    play: {
      type: 'detective',
      items: [
        {
          printed: `forhend drájó`, fixed: `tenyeres ütés`,
          clue: { hu: `Teniszszakszó, angolból átvéve, magyar kiejtés szerint leírva.`, en: `A tennis term borrowed from English and spelt the way Hungarians pronounced it.` },
          options: [
            { label: { hu: `Egy angol teniszező neve`, en: `The name of an English player` } },
            { label: { hu: `Tenyeres ütés (forehand drive)`, en: `A forehand drive` }, ok: true },
            { label: { hu: `Egy fajta teniszlabda`, en: `A type of tennis ball` } },
          ],
        },
        {
          printed: `plunging`, fixed: `távolba fejesugrás`,
          clue: { hu: `Október 20., BUE úszóverseny: Domonkos Pál nyeri meg, aki a klub első műugrója is. Ugrószám, nem úszás.`, en: `20 October, BUE swimming gala: won by Pál Domonkos, who is also the club's first diver. A diving event, not a swimming one.` },
          options: [
            { label: { hu: `Távolba fejesugrás`, en: `A plunge for distance` }, ok: true },
            { label: { hu: `Búvárúszás tányérkereséssel`, en: `Underwater swimming, hunting for plates` } },
            { label: { hu: `Hátúszás`, en: `Backstroke` } },
          ],
        },
        {
          printed: `MOTESZ`, fixed: `Magyarországi Testedző Egyletek Szövetsége`,
          clue: { hu: `Január 5-én megszűnik a Magyarországi Tornaegyletek Szövetsége, és azonnal új szövetség alakul – ugyanazzal a rövidítéssel. Öt nappal később az FTC kilép.`, en: `On 5 January the Federation of Hungarian Gymnastic Clubs dissolves itself and at once forms a new federation – with the same initials. Five days later the FTC walks out.` },
          options: [
            { label: { hu: `Ugyanaz a régi szövetség, sajtóhibával`, en: `The same old federation, misprinted` } },
            { label: { hu: `Az atlétikai szövetség új neve`, en: `The athletics federation's new name` } },
            { label: { hu: `Testedző Egyletek – minden sportot magának akar`, en: `"Physical Exercise Clubs" – it wants every sport for itself` }, ok: true },
          ],
        },
        {
          printed: `Halász (Fischer) Elek`, fixed: `Fischer (Halász) Elek – egy és ugyanaz`,
          clue: { hu: `A bajnokcsapatban 4 mérkőzést játszott, a II. csapat névsorában is szerepel – csak éppen fordított sorrendben.`, en: `He played 4 matches for the champions and appears in the second-team list too – just the other way round.` },
          options: [
            { label: { hu: `Két testvér`, en: `Two brothers` } },
            { label: { hu: `Ugyanaz a játékos, két névvel`, en: `The same player, with two names` }, ok: true },
            { label: { hu: `Egy játékos és az edzője`, en: `A player and his coach` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `A tenisztudósítás „forhend drájója” a tenyeres ütés. A plunging, akkori elnevezéssel, a távolba fejesugrás – Domonkos Pál nyerte a BUE versenyén. A MOTESZ 1907. január 5-én köpönyeget váltott: Tornaegyletekből Testedző Egyletek Szövetsége lett, mert minden sport irányítására igényt tartott. Az FTC január 10-én haladéktalanul kilépett, mert a versenyzésben a MASZ szabályait tekintette irányadónak – úttörő állásfoglalás volt. Halász Elek pedig a névsorokban hol Halász (Fischer), hol Fischer (Halász) néven szerepel.`,
        en: `The tennis report's "forhend drájó" is a forehand drive. "Plunging", as it was then called, is a dive for distance – Pál Domonkos won it at the BUE gala. On 5 January 1907 MOTESZ changed its colours: the Federation of Gymnastic Clubs became the Federation of Physical Exercise Clubs, since it claimed control of every sport. On 10 January the FTC promptly walked out, as it followed the athletics federation's rules in competition – a pioneering stand. And Elek Halász appears in the line-ups sometimes as Halász (Fischer), sometimes as Fischer (Halász).`,
      },
      sources: [NS(527), NS(622), NS(37), NAPLO],
    },
    card: { hu: `Szótár 1907`, en: `A 1907 glossary` },
  },

  // 6 ── Rapid for the first time
  {
    id: 'y1907-rapid', art: 'firstmatch',
    clip: { src: 'photos/1907/rapid-report.jpg', alt: { hu: `Újságkivágás: „FTC.–Rapid 3:0” – az első FTC–Rapid mérkőzés tudósítása az összeállításokkal`, en: `Newspaper cutting: "FTC v Rapid 3–0" – report of the first FTC v Rapid match, with the line-ups` } },
    alt: { hu: `Rajz: két zöld-fehér csapat sorakozik fel egymással szemben`, en: `Drawing: two green-and-white teams lined up facing each other` },
    date: { hu: `1907. szeptember 1., vasárnap`, en: `Sunday, 1 September 1907` },
    title: { hu: `Zöld-fehér a zöld-fehér ellen`, en: `Green and white v green and white` },
    body: {
      hu: [`Végre újra pályára lép a bajnokcsapat. Az ellenfél a bécsi zöld-fehérek, a Sport-Club Rapid – tavasszal a Wiener SC-t, a Viennát és a Cricketereket is legyőzték.`, `Nagy hőség van, Manglitz és Bródy hiányzik. Te irányítod a fehér-zöld játékost: rúgj gólt a jobb oldali kapuba!`],
      en: [`At last the champions take the field again. The opponents are the green-and-whites of Vienna, Sport-Club Rapid – in the spring they beat Wiener SC, Vienna and the Cricketers.`, `It's very hot, and Manglitz and Bródy are missing. You control the white-green player: score in the goal on the right!`],
    },
    play: { type: 'match', opp: `SC Rapid Wien`, short: `RAPID`, oppColor: '#1d5a34', oppSpeed: 1.7, dur: 45 },
    reveal: {
      text: {
        hu: `Az FTC 3:0-ra győzött az első FTC–Rapid mérkőzésen, amelyet később még nagyon sok követett. A hiányzó Manglitz és Bródy helyett Jancsarek és Halász jól oldotta meg feladatát. A tudósító szerint a nyári atlétikai tréning különösen a csatársoron látszott meg: jóval gyorsabbak voltak, mint az előző szezonban. Manglitz igazoltan hiányzott: a gyaloglóbajnokságra készült, és szeptember 8-án meg is védte 30 km-es magyar bajnoki címét – ez volt az FTC első egyéni címvédése –, Csizmadia István pedig harmadik lett.`,
        en: `The FTC won 3–0 in the first FTC v Rapid match – the first of very many. Jancsarek and Halász, standing in for the absent Manglitz and Bródy, did their jobs well. According to the reporter, the summer's athletics training showed above all in the forward line: they were much faster than the previous season. Manglitz had a good excuse: he was preparing for the walking championship, and on 8 September he defended his 30 km Hungarian title – the FTC's first successful defence of an individual title – with István Csizmadia third.`,
      },
      sources: [NS(528), NS(523), NS(540), NAPLO],
    },
    card: { hu: `Az első Rapid-meccs`, en: `The first Rapid match` },
  },

  // 7 ── Toldi, the boy swimmer
  {
    id: 'y1907-toldi', art: 'sprint',
    photo: { src: 'photos/1907/toldi.jpg',
      caption: { hu: `Toldi Ödön, Magyarország 200 yardos mellúszó rekordere, az FTC tagja`, en: `Ödön Toldi, Hungary's 200-yard breaststroke record holder, a member of the FTC` },
      alt: { hu: `Álló portré: fiatal úszó karba tett kézzel, FTC feliratú úszónadrágban`, en: `Standing portrait: a young swimmer with folded arms, wearing swimming trunks marked FTC` } },
    alt: { hu: `Rajz: úszók a rajtkövön`, en: `Drawing: swimmers on the starting blocks` },
    date: { hu: `1907. szeptember 29., vasárnap`, en: `Sunday, 29 September 1907` },
    title: { hu: `A 14 éves csodaúszó`, en: `The 14-year-old prodigy` },
    body: {
      hu: [`A nyár nagy felfedezése a fiatal mellúszó, Toldi Ödön. Július végén tűnt fel először a tudósításokban, szeptember 1-jén az FTC versenyén pedig 200 yardon az egyik legjobb magyar rekordot úszta.`, `A MAFC versenyén rendezik a 200 yardos mellúszó-bajnokságot – csakhogy Toldit eredetileg nem nevezték.`],
      en: [`The great discovery of the summer is the young breaststroke swimmer Ödön Toldi. He first appeared in the reports at the end of July, and on 1 September, at the FTC's gala, he swam one of the best Hungarian records over 200 yards.`, `The 200-yard breaststroke championship is held at the MAFC gala – but Toldi was not originally entered.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Mit teszel?`, en: `What do you do?` },
          options: [
            { label: { hu: `Utólagos rajtengedélyt kérünk a szövetségtől`, en: `We ask the federation for late permission to start` }, eff: { goodwill: 2 },
              reply: { hu: `Az eredményei alapján a MASZ megadja az engedélyt.`, en: `On the strength of his results, the federation grants permission.` } },
            { label: { hu: `Várjunk jövőre, még fiatal`, en: `Let's wait until next year – he's still young` }, eff: {},
              reply: { hu: `Óvatos – de a vezetők nem akarnak várni, és kérik az engedélyt.`, en: `Cautious – but the leaders don't want to wait, and ask for permission.` } },
          ],
        },
        {
          prompt: { hu: `A favorit Fabinyi világrekordot úszik. Hányadik lesz Toldi?`, en: `The favourite, Fabinyi, swims a world record. Where does Toldi finish?` },
          options: [
            { label: { hu: `Második – és a bronz is ferencvárosi`, en: `Second – and the bronze goes to Ferencváros too` }, eff: { members: 5, goodwill: 2 },
              reply: { hu: `Így van: ezüst Toldinak, bronz Sliviczka Ignácnak.`, en: `That's right: silver for Toldi, bronze for Ignác Sliviczka.` } },
            { label: { hu: `Utolsó, a nagyok között elveszik`, en: `Last – lost among the grown-ups` }, retry: true,
              reply: { hu: `Dehogy! A 14 éves fiú remekül úszik. Próbáld újra!`, en: `Not at all! The 14-year-old swims superbly. Try again!` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `A 14 éves Toldi Ödönt eredetileg nem nevezték a bajnokságra, de eredményei alapján az FTC vezetői utólagos rajtengedélyt kértek, amit a MASZ megadott. Fabinyit nem tudta megszorítani, aki világrekorddal győzött, de az ezüstérem is szépen fénylett a „gyerekember” nyakában, a bronz pedig Sliviczka Ignácé lett. Szeptember 1-jén 2 perc 48,6 másodperces rekordot úszott – a lap szerint méltó utódja Váczi Imrének. Szeptember 8-án Abbáziában első külföldi győzelmét is megszerezte.`,
        en: `Fourteen-year-old Ödön Toldi had not originally been entered for the championship, but on the strength of his results the FTC's leaders asked for late permission, which the federation granted. He could not trouble Fabinyi, who won in a world record time, but the silver medal shone nicely round the "boy's" neck, and the bronze went to Ignác Sliviczka. On 1 September he had swum a record 2 minutes 48.6 seconds – a worthy successor to Imre Váczi, according to the paper. On 8 September in Abbazia he won abroad for the first time.`,
      },
      sources: [NS(576), NS(525), NS(546), NS(542), NAPLO],
    },
    card: { hu: `Toldi ezüstje`, en: `Toldi's silver` },
  },
];

ACTS.push({
  id: '1907', year: 1907, cover: 'derby', scenes: SCENES_1907,
  coverPhoto: { src: 'photos/1907/team-1907.jpg',
    caption: { hu: `A Ferencvárosi Torna Club I. csapata, az 1906/07. évi I. osztályú bajnokság győztese. Állnak balról: Braun Ferenc, Koródy Károly, Ecker Nándor, Weinber János, Rumbold Gyula, Weisz Ferenc, Manglitz Ferenc, Gorszky Tivadar; ülnek: Fritz Alajos, Bródy Sándor, Schlosser Imre.`, en: `The Ferencvárosi Torna Club first team, winners of the 1906/07 Division I championship. Standing from the left: Ferenc Braun, Károly Koródy, Nándor Ecker, János Weinber, Gyula Rumbold, Ferenc Weisz, Ferenc Manglitz, Tivadar Gorszky; seated: Alajos Fritz, Sándor Bródy, Imre Schlosser.` },
    alt: { hu: `Csapatkép: csíkos mezes játékosok, nyolcan állnak, hárman ülnek egy kapu hálója előtt`, en: `Team photo: players in striped shirts, eight standing and three seated in front of a goal net` } },
  num: { hu: `IX. felvonás`, en: `Act IX` },
  title: { hu: `Bajnokok a pályán`, en: `Champions on the Pitch` },
  blurb: { hu: `Hó, 8:0-s pofon, döntetlen a címért, hat év után megérkező érmek – és egy 14 éves csodaúszó.`, en: `Snow, an 8–0 drubbing, a draw for the title, medals six years late – and a 14-year-old swimming prodigy.` },
  start: { members: 260, funds: 110, goodwill: 34 },
  end: {
    title: { hu: `Összesítés – 1907`, en: `The year in review – 1907` },
    lead: { hu: `Az FTC ezúttal a pályán nyerte meg a bajnokságot, az úszás pedig szinte tömegsporttá vált a klubban.`, en: `This time the FTC won the championship on the pitch, and swimming became almost a mass sport at the club.` },
    facts: {
      hu: [
        `Az 1906/07. évi bajnokságot az FTC nyerte: 14 mérkőzés, 11 győzelem, 2 döntetlen, 1 vereség, 70:20-as gólarány, 24 pont. Koródy, Rumbold, Schlosser, Weinber és Weisz mind a 14 meccsen játszott.`,
        `Az 1907/08-as bajnokság őszi idényét a csapat a 3. helyen, jelentős ponthátránnyal zárta.`,
        `Az úszók 30 első, 43 második és 36 harmadik helyet szereztek; Tóbiás Zoltán 2 ezüst- és 2 bronzérmet nyert országos bajnokságon, a 14 éves Toldi Ödön felnőtt bajnoki ezüstöt.`,
        `Manglitz Ferenc megvédte 30 km-es gyaloglóbajnoki címét, Csizmadia István harmadik lett; az atléták összesen 27 dobogós helyezést értek el.`,
        `Gabrovitz Emil férfi egyesben bronzérmes lett a teniszbajnokságon – a klub első teniszbajnoki érme; az FTC a magyar teniszszövetség alapítói között volt.`,
      ],
      en: [
        `The FTC won the 1906/07 championship: 14 matches, 11 wins, 2 draws, 1 defeat, goals 70–20, 24 points. Koródy, Rumbold, Schlosser, Weinber and Weisz played in all 14 matches.`,
        `The team ended the autumn half of the 1907/08 league in 3rd place, well behind on points.`,
        `The swimmers won 30 firsts, 43 seconds and 36 thirds; Zoltán Tóbiás took 2 silver and 2 bronze medals at national championships, and 14-year-old Ödön Toldi a senior national silver.`,
        `Ferenc Manglitz defended his 30 km walking title, with István Csizmadia third; the athletes finished on the podium 27 times in all.`,
        `Emil Gabrovitz won bronze in the men's singles at the national tennis championships – the club's first tennis championship medal; the FTC was among the founders of the Hungarian tennis federation.`,
      ],
    },
  },
});
})();
