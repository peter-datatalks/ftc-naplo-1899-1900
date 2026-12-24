// Napló 1902 – Act IV, based on "Új FTC Napló – Az 1902. év történései"
// (compiled by the Fradi Múzeum) and the sources it cites.
// Dialogue and choices are game fiction; reveals follow the diary.
(() => {
const NAPLO = { label: { hu: `Új FTC Napló – 1902 (Fradi Múzeum)`, en: `New FTC Diary – 1902 (Fradi Museum)` } };
const MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const mm = m => String(m).padStart(2, '0');
const SV = pg => ({ label: `Sport-Világ, 1902, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1902/?pg=${pg}&layout=s` });
const HZ = (m, pg) => ({ label: `Hazánk, ${MON[m]} 1902, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/Hazank_1902_${mm(m)}/?pg=${pg}&layout=s` });
const BH = (m, pg) => ({ label: `Budapesti Hírlap, ${MON[m]} 1902, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/BudapestiHirlap_1902_${mm(m)}/?pg=${pg}&layout=s` });
const SK35 = { label: `Sportkönyvek 35, p. 9`, url: `https://adt.arcanum.com/hu/view/Sportkonyvek_035/?pg=9&layout=s` };

const SCENES_1902 = [
  // 1 ── Dues, quorum and a Lenten evening
  {
    id: 'y1902-lent', art: 'dinner',
    alt: { hu: `Rajz: elegáns estély zongorával, gyertyafényben`, en: `Drawing: an elegant soirée with a piano, by candlelight` },
    date: { hu: `1902. február 13–15.`, en: `13–15 February 1902` },
    title: { hu: `Tagdíj és nagyböjt`, en: `Dues and Lent` },
    body: {
      hu: [`Januárban rendkívüli ülést tartott a választmány: a pénzügyi fegyelem már akkor is fontos volt. Február 13-ra közgyűlést hívtak össze – de nem jött el elég tag.`, `Két nappal később estélyt rendez a klub. Két kérdésben kell döntened.`],
      en: [`In January the committee held an extraordinary meeting: financial discipline mattered even then. A general meeting was called for 13 February – but not enough members turned up.`, `Two days later the club holds an evening party. You have two questions to decide.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `A közgyűlés határozatképtelen. Mi legyen azokkal, akik nem fizették be a tagdíjat?`, en: `The general meeting has no quorum. What about members who haven't paid their dues?` },
          options: [
            { label: { hu: `Utolsó figyelmeztetést kapnak`, en: `They get a final warning` }, eff: { funds: 5, goodwill: 1 },
              reply: { hu: `A választmány új időpontot tűz ki, és határozatban figyelmezteti a mulasztókat – utoljára.`, en: `The committee sets a new date and formally warns the defaulters – for the last time.` } },
            { label: { hu: `Azonnal töröljük őket a névsorból`, en: `Strike them off at once` }, eff: { members: -8 },
              reply: { hu: `Rend lesz – de egy növekvő klubnak minden tag számít.`, en: `That restores order – but a growing club needs every member.` } },
            { label: { hu: `Majd fizetnek, ha tudnak`, en: `They'll pay when they can` }, eff: { funds: -5 },
              reply: { hu: `Kedves gesztus, de a pálya és a csapat pénzbe kerül.`, en: `A kind gesture, but the ground and the team cost money.` } },
          ],
        },
        {
          prompt: { hu: `Február 15. a böjti időszak első szombatja. Milyen mulatság legyen?`, en: `15 February is the first Saturday of Lent. What kind of party should it be?` },
          options: [
            { label: { hu: `Nagy farsangi bál, ahogy tavaly`, en: `A grand carnival ball, like last year` }, retry: true,
              reply: { hu: `Az akkori szigorú szokások szerint böjtben már nem lehetett bálozni. Próbáld újra!`, en: `By the strict customs of the time, there could be no balls in Lent. Try again!` } },
            { label: { hu: `Hangversennyel egybekötött estély`, en: `An evening party with a concert` }, eff: { goodwill: 2, funds: 5 },
              reply: { hu: `Ez belefér – és a társasági rovatok másnap felsorolják, kik voltak ott.`, en: `That's allowed – and the society columns list the guests the next day.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `A február 13-ra meghirdetett közgyűlés határozatképtelenség miatt elmaradt. Helyette a választmány ülésezett: kitűzte az új időpontot, és utolsó figyelmeztetést adott a tagdíjfizetést elmulasztóknak. Két nappal később nem bál, hanem hangversennyel egybekötött estély volt – a különbség fontos, mert az már a böjt első szombatja volt. A budapesti társasági életet figyelő sajtó jóvoltából azt is tudjuk, kik vettek részt rajta. A közgyűlést végül március 6-án tartották meg, tisztújítással.`,
        en: `The general meeting called for 13 February was abandoned for lack of a quorum. Instead the committee met: it set a new date and gave a final warning to members who had not paid their dues. Two days later there was no ball but an evening party with a concert – an important difference, as it was already the first Saturday of Lent. Thanks to the papers that followed Budapest society, we even know who attended. The general meeting was finally held on 6 March, with the election of officers.`,
      },
      sources: [SV(58), BH(2, 317), SV(94), NAPLO],
    },
    card: { hu: `Estély böjtben`, en: `A Lenten soirée` },
  },

  // 2 ── Line-up puzzles (newspaper detective)
  {
    id: 'y1902-names', art: 'documents',
    clip: { src: 'photos/1902/mue-lineup.jpg', alt: { hu: `Újságkivágás: az FTC összeállítása a MUE ellen – Maros; Beran, Svarcz; Kolhanek, Gorszky, Brody; Braun, Fekete, Pogány, Borbás, Szabó`, en: `Newspaper cutting: the FTC line-up against MUE – Maros; Beran, Svarcz; Kolhanek, Gorszky, Brody; Braun, Fekete, Pogány, Borbás, Szabó` } },
    alt: { hu: `Rajz: régi újságkivágások egy íróasztalon, nagyítóval`, en: `Drawing: old newspaper cuttings on a desk, with a magnifying glass` },
    date: { hu: `1902. február 16. – április 20.`, en: `16 February – 20 April 1902` },
    title: { hu: `Sötét, Pogány és Szabó`, en: `Sötét, Pogány and Szabó` },
    body: {
      hu: [`Február 23-án a bajnok BTC 5:1-re legyőzte az FTC-t. Április 20-án a MUE ellen a bajnokság második helye a tét.`, `A lapok előzetes összeállításai megint tele vannak furcsa nevekkel. Derítsd ki, kik játszottak valójában!`],
      en: [`On 23 February the champions BTC beat the FTC 5–1. On 20 April, second place in the league is at stake against MUE.`, `The papers' advance line-ups are full of strange names again. Work out who really played!`],
    },
    play: {
      type: 'detective',
      items: [
        {
          printed: `Sötét`, fixed: `Feketeházy Tibor`,
          clue: { hu: `I. csapat, jobbösszekötő a BTC ellen. Ilyen nevű játékosa nem volt a klubnak – a másik lap összeállításában más név áll ezen a poszton.`, en: `First team, inside right against BTC. The club had no player of this name – the other paper's line-up has a different name in this position.` },
          options: [
            { label: { hu: `Feketeházy Tibor – a „fekete” magyarítva „sötét”`, en: `Tibor Feketeházy – "fekete" (black) turned into "sötét" (dark)` }, ok: true },
            { label: { hu: `Schwarcz Leó, a hátvéd`, en: `Leó Schwarcz, the full-back` } },
            { label: { hu: `Egy új, ismeretlen játékos`, en: `A new, unknown player` } },
          ],
        },
        {
          printed: `Pogány`, fixed: `Pokorny József`,
          clue: { hu: `Csatár a MUE ellen. Egy másik lap szerint ő lőtte az FTC egyik gólját – a saját nevén.`, en: `A forward against MUE. According to another paper he scored one of the FTC's goals – under his own name.` },
          options: [
            { label: { hu: `Procskó Mihály, a kapus`, en: `Mihály Procskó, the goalkeeper` } },
            { label: { hu: `Pokorny József – ki tudja, miért „pogányosították”`, en: `József Pokorny – who knows why he was made "Pogány"` }, ok: true },
            { label: { hu: `Egy vendégjátékos a Postásból`, en: `A guest player from Postás` } },
          ],
        },
        {
          printed: `Szabó`, fixed: `Kovács Géza`,
          clue: { hu: `Balszélső a MUE ellen. A szabó és a kovács két tisztességes szakma – az újságíró összekeverte őket.`, en: `Left winger against MUE. Szabó (tailor) and Kovács (smith) are both honest trades – the journalist mixed them up.` },
          options: [
            { label: { hu: `Kovács Géza, a tavaszi csatársor tagja`, en: `Géza Kovács, from the spring forward line` }, ok: true },
            { label: { hu: `Schneider, egy új igazolás`, en: `Schneider, a new signing` } },
            { label: { hu: `Szabó, a III. csapatból`, en: `Szabó, from the third team` } },
          ],
        },
        {
          printed: `Brocskó`, fixed: `Procskó Mihály (?)`,
          clue: { hu: `A február 16-i BSC-meccs tudósítása kapuvédőként dicséri – pedig az összeállításban Petyán állt a kapuban.`, en: `The report of the 16 February match against BSC praises him in goal – yet the line-up had Petyán as goalkeeper.` },
          options: [
            { label: { hu: `Betűhiba: Procskó – de hogy ki védett, ma már nem dönthető el`, en: `A misprint for Procskó – though who actually kept goal can no longer be settled` }, ok: true },
            { label: { hu: `Biztosan Petyán Béla álneve`, en: `Certainly a pseudonym of Béla Petyán` } },
            { label: { hu: `A BSC kapusa`, en: `The BSC goalkeeper` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `A Sport-Világ április 20-i összeállításában ilyen csatársor se előtte, se utána nem lépett pályára – mert nem létezett. Valójában a tavasszal bejáratott Braun, Feketeházy, Pokorny, Borbás, Kovács ötös játszott. Ezt egy másik lap igazolja, amely egyedüliként a góllövőket is közölte: a MUE Sábián révén vezetett, de Pokorny és Kovács góljával az FTC 2:1-re nyert, és a BTC mögött a második helyre lépett. A Napló szerint ahogy a futballisták tanulták a futballt, úgy tanulták az újságírók is a tudósítás műfaját.`,
        en: `No such forward line as Sport-Világ printed on 20 April ever took the field – because it didn't exist. In fact the forward line that had played all spring turned out: Braun, Feketeházy, Pokorny, Borbás, Kovács. Another paper confirms it, the only one to name the scorers: MUE led through Sábián, but goals from Pokorny and Kovács gave the FTC a 2–1 win and second place behind BTC. As the Diary says, just as footballers were learning football, journalists were learning to write match reports.`,
      },
      sources: [SV(131), HZ(4, 324), SV(55), BH(2, 343), NAPLO],
    },
    card: { hu: `Szakmák a csatársorban`, en: `Trades in the forward line` },
  },

  // 3 ── Oxford
  {
    id: 'y1902-oxford', art: 'firstmatch',
    photo: { src: 'photos/1902/oxford-team.jpg',
      caption: { hu: `Az Oxford A. F. C. csapata – az angol egyetemisták, akik 1902 márciusában Budapesten játszottak`, en: `The Oxford A.F.C. team – the English students who played in Budapest in March 1902` },
      alt: { hu: `Csíkos mezes játékosok három sorban, két oldalt cilinderes urak`, en: `Players in striped shirts in three rows, with top-hatted gentlemen on either side` } },
    alt: { hu: `Rajz: angol játékosok egy kerítéssel övezett pályán`, en: `Drawing: English players on a fenced pitch` },
    date: { hu: `1902. március 27., csütörtök`, en: `Thursday, 27 March 1902` },
    title: { hu: `Lecke a mesterektől`, en: `A lesson from the masters` },
    body: {
      hu: [`Újabb „első”: az FTC először játszik a futball tanítómesterei, az angolok ellen. Az ellenfél az Oxford University AFC.`, `Az angolok gyorsan elhúznak. Két döntés vár rád.`],
      en: [`Another "first": the FTC face the teachers of football, the English, for the first time. The opponents are Oxford University AFC.`, `The English quickly pull away. Two decisions await you.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Mit mondasz a csapatnak a szünetben?`, en: `What do you tell the team at half-time?` },
          options: [
            { label: { hu: `Figyeljétek, hogyan adogatnak – ebből tanulunk!`, en: `Watch how they pass – that's what we learn from!` }, eff: { goodwill: 2 },
              reply: { hu: `Az eredmény lesújtó lesz, de a csapat testközelből tapasztal meg sok mindent.`, en: `The score will be crushing, but the team experiences a great deal at close quarters.` } },
            { label: { hu: `Mindenki vissza, védekezzünk!`, en: `Everyone back – defend!` }, eff: {},
              reply: { hu: `Bátor terv, de az angolok így is sorra lövik a gólokat.`, en: `A brave plan, but the English keep scoring anyway.` } },
          ],
        },
        {
          prompt: { hu: `13:0-nál tizenegyest kap az FTC. Ki rúgja?`, en: `At 13–0 the FTC win a penalty. Who takes it?` },
          options: [
            { label: { hu: `Borbás, a legbiztosabb rúgó`, en: `Borbás, our surest kicker` }, eff: {},
              reply: { hu: `Az egyik tudósító szerint a felső kapufát találta el…`, en: `According to one reporter, he hit the crossbar…` } },
            { label: { hu: `Hoffmann, a kölcsönjátékos`, en: `Hoffmann, the player on loan` }, eff: {},
              reply: { hu: `A Sport-Világ szerint ő rúgta – mellé.`, en: `According to Sport-Világ he took it – and missed the target.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Az oxfordi egyetemisták 16:0-ra győztek – ez volt az FTC történetének addigi és azóta is legnagyobb veresége. A csapat mégis sokat tanult testközelből. Kuriózum, hogy a 13:0-nál megítélt tizenegyest az egyik lap szerint Borbás a felső kapufára rúgta, a Sport-Világ szerint viszont a kölcsönjátékos Hoffmann rúgta mellé. Akkoriban nem volt szám a játékosok hátán – de hogy az egyik tudósító kapufát látott, a másik mellérúgást, az felettébb érdekes. Az eredmény azonban hiteles.`,
        en: `The Oxford students won 16–0 – the heaviest defeat in the FTC's history, then and since. Even so, the team learned a lot at close quarters. A curiosity: according to one paper, Borbás hit the crossbar with the penalty awarded at 13–0, while Sport-Világ says the loan player Hoffmann shot wide. Players had no numbers on their backs then – but one reporter seeing the bar and another a miss is curious indeed. The score, however, is not in doubt.`,
      },
      sources: [SV(96), BH(3, 582), SV(97), NAPLO],
    },
    card: { hu: `Tizenhat angol gól`, en: `Sixteen English goals` },
  },

  // 4 ── Challenge Cup final
  {
    id: 'y1902-challenge', art: 'derby',
    alt: { hu: `Rajz: két csapat sorakozik fel a pálya közepén, a bíró sípjával`, en: `Drawing: two teams line up in midfield, the referee with his whistle` },
    date: { hu: `1902. április 27., vasárnap`, en: `Sunday, 27 April 1902` },
    title: { hu: `Kupadöntő a bajnok ellen`, en: `A cup final against the champions` },
    body: {
      hu: [`A bécsi Cricketerek által kiírt Challenge Cupban az országok csapatai egymás közt játszanak, a győztes az ausztriai döntőbe jut. Március 16-án az FTC 3:1-re verte a BSC-t – jöhet a magyar döntő a BTC ellen.`, `A BTC bírónak a saját tagját, Wachuda Károlyt választja. Mit teszel?`],
      en: [`In the Challenge Cup, set up by the Vienna Cricketers, each country's teams play each other and the winner goes on to the final in Austria. On 16 March the FTC beat BSC 3–1 – now comes the Hungarian final against BTC.`, `BTC choose one of their own members, Károly Wachuda, as referee. What do you do?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Óvást emelünk, de kiállunk`, en: `We lodge a protest, but we play` }, eff: { goodwill: 2 },
            reply: { hu: `Az indulatok már a kezdő sípszó előtt forrnak – de a meccs megkezdődik.`, en: `Tempers are boiling before the first whistle – but the match goes ahead.` } },
          { label: { hu: `Nem lépünk pályára`, en: `We refuse to play` }, eff: { goodwill: -3 },
            reply: { hu: `A szép számú közönség csalódott lenne – és a döntő játék nélkül elveszne.`, en: `The big crowd would be let down – and the final would be lost without a ball kicked.` } },
          { label: { hu: `Szó nélkül elfogadjuk`, en: `We accept without a word` }, eff: {},
            reply: { hu: `Úriemberhez illő – bár a klubban sokan zúgolódnak.`, en: `Gentlemanly – though many at the club grumble.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `A csapatokat a mérkőzés előtt le is fényképezték. Az FTC óvást emelt a bíró személye ellen, de pályára lépett, és a 9. percben Kovács szép egyéni akciójával vezetést szerzett. A BTC azonban tíz perc múlva egyenlített, Guttmann a 36. percben a vezetést is megszerezte, fordulás után pedig Buda tíz perc alatt három gólt lőtt. A vége a bajnokihoz hasonlóan 5:1 lett, így a BTC képviselhette Magyarországot Bécsben. A Hazánk szerint Wachuda pártatlanul vezette a mérkőzést.`,
        en: `The teams were photographed before the match. The FTC protested about the referee but played, and in the 9th minute Kovács gave them the lead with a fine solo run. BTC equalised ten minutes later, Guttmann put them ahead in the 36th minute, and after the break Buda scored three in ten minutes. As in the league match, it ended 5–1, so BTC went on to represent Hungary in Vienna. According to Hazánk, Wachuda refereed impartially.`,
      },
      sources: [SV(141), SV(148), HZ(4, 427), BH(3, 351), NAPLO],
    },
    card: { hu: `Döntő a BTC ellen`, en: `Final against BTC` },
  },

  // 5 ── Besztercebánya
  {
    id: 'y1902-besztercebanya', art: 'tournament',
    photo: { src: 'photos/1902/besztercebanya.jpg',
      caption: { hu: `A Besztercebányán játszó ferencvárosiak egy része civilben. Balról jobbra: Gorszky Tivadar, Bródy Sándor, Koltai (Kolhanek) József, Borbás Gáspár, Pokorny József, Horn K. Lajos, Braun Ferenc, Feketeházy Tibor.`, en: `Some of the FTC players at Besztercebánya, in everyday clothes. Left to right: Tivadar Gorszky, Sándor Bródy, József Koltai (Kolhanek), Gáspár Borbás, József Pokorny, Lajos K. Horn, Ferenc Braun, Tibor Feketeházy.` },
      alt: { hu: `Nyolc fiatalember öltönyben, kalapban, egymást átkarolva; alul kézírásos felirat`, en: `Eight young men in suits and hats, arms round each other; a handwritten inscription below` } },
    alt: { hu: `Rajz: tornaünnep zászlókkal egy hegyvidéki városban`, en: `Drawing: a gymnastics festival with flags in a mountain town` },
    date: { hu: `1902. június 14., szombat`, en: `Saturday, 14 June 1902` },
    title: { hu: `Hátvéd a kapuban`, en: `A full-back in goal` },
    body: {
      hu: [`Országos Torna-ünnep Besztercebányán, ahol az FTC és a BTC is megmérkőzik egymással. A BTC ellen idén eddig csak vereség jutott.`, `Az FTC kapusgondokkal küzd: idén már Procskó, Petyán, Weisz és Mertl is védett. Ki álljon most a kapuba?`],
      en: [`A national gymnastics festival at Besztercebánya, where the FTC and BTC also meet. So far this year, BTC have beaten the FTC every time.`, `The FTC have goalkeeping troubles: Procskó, Petyán, Weisz and Mertl have all kept goal this year. Who goes in goal now?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Berán József, a kiváló hátvéd`, en: `József Berán, our excellent full-back` }, eff: { goodwill: 2 },
            reply: { hu: `Merész húzás – Berán kesztyűt húz.`, en: `A bold move – Berán takes the gloves.` } },
          { label: { hu: `A legfiatalabb csatár`, en: `The youngest forward` }, eff: {},
            reply: { hu: `Lelkes, de a BTC csatárai nem kímélik. Végül mégis a hátvéd áll be.`, en: `Keen, but the BTC forwards show no mercy. In the end the full-back goes in after all.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `Ezen a mérkőzésen a kiváló hátvéd, Berán József állt a kapuba, és az FTC megtörte a BTC-vel szembeni vereségsorozatát: 2:2-es döntetlen született, amely a tudósítás szerint könnyen győzelem is lehetett volna. A résztvevők egy részéről civil ruhás csoportkép is fennmaradt. Berán és a Besztercebányai Sport Club annyira egymásra talált, hogy júliusban kérvényezték az MLSZ-nél: Berán a nyári szünetben ott játszhasson. Az engedélyt megkapták.`,
        en: `In this match the excellent full-back József Berán went in goal, and the FTC ended their losing run against BTC: a 2–2 draw which, according to the report, could easily have been a win. A group photo of some of the players in everyday clothes survives. Berán and the Besztercebánya Sport Club got on so well that in July they asked the federation to let him play there during the summer break. Permission was granted.`,
      },
      sources: [HZ(6, 272), SV(284), NAPLO],
    },
    card: { hu: `Döntetlen a BTC-vel`, en: `A draw with BTC` },
  },

  // 6 ── Walkers and riders
  {
    id: 'y1902-matyasfold', art: 'sprint',
    photo: { src: 'photos/1902/puspoky-cyclists.jpg',
      caption: { hu: `Püspöky Sándor, az FTC első igazolt kerékpárosa versenyzőtársai körében – a középső kettős jobb oldalán, fehér sapkában`, en: `Sándor Püspöky, the FTC's first registered cyclist, among fellow riders – on the right of the pair in the middle, in a white cap` },
      alt: { hu: `Kerékpárosok és sportolók csoportképe három sorban, középen egy kerékpár`, en: `Group photo of cyclists and athletes in three rows, a bicycle in the middle` } },
    alt: { hu: `Rajz: gyaloglók és kerékpárosok egy versenypályán`, en: `Drawing: race-walkers and cyclists on a track` },
    date: { hu: `1902. augusztus 31., vasárnap`, en: `Sunday, 31 August 1902` },
    title: { hu: `Országos csúcs Mátyásföldön`, en: `A national record at Mátyásföld` },
    body: {
      hu: [`Áprilisban megalakult a kerékpáros alosztály; „egyszemélyes” szakosztálya, Püspöky Sándor nyárra már versenyt nyert. Manglitz Ferencről pedig már mint Budapest legjobb távgyaloglójáról írnak.`, `Ma az FTC és a Fővárosi TC nagy atlétikai és kerékpáros versenyt rendez Mátyásföldön, futballmeccsel körítve.`],
      en: [`In April the cycling section was founded; its "one-man" squad, Sándor Püspöky, was winning races by the summer. Ferenc Manglitz, meanwhile, is being called the best distance walker in Budapest.`, `Today the FTC and Fővárosi TC hold a big athletics and cycling meeting at Mátyásföld, with a football match on the side.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Manglitz a 3218 méteres gyaloglásban indul. Mit tanácsolsz neki?`, en: `Manglitz enters the 3,218-metre walk. What do you advise?` },
          options: [
            { label: { hu: `Egyenletes, kemény tempót végig`, en: `A steady, hard pace all the way` }, eff: { goodwill: 2 },
              reply: { hu: `A stopperórák nem hazudnak – valami különleges készül.`, en: `The stopwatches don't lie – something special is happening.` } },
            { label: { hu: `Óvatosan, csak nyerjen`, en: `Take it easy – just win` }, eff: { goodwill: 1 },
              reply: { hu: `Manglitz bólint, de a lábai mást akarnak…`, en: `Manglitz nods, but his legs have other ideas…` } },
          ],
        },
        {
          prompt: { hu: `A futballmeccsen az FTC szinte végig tíz emberrel marad. Mit teszel?`, en: `In the football match the FTC are down to ten men almost throughout. What do you do?` },
          options: [
            { label: { hu: `Tíz emberrel is támadunk!`, en: `We attack even with ten!` }, eff: { goodwill: 2, members: 3 },
              reply: { hu: `A közönség tapsol – és a gólok is jönnek.`, en: `The crowd applauds – and the goals come too.` } },
            { label: { hu: `Bezárjuk a kaput`, en: `Shut up shop` }, eff: {},
              reply: { hu: `Biztonságos, de a nézők nem ezért jöttek ki Mátyásföldre.`, en: `Safe, but that's not what the spectators came to Mátyásföld for.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Manglitz Ferenc 16 perc 24 másodperccel nyerte a 3218 méteres gyaloglást, és országos csúcsot ért el – a klub történetének első ilyen rekordját. Több atlétikai számot is ferencvárosi nyert, a házi kerékpárversenyt Stefanovits János. A futballmeccsen az FTC szinte végig tíz emberrel is 5:2-re verte a Fővárosi TC-t. Püspöky Sándor júliusi országúti versenyét viszont szörnyű szabotázs rontotta el: egy versenyző szegekkel szórt tele egy szakaszt. Novemberben Manglitz Bécsben Ausztria-Magyarország bajnoka lett 1500 méteres gyaloglásban.`,
        en: `Ferenc Manglitz won the 3,218-metre walk in 16 minutes 24 seconds – a national record, the first in the club's history. FTC athletes won several other events, and János Stefanovits won the club's own cycle race. In the football the FTC, with ten men almost throughout, beat Fővárosi TC 5–2. Sándor Püspöky's road race in July had been ruined by shocking sabotage: one rider strewed a stretch of road with nails. In November Manglitz became Austro-Hungarian champion over 1,500 metres walking, in Vienna.`,
      },
      sources: [SV(321), SV(323), SV(256), SV(262), SV(422), NAPLO],
    },
    card: { hu: `Az első rekord`, en: `The first record` },
  },

  // 7 ── Second place in the gloom
  {
    id: 'y1902-bsc', art: 'tournament',
    clip: { src: 'photos/1902/bsc-report.jpg', alt: { hu: `Újságkivágás: „Ferenczvárosi Torna-Club I. 4:0 győz Budapesti Sport-Club I. ellen” – az idei utolsó bajnoki mérkőzés`, en: `Newspaper cutting: "Ferenczvárosi Torna-Club I win 4–0 against Budapesti Sport-Club I" – the season's last league match` } },
    alt: { hu: `Rajz: sötétedő pálya, játékosok a félhomályban`, en: `Drawing: a pitch at dusk, players in the half-light` },
    date: { hu: `1902. november 30., vasárnap`, en: `Sunday, 30 November 1902` },
    title: { hu: `Ezüst a sötétedésben`, en: `Silver at dusk` },
    body: {
      hu: [`Október 26-án a 33 FC 2:1-re nyert: az FTC háromszor talált a kapuba, de a bíró két gólját érvénytelenítette. Az óvást az MLSZ elutasította – a bíró ítéletén utólag nem lehet változtatni. A Challenge Cupban aztán az FTC 1:0-ra visszavágott.`, `Most az FTC és a 33 FC azonos pontszámmal áll. A második helyhez legalább két góllal kell legyőzni a leggyengébb csapatot. Rúgj gólt a jobb oldali kapuba!`],
      en: [`On 26 October 33 FC won 2–1: the FTC found the net three times, but the referee disallowed two of their goals. The federation rejected the protest – a referee's decision cannot be changed afterwards. In the Challenge Cup the FTC then got their revenge, 1–0.`, `Now the FTC and 33 FC are level on points. For second place the FTC must beat the weakest team by at least two goals. Score in the goal on the right!`],
    },
    play: { type: 'match', opp: `Budapesti SC`, short: `BSC`, oppColor: '#5b4a6b', oppSpeed: 1.4, dur: 45 },
    reveal: {
      text: {
        hu: `Az FTC kilenc emberrel kezdett, mert a három középső csatár, Novotny, Pokorny és Feketeházy nem jelent meg. Tíz perc múlva beállt Manglitz Ferenc – az atlétikában nagyszerű évet záró gyalogló ekkor játszott először az I. csapatban, csatárként –, a 30. percben pedig Feketeházy is megérkezett. Fordulás után jöttek a gólok: 4:0. A BSC hét perccel a vége előtt a sötétedésre hivatkozva feladta a mérkőzést. Megvolt a bajnoki második hely.`,
        en: `The FTC kicked off with nine men, because the three central forwards, Novotny, Pokorny and Feketeházy, hadn't turned up. After ten minutes Ferenc Manglitz came on – the walker, closing a superb athletics year, was playing for the first team for the first time, as a forward – and Feketeházy arrived in the 30th minute. The goals came after the break: 4–0. Seven minutes from time BSC gave up, citing the gathering darkness. Second place in the league was secured.`,
      },
      sources: [HZ(10, 426), HZ(11, 183), SV(426), NAPLO],
    },
    card: { hu: `Bajnoki ezüst`, en: `League silver` },
  },
];

ACTS.push({
  id: '1902', year: 1902, cover: 'derby', scenes: SCENES_1902,
  coverPhoto: { src: 'photos/1902/ftc-btc-teams.jpg',
    caption: { hu: `A Ferencvárosi Torna-Club és a Budapesti Torna-Club csapata a Challenge Cup magyar döntője előtt, 1902. április 27. A Napló szerint a ferencvárosiak állnak.`, en: `The Ferencvárosi Torna-Club and Budapesti Torna-Club teams before the Hungarian final of the Challenge Cup, 27 April 1902. According to the Diary, the FTC players are the ones standing.` },
    alt: { hu: `Két csapat csíkos mezben egy pálya szélén, mögöttük nézők és egy emeletes épület`, en: `Two teams in striped shirts at the edge of a pitch, spectators and a tall building behind them` } },
  num: { hu: `IV. felvonás`, en: `Act IV` },
  title: { hu: `Tanulópénz és ezüst`, en: `Lessons and Silver` },
  blurb: { hu: `Tizenhat gól Oxfordtól, kupadöntő a bajnok ellen, országos csúcs gyaloglásban – és a második hely a sötétedésben.`, en: `Sixteen goals from Oxford, a cup final against the champions, a national walking record – and second place at dusk.` },
  start: { members: 170, funds: 55, goodwill: 22 },
  end: {
    title: { hu: `Összesítés – 1902`, en: `The year in review – 1902` },
    lead: { hu: `A második bajnokság éve: az FTC ezüstérmes lett, megfizette a tanulópénzt az angolok ellen, és három játékosa ott volt az első hivatalos válogatott mérkőzésen.`, en: `The year of the second championship: the FTC finished runners-up, paid their dues in lessons against the English, and three of their players took part in the first official international.` },
    facts: {
      hu: [
        `A klub csapatai 37 mérkőzést játszottak: 19 győzelem, 4 döntetlen, 14 vereség, 91:93-as gólarány.`,
        `Az I. csapat 22 mérkőzéséből 11-et nyert, 2 döntetlen és 9 vereség mellett (52:68); a 7 bajnokin 3 győzelem, 1 döntetlen, 3 vereség, 14:13 – bajnoki 2. hely.`,
        `Az első hivatalos válogatott mérkőzésen (Ausztria–Magyarország 5:0, Bécs, október 12.) 3 ferencvárosi – érdekes módon 3 József – játszott: Berán, Koltai (Kolhanek) és Pokorny.`,
        `Manglitz Ferenc volt az év legeredményesebb atlétája: országos csúcs, Ausztria-Magyarország bajnoki cím gyaloglásban, a Sport-Világ rangsorában 6. hely.`,
        `Hivatalosan útjára indult a kerékpáros alosztály, első igazolt versenyzője Püspöky Sándor lett (a rangsorban 10.); bemutatkozott az „úri csapat”, az öregfiúk együttese is.`,
      ],
      en: [
        `The club's teams played 37 matches: 19 wins, 4 draws, 14 defeats, 91 goals for and 93 against.`,
        `The first team won 11 of 22 matches, with 2 draws and 9 defeats (52–68); in 7 league matches it had 3 wins, 1 draw and 3 defeats, 14–13 – second place in the league.`,
        `In the first official international (Austria v Hungary 5–0, Vienna, 12 October) three FTC players took part – all, curiously, named József: Berán, Koltai (Kolhanek) and Pokorny.`,
        `Ferenc Manglitz was the year's most successful athlete: a national record, the Austro-Hungarian walking title and 6th place in Sport-Világ's rankings.`,
        `The cycling section was officially launched, with Sándor Püspöky its first registered rider (10th in the rankings); the "gentlemen's team" – the veterans' side – also made its debut.`,
      ],
    },
  },
});
})();
