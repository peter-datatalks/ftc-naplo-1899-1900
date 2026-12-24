// Napló 1916 – Act XVIII, based on "Új FTC Napló – Az 1916. év történései"
// (compiled by the Fradi Múzeum) and the sources it cites.
// Dialogue and choices are game fiction; reveals follow the diary.
(() => {
const NAPLO = { label: { hu: `Új FTC Napló – 1916 (Fradi Múzeum)`, en: `New FTC Diary – 1916 (Fradi Museum)` } };
const ARC = (label, vol, pg) => ({ label, url: `https://adt.arcanum.com/hu/view/${vol}/?pg=${pg}&layout=s` });
const SH = (no, date, pg) => ({ label: `Sporthírlap, vol. VII no. ${no} (${date}), p. ${pg}` });

const SCENES_1916 = [
  // 1 ── Waiting at the green table
  {
    id: 'y1916-springer', art: 'federation',
    alt: { hu: `Rajz: üres nevezési lap egy asztalon, mellette tintatartó`, en: `Drawing: a blank entry form on a desk next to an inkwell` },
    date: { hu: `1916. január 1. – február 27.`, en: `1 January – 27 February 1916` },
    title: { hu: `Kivárás a zöld asztalnál`, en: `Waiting at the green table` },
    body: {
      hu: [`Újév napján dr. Springer Ferenc egyetlen mondatban mondja el véleményét a Schlosser-ügyről: az igazi sporterkölcs akkor nyilatkozik meg, amikor valaki a legsúlyosabb viszonyok között is ellenáll minden kísértésnek.`, `Január 9-én óriási meglepetés: a Vas- és Fémmunkások SC – a mai Vasas – 2:1-re veri az FTC szedett-vedett csapatát. Közben január 24-ig kellene nevezni az MLSZ tavaszi sorozatára. Mit teszel?`],
      en: [`On New Year's Day Dr Ferenc Springer sums up his view of the Schlosser affair in a single sentence: true sporting morality shows itself when a person resists every temptation even in the hardest circumstances.`, `On 9 January comes a huge shock: the Iron and Metal Workers SC – today's Vasas – beat a makeshift FTC side 2–1. Meanwhile the deadline to enter the federation's spring series is 24 January. What do you do?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Nem nevezünk – előbb rendezzék a vitás ügyeket`, en: `We don't enter – the disputes must be settled first` }, eff: { goodwill: 1 },
            reply: { hu: `Az FTC így tesz – és februárban egyre több klub áll mögé.`, en: `That is what the FTC do – and in February more and more clubs line up behind them.` } },
          { label: { hu: `Nevezünk, csak legyen futball`, en: `We enter – as long as there's football` }, eff: {},
            reply: { hu: `Békülékeny gesztus – de a valóságban az FTC kivárt, és ezzel erősítette a helyzetét.`, en: `A conciliatory gesture – but in reality the FTC waited, and that strengthened their hand.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `A Vasas elleni vereség után a sajtó azt írta, hogy a jobb játékosok nem respektálták a sűrű téli programot – egy másik hír szerint viszont közülük többeket menetszázadba osztottak. Január 24-ig az FTC nem nevezett az MLSZ tavaszi körmérkőzés-sorozatára, és februárban egyre több klub állt mögé. Február 22-én körvonalazódott az egyetértés: mindkét fél visszalépett a „saját ligájától”, a tavaszt egységes szervezésben az MLSZ rendezte. Február 27-én az erősen tartalékos FTC már 5:1-re verte a BTC-t.`,
        en: `After the defeat by Vasas the press wrote that the better players had not taken the busy winter programme seriously – yet another report said several of them had been assigned to marching companies. The FTC did not enter the federation's spring round-robin by 24 January, and in February more and more clubs backed them. On 22 February agreement took shape: both sides abandoned their "own leagues", and the federation organised the spring as a single competition. On 27 February a much-weakened FTC beat BTC 5–1.`,
      },
      sources: [SH(2, '10 Jan 1916', 2), ARC(`Az Újság, Jan 1916, p. 197`, 'AzUjsag_1916-01', 197), ARC(`Pesti Hírlap, Jan 1916, p. 597`, 'PestiHirlap_1916_01', 597), ARC(`Budapesti Hírlap, Jan–Feb 1916, p. 962`, 'BudapestiHirlap_1916_01-02', 962), NAPLO],
    },
    card: { hu: `Springer szava`, en: `Springer's word` },
  },

  // 2 ── The Easter Iron Ball
  {
    id: 'y1916-vaslabda', art: 'rough',
    alt: { hu: `Rajz: játékosok vitatkoznak a bíróval, néhányan a pálya széle felé indulnak`, en: `Drawing: players arguing with the referee, some heading for the touchline` },
    date: { hu: `1916. április 23., vasárnap`, en: `Sunday, 23 April 1916` },
    title: { hu: `Levonulás a 26. percben`, en: `A walk-off in the 26th minute` },
    body: {
      hu: [`Húsvétkor végre díjmérkőzések jönnek a tréningmeccsekbe belefáradt szurkolóknak. A Húsvéti Vaslabda elődöntőjében az FTC a régi nagy riválissal, a MAC-kal találkozik.`, `A 26. percben, 3:1-es FTC-vezetésnél a MAC egy általa tévesnek vélt ítélet miatt levonul a pályáról. Mi legyen?`],
      en: [`At Easter there are finally cup matches for supporters weary of practice games. In the semi-final of the Easter Iron Ball the FTC meet their old great rivals, MAC.`, `In the 26th minute, with the FTC 3–1 up, MAC walk off over a decision they think is wrong. What now?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `A félbeszakadt meccs a miénk – irány a döntő!`, en: `The abandoned match is ours – on to the final!` }, eff: { goodwill: 1 },
            reply: { hu: `Hivatalosan így is lesz – de a történetnek még nincs vége…`, en: `Officially that's how it goes – but the story isn't over yet…` } },
          { label: { hu: `Játsszunk tovább barátságosan, új bíróval`, en: `Let's play on as a friendly, with a new referee` }, eff: { goodwill: 2 },
            reply: { hu: `A felek így is tesznek – a „barátságos” részben az FTC még egy, a MAC még két gólt rúg.`, en: `That is what both sides do – in the "friendly" part the FTC score once more and MAC twice.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `A mérkőzés hivatalosan a 26. percben, az FTC 3:1-es vezetésénél félbeszakadt, így a Vaslabda döntőjébe a ferencvárosiak kerültek. A felek azonban új bíróval „barátságos” találkozóként mégis folytatták, és ebben az FTC még egy, a MAC még két gólt rúgott. A Napló szerint divat lett a bírói ítéletek elleni levonulás. Húsvéthétfőn az eső elmosta a döntőket, április 30-án pedig a Törekvés nyerte el a Vaslabdát, mert az FTC ezúttal sem tudta legyőzni.`,
        en: `Officially the match was abandoned in the 26th minute with the FTC 3–1 up, so it was Ferencváros who reached the Iron Ball final. The two sides nevertheless carried on with a new referee as a "friendly", in which the FTC scored once more and MAC twice. As the Diary notes, walking off in protest at refereeing decisions had become fashionable. On Easter Monday the rain washed out the finals, and on 30 April Törekvés won the Iron Ball, as the FTC once again failed to beat them.`,
      },
      sources: [ARC(`Az Újság, Apr 1916, p. 472`, 'AzUjsag_1916_04', 472), ARC(`Budapesti Hírlap, May–Jun 1916, p. 5`, 'BudapestiHirlap_1916_05-06', 5), NAPLO],
    },
    card: { hu: `Furcsa elődöntő`, en: `A strange semi-final` },
  },

  // 3 ── The first derby without Schlosser
  {
    id: 'y1916-mtk', art: 'derby',
    alt: { hu: `Rajz: telt ház az Üllői úton, a nézők sapkájukat lengetik`, en: `Drawing: a full house at Üllői út, spectators waving their hats` },
    date: { hu: `1916. június 18., vasárnap`, en: `Sunday, 18 June 1916` },
    title: { hu: `Szurkolók az Üllői úton`, en: `Supporters at Üllői út` },
    body: {
      hu: [`Május 8-án az FTC hivatalosan is megkereste Schlosser Imrét, hogy vonja vissza átlépési szándékát – hiába. Június 4-én már MTK-játékosként lőtt gólt a válogatottban.`, `Most először találkozik az FTC és az MTK Schlosser távozása óta, a Hadi kupa hármas döntőjében. Te irányítod a zöld-fehér játékost!`],
      en: [`On 8 May the FTC formally asked Imre Schlosser to withdraw his transfer request – in vain. On 4 June he was already scoring for the national team as an MTK player.`, `Now the FTC and MTK meet for the first time since Schlosser left, in the three-team War Cup final round. You control the green-and-white player!`],
    },
    play: { type: 'match', opp: `MTK`, short: `MTK`, oppColor: '#1f4e9c', oppSpeed: 1.9, dur: 45 },
    reveal: {
      text: {
        hu: `Az MTK 4:2-re nyert. A hírlapírók többségét azonban nem az eredmény lepte meg, hanem a közönség: a ferencvárosi érzelmű nézők a Schlosser-ügy miatt füttyel és bekiabálásokkal fogadták a kék-fehéreket, amit elfogultságnak róttak fel. A Napló szerint nem ismerték fel a különbséget: más pályákon közönség nézte a meccseket, az Üllői úton már szurkolók voltak. Aznap hat FTC–MTK mérkőzést rendeztek. Július 2-án sorozatban a harmadik 0:0 is elég volt a Hadi kupa második helyéhez.`,
        en: `MTK won 4–2. Yet most journalists were surprised not by the result but by the crowd: because of the Schlosser affair the Ferencváros faithful greeted the blue-and-whites with whistles and shouts, which the papers condemned as bias. According to the Diary, they failed to see the difference: at other grounds an audience watched the games, but at Üllői út there were already supporters. Six FTC v MTK matches were played that day. On 2 July a third goalless draw in a row was enough for second place in the War Cup.`,
      },
      sources: [ARC(`Az Újság, Jun 1916, p. 360`, 'AzUjsag_1916-06', 360), ARC(`Pesti Hírlap, Jun 1916, p. 390`, 'PestiHirlap_1916_06', 390), ARC(`Pesti Hírlap, May 1916, p. 198`, 'PestiHirlap_1916_05', 198), ARC(`Az Újság, Jul 1916, p. 58`, 'AzUjsag_1916_07', 58), NAPLO],
    },
    card: { hu: `Közönségből szurkolók`, en: `From spectators to supporters` },
  },

  // 4 ── Walking in marching kit
  {
    id: 'y1916-walkers', art: 'sprint',
    photo: { src: 'photos/1916/walkers-kit.jpg',
      caption: { hu: `Így néztek ki a gyaloglók katonai menetfelszerelésben (az OTE versenye, 1916. június 25.)`, en: `This is how the walkers looked in military marching kit (OTE meeting, 25 June 1916)` },
      alt: { hu: `Öt fiatal férfi puskával a vállán gyalogol egy salakpályán, mögöttük egy figyelő férfi`, en: `Five young men with rifles on their shoulders walking on a cinder track, a man watching behind them` } },
    alt: { hu: `Rajz: gyaloglók egy salakpályán`, en: `Drawing: race walkers on a cinder track` },
    date: { hu: `1916. június 25., vasárnap`, en: `Sunday, 25 June 1916` },
    title: { hu: `Menetfelszerelésben`, en: `In marching kit` },
    body: {
      hu: [`Az OTE atlétikai versenyén a számok kiválasztásakor a zajló háborúra is gondolnak.`, `A 3000 méteres gyaloglást nem sportdresszben, hanem katonai menetfelszereléssel kell teljesíteni. Hogyan készíted fel a gyaloglóidat?`],
      en: [`At the OTE athletics meeting the choice of events reflects the war that is going on.`, `The 3,000 m walk has to be completed not in sports kit but in military marching kit. How do you prepare your walkers?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Teljes felszereléssel edzünk`, en: `We train in full kit` }, eff: { goodwill: 2 },
            reply: { hu: `Megéri: két ferencvárosi is dobogóra áll.`, en: `It pays off: two Ferencváros walkers make the podium.` } },
          { label: { hu: `Könnyű cipő, a többi úgyis mindegy`, en: `Light shoes – nothing else matters` }, eff: {},
            reply: { hu: `A felszerelés kötelező, de a gyaloglók így is helytállnak.`, en: `The kit is compulsory, but the walkers hold their own anyway.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `Az OTE versenyén a 3000 m-es gyaloglást katonai felszereléssel teljesítették a sportolók: Lányi Miksa második, Szabadits Dezső harmadik lett. Kétszeres győztes is akadt, Bezzegh Antal mindkét ugrószámot megnyerte. Az év atlétikai sikerei sem maradtak el: áprilisban a mezei hadibajnokságot egyéniben Grósz István, csapatban az FTC nyerte, szeptember 10-én pedig a hadibajnokságon Brausz Mihály és Solymár Károly lett bajnok. Szeptemberben az OTE versenyén Magyarországon sportversenyen először rendeztek kézigránát-hajítást is.`,
        en: `At the OTE meeting the 3,000 m walk was done in military kit: Miksa Lányi finished second and Dezső Szabadits third. There was a double winner too: Antal Bezzegh won both jumping events. The year's athletics successes kept coming: in April István Grósz won the cross-country war championship individually and the FTC won the team title, and on 10 September Mihály Brausz and Károly Solymár became war champions. In September the OTE meeting even staged Hungary's first hand-grenade throwing event.`,
      },
      sources: [ARC(`Pesti Hírlap, Jun 1916, p. 542`, 'PestiHirlap_1916_06', 542), ARC(`Az Érdekes Újság, 1916/2, p. 143`, 'AzErdekesUjsag_1916-2', 143), ARC(`Budapesti Hírlap, Sep–Oct 1916, p. 186`, 'BudapestiHirlap_1916_09-10', 186), NAPLO],
    },
    card: { hu: `Puskával a pályán`, en: `Rifles on the track` },
  },

  // 5 ── Who is Köves? (newspaper detective)
  {
    id: 'y1916-koves', art: 'documents',
    clip: { src: 'photos/1916/koves-lineup.jpg', alt: { hu: `Újságkivágás: a magyar válogatott várható összeállítása – a védelemben „Köves (FTC)”, mellette Knapp, Csüdör, Kertész II., Schlosser (MTK), elöl Potya és Borbás (FTC)`, en: `Newspaper cutting: Hungary's expected line-up – in defence "Köves (FTC)", with Knapp, Csüdör, Kertész II and Schlosser (MTK), and Potya and Borbás (FTC) up front` } },
    alt: { hu: `Rajz: régi újságkivágások egy íróasztalon, nagyítóval`, en: `Drawing: old newspaper cuttings on a desk, with a magnifying glass` },
    date: { hu: `1916. szeptember 3., vasárnap`, en: `Sunday, 3 September 1916` },
    title: { hu: `Ki az a Köves?`, en: `Who is Köves?` },
    body: {
      hu: [`Elindul az 1916/17-es hadibajnokság, és a sorsolás rögtön MTK–FTC rangadót hoz a Hungária körúton. Schlosser először lép pályára volt csapata ellen – és három gólt lő.`, `Az FTC védelmében egy ismeretlen név tűnik fel: Köves, aki a mezőny egyik legjobbja, aztán többé nem játszik. A sajtó ebben az évben sem kíméli a neveket. Derítsd ki, kik rejtőznek mögöttük!`],
      en: [`The 1916/17 war championship begins, and the draw immediately brings an MTK v FTC derby on Hungária körút. Schlosser faces his old club for the first time – and scores three.`, `An unknown name appears in the FTC defence: Köves, one of the best players on the pitch, who then never plays again. The press is no kinder to names this year. Work out who is behind them!`],
    },
    play: {
      type: 'detective',
      items: [
        {
          printed: `Köves`, fixed: `Payer Imre`,
          clue: { hu: `Hátvéd. Hetekkel később „Az Újság” a válogatottban is szerepelteti, és megírja, hogy Köves már huszadszor válogatott.`, en: `Full-back. Weeks later "Az Újság" lists him in the national team too, adding that it is Köves's twentieth cap.` },
          options: [
            { label: { hu: `Egy tehetséges újonc, aki aztán eltűnt`, en: `A gifted newcomer who then vanished` } },
            { label: { hu: `Payer Imre, magyarított néven`, en: `Imre Payer, under a Magyarised name` }, ok: true },
            { label: { hu: `Egy kölcsönjátékos az MTK-ból`, en: `A player on loan from MTK` } },
          ],
        },
        {
          printed: `Toldi`, fixed: `Tóth Potya István`,
          clue: { hu: `Csatár, aki május 14-én „visszatért” a csapatba. Egy évvel korábban is hívták már így.`, en: `A forward who "returned" to the team on 14 May. He had been called this once before, a year earlier.` },
          options: [
            { label: { hu: `Tóth Potya István`, en: `István "Potya" Tóth` }, ok: true },
            { label: { hu: `Egy vidéki újonc`, en: `A new player from the provinces` } },
            { label: { hu: `Telegdy Károly atléta`, en: `Károly Telegdy, the athlete` } },
          ],
        },
        {
          printed: `Herczeg`, fixed: `Bezzegh Antal`,
          clue: { hu: `Atléta, aki június 25-én az OTE versenyén mindkét ugrószámot megnyerte – az egyik tudósítás szerint más néven.`, en: `An athlete who won both jumps at the OTE meeting on 25 June – under another name, according to one report.` },
          options: [
            { label: { hu: `Egy Herczeg nevű MAC-atléta`, en: `A MAC athlete called Herczeg` } },
            { label: { hu: `Brausz Mihály`, en: `Mihály Brausz` } },
            { label: { hu: `Bezzegh Antal`, en: `Antal Bezzegh` }, ok: true },
          ],
        },
        {
          printed: `Schmiederer Terus (FTC)`, fixed: `Schmiederer Terus (TTC)`,
          clue: { hu: `Úszónő, aki augusztusban második lett a hölgyversenyben – a tudósítás szerint FTC-színekben.`, en: `A swimmer who came second in the women's race in August – in FTC colours, according to the report.` },
          options: [
            { label: { hu: `Az FTC első női úszója`, en: `The FTC's first woman swimmer` } },
            { label: { hu: `A TTC úszója – sajtóhiba`, en: `A TTC swimmer – a misprint` }, ok: true },
            { label: { hu: `Bécsi vendégversenyző`, en: `A guest swimmer from Vienna` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Szeptember 3-án az MTK 9000 néző előtt 4:1-re (félidőben 2:1) győzött, Schlosser három gólt lőtt volt csapata ellen. A rejtélyes Köves többé nem játszott a hadibajnokságban. A megoldást „Az Újság” adta meg: a válogatott várható összeállításában Köves (FTC) szerepelt hátvédként, a többi lap viszont a valódi nevet írta, Payer Imréét, és a lap még azt is közölte, hogy Köves már huszadszor válogatott. A sajtó máskor is tréfát űzött: Tóth Potyából Toldi, Bezzegh Antalból Herczeg lett, a TTC-s Schmiederer Terust pedig az FTC-hez sorolták.`,
        en: `On 3 September MTK won 4–1 (2–1 at half-time) in front of 9,000, with Schlosser scoring three against his old club. The mysterious Köves never played in the war championship again. "Az Újság" supplied the answer: its expected national line-up had Köves (FTC) at full-back, while the other papers printed the real name, Imre Payer – and it even noted that this was Köves's twentieth cap. The press played other tricks too: Potya Tóth became Toldi, Antal Bezzegh became Herczeg, and Terus Schmiederer of TTC was listed as an FTC swimmer.`,
      },
      sources: [SH(36, '4 Sep 1916', 3), ARC(`Az Újság, Oct 1916, p. 21`, 'AzUjsag_1916_10', 21), ARC(`Pesti Hírlap, Aug 1916, p. 527`, 'PestiHirlap_1916_08', 527), NAPLO],
    },
    card: { hu: `Köves = Payer`, en: `Köves = Payer` },
  },

  // 6 ── Football in a prisoner-of-war camp
  {
    id: 'y1916-pataky', art: 'grund',
    clip: { src: 'photos/1916/pow-match.jpg', alt: { hu: `Újságkivágás: az osztrákok revánsmérkőzést kértek szeptember 28-án; a magyarok 5:1-re győztek, az első félidő egyetlen gólját Pataky rúgta`, en: `Newspaper cutting: the Austrians asked for a return match on 28 September; the Hungarians won 5–1, and Pataky scored the only goal of the first half` } },
    alt: { hu: `Rajz: hadifoglyok rögtönzött pályán, a háttérben barakkok`, en: `Drawing: prisoners of war on a makeshift pitch, with barracks behind` },
    date: { hu: `1916. szeptember 24–28.`, en: `24–28 September 1916` },
    title: { hu: `Futball a fogolytáborban`, en: `Football in a prison camp` },
    body: {
      hu: [`Pataky Mihály, az FTC népszerű középcsatára tavaly karácsonykor még szabadságon itthon játszott. Februárban jött a hír: hadifogságba esett. Novo-Nyikolajevszkben, a mai Novoszibirszkben raboskodik.`, `A magyar hadifogoly tisztek futballcsapatot verbuválnak, és kihívják osztrák társaikat. Hová állítod Patakyt?`],
      en: [`Mihály Pataky, the FTC's popular centre-forward, was still playing at home on leave last Christmas. In February news came that he had been taken prisoner. He is held in Novo-Nikolayevsk – today's Novosibirsk.`, `The Hungarian officers in the camp put together a football team and challenge their Austrian comrades. Where do you play Pataky?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Középcsatárnak, ahogy az Üllői úton`, en: `Centre-forward, just as at Üllői út` }, eff: { goodwill: 2 },
            reply: { hu: `Jó helyen van: a magyarok fölényesen győznek, a visszavágón Pataky gólt is lő.`, en: `The right place for him: the Hungarians win easily, and in the return match Pataky scores.` } },
          { label: { hu: `Kapuba – ott kevesebbet kell futni`, en: `In goal – less running there` }, eff: {},
            reply: { hu: `Kár lenne érte – Pataky helye a csatársorban van.`, en: `What a waste – Pataky belongs in the forward line.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `A magyar hadifogoly tisztek csapatot alakítottak, és kihívták osztrák társaikat. Az első mérkőzésen, szeptember 24-én 7:0-ra győztek. Az osztrákok visszavágót kértek, amelyet szeptember 28-án játszottak le: a magyarok ezúttal 5:1-re nyertek, az első félidő egyetlen gólját Pataky lőtte nagyszerű áttöréssel. A Napló megjegyzi, milyen messze raboskodott hazájától az FTC középcsatára. Közben itthon is gyászhírek jöttek: hősi halált halt Puskás Ferenc, akit dr. Borbás Gáspár utódjának szántak, valamint az alapító tag Winkler Nándor és a birkózó Pázmán Géza.`,
        en: `The Hungarian officers formed a team and challenged their Austrian fellow prisoners. In the first match, on 24 September, they won 7–0. The Austrians asked for a return match, played on 28 September: this time the Hungarians won 5–1, with Pataky scoring the only goal of the first half after a superb run. The Diary notes how far from home the FTC's centre-forward was held. Meanwhile sad news reached home too: Ferenc Puskás, seen as Dr Gáspár Borbás's successor, the founding member Nándor Winkler and the wrestler Géza Pázmán had been killed in action.`,
      },
      sources: [ARC(`Az Est, Jan 1917, p. 136`, 'AzEst_1917_01', 136), SH(44, '30 Oct 1916', 2), NAPLO],
    },
    card: { hu: `Gól Szibériában`, en: `A goal in Siberia` },
  },

  // 7 ── Slavia at Üllői út
  {
    id: 'y1916-slavia', art: 'firstmatch',
    clip: { src: 'photos/1916/slavia-report.jpg', alt: { hu: `Újságkivágás: „Slavia–FTC 1:1 (1:1). Üllői-út, 2500 néző” – a csehek durvasága, a kivédett FTC-tizenegyes, Prosek és Nemes gólja`, en: `Newspaper cutting: "Slavia v FTC 1–1 (1–1). Üllői út, 2,500 spectators" – the Czechs' rough play, the saved FTC penalty, goals by Prosek and Nemes` } },
    alt: { hu: `Rajz: őszi mérkőzés, a játékosok a bíró körül`, en: `Drawing: an autumn match, players gathered round the referee` },
    date: { hu: `1916. november 5., vasárnap`, en: `Sunday, 5 November 1916` },
    title: { hu: `Újra nemzetközi meccs`, en: `International football again` },
    body: {
      hu: [`Több mint egy év után újra nemzetközi mérkőzés az Üllői úton: a prágai Slavia érkezik, győzelmi reményekkel. Az FTC fiatal csapattal áll ki.`, `A hadibajnokságban hullámzó az ősz: az első győzelemre négy fordulót kellett várni, aztán jött egy sorozat. Te irányítod a zöld-fehér játékost!`],
      en: [`For the first time in over a year there is an international match at Üllői út: Slavia of Prague arrive, hoping to win. The FTC field a young team.`, `The autumn war championship has been up and down: the first win took four rounds, and then came a winning run. You control the green-and-white player!`],
    },
    play: { type: 'match', opp: `Slavia Praha`, short: `SLAV`, oppColor: '#b22234', oppSpeed: 1.7, dur: 45 },
    reveal: {
      text: {
        hu: `1:1 lett (félidőben is 1:1) 2500 néző előtt. A csehek nem játékukkal, sokkal inkább kíméletlen durvaságukkal és a bírói ítéletek elleni állandó tiltakozásukkal tűntek ki: amikor a bíró mindjárt az elején 11-est ítélt az FTC javára, le akartak vonulni. A büntetőt a Slavia kapusa kivédte, a vezető gólt Prosek szerezte, Nemes fejjel egyenlített. Az FTC vezetői gálánsan elfogadták az azonnali visszavágót, november 12-én Prágában. Az ősz végén I. Ferenc József halála miatt országos gyász volt, és mérkőzések maradtak el.`,
        en: `It finished 1–1 (1–1 at half-time too) in front of 2,500. The Czechs stood out not for their play but for their ruthless roughness and constant protests at the referee: when he gave the FTC a penalty right at the start, they wanted to walk off. Slavia's goalkeeper saved it; Prosek put the visitors ahead and Nemes headed the equaliser. The FTC's leaders graciously agreed to an immediate return match in Prague on 12 November. Late in the autumn, national mourning for the death of Franz Joseph I led to matches being called off.`,
      },
      sources: [ARC(`Pesti Napló, Nov 1916, p. 73`, 'PestiNaplo_1916_11', 73), ARC(`Budapesti Hírlap, Nov–Dec 1916, p. 189`, 'BudapestiHirlap_1916_11-12', 189), SH(48, '27 Nov 1916', 4), NAPLO],
    },
    card: { hu: `Döntetlen a Slaviával`, en: `A draw with Slavia` },
  },
];

ACTS.push({
  id: '1916', year: 1916, cover: 'derby', scenes: SCENES_1916,
  coverPhoto: { src: 'photos/1916/crosscountry-team.jpg',
    caption: { hu: `Az FTC győztes csapata – az 1916-os mezei hadibajnokságot egyéniben Grósz István, csapatban az FTC nyerte.`, en: `The FTC's winning team – the 1916 cross-country war championship was won individually by István Grósz and as a team by the FTC.` },
    alt: { hu: `Csoportkép: fehér trikós futók egy sorban egy deszkakerítés előtt, két szélen egy-egy öltönyös férfi`, en: `Group photo: runners in white vests in a row in front of a wooden fence, a man in a suit at each end` } },
  num: { hu: `XVIII. felvonás`, en: `Act XVIII` },
  title: { hu: `Schlosser nélkül`, en: `Without Schlosser` },
  blurb: { hu: `A Schlosser-ügy árnyékában: kivárás a zöld asztalnál, második hely a Hadi kupában, gyaloglók menetfelszerelésben – és egy futballmeccs Szibériában.`, en: `In the shadow of the Schlosser affair: waiting at the green table, second place in the War Cup, walkers in marching kit – and a football match in Siberia.` },
  start: { members: 200, funds: 80, goodwill: 25 },
  end: {
    title: { hu: `Összesítés – 1916`, en: `The year in review – 1916` },
    lead: { hu: `A Schlosser-ügy egész évben kísérte a klubot; a megfogyatkozott csapat a tavaszi Hadikupában második lett, ősszel a harmadik helyen telelt.`, en: `The Schlosser affair hung over the club all year; the depleted team finished second in the spring War Cup and spent the winter in third place.` },
    facts: {
      hu: [
        `A háború miatt 1916-ban sem volt befejezett bajnokság; a tavaszi, kieséses rendszerű Hadikupában az FTC a második helyen végzett.`,
        `Szövetségi díjat nem rendeztek, így a II. csapat csak a húsvéti Vaspajzs minitornán indult, ahol második lett.`,
        `Az atléták 51 első, 62 második és 45 harmadik helyet szereztek; felnőtt bajnok lett pályán Solymár Károly és Brausz Mihály, mezei futásban Grósz István és az FTC csapata, Némethy (Szigeti) Jenő pedig háromszoros ifjúsági bajnok.`,
        `A kerékpárosok 11 első, 4 második és 5 harmadik helyet értek el, köztük Pirity Jenő hadibajnoki ezüstérmét.`,
        `Az úszóélet gyakorlatilag megszűnt (2 első, 1 harmadik hely), a vízilabdázók egyetlen bemutató mérkőzést játszottak, fölényes győzelemmel.`,
      ],
      en: [
        `Because of the war no championship was completed in 1916 either; in the spring knockout War Cup the FTC finished second.`,
        `There was no Federation Prize, so the second team only entered the Easter Iron Shield mini-tournament, finishing second.`,
        `The athletes recorded 51 wins, 62 second places and 45 thirds; Károly Solymár and Mihály Brausz became senior track champions, István Grósz and the FTC team won the cross-country titles, and Jenő Némethy (Szigeti) won three youth titles.`,
        `The cyclists achieved 11 wins, 4 second places and 5 thirds, including Jenő Pirity's silver medal in the war championship.`,
        `Swimming had all but stopped (2 wins and a third place), and the water polo team played a single exhibition match, winning it comfortably.`,
      ],
    },
  },
});
})();
