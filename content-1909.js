// Napló 1909 – Act XI, based on "Új FTC Napló – Az 1909. év történései"
// (compiled by the Fradi Múzeum) and the sources it cites.
// Dialogue and choices are game fiction; reveals follow the diary.
(() => {
const NAPLO = { label: { hu: `Új FTC Napló – 1909 (Fradi Múzeum)`, en: `New FTC Diary – 1909 (Fradi Museum)` } };
const SV = pg => ({ label: `Sport-Világ, 1909, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1909/?pg=${pg}&layout=s` });
const NS1 = pg => ({ label: `Nemzeti Sport, 1909/1, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/NemzetiSport_1909_1/?pg=${pg}&layout=s` });
const NS2 = pg => ({ label: `Nemzeti Sport, 1909/2, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/NemzetiSport_1909_2/?pg=${pg}&layout=s` });
const BH677 = { label: `Budapesti Hírlap, Jun 1909, p. 677`, url: `https://adt.arcanum.com/hu/view/BudapestiHirlap_1909_06/?pg=677&layout=s` };
const MO585 = { label: `Magyarország, Jun 1909, p. 585`, url: `https://adt.arcanum.com/hu/view/Magyarorszag_1909_06/?pg=585&layout=s` };
const PN712 = { label: `Pesti Napló, Jun 1909, p. 712`, url: `https://adt.arcanum.com/hu/view/PestiNaplo_1909_06/?pg=712&layout=s` };
const FK189 = { label: `Fővárosi Közlöny, 1909, p. 189`, url: `https://adt.arcanum.com/hu/view/FovarosiKozlony_1909_2/?pg=189&layout=s` };
const PN726 = { label: `Pesti Napló, Oct 1909, p. 726`, url: `https://adt.arcanum.com/hu/view/PestiNaplo_1909_10/?pg=726&layout=s` };

const SCENES_1909 = [
  // 1 ── A new café
  {
    id: 'y1909-cafe', art: 'dinner',
    photo: { src: 'photos/1909/szechenyi-cafe.jpg',
      caption: { hu: `A Széchenyi Kávéház a Ferenc körút és a Mester utca sarkán, az FTC új „székhelye”.`, en: `The Széchenyi Café on the corner of Ferenc körút and Mester utca, the FTC's new "headquarters".` },
      alt: { hu: `Saroképület a földszinten kávéházzal, a homlokzaton „Széchenyi” felirat`, en: `A corner building with a café on the ground floor and the sign "Széchenyi" on the front` } },
    alt: { hu: `Rajz: kávéházi asztal újságokkal és csészékkel`, en: `Drawing: a café table with newspapers and cups` },
    date: { hu: `1909. január 1., péntek`, en: `Friday, 1 January 1909` },
    title: { hu: `Költözik a klub`, en: `The club moves house` },
    body: {
      hu: [`Az FTC „székhelye” még nem klubház, hanem kávéház: évek óta a Ferenc körút és az Üllői út sarkán működő Gebauer. Ám Gebauer József újév napján bezárja ferencvárosi üzletét, és a Gellért Szálló mellé költözik.`, `Hová menjenek a ferencvárosiak?`],
      en: [`The FTC's "headquarters" is not yet a clubhouse but a café: for years it has been the Gebauer, on the corner of Ferenc körút and Üllői út. But on New Year's Day József Gebauer closes his Ferencváros café and moves next to the Gellért Hotel.`, `Where should the Ferencváros men go?`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Hová költözzön a klub?`, en: `Where should the club move?` },
          options: [
            { label: { hu: `Utána a Gellért mellé – megszoktuk Gebauert`, en: `Follow him to the Gellért – we're used to Gebauer` }, eff: { goodwill: -1 },
              reply: { hu: `Nem lehet: a klubnak az „őshazában”, a Ferencvárosban kell maradnia.`, en: `Impossible: the club has to stay in its "ancestral home", Ferencváros.` } },
            { label: { hu: `A közeli Széchenyi Kávéházba, külön teremmel`, en: `To the nearby Széchenyi Café, with a private room` }, eff: { goodwill: 2, funds: -5 },
              reply: { hu: `A Ferenc körút 9–11. alatt különtermet bérelnek a klub céljaira.`, en: `At Ferenc körút 9–11 a private room is rented for the club.` } },
          ],
        },
        {
          prompt: { hu: `Február 27.: hol legyen az idei FTC-bál?`, en: `27 February: where should this year's FTC ball be held?` },
          options: [
            { label: { hu: `A megszokott Bakáts téri épületben`, en: `In the usual building on Bakáts tér` }, eff: {},
              reply: { hu: `Biztos választás – de idén nagyobb tér kell.`, en: `A safe choice – but this year more room is needed.` } },
            { label: { hu: `A tágasabb Esterházy utcai tisztviselőházban`, en: `In the more spacious civil servants' hall on Esterházy utca` }, eff: { goodwill: 2, funds: 5 },
              reply: { hu: `Ez az év nagy újítása: a bál a nagyobb termekbe költözik.`, en: `That's the big change this year: the ball moves to bigger rooms.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Sokan mondták, hogy a klub kinőtte a kávéházat, de a döntő ok az volt, hogy Gebauer József 1909. január 1-jén bezárta ferencvárosi üzletét. Új helyére, a Gellért Szálló mellé nem követhették, így a vezetők a Ferenc körút 9–11. alatti Széchenyi Kávéházba költöztek, ahol különtermet béreltek. A bál is új helyre került: február 27-én a Magyar Tisztviselők Országos Egyesületének VIII., Esterházy utcai helyiségében rendezték.`,
        en: `Many said the club had outgrown the café, but the real reason was that József Gebauer closed his Ferencváros café on 1 January 1909. The club couldn't follow him to his new place next to the Gellért Hotel, so the leaders moved to the Széchenyi Café at Ferenc körút 9–11, where they rented a private room. The ball moved too: on 27 February it was held in the Esterházy utca premises of the National Association of Hungarian Civil Servants.`,
      },
      sources: [NS1(53), NAPLO],
    },
    card: { hu: `Új törzshely`, en: `A new haunt` },
  },

  // 2 ── The international Easter Cup
  {
    id: 'y1909-easter', art: 'tournament',
    photo: { src: 'photos/1909/leipzig-ftc.jpg',
      caption: { hu: `A Leipziger BC és a Ferencvárosi TC csapata a húsvéti tornán.`, en: `The Leipziger BC and Ferencvárosi TC teams at the Easter tournament.` },
      alt: { hu: `Csoportkép: hátul sötét mezes németek, elöl csíkos mezes ferencvárosiak ülnek`, en: `Group photo: the Germans in dark shirts behind, the FTC players in striped shirts seated in front` } },
    clip: { src: 'photos/1909/mtk-report.jpg', alt: { hu: `Újságkivágás: „FTC–MTK 2:1” – a húsvéti serlegmérkőzések leghevesebb küzdelme`, en: `Newspaper cutting: "FTC v MTK 2–1" – the fiercest contest of the Easter Cup matches` } },
    alt: { hu: `Rajz: ezüst serleg zászlókkal díszített pálya szélén`, en: `Drawing: a silver cup beside a pitch decked with flags` },
    date: { hu: `1909. április 10–12., húsvét`, en: `10–12 April 1909, Easter` },
    title: { hu: `Nemzetközi Húsvéti-serleg`, en: `An international Easter Cup` },
    body: {
      hu: [`A Húsvéti-serleg nemzetközivé vált: a lipcsei csapat is elindult. Nagyszombaton az FTC 4:1-re verte a németeket, vasárnap a BTC ellen csak az utolsó percben egyenlített: 1:1.`, `Hétfő, döntő az MTK ellen: csak a győzelem ér serleget. Rúgj gólt a jobb oldali kapuba!`],
      en: [`The Easter Cup has gone international: a team from Leipzig has entered. On Holy Saturday the FTC beat the Germans 4–1; on Sunday against BTC they only equalised in the last minute: 1–1.`, `Monday, the decider against MTK: only a win brings the cup. Score in the goal on the right!`],
    },
    play: { type: 'match', opp: `MTK`, short: `MTK`, oppColor: '#2f5fa8', oppSpeed: 1.7, dur: 45 },
    reveal: {
      text: {
        hu: `A húsvéti serlegmérkőzések leghevesebb küzdelmét az FTC nyerte 2:1-re (félidőben 1:0). Az MTK-nak a döntetlen is elég lett volna, a zöld-fehérek viszont tudták, hogy csak győzelemmel nyerhetik meg a serleget. Izsó László bíró Koródyt is kiállította, így az FTC csaknem kezdettől tíz emberrel játszott; az MTK a végén szépített, és majdnem egyenlített. Lehetett újra fotózkodni a Húsvéti-serleggel – és a torna megnyerése jogot adott a bécsi Challenge Cup döntőjére is.`,
        en: `The FTC won the fiercest of the Easter Cup matches 2–1 (1–0 at half-time). A draw would have been enough for MTK, but the green-and-whites knew only a win would bring the cup. Referee László Izsó sent off Koródy among others, so the FTC played with ten almost from the start; MTK pulled one back near the end and almost equalised. Time once again for a photo with the Easter Cup – and winning the tournament earned a place in the Challenge Cup final in Vienna.`,
      },
      sources: [NS1(509), NS1(510), SV(172), NAPLO],
    },
    card: { hu: `Tízen is serleggel`, en: `A cup with ten men` },
  },

  // 3 ── The Challenge Cup
  {
    id: 'y1909-challenge', art: 'derby',
    photo: { src: 'photos/1909/challenge-cup.jpg',
      caption: { hu: `A Challenge Cup serlege. A Napló szerint a nemzetközi kupák közül ez a legrégebbi.`, en: `The Challenge Cup trophy. According to the Diary it is the oldest of the international cups.` },
      alt: { hu: `Díszes, kétfülű ezüstserleg fedővel, tetején kis szoborral, sötét háttér előtt`, en: `An ornate two-handled silver cup with a lid topped by a small figure, against a dark background` } },
    alt: { hu: `Rajz: játékosok egy bécsi pályán, a háttérben tornyok`, en: `Drawing: players on a Viennese pitch with spires in the background` },
    date: { hu: `1909. június 13., vasárnap`, en: `Sunday, 13 June 1909` },
    title: { hu: `Az első nemzetközi kupa`, en: `The first international cup` },
    body: {
      hu: [`Május 20-án a Törekvés legyőzésével matematikailag is biztos a bajnoki cím, június 6-án pedig az FTC ötödször – és így végleg – elnyeri az Ezüstlabdát.`, `Most Bécsben, a Challenge Cup döntőjében a Wiener SC vár. Te irányítod a zöld-fehér játékost!`],
      en: [`On 20 May a win over Törekvés makes the league title mathematically certain, and on 6 June the FTC wins the Silver Ball for the fifth time – and so for keeps.`, `Now, in Vienna, the Challenge Cup final against Wiener SC awaits. You control the green-and-white player!`],
    },
    play: { type: 'match', opp: `Wiener SC`, short: `WSC`, oppColor: '#2b2b2b', oppSpeed: 1.8, dur: 45 },
    reveal: {
      text: {
        hu: `Az FTC 2:1-re (félidőben 1:0-ra) legyőzte a Wiener SC-t, és magyar csapatként először nyert nemzetközi kupát. A döntőbe a Húsvéti-serleg megnyerésével jutott, amely a magyar csapatok selejtezője volt. Egy héttel korábban, június 6-án a Margitszigeten a MAC ellen 4:2-re nyert az Ezüstlabdáért: a Polónyi Géza által 1903-ban alapított díj a hetedik évben végleg az FTC-é lett, és a vezetők táviratban köszönték meg az alapítónak. Június 16-án a Corinthian-díjat is „besöpörték” a Törekvés ellen.`,
        en: `The FTC beat Wiener SC 2–1 (1–0 at half-time) and became the first Hungarian team to win an international cup. They had reached the final by winning the Easter Cup, which served as the qualifier for Hungarian teams. A week earlier, on 6 June on Margaret Island, they beat MAC 4–2 for the Silver Ball: the trophy founded by Géza Polónyi in 1903 became the FTC's for good in its seventh year, and the leaders thanked the founder by telegram. On 16 June they swept up the Corinthian Trophy too, against Törekvés.`,
      },
      sources: [NS1(730), NS1(820), NS1(823), NS1(868), NAPLO],
    },
    card: { hu: `Kupa Bécsből`, en: `A cup from Vienna` },
  },

  // 4 ── The new ground is granted
  {
    id: 'y1909-ground', art: 'build',
    alt: { hu: `Rajz: tervrajz egy stadionról, mellette körző és vonalzó`, en: `Drawing: plans for a stadium with compasses and a ruler` },
    date: { hu: `1909. június 23. – július 7.`, en: `23 June – 7 July 1909` },
    title: { hu: `Telek az Üllői úton`, en: `A plot on Üllői út` },
    body: {
      hu: [`A labdarúgók sikerei elérnek a városházáig. A klub díszlakomát rendez, és új pályát remél.`, `Két kérdésben kell döntened.`],
      en: [`The footballers' success reaches all the way to City Hall. The club holds a gala banquet and hopes for a new ground.`, `You have two questions to decide.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Kit válasszon a klub dísztagjául?`, en: `Whom should the club elect as an honorary member?` },
          options: [
            { label: { hu: `Bárczy Istvánt, Budapest polgármesterét`, en: `István Bárczy, the Mayor of Budapest` }, eff: { goodwill: 3 },
              reply: { hu: `A díszoklevelet dr. Springer Ferenc elnök adja át a polgármesternek.`, en: `President Dr Ferenc Springer presents the honorary diploma to the mayor.` } },
            { label: { hu: `Egy régi játékost`, en: `A veteran player` }, eff: { goodwill: 1 },
              reply: { hu: `Szép gesztus – de a pályaügyben a városházán kellenek barátok.`, en: `A nice gesture – but for the ground the club needs friends at City Hall.` } },
          ],
        },
        {
          prompt: { hu: `A díszlakomán egy újságíró megkérdezi: mi az FTC sikerének titka?`, en: `At the banquet a journalist asks: what is the secret of the FTC's success?` },
          options: [
            { label: { hu: `Az egyenlőség és az egymás megbecsülése`, en: `Equality and mutual respect` }, eff: { goodwill: 2, members: 5 },
              reply: { hu: `Másnap a tudósító is így írja meg.`, en: `The next day the reporter writes exactly that.` } },
            { label: { hu: `A szerencsés összeállítás`, en: `A lucky line-up` }, eff: {},
              reply: { hu: `A tudósító szerint nem ebben rejlik a titok.`, en: `According to the reporter, that isn't the secret.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Június 23-án az FTC dísztagjául választotta Bárczy István polgármestert. Június 25-én a Fővárosi Közgyűlés Pénzügyi Bizottsága az Üllői út és a Hungária körút sarkán lévő telek átengedéséről döntött. A június 26-i díszlakomán ott volt mindenki, aki számított Budapesten; a tudósító szerint a titok nem a játékban, hanem a csapatban élő egyenlőségben, az egymás megbecsülésében rejlik. Július 7-én a közgyűlés véglegesítette a telek átadását, augusztus végére elkészültek az új pálya tervei.`,
        en: `On 23 June the FTC elected Mayor István Bárczy an honorary member. On 25 June the city assembly's finance committee decided to release the plot on the corner of Üllői út and Hungária körút. Everyone who mattered in Budapest attended the gala banquet on 26 June; according to the reporter, the secret lay not in the play but in the team's spirit of equality and mutual respect. On 7 July the assembly finalised the transfer of the plot, and by the end of August the plans for the new ground were ready.`,
      },
      sources: [BH677, MO585, PN712, FK189, NAPLO],
    },
    card: { hu: `Megvan a telek`, en: `The plot is secured` },
  },

  // 5 ── The poaching affair
  {
    id: 'y1909-poaching', art: 'documents',
    alt: { hu: `Rajz: pecsétes levelek és egy fegyelmi határozat az asztalon`, en: `Drawing: sealed letters and a disciplinary ruling on a desk` },
    date: { hu: `1909. július 20. – december 15.`, en: `20 July – 15 December 1909` },
    title: { hu: `A csábítási ügy`, en: `The poaching affair` },
    body: {
      hu: [`Feljelentik az FTC-t játékoscsábítás miatt. A szabály szerint az átigazoló játékosnak egy évet ki kell hagynia, hacsak nem vidékről költözik Budapestre vagy fordítva.`, `Az ifjú Weisz Antalt előbb „egészségügyi okokból” Győrbe költöztették és oda igazolták, majd néhány nap múlva visszajött – az FTC-be.`],
      en: [`The FTC is reported for poaching players. Under the rules a transferring player has to sit out a year, unless he moves from the provinces to Budapest or vice versa.`, `Young Antal Weisz was first moved to Győr "for health reasons" and registered there, then came back a few days later – to the FTC.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Szeptember 20.: az MLSZ fegyelmi bizottsága súlyosan elmarasztalja Malaky Mihályt és a kluborvost. Mit teszel?`, en: `20 September: the federation's disciplinary committee comes down hard on Mihály Malaky and the club doctor. What do you do?` },
          options: [
            { label: { hu: `Megfellebbezzük az igazgatótanácsnál`, en: `Appeal to the board` }, eff: { goodwill: 2 },
              reply: { hu: `A választmány rendkívüli ülést tart, és jogászai érvekkel támadják az ítéletet.`, en: `The committee holds an emergency meeting, and its lawyers take the ruling apart.` } },
            { label: { hu: `Elfogadjuk, hogy legyen béke`, en: `Accept it, for the sake of peace` }, eff: { goodwill: -2 },
              reply: { hu: `Így a klub egy évre kizárva maradna az átigazolásokból.`, en: `Then the club would stay barred from transfers for a year.` } },
          ],
        },
        {
          prompt: { hu: `December: a tilalom csak akkor szűnik meg, ha dr. Fürst Zsigmond kilép a klubból. Közeleg az átigazolási határidő.`, en: `December: the ban will only be lifted if Dr Zsigmond Fürst leaves the club. The transfer deadline is close.` },
          options: [
            { label: { hu: `Dr. Fürst „beáldozza magát” a klubért`, en: `Dr Fürst "sacrifices himself" for the club` }, eff: { goodwill: 2, members: 5 },
              reply: { hu: `A derék orvos kilép, az MLSZ feloldja a tilalmat.`, en: `The good doctor resigns, and the federation lifts the ban.` } },
            { label: { hu: `Kivárunk egy évet`, en: `We wait a year` }, eff: { goodwill: -1 },
              reply: { hu: `Így elmaradna egy nagy visszatérés…`, en: `Then a great homecoming would be lost…` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `A feljelentő Müllender Sándor, az ILSZ tanácstagja volt. Szeptember 20-án a fegyelmi bizottság elmarasztalta Malaky Mihályt és dr. Fürst Zsigmondot; Weisz Antalt profinak minősítették, mert költségtérítést fogadott el, a klubot pedig kizárták az átigazolásokból. Október 22-én az igazgatótanács Malakyt csak megdorgálta, a másik kettő büntetését helybenhagyta. December 10-én dr. Fürst kilépett, a tilalom megszűnt – és december 15-én dr. Borbás Gáspár, a legjobb magyar balszélső, több mint öt év után visszatért anyaegyesületébe.`,
        en: `The complaint came from Sándor Müllender, a councillor of the youth football federation. On 20 September the disciplinary committee condemned Mihály Malaky and Dr Zsigmond Fürst; Antal Weisz was ruled a professional for accepting expenses, and the club was barred from transfers. On 22 October the board let Malaky off with a reprimand but upheld the other two penalties. On 10 December Dr Fürst resigned and the ban was lifted – and on 15 December Dr Gáspár Borbás, the best Hungarian left winger, returned to the club where he started after more than five years.`,
      },
      sources: [NS2(228), SV(396), NS2(533), NS2(713), NAPLO],
    },
    card: { hu: `Egy orvos áldozata`, en: `A doctor's sacrifice` },
  },

  // 6 ── Kankovszky's leap
  {
    id: 'y1909-bridge', art: 'sprint',
    photo: { src: 'photos/1909/kankovszky-bridge.jpg',
      caption: { hu: `Kankovszky Artúr ugrása előtt az újpesti hídon.`, en: `Artúr Kankovszky before his jump from the Újpest bridge.` },
      alt: { hu: `Homályos fotó: alak áll egy hídkorlát mellett, mögötte kalapos nézők, lent a folyó`, en: `Blurry photo: a figure by a bridge railing, onlookers in hats behind, the river below` } },
    alt: { hu: `Rajz: híd a Duna fölött, a korlátnál nézők`, en: `Drawing: a bridge over the Danube with onlookers at the railing` },
    date: { hu: `1909. augusztus 25., szerda`, en: `Wednesday, 25 August 1909` },
    title: { hu: `Ugrás a hídról`, en: `A leap from the bridge` },
    body: {
      hu: [`Kankovszky Artúr, a klub búvárúszója, tányérkeresője és vízipólósa fogadást ajánl: ruhában, összekötött kézzel leugrik az újpesti hídról, és így jut ki a partra.`, `Elfogadod a fogadást?`],
      en: [`Artúr Kankovszky – the club's underwater swimmer, plate-diving specialist and water polo player – offers a bet: he will jump off the Újpest bridge fully clothed with his hands tied, and get to the bank like that.`, `Do you take the bet?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Fogadok – ezt nem csinálja meg!`, en: `I'll bet – he'll never manage it!` }, eff: { funds: -5, goodwill: 2 },
            reply: { hu: `Elveszíted a fogadást: Kankovszky kijut a partra.`, en: `You lose the bet: Kankovszky makes it to the bank.` } },
          { label: { hu: `Inkább lebeszélem róla`, en: `I'd rather talk him out of it` }, eff: {},
            reply: { hu: `Hiába – Kankovszkyt nem lehet visszatartani.`, en: `No use – there's no stopping Kankovszky.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `Kankovszky teljesítette a fogadást, csupán egy foga bánta a mutatványt. A vízben amúgy is mozgalmas év volt: júliusban a 15 éves Wenk János először játszott az FTC pólócsapatában, a WSC elleni első nemzetközi mérkőzés 0:2-es vereséggel végződött. Októberben a négy év után újra nevezett csapat a MUE ellen vívta a bajnoki döntőt, és csak szoros küzdelemben kapott ki – ez lett a klub első vízilabdás bajnoki ezüstérme.`,
        en: `Kankovszky won his bet; the only casualty of the stunt was one of his teeth. It was a busy year in the water anyway: in July 15-year-old János Wenk played for the FTC water polo team for the first time, and the first international match, against WSC, ended in a 0–2 defeat. In October the team, back in the championship after four years, played the decider against MUE and lost only after a close fight – the club's first silver medal in water polo.`,
      },
      sources: [NS2(279), NS2(95), NAPLO],
    },
    card: { hu: `Egy fog a fogadásért`, en: `A tooth for a bet` },
  },

  // 7 ── Champion of Hungary – and 7¼ minutes
  {
    id: 'y1909-champion', art: 'nomatch',
    clip: { src: 'photos/1909/kassa-report.jpg', alt: { hu: `Újságkivágás: „Országos bajnokság. FTC–Kassai AC 11:0”`, en: `Newspaper cutting: "National championship. FTC v Kassai AC 11–0"` } },
    alt: { hu: `Rajz: alkonyi pálya, a bíró az órájára néz`, en: `Drawing: a pitch at dusk, the referee looking at his watch` },
    date: { hu: `1909. október 3. – november 1.`, en: `3 October – 1 November 1909` },
    title: { hu: `Magyarország bajnoka – és 7 és ¼ perc`, en: `Champions of Hungary – and 7¼ minutes` },
    body: {
      hu: [`Az MLSZ lehetővé tette, hogy a vidék bajnoka kihívja a fővárosi bajnokot a Magyarország bajnoka címért. A Kassai AC élt a lehetőséggel.`, `Október 24-én az MTK elleni bajnokin a bíró a sötétség miatt 7 és ¼ perccel korábban lefújja a meccset, az FTC 3:2-re vezet.`],
      en: [`The federation allowed the provincial champions to challenge the Budapest champions for the title of Champions of Hungary. Kassai AC took up the offer.`, `On 24 October, in the league match against MTK, the referee blows the final whistle 7¼ minutes early because of the dark, with the FTC leading 3–2.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Hogyan álljon ki a csapat a kassaiak ellen?`, en: `How should the team approach the match against Kassa?` },
          options: [
            { label: { hu: `Teljes erővel – ez az első ilyen cím`, en: `Full strength – it's the first title of its kind` }, eff: { goodwill: 2 },
              reply: { hu: `A különbség bántóan nagy lesz.`, en: `The gap turns out to be painfully wide.` } },
            { label: { hu: `Tartalékokkal – úgyis nyerünk`, en: `With reserves – we'll win anyway` }, eff: { goodwill: -1 },
              reply: { hu: `Kockázatos – egy bajnoki cím forog kockán.`, en: `Risky – a championship title is at stake.` } },
          ],
        },
        {
          prompt: { hu: `Az MLSZ dönt: a hiányzó 7 és ¼ percet le kell játszani. Mikor?`, en: `The federation rules that the missing 7¼ minutes must be played. When?` },
          options: [
            { label: { hu: `Külön napon, mindkét csapat frissen`, en: `On a separate day, with both teams fresh` }, eff: {},
              reply: { hu: `Ez lenne igazságos – az MLSZ azonban másképp dönt.`, en: `That would be fair – but the federation decides otherwise.` } },
            { label: { hu: `November 1-jén, az FTC–Teplice nemzetközi meccs szünetében`, en: `On 1 November, at half-time of the FTC v Teplice international` }, eff: { goodwill: -1 },
              reply: { hu: `Így lesz – az FTC 45 perc után, az MTK frissen áll ki.`, en: `So it is – the FTC after 45 minutes, MTK fresh.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Október 3-án az FTC 11:0-ra (félidőben 5:0-ra) verte a Kassai AC-t, és először lett Magyarország bajnoka; a lap szerint három gól lesről esett. Az MTK elleni hiányzó 7 és ¼ percet november 1-jén, a Teplice elleni nemzetközi mérkőzés szünetében játszották le: a friss MTK lerohanta a 45 percen át már játszó FTC-t, gólt szerzett, és döntetlenre mentette a bajnokit. Az ősz végén a bajnokcsapat csak a harmadik helyen telelt, három ponttal az MTK és eggyel az újonc NSC mögött.`,
        en: `On 3 October the FTC beat Kassai AC 11–0 (5–0 at half-time) and became Champions of Hungary for the first time; according to the paper, three of the goals were offside. The missing 7¼ minutes against MTK were played on 1 November at half-time of the international against Teplice: a fresh MTK stormed an FTC side that had already played 45 minutes, scored, and saved a draw in the league match. At the end of the autumn the champions wintered only in third place, three points behind MTK and one behind newcomers NSC.`,
      },
      sources: [NS2(450), PN726, SV(439), NAPLO],
    },
    card: { hu: `Bajnok, sötétben`, en: `Champions in the dark` },
  },
];

ACTS.push({
  id: '1909', year: 1909, cover: 'tournament', scenes: SCENES_1909,
  coverPhoto: { src: 'photos/1909/team-easter-cup.jpg',
    caption: { hu: `Az FTC Húsvéti-serleg győztes csapata. Felső sor: Rumbold, Fritz, Manglitz; középső sor: Weinber II., Bródy, Gorszky; elöl: Kucsera, Weisz, Koródy, Schlosser, Szeitler.`, en: `The FTC's Easter Cup winners. Top row: Rumbold, Fritz, Manglitz; middle row: Weinber II, Bródy, Gorszky; front: Kucsera, Weisz, Koródy, Schlosser, Szeitler.` },
    alt: { hu: `Csapatkép: csíkos mezes játékosok három sorban, előttük a serleg, mögöttük kalapos nézők`, en: `Team photo: players in striped shirts in three rows with the cup in front and spectators in hats behind` } },
  num: { hu: `XI. felvonás`, en: `Act XI` },
  title: { hu: `A hazai futball trónján`, en: `On the Throne of Hungarian Football` },
  blurb: { hu: `Bajnoki cím, végleg megnyert Ezüstlabda, az első nemzetközi kupa – és egy csábítási ügy, amely egész ősszel kísérti a klubot.`, en: `A league title, the Silver Ball won for keeps, the first international cup – and a poaching affair that haunts the club all autumn.` },
  start: { members: 680, funds: 130, goodwill: 38 },
  end: {
    title: { hu: `Összesítés – 1909`, en: `The year in review – 1909` },
    lead: { hu: `Párját ritkítóan sikeres év, amely a hazai labdarúgás trónjára ültette a Ferencvárost – még ha az őszi idény végén csak a harmadik helyen telelt is.`, en: `An exceptionally successful year that put Ferencváros on the throne of Hungarian football – even if it spent the winter break in only third place.` },
    facts: {
      hu: [
        `A csapat megnyerte története negyedik bajnoki címét; a gólkirály Schlosser Imre lett 30 góllal.`,
        `Megvédte a Húsvéti-serleget, a Corinthian-díjat és az Ezüstlabdát, utóbbit ötödik győzelmével végleg; a Challenge Cuppal megszerezte első nemzetközi kupagyőzelmét.`,
        `Úszásban 48 első, 39 második és 28 harmadik hely; Roller Sándor országos bajnoki ezüst- és bronzérmet nyert, a gyermekkorú Doby Ivor minden versenyét megnyerte.`,
        `A vízilabdacsapat négy év után újra indult a bajnokságban, és nagy küzdelemben szerezte meg a sportág első bajnoki ezüstérmét.`,
        `Műugrásban Domonkos Pál egy ezüst- és két bronzérmet, Streitenfels Auguszta egy ezüstöt nyert; az atléták – elsősorban Thienschmidt Ede és Pataky Nándor – 4 első, 5 második és 7 harmadik helyet szereztek.`,
      ],
      en: [
        `The team won the fourth league title in its history; Imre Schlosser was top scorer with 30 goals.`,
        `It defended the Easter Cup, the Corinthian Trophy and the Silver Ball – the last for keeps after a fifth win – and with the Challenge Cup won its first international cup.`,
        `In swimming, 48 first, 39 second and 28 third places; Sándor Roller won silver and bronze at the national championships, and young Ivor Doby won every race he entered.`,
        `The water polo team returned to the championship after four years and, after a hard fight, won the club's first silver medal in the sport.`,
        `In diving Pál Domonkos won a silver and two bronzes and Auguszta Streitenfels a silver; the athletes – mainly Ede Thienschmidt and Nándor Pataky – took 4 first, 5 second and 7 third places.`,
      ],
    },
  },
});
})();
