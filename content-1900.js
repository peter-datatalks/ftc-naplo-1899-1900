// Napló 1900 – Act 2 content, based on "Új FTC Napló – Az 1900. év történései"
// (compiled by the Fradi Múzeum) and the sources it cites.
// Dialogue and choices are game fiction; reveals follow the diary.

const NAPLO1900 = { label: { hu: `Új FTC Napló – 1900 (Fradi Múzeum)`, en: `New FTC Diary – 1900 (Fradi Museum)` } };
const SRC2 = {
  haz163: { label: `Hazánk, Jan 1900, p. 163`, url: `https://adt.arcanum.com/hu/view/Hazank_1900_01/?pg=163&layout=s` },
  bh282: { label: `Budapesti Hírlap, Jan 1900, p. 282`, url: `https://adt.arcanum.com/hu/view/BudapestiHirlap_1900_01/?pg=282&layout=s` },
  ph436: { label: `Pesti Hírlap, Jan 1900, p. 436`, url: `https://adt.arcanum.com/hu/view/PestiHirlap_1900_01/?pg=436&layout=s` },
  bh473: { label: `Budapesti Hírlap, Jan 1900, p. 473`, url: `https://adt.arcanum.com/hu/view/BudapestiHirlap_1900_01/?pg=473&layout=s` },
  sv59: { label: `Sport-Világ, 1900, p. 59`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1900/?pg=59&layout=s` },
  mn486: { label: `Magyar Nemzet, Mar 1900, p. 486`, url: `https://adt.arcanum.com/hu/view/MagyarNemzetJokaiBeksicsUgron_1900_03/?pg=486&layout=s` },
  bh439: { label: `Budapesti Hírlap, Mar 1900, p. 439`, url: `https://adt.arcanum.com/hu/view/BudapestiHirlap_1900_03/?pg=439&layout=s` },
  sv93: { label: `Sport-Világ, 1900, p. 93`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1900/?pg=93&layout=s` },
  sv103: { label: `Sport-Világ, 1900, p. 103`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1900/?pg=103&layout=s` },
  ph186: { label: `Pesti Hírlap, Apr 1900, p. 186`, url: `https://adt.arcanum.com/hu/view/PestiHirlap_1900_04/?pg=186&layout=s` },
  ph268: { label: `Pesti Hírlap, Apr 1900, p. 268`, url: `https://adt.arcanum.com/hu/view/PestiHirlap_1900_04/?pg=268&layout=s` },
  mo220: { label: `Magyarország, Apr 1900, p. 220`, url: `https://adt.arcanum.com/hu/view/Magyarorszag_1900_04/?pg=220&layout=s` },
  mo222: { label: `Magyarország, Apr 1900, p. 222`, url: `https://adt.arcanum.com/hu/view/Magyarorszag_1900_04/?pg=222&layout=s` },
  invite: { label: { hu: `Meghívó, 1900. április 15. (Tempó Fradi)`, en: `Invitation, 15 April 1900 (Tempó Fradi)` }, url: `http://www.tempofradi.hu/wp-content/uploads/2008/12/5nafo-19000415.jpg` },
  mn268: { label: `Magyar Nemzet, Apr 1900, p. 268`, url: `https://adt.arcanum.com/hu/view/MagyarNemzetJokaiBeksicsUgron_1900_04/?pg=268&layout=s` },
  sv130: { label: `Sport-Világ, 1900, p. 130`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1900/?pg=130&layout=s` },
  bh138: { label: `Budapesti Hírlap, May 1900, p. 138`, url: `https://adt.arcanum.com/hu/view/BudapestiHirlap_1900_05/?pg=138&layout=s` },
  bh434: { label: `Budapesti Hírlap, May 1900, p. 434`, url: `https://adt.arcanum.com/hu/view/BudapestiHirlap_1900_05/?pg=434&layout=s` },
  bh530: { label: `Budapesti Hírlap, May 1900, p. 530`, url: `https://adt.arcanum.com/hu/view/BudapestiHirlap_1900_05/?pg=530&layout=s` },
  sv349: { label: `Sport-Világ, 1900, p. 349`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1900/?pg=349&layout=s` },
  sv357: { label: `Sport-Világ, 1900, p. 357`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1900/?pg=357&layout=s` },
  sv362: { label: `Sport-Világ, 1900, p. 362`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1900/?pg=362&layout=s` },
  sv385: { label: `Sport-Világ, 1900, p. 385`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1900/?pg=385&layout=s` },
  sv408: { label: `Sport-Világ, 1900, p. 408`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1900/?pg=408&layout=s` },
  sv409: { label: `Sport-Világ, 1900, p. 409`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1900/?pg=409&layout=s` },
  sv423: { label: `Sport-Világ, 1900, p. 423`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1900/?pg=423&layout=s` },
  sv424: { label: `Sport-Világ, 1900, p. 424`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1900/?pg=424&layout=s` },
  sv1901_6: { label: `Sport-Világ, 1901, p. 6`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1901/?pg=6&layout=s` },
  bh505: { label: `Budapesti Hírlap, Dec 1900, p. 505`, url: `https://adt.arcanum.com/hu/view/BudapestiHirlap_1900_12/?pg=505&layout=s` },
  sv1901_5: { label: `Sport-Világ, 1901, p. 5`, url: `https://adt.arcanum.com/hu/view/Sportvilag_1901/?pg=5&layout=s` },
};

const SCENES_1900 = [
  // 1 ── The first ball
  {
    id: 'ball',
    alt: { hu: `Rajz: táncoló párok egy csillárokkal díszített bálteremben, az asztalon táncrend`, en: `Drawing: couples dancing in a ballroom lit by chandeliers, with a dance card on the side` },
    date: { hu: `1900. január 27., szombat`, en: `Saturday, 27 January 1900` },
    title: { hu: `Az első FTC-bál`, en: `The first FTC ball` },
    body: {
      hu: [`A klub első táncmulatságára készül. Nem titkolják: a bál pénzgyűjtésről is szól, hiszen a pálya és a csapat sokba kerül.`, `Két döntés vár rád.`],
      en: [`The club is preparing its first dance. Nobody hides the fact that it's also a fundraiser – the ground and the team cost money.`, `Two decisions to make.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Hogyan népszerűsíted a bált?`, en: `How do you promote the ball?` },
          options: [
            { label: { hu: `Hirdetéssorozat a napilapokban`, en: `A series of adverts in the daily papers` }, eff: { funds: 30, goodwill: 2 },
              reply: { hu: `Hétről hétre megjelenik a hirdetés – a fél város tud a bálról.`, en: `Week after week the advert runs – half the city knows about the ball.` } },
            { label: { hu: `Falragaszok a kerületben`, en: `Posters around the district` }, eff: { funds: 20, goodwill: 1 },
              reply: { hu: `A ferencvárosiak eljönnek, de a város többi része alig hall róla.`, en: `The locals come, but the rest of the city barely hears about it.` } },
            { label: { hu: `Szájhagyomány – úgyis mindenki ismer mindenkit`, en: `Word of mouth – everyone knows everyone anyway` }, eff: { funds: 10 },
              reply: { hu: `Kellemes este lesz, de a terem félig üres.`, en: `A pleasant evening, but the hall is half empty.` } },
          ],
        },
        {
          prompt: { hu: `Mi legyen a táncrenddel?`, en: `What about the dance card?` },
          options: [
            { label: { hu: `Szép, egyedi táncrendet terveztetünk`, en: `Commission a handsome, one-off dance card` }, eff: { goodwill: 2, funds: -5 },
              reply: { hu: `A vendégek eltéve hazaviszik – talán még évtizedek múlva is megvan valahol.`, en: `The guests take it home as a keepsake – it might survive for decades somewhere.` } },
            { label: { hu: `Egyszerű nyomtatott lap is megteszi`, en: `A simple printed sheet will do` }, eff: { funds: 5 },
              reply: { hu: `Megspóroltatok néhány koronát.`, en: `You saved a few korona.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `A klub újsághirdetések sorozatával népszerűsítette első táncmulatságát; a lapok a belépőjegy árát és azt is közölték, ki tervezte a táncrendet. A január 27-i bálról másnap az újság beszámolt: kik jelentek meg, ki muzsikált, hányan táncoltak, kik voltak a védnöknők. A táncrendet Gabrovitz Kornél családja megőrizte és átadta az FTC-nek. A bál jól debütált: 1901-ben már bekerült a farsangi naptárba.`,
        en: `The club promoted its first dance with a series of newspaper adverts; the papers even printed the ticket price and who designed the dance card. The day after the ball on 27 January the paper reported who attended, who played the music, how many danced and who the patronesses were. Kornél Gabrovitz's family kept the dance card and later gave it to the FTC. The ball was a success: by 1901 it had a place in the carnival-season calendar.`,
      },
      sources: [SRC2.haz163, SRC2.bh282, SRC2.ph436, SRC2.bh473],
    },
    card: { hu: `Az első bál`, en: `The first ball` },
  },

  // 2 ── First match
  {
    id: 'firstmatch',
    alt: { hu: `Rajz: fehér-zöld mezes játékosok rúgják a labdát egy kerítéssel övezett pályán, a nézők kalapban`, en: `Drawing: players in white-green shirts kicking a ball on a fenced pitch, spectators in hats` },
    date: { hu: `1900. március 25., vasárnap`, en: `Sunday, 25 March 1900` },
    title: { hu: `Az első mérkőzés`, en: `The first match` },
    body: {
      hu: [`Március 21-én megjelenik az első hivatalos hír: az FTC futballcsapata vasárnap játssza első mérkőzését. Az ellenfél az Óbudai TE.`, `Te irányítod a fehér-zöld játékost: rúgj gólt a jobb oldali kapuba, és vigyázz, mert az ellenfél is támad!`],
      en: [`On 21 March the first official news appears: the FTC football team will play its first match on Sunday. The opponents: Óbudai TE.`, `You control the white-green player: score in the goal on the right – and watch out, the opponents attack too!`],
    },
    play: { type: 'match', opp: `Óbudai TE`, short: `ÓTE`, oppColor: '#3b3f5c', oppSpeed: 2.0, dur: 45 },
    reveal: {
      text: {
        hu: `Az első mérkőzésről mindössze 9 soros tudósítás jelent meg, összeállítás nélkül. Az FTC elvesztette története első mérkőzését – de egy hétnek sem kellett eltelnie a második mérkőzésig, amely egyben az első győzelmet hozta (március 31.). A harmadik mérkőzés után már teljes volt az „eredménypaletta”: vereség, győzelem és az első döntetlen is megszületett.`,
        en: `The report on the first match was just nine lines long, with no line-up. The FTC lost the first match in its history – but less than a week later came the second match, and with it the first win (31 March). After the third match the set was complete: a defeat, a win and a first draw.`,
      },
      sources: [SRC2.mn486, SRC2.bh439, SRC2.sv93, SRC2.sv103],
    },
    card: { hu: `Az első meccs`, en: `The first match` },
  },

  // 3 ── The first XI (newspaper detective)
  {
    id: 'firstxi',
    alt: { hu: `Rajz: régi újságkivágások egy íróasztalon, nagyítóval`, en: `Drawing: old newspaper cuttings on a desk, with a magnifying glass` },
    date: { hu: `Visszatekintés: 1913. május 19.`, en: `Looking back: 19 May 1913` },
    title: { hu: `Ki játszott az első csapatban?`, en: `Who played in the first team?` },
    body: {
      hu: [`A 9 soros tudósítás nem közölte az összeállítást. Nagy Béla mégis leírta az örökké nevezetes tizenegyet – onnan, hogy a névsor jóval később, 1913. május 19-én megjelent egy újságban szerkesztői üzenetként.`, `A korabeli lapok olvasása olyan, akár a rejtvényfejtés: a névsorban négy bejegyzés gyanús. Derítsd ki, kiket takarnak!`],
      en: [`The nine-line report gave no line-up. Béla Nagy nevertheless recorded the famous first eleven – because the list was printed much later, on 19 May 1913, as an editor's note in a newspaper.`, `Reading old papers is like solving puzzles: four entries in the list look suspicious. Work out who they really are!`],
    },
    play: {
      type: 'detective',
      items: [
        {
          printed: `Pápay`, fixed: `Pápay (Procskó) Mihály`,
          clue: { hu: `Csak vezetéknév. A csatársor jobb szélén játszott – de kapusként is számíthattak rá.`, en: `Surname only. He played on the right wing – but could also be used in goal.` },
          options: [
            { label: { hu: `Pápay Mihály – akit Procskó Mihályként is ismerünk`, en: `Mihály Pápay – also known as Mihály Procskó` }, ok: true },
            { label: { hu: `Egy ismeretlen vendégjátékos`, en: `An unknown guest player` } },
            { label: { hu: `Gabrovitz Kornél elírt neve`, en: `A misprint of Kornél Gabrovitz` } },
          ],
        },
        {
          printed: `Maros`, fixed: `Maros (Mertl) Ferenc`,
          clue: { hu: `Szintén csak vezetéknév. Csatár volt, de kapusként és hátvédként is szerepelt.`, en: `Also just a surname. A forward who also played in goal and in defence.` },
          options: [
            { label: { hu: `Malaky Mihály elírt neve`, en: `A misprint of Mihály Malaky` } },
            { label: { hu: `Maros Ferenc – magyarosítás előtt Mertl Ferenc`, en: `Ferenc Maros – Ferenc Mertl before he Magyarised his name` }, ok: true },
            { label: { hu: `Egy Marosvásárhelyről érkezett diák`, en: `A student from Marosvásárhely` } },
          ],
        },
        {
          printed: `Gabrovitz Elek`, fixed: `Gabrovitz Emil`,
          clue: { hu: `A vezetéknév ismerős – az alapítás óta. A keresztnév viszont gyanús.`, en: `The surname is familiar – it's been around since the founding. The first name looks wrong.` },
          options: [
            { label: { hu: `Gabrovitz Kornél, az alapító`, en: `Kornél Gabrovitz, the founder` } },
            { label: { hu: `Gabrovitz Emil – az „Elek” elírás`, en: `Emil Gabrovitz – "Elek" is a misprint` }, ok: true },
            { label: { hu: `Valóban Gabrovitz Elek, egy harmadik fivér`, en: `Really Elek Gabrovitz, a third brother` } },
          ],
        },
        {
          printed: `Taffe Károly`, fixed: `Tafel József (?)`,
          clue: { hu: `Ez a név később sehol sem bukkan fel. Egy hasonló név viszont gyakran szerepel az FTC körüli hírekben.`, en: `This name never appears again. A similar name, however, often turns up in news about the FTC.` },
          options: [
            { label: { hu: `James Walker Thompson elírt neve`, en: `A misprint of James Walker Thompson` } },
            { label: { hu: `Egy angol vendégjátékos`, en: `An English guest player` } },
            { label: { hu: `Valószínűleg Tafel József`, en: `Probably József Tafel` }, ok: true },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `Nagy Béla az első összeállítást egy 1913. május 19-én megjelent szerkesztői üzenetből ismerte meg – az utókor hálás lehet Weisz Andornak, hogy a névsort nem hagyta feledésbe merülni. A Fradi Múzeum a nyomdahibákat is kijavította: Pápay = Pápay Mihály, akit Procskó Mihályként is ismerünk (csatár és kapus is volt); Maros = Maros Ferenc, eredetileg Mertl Ferenc (csatár, kapus és hátvéd); az „Elek” valójában Gabrovitz Emil; „Taffe Károly” pedig vélhetően Tafel József, akinek neve később is felbukkan az FTC körüli hírekben.`,
        en: `Béla Nagy learned the first line-up from an editor's note published on 19 May 1913 – posterity can thank Andor Weisz for not letting the list be forgotten. The Fradi Museum also corrected the misprints: Pápay = Mihály Pápay, also known as Mihály Procskó (forward and goalkeeper); Maros = Ferenc Maros, originally Ferenc Mertl (forward, goalkeeper and defender); "Elek" was really Emil Gabrovitz; and "Károly Taffe" was probably József Tafel, whose name turns up again later in news about the FTC.`,
      },
      sources: [NAPLO1900],
    },
    card: { hu: `Az első tizenegy`, en: `The first eleven` },
  },

  // 4 ── Two papers, two truths
  {
    id: 'rough',
    alt: { hu: `Rajz: két újság egymás mellett, ellentétes főcímekkel`, en: `Drawing: two newspapers side by side with opposite headlines` },
    date: { hu: `1900. április`, en: `April 1900` },
    title: { hu: `Két újság, két igazság`, en: `Two papers, two truths` },
    body: {
      hu: [`Tavasszal sűrűn követik egymást a mérkőzések, és egyre-másra születnek az „elsők”: az első döntetlen (1:1 a MUE II. ellen), sőt az első félbeszakadt mérkőzés is.`, `Az egyik lap azt sugallja, hogy a ferencvárosiak szándékosan durván játszanak, és a labdarúgástól óvja az ifjúságot. Egy másik tudósításból a sorozatos sérülések ki sem derülnek. Hogyan reagálsz?`],
      en: [`In spring the matches come thick and fast, and so do the "firsts": the first draw (1–1 against MUE II), and even the first abandoned match.`, `One paper suggests the Ferencváros players are deliberately rough, and warns young people off football altogether. Another report doesn't even mention the string of injuries. How do you respond?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `A pályán bizonyítunk: sportszerű, de kemény játék.`, en: `We'll prove it on the pitch: hard but fair.` }, eff: { goodwill: 3 },
            reply: { hu: `A következő meccseken a tudósítók is látják: ez a csapat játszani akar.`, en: `In the next matches the reporters see it too: this team wants to play football.` } },
          { label: { hu: `Helyreigazítást küldünk a szerkesztőségnek.`, en: `We send the editors a correction.` }, eff: { goodwill: 1 },
            reply: { hu: `A levél megjelenik – egy apró hasábban, a hirdetések között.`, en: `The letter is printed – in a tiny column among the adverts.` } },
          { label: { hu: `Csak a nekünk tetsző lapot olvassuk.`, en: `We'll only read the paper we like.` }, eff: { goodwill: -1 },
            reply: { hu: `Kényelmes – de így sosem tudjátok meg, mit gondol rólatok a város.`, en: `Comfortable – but you'll never know what the city thinks of you.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `A sajtó és a sportsajtó már akkor is sokszínű volt. Az egyik tudósítás azt sugallta, hogy a ferencvárosiak szándékosan durván játszottak, és volt, aki ezzel óvta a labdarúgástól az ifjúságot; egy másik tudósításból viszont a sorozatos sérülések ki sem derültek. Aki csak egy helyről tájékozódott, nem biztos, hogy mindig a valós történéseket olvashatta.`,
        en: `The press, sports press included, was already diverse back then. One report suggested the Ferencváros players had been deliberately rough, and someone used it to warn young people off football; yet another report didn't even reveal the string of injuries. Anyone who read just one paper couldn't always be sure what had really happened.`,
      },
      sources: [SRC2.ph186, SRC2.ph268, SRC2.mo220, SRC2.mo222],
    },
    card: { hu: `Két igazság`, en: `Two truths` },
  },

  // 5 ── Thompson
  {
    id: 'thompson',
    alt: { hu: `Rajz: egy fehér-zöld mezes játékos kezet fog egy keménykalapos úrral a pálya szélén, mellettük meghívó`, en: `Drawing: a player in white-green shakes hands with a man in a bowler hat by the pitch, next to an invitation card` },
    date: { hu: `1900. április 15., húsvétvasárnap`, en: `Easter Sunday, 15 April 1900` },
    title: { hu: `Angol a csapatban`, en: `An Englishman in the team` },
    body: {
      hu: [`A tagok díszes meghívót kapnak a mérkőzésre – a nyomdában még úgy hitték, az MFC első csapata lesz az ellenfél. Közben kiderül: az MFC első csapata húsvétvasárnap Bécsben játszik, ezért a második csapatával áll ki.`, `A csapatban egy új arc: James Walker Thompson, Pesten élő angol nyelvtanár, aki márciusban kilépett a BTC-ből. Mit mondasz neki?`],
      en: [`Members receive an ornate invitation to the match – when it went to the printer, everyone expected MFC's first team. Then it turns out MFC's first team is playing in Vienna on Easter Sunday, so they send their second team.`, `There's a new face in the team: James Walker Thompson, an English teacher living in Pest, who left BTC in March. What do you say to him?`],
    },
    play: {
      type: 'steps',
      steps: [{
        head: {
          name: `James Walker Thompson`,
          role: { hu: `magánhivatalnok, angol nyelvtanár`, en: `clerk and English teacher` },
          desc: { hu: `1898-ban még a BTC színeiben futballozott és atletizált. Ha teheti, sportol.`, en: `In 1898 he played football and competed in athletics for BTC. He plays sport whenever he can.` },
          portrait: { hat: 'bowler', mustache: true, coat: '#3b3f5c', tie: '#9b2b22', hair: '#8a5a32' },
        },
        options: [
          { label: { hu: `„Welcome to Ferencváros! Játsszon nálunk!”`, en: `"Welcome to Ferencváros! Come and play for us!"` }, eff: { goodwill: 2, members: 1 },
            reply: { hu: `Thompson elmosolyodik: „With pleasure.” Az év végéig több mérkőzésen is pályára lép.`, en: `Thompson smiles: "With pleasure." He plays in several matches before the year is out.` } },
          { label: { hu: `„Csak ha a szünetben angolul is tanít minket.”`, en: `"Only if you teach us English at half-time."` }, eff: { goodwill: 1, members: 1 },
            reply: { hu: `Nevetés az öltözőben. Thompson beáll, és a „goal” szót mindenki megtanulja.`, en: `Laughter in the changing room. Thompson joins, and everyone learns the word "goal".` } },
          { label: { hu: `„Nem maradna inkább a BTC-ben?”`, en: `"Wouldn't you rather stay at BTC?"` }, eff: {},
            reply: { hu: `Thompson megvonja a vállát – ő már döntött: az FTC-ben akar játszani.`, en: `Thompson shrugs – he has already decided: he wants to play for the FTC.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `Az április 15-i mérkőzésről a szokottnál részletesebb tudósítás jelent meg, így a góllövőket is ismerjük. Már ekkor játszott „idegenlégiós” a csapatban: James Walker Thompson Pesten élő magánhivatalnok, angol nyelvtanár, aki 1898-ban a BTC színeiben futballozott és atletizált. 1900 márciusában kilépett a BTC-ből, áprilistól az év végéig pedig több mérkőzésen is az FTC-ben szerepelt.`,
        en: `The report on the 15 April match was more detailed than usual, so we know who scored. There was already a "foreign legionnaire" in the team: James Walker Thompson, a clerk and English teacher living in Pest, who had played football and athletics for BTC in 1898. He left BTC in March 1900 and played in several FTC matches from April to the end of the year.`,
      },
      sources: [SRC2.invite, SRC2.mn268, SRC2.sv130],
    },
    card: { hu: `Az első idegenlégiós`, en: `The first foreign player` },
  },

  // 6 ── Piarist boys
  {
    id: 'piarist',
    alt: { hu: `Rajz: diákcsapatok játszanak egy pályán, a szélén játékvezető sípszóval, két úr jegyzetel`, en: `Drawing: school teams playing on a pitch, a referee with a whistle and two men taking notes at the side` },
    date: { hu: `1900. május 22. és 27.`, en: `22 and 27 May 1900` },
    title: { hu: `Tehetségek a Soroksári úton`, en: `Talent on Soroksári út` },
    body: {
      hu: [`Hogyan toborozzon új játékosokat egy klub? Például úgy, hogy megnézi a labdarúgást kedvelő ifjak mérkőzéseit. Az FTC „kiadja” a pályáját egy iskolai mérkőzésre: a Piarista Football Csapat játszik a Soroksári úton.`, `Honnan figyeled a fiúkat?`],
      en: [`How does a club find new players? One way is to watch young people's football matches. The FTC "lends" its ground for a school match: the Piarist Football Team plays on Soroksári út.`, `Where do you watch the boys from?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Én vezetem a mérkőzést – közelebbről nem is láthatnám őket.`, en: `I'll referee the match – I couldn't get a closer look.` }, eff: { goodwill: 2, members: 3 },
            reply: { hu: `Sípszó, futás, jegyzetek a zsebben: három név különösen megmarad.`, en: `Whistle, running, notes in your pocket: three names stick in particular.` } },
          { label: { hu: `A pálya széléről jegyzetelek.`, en: `I'll take notes from the touchline.` }, eff: { goodwill: 1, members: 2 },
            reply: { hu: `Néhány név felkerül a listára – a vasárnapi visszavágón újra megnézed őket.`, en: `A few names go on the list – you'll watch them again in Sunday's return match.` } },
          { label: { hu: `Diákok – ráér velük foglalkozni.`, en: `They're just schoolboys – they can wait.` }, eff: {},
            reply: { hu: `Mások azért odafigyelnek helyetted.`, en: `Others keep an eye on them for you anyway.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `A Piarista Football Csapat összeállításában ott volt Borbás I., azaz Borbás Gáspár, Oláh Aladár és Soóky János – nem sokkal később mindhárman az FTC-ben rúgták a labdát. A versenybírónak nevezett játékvezető „Gabrovics” volt: alighanem az egyik FTC-ben játszó Gabrovitz fivér, csak a nyomdahiba változtatta cs-re a neve végét. Május 27-én a piaristák újra fölényesen győztek a Soroksári úton, így a legtehetségesebbeket újra megnézhették.`,
        en: `The Piarist Football Team's line-up included Borbás I – Gáspár Borbás – Aladár Oláh and János Soóky; soon afterwards all three were playing for the FTC. The referee, listed as "Gabrovics", was probably one of the Gabrovitz brothers who played for the FTC – a misprint changed the end of his name. On 27 May the Piarists won convincingly again on Soroksári út, so the most talented could be watched a second time.`,
      },
      sources: [SRC2.bh138, SRC2.bh434, SRC2.bh530],
    },
    card: { hu: `A piarista fiúk`, en: `The Piarist boys` },
  },

  // 7 ── Abandoned in Óbuda
  {
    id: 'obuda',
    alt: { hu: `Rajz: sáros pálya, a játékvezető feltartott karokkal, vitatkozó játékosok, a táblán 2 : 1`, en: `Drawing: a muddy pitch, the referee with arms raised, players arguing, a board showing 2 : 1` },
    date: { hu: `1900. szeptember 30., vasárnap`, en: `Sunday, 30 September 1900` },
    title: { hu: `Botrány Óbudán`, en: `Scandal in Óbuda` },
    body: {
      hu: [`Különleges nap: először játszanak olyan ellenféllel, akivel már volt mérkőzésük, és először mozdulnak ki a Soroksári úti otthonukból. Az ellenfél az Óbudai TE – amely ellen a csapat története első mérkőzését vívta.`, `Nagy az érdeklődés, ám a mérkőzés botrányba fullad, és az ellenfél 2:1-es vezetésénél félbeszakad. Mi legyen a klub válasza?`],
      en: [`A special day: for the first time they face an opponent they've played before, and for the first time they leave their home on Soroksári út. The opponents are Óbudai TE – the team they played in the club's very first match.`, `Interest is huge, but the match descends into scandal and is abandoned with the hosts leading 2–1. How should the club respond?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Tanulunk belőle: a fegyelem az első.`, en: `We learn from it: discipline comes first.` }, eff: { goodwill: 3 },
            reply: { hu: `A következő héten otthon nyugodt, magabiztos játék jön.`, en: `The following week brings a calm, confident performance at home.` } },
          { label: { hu: `Hivatalos óvást nyújtunk be.`, en: `We lodge an official protest.` }, eff: { goodwill: 1 },
            reply: { hu: `A papírmunka hosszú – a pályán gyorsabban lehet bizonyítani.`, en: `The paperwork drags on – it's quicker to prove yourselves on the pitch.` } },
          { label: { hu: `Soha többé Óbudára!`, en: `Never again in Óbuda!` }, eff: { goodwill: -1 },
            reply: { hu: `Dühös fogadalom – de a futballvilág kicsi, úgyis találkoztok még.`, en: `An angry vow – but the football world is small, you'll meet again.` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `Nagy érdeklődés előzte meg a találkozót, amely botrányos véget ért: az ellenfél 2:1-es vezetésénél félbeszakadt. Hogy miért, arról a Sport-Világ részletes tudósítást közölt. Ősi idők, ősi pályák: a kezdet futballistáinak nagyon sok külső körülménnyel kellett megbirkózniuk.`,
        en: `There was great interest before the match, which ended in scandal: it was abandoned with the opponents leading 2–1. Sport-Világ published a detailed report on why. Early days, early pitches: the first footballers had to cope with a great many outside circumstances.`,
      },
      sources: [SRC2.sv349, SRC2.sv357],
    },
    card: { hu: `Óbudai botrány`, en: `Scandal in Óbuda` },
  },

  // 8 ── Charity tournament, green-white
  {
    id: 'tournament',
    alt: { hu: `Rajz: kispályás torna sokféle zászlóval, a pálya szélén lovas mentőkocsi`, en: `Drawing: a small-sided tournament with many flags, a horse-drawn ambulance at the side` },
    date: { hu: `1900. október 14., vasárnap`, en: `Sunday, 14 October 1900` },
    title: { hu: `Kispályás torna a mentők javára`, en: `A tournament for the ambulance society` },
    body: {
      hu: [`A Sport-Világ nemes kezdeményezése: kispályás labdarúgó-torna a Budapesti Mentő-Egyesület javára, tíz csapattal – köztük az FTC-vel. Az újság a résztvevők színeit is felsorolja.`],
      en: [`A fine initiative by Sport-Világ: a small-sided football tournament for the benefit of the Budapest Ambulance Society, with ten teams – the FTC among them. The paper lists every team's colours.`],
    },
    play: {
      type: 'steps',
      steps: [
        {
          prompt: { hu: `Hogyan szerepelnek az FTC színei az újságban?`, en: `How does the paper describe the FTC's colours?` },
          options: [
            { label: { hu: `fehér–zöld`, en: `white–green` }, swatch: ['#f7f3ea', '#1d6b3c'], retry: true, eff: {},
              reply: { hu: `Az alapításkor még így volt – de nézd meg újra a lapot!`, en: `That's how it was at the founding – but look at the paper again!` } },
            { label: { hu: `zöld–fehér`, en: `green–white` }, swatch: ['#1d6b3c', '#f7f3ea'], eff: { goodwill: 2 },
              reply: { hu: `Zöld-fehér! A fehér-zöldből másfél év alatt zöld-fehér lett.`, en: `Green-white! In eighteen months white-green has become green-white.` } },
            { label: { hu: `piros–fehér`, en: `red–white` }, swatch: ['#b3261e', '#f7f3ea'], retry: true, eff: {},
              reply: { hu: `Az a BTC színe!`, en: `Those are BTC's colours!` } },
          ],
        },
        {
          prompt: { hu: `Az ellenfél a bécsi Vienna CFC. Milyen taktikával játszotok?`, en: `The opponents are Vienna CFC. What are your tactics?` },
          options: [
            { label: { hu: `Bátran támadunk!`, en: `Attack boldly!` }, eff: { goodwill: 1 },
              reply: { hu: `Szép támadások – de a bécsiek erősebbek. Kikaptok, de a végén így is dobogóra álltok.`, en: `Some fine attacks – but the Viennese are stronger. You lose, yet still make the podium in the end.` } },
            { label: { hu: `Zárt védekezés, gyors ellentámadások.`, en: `Tight defence, quick counters.` }, eff: { goodwill: 1 },
              reply: { hu: `Sokáig tartjátok magatokat, de a bécsiek áttörnek. A végén így is dobogóra álltok.`, en: `You hold out for a long time, but the Viennese break through. You still make the podium in the end.` } },
          ],
        },
      ],
    },
    reveal: {
      text: {
        hu: `A Sport-Világ jótékonysági tornáján tíz csapat vett részt. Az FTC nevének említésekor a színeket már zöld-fehérnek adták meg: az alapításkor a nemzeti színekből választott fehér-zöldből 1900 őszére zöld-fehér lett. Ez volt a klub első nemzetközi megmérettetése: a későbbi tornagyőztes Vienna CFC ellen kikapott, de így is az előkelő 3. helyen végzett.`,
        en: `Ten teams took part in Sport-Világ's charity tournament. When the FTC was listed, its colours were given as green-white: the white-green chosen from the national colours at the founding had become green-white by the autumn of 1900. It was the club's first international competition: the FTC lost to Vienna CFC, the eventual winners, but still finished a creditable third.`,
      },
      sources: [SRC2.sv362, SRC2.sv385],
    },
    card: { hu: `Zöld-fehér`, en: `Green-white` },
  },

  // 9 ── Football section and federation
  {
    id: 'federation',
    alt: { hu: `Rajz: téli este, urak egy asztal körül iratokkal és egy futball-labdával`, en: `Drawing: a winter evening, men around a table with papers and a football` },
    date: { hu: `1900. december 3–29.`, en: `3–29 December 1900` },
    title: { hu: `Futball osztály és szövetség`, en: `A football section and a federation` },
    body: {
      hu: [`December 2-án az FTC a kor legjobb magyar csapatával, a BTC-vel mérkőzik. Az eredmény nem hízelgő (1:9), de a játékban pozitívumokat is lehet találni. Másnap, december 3-án az FTC hivatalosan is megalakítja „football osztályát”.`, `Az új futball osztály első ülésén nagy kérdés kerül az asztalra. Mit javasolsz?`],
      en: [`On 2 December the FTC plays BTC, the best Hungarian team of the time. The result isn't flattering (1–9), but there are positives in the performance. The next day, 3 December, the FTC officially founds its "football section".`, `At the new section's first meeting a big question comes up. What do you propose?`],
    },
    play: {
      type: 'steps',
      steps: [{
        options: [
          { label: { hu: `Alakítsunk önálló labdarúgó szövetséget, amely kiírja a magyar bajnokságot!`, en: `Let's found an independent football federation to run a Hungarian championship!` }, eff: { goodwill: 4 },
            reply: { hu: `Csend, aztán egyetértő morajlás. A levelek még aznap este elmennek a többi egyesületnek.`, en: `Silence, then a murmur of agreement. Letters go out to the other clubs that same evening.` } },
          { label: { hu: `Játsszunk minél több barátságos mérkőzést.`, en: `Let's play as many friendlies as we can.` }, eff: { goodwill: 1 },
            reply: { hu: `Jó ötlet – de valaki megjegyzi: bajnokság nélkül minden meccs csak barátságos marad.`, en: `A fine idea – but someone points out that without a championship every match stays a friendly.` } },
          { label: { hu: `Előbb verjük meg a BTC-t, aztán beszéljünk szövetségről.`, en: `Beat BTC first, then talk about a federation.` }, eff: {},
            reply: { hu: `Az 1:9 után ez még várhat egy darabig…`, en: `After a 1–9, that may take a while…` } },
        ],
      }],
    },
    reveal: {
      text: {
        hu: `Az új futball osztály nem sokat tétlenkedett: a december 11-i kezdeményezésében azt javasolta, hogy alakítsanak labdarúgó szövetséget, amely kiírhatja a magyar bajnokságot. Úttörő lépés volt ez, amelyet addig csak az újságok vizionáltak. A kezdeményezés nyitott fülekre talált: december 22-én összeült a szövetség megalakulását elősegítő bizottság, 29-én folytatták az egyeztetéseket. 1901 januárjában már kitűzték az MLSZ alakuló közgyűlésének időpontját; az alapszabály-tervezetet az FTC első kapitánya, Horváth Ferenc állította össze.`,
        en: `The new football section wasted no time: its initiative of 11 December proposed founding a football federation that could run a Hungarian championship. It was a pioneering step that until then only the newspapers had imagined. Other clubs welcomed it: on 22 December a committee met to prepare the federation, and talks continued on the 29th. By January 1901 the date of the Hungarian Football Federation's founding meeting had been set; its draft statutes were written by the FTC's first captain, Ferenc Horváth.`,
      },
      sources: [SRC2.sv408, SRC2.sv409, SRC2.sv423, SRC2.sv424, SRC2.sv1901_6, { label: { hu: `Új FTC Napló – 1901 (Fradi Múzeum)`, en: `New FTC Diary – 1901 (Fradi Museum)` } }],
    },
    card: { hu: `Úttörő javaslat`, en: `A pioneering proposal` },
  },

  // 10 ── The first derby
  {
    id: 'derby',
    alt: { hu: `Rajz: téli mérkőzés hóesésben, zsúfolt kerítés mögött nézők, a táblán 2 : 1`, en: `Drawing: a winter match in falling snow, crowds behind the fence, a board showing 2 : 1` },
    date: { hu: `1900. december 23., vasárnap`, en: `Sunday, 23 December 1900` },
    title: { hu: `Az első derbi`, en: `The first derby` },
    body: {
      hu: [`Az esztendő utolsó futballmérkőzése. Senki sem gondolja, hogy ez a párosítás egyszer a magyar labdarúgás legnagyobb szenvedélyeket hordozó mérkőzése lesz.`, `Az ellenfél: az Ujpesti Football Club. Hajrá!`],
      en: [`The last football match of the year. Nobody imagines that this fixture will one day become the most passionate match in Hungarian football.`, `The opponents: Ujpesti Football Club. Come on!`],
    },
    play: { type: 'match', opp: `Ujpesti FC`, short: `UFC`, oppColor: '#8a8f96', oppSpeed: 2.25, dur: 45, snow: true },
    reveal: {
      text: {
        hu: `FTC – Ujpesti FC 2:1. Ez a mérkőzés volt a mai derbik történetében az első: az Ujpesti Football Club bő két hónappal később egyesült az Ujpesti Torna Egylettel – mondhatni beolvadt abba, hiszen felvette a nevét.`,
        en: `FTC – Ujpesti FC 2–1. This was the first match in the history of today's derby: a little over two months later Ujpesti Football Club merged with Ujpesti Torna Egylet – you could say it was absorbed, since it took the latter's name.`,
      },
      sources: [SRC2.bh505, SRC2.sv1901_5],
    },
    card: { hu: `Az első derbi`, en: `The first derby` },
  },
];

// ── Acts ──
const ACTS = [
  {
    id: '1899', year: 1899, cover: 'cover1899', scenes: SCENES,
    num: { hu: `I. felvonás`, en: `Act I` },
    title: { hu: `Az alapítók`, en: `The Founders` },
    blurb: { hu: `Rongylabdától a megalakulásig és az első pályáig.`, en: `From a rag ball to the founding and the first ground.` },
    end: {
      title: { hu: `Összesítés – 1899`, en: `The year in review – 1899` },
      lead: { hu: `Az 1899-es év sporteseményeket még nem, annál több szervező- és építőmunkát hozott: egyre több tagot és az első pályát, ahol megkezdődhettek a rendszeres edzések.`, en: `1899 brought no sporting results yet, but plenty of organising and building: more and more members, and a first ground where regular training could begin.` },
      next: { hu: `Tovább: II. felvonás – 1900 →`, en: `On to Act II – 1900 →` },
    },
  },
  {
    id: '1900', year: 1900, cover: 'cover1900', scenes: SCENES_1900,
    num: { hu: `II. felvonás`, en: `Act II` },
    title: { hu: `Az első szezon`, en: `The First Season` },
    blurb: { hu: `Bál, az első mérkőzés, zöld-fehér színek – és az első derbi.`, en: `A ball, the first match, green-white colours – and the first derby.` },
    start: { members: 129, funds: 40, goodwill: 15 },
    end: {
      title: { hu: `Összesítés – 1900`, en: `The year in review – 1900` },
      lead: { hu: `Az első szezon: az FTC labdarúgói pályára léptek, a klub megalakította futball osztályát, és kezdeményezte a magyar bajnokságot.`, en: `The first season: the FTC's footballers took the field, the club founded its football section, and it set the Hungarian championship in motion.` },
      facts: {
        hu: [
          `Az I. csapat 13-szor lépett pályára: 6 győzelem, 1 döntetlen, 4 vereség és 2 félbeszakadt mérkőzés, 27:25-ös gólarány.`,
          `A II. csapat 5 mérkőzésén 2 győzelem, 2 döntetlen és 1 vereség (22:6), a III. csapat egyszer játszott, és 1:0-ra nyert.`,
          `Atlétikában Heimbach Kálmán érte el a legjobb eredményt 200 m-es síkfutásban; kerékpárban a labdarúgó Braun József nyerte a 10 km-es országúti versenyt.`,
          `A klub belépett a Kerékpáros Szövetségbe (10 taggal) és az Országos Tornaszövetségbe.`,
        ],
        en: [
          `The first team played 13 times: 6 wins, 1 draw, 4 defeats and 2 abandoned matches, with a goal difference of 27–25.`,
          `The second team played 5 matches: 2 wins, 2 draws, 1 defeat (22–6); the third team played once and won 1–0.`,
          `In athletics Kálmán Heimbach achieved the best result, in the 200 m sprint; in cycling the footballer József Braun won the 10 km road race.`,
          `The club joined the Cycling Federation (with 10 members) and the National Gymnastics Federation.`,
        ],
      },
      teaser: { hu: `Folytatás: 1901 – megalakul az MLSZ`, en: `Coming next: 1901 – the football federation is born` },
      teaserText: { hu: `Az MLSZ alakuló közgyűlése, az alapszabály-tervezet az FTC első kapitányától, Horváth Ferenctől – és a második FTC-bál, amely talán még az elsőnél is jobban sikerült.`, en: `The federation's founding meeting, draft statutes from the FTC's first captain Ferenc Horváth – and a second FTC ball, perhaps even more successful than the first.` },
    },
  },
];

// Illustration descriptions for Act I scenes.
const ALT_1899 = {
  grund: { hu: `Rajz: gyerekek rongylabdával egy gyár téglafala előtti grundon, kapufaként két kabát`, en: `Drawing: children with a rag ball on a lot in front of a factory's brick wall, two coats as goalposts` },
  gabrovitz: { hu: `Rajz: gőzös érkezik a pályaudvarra, egy bőröndös, keménykalapos fiatalember lép le, egy barátja integet`, en: `Drawing: a steam train arrives at the station; a young man with a suitcase and bowler hat steps off while a friend waves` },
  patrons: { hu: `Rajz: pékség kirakata, előtte kötényes pékmester, szemben cilinderes úr`, en: `Drawing: a bakery shopfront with an aproned baker outside and a gentleman in a top hat` },
  signatures: { hu: `Rajz: vendéglői asztal, rajta aláírási ív, körülötte az alapítás hívei`, en: `Drawing: a restaurant table with a signature sheet and supporters around it` },
  founding: { hu: `Rajz: közgyűlés fehér-zöld zászlófüzérrel díszített teremben, a szónok emelvényen`, en: `Drawing: a general meeting in a hall decked with white-green bunting, a speaker at the podium` },
  recruit: { hu: `Rajz: utcai plakát „Tagtoborzás · F. T. C.” felirattal, körülötte érdeklődők`, en: `Drawing: a street poster reading "Tagtoborzás · F. T. C." (membership drive) with a crowd around it` },
  sprint: { hu: `Rajz: futók a salakpályán a célszalag felé, mögöttük nézők`, en: `Drawing: runners on a cinder track heading for the finishing tape, spectators behind` },
  documents: { hu: `Rajz: íróasztal alapszabállyal, pecséttel és tintatartóval, az ablakon túl kupolás épület`, en: `Drawing: a desk with statutes, a seal and an inkwell, a domed building beyond the window` },
  build: { hu: `Rajz: tagok ásnak, egy ács deszkát visz, félkész kerítés és öltöző a Soroksári úton`, en: `Drawing: members digging, a carpenter carrying a plank, a half-built fence and changing hut on Soroksári út` },
  nomatch: { hu: `Rajz: üres pálya novemberi esőben, kapufa és csupasz fák`, en: `Drawing: an empty pitch in November rain, goalposts and bare trees` },
  dinner: { hu: `Rajz: hosszú vacsoraasztal lámpafényben, az ablakon túl havazik, a sarokban korcsolya`, en: `Drawing: a long dinner table in lamplight, snow outside the window, skates in the corner` },
};
SCENES.forEach(sc => { if (ALT_1899[sc.id]) sc.alt = ALT_1899[sc.id]; });
// Portraits for the patrons in Act I.
(() => {
  const p = SCENES.find(s => s.id === 'patrons');
  if (!p) return;
  p.play.steps[0].head.portrait = { apron: true, hat: 'baker', mustache: true, hair: '#6b4a2f', bg: '#ead9b5' };
  p.play.steps[1].head.portrait = { hat: 'top', mustache: true, beard: true, glasses: true, tie: 'bow', coat: '#2a2620', hair: '#5a5a5a', bg: '#dfe3d6' };
})();
