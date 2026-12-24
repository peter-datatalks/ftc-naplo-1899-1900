// Napló 1914 – Act XVI, based on "Új FTC Napló – Az 1914. év történései"
// (compiled by the Fradi Múzeum) and the sources it cites.
// Dialogue and choices are game fiction; reveals follow the diary.
(() => {
const NAPLO = { label: { hu: `Új FTC Napló – 1914 (Fradi Múzeum)`, en: `New FTC Diary – 1914 (Fradi Museum)` } };
const ARC = (label, vol, pg) => ({ label, url: `https://adt.arcanum.com/hu/view/${vol}/?pg=${pg}&layout=s` });
const SH1 = pg => ARC(`Sporthírlap, 1914/1, p. ${pg}`, 'Sporthirlap_1914_1', pg);
const SH2 = pg => ARC(`Sporthírlap, 1914/2, p. ${pg}`, 'Sporthirlap_1914_2', pg);

const SCENES_1914 = [
  // 1 ── The Spanish tour
  {
    id: 'y1914-spain', art: 'firstmatch',
    alt: { hu: `Rajz: labdarúgók egy tengerparti város pályáján, a lelátón sok néző`, en: `Drawing: footballers on a pitch in a seaside town, a big crowd in the stand` },
    date: { hu: `1914. január 1–6.`, en: `1–6 January 1914` },
    title: { hu: `Újév San Sebastiánban`, en: `New Year in San Sebastián` },
    body: {
      hu: [`Az FTC labdarúgói külföldi túrán köszöntik az újévet: San Sebastiánban a Real Sociedad ellen játszanak – először mérkőzik magyar csapat spanyol ellenféllel.`, `A csapat Bilbaóban lakik, és a helyiek büszkeségét is legyőzi. Most a bilbaóiak visszavágót kérnek – hallották, hogy több FTC-játékos meghűlt.`],
      en: [`The FTC's footballers see in the New Year on tour: in San Sebastián they face Real Sociedad – the first time a Hungarian team has played Spanish opposition.`, `The team is staying in Bilbao and beats the locals' pride too. Now Bilbao want a rematch – they have heard that several FTC players have caught a cold.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Elfogadod a visszavágót?`, en: `Do you accept the rematch?` },
          options: [
            { label: { hu: `Elfogadjuk – meghűlés ide vagy oda`, en: `We accept – cold or no cold` }, eff: { goodwill: 2 },
              reply: { hu: `Bátor döntés. Az FTC a második meccsen is fölényben játszik, és 2:0-ra vezet…`, en: `A brave choice. The FTC dominate the second match too and lead 2–0…` } },
            { label: { hu: `Inkább pihenünk`, en: `We'd rather rest` }, eff: {},
              reply: { hu: `Észszerű – de az FTC nem szokott kitérni egy kihívás elől. A vezetők végül igent mondanak.`, en: `Sensible – but the FTC don't usually dodge a challenge. In the end the officials say yes.` } },
          ],
        },
        {
          prompt: { hu: `A második félidőben a hazaiak rugdalják a magyarokat, a nézők a pályára rontanak. Mit teszel?`, en: `In the second half the home side are kicking the Hungarians and the crowd storms the pitch. What do you do?` },
          options: [
            { label: { hu: `Összezárunk, és a bíróra bízzuk`, en: `We stay together and leave it to the referee` }, eff: { goodwill: 2 },
              reply: { hu: `A bíró lefújja a mérkőzést. Később a spanyol játékosok és vezetők nem győznek bocsánatot kérni.`, en: `The referee abandons the match. Afterwards the Spanish players and officials apologise again and again.` } },
            { label: { hu: `Visszavágunk`, en: `We hit back` }, eff: { goodwill: -2 },
              reply: { hu: `Ez csak olaj lenne a tűzre. Szerencsére a bíró hamarabb lefújja a meccset.`, en: `That would only pour oil on the fire. Luckily the referee abandons the match first.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Újév napján San Sebastiánban 1500 néző előtt az FTC 6:1-re (félidőben 1:0) győzte le a Real Sociedadot: Schlosser ötször, Tóth Potya egyszer talált be. Ez volt a magyar és a spanyol sport első találkozása. Január 4-én az AC Bilbao is kikapott. A január 6-i visszavágón a hazaiak a keménység határán túl rugdalták a magyarokat, 2:0-s FTC-vezetésnél a nézők a pályára rontottak, és a bíró lefújta a mérkőzést. Az FTC veretlenül, öt mérkőzésből ötöt nyerve fejezte be a francia–spanyol túrát.`,
        en: `On New Year's Day in San Sebastián, in front of 1,500 spectators, the FTC beat Real Sociedad 6–1 (1–0 at half-time): Schlosser scored five and Potya Tóth one. It was the first meeting of Hungarian and Spanish sport. On 4 January AC Bilbao were beaten too. In the rematch on 6 January the home side kicked the Hungarians far beyond the limits of hard play; with the FTC 2–0 up the crowd stormed the pitch and the referee abandoned the match. The FTC finished the French–Spanish tour unbeaten, winning all five matches.`,
      },
      sources: [ARC(`Budapesti Hírlap, Jan 1914, p. 51`, 'BudapestiHirlap_1914_01', 51), ARC(`Az Est, Jan 1914, p. 70`, 'AzEst_1914_01', 70), ARC(`Az Est, Jan 1914, p. 104`, 'AzEst_1914_01', 104), NAPLO],
    },
    card: { hu: `Spanyol premier`, en: `A Spanish first` },
  },

  // 2 ── Celtic and Burnley
  {
    id: 'y1914-burnley', art: 'derby',
    photo: { src: 'photos/1914/burnley-teams.jpg',
      caption: { hu: `Az FTC és az angol kupagyőztes Burnley csapata az Üllői úton, 1914. május 24. A korabeli képaláírás szerint a zöld-fehér inges FTC és a fehér inges Burnley.`, en: `The FTC and English Cup winners Burnley at Üllői út, 24 May 1914. According to the original caption, the FTC are in green and white and Burnley in white.` },
      alt: { hu: `Két csapat közös csoportképe: csíkos és fehér inges játékosok két sorban, elöl néhány öltönyös férfi`, en: `Joint group photo of two teams: players in striped and white shirts in two rows, with a few men in suits in front` } },
    alt: { hu: `Rajz: zsúfolt lelátó egy nagy nemzetközi mérkőzésen`, en: `Drawing: a packed stand at a big international match` },
    date: { hu: `1914. május 24., vasárnap`, en: `Sunday, 24 May 1914` },
    title: { hu: `A kupagyőztesek tavasza`, en: `A spring of cup winners` },
    body: {
      hu: [`Nehéz tavasz ez: február 15-én az MTK 4:1-re verte az FTC-t, és ezzel gyakorlatilag eldőlt, hogy öt bajnoki cím után trónfosztás jön. Május 17-én 20 ezer néző előtt 2:2 lett a skót bajnok Celtic ellen.`, `Most az angol kupagyőztes Burnley jön. Schlosser Imrét egy hónapja műtötték. Te irányítod a zöld-fehér játékost: rúgj gólt a jobb oldali kapuba!`],
      en: [`It has been a hard spring: on 15 February MTK beat the FTC 4–1, which all but settled that after five titles the champions would be dethroned. On 17 May, in front of 20,000, they drew 2–2 with the Scottish champions Celtic.`, `Now the English Cup winners Burnley are coming. Imre Schlosser had an operation only a month ago. You control the green-and-white player: score in the goal on the right!`],
    },
    play: { type: 'match', opp: `Burnley FC`, short: `BURN`, oppColor: '#6c1d45', oppSpeed: 1.8, dur: 45 },
    reveal: {
      text: {
        hu: `Ez a nap újra a ferencvárosi labdarúgás legszebb napjait idézte: az FTC 3:1-re legyőzte az angol kupagyőztes Burnley-t. Schlosser Imre, akit április 22-én műtöttek, két góllal jelezte, hogy valóban meggyógyult; a harmadik gólt a Celtic ellen is remeklő dr. Borbás Gáspár lőtte. A tudósítás az FTC új dresszéről is szót ejtett. Az angolok május 27-én 2:0-ra legyőzték a magyar válogatottat. A bajnokságban a május 10-i, BTC elleni 1:0 már bebiztosította a második helyet.`,
        en: `It was a day that recalled the greatest days of Ferencváros football: the FTC beat the English Cup winners Burnley 3–1. Imre Schlosser, operated on on 22 April, showed he had truly recovered by scoring twice; the third goal came from Dr Gáspár Borbás, who had also shone against Celtic. The report mentioned the FTC's new kit as well. On 27 May the English side beat the Hungarian national team 2–0. In the league, a 1–0 win over BTC on 10 May had already secured second place.`,
      },
      sources: [SH1(213), SH1(201), ARC(`Budapesti Hírlap, May 1914, p. 667`, 'BudapestiHirlap_1914_05', 667), NAPLO],
    },
    card: { hu: `Burnley legyőzve`, en: `Burnley beaten` },
  },

  // 3 ── The water polo tour of England
  {
    id: 'y1914-waterpolo', art: 'tournament',
    photo: { src: 'photos/1914/waterpolo-team.jpg',
      caption: { hu: `Az FTC vízipólócsapata. A korabeli képaláírás szerint a csapat az angolok meghívására Manchesterben kezdte meg mérkőzéseit.`, en: `The FTC water polo team. According to the original caption, the team began its matches in Manchester at the invitation of the English.` },
      alt: { hu: `Csoportkép: trikós vízilabdázók két sorban, középen labda, két szélen öltönyös vezetők`, en: `Group photo: water polo players in vests in two rows with a ball in the middle and officials in suits at either end` } },
    alt: { hu: `Rajz: vízilabdázók egy fedett uszodában`, en: `Drawing: water polo players in an indoor pool` },
    date: { hu: `1914. június 15–23.`, en: `15–23 June 1914` },
    title: { hu: `Márványtábla Lancasterben`, en: `A marble plaque in Lancaster` },
    body: {
      hu: [`Az FTC Európa-szerte híres vízilabdázói a sportág őshazájába, Angliába utaznak. Az első ellenfél a hat éve veretlen angol bajnok – egy olyan medencében, ahol a játéktér nagyobb részén leér a lábuk.`, `Az első meccs vereség. Utána jön Manchester, majd Lancaster, ahol az uszoda falán márványtábla hirdeti, hogy itt még nem győzték le a hazai csapatot.`],
      en: [`The FTC's water polo team, famous all over Europe, travels to England, the home of the sport. The first opponents are the English champions, unbeaten for six years – in a pool where the players can stand up over most of the playing area.`, `The first match is a defeat. Then comes Manchester, and after that Lancaster, where a marble plaque on the wall says the home team has never been beaten in this pool.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Az első vereség után: mit mondasz a csapatnak?`, en: `After the first defeat: what do you tell the team?` },
          options: [
            { label: { hu: `Az angolok értik ezt a játékot – tanuljunk tőlük`, en: `The English understand this game – let's learn from them` }, eff: { goodwill: 2 },
              reply: { hu: `Bölcs szavak. Két nappal később Manchesterben megszületik az első győzelem.`, en: `Wise words. Two days later the first win comes in Manchester.` } },
            { label: { hu: `A sekély víz az oka!`, en: `It's the shallow water's fault!` }, eff: {},
              reply: { hu: `Lehet – de a következő meccseken is sekély lesz a víz…`, en: `Maybe – but the water will be shallow in the next matches too…` } },
          ],
        },
        {
          prompt: { hu: `Lancaster: mit kezdesz a márványtáblával?`, en: `Lancaster: what do you make of the marble plaque?` },
          options: [
            { label: { hu: `Elolvassuk – és teszünk róla, hogy cserélni kelljen`, en: `We read it – and make sure it has to be replaced` }, eff: { goodwill: 3 },
              reply: { hu: `Pontosan így történik.`, en: `That is exactly what happens.` } },
            { label: { hu: `Ne nézzünk oda, nehogy megijedjünk`, en: `Let's not look, in case it scares us` }, eff: {},
              reply: { hu: `A ferencvárosiak nem ijedősek: elolvassák, aztán beugranak a vízbe.`, en: `The Ferencváros players don't scare easily: they read it and then dive in.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Június 15-én az FTC vereséggel kezdett a hat éve veretlen angol bajnok ellen, de elismerte: az angolok értik ezt a játékot. Június 17-én Manchesterben a gyakorlatilag helyi válogatott Victoria Selected ellen jött az első győzelem. Lancasterben a táblát cserélni lehetett: 7:6 az addig veretlen hazaiak ellen. Stoke-ban is győztek, június 22-én 10:1-re nyertek, az utolsó meccsen pedig a helyi sztárnak, Radmilovicnak kedvező bíró mellett döntetlen lett. A Napló szerint a túra végleg a világ vízipólójának fontos tényezőjévé tette a magyar pólót.`,
        en: `On 15 June the FTC began with a defeat by the English champions, unbeaten for six years, and admitted that the English understood the game. On 17 June in Manchester came the first win, against Victoria Selected, practically a local select side. In Lancaster the plaque had to go: 7–6 against the previously unbeaten home team. They also won in Stoke and won 10–1 on 22 June, and the last match was drawn with a referee who favoured the local star, Radmilovic. According to the Diary, the tour made Hungarian water polo an important force in the world game for good.`,
      },
      sources: [ARC(`Pesti Hírlap, Jun 1914, p. 606`, 'PestiHirlap_1914_06', 606), ARC(`Az Est, Jun 1914, p. 186`, 'AzEst_1914_06', 186), ARC(`Pesti Hírlap, Jun 1914, p. 978`, 'PestiHirlap_1914_06', 978), ARC(`Pesti Hírlap, Jul 1914, p. 78`, 'PestiHirlap_1914_07', 78), NAPLO],
    },
    card: { hu: `Pólódiadal Angliában`, en: `Water polo triumph in England` },
  },

  // 4 ── War breaks out
  {
    id: 'y1914-war', art: 'documents',
    clip: { src: 'photos/1914/enlisted-list.jpg', alt: { hu: `Újságkivágás: a bevonult sportemberek névsora – „Footballisták. FTC: Ungár, Rumbold, Payer, Weinber, Kiss, Blum, Bródy, Weisz, Geiser, Medgyesi, Koródy I. és II.”`, en: `Newspaper cutting: the list of sportsmen called up – "Footballers. FTC: Ungár, Rumbold, Payer, Weinber, Kiss, Blum, Bródy, Weisz, Geiser, Medgyesi, Koródy I and II"` } },
    alt: { hu: `Rajz: hirdetmény egy faliújságon, előtte üres futballpálya`, en: `Drawing: a notice on a board, with an empty football pitch behind it` },
    date: { hu: `1914. június 28. – augusztus 30.`, en: `28 June – 30 August 1914` },
    title: { hu: `Amikor a sport elhallgat`, en: `When sport falls silent` },
    body: {
      hu: [`Június 28-án merénylet történik Szarajevóban. Július 17-én még elkészül az 1914/15-ös bajnokság sorsolása, július 25-én az FTC úszóversenyét már csak hadtestparancsnoki engedéllyel lehet megtartani.`, `Július 28-án a Monarchia hadat üzen Szerbiának. A klub tagjai közül sokan bevonulnak. Mi legyen az itthon maradókkal?`],
      en: [`On 28 June an assassination takes place in Sarajevo. On 17 July the fixtures for the 1914/15 season are still being drawn up; on 25 July the FTC's swimming gala can only go ahead with the army corps commander's permission.`, `On 28 July the Monarchy declares war on Serbia. Many of the club's members are called up. What should happen to those who stay at home?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Edzési lehetőséget keresünk nekik, és újra kinyitjuk a sporttelepet`, en: `We find them a chance to train and reopen the sports ground` }, eff: { goodwill: 2 },
            reply: { hu: `Az FTC vezetői így tesznek: augusztus 30-án újra kinyílnak az Üllői úti kapuk.`, en: `That is what the FTC's leaders do: on 30 August the gates at Üllői út open again.` } },
          { label: { hu: `Bezárunk, amíg tart a háború`, en: `We close until the war is over` }, eff: { members: -5 },
            reply: { hu: `Érthető óvatosság – de a vezetők másként döntenek: aki itthon maradt, annak edzési lehetőséget keresnek.`, en: `Understandable caution – but the leaders decide otherwise: they look for ways for those still at home to train.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `Augusztus 3-án a Sporthírlap közölte az első napokban bevonult sportolók névsorát. Az FTC listáján egy komplett csapatnyi futballista állt. Így volt ez a többi egyesületnél is: a bajnokságot története során először fel kellett függeszteni, el sem indították. A sporttelep is háborús képet mutatott, augusztus 30-án azonban újra megnyílt. Szeptember 7-én jött az első gyászhír: az FTC első harctéri halottja Weisz Dezső volt, aki 1909 óta a tartalékcsapatban játszott, 1914 májusában kétszer az első csapatban is.`,
        en: `On 3 August the Sporthírlap printed the names of the sportsmen called up in the first days. The FTC's list contained a complete team of footballers. It was the same at other clubs: for the first time in its history the championship had to be suspended – it never even started. The ground took on a wartime look, but on 30 August it opened again. On 7 September came the first news of a death: the FTC's first fallen soldier was Dezső Weisz, a reserve-team player since 1909 who had twice played for the first team in May 1914.`,
      },
      sources: [SH2(40), SH2(41), SH2(63), ARC(`A nagy háború, vol. 1, p. 14`, 'ANagyHaboru_1_EszakonEsDelen_1', 14), NAPLO],
    },
    card: { hu: `Bevonultak`, en: `Called up` },
  },

  // 5 ── Szandovics plays for Berlin
  {
    id: 'y1914-berlin', art: 'patrons',
    photo: { src: 'photos/1914/budapest-berlin.jpg',
      caption: { hu: `A Budapest–Berlin jótékony célú mérkőzés csapatai, 1914. október 25.`, en: `The teams at the Budapest v Berlin charity match, 25 October 1914` },
      alt: { hu: `Két csapat közös képe egy lelátó előtt: sötét, sasos mezes és fehér, címeres mezes játékosok`, en: `The two teams together in front of a stand: players in dark shirts with an eagle and in white shirts with a crest` } },
    alt: { hu: `Rajz: két csapatkapitány kezet fog a középkezdés előtt`, en: `Drawing: two captains shake hands before kick-off` },
    date: { hu: `1914. október 25., vasárnap`, en: `Sunday, 25 October 1914` },
    title: { hu: `Beugró a berliniekhez`, en: `A stand-in for Berlin` },
    body: {
      hu: [`Az MLSZ újabb jótékony célú mérkőzést rendez: a magyar válogatott a berlini válogatottal játszik.`, `A kezdés előtt kiderül, hogy a németek középcsatára megbetegedett. Egyik hátvédjük megy előre, a helyére a magyaroktól kérnek beugrót. Szandovics József aznap már lejátszott 90 percet az FTC–BAK edzőmeccsen. Mit tanácsolsz neki?`],
      en: [`The federation stages another charity match: the Hungarian national team against a Berlin select side.`, `Before kick-off it turns out that the Germans' centre-forward is ill. One of their full-backs moves up front, and they ask the Hungarians for a stand-in to replace him. József Szandovics has already played 90 minutes that day in the FTC v BAK practice match. What do you advise him?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Vállald el – a sportszerűség mindenek előtt`, en: `Do it – sportsmanship comes first` }, eff: { goodwill: 3 },
            reply: { hu: `Szandovics beáll a berliniek közé – és ezt nem felejtik el neki.`, en: `Szandovics lines up for Berlin – and they won't forget it.` } },
          { label: { hu: `Pihenj, egy meccs elég mára`, en: `Rest – one match is enough for today` }, eff: {},
            reply: { hu: `Megérdemelné a pihenést – de Szandovics mégis igent mond.`, en: `He'd deserve the rest – but Szandovics says yes anyway.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `A mérkőzést nem lehetett országok közöttinek tekinteni, hiszen a németek csak Berlinből válogattak. A magyar csapatban kettő, a berliniben egy ferencvárosi játszott: Szandovics József, aki sportszerűségből vállalta a beugrást, holott aznap már 90 percet játszott. A németek tiszteletük jeléül neki ajándékozták a mérkőzésen viselt felszerelésüket és egy berlini szövetségi sapkát. A gesztust az MLSZ is megirigyelte: ők is adtak neki egy bársonysapkát, amilyet a válogatott játékosok viselhettek.`,
        en: `The match could not count as a full international, since the Germans had picked players from Berlin only. Two FTC players appeared for Hungary and one for Berlin: József Szandovics, who stepped in out of sportsmanship even though he had already played 90 minutes that day. As a mark of respect the Germans gave him the kit they had worn in the match and a Berlin federation cap. The federation did not want to be outdone and gave him a velvet cap of the kind national team players could wear.`,
      },
      sources: [SH2(92), ARC(`Pesti Hírlap, Oct 1914, p. 454`, 'PestiHirlap_1914_10', 454), ARC(`Élet, 1914/2, p. 371`, 'Elet_1914_2', 371), NAPLO],
    },
    card: { hu: `Két sapka`, en: `Two caps` },
  },

  // 6 ── The Auguszta Cup
  {
    id: 'y1914-auguszta', art: 'tournament',
    clip: { src: 'photos/1914/auguszta-report.jpg', alt: { hu: `Újságkivágás: „Auguszta serleg mérkőzés. FTC–Erzsébetf. TC 18:0 (10:0)” – Üllői út, 600 néző`, en: `Newspaper cutting: "Auguszta Cup match. FTC v Erzsébetfalva TC 18–0 (10–0)" – Üllői út, 600 spectators` } },
    alt: { hu: `Rajz: ezüstserleg egy asztalon, mögötte őszi futballpálya`, en: `Drawing: a silver cup on a table with an autumn football pitch behind it` },
    date: { hu: `1914. december 13., vasárnap`, en: `Sunday, 13 December 1914` },
    title: { hu: `Az Auguszta serleg`, en: `The Auguszta Cup` },
    body: {
      hu: [`Bajnokság helyett jótékony célú díjmérkőzés-sorozat indul. A háború előtti pártharc kiújult, így az FTC körüli Békepárt rendezi az Auguszta serleget, amelyet az egyik induló, a MÁV Gépgyári Sportkör készíttetett.`, `Az FTC eddig minden meccsét megnyerte, és egyetlen gólt kapott. Már csak az Erzsébetfalvai TC van hátra. Te irányítod a zöld-fehér játékost!`],
      en: [`Instead of a championship, a series of charity cup matches begins. The pre-war feud has flared up again, so the Peace Party grouped around the FTC stages the Auguszta Cup, its trophy made by one of the entrants, the MÁV Engine Works sports club.`, `The FTC have won every match so far and conceded just one goal. Only Erzsébetfalva TC are left. You control the green-and-white player!`],
    },
    play: { type: 'match', opp: `Erzsébetfalvai TC`, short: `ETC`, oppColor: '#7a6a3a', oppSpeed: 1.4, dur: 45 },
    reveal: {
      text: {
        hu: `Soha azelőtt nem rúgott az FTC 18 gólt díjmérkőzésen: 18:0, félidőben 10:0, 600 néző előtt. Schlosser hat, Pataki és Tóth négy-négy, Kiss kettő, Hegyi és Telkes egy-egy gólt szerzett. Az FTC pontveszteség nélkül, 63:1-es gólaránnyal nyerte meg a sorozatot – az egyetlen gólt november 15-én a TTC rúgta neki. A második csapat a Vaspajzs serleget ugyancsak pontveszteség nélkül hódította el. Auguszta főhercegnőnek nagyon tetszett a róla elnevezett serleg, Malaky Mihályt pedig külön is kitüntették.`,
        en: `Never before had the FTC scored 18 goals in a cup match: 18–0, 10–0 at half-time, in front of 600 spectators. Schlosser scored six, Pataki and Tóth four each, Kiss two, and Hegyi and Telkes one apiece. The FTC won the series without dropping a point, with a goal record of 63–1 – the only goal they conceded came from TTC on 15 November. The second team also won the Iron Shield Cup without dropping a point. Archduchess Auguszta was delighted with the cup named after her, and Mihály Malaky received a special honour.`,
      },
      sources: [SH2(120), SH2(114), ARC(`Az Érdekes Újság, 1914/2, p. 1250`, 'AzErdekesUjsag_1914-2', 1250), NAPLO],
    },
    card: { hu: `63:1`, en: `63–1` },
  },

  // 7 ── A football for the front
  {
    id: 'y1914-christmas', art: 'ball',
    alt: { hu: `Rajz: zsinórral átkötött csomag, mellette egy bőrlabda`, en: `Drawing: a parcel tied with string, a leather ball beside it` },
    date: { hu: `1914. december 15., kedd`, en: `Tuesday, 15 December 1914` },
    title: { hu: `Labda a csomagban`, en: `A ball in the parcel` },
    body: {
      hu: [`Az ősz gyászhíreket is hozott: elesett Weisz Dezső és az alapító tag, Jaritz Győző, sokan megsebesültek, Domonkos Pál vízilabdázó fogságba esett.`, `Közeleg a karácsony. Az FTC vezetői csomagot állítanak össze a fronton harcoló bajtársaknak. Ungár Gyula kapus egy levelében megírta, mi hiányzik neki a legjobban. Mi kerüljön az ő csomagjába?`],
      en: [`The autumn also brought news of deaths: Dezső Weisz and the founding member Győző Jaritz had fallen, many had been wounded, and the water polo player Pál Domonkos had been taken prisoner.`, `Christmas is coming. The FTC's leaders are putting together parcels for their comrades at the front. In one of his letters the goalkeeper Gyula Ungár wrote what he misses most. What should go in his parcel?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Egy újság a hazai eredményekkel`, en: `A newspaper with the results from home` }, retry: true,
            reply: { hu: `Kedves ötlet, de Ungár mást írt a levelében. Gondolj arra, mit szokott a kezében tartani!`, en: `A kind thought, but Ungár asked for something else. Think about what he usually has in his hands!` } },
          { label: { hu: `Egy futball-labda`, en: `A football` }, eff: { goodwill: 3 },
            reply: { hu: `Pontosan ezt kérte – a labda bekerül a csomagba.`, en: `That's exactly what he asked for – the ball goes in the parcel.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `December 15-én az FTC vezetői karácsonyi csomagot postáztak a fronton harcoló bajtársaiknak. Ungár Gyula csomagjába futball-labda is került, hiszen egy korábbi levelében maga jelezte, hogy nagyon hiányzik neki. A háború első hónapjai súlyos veszteségeket hoztak: novemberben hősi halált halt Jaritz Győző alapító tag, december 10-én pedig a harctéren szerzett betegség oltotta ki Szeitler Károly fiatal életét. Karácsony napján az FTC jótékony célú mérkőzésen lehengerlő fölénnyel győzte le a Fővárosi TK-t.`,
        en: `On 15 December the FTC's leaders posted Christmas parcels to their comrades at the front. Gyula Ungár's parcel included a football, since he had written in an earlier letter that he missed one badly. The first months of the war brought heavy losses: in November the founding member Győző Jaritz was killed in action, and on 10 December an illness contracted at the front cut short the young life of Károly Szeitler. On Christmas Day the FTC beat Fővárosi TK by a crushing margin in a charity match.`,
      },
      sources: [ARC(`Magyarország, Dec 1914, p. 248`, 'Magyarorszag_1914_12', 248), ARC(`Pesti Hírlap, Jan 1915, p. 21`, 'PestiHirlap_1915_01', 21), SH2(99), SH2(118), NAPLO],
    },
    card: { hu: `Karácsony a fronton`, en: `Christmas at the front` },
  },
];

ACTS.push({
  id: '1914', year: 1914, cover: 'tournament', scenes: SCENES_1914,
  coverPhoto: { src: 'photos/1914/auguszta-tablo.jpg',
    caption: { hu: `Az Auguszta jótékonysági serleg és az FTC győztes csapata, fent jobbra Malaky Mihály intéző. A tablón többek között Schlosser Imre, dr. Borbás Gáspár, Pataky Mihály, Weisz Ferenc, Tóth István, Kiss Béla és Fritz Alajos.`, en: `The Auguszta charity cup and the winning FTC team, with the club official Mihály Malaky top right. The players shown include Imre Schlosser, Dr Gáspár Borbás, Mihály Pataky, Ferenc Weisz, István Tóth, Béla Kiss and Alajos Fritz.` },
    alt: { hu: `Tabló: három serleg, körülöttük a játékosok portréi névvel`, en: `Montage: three cups surrounded by named portraits of the players` } },
  num: { hu: `XVI. felvonás`, en: `Act XVI` },
  title: { hu: `Az utolsó békés tavasz`, en: `The Last Peacetime Spring` },
  blurb: { hu: `Diadalmas túrák Spanyolországban és Angliában, a Burnley legyőzése – aztán kitör a háború, és a futball jótékony célú serlegsorozatként él tovább.`, en: `Triumphant tours of Spain and England and a win over Burnley – then war breaks out, and football carries on as a charity cup series.` },
  start: { members: 250, funds: 120, goodwill: 35 },
  end: {
    title: { hu: `Összesítés – 1914`, en: `The year in review – 1914` },
    lead: { hu: `A béke utolsó fél éve diadalmas túrákkal telt; a második félévet már a háború borította árnyékba, a futball jótékony célú serlegsorozatként élt tovább.`, en: `The last six months of peace were full of triumphant tours; the second half of the year lay in the shadow of war, and football lived on as a charity cup series.` },
    facts: {
      hu: [
        `Az 1913/14-es bajnokságban az FTC öt egymás utáni bajnoki cím után a 2. helyen végzett; a gólkirály ismét Schlosser Imre lett, 21 góllal.`,
        `Az 1914 őszi Auguszta jótékonysági sorozatot óriási fölénnyel az FTC nyerte, a II. csapat a hadi Vaspajzs serleget; az ifjúsági csapatok az UTE-serlegben és az ILSZ-bajnokságokban is elsők lettek.`,
        `Az atlétika volt a legnépesebb és legeredményesebb szakosztály: 81 első, 72 második és 63 harmadik hely, köztük Solymár Károly és Kóczán Mór magyar bajnoki címe.`,
        `A vízilabdázók angliai túrája bravúros győzelmeivel végleg a világ vízipólójának fontos tényezőjévé tette a magyar pólót.`,
        `Az evezősök fennállásuk legjobb évét zárták (5 első hely), a kardvívók megnyerték a II. osztályú csapatbajnokságot – az osztályozóra a háború miatt nem került sor.`,
      ],
      en: [
        `In the 1913/14 championship the FTC finished 2nd after five titles in a row; Imre Schlosser was again top scorer, with 21 goals.`,
        `The FTC won the autumn 1914 Auguszta charity series by a huge margin and the second team won the wartime Iron Shield Cup; the youth teams also came first in the UTE Cup and the youth federation's championships.`,
        `Athletics was the largest and most successful section: 81 wins, 72 second places and 63 thirds, including Hungarian titles for Károly Solymár and Mór Kóczán.`,
        `With its remarkable wins, the water polo team's tour of England made Hungarian water polo an important force in the world game for good.`,
        `The rowers had their best year yet (5 wins), and the sabre fencers won the Division II team championship – the promotion play-off never took place because of the war.`,
      ],
    },
  },
});
})();
