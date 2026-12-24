// Napló 1919 – Act XXI, based on "Új FTC Napló – Az 1919. év történései"
// (compiled by the Fradi Múzeum) and the sources it cites.
// Dialogue and choices are game fiction; reveals follow the diary.
(() => {
const NAPLO = { label: { hu: `Új FTC Napló – 1919 (Fradi Múzeum)`, en: `New FTC Diary – 1919 (Fradi Museum)` } };
const A = (paper, label, pg) => ({ label: `${label}, p. ${pg}`, url: `https://adt.arcanum.com/hu/view/${paper}/?pg=${pg}&layout=s` });
const SH1 = pg => A('Sporthirlap_1919_1', 'Sporthírlap, 1919/1', pg);
const SH2 = pg => A('Sporthirlap_1919_2', 'Sporthírlap, 1919/2', pg);
const NS = pg => A('NemzetiSport_1919', 'Nemzeti Sport, 1919', pg);

const SCENES_1919 = [
  // 1 ── The unbeaten spring
  {
    id: 'y1919-spring', art: 'rough',
    photo: { src: 'photos/1919/obuda-teams.jpg',
      caption: { hu: `A csapatok a mérkőzés előtt – III. ker. TVE–FTC, Óbuda, 1919. április 13.`, en: `The teams before the match – III. ker. TVE v FTC, Óbuda, 13 April 1919` },
      alt: { hu: `Két csapat játékosai és vezetői két sorban, csíkos és sötét mezekben, előttük labda, háttérben gyárépület`, en: `Players and officials of two teams in two rows, in striped and dark shirts, a ball in front and a factory building behind` } },
    alt: { hu: `Rajz: dulakodás a pálya szélén`, en: `Drawing: a scuffle at the edge of the pitch` },
    date: { hu: `1919. március 30., vasárnap`, en: `Sunday, 30 March 1919` },
    title: { hu: `Kapott gól nélkül`, en: `Not a goal conceded` },
    body: {
      hu: [`A hazatérő katonákkal egyre többen futballoznak az FTC-ben. A tavaszi bajnokikon a csapat még gólt sem kapott: a Szamosy – Payer, Wiener védelem előtt a Wilheim, Medgyessy, Blum fedezetsor is kiválóan szűr.`, `A Törekvés ellen ismét 1:0. A lefújás után a hazai fanatikusok a bíróra rontanak. Mit teszel?`],
      en: [`With soldiers coming home, more and more men are playing football at the FTC. In the spring league games the team has yet to concede: in front of the Szamosy – Payer, Wiener defence, the half-back line of Wilheim, Medgyessy and Blum screens superbly.`, `Against Törekvés it's 1–0 again. After the final whistle the home side's fanatics go for the referee. What do you do?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Odasietünk, és megvédjük a bírót`, en: `We rush over and protect the referee` }, eff: { goodwill: 3 },
            reply: { hu: `Az FTC néhány vezetője és játékosa a bíró elé áll – ennek köszönheti, hogy nem esik baja.`, en: `Several FTC officials and players shield the referee – it's thanks to them he comes to no harm.` } },
          { label: { hu: `Gyorsan elhagyjuk a pályát`, en: `We leave the ground quickly` }, eff: { goodwill: -2 },
            reply: { hu: `Biztonságos – de a bíró ott marad egyedül a feldühödött tömeggel.`, en: `Safe – but it leaves the referee alone with the angry crowd.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `Az FTC sorozatban harmadszor nyert 1:0-ra, és a tavasz hét bajnokiján 11:0 volt a gólaránya. A Törekvés elleni meccs után a fanatikusok meglincselték volna a bírót, ha az FTC néhány vezetője és játékosa nem védi meg. Április 13-án Óbudán, zsúfolt ház előtt 4:0-ra verték a III. ker. TVE-t – a kapuban a hadifogságból hazatért Ungár Gyula védett –, és a csapat továbbra is a tabella élén állt.`,
        en: `The FTC won 1–0 for the third match running, and its goal record in seven spring league games was 11–0. After the Törekvés match the fanatics would have lynched the referee had several FTC officials and players not protected him. On 13 April, in front of a packed crowd in Óbuda, they beat III. ker. TVE 4–0 – with Gyula Ungár, home from captivity, in goal – and the team stayed top of the table.`,
      },
      sources: [A('AzUjsag_1919_03', 'Az Újság, Mar 1919', 195), SH1(86), SH1(96), SH1(104), NAPLO],
    },
    card: { hu: `11:0-s tavasz`, en: `An 11–0 spring` },
  },

  // 2 ── The decider
  {
    id: 'y1919-decider', art: 'derby',
    clip: { src: 'photos/1919/mtk-decider.jpg', alt: { hu: `Újságkivágás: „MTK–FTC 2:0 (1:0). Pompás játék – Botrányos befejezés. Hungária sporttelep – 30 000 néző – Bíró: Ujváry Ödön”`, en: `Newspaper cutting: "MTK v FTC 2–0 (1–0). Superb play – a scandalous finish. Hungária ground – 30,000 spectators – referee: Ödön Ujváry"` } },
    alt: { hu: `Rajz: zsúfolt lelátó egy rangadón`, en: `Drawing: a packed stand at a big match` },
    date: { hu: `1919. június 8., vasárnap`, en: `Sunday, 8 June 1919` },
    title: { hu: `A mindent eldöntő meccs`, en: `The match that decides it all` },
    body: {
      hu: [`Március 21-én kikiáltották a Tanácsköztársaságot; a vasúti zűrzavar miatt az FTC bécsi útja elmaradt, májusban hetekre leállt a sportélet. Május 27-én a Sportdirektórium engedélyezte a bajnokság folytatását.`, `Nyolc hét szünet után pünkösdvasárnap jön az MTK. A leállás előtt az FTC 8 meccsből 7-et megnyert, 15:0-s gólaránnyal – egy döntetlen is elég lehet a bajnoki címhez.`],
      en: [`On 21 March the Republic of Councils was proclaimed; chaos on the railways stopped the FTC's trip to Vienna, and in May sport came to a halt for weeks. On 27 May the Sports Directorate allowed the championship to continue.`, `After an eight-week break, MTK come next, on Whit Sunday. Before the stoppage the FTC had won 7 of 8 matches with a goal record of 15–0 – even a draw could be enough for the title.`],
    },
    play: { type: 'match', opp: `MTK`, short: `MTK`, oppColor: '#1f3f8f', oppSpeed: 1.9, dur: 45 },
    reveal: {
      text: {
        hu: `A Hungária úton 30 000 ember zsúfolódott össze, és pompás mérkőzést láttak – botrányos befejezéssel. Az MTK 2:0-ra nyert; a második gól hét perccel a vége előtt született, és a ferencvárosiak szerint egyértelmű leshelyzet előzte meg. A játékosok levonultak a pályáról, a nézőtéren óriási kavarodás támadt, amelyet a kivezényelt karhatalom csak nehezen csillapított. Az utolsó meccs a Vasas ellen 0:0 lett: az FTC négy ponttal az MTK mögött második lett, 21 bajnokin mindössze 8 gólt kapva.`,
        en: `Thirty thousand people crammed into the Hungária út ground and saw a superb match – with a scandalous ending. MTK won 2–0; the second goal came seven minutes from time and, according to the Ferencváros players, was clearly offside. The players walked off the pitch and huge disorder broke out in the stands, which the security forces sent in calmed only with difficulty. The final match, against Vasas, ended 0–0: the FTC finished second, four points behind MTK, having conceded just 8 goals in 21 league games.`,
      },
      sources: [SH1(124), SH1(143), SH1(147), SH1(154), SH1(162), NAPLO],
    },
    card: { hu: `Botrány a Hungária úton`, en: `Uproar at Hungária út` },
  },

  // 3 ── The Payer affair in Vienna
  {
    id: 'y1919-vienna', art: 'firstmatch',
    alt: { hu: `Rajz: játékosok egy idegen pályán, háttérben bécsi bérházak`, en: `Drawing: players on an away ground with Viennese apartment blocks behind` },
    date: { hu: `1919. június 25. – július 7.`, en: `25 June – 7 July 1919` },
    title: { hu: `A Payer-ügy`, en: `The Payer affair` },
    body: {
      hu: [`Az FTC és az MTK hetek óta Bécsben vendégszerepel. Malaky Mihály nincs a csapattal. Az MTK elleni 1:0-s vereség közben indulatos szavak hangzottak el Payer Imre és egy fiatalabb csapattárs között.`, `Payer kész kölcsönösen bocsánatot kérni, egyoldalúan viszont nem. Mit dönt a csapat vezetése?`],
      en: [`For weeks the FTC and MTK have been on tour in Vienna. Mihály Malaky is not with the team. During the 1–0 defeat by MTK, angry words were exchanged between Imre Payer and a younger team-mate.`, `Payer is ready to apologise mutually, but not one-sidedly. What do the team's officials decide?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Elfogadjuk Payer ajánlatát: kölcsönös bocsánatkérés`, en: `Accept Payer's offer: a mutual apology` }, eff: { goodwill: 2, members: 2 },
            reply: { hu: `A Napló szerint Malaky tekintélye talán épp így simította volna el az ügyet – az ott lévők azonban nem így döntöttek.`, en: `According to the Diary, Malaky's authority might have smoothed things over in just this way – but those on the spot decided otherwise.` } },
          { label: { hu: `Menesztjük Payert`, en: `Drop Payer` }, eff: { goodwill: -2 },
            reply: { hu: `Így döntöttek az ott lévők – abban bízva, hogy Rumbold Gyula visszatér a védelembe.`, en: `That is what those on the spot decided – hoping Gyula Rumbold would return to the defence.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `Payert menesztették; Rumbold nem tért vissza, Payer pedig vérig sértve elment, és a bécsi WAC-ba lépett, ahol egy régi ismerőse irodai állást szerzett neki a Puch műveknél. Nélküle a Rapid 6:1-re, a Rudolfshügel 6:1-re verte az FTC-t. A bécsi lapok már elparentálták a csapatot – július 7-én azonban 4:1-re kiütötte Payer új klubját, a WAC-ot. Szeptemberben a választmány elítélte az ügy kezelését, de tudomásul vette Payer kilépését.`,
        en: `Payer was dropped; Rumbold did not return, and Payer, deeply offended, left and joined WAC in Vienna, where an old acquaintance found him an office job at the Puch works. Without him the FTC lost 6–1 to Rapid and 6–1 to Rudolfshügel. The Viennese papers had already written the team off – but on 7 July it beat Payer's new club, WAC, 4–1. In September the committee condemned the way the affair had been handled, but accepted Payer's departure.`,
      },
      sources: [SH2(8), SH2(16), SH2(17), A('Nepszava_1919_07', 'Népszava, Jul 1919', 60), SH2(41), NAPLO],
    },
    card: { hu: `Payer távozik`, en: `Payer leaves` },
  },

  // 4 ── Wenk in the papers (detective)
  {
    id: 'y1919-wenk', art: 'documents',
    alt: { hu: `Rajz: régi újságkivágások egy íróasztalon, nagyítóval`, en: `Drawing: old newspaper cuttings on a desk, with a magnifying glass` },
    date: { hu: `1919. július 27., vasárnap`, en: `Sunday, 27 July 1919` },
    title: { hu: `Ki nyert valójában?`, en: `Who really won?` },
    body: {
      hu: [`Az úszóbajnokságon ma Wenk János nagy riválisával, Toldi Ödönnel küzd 200 yardos mellúszásban, utána pedig a vízilabdadöntő következik a MAFC ellen.`, `Wenk eredményeiről a lapok nem mindig egyformán számoltak be – és az FTC-ről sem. Derítsd ki az igazságot!`],
      en: [`At the swimming championships today János Wenk takes on his great rival Ödön Toldi over 200 yards breaststroke, and then comes the water polo final against MAFC.`, `The papers didn't always agree about Wenk's results – or about the FTC. Find out the truth!`],
    },
    play: {
      type: 'detective',
      items: [
        {
          printed: `Wenk 2. (60 m gyors)`, fixed: `Wenk 1.`,
          clue: { hu: `Október végén, a Rudas-fürdőben. Egy másik lap szerint a célbíró fél métert elnézett.`, en: `Late October, at the Rudas baths. According to another paper the finish judge misjudged it by half a metre.` },
          options: [
            { label: { hu: `Valójában Wenk nyert`, en: `Wenk actually won` }, ok: true },
            { label: { hu: `Valóban második lett`, en: `He really was second` } },
          ],
        },
        {
          printed: `Barta legyőzte, Wenk célba sem ért`, fixed: `Wenk valószínűleg harmadik lett`,
          clue: { hu: `December 13., mellúszás. A Budapesti Hírlap látta Wenket, de a győztes Bartát nem; a Világ mindkettőjüket látta, csak más sorrendben.`, en: `13 December, breaststroke. The Budapesti Hírlap saw Wenk but not the winner, Barta; the Világ saw both of them, but in a different order.` },
          options: [
            { label: { hu: `Wenk feladta`, en: `Wenk gave up` } },
            { label: { hu: `Wenk célba ért, a Világ szerint harmadikként`, en: `Wenk finished – third, according to the Világ` }, ok: true },
            { label: { hu: `Wenk nyert`, en: `Wenk won` } },
          ],
        },
        {
          printed: `Az FTC késve ért Bécsbe`, fixed: `Nem késtek, WAF-meccs nem volt`,
          clue: { hu: `A Népszava júniusi híre szerint emiatt maradt el a WAF elleni meccs. Rajner Béla később részletesen leírta, mi történt.`, en: `According to a June report in the Népszava, this was why the match against WAF was off. Béla Rajner later described in detail what had happened.` },
          options: [
            { label: { hu: `Igaz, a vonat késett`, en: `True, the train was late` } },
            { label: { hu: `Hamis: nem késtek, és WAF elleni meccsről szó sem volt`, en: `False: they weren't late, and there was never a match against WAF` }, ok: true },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Július 27-én Wenk János legyőzte Toldi Ödönt, és újra magyar bajnok lett mellúszásban. Nem sokkal később a két veretlen csapat, az FTC és a MAFC vízilabdadöntőjében nagyszerű játékával és két góljával vezette győzelemre csapatát: az FTC Speisegger Ernő irányításával hatodszor lett magyar bajnok. Augusztus 1-jén megbukott a Tanácsköztársaság, és egy hónapra ismét leállt a sportélet. Az újrainduláskor, az FTC augusztus 24-i úszóversenyén az újonnan igazolt fiatal Keserű Alajos is győzött.`,
        en: `On 27 July János Wenk beat Ödön Toldi and was Hungarian breaststroke champion once more. Shortly afterwards, in the water polo final between the two unbeaten teams, the FTC and MAFC, his superb play and two goals led his side to victory: under Ernő Speisegger the FTC became Hungarian champions for the sixth time. On 1 August the Republic of Councils fell, and sport stopped again for a month. When it restarted, at the FTC's swimming meeting on 24 August, the newly signed young Alajos Keserű also won.`,
      },
      sources: [SH2(31), SH2(159), A('Vilag_1919_12', 'Világ, Dec 1919', 113), A('Nepszava_1919_06', 'Népszava, Jun 1919', 217), SH2(16), NAPLO],
    },
    card: { hu: `Wenk újra bajnok`, en: `Wenk champion again` },
  },

  // 5 ── Szablár's walking titles
  {
    id: 'y1919-szablar', art: 'sprint',
    photo: { src: 'photos/1919/szablar.jpg',
      caption: { hu: `„Szablyár Péter (FTC) gyaloglása az 5×1500 m-es stafétában” – a magyar atlétika első gyaloglóváltóját az FTC nyerte`, en: `"Péter Szablár (FTC) walking in the 5×1500 m relay" – the first walking relay in Hungarian athletics, won by the FTC` },
      alt: { hu: `Bajuszos gyalogló fehér trikóban egy pályán, mellette öltönyös és sportruhás férfiak`, en: `A moustached race walker in a white vest on a track, with men in suits and sports kit beside him` } },
    alt: { hu: `Rajz: futók a célegyenesben`, en: `Drawing: runners in the home straight` },
    date: { hu: `1919. október 28., kedd`, en: `Tuesday, 28 October 1919` },
    title: { hu: `Az ötvenedik bajnoki cím`, en: `The fiftieth title` },
    body: {
      hu: [`Az FTC-ben annyi a gyalogló, hogy a klub engedélyt kért a szövetségtől gyaloglóváltó rendezésére. Szablár Péter, a békeidők bajnoka, idén már kétszer lett magyar bajnok.`, `Az időjárás miatt két napot csúszott a 30 km-es gyaloglóbajnokság. Ha Szablár nyer, hányadik országos bajnoki címét szerzi az FTC?`],
      en: [`The FTC has so many walkers that the club asked the federation for permission to stage a walking relay. Péter Szablár, the peacetime champion, has already won two Hungarian titles this year.`, `The 30 km walking championship has been put back two days by the weather. If Szablár wins, which national title will it be for the FTC?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `A tizedik`, en: `The tenth` }, retry: true,
            reply: { hu: `Annál jóval több – az FTC húsz éve gyűjti a bajnoki címeket. Próbáld újra!`, en: `Far more than that – the FTC has been collecting titles for twenty years. Try again!` } },
          { label: { hu: `Az ötvenedik`, en: `The fiftieth` }, eff: { goodwill: 3, members: 4 },
            reply: { hu: `Úgy van – jubileumi győzelem a rossz körülmények ellenére is.`, en: `Exactly – a jubilee win despite the poor conditions.` } },
          { label: { hu: `A századik`, en: `The hundredth` }, retry: true,
            reply: { hu: `Az még odébb van. Próbáld újra!`, en: `That's still some way off. Try again!` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `Szablár Péter a mostoha körülmények ellenére megnyerte a 30 km-es gyaloglás bajnokságát – 1919-ben a harmadik címét. Ez volt az FTC 50. országos bajnoki sikere. Októberben az FTC nyerte a magyar atlétika első gyaloglóváltóját (5×1500 m), Patak János 5000 méteren országos csúcsot gyaloglott, Szablár pedig az első magyarországi egyórás versenyen 11 771,4 méteres alaprekordot állított fel. A kiváló ifjúsági gárdával az atléták rekordot jelentő 17 bajnoki címet nyertek.`,
        en: `Despite the harsh conditions Péter Szablár won the 30 km walking championship – his third title of 1919. It was the FTC's 50th national title. In October the FTC won the first walking relay in Hungarian athletics (5×1500 m), János Patak set a national record over 5,000 m, and Szablár set an inaugural record of 11,771.4 m in Hungary's first one-hour walk. Thanks to an excellent youth squad, the athletes won a record 17 national titles.`,
      },
      sources: [SH2(158), SH2(117), SH2(127), A('NemzetiSport_1919', 'Nemzeti Sport, 1919', 6), NAPLO],
    },
    card: { hu: `Ötven bajnoki cím`, en: `Fifty titles` },
  },

  // 6 ── The derby
  {
    id: 'y1919-derby', art: 'derby',
    photo: { src: 'photos/1919/derby-penalty.jpg',
      caption: { hu: `„FTC–MTK. Kovács az FTC gólját lövi 11-esből” – 1919. november 30., Üllői út`, en: `"FTC v MTK. Kovács scores the FTC's goal from a penalty" – 30 November 1919, Üllői út` },
      alt: { hu: `Játékos tizenegyest rúg egy nagy, fedett lelátójú pályán, a többiek a tizenhatoson kívül várnak`, en: `A player takes a penalty on a ground with a large covered stand, the others waiting outside the penalty area` } },
    alt: { hu: `Rajz: zsúfolt lelátó egy rangadón`, en: `Drawing: a packed stand at a big match` },
    date: { hu: `1919. november 30., vasárnap`, en: `Sunday, 30 November 1919` },
    title: { hu: `Derbi az Üllői úton`, en: `Derby day at Üllői út` },
    body: {
      hu: [`Döcögős ősz: a BTC véget vetett a veretlenségnek, sorra jöttek a gól nélküli döntetlenek, és távozott Payer, Gansl és a válogatott Nemes is.`, `Most a bajnok és éllovas MTK jön – kevesen adnak esélyt az FTC-nek. Irányítsd a zöld-fehér játékost!`],
      en: [`A stuttering autumn: BTC ended the unbeaten run, goalless draws followed one after another, and Payer, Gansl and the international Nemes had all left.`, `Now the champions and league leaders MTK are coming – few give the FTC a chance. Take control of the green-and-white player!`],
    },
    play: { type: 'match', opp: `MTK`, short: `MTK`, oppColor: '#1f3f8f', oppSpeed: 1.8, dur: 45 },
    reveal: {
      text: {
        hu: `A csapat megtáltosodott, és 1:0-ra legyőzte a bajnokot, a bajnokság éllovasát; a gólt Kovács lőtte tizenegyesből. A mérkőzés üde színfoltja volt az FTC jobbszélsője, Weisz Ferenc, aki több mint 17 évvel bemutatkozása után még mindig hasznára volt csapatának. A lendület kitartott: december 7-én a Törekvés ellen is győzelem született. Az ősz különös meccset is hozott: november 2-án a Kispest ellen nem érkezett meg a bíró, a lelátón találtak helyette egyet, a sötétség miatt pedig 28 perccel a vége előtt le kellett fújni; a hiányzó perceket november 13-án pótolták, 1:1 lett.`,
        en: `The team rose to the occasion and beat the champions and league leaders 1–0, Kovács scoring from the penalty spot. A bright spot of the match was the FTC's right winger, Ferenc Weisz, still a valuable player more than 17 years after his debut. The momentum held: on 7 December there was another win, against Törekvés. The autumn had also produced a curious match: on 2 November against Kispest the appointed referee never arrived, a qualified replacement was found in the stand, and darkness stopped play 28 minutes early; the missing minutes were played on 13 November, ending 1–1.`,
      },
      sources: [SH2(238), NS(206), SH2(239), SH2(174), SH2(206), NAPLO],
    },
    card: { hu: `1:0 a bajnok ellen`, en: `1–0 against the champions` },
  },

  // 7 ── Transfer deadline day
  {
    id: 'y1919-transfers', art: 'recruit',
    alt: { hu: `Rajz: játékosok sorban állnak egy iroda előtt`, en: `Drawing: players queuing outside an office` },
    date: { hu: `1919. december 15., hétfő`, en: `Monday, 15 December 1919` },
    title: { hu: `Az átigazolások napja`, en: `Transfer deadline day` },
    body: {
      hu: [`Több mint ezer átigazolási kérelem érkezik az MLSZ-hez. Az FTC első csapatából 14-en szeretnének távozni, köztük Weisz Ferenc és Wilheim Vilmos; érkezni a nevesebbek közül csak négyen jelentkeznek.`, `Vasárnap az UTE elleni bajnoki vár. Kiket állítasz be?`],
      en: [`More than a thousand transfer requests reach the federation. Fourteen of the FTC's first-team players want to leave, Ferenc Weisz and Vilmos Wilheim among them; only four players of any note want to come.`, `On Sunday it's the league match against UTE. Whom do you pick?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Csak azokat, akik maradni akarnak`, en: `Only those who want to stay` }, eff: { goodwill: 2, members: 2 },
            reply: { hu: `A tartalékos csapat a kemény télben 3:0-ra veri az UTE-t!`, en: `The weakened side beats UTE 3–0 in the hard winter weather!` } },
          { label: { hu: `A legerősebb tizenegyet, távozók ide vagy oda`, en: `The strongest eleven, leavers or not` }, eff: { goodwill: -1 },
            reply: { hu: `Az FTC vezetői másként döntöttek – és nem bánták meg.`, en: `The FTC's leaders decided otherwise – and didn't regret it.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `A legtöbben ezúttal is az MTK-ba igyekeztek; a kérelmek jó része a tényleges határnapig, június 15-ig rendszerint visszavonásra került. Az FTC-be jelentkezők listáján feltűnt a későbbi kapuslegenda, Amsel Ignác neve is. December 21-én a Népszigeten a tartalékos FTC – a távozni kívánókat nem játszatta – 3:0-ra legyőzte az UTE-t, és feljött az őszi tabella harmadik helyére. Az évet kedélyes klubdélután zárta.`,
        en: `Once again most wanted to go to MTK; many requests were usually withdrawn before the real deadline of 15 June. On the list of those wanting to join the FTC was the name of a future goalkeeping legend, Ignác Amsel. On 21 December at the Népsziget a weakened FTC – leaving out those who wanted to go – beat UTE 3–0 and climbed to third in the autumn table. The year ended with a convivial club afternoon.`,
      },
      sources: [SH2(275), SH2(282), SH2(286), SH2(291), A('NemzetiUjsag_1919_12', 'Nemzeti Újság, Dec 1919', 187), NAPLO],
    },
    card: { hu: `Ezer kérelem`, en: `A thousand requests` },
  },
];

ACTS.push({
  id: '1919', year: 1919, cover: 'derby', scenes: SCENES_1919,
  coverPhoto: { src: 'photos/1919/team-1919.jpg',
    caption: { hu: `Az FTC csapata 1919-ben. Balról, felső sor: Hermann, Szabó, Pataky, Wilheim II, Kósa, Hegner, Wilheim I; alsó sor: Kiss, Szamosi, Wiener, Potya.`, en: `The FTC team in 1919. From left, back row: Hermann, Szabó, Pataky, Wilheim II, Kósa, Hegner, Wilheim I; front row: Kiss, Szamosi, Wiener, Potya.` },
    alt: { hu: `Csapatkép: sötét mezes labdarúgók két sorban egy pályán, fák előtt`, en: `Team photo: footballers in dark shirts in two rows on a pitch, in front of trees` } },
  num: { hu: `XXI. felvonás`, en: `Act XXI` },
  title: { hu: `A kettévágott bajnokság`, en: `A Championship Cut in Two` },
  blurb: { hu: `Kapott gól nélküli tavasz, botrányos döntő az MTK ellen, a Payer-ügy Bécsben – és ötven bajnoki cím.`, en: `A spring without conceding, a scandalous decider against MTK, the Payer affair in Vienna – and fifty national titles.` },
  start: { members: 250, funds: 60, goodwill: 25 },
  end: {
    title: { hu: `Összesítés – 1919`, en: `The year in review – 1919` },
    lead: { hu: `Egy politikai fordulatokkal kettévágott évben az FTC az utolsó meccsig harcban állt a bajnoki címért, az atléták és a vízilabdázók pedig minden korábbinál több bajnoki címet hoztak.`, en: `In a year cut in two by political upheaval, the FTC fought for the title until the last match, while the athletes and water polo players brought home more national titles than ever.` },
    facts: {
      hu: [
        `Az 1918/19. évi hadibajnokságban az FTC az utolsó mérkőzéséig harcban állt a bajnoki címért, végül újra második lett. A második csapat és az ifjúsági csapat is második helyen végzett.`,
        `Az atléták 113 első, 127 második és 102 harmadik helyezést értek el, és minden idők addigi legjobbjaként 17 országos bajnoki címet nyertek, közülük négyet a felnőttek között – hármat Szablár Péter. Szablár 30 km-es címe az FTC 50. bajnoki sikere volt.`,
        `Az úszók 21 első, 9 második és 8 harmadik helyezést szereztek; a legértékesebb Wenk János magyar bajnoki címe. Az országos rangsorban a szakosztály hatodik lett.`,
        `A vízilabdacsapat Speisegger Ernő irányításával története hatodik magyar bajnoki címét nyerte.`,
        `A kerékpárosok 8 első, 10 második és 6 harmadik helyezést értek el, élükön Pirity Jenővel.`,
      ],
      en: [
        `In the 1918/19 war championship the FTC fought for the title until its last match, but finished second again. The second team and the youth team were also runners-up.`,
        `The athletes recorded 113 first, 127 second and 102 third places, and won 17 national titles – the best ever up to then – four of them at senior level, three by Péter Szablár. Szablár's 30 km title was the FTC's 50th national championship.`,
        `The swimmers took 21 first, 9 second and 8 third places; the most valuable was János Wenk's national title. The section finished sixth in the national rankings.`,
        `Under Ernő Speisegger the water polo team won its sixth Hungarian title.`,
        `The cyclists recorded 8 first, 10 second and 6 third places, led by Jenő Pirity.`,
      ],
    },
  },
});
})();
