// Napló 1908 – Act X, based on "Új FTC Napló – Az 1908. év történései"
// (compiled by the Fradi Múzeum) and the sources it cites.
// Dialogue and choices are game fiction; reveals follow the diary.
(() => {
const NAPLO = { label: { hu: `Új FTC Napló – 1908 (Fradi Múzeum)`, en: `New FTC Diary – 1908 (Fradi Museum)` } };
const SV = pg => ({ label: `Sport-Világ, 1908, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1908/?pg=${pg}&layout=s` });
const NS = pg => ({ label: `Nemzeti Sport, 1908, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/NemzetiSport_1908_2/?pg=${pg}&layout=s` });
const SK13 = { label: `Sportkönyvek 35, p. 13`, url: `https://adt.arcanum.com/hu/view/Sportkonyvek_035/?pg=13&layout=s` };
const TV171 = { label: `Tolnai Világlapja, 1908, p. 171`, url: `https://adt.arcanum.com/hu/view/TolnaiVilaglapja_1908_02/?pg=171&layout=s` };
const TV382 = { label: `Tolnai Világlapja, 1908, p. 382`, url: `https://adt.arcanum.com/hu/view/TolnaiVilaglapja_1908_02/?pg=382&layout=s` };
const AU308 = { label: `Az Újság, May 1908, p. 308`, url: `https://adt.arcanum.com/hu/view/AzUjsag_1908-05_2/?pg=308&layout=s` };
const AU17 = { label: `Az Újság, Jun 1908, p. 17`, url: `https://adt.arcanum.com/hu/view/AzUjsag_1908_06/?pg=17&layout=s` };
const AU185 = { label: `Az Újság, Jun 1908, p. 185`, url: `https://adt.arcanum.com/hu/view/AzUjsag_1908_06/?pg=185&layout=s` };
const MO740 = { label: `Magyarország, May 1908, p. 740`, url: `https://adt.arcanum.com/hu/view/Magyarorszag_1908_05/?pg=740&layout=s` };
const FK170 = { label: `Fővárosi Közlöny, 1908, p. 170`, url: `https://adt.arcanum.com/hu/view/FovarosiKozlony_1908_2/?pg=170&layout=s` };

const SCENES_1908 = [
  // 1 ── Five in the national team
  {
    id: 'y1908-national', art: 'firstxi',
    alt: { hu: `Rajz: zöld-fehér játékosok sorban, mellettük a nemzeti színek`, en: `Drawing: green-and-white players in a row beside the national colours` },
    date: { hu: `1908. április 5., vasárnap`, en: `Sunday, 5 April 1908` },
    title: { hu: `Öten a válogatottban`, en: `Five in the national team` },
    body: {
      hu: [`Ragyogó a tavasz: a bajnoki nyitányon visszavágás a MAC-nak, a bécsi Germania 8:1-re, a Főv. TC 7:1-re kap ki.`, `A szövetségi kapitány az év első válogatott mérkőzésére, Csehország ellen, öt ferencvárosit hív meg. Segíts összeállítani a listát!`],
      en: [`A glittering spring: revenge on MAC in the league opener, Germania of Vienna beaten 8–1, Főv. TC 7–1.`, `For the year's first international, against Bohemia, the national team captain calls up five FTC players. Help put the list together!`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Az öt ferencvárosi közül egy újonc. Ki az?`, en: `One of the five FTC men is a newcomer. Who is it?` },
          options: [
            { label: { hu: `Koródy Károly, a csatár`, en: `Károly Koródy, the forward` }, eff: { goodwill: 2 },
              reply: { hu: `Így van – Koródy személyében újoncot avat az FTC.`, en: `Correct – in Koródy the FTC gives the national team a debutant.` } },
            { label: { hu: `Egy védő a hátsó sorból`, en: `A defender from the back line` }, retry: true,
              reply: { hu: `Nem – az újonc a támadósorból kerül ki. Próbáld újra!`, en: `No – the newcomer comes from the forward line. Try again!` } },
          ],
        },
        {
          prompt: { hu: `Június 10.: először jön Budapestre az angol válogatott. Hány FTC-játékos legyen a csapatban?`, en: `10 June: England's national team comes to Budapest for the first time. How many FTC players should be in the side?` },
          options: [
            { label: { hu: `Amennyi csak lehet – ők vannak a legjobb formában`, en: `As many as possible – they're in the best form` }, eff: { goodwill: 2, members: 5 },
              reply: { hu: `A kapitány is így gondolja: soha nem látott számban, hatan kapnak helyet.`, en: `The captain agrees: a never-before-seen six get a place.` } },
            { label: { hu: `Elég három, legyen egyensúly a klubok között`, en: `Three is enough – keep a balance between clubs` }, eff: {},
              reply: { hu: `Diplomatikus – de a kapitány másképp dönt, és az FTC-re épít.`, en: `Diplomatic – but the captain decides otherwise and builds on the FTC.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Április 5-én 9000 néző előtt fölényesen verte a magyar válogatott a cseheket; az öt ferencvárosi között Koródy Károly újonc volt. Május 3-án Bécsben, ismét öt FTC-játékossal, súlyos vereség jött. Június 10-én az angolok ellen hatan játszottak: a csatársor Borbással kiegészítve ferencvárosi volt, Rónai ekkor mutatkozott be. Az eredmény ugyanaz lett, mint az FTC manchesteriek elleni meccsén: 0:7. November 1-jén Budapesten sikerült a visszavágás Ausztria ellen – a négy ferencvárosi közül Schlosser és Koródy gólt is lőtt.`,
        en: `On 5 April, before 9,000 spectators, Hungary beat Bohemia convincingly; among the five FTC men Károly Koródy was a debutant. On 3 May in Vienna, again with five FTC players, came a heavy defeat. On 10 June six played against England: the forward line, completed by Borbás, was all FTC, and Rónai made his debut. The score was the same as in the FTC's match against Manchester United: 0–7. On 1 November in Budapest Hungary got revenge on Austria – of the four FTC players, Schlosser and Koródy both scored.`,
      },
      sources: [SK13, SV(53), SV(76), NAPLO],
    },
    card: { hu: `Ferencvárosi válogatott`, en: `An FTC national team` },
  },

  // 2 ── The Easter Cup
  {
    id: 'y1908-easter', art: 'tournament',
    photo: { src: 'photos/1908/easter-final.jpg',
      caption: { hu: `A húsvéti serleg döntője: az FTC ötödik gólja az MTK ellen. A korabeli lap saját fényképészének pillanatfelvétele.`, en: `The Easter Cup final: the FTC's fifth goal against MTK. A snapshot by the paper's own photographer.` },
      alt: { hu: `Mérkőzésfotó: csíkos mezes játékos a kapu előtt, háttérben fedett lelátó és nézők`, en: `Match photo: a player in a striped shirt in front of goal, a covered stand and spectators behind` } },
    alt: { hu: `Rajz: ezüst serleg zászlókkal díszített pálya szélén`, en: `Drawing: a silver cup beside a pitch decked with flags` },
    date: { hu: `1908. április 19–20., húsvét`, en: `19–20 April 1908, Easter` },
    title: { hu: `A Húsvéti-serleg`, en: `The Easter Cup` },
    body: {
      hu: [`Új ötlet: a négy legjobb csapat – FTC, MTK, BTC és MAC – közösen alapított serlegért játszik, rajta mind a négy címer. Az elődöntőben a MAC-ot 2:0-ra verte az FTC.`, `Húsvéthétfőn jön a döntő a millenáris pályán, az MTK ellen. Te irányítod a zöld-fehér játékost: rúgj gólt a jobb oldali kapuba!`],
      en: [`A new idea: the four best teams – FTC, MTK, BTC and MAC – play for a cup they founded together, with all four crests on it. In the semi-final the FTC beat MAC 2–0.`, `On Easter Monday comes the final at the Millenáris ground, against MTK. You control the green-and-white player: score in the goal on the right!`],
    },
    play: { type: 'match', opp: `MTK`, short: `MTK`, oppColor: '#2f5fa8', oppSpeed: 1.7, dur: 45 },
    reveal: {
      text: {
        hu: `A MAC nagyon készült, hiszen már a bajnokin és az Ezüstlabdáért is kikapott ezen a tavaszon – az elődöntőt is elvesztette, 2:0-ra. A döntő óriási közönséget vonzott, az eredmény pedig olyan elsöprő lett, amire senki sem számított: FTC–MTK 6:0 (félidőben 4:0). Utána a serleget már a győztes csapattal fényképezték – az FTC meze a történelem során először volt keresztcsíkos. A csapat: Rumbold, Fritz, Manglitz; Weinber, Bródy, Gorszky; Rónai, Weisz, Koródy, Schlosser, Szeitler.`,
        en: `MAC had prepared hard, having already lost to the FTC in the league and for the Silver Ball that spring – and they lost the semi-final too, 2–0. The final drew a huge crowd, and the result was more crushing than anyone expected: FTC 6, MTK 0 (4–0 at half-time). Afterwards the cup was photographed with the winners – for the first time in history the FTC wore hooped shirts. The team: Rumbold, Fritz, Manglitz; Weinber, Bródy, Gorszky; Rónai, Weisz, Koródy, Schlosser, Szeitler.`,
      },
      sources: [SV(114), SV(127), TV171, NAPLO],
    },
    card: { hu: `Hat gól húsvétra`, en: `Six goals for Easter` },
  },

  // 3 ── Manchester United in Budapest
  {
    id: 'y1908-manutd', art: 'rough',
    photo: { src: 'photos/1908/manutd-teams.jpg',
      caption: { hu: `A Manchester United (állók) és az FTC (ülők) csapata a millenáris versenypályán. A korabeli felirat szerint a küzdelem „rendkívül elkeseredett” volt.`, en: `Manchester United (standing) and the FTC (seated) at the Millenáris track. According to the original caption the contest was "extremely bitter".` },
      alt: { hu: `Csoportkép: sötét mezes angolok állnak, előttük csíkos mezes ferencvárosiak ülnek`, en: `Group photo: the English in dark shirts standing, the FTC players in striped shirts seated in front` } },
    alt: { hu: `Rajz: tolongó játékosok, a bíró közéjük lép`, en: `Drawing: players jostling, the referee stepping between them` },
    date: { hu: `1908. május 24., vasárnap`, en: `Sunday, 24 May 1908` },
    title: { hu: `Jön a Manchester United`, en: `Manchester United are coming` },
    body: {
      hu: [`Az angol Manchester United Budapesten! Pénteken egy kombinált csapattal játszottak – Rónai gólt is lőtt –, vasárnap az FTC következik, egyedül.`, `Rekordszámú néző gyűlik össze. A mérkőzés hamar kemény lesz…`],
      en: [`England's Manchester United in Budapest! On Friday they played a combined team – Rónai even scored – and on Sunday it's the FTC's turn, on its own.`, `A record crowd gathers. The match soon turns rough…`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Manglitz korán megsérül, cserélni nem lehet. Mit teszel?`, en: `Manglitz is injured early and there are no substitutes. What do you do?` },
          options: [
            { label: { hu: `Tízen is végigharcoljuk`, en: `We fight on with ten` }, eff: { goodwill: 2 },
              reply: { hu: `A csapat nem adja fel – a végén Weinber is megsérül, kilencen fejezik be.`, en: `The team won't give up – Weinber is hurt too, and they finish with nine.` } },
            { label: { hu: `Hátrébb vonjuk a csatárokat, védekezünk`, en: `Pull the forwards back and defend` }, eff: { goodwill: 1 },
              reply: { hu: `Okos gondolat, de az angolok így is sorra találnak be.`, en: `A sensible idea, but the English keep scoring anyway.` } },
          ],
        },
        {
          prompt: { hu: `Néhány angol játékos durváskodik, egyikük a bíróra is kezet emel. A tribün forr. Mit üzensz a szurkolóknak?`, en: `Some English players turn violent; one even raises a hand to the referee. The stand is boiling. What message do you send the fans?` },
          options: [
            { label: { hu: `Nyugalom – a sportszerűség a mi oldalunkon van`, en: `Stay calm – sportsmanship is on our side` }, eff: { goodwill: 3 },
              reply: { hu: `Bölcs szó – de a ferencvárosi közönség már akkor is érzelemdúsan reagált.`, en: `Wise words – but even then the Ferencváros crowd reacted with plenty of emotion.` } },
            { label: { hu: `Hadd fütyüljenek, megérdemlik`, en: `Let them whistle – they deserve it` }, eff: { goodwill: -2 },
              reply: { hu: `A hangulat elszabadul – ez sem a sportpályára való.`, en: `The mood gets out of hand – that doesn't belong on a sports ground either.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Rekordszámú néző előtt az angolok meglepődtek: két nappal korábbihoz képest mást kellett játszaniuk, mert az FTC igen agilis volt. A bíró, Gabrovitz Emil szíve néha hazahúzott. Az eredmény 7:0 lett az angoloknak – igaz, az FTC Manglitz sérülése után csaknem végig tízen, a végén Weinber sérülésével kilencen játszott. Néhány angol súlyosan sportszerűtlen volt, még a bíróra is kezet emelt, és a közönség is indulatosan reagált. A Napló szerint volt egy meccs, amelyről még sokáig beszélt Pest.`,
        en: `Before a record crowd the English were surprised: they had to play differently from two days earlier, because the FTC were so lively. The referee, Emil Gabrovitz, sometimes leaned towards the home side. The score was 7–0 to the English – though after Manglitz's injury the FTC played almost the whole match with ten, and with Weinber also hurt they finished with nine. Some English players were grossly unsporting, even raising a hand to the referee, and the crowd reacted angrily. As the Diary puts it, this was a match Budapest talked about for a long time.`,
      },
      sources: [SV(181), SV(182), AU308, TV382, NAPLO],
    },
    card: { hu: `Lecke Manchesterből`, en: `A lesson from Manchester` },
  },

  // 4 ── Three trophies
  {
    id: 'y1908-trophies', art: 'dinner',
    photo: { src: 'photos/1908/ftc-vienna.jpg',
      caption: { hu: `Az FTC Bécsben. A korabeli felirat szerint: Gorszky, Koródy, Szeitler, Weinber, Rumbold, Schlosser, Bródy, Weisz, Rónai, Fritz, Kucsera.`, en: `The FTC in Vienna. According to the original caption: Gorszky, Koródy, Szeitler, Weinber, Rumbold, Schlosser, Bródy, Weisz, Rónai, Fritz, Kucsera.` },
      alt: { hu: `Csapatkép: csíkos mezes játékosok két sorban egy reklámfelirat alatti kapu előtt`, en: `Team photo: players in striped shirts in two rows in front of a goal beneath an advertising sign` } },
    alt: { hu: `Rajz: terített asztal, rajta serlegek`, en: `Drawing: a laid table with cups on it` },
    date: { hu: `1908. június 7. – július 9.`, en: `7 June – 9 July 1908` },
    title: { hu: `Három díj egy tavasz alatt`, en: `Three trophies in one spring` },
    body: {
      hu: [`Bécsben is nyert a csapat a Rapid elleni visszavágón. Hátravan még a Corinthian-vándordíj döntője a II. osztályú NSC ellen, és az Ezüstlabda – ehhez már csak egy győzelem kell a végleges elnyeréshez.`, `Két döntést kell meghoznod.`],
      en: [`The team also won in Vienna, in the return match against Rapid. Still to come: the final of the Corinthian Challenge Trophy against Division II's NSC, and the Silver Ball – where just one more win is needed to keep it for good.`, `You have two decisions to make.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `A döntő napján a második csapatot hírverő meccsre hívják Szegedre. Elengeded?`, en: `On the day of the final the second team is invited to Szeged for an exhibition match. Do you let them go?` },
          options: [
            { label: { hu: `Igen – mutassuk meg a futballt a Tisza partján is`, en: `Yes – let's show football on the banks of the Tisza too` }, eff: { members: 5, goodwill: 2 },
              reply: { hu: `A második csapat győzelemmel mutatkozik be Szegeden.`, en: `The second team introduces itself in Szeged with a win.` } },
            { label: { hu: `Nem – maradjanak itthon tartaléknak`, en: `No – keep them at home as reserves` }, eff: {},
              reply: { hu: `Biztonságos, de az első csapatnak nincs szüksége rájuk.`, en: `Safe, but the first team doesn't need them.` } },
          ],
        },
        {
          prompt: { hu: `Július 9.: lakoma a tavaszi sikerek tiszteletére. Kit lepjenek meg a játékosok emléktárggyal?`, en: `9 July: a banquet to celebrate the spring. Whom should the players surprise with a keepsake?` },
          options: [
            { label: { hu: `Malaky Mihályt, a csapat „atyját”`, en: `Mihály Malaky, the team's "father"` }, eff: { goodwill: 3 },
              reply: { hu: `A játékosok nemcsak kapnak érmeket, adnak is: Malaky Mihály értékes emléktárgyat kap.`, en: `The players don't just receive medals – they give too: Mihály Malaky gets a valuable keepsake.` } },
            { label: { hu: `Senkit – az érmek nekik járnak`, en: `Nobody – the medals are for them` }, eff: { goodwill: -1 },
              reply: { hu: `A csapat másképp gondolja, és meglepi a vezetőjét.`, en: `The team sees it differently and surprises its manager.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `A Rapid elleni bécsi revans után a Napló szerint egyértelmű volt: akkoriban az FTC volt a jobb csapat. Június 7-én a Margitszigeten mintegy ezerötszáz néző előtt az első Corinthian-vándordíjat 5:0-val nyerte el az NSC ellen, a második csapat pedig Szegeden győzött. Június 18-án, úrnapján az FTC 7:2-re verte a BAK-ot, és negyedszer hódította el az Ezüstlabdát. Július 9-én lakomán ünnepelték a Húsvéti-serleget, a Corinthian-díjat és az Ezüstlabdát nyert csapatot, amely Malaky Mihályt értékes emléktárggyal lepte meg.`,
        en: `After the return match against Rapid in Vienna, the Diary says it was clear: at the time the FTC were the better team. On 7 June on Margaret Island, before about 1,500 spectators, the FTC won the first Corinthian Challenge Trophy 5–0 against NSC, while the second team won in Szeged. On 18 June, Corpus Christi, the FTC beat BAK 7–2 and won the Silver Ball for the fourth time. On 9 July a banquet celebrated the team that had won the Easter Cup, the Corinthian Trophy and the Silver Ball – and the team presented Mihály Malaky with a valuable keepsake.`,
      },
      sources: [AU17, AU185, SV(219), SV(234), NAPLO],
    },
    card: { hu: `Serlegek tavasza`, en: `A spring of cups` },
  },

  // 5 ── A new ground?
  {
    id: 'y1908-ground', art: 'build',
    alt: { hu: `Rajz: üres telek mérőszalaggal és tervrajzzal`, en: `Drawing: an empty plot with a measuring tape and plans` },
    date: { hu: `1908. május 30. – július 6.`, en: `30 May – 6 July 1908` },
    title: { hu: `Új pálya kellene`, en: `A new ground is needed` },
    body: {
      hu: [`Az FTC gyorsan kinőtte a Soroksári úti pályát – nincs hely sem a közönségnek, sem az atlétáknak.`, `A főváros pénzügyi bizottmánya napirendre veszi a klub kérelmét. Te képviseled az FTC-t.`],
      en: [`The FTC quickly outgrew its Soroksári út ground – there's no room for the crowds or for the athletes.`, `The city's finance committee puts the club's request on its agenda. You represent the FTC.`],
    },
    play: {
      type: 'steps',
      steps: [{
        prompt: { hu: `Mit kérsz a fővárostól?`, en: `What do you ask the city for?` },
        options: [
          { label: { hu: `Az Üllői úti területet egy új sporttelephez`, en: `The Üllői út plot for a new sports ground` }, eff: { goodwill: 2 },
            reply: { hu: `A kezdeti lépések biztatók – de a végső döntés júliusban születik.`, en: `The first steps look promising – but the final decision comes in July.` } },
          { label: { hu: `Csak a régi pálya bérletének meghosszabbítását`, en: `Just an extension of the lease on the old ground` }, eff: { funds: 5 },
            reply: { hu: `Szerény kérés – de a klub ennél nagyobbat álmodik.`, en: `A modest request – but the club dreams bigger.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `Május 30-án a főváros pénzügyi és gazdasági bizottmánya tárgyalta az FTC új sportpályára vonatkozó igényét. Július 6-án a törvényhatósági bizottság közgyűlése elé került a kérelem, és kellemetlen hír érte az egyesületet: a kinézett Üllői úti területet a főváros egyelőre nem engedte át, viszont további hat évvel meghosszabbították a Soroksári úti pálya használati szerződését. A Napló szerint a pályahiány az atlétikán is meglátszott: egész évben csak hat dobogós helyet szereztek.`,
        en: `On 30 May the city's finance and economic committee discussed the FTC's request for a new ground. On 6 July the request went before the municipal assembly, and the club got bad news: for now the city would not release the Üllői út plot it had its eye on, although the lease on the Soroksári út ground was extended by another six years. According to the Diary, the lack of a ground showed in athletics too: the whole year brought only six podium places.`,
      },
      sources: [MO740, FK170, NAPLO],
    },
    card: { hu: `Várni kell a pályára`, en: `The ground must wait` },
  },

  // 6 ── FTC v MTK in the shadow of the feud
  {
    id: 'y1908-mtk', art: 'derby',
    photo: { src: 'photos/1908/weisz-ferenc.jpg',
      caption: { hu: `Weisz Ferenc, akit az MTK elleni mérkőzés után köszöntöttek, mert 150. alkalommal játszott az FTC első csapatában.`, en: `Ferenc Weisz, honoured after the MTK match for playing his 150th game for the FTC first team.` },
      alt: { hu: `Ovális portré: öltönyös, nyakkendős fiatalember, fölötte és alatta újságszöveg`, en: `Oval portrait: a young man in a suit and tie, with newspaper text above and below` } },
    clip: { src: 'photos/1908/mtk-report.jpg', alt: { hu: `Újságkivágás: „I. osztályú bajnokság. FTC győz MTK ellen 4:2 (félidő 1:1)”`, en: `Newspaper cutting: "Division I championship. FTC beat MTK 4–2 (half-time 1–1)"` } },
    alt: { hu: `Rajz: két csapat a középkezdésnél, feszült tribün`, en: `Drawing: two teams at kick-off, a tense stand` },
    date: { hu: `1908. november 8., vasárnap`, en: `Sunday, 8 November 1908` },
    title: { hu: `Rangadó viszály után`, en: `A derby after a feud` },
    body: {
      hu: [`Tavasszal a „csodagyerek” úszó, Toldi Ödön az MTK-hoz igazolt. Az FTC professzionalizmussal vádolta őt és az MTK-t, az MTK pedig bojkottálta az FTC úszó- és atlétikai versenyeit.`, `Ilyen előzmények után jön a bajnoki: az MTK címvédőként, az FTC címkövetelőként lép pályára. Dönts a pályán!`],
      en: [`In the spring the swimming "wonder boy" Ödön Toldi moved to MTK. The FTC accused him and MTK of professionalism, and MTK boycotted the FTC's swimming and athletics meetings.`, `After all that comes the league match: MTK as champions, the FTC as challengers. Settle it on the pitch!`],
    },
    play: { type: 'match', opp: `MTK`, short: `MTK`, oppColor: '#2f5fa8', oppSpeed: 1.7, dur: 45 },
    reveal: {
      text: {
        hu: `A Toldi-ügyből kirobbant viszály odáig fajult, hogy az MTK kilépett a MASZ-ból és a MOTESZ-be lépett; a sporttársadalom két táborra szakadt. A bajnoki tényleg feszült volt: a hideg idő dacára 2000–2200 néző előtt, a Millenárison az FTC 4:2-re nyert (félidőben 1:1), és a győztes gólt már tízen szerezte, mert Koródyt kiállították. A meccs után Weisz Ferencet köszöntötték, aki 150. alkalommal játszott az FTC első csapatában. A lap szerint 1902 óta megszakítás nélkül tagja volt a csatársornak.`,
        en: `The feud that grew out of the Toldi affair went so far that MTK left the athletics federation (MASZ) for a rival body (MOTESZ); Hungarian sport split into two camps. The league match really was tense: despite the cold, before 2,000–2,200 spectators at the Millenáris, the FTC won 4–2 (1–1 at half-time), scoring the last goal with ten men after Koródy was sent off. After the match Ferenc Weisz was honoured for his 150th game for the FTC first team. According to the paper he had been a fixture of the forward line since 1902.`,
      },
      sources: [NS(618), NS(644), NS(648), NS(699), NAPLO],
    },
    card: { hu: `Győzelem a viszály után`, en: `Victory after the feud` },
  },

  // 7 ── Magyarised names (newspaper detective)
  {
    id: 'y1908-names', art: 'documents',
    clip: { src: 'photos/1908/typographia-report.jpg', alt: { hu: `Újságkivágás: „FTC–Typographia 12:2 (6:2)” – a gólszerzők között Schlosser, Kurucz, Fehér és Szeidler`, en: `Newspaper cutting: "FTC v Typographia 12–2 (6–2)" – the scorers include Schlosser, Kurucz, Fehér and Szeidler` } },
    alt: { hu: `Rajz: régi újságkivágások egy íróasztalon, nagyítóval`, en: `Drawing: old newspaper cuttings on a desk, with a magnifying glass` },
    date: { hu: `1908. november 22., vasárnap`, en: `Sunday, 22 November 1908` },
    title: { hu: `Fehérből Weisz?`, en: `Who is Fehér?` },
    body: {
      hu: [`Az FTC egy tucat gólt lő a Typographiának. A tudósításban azonban ismeretlen nevek bukkannak fel.`, `A lap a kor nyelvőreinek kedvéért, a játékosok megkérdezése nélkül magyarította a neveket – de nem mindet. Derítsd ki, ki kicsoda!`],
      en: [`The FTC score a dozen goals against Typographia. But unfamiliar names turn up in the report.`, `To please the language purists of the day, the paper Magyarised the players' names without asking them – but not all of them. Work out who's who!`],
    },
    play: {
      type: 'detective',
      items: [
        {
          printed: `Fehér`, fixed: `Weisz Ferenc`,
          clue: { hu: `Két gólt lőtt; nemrég ünnepelték a 150. meccse miatt. A „weiss” németül fehéret jelent…`, en: `Scored twice; recently honoured for his 150th match. "Weiss" is German for white – "fehér" in Hungarian…` },
          options: [
            { label: { hu: `Weisz Ferenc, magyarított névvel`, en: `Ferenc Weisz, with his name Magyarised` }, ok: true },
            { label: { hu: `Egy új játékos a második csapatból`, en: `A new player from the second team` } },
            { label: { hu: `A mérkőzés bírója`, en: `The match referee` } },
          ],
        },
        {
          printed: `Kurucz`, fixed: `Kucsera`,
          clue: { hu: `Három gólt lőtt. A nyomtatott név hangzása nagyon hasonlít az eredetire.`, en: `Scored three. The printed name sounds very much like the real one.` },
          options: [
            { label: { hu: `Koródy Károly`, en: `Károly Koródy` } },
            { label: { hu: `Kucsera, magyarosított névvel`, en: `Kucsera, with his name Magyarised` }, ok: true },
            { label: { hu: `Egy vendégjátékos`, en: `A guest player` } },
          ],
        },
        {
          printed: `Schlosser`, fixed: `Schlosser Imre`,
          clue: { hu: `Négy gólt lőtt. Ki tudja, miért, az ő német nevét békén hagyták – ahogy Fritzét is.`, en: `Scored four. Who knows why, but his German name was left alone – and so was Fritz's.` },
          options: [
            { label: { hu: `Schlosser Imre – a név maradt, ami volt`, en: `Imre Schlosser – the name stayed as it was` }, ok: true },
            { label: { hu: `Lakatos – a lap elfelejtette lefordítani`, en: `Lakatos – the paper forgot to translate it` } },
            { label: { hu: `Egy Typographia-játékos`, en: `A Typographia player` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Az FTC 12:2-re (félidőben 6:2-re) nyert a Typographia ellen Kőbányán. A tudósításban nem is ez volt a legérdekesebb, hanem hogy a lap a játékosok megkérdezése nélkül magyarította a neveket: Weiszből Fehér, Kucserából Kurucz lett, ám Fritz maradt Fritz, Schlosser pedig Schlosser. A Napló szerint a logikát akkoriban sem az újságok soraiban kellett keresni. Egy héttel korábban az UTE elleni meccs a használhatatlan pálya miatt elmaradt, a két pontot játék nélkül kapta meg az FTC.`,
        en: `The FTC beat Typographia 12–2 (6–2 at half-time) at Kőbánya. The most interesting thing in the report wasn't the score but that the paper had Magyarised the names without asking the players: Weisz became Fehér and Kucsera became Kurucz – yet Fritz stayed Fritz and Schlosser stayed Schlosser. As the Diary puts it, you didn't look for logic in the newspapers back then either. A week earlier the match against UTE was called off because the pitch was unplayable, and the FTC were awarded the two points without playing.`,
      },
      sources: [NS(721), NS(704), NAPLO],
    },
    card: { hu: `Nevek fordításban`, en: `Names in translation` },
  },
];

ACTS.push({
  id: '1908', year: 1908, cover: 'tournament', scenes: SCENES_1908,
  coverPhoto: { src: 'photos/1908/team-easter-cup.jpg',
    caption: { hu: `A Húsvéti-serleget nyert csapat, a történelem első keresztcsíkos FTC-mezében. Hátul a védelem: Rumbold, Fritz, Manglitz; középen a fedezetsor: Weinber, Bródy, Gorszky; elöl a csatársor: Rónai, Weisz, Koródy, Schlosser, Szeitler.`, en: `The Easter Cup winners, in the first hooped FTC shirts in history. At the back, the defence: Rumbold, Fritz, Manglitz; in the middle, the half-backs: Weinber, Bródy, Gorszky; in front, the forwards: Rónai, Weisz, Koródy, Schlosser, Szeitler.` },
    alt: { hu: `Csapatkép: keresztcsíkos mezes játékosok három sorban, előttük a serleg egy dobozon, a képen aláírások`, en: `Team photo: players in hooped shirts in three rows, the cup on a box in front of them, signatures on the picture` } },
  num: { hu: `X. felvonás`, en: `Act X` },
  title: { hu: `Serlegek és viszályok`, en: `Cups and Quarrels` },
  blurb: { hu: `Húsvéti-serleg, Corinthian-díj és Ezüstlabda, Manchester United Budapesten – és egy MTK elleni rangadó a Toldi-ügy árnyékában.`, en: `The Easter Cup, the Corinthian Trophy and the Silver Ball, Manchester United in Budapest – and a derby against MTK in the shadow of the Toldi affair.` },
  start: { members: 640, funds: 120, goodwill: 35 },
  end: {
    title: { hu: `Összesítés – 1908`, en: `The year in review – 1908` },
    lead: { hu: `Bajnoki ezüst és három díj tavasszal, hat ferencvárosi az angolok elleni válogatottban – a téli szünetre azonban a MAC 5:3-as győzelmével a MAC került a tabella élére.`, en: `League silver and three trophies in the spring, six FTC men in the national team against England – but a 5–3 defeat by MAC sent the FTC into the winter break behind the leaders.` },
    facts: {
      hu: [
        `A bajnoki ezüstérem mellett három díjat nyert a csapat: Húsvéti-serleg, Corinthian-díj és Ezüstlabda.`,
        `A Napló összesítése szerint Fritz Alajos, Koródy Károly, Rumbold Gyula, Schlosser Imre és Weisz Ferenc egyaránt 15-ször szerepelt a csapatban.`,
        `Úszásban – Toldi, Tóbiás és Donáth távozása ellenére – 22 első, 28 második és 35 harmadik hely; Roller Sándor országos bajnoki ezüst- és bronzérmet szerzett, és feltűnt a 14 éves Wenk János.`,
        `Manglitz Ferenc sorozatban harmadszor nyerte meg a 30 km-es gyaloglás magyar bajnokságát.`,
        `A vízilabdacsapat két év után újra játszott, és 13:1-re legyőzte a BAK-ot – története első győzelmét. Elindult az első női úszó, Sugár Stella, és decemberben 673 tagot számláltak.`,
      ],
      en: [
        `Alongside the league silver medal the team won three trophies: the Easter Cup, the Corinthian Trophy and the Silver Ball.`,
        `According to the Diary's summary, Alajos Fritz, Károly Koródy, Gyula Rumbold, Imre Schlosser and Ferenc Weisz each played 15 times for the team.`,
        `In swimming – despite the departures of Toldi, Tóbiás and Donáth – 22 first, 28 second and 35 third places; Sándor Roller won silver and bronze at the national championships, and 14-year-old János Wenk emerged.`,
        `Ferenc Manglitz won the Hungarian 30 km walking title for the third year running.`,
        `The water polo team played again after two years and beat BAK 13–1 – its first ever win. The club's first woman swimmer, Stella Sugár, competed, and by December the club counted 673 members.`,
      ],
    },
  },
});
})();
