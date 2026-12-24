// Napló 1905 – Act VII, based on "Új FTC Napló – Az 1905. év történései"
// (compiled by the Fradi Múzeum) and the sources it cites.
// Dialogue and choices are game fiction; reveals follow the diary.
(() => {
const NAPLO = { label: { hu: `Új FTC Napló – 1905 (Fradi Múzeum)`, en: `New FTC Diary – 1905 (Fradi Museum)` } };
const NS = pg => ({ label: `Nemzeti Sport, 1905, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/NemzetiSport_1905/?pg=${pg}&layout=s` });
const NS6 = pg => ({ label: `Nemzeti Sport, 1906, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/NemzetiSport_1906/?pg=${pg}&layout=s` });
const SV = pg => ({ label: `Sport-Világ, 1905, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1905/?pg=${pg}&layout=s` });
const BH372 = { label: `Budapesti Hírlap, Nov 1905, p. 372`, url: `https://adt.arcanum.com/hu/view/BudapestiHirlap_1905_11/?pg=372&layout=s` };
const FN46 = { label: `FTC Napló 1899, p. 46`, url: `https://library.hungaricana.hu/hu/view/FTCnaplo_1899/?pg=46&layout=s` };

const SCENES_1905 = [
  // 1 ── Best of the week, unbeaten spring
  {
    id: 'y1905-spring', art: 'firstxi',
    alt: { hu: `Rajz: zöld-fehér csapat sorakozik a pálya szélén`, en: `Drawing: a green-and-white team lined up at the side of the pitch` },
    date: { hu: `1905. április 16., vasárnap`, en: `Sunday, 16 April 1905` },
    title: { hu: `A hét legjobbja`, en: `Best of the week` },
    body: {
      hu: [`Az FTC kapott gól nélkül, három győzelemmel kezdte a bajnokságot. A korábban oly sokat szidott Bródy Sándort a lapok már ajnározzák.`, `A vezetés új kitüntetést talál ki a játékosok buzdítására: „A hét legjobbja”. Hogyan döntsetek a díjazottakról?`],
      en: [`The FTC opened the league with three wins and no goals conceded. Sándor Bródy, so often criticised before, is now being praised by the papers.`, `The leadership invents a new award to spur the players on: "Best of the week". How should the winners be chosen?`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Ki szavazzon a hét legjobbjáról?`, en: `Who should vote for the best of the week?` },
          options: [
            { label: { hu: `A klubtagok és a sportbarátok, titkosan`, en: `Club members and supporters, by secret ballot` }, eff: { goodwill: 2, members: 3 },
              reply: { hu: `Így senki sem sértődhet meg – a díjat a vasárnapi klubvacsorán adjátok át.`, en: `That way nobody can take offence – the award is handed out at the Sunday club dinner.` } },
            { label: { hu: `A kapitány dönt egyedül`, en: `The captain decides alone` }, eff: { goodwill: -1 },
              reply: { hu: `Gyors, de a vacsoránál már morognak, hogy a kapitány kedvencei nyernek.`, en: `Quick – but at dinner there's already grumbling that the captain's favourites win.` } },
          ],
        },
        {
          prompt: { hu: `Mire figyeljetek még? Június 1-jén a BTC ellen játszotok az Ezüstlabdáért – harmadik egymás utáni győzelemmel végleg a miénk lenne.`, en: `What else should you watch? On 1 June you play BTC for the Silver Ball – a third win in a row would make it ours for good.` },
          options: [
            { label: { hu: `A legjobb csapatot állítjuk ki`, en: `We field our strongest side` }, eff: { goodwill: 1 },
              reply: { hu: `A csapat a legjobbjaival áll ki – de a BTC ezúttal is erős ellenfél.`, en: `The team turns out at full strength – but BTC are a strong side once again.` } },
            { label: { hu: `Pihentetjük a fáradtakat, a bajnokság fontosabb`, en: `We rest the tired ones – the league matters more` }, eff: { members: 1 },
              reply: { hu: `Érthető – a bajnokságban viszont a BTC el sem indult.`, en: `Understandable – though BTC haven't even entered the league.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `A „hét legjobbja” címet titkos szavazással ítélték oda, és az április 16-i klubvacsorán osztották ki: az első három díjazott Bródy Sándor, Takács Dániel és Weisz Ferenc lett. A tavaszi idény végén az FTC vezette a bajnokságot: 8 mérkőzés, 6 győzelem, 2 döntetlen, 31:4-es gólarány. Az utolsó tavaszi fordulóban a MAFC-ot 14:0-ra verték. Az Ezüstlabdát viszont nem sikerült harmadszor is megnyerni: június 1-jén a Margitszigeten a BTC 3:1-re győzött, így a vándordíj végleges elnyerésére még várni kellett.`,
        en: `The "best of the week" title was awarded by secret ballot and handed out at the club dinner on 16 April: the first three winners were Sándor Bródy, Dániel Takács and Ferenc Weisz. At the end of the spring season the FTC topped the league: 8 matches, 6 wins, 2 draws, goals 31–4. In the last spring round they beat MAFC 14–0. The Silver Ball, however, could not be won a third time: on 1 June on Margaret Island BTC won 3–1, so the challenge trophy would have to wait.`,
      },
      sources: [NS(225), NS(329), NS(330), NAPLO],
    },
    card: { hu: `Veretlen tavasz`, en: `An unbeaten spring` },
  },

  // 2 ── The old boys at Easter
  {
    id: 'y1905-oldboys', art: 'rough',
    photo: { src: 'photos/1905/oldboys-kaposvar.jpg',
      caption: { hu: `FTC Véndicsőség – Kaposvári AC. A Napló a húsvéti mérkőzésnél közli a képet.`, en: `FTC "Old Glory" v Kaposvári AC. The Diary prints the photo with the Easter match.` },
      alt: { hu: `Mérkőzésjelenet: fehér mezes játékosok tülekednek a labdáért, háttérben deszkakerítés és épület`, en: `Match scene: players in white shirts jostle for the ball, a wooden fence and a building behind them` } },
    alt: { hu: `Rajz: régi játékosok bajusszal a pálya szélén`, en: `Drawing: veteran players with moustaches at the side of the pitch` },
    date: { hu: `1905. április 23., vasárnap (húsvét)`, en: `Sunday, 23 April 1905 (Easter)` },
    title: { hu: `A „Vén Dicsőség”`, en: `"Old Glory"` },
    body: {
      hu: [`Húsvétra a Kaposvári AC látogat Budapestre, immár másodszor. Az első csapat helyett a régiek húznak cipőt: a Malaky testvérek, Procskó, Horváth Ferenc.`, `A csapatnak még nincs neve. Mit írjatok az újságnak?`],
      en: [`For Easter, Kaposvári AC are visiting Budapest – for the second time. Instead of the first team, the old hands lace up their boots: the Malaky brothers, Procskó, Ferenc Horváth.`, `The team doesn't have a name yet. What do you tell the paper?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `„Vén Dicsőség” – legyen benne egy kis önirónia`, en: `"Old Glory" – with a touch of self-mockery` }, eff: { goodwill: 3 },
            reply: { hu: `A név megragad – és még évekig hallani fogtok róla.`, en: `The name sticks – and you'll be hearing it for years.` } },
          { label: { hu: `„FTC III.” – maradjunk a tényeknél`, en: `"FTC III" – let's stick to the facts` }, eff: { goodwill: 1 },
            reply: { hu: `Pontos, de unalmas. A régiek mást szeretnének a plakáton látni.`, en: `Accurate, but dull. The veterans would like something else on the poster.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `Húsvét vasárnapján az FTC a „Vén Dicsőség” nevű csapatát állította ki a Soroksári úti pályán. Játszott néhány aktív labdarúgó is, mint a kapus Weinber vagy a fedezetsorban Ordódy, de a többség a régiek közül került ki: Malaky János és Mihály, Procskó, Ullerich, Horváth Ferenc. Heves, gólgazdag küzdelem után 4:4 lett az eredmény. Az öregfiúk az év során 6 hírverő mérkőzést játszottak, ebből 4-et megnyertek; nyáron Óbudán kétszer is fölényesen legyőzték a III. ker. TVE „Régi jó idők” csapatát, a visszavágó után pedig szívesen poharazgattak.`,
        en: `On Easter Sunday the FTC fielded its "Old Glory" side at the Soroksári út ground. A few active players took part – goalkeeper Weinber, Ordódy at half-back – but most were old hands: János and Mihály Malaky, Procskó, Ullerich, Ferenc Horváth. After a fierce, high-scoring contest it ended 4–4. Over the year the old boys played 6 exhibition matches and won 4; in the summer they twice comfortably beat the III. ker. TVE "Good Old Days" side in Óbuda – and after the return match happily raised a glass together.`,
      },
      sources: [NS(253), FN46, NS(371), SV(248), NAPLO],
    },
    card: { hu: `Öregfiúk húsvétja`, en: `An old boys' Easter` },
  },

  // 3 ── Sparta Prague
  {
    id: 'y1905-sparta', art: 'tournament',
    clip: { src: 'photos/1905/sparta-report.jpg', alt: { hu: `Újságkivágás: „FTC.–Sparta 3:2” – a mérkőzés tudósítása az összeállításokkal, bíró Gabrovitz Emil`, en: `Newspaper cutting: "FTC v Sparta 3–2" – match report with the line-ups; referee Emil Gabrovitz` } },
    alt: { hu: `Rajz: játékosok egy kerítéssel övezett pályán`, en: `Drawing: players on a fenced pitch` },
    date: { hu: `1905. június 11., vasárnap`, en: `Sunday, 11 June 1905` },
    title: { hu: `A prágai Sparta ellen`, en: `Against Sparta Prague` },
    body: {
      hu: [`A tavaszi idény zárásaként nemzetközi mérkőzés: a prágai Sparta érkezik. A térfélválasztás joga a vendégeké.`, `Az FTC csatársora jó formában van. Te irányítod a fehér-zöld játékost: rúgj gólt a jobb oldali kapuba!`],
      en: [`To close the spring season, an international match: Sparta of Prague are the visitors. The guests have the choice of ends.`, `The FTC forward line is in good form. You control the white-green player: score in the goal on the right!`],
    },
    play: { type: 'match', opp: `Sparta Praha`, short: `SPA`, oppColor: '#8a1f2b', oppSpeed: 1.8, dur: 45 },
    reveal: {
      text: {
        hu: `Az FTC rögtön támadott, és az 5. percben Pokorny értékesítette Kovács szép beadását. A 18. percben a cseh Koschek kicselezte a kifutó kapust, és egyenlített, de a 40. percben Gorszky lövésével újra az FTC vezetett: félidő 2:1. Fordulás után ismét Kovács adott középre, és Pokorny a kapuba lőtt. A Sparta les miatt tiltakozott, és le akart vonulni, de a bíró erélyes fellépésére folytatták; Bily még szépített. 3:2 – szép nemzetközi siker. A bíró Gabrovitz Emil volt. Szeptemberben a csehek azt is felidézték, hogy a vitát Berán József tapintatos fellépése simította el.`,
        en: `The FTC attacked at once, and in the 5th minute Pokorny converted a fine cross from Kovács. In the 18th minute the Czech Koschek dribbled past the onrushing keeper to equalise, but in the 40th Gorszky's shot put the FTC back in front: 2–1 at half-time. After the break Kovács crossed again and Pokorny scored. Sparta protested for offside and wanted to walk off, but the referee's firm handling kept the game going; Bily pulled one back. 3–2 – a fine international win. The referee was Emil Gabrovitz. In September the Czechs recalled that it was József Berán's tact that had settled the dispute.`,
      },
      sources: [NS(357), SV(323), NAPLO],
    },
    card: { hu: `Győzelem a Sparta ellen`, en: `A win over Sparta` },
  },

  // 4 ── Horgos, Dongó and friends (newspaper detective)
  {
    id: 'y1905-names', art: 'sprint',
    alt: { hu: `Rajz: régi újságkivágások egy íróasztalon, nagyítóval`, en: `Drawing: old newspaper cuttings on a desk, with a magnifying glass` },
    date: { hu: `1905. augusztus 13., vasárnap`, en: `Sunday, 13 August 1905` },
    title: { hu: `Horgos, Dongó és a többiek`, en: `Horgos, Dongó and friends` },
    body: {
      hu: [`A klub atlétikai háziversenyt rendez. A legérdekesebb a pontverseny: összeadják a helyezési számokat, és akié a legkisebb, az nyer.`, `Az eredménylistán viszont ismeretlen nevek is szerepelnek – a lapok megint magyarítottak. Ebben az évben máshol is akadt sajtóhiba. Derítsd ki, kik rejtőznek a nevek mögött!`],
      en: [`The club holds an athletics meeting for its members. The most interesting event is the points contest: the placings are added up, and the lowest total wins.`, `But the results list contains unfamiliar names – the papers have been Magyarising again. There were other misprints this year too. Work out who is behind the names!`],
    },
    play: {
      type: 'detective',
      items: [
        {
          printed: `Horgos L.`, fixed: `Horn K. Lajos`,
          clue: { hu: `Második a 100 yardon és a 402 méteren, első a diszkoszban. A pontverseny győzteseként viszont már „Horn L.” néven szerepel.`, en: `Second in the 100 yards and the 402 metres, first in the discus. Yet as winner of the points contest he appears as "Horn L.".` },
          options: [
            { label: { hu: `Horn K. Lajos, magyarított névvel`, en: `Lajos K. Horn, with his name Magyarised` }, ok: true },
            { label: { hu: `Egy vendégatléta Szegedről`, en: `A guest athlete from Szeged` } },
            { label: { hu: `Horváth Ferenc elírt neve`, en: `A misprint of Ferenc Horváth` } },
          ],
        },
        {
          printed: `Dongó B.`, fixed: `Deutsch Béla`,
          clue: { hu: `Futásban és távolugrásban is indul. Az év bajnokcsapatában 8 mérkőzést játszott – igazi nevén.`, en: `Runs and long-jumps. He played 8 matches for this year's championship team – under his real name.` },
          options: [
            { label: { hu: `Dobronyi Béla`, en: `Béla Dobronyi` } },
            { label: { hu: `Deutsch Béla – „Dongó” a magyarított változat`, en: `Béla Deutsch – "Dongó" is the Magyarised version` }, ok: true },
            { label: { hu: `Egy becenév, valódi neve ismeretlen`, en: `A nickname, real name unknown` } },
          ],
        },
        {
          printed: `Donáth Leó (MTK.)`, fixed: `Donáth Leó (FTC)`,
          clue: { hu: `Július 23., gödöllői úszóverseny. Az FTC fiatal úszója, aki egész évben Váczi Imre mellett versenyez.`, en: `23 July, a swimming gala at Gödöllő. The FTC's young swimmer, who races alongside Imre Váczi all year.` },
          options: [
            { label: { hu: `Átigazolt az MTK-ba`, en: `He has transferred to MTK` } },
            { label: { hu: `Egy másik, MTK-s Donáth`, en: `A different Donáth, from MTK` } },
            { label: { hu: `Nyilvánvaló sajtóhiba: Donáth Leó az FTC úszója`, en: `An obvious misprint: Leó Donáth swims for the FTC` }, ok: true },
          ],
        },
        {
          printed: `Mednyánszky Henrik`, fixed: `Kanitz Henrik`,
          clue: { hu: `November 12.: megnyeri a mellúszók hendikep számát az FTC színeiben. Az úszószakosztály vezetője, oly sok díj felajánlója.`, en: `12 November: wins the breaststroke handicap in FTC colours. Head of the swimming section, the donor of so many prizes.` },
          options: [
            { label: { hu: `Kanitz Henrik, az úszó-osztály elnöke`, en: `Henrik Kanitz, chairman of the swimming section` }, ok: true },
            { label: { hu: `Egy bécsi vendégúszó`, en: `A guest swimmer from Vienna` } },
            { label: { hu: `Váczi Imre álneve`, en: `Imre Váczi under a false name` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `A háziverseny pontversenyét Horn L., azaz Horn K. Lajos nyerte Manglitz Ferenc előtt, aki a különböző versenyszámoknál Horgos néven szerepelt. A lapok magyarítani próbáltak – Deutschból Dongó lett –, de a következetesség nem mindig sikerült. A gödöllői úszóversenyen Donáth Leó mögé tévesen került az MTK felirat, a november 12-i mellúszó-hendikepet nyerő Mednyánszky Henrik pedig nem más, mint Kanitz Henrik, az atlétikai és úszóosztály októberben megválasztott elnöke – aki a jelek szerint úszni is jól tudott.`,
        en: `The points contest was won by Horn L. – Lajos K. Horn – ahead of Ferenc Manglitz; in the individual events he appeared as Horgos. The papers tried to Magyarise names – Deutsch became Dongó – but did not always manage to be consistent. At the Gödöllő gala Leó Donáth was wrongly labelled MTK, and Henrik Mednyánszky, winner of the 12 November breaststroke handicap, was none other than Henrik Kanitz, elected chairman of the athletics and swimming section in October – who could evidently swim rather well himself.`,
      },
      sources: [SV(291), NS(433), { label: `Budapesti Hírlap, Nov 1905, p. 391`, url: `https://adt.arcanum.com/hu/view/BudapestiHirlap_1905_11/?pg=391&layout=s` }, NAPLO],
    },
    card: { hu: `Álnevek a lapban`, en: `Aliases in print` },
  },

  // 5 ── Mourning the captain
  {
    id: 'y1905-beran', art: 'documents',
    photo: { src: 'photos/1905/beran.jpg',
      caption: { hu: `Berán József, az FTC I. csapatának kapitánya (Sport-Világ, 1905)`, en: `József Berán, captain of the FTC first team (Sport-Világ, 1905)` },
      alt: { hu: `Gyászkeretes portré: csíkos mezes fiatal sportoló érmekkel és szalagokkal, mellette asztalon serlegek`, en: `Portrait in a black mourning border: a young sportsman in a striped shirt with medals and ribbons, trophies on a table beside him` } },
    alt: { hu: `Rajz: gyászszalagos jegyzőkönyv az asztalon`, en: `Drawing: minutes with a black ribbon on a desk` },
    date: { hu: `1905. augusztus 14., hétfő`, en: `Monday, 14 August 1905` },
    title: { hu: `Gyászba borul a klub`, en: `The club in mourning` },
    body: {
      hu: [`Feketébe borult az FTC: 22 éves korában elhunyt Berán József, az első csapat játékkapitánya, a választmány tagja.`, `Két napon belül temetik. Utána a klubnak kell döntenie arról, hogyan emlékezzen rá.`],
      en: [`The FTC is in black: József Berán, captain of the first team and a member of the committee, has died at the age of 22.`, `He will be buried within two days. Afterwards the club must decide how to remember him.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Szeptember 10.: a prágai Ramblerek Budapestre érkeznek, és meg akarják látogatni Berán sírját. Mit tesztek?`, en: `10 September: the Prague Ramblers arrive in Budapest and want to visit Berán's grave. What do you do?` },
          options: [
            { label: { hu: `Elkísérjük őket, és tolmácsot is szerzünk`, en: `We go with them and find an interpreter too` }, eff: { goodwill: 3 },
              reply: { hu: `A csehek testületileg mennek ki a temetőbe – a gesztust soha nem felejtik el Ferencvárosban.`, en: `The Czechs go to the cemetery as a team – a gesture Ferencváros will never forget.` } },
            { label: { hu: `Megköszönjük, de a gyász a családé`, en: `We thank them, but grief belongs to the family` }, eff: {},
              reply: { hu: `Tapintatos – de a vendégek ragaszkodnak hozzá, hogy leróják kegyeletüket.`, en: `Tactful – but the visitors insist on paying their respects.` } },
          ],
        },
        {
          prompt: { hu: `Szeptember 17., az első őszi bajnoki az UTE ellen. Hogyan kezdjen a csapat?`, en: `17 September, the first autumn league match, against UTE. How should the team begin?` },
          options: [
            { label: { hu: `Gyászszünettel a kezdés előtt`, en: `With a pause of mourning before kick-off` }, eff: { goodwill: 2 },
              reply: { hu: `A két csapat némán áll a pályán, mielőtt a bíró sípjába fúj.`, en: `Both teams stand in silence on the pitch before the referee blows his whistle.` } },
            { label: { hu: `Úgy, ahogy ő akarná: játékkal`, en: `The way he would have wanted: by playing` }, eff: { goodwill: 1 },
              reply: { hu: `A játékosok mégis megállnak egy percre – nélküle nem megy.`, en: `The players stop for a moment anyway – it isn't the same without him.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Berán József önkéntes tizedes, a klub választmányának tagja és az első csapat kapitánya 1905. augusztus 14-én, 22 évesen hunyt el; augusztus 16-án temették. Barátjáról, sporttársáról Horváth Ferenc írt nekrológot. Szeptember 10-én a prágai Ramblerek testületileg felkeresték a sírját, és hatalmas babérkoszorút helyeztek el; dr. Petrik Ottokár kiváló tehetségű, fair játékosként méltatta, a beszédet Hajós Alfréd tolmácsolta. Az őszi első bajnokin az UTE ellen gyászszünettel emlékeztek rá, az FTC 3:1-re nyert. A Napló szerint az őszi visszaesés oka nyilván az ő elvesztésének feldolgozása volt.`,
        en: `József Berán – volunteer corporal, member of the club committee and captain of the first team – died on 14 August 1905, aged 22; he was buried on 16 August. Ferenc Horváth wrote an obituary of his friend and team-mate. On 10 September the Prague Ramblers visited his grave as a team and laid a huge laurel wreath; Dr Ottokár Petrik praised him as a gifted, fair player, with Alfréd Hajós interpreting. At the first autumn league match, against UTE, the teams paused in mourning, and the FTC won 3–1. As the Diary sees it, the autumn slump surely came from coming to terms with his loss.`,
      },
      sources: [NS(479), SV(288), SV(293), SV(323), NS(546), NAPLO],
    },
    card: { hu: `Búcsú Berán Józseftől`, en: `Farewell to József Berán` },
  },

  // 6 ── Váczi in Abbazia
  {
    id: 'y1905-vaczi', art: 'sprint',
    photo: { src: 'photos/1905/vaczi.jpg',
      caption: { hu: `Váczi Imre, az FTC mellúszója (Nemzeti Sport, 1905)`, en: `Imre Váczi, the FTC's breaststroke swimmer (Nemzeti Sport, 1905)` },
      alt: { hu: `Ovális portré: öltönyös, nyakkendős fiatalember szalmakalappal a kezében`, en: `Oval portrait: a young man in a suit and tie, holding a straw hat` } },
    alt: { hu: `Rajz: úszók a rajtkövön`, en: `Drawing: swimmers on the starting blocks` },
    date: { hu: `1905. szeptember 8., péntek`, en: `Friday, 8 September 1905` },
    title: { hu: `Váczi és az óriás`, en: `Váczi and the giant` },
    body: {
      hu: [`A fiatal Váczi Imre egész nyáron szinte minden versenyét megnyerte, Bécsben is. Most Abbáziába utazik, egy nagy nemzetközi versenyre.`, `Az ellenfél Schwarz, a németek világhírű mellúszója – valóságos óriás, rendkívül hosszú karokkal.`],
      en: [`Young Imre Váczi has won almost every race he entered all summer, Vienna included. Now he travels to Abbazia for a big international gala.`, `His rival is Schwarz, Germany's world-famous breaststroke swimmer – a giant of a man with extraordinarily long arms.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `A start után Schwarz hatalmas csapásokkal elhúz. Mit tanácsolsz Váczinak?`, en: `After the start Schwarz pulls away with huge strokes. What do you advise Váczi?` },
          options: [
            { label: { hu: `Ne essen pánikba, a saját tempójában ússzon`, en: `Don't panic – swim at your own pace` }, eff: { goodwill: 2 },
              reply: { hu: `Váczi egyre jobban lendületbe jön – és métereket hoz vissza.`, en: `Váczi builds momentum – and claws back the metres.` } },
            { label: { hu: `Azonnal kapcsoljon rá, tartsa a lépést`, en: `Go flat out at once and keep up with him` }, eff: {},
              reply: { hu: `Kockázatos – de Váczi stílusa szerencsére hosszú távon is kitart.`, en: `Risky – but luckily Váczi's style holds up over the distance.` } },
          ],
        },
        {
          prompt: { hu: `Hány éves Váczi Imre, és hány versenyt nyert addig?`, en: `How old is Imre Váczi, and how many races has he won so far?` },
          options: [
            { label: { hu: `25 éves, 5 győzelem`, en: `25, with 5 wins` }, retry: true,
              reply: { hu: `Ennél jóval fiatalabb – és alig egy éve sportol. Próbáld újra!`, en: `Much younger than that – and he's only been swimming competitively for a year. Try again!` } },
            { label: { hu: `19 éves, 19 indulás, 19 győzelem`, en: `19, with 19 starts and 19 wins` }, eff: { members: 3, goodwill: 1 },
              reply: { hu: `Így van: eddig veretlen.`, en: `That's right: unbeaten so far.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Schwarz a start után 20 méternél mintegy 5 méter előnybe került, de Váczi méterről méterre dolgozta le a hátrányát; 100 méternél utolérte, fej-fej mellett haladtak, végül Váczi gyönyörű hajrában két testhosszal győzött, a közönség szűnni nem akaró ovációja közepette. A Nemzeti Sport szerint a 19 éves, alig egy éve sportoló úszó addig 19 versenyén 19-szer győzött, és ez a siker a világ legjobb mellúszói közé emelte. Az év végére Európa egyik legjobb mellúszója lett.`,
        en: `After the start Schwarz led by about 5 metres at 20 metres, but Váczi clawed it back metre by metre; at 100 metres he drew level, they swam neck and neck, and in the end Váczi won by two body lengths with a superb finish, to endless applause. According to Nemzeti Sport the 19-year-old, who had been competing for barely a year, had won all 19 of his races, and this victory placed him among the world's best breaststroke swimmers. By the end of the year he was one of the best in Europe.`,
      },
      sources: [NS(526), NS(524), NS(528), NAPLO],
    },
    card: { hu: `Az abbáziai diadal`, en: `Triumph in Abbazia` },
  },

  // 7 ── The first bribery scandal
  {
    id: 'y1905-scandal', art: 'documents',
    clip: { src: 'photos/1905/verdict.jpg', alt: { hu: `Újságkivágás: kivonat az 1906. július 27-i közgyűlés jegyzőkönyvéből – 20 szavazattal 4 ellenében a két pontot nem adják meg a Postásnak, új mérkőzést nem engedélyeznek`, en: `Newspaper cutting: extract from the minutes of the general meeting of 27 July 1906 – by 20 votes to 4 the two points are not awarded to Postás, and no replay is allowed` } },
    alt: { hu: `Rajz: iratok és pecsétek egy zöld posztós asztalon`, en: `Drawing: papers and seals on a green baize table` },
    date: { hu: `1905. november 12., vasárnap`, en: `Sunday, 12 November 1905` },
    title: { hu: `Bundaügy`, en: `The fix` },
    body: {
      hu: [`Az FTC már csak jobb gólarányával vezet a Postás előtt. Az MTK–FTC rangadót a felázott pálya miatt csak barátságosként játsszák le, 0:0. A Postás eközben 7:0-ra veri a Főv. TC-t.`, `Másnap az újság azt írja: a Főv. TC két legjobbját, Ruszt és Roózt megvesztegették. Mit tesz az FTC vezetése?`],
      en: [`The FTC now leads Postás only on goal ratio. The MTK v FTC top match is played only as a friendly because of the waterlogged pitch: 0–0. Meanwhile Postás beat Főv. TC 7–0.`, `The next day a newspaper reports that Főv. TC's two best players, Rusz and Roóz, had been bribed. What does the FTC's leadership do?`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Hogyan reagálsz?`, en: `How do you respond?` },
          options: [
            { label: { hu: `Kivárunk, és a szövetségre bízzuk a vizsgálatot`, en: `We wait and leave the inquiry to the federation` }, eff: { goodwill: 3 },
              reply: { hu: `Bölcs döntés – bár senki sem sejti, meddig fog tartani.`, en: `A wise choice – though nobody suspects how long it will take.` } },
            { label: { hu: `Azonnal követeljük a bajnoki címet`, en: `We demand the title at once` }, eff: { goodwill: -2 },
              reply: { hu: `A lapok szerint ez nem túl elegáns – és a Postás kétségbeesetten cáfol és fenyegetőzik.`, en: `The papers find that rather unseemly – and Postás deny everything and make threats.` } },
          ],
        },
        {
          prompt: { hu: `Mennyi idő telik el a vitás mérkőzés és a jogerős bajnokhirdetés között?`, en: `How long passes between the disputed match and the final declaration of the champions?` },
          options: [
            { label: { hu: `Három hét`, en: `Three weeks` }, retry: true,
              reply: { hu: `Ó, ennél sokkal több – a szövetség még tavasszal is tanúkat hallgat. Próbáld újra!`, en: `Oh, much longer – the federation is still hearing witnesses in the spring. Try again!` } },
            { label: { hu: `Több mint nyolc hónap`, en: `More than eight months` }, eff: { goodwill: 2, members: 5 },
              reply: { hu: `Így van: a döntés csak 1906. július 27-én születik meg.`, en: `Correct: the decision comes only on 27 July 1906.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Kitört az első magyar bundaügy. Az FTC közben kikapott a 33 FC-től, az MTK elleni meccs ködben félbeszakadt, majd az MTK lemondta a folytatást, így a két pontot az FTC kapta – a Postás mégis két ponttal előzte. 1906 márciusában a Postás kapitányát, Bienenstock Samut és a Főv. TC két játékosát, Roóz Ernőt és Rusz Miklóst örökre eltiltották; májusban a Postást kihirdették bajnoknak, és meg is ünnepelték. Ekkor azonban Roóz beismerte a vesztegetést. Júniusban a mérkőzést megsemmisítették, július 27-én a rendkívüli közgyűlés 20:4 arányban elutasította a Postás fellebbezését: az 1905. évi bajnok az FTC lett.`,
        en: `Hungary's first match-fixing scandal had broken. Meanwhile the FTC lost to 33 FC, the match against MTK was abandoned in fog, and MTK then declined to finish it, so the two points went to the FTC – yet Postás still finished two points ahead. In March 1906 Postás captain Samu Bienenstock and Főv. TC's Ernő Roóz and Miklós Rusz were banned for life; in May Postás were declared champions and celebrated. Then Roóz admitted taking the bribe. In June the match was annulled, and on 27 July an extraordinary general meeting rejected Postás's appeal by 20 votes to 4: the 1905 champions were the FTC.`,
      },
      sources: [BH372, NS(694), NS6(152), NS6(402), NS6(465), NAPLO],
    },
    card: { hu: `Bajnok a zöld asztalnál`, en: `Champions in the boardroom` },
  },
];

ACTS.push({
  id: '1905', year: 1905, cover: 'documents', scenes: SCENES_1905,
  num: { hu: `VII. felvonás`, en: `Act VII` },
  title: { hu: `Bajnokság a zöld asztalnál`, en: `A Title Won in the Boardroom` },
  blurb: { hu: `Veretlen tavasz, győzelem a Sparta ellen, a csapatkapitány halála – és az első magyar bundaügy.`, en: `An unbeaten spring, a win over Sparta, the death of the captain – and Hungary's first match-fixing scandal.` },
  start: { members: 200, funds: 90, goodwill: 30 },
  end: {
    title: { hu: `Összesítés – 1905`, en: `The year in review – 1905` },
    lead: { hu: `Erős tavasz, gyászos nyár és nehéz ősz után az FTC – csak 1906. július 27-én, a zöld asztalnál – másodszor lett magyar bajnok.`, en: `After a strong spring, a summer of mourning and a hard autumn, the FTC became Hungarian champions for the second time – though only on 27 July 1906, in the boardroom.` },
    facts: {
      hu: [
        `Az FTC másodszor nyerte meg a bajnokságot: 16 mérkőzés, 11 győzelem, 4 döntetlen, 1 vereség, 54:12-es gólarány. A legtöbbet, 15-ször Gorszky Tivadar és Weisz Ferenc játszott.`,
        `Az úszók – élükön az Európa egyik legjobb mellúszójává érett Váczi Imrével – 29 első, 13 második és 18 harmadik helyet szereztek.`,
        `A vízilabdázók a bajnokságban ismét a 4. helyen végeztek; kerékpárban Ligeti Gyula 3 első, 3 második és 2 harmadik helyet szerzett.`,
        `November 1-jén elindult a klubban a vívás: egy hét alatt 40 jelentkező akadt.`,
        `A „Vén Dicsőség” öregfiúcsapat 6 hírverő mérkőzésből 4-et megnyert; a Szövetségi díjban a címvédő FTC II. a 3. helyen végzett.`,
      ],
      en: [
        `The FTC won the championship for the second time: 16 matches, 11 wins, 4 draws, 1 defeat, goals 54–12. Tivadar Gorszky and Ferenc Weisz played the most, 15 times each.`,
        `The swimmers – led by Imre Váczi, now one of Europe's best breaststroke swimmers – won 29 firsts, 13 seconds and 18 thirds.`,
        `The water polo team again finished 4th in the championship; in cycling Gyula Ligeti took 3 firsts, 3 seconds and 2 thirds.`,
        `Fencing began at the club on 1 November: 40 people signed up within a week.`,
        `The "Old Glory" veterans' side won 4 of its 6 exhibition matches; in the Federation Prize the holders, FTC II, finished 3rd.`,
      ],
    },
  },
});
})();
