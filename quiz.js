// Final-exam question pool, built by tools/build-quiz.js from quiz-parts/*.json.
// Every question restates a fact from that year's act (scene: the scene that states it).
// The right answer is `a`; the game shuffles it among `wrong`.
const QUIZ = [
 {
  "year": 1899,
  "scene": "founding",
  "q": {
   "hu": "Melyik napon alakult meg hivatalosan a Ferencvárosi Torna Club?",
   "en": "On which day was the Ferencvárosi Torna Club officially founded?"
  },
  "a": {
   "hu": "1899. május 3.",
   "en": "3 May 1899"
  },
  "wrong": [
   {
    "hu": "1899. április 15.",
    "en": "15 April 1899"
   },
   {
    "hu": "1899. szeptember 16.",
    "en": "16 September 1899"
   },
   {
    "hu": "1899. december 7.",
    "en": "7 December 1899"
   }
  ],
  "why": {
   "hu": "Az alakuló közgyűlést 1899. május 3-án tartották; a klub színei a fehér-zöld lettek, mert a piros-fehér már a BTC-é volt.",
   "en": "The founding general meeting was held on 3 May 1899; the club chose white-green, as red-white already belonged to BTC."
  }
 },
 {
  "year": 1899,
  "scene": "patrons",
  "q": {
   "hu": "Kit nyertek meg elsőként az alapítók a klub támogatójának?",
   "en": "Who was the first supporter the founders won over for the club?"
  },
  "a": {
   "hu": "Gráf József pékmestert",
   "en": "József Gráf, the master baker"
  },
  "wrong": [
   {
    "hu": "Dr. Springer Ferenc ügyvédet",
    "en": "Dr Ferenc Springer, the lawyer"
   },
   {
    "hu": "Hermann László tanítót",
    "en": "László Hermann, the schoolteacher"
   },
   {
    "hu": "Antony Tamás ácsmestert",
    "en": "Tamás Antony, the master carpenter"
   }
  ],
  "why": {
   "hu": "Gráf József maga mögé állította a Ferencvárosi Polgári Kör tagságának nagy részét, és mindig elsőként nyúlt a pénztárcájához.",
   "en": "József Gráf brought most of the Ferencváros Citizens' Circle with him and was always the first to reach for his wallet."
  }
 },
 {
  "year": 1899,
  "scene": "build",
  "q": {
   "hu": "Hol vette birtokba az FTC az első sporttelepét 1899. szeptember 16-án?",
   "en": "Where did the FTC take possession of its first sports ground on 16 September 1899?"
  },
  "a": {
   "hu": "A Soroksári úton",
   "en": "On Soroksári út"
  },
  "wrong": [
   {
    "hu": "A Mester utcában",
    "en": "On Mester utca"
   },
   {
    "hu": "A Ráday utcában",
    "en": "On Ráday utca"
   },
   {
    "hu": "A Bakáts téren",
    "en": "On Bakáts tér"
   }
  ],
  "why": {
   "hu": "A Soroksári úti pálya földmunkáit javarészt maguk a tagok végezték, a kerítést és az ülőhelyeket Antony Tamás ácsmester készítette.",
   "en": "The members did most of the earthworks on Soroksári út themselves; master carpenter Tamás Antony built the fence and the seats."
  }
 },
 {
  "year": 1900,
  "scene": "firstmatch",
  "q": {
   "hu": "Ki ellen játszotta az FTC története első labdarúgó-mérkőzését 1900. március 25-én?",
   "en": "Who did the FTC play in its first ever football match, on 25 March 1900?"
  },
  "a": {
   "hu": "Az Óbudai TE ellen",
   "en": "Óbudai TE"
  },
  "wrong": [
   {
    "hu": "A BTC ellen",
    "en": "BTC"
   },
   {
    "hu": "Az Ujpesti FC ellen",
    "en": "Ujpesti FC"
   },
   {
    "hu": "Az MFC ellen",
    "en": "MFC"
   }
  ],
  "why": {
   "hu": "Az FTC elvesztette első mérkőzését az Óbudai TE ellen, de egy héten belül, március 31-én megszületett az első győzelem is.",
   "en": "The FTC lost its first match, against Óbudai TE, but within a week, on 31 March, came its first win."
  }
 },
 {
  "year": 1900,
  "scene": "thompson",
  "q": {
   "hu": "Ki volt az FTC első „idegenlégiósa” 1900-ban?",
   "en": "Who was the FTC's first foreign player, in 1900?"
  },
  "a": {
   "hu": "James Walker Thompson",
   "en": "James Walker Thompson"
  },
  "wrong": [
   {
    "hu": "Horváth Ferenc",
    "en": "Ferenc Horváth"
   },
   {
    "hu": "Braun József",
    "en": "József Braun"
   },
   {
    "hu": "Heimbach Kálmán",
    "en": "Kálmán Heimbach"
   }
  ],
  "why": {
   "hu": "James Walker Thompson Pesten élő angol nyelvtanár volt; márciusban lépett ki a BTC-ből, és áprilistól játszott az FTC-ben.",
   "en": "James Walker Thompson was an English teacher living in Pest; he left BTC in March and played for the FTC from April."
  }
 },
 {
  "year": 1900,
  "scene": "derby",
  "q": {
   "hu": "Hogyan végződött 1900. december 23-án az első derbi, az FTC – Ujpesti FC mérkőzés?",
   "en": "How did the first derby, FTC v Ujpesti FC on 23 December 1900, end?"
  },
  "a": {
   "hu": "2:1 az FTC javára",
   "en": "2–1 to the FTC"
  },
  "wrong": [
   {
    "hu": "1:1",
    "en": "1–1"
   },
   {
    "hu": "1:2 az Ujpest javára",
    "en": "1–2 to Ujpest"
   },
   {
    "hu": "3:0 az FTC javára",
    "en": "3–0 to the FTC"
   }
  ],
  "why": {
   "hu": "Az FTC 2:1-re nyert – ez volt a mai derbik történetének első mérkőzése.",
   "en": "The FTC won 2–1 – the first match in the history of today's derby."
  }
 },
 {
  "year": 1901,
  "scene": "y1901-mlsz",
  "q": {
   "hu": "Mi alakult meg 1901. január 19-én az FTC vezetőinek kezdeményezésére?",
   "en": "What was founded on 19 January 1901 on the initiative of the FTC's leaders?"
  },
  "a": {
   "hu": "A Magyar Labdarúgók Szövetsége (MLSZ)",
   "en": "The Hungarian Football Federation (MLSZ)"
  },
  "wrong": [
   {
    "hu": "Az Országos Tornaszövetség",
    "en": "The National Gymnastics Federation"
   },
   {
    "hu": "A Kerékpáros Szövetség",
    "en": "The Cycling Federation"
   },
   {
    "hu": "A Magyar Úszó Egyesület (MUE)",
    "en": "The Hungarian Swimming Association (MUE)"
   }
  ],
  "why": {
   "hu": "Az MLSZ alapszabály-tervezetét az FTC első kapitánya, Horváth Ferenc állította össze, aki főtitkárként a legtöbb szavazatot kapta.",
   "en": "The federation's draft statutes were written by the FTC's first captain, Ferenc Horváth, who joined its board with the most votes."
  }
 },
 {
  "year": 1901,
  "scene": "y1901-bsc",
  "q": {
   "hu": "Milyen eredménnyel szerezte meg az FTC első bajnoki győzelmét a BSC ellen 1901 júniusában?",
   "en": "By what score did the FTC win its first league match, against BSC in June 1901?"
  },
  "a": {
   "hu": "5:1",
   "en": "5–1"
  },
  "wrong": [
   {
    "hu": "2:1",
    "en": "2–1"
   },
   {
    "hu": "3:0",
    "en": "3–0"
   },
   {
    "hu": "10:2",
    "en": "10–2"
   }
  ],
  "why": {
   "hu": "Erős szélben az FTC az első félidőben hármat, a másodikban még kettőt lőtt: 5:1 – fölényes első bajnoki győzelem.",
   "en": "In a strong wind the FTC scored three before the break and two more after it: 5–1, an emphatic first league win."
  }
 },
 {
  "year": 1901,
  "scene": "y1901-playoff",
  "q": {
   "hu": "Ki lőtte a bajnokság első fejesgólját az 1901. decemberi, 10:2-es osztályozón?",
   "en": "Who scored the championship's first headed goal, in the 10–2 play-off in December 1901?"
  },
  "a": {
   "hu": "Berán József csapatkapitány",
   "en": "Captain József Berán"
  },
  "wrong": [
   {
    "hu": "Horváth Ferenc",
    "en": "Ferenc Horváth"
   },
   {
    "hu": "Manglitz Ferenc",
    "en": "Ferenc Manglitz"
   },
   {
    "hu": "Braun József",
    "en": "József Braun"
   }
  ],
  "why": {
   "hu": "A tudósító kisebbfajta szenzációként tálalta, hogy Berán József fejjel talált be – ez volt az első fejesgól a bajnokságban.",
   "en": "The reporter presented it as a minor sensation: József Berán scored with his head, the first headed goal in the championship."
  }
 },
 {
  "year": 1902,
  "scene": "y1902-oxford",
  "q": {
   "hu": "Mennyire kapott ki az FTC 1902 márciusában az Oxford University AFC-től?",
   "en": "By what score did the FTC lose to Oxford University AFC in March 1902?"
  },
  "a": {
   "hu": "0:16",
   "en": "0–16"
  },
  "wrong": [
   {
    "hu": "0:5",
    "en": "0–5"
   },
   {
    "hu": "1:9",
    "en": "1–9"
   },
   {
    "hu": "0:13",
    "en": "0–13"
   }
  ],
  "why": {
   "hu": "Az oxfordi egyetemisták 16:0-ra nyertek – ez az FTC történetének addigi és azóta is legnagyobb veresége.",
   "en": "The Oxford students won 16–0 – the heaviest defeat in the FTC's history, then and since."
  }
 },
 {
  "year": 1902,
  "scene": "y1902-matyasfold",
  "q": {
   "hu": "Ki állította fel a klub történetének első országos csúcsát 1902-ben, Mátyásföldön?",
   "en": "Who set the club's first ever national record, at Mátyásföld in 1902?"
  },
  "a": {
   "hu": "Manglitz Ferenc gyalogló",
   "en": "Ferenc Manglitz, the walker"
  },
  "wrong": [
   {
    "hu": "Püspöky Sándor kerékpáros",
    "en": "Sándor Püspöky, the cyclist"
   },
   {
    "hu": "Borbás Gáspár sprinter",
    "en": "Gáspár Borbás, the sprinter"
   },
   {
    "hu": "Stefanovits János kerékpáros",
    "en": "János Stefanovits, the cyclist"
   }
  ],
  "why": {
   "hu": "Manglitz Ferenc 16 perc 24 másodperccel nyerte a 3218 méteres gyaloglást; novemberben Ausztria-Magyarország bajnoka is lett.",
   "en": "Ferenc Manglitz won the 3,218-metre walk in 16 min 24 s; in November he also became Austro-Hungarian champion."
  }
 },
 {
  "year": 1902,
  "scene": "y1902-bsc",
  "q": {
   "hu": "Hányadik helyen végzett az FTC az 1902-es bajnokságban?",
   "en": "Where did the FTC finish in the 1902 championship?"
  },
  "a": {
   "hu": "A 2. helyen",
   "en": "Second"
  },
  "wrong": [
   {
    "hu": "Az 1. helyen, bajnokként",
    "en": "First, as champions"
   },
   {
    "hu": "A 3. helyen",
    "en": "Third"
   },
   {
    "hu": "A 4. helyen",
    "en": "Fourth"
   }
  ],
  "why": {
   "hu": "Az utolsó fordulóban 4:0-ra verte a BSC-t, így a bajnok BTC mögött megszerezte a bajnoki ezüstöt.",
   "en": "A 4–0 win over BSC in the last match secured second place, behind champions BTC."
  }
 },
 {
  "year": 1903,
  "scene": "y1903-mtk",
  "q": {
   "hu": "Milyen eredménnyel verte az FTC az MTK-t 1903. november 22-én, a bajnokavató mérkőzésen?",
   "en": "By what score did the FTC beat MTK on 22 November 1903, the day the title was won on the pitch?"
  },
  "a": {
   "hu": "3:0",
   "en": "3–0"
  },
  "wrong": [
   {
    "hu": "1:0",
    "en": "1–0"
   },
   {
    "hu": "2:1",
    "en": "2–1"
   },
   {
    "hu": "5:1",
    "en": "5–1"
   }
  ],
  "why": {
   "hu": "Viharban, gól nélküli első félidő után Weisz kétszer, Pokorny egyszer talált be: 3:0.",
   "en": "In a storm, after a goalless first half, Weisz scored twice and Pokorny once: 3–0."
  }
 },
 {
  "year": 1903,
  "scene": "y1903-silverball",
  "q": {
   "hu": "Melyik vándordíjat nyerte el az FTC 1903 decemberében, a 33 FC elleni 3:0-s győzelemmel?",
   "en": "Which challenge trophy did the FTC win in December 1903, beating 33 FC 3–0?"
  },
  "a": {
   "hu": "Az Ezüstlabdát",
   "en": "The Silver Ball"
  },
  "wrong": [
   {
    "hu": "A Challenge Cupot",
    "en": "The Challenge Cup"
   },
   {
    "hu": "A Szövetségi-díjat",
    "en": "The Federation Prize"
   },
   {
    "hu": "A Húsvéti-serleget",
    "en": "The Easter Cup"
   }
  ],
  "why": {
   "hu": "Polónyi Géza képviselő vándordíja, az Ezüstlabda a Magyar Kupa elődjének is felfogható – az FTC első kiírását nyerte meg.",
   "en": "MP Géza Polónyi's Silver Ball, a forerunner of the Hungarian Cup – the FTC won it at the first attempt."
  }
 },
 {
  "year": 1903,
  "scene": "y1903-tennis",
  "q": {
   "hu": "Melyik sportágban versenyezhettek először nők az FTC-ben, 1903-ban?",
   "en": "In which sport could women first compete at the FTC, in 1903?"
  },
  "a": {
   "hu": "Teniszben",
   "en": "Tennis"
  },
  "wrong": [
   {
    "hu": "Úszásban",
    "en": "Swimming"
   },
   {
    "hu": "Atlétikában",
    "en": "Athletics"
   },
   {
    "hu": "Korcsolyázásban",
    "en": "Skating"
   }
  ],
  "why": {
   "hu": "Az Üllői út 41. alatti teniszpályán rendezett első házi versenyen Merényi Mariska, Mátrai Irma és Berán Vilma is indult.",
   "en": "At the first members' tournament on the Üllői út 41 court, Mariska Merényi, Irma Mátrai and Vilma Berán took part."
  }
 },
 {
  "year": 1904,
  "scene": "y1904-btc",
  "q": {
   "hu": "Milyen eredménnyel győzte le az FTC története során először a BTC-t, 1904 februárjában?",
   "en": "By what score did the FTC beat BTC for the first time in its history, in February 1904?"
  },
  "a": {
   "hu": "2:0",
   "en": "2–0"
  },
  "wrong": [
   {
    "hu": "1:0",
    "en": "1–0"
   },
   {
    "hu": "3:1",
    "en": "3–1"
   },
   {
    "hu": "2:1",
    "en": "2–1"
   }
  ],
  "why": {
   "hu": "Megtört a jég: Lissauer egy 25 méteres lövéssel, majd Borbás egyedül lefutva szerezte a gólokat a Millenárison.",
   "en": "The ice was broken at the Millenáris: Lissauer scored with a 25-metre shot, then Borbás ran through alone."
  }
 },
 {
  "year": 1904,
  "scene": "y1904-borbas",
  "q": {
   "hu": "Melyik FTC-balszélső nyerte meg különedzés nélkül a 100 és a 200 métert az 1904-es olimpiai próbaversenyen?",
   "en": "Which FTC left winger won the 100 and 200 metres at the 1904 Olympic trial without special training?"
  },
  "a": {
   "hu": "Borbás Gáspár",
   "en": "Gáspár Borbás"
  },
  "wrong": [
   {
    "hu": "Manglitz Ferenc",
    "en": "Ferenc Manglitz"
   },
   {
    "hu": "Pokorny József",
    "en": "József Pokorny"
   },
   {
    "hu": "Bródy Sándor",
    "en": "Sándor Bródy"
   }
  ],
  "why": {
   "hu": "Borbás Gáspár 12 másodperccel nyerte a 100 métert; a St. Louis-i útja végül édesapja miatt maradt el.",
   "en": "Gáspár Borbás won the 100 metres in 12 seconds; his trip to St. Louis fell through in the end because of his father."
  }
 },
 {
  "year": 1904,
  "scene": "y1904-final",
  "q": {
   "hu": "Melyik csapat lett 1904-ben bajnok, egy ponttal az FTC előtt?",
   "en": "Which club won the 1904 title, one point ahead of the FTC?"
  },
  "a": {
   "hu": "Az MTK",
   "en": "MTK"
  },
  "wrong": [
   {
    "hu": "A BTC",
    "en": "BTC"
   },
   {
    "hu": "A 33 FC",
    "en": "33 FC"
   },
   {
    "hu": "A MAC",
    "en": "MAC"
   }
  ],
  "why": {
   "hu": "Az utolsó fordulóban a BTC 2:0-ra legyőzte az FTC-t, így – a zöld asztalnál is megsegítve – egy ponttal az MTK lett a bajnok.",
   "en": "BTC beat the FTC 2–0 in the last round, so MTK – helped at the green table too – were champions by a point."
  }
 },
 {
  "year": 1905,
  "scene": "y1905-scandal",
  "q": {
   "hu": "Melyik csapatot hirdették ki 1906 májusában az 1905. évi bajnoknak, mielőtt a cím az FTC-é lett?",
   "en": "Which team was declared 1905 champions in May 1906, before the title went to the FTC?"
  },
  "a": {
   "hu": "A Postást",
   "en": "Postás"
  },
  "wrong": [
   {
    "hu": "Az MTK-t",
    "en": "MTK"
   },
   {
    "hu": "A BTC-t",
    "en": "BTC"
   },
   {
    "hu": "A 33 FC-t",
    "en": "33 FC"
   }
  ],
  "why": {
   "hu": "Az első magyar bundaügy után a Postást előbb bajnoknak hirdették, de 1906. július 27-én a rendkívüli közgyűlés az FTC-nek ítélte a címet.",
   "en": "After Hungary's first match-fixing scandal Postás were declared champions, but on 27 July 1906 a general meeting gave the title to the FTC."
  }
 },
 {
  "year": 1905,
  "scene": "y1905-vaczi",
  "q": {
   "hu": "Hol győzte le Váczi Imre 1905-ben Schwarzot, a németek világhírű mellúszóját?",
   "en": "Where did Imre Váczi beat Schwarz, Germany's world-famous breaststroke swimmer, in 1905?"
  },
  "a": {
   "hu": "Abbáziában",
   "en": "In Abbazia"
  },
  "wrong": [
   {
    "hu": "Prágában",
    "en": "In Prague"
   },
   {
    "hu": "Berlinben",
    "en": "In Berlin"
   },
   {
    "hu": "Velencében",
    "en": "In Venice"
   }
  ],
  "why": {
   "hu": "Váczi 100 méternél érte utol Schwarzot, és két testhosszal győzött – ez a siker a világ legjobb mellúszói közé emelte.",
   "en": "Váczi caught Schwarz at 100 metres and won by two body lengths – a win that placed him among the world's best breaststroke swimmers."
  }
 },
 {
  "year": 1905,
  "scene": "y1905-beran",
  "q": {
   "hu": "Melyik FTC-játékost, az első csapat kapitányát gyászolta a klub 1905 augusztusában?",
   "en": "Which FTC player, captain of the first team, did the club mourn in August 1905?"
  },
  "a": {
   "hu": "Berán Józsefet",
   "en": "József Berán"
  },
  "wrong": [
   {
    "hu": "Bródy Sándort",
    "en": "Sándor Bródy"
   },
   {
    "hu": "Weisz Ferencet",
    "en": "Ferenc Weisz"
   },
   {
    "hu": "Gorszky Tivadart",
    "en": "Tivadar Gorszky"
   }
  ],
  "why": {
   "hu": "Berán József, az első csapat kapitánya és a választmány tagja 1905. augusztus 14-én, mindössze 22 évesen hunyt el.",
   "en": "József Berán, captain of the first team and a committee member, died on 14 August 1905, aged only 22."
  }
 },
 {
  "year": 1906,
  "scene": "y1906-schlosser",
  "q": {
   "hu": "Hány éves volt Schlosser Imre, amikor 1906 februárjában bemutatkozott az FTC első csapatában?",
   "en": "How old was Imre Schlosser when he made his FTC first-team debut in February 1906?"
  },
  "a": {
   "hu": "Alig 16 éves",
   "en": "Barely 16"
  },
  "wrong": [
   {
    "hu": "14 éves",
    "en": "14"
   },
   {
    "hu": "18 éves",
    "en": "18"
   },
   {
    "hu": "20 éves",
    "en": "20"
   }
  ],
  "why": {
   "hu": "Az alig 16 éves Schlosser lámpalázzal játszott a Postás ellen, de októberben már a válogatottban szerepelt Prágában.",
   "en": "The barely 16-year-old Schlosser had stage fright against Postás, yet by October he was playing for Hungary in Prague."
  }
 },
 {
  "year": 1906,
  "scene": "y1906-silverball",
  "q": {
   "hu": "Hogyan nyerte el az FTC 1906-ban harmadszor az Ezüstlabdát?",
   "en": "How did the FTC win the Silver Ball for the third time in 1906?"
  },
  "a": {
   "hu": "A Postás nem állt ki az újrajátszásra",
   "en": "Postás did not turn up for the replay"
  },
  "wrong": [
   {
    "hu": "1:0-ra verte a Postást az újrajátszáson",
    "en": "It beat Postás 1–0 in the replay"
   },
   {
    "hu": "Sorsolás döntött az 1:1 után",
    "en": "Lots were drawn after the 1–1 draw"
   },
   {
    "hu": "4:1-re legyőzte a BTC-t a döntőben",
    "en": "It beat BTC 4–1 in the final"
   }
  ],
  "why": {
   "hu": "A június 10-i döntő 1:1 lett, a június 24-re kiírt új döntőre azonban a Postás nem állt ki, így az Ezüstlabda az FTC-é lett.",
   "en": "The 10 June final ended 1–1, but Postás did not turn up for the new final on 24 June, so the Silver Ball went to the FTC."
  }
 },
 {
  "year": 1906,
  "scene": "y1906-manglitz",
  "q": {
   "hu": "Ki szerezte az FTC első egyéni magyar bajnoki címét 1906-ban, 30 km-es gyaloglásban?",
   "en": "Who won the FTC's first individual Hungarian title, in the 30 km walk in 1906?"
  },
  "a": {
   "hu": "Manglitz Ferenc",
   "en": "Ferenc Manglitz"
  },
  "wrong": [
   {
    "hu": "Schlosser Imre",
    "en": "Imre Schlosser"
   },
   {
    "hu": "Váczi Imre",
    "en": "Imre Váczi"
   },
   {
    "hu": "Gorszky Tivadar",
    "en": "Tivadar Gorszky"
   }
  ],
  "why": {
   "hu": "Az FTC hátvédje, Manglitz Ferenc Aradon csaknem 36 perc előnnyel nyerte a 30 km-es gyaloglást.",
   "en": "Ferenc Manglitz, the FTC full-back, won the 30 km walk in Arad by almost 36 minutes."
  }
 },
 {
  "year": 1907,
  "scene": "y1907-title",
  "q": {
   "hu": "Milyen eredménnyel ért véget az 1907. május 26-i FTC–MTK meccs, amely bajnoki címet hozott az FTC-nek?",
   "en": "What was the score of the FTC v MTK match on 26 May 1907 that won the FTC the title?"
  },
  "a": {
   "hu": "2:2",
   "en": "2–2"
  },
  "wrong": [
   {
    "hu": "3:1",
    "en": "3–1"
   },
   {
    "hu": "1:0",
    "en": "1–0"
   },
   {
    "hu": "0:0",
    "en": "0–0"
   }
  ],
  "why": {
   "hu": "Az FTC-nek a döntetlen is elég volt: óvatos, védekező játékkal 2:2-t ért el, és megnyerte az 1906/07. évi bajnokságot.",
   "en": "A draw was enough for the FTC: playing cautiously, it drew 2–2 and won the 1906/07 championship."
  }
 },
 {
  "year": 1907,
  "scene": "y1907-rapid",
  "q": {
   "hu": "Melyik bécsi zöld-fehér csapattal játszott először az FTC 1907. szeptember 1-jén?",
   "en": "Which green-and-white Vienna club did the FTC play for the first time on 1 September 1907?"
  },
  "a": {
   "hu": "A Rapiddal",
   "en": "Rapid"
  },
  "wrong": [
   {
    "hu": "A Wiener SC-vel",
    "en": "Wiener SC"
   },
   {
    "hu": "A Viennával",
    "en": "Vienna"
   },
   {
    "hu": "A Cricketerekkel",
    "en": "The Cricketers"
   }
  ],
  "why": {
   "hu": "Az FTC 3:0-ra nyerte az első FTC–Rapid mérkőzést, amelyet később még nagyon sok követett.",
   "en": "The FTC won the first FTC v Rapid match 3–0 – the first of very many."
  }
 },
 {
  "year": 1907,
  "scene": "y1907-medals",
  "q": {
   "hu": "Miért nem készültek el időben a bajnoki érmek 1907 februárjában?",
   "en": "Why were the championship medals not ready in time in February 1907?"
  },
  "a": {
   "hu": "Megrepedt az öntésükhöz használt acélforma",
   "en": "The steel mould used to cast them cracked"
  },
  "wrong": [
   {
    "hu": "Elfogyott a szövetség pénze",
    "en": "The federation ran out of money"
   },
   {
    "hu": "Késett az ezüst Bécsből",
    "en": "The silver arrived late from Vienna"
   },
   {
    "hu": "Megbetegedett a vésnök",
    "en": "The engraver fell ill"
   }
  ],
  "why": {
   "hu": "Az acélforma megrepedt; az 1901 és 1905 között nyert bajnoki érmeket végül 1907. június 28-án adták át.",
   "en": "The steel mould cracked; the championship medals won from 1901 to 1905 were finally handed out on 28 June 1907."
  }
 },
 {
  "year": 1908,
  "scene": "y1908-easter",
  "q": {
   "hu": "Milyen eredménnyel nyerte meg az FTC az MTK ellen a Húsvéti-serleg döntőjét 1908-ban?",
   "en": "By what score did the FTC beat MTK in the 1908 Easter Cup final?"
  },
  "a": {
   "hu": "6:0",
   "en": "6–0"
  },
  "wrong": [
   {
    "hu": "3:1",
    "en": "3–1"
   },
   {
    "hu": "2:1",
    "en": "2–1"
   },
   {
    "hu": "5:2",
    "en": "5–2"
   }
  ],
  "why": {
   "hu": "A húsvéthétfői döntő elsöprő FTC-győzelmet hozott: 6:0 (félidőben 4:0), és a csapat először lépett pályára keresztcsíkos mezben.",
   "en": "The Easter Monday final was a crushing FTC win: 6–0 (4–0 at half-time), and the team wore hooped shirts for the first time."
  }
 },
 {
  "year": 1908,
  "scene": "y1908-ground",
  "q": {
   "hu": "Mit döntött a főváros 1908 júliusában az FTC pályakérelméről?",
   "en": "What did the city decide in July 1908 about the FTC's request for a ground?"
  },
  "a": {
   "hu": "Hat évvel meghosszabbította a Soroksári úti szerződést",
   "en": "It extended the Soroksári út lease by six years"
  },
  "wrong": [
   {
    "hu": "Átengedte az Üllői úti telket",
    "en": "It released the Üllői út plot"
   },
   {
    "hu": "Pályát adott a Margitszigeten",
    "en": "It granted a ground on Margaret Island"
   },
   {
    "hu": "A Millenárist adta az FTC-nek",
    "en": "It handed the Millenáris over to the FTC"
   }
  ],
  "why": {
   "hu": "A kinézett Üllői úti területet a főváros egyelőre nem engedte át, a Soroksári úti pálya szerződését viszont hat évvel meghosszabbította.",
   "en": "The city would not yet release the Üllői út plot, but it extended the lease on the Soroksári út ground by six years."
  }
 },
 {
  "year": 1908,
  "scene": "y1908-mtk",
  "q": {
   "hu": "Melyik „csodagyerek” úszó MTK-hoz igazolása robbantotta ki a viszályt 1908-ban?",
   "en": "Which swimming \"wonder boy\" sparked the 1908 feud by moving to MTK?"
  },
  "a": {
   "hu": "Toldi Ödön",
   "en": "Ödön Toldi"
  },
  "wrong": [
   {
    "hu": "Váczi Imre",
    "en": "Imre Váczi"
   },
   {
    "hu": "Wenk János",
    "en": "János Wenk"
   },
   {
    "hu": "Roller Sándor",
    "en": "Sándor Roller"
   }
  ],
  "why": {
   "hu": "Az FTC professzionalizmussal vádolta Toldit és az MTK-t; a viszály odáig fajult, hogy a sporttársadalom két táborra szakadt.",
   "en": "The FTC accused Toldi and MTK of professionalism; the feud grew until Hungarian sport split into two camps."
  }
 },
 {
  "year": 1909,
  "scene": "y1909-challenge",
  "q": {
   "hu": "Melyik kupát nyerte meg az FTC 1909-ben Bécsben, elsőként a magyar csapatok közül nemzetközi kupát?",
   "en": "Which cup did the FTC win in Vienna in 1909, the first international cup won by a Hungarian team?"
  },
  "a": {
   "hu": "A Challenge Cupot",
   "en": "The Challenge Cup"
  },
  "wrong": [
   {
    "hu": "Az Ezüstlabdát",
    "en": "The Silver Ball"
   },
   {
    "hu": "A Corinthian-díjat",
    "en": "The Corinthian Trophy"
   },
   {
    "hu": "A Brüll-serleget",
    "en": "The Brüll Cup"
   }
  ],
  "why": {
   "hu": "Az FTC a Challenge Cup döntőjében 2:1-re legyőzte a Wiener SC-t; a döntőbe a Húsvéti-serleg megnyerésével jutott.",
   "en": "The FTC beat Wiener SC 2–1 in the Challenge Cup final, having qualified by winning the Easter Cup."
  }
 },
 {
  "year": 1909,
  "scene": "y1909-ground",
  "q": {
   "hu": "Hol volt az a telek, amelyet a főváros 1909-ben átengedett az FTC új pályájának?",
   "en": "Where was the plot the city released for the FTC's new ground in 1909?"
  },
  "a": {
   "hu": "Az Üllői út és a Hungária körút sarkán",
   "en": "On the corner of Üllői út and Hungária körút"
  },
  "wrong": [
   {
    "hu": "A Soroksári úton",
    "en": "On Soroksári út"
   },
   {
    "hu": "A Margitszigeten",
    "en": "On Margaret Island"
   },
   {
    "hu": "A Csömöri úton",
    "en": "On Csömöri út"
   }
  ],
  "why": {
   "hu": "Június 25-én a pénzügyi bizottság az Üllői út és a Hungária körút sarkán lévő telek átengedéséről döntött, július 7-én a közgyűlés véglegesítette.",
   "en": "On 25 June the finance committee agreed to release the corner plot at Üllői út and Hungária körút; the assembly finalised it on 7 July."
  }
 },
 {
  "year": 1909,
  "scene": "y1909-champion",
  "q": {
   "hu": "Melyik vidéki bajnokot verte 11:0-ra az FTC, hogy először Magyarország bajnoka legyen?",
   "en": "Which provincial champions did the FTC beat 11–0 to become Champions of Hungary for the first time?"
  },
  "a": {
   "hu": "A Kassai AC-t",
   "en": "Kassai AC"
  },
  "wrong": [
   {
    "hu": "A Kaposvári AC-t",
    "en": "Kaposvári AC"
   },
   {
    "hu": "A Győri ETO-t",
    "en": "Győri ETO"
   },
   {
    "hu": "A Szegedi AK-t",
    "en": "Szegedi AK"
   }
  ],
  "why": {
   "hu": "Október 3-án az FTC 11:0-ra (félidőben 5:0-ra) verte a Kassai AC-t – a lap szerint három gól lesről esett.",
   "en": "On 3 October the FTC beat Kassai AC 11–0 (5–0 at half-time) – three of the goals were offside, according to the paper."
  }
 },
 {
  "year": 1910,
  "scene": "y1910-bandy",
  "q": {
   "hu": "Ki állt kapuba az FTC 1910-ben alakult bandycsapatában (labdás jéghoki)?",
   "en": "Who kept goal in the FTC's bandy (ice hockey with a ball) team, formed in 1910?"
  },
  "a": {
   "hu": "Schlosser Imre",
   "en": "Imre Schlosser"
  },
  "wrong": [
   {
    "hu": "Fritz Alajos",
    "en": "Alajos Fritz"
   },
   {
    "hu": "Manglitz Ferenc",
    "en": "Ferenc Manglitz"
   },
   {
    "hu": "Borbás Gáspár",
    "en": "Gáspár Borbás"
   }
  ],
  "why": {
   "hu": "A bandycsapatot a futballisták alkották: Rumbold, Dongó, Weinber, Weisz Ferenc, Koródy – és a kapuban Schlosser Imre.",
   "en": "The bandy team was made up of footballers: Rumbold, Dongó, Weinber, Ferenc Weisz, Koródy – and Imre Schlosser in goal."
  }
 },
 {
  "year": 1910,
  "scene": "y1910-stadium",
  "q": {
   "hu": "Hogyan teremtették elő 1910-ben az új Üllői úti pálya építésének költségét?",
   "en": "How was the money for building the new Üllői út ground raised in 1910?"
  },
  "a": {
   "hu": "Részvényeket jegyeztek a Versenypálya Rt.-ben",
   "en": "Shares were sold in a ground company"
  },
  "wrong": [
   {
    "hu": "A főváros fizette ki",
    "en": "The city paid for it"
   },
   {
    "hu": "Egy miniszter adományozta",
    "en": "A minister donated it"
   },
   {
    "hu": "Az MLSZ adott rá kölcsönt",
    "en": "The football federation lent it"
   }
  ],
  "why": {
   "hu": "A Ferencvárosi Versenypálya Rt. részvényeiből egy hónap alatt több mint 100 ezer koronát jegyeztek; a legnagyobb részvényes dr. Helvey Tivadar volt.",
   "en": "Over 100,000 korona of shares in the Ferencváros Racecourse Company were subscribed in a month; Dr Tivadar Helvey held the most."
  }
 },
 {
  "year": 1910,
  "scene": "y1910-barnsley",
  "q": {
   "hu": "Melyik angol profi csapatot győzte le az FTC 2:1-re 1910 pünkösdhétfőjén?",
   "en": "Which English professional club did the FTC beat 2–1 on Whit Monday 1910?"
  },
  "a": {
   "hu": "A Barnsleyt",
   "en": "Barnsley"
  },
  "wrong": [
   {
    "hu": "A Manchester Unitedet",
    "en": "Manchester United"
   },
   {
    "hu": "A Surrey Wandererst",
    "en": "Surrey Wanderers"
   },
   {
    "hu": "A Newcastle Unitedet",
    "en": "Newcastle United"
   }
  ],
  "why": {
   "hu": "Az angol kupadöntős Barnsley előtte a BTC-t 5:1-re, az MTK-t 7:0-ra verte – az FTC győzelmére egész Európa felkapta a fejét.",
   "en": "Cup finalists Barnsley had beaten BTC 5–1 and MTK 7–0 – the FTC's win made all of football-loving Europe sit up."
  }
 },
 {
  "year": 1914,
  "scene": "y1914-spain",
  "q": {
   "hu": "Melyik spanyol csapatot verte meg 6:1-re az FTC 1914 újévén San Sebastiánban?",
   "en": "Which Spanish club did the FTC beat 6–1 on New Year's Day 1914 in San Sebastián?"
  },
  "a": {
   "hu": "Real Sociedad",
   "en": "Real Sociedad"
  },
  "wrong": [
   {
    "hu": "FC Barcelona",
    "en": "FC Barcelona"
   },
   {
    "hu": "Real Madrid",
    "en": "Real Madrid"
   },
   {
    "hu": "Sevilla FC",
    "en": "Sevilla FC"
   }
  ],
  "why": {
   "hu": "A Real Sociedad elleni 6:1 volt a magyar és a spanyol sport első találkozása; Schlosser ötször talált be.",
   "en": "The 6–1 win over Real Sociedad was the first meeting of Hungarian and Spanish sport; Schlosser scored five."
  }
 },
 {
  "year": 1914,
  "scene": "y1914-burnley",
  "q": {
   "hu": "Milyen eredménnyel győzte le az FTC 1914 májusában az angol kupagyőztes Burnley-t?",
   "en": "By what score did the FTC beat the English Cup winners Burnley in May 1914?"
  },
  "a": {
   "hu": "3:1",
   "en": "3–1"
  },
  "wrong": [
   {
    "hu": "2:0",
    "en": "2–0"
   },
   {
    "hu": "4:1",
    "en": "4–1"
   },
   {
    "hu": "2:1",
    "en": "2–1"
   }
  ],
  "why": {
   "hu": "Az FTC 3:1-re nyert: a nemrég műtött Schlosser Imre kétszer, dr. Borbás Gáspár egyszer volt eredményes.",
   "en": "The FTC won 3–1: Imre Schlosser, recently operated on, scored twice and Dr Gáspár Borbás once."
  }
 },
 {
  "year": 1914,
  "scene": "y1914-christmas",
  "q": {
   "hu": "Mi került 1914 karácsonyán Ungár Gyula kapus frontra küldött csomagjába, mert levelében hiányolta?",
   "en": "What went into goalkeeper Gyula Ungár's 1914 Christmas parcel at the front, as he had said he missed it?"
  },
  "a": {
   "hu": "Egy futball-labda",
   "en": "A football"
  },
  "wrong": [
   {
    "hu": "Egy pár futballcipő",
    "en": "A pair of football boots"
   },
   {
    "hu": "Egy zöld-fehér sál",
    "en": "A green-and-white scarf"
   },
   {
    "hu": "Egy csapatfotó",
    "en": "A team photograph"
   }
  ],
  "why": {
   "hu": "December 15-én az FTC vezetői karácsonyi csomagot küldtek a frontra; Ungár Gyuláéba labda is került.",
   "en": "On 15 December the FTC's leaders posted Christmas parcels to the front; Gyula Ungár's included a football."
  }
 },
 {
  "year": 1915,
  "scene": "y1915-lakatos",
  "q": {
   "hu": "Milyen néven írtak a lapok 1915-ben Schlosser Imréről?",
   "en": "Under what name did the papers print Imre Schlosser in 1915?"
  },
  "a": {
   "hu": "Lakatos",
   "en": "Lakatos"
  },
  "wrong": [
   {
    "hu": "Frigyes",
    "en": "Frigyes"
   },
   {
    "hu": "Virág",
    "en": "Virág"
   },
   {
    "hu": "Földes",
    "en": "Földes"
   }
  ],
  "why": {
   "hu": "A lapok magyarosították a neveket: Schlosserből Lakatos lett, aki a TTC elleni 9:0-n négy gólt lőtt.",
   "en": "The papers Magyarised names: Schlosser became Lakatos, who scored four in the 9–0 win over TTC."
  }
 },
 {
  "year": 1915,
  "scene": "y1915-mtk",
  "q": {
   "hu": "Melyik tavaszi háborús sorozatot nyerte meg az FTC 1915-ben?",
   "en": "Which wartime spring competition did the FTC win in 1915?"
  },
  "a": {
   "hu": "A Hadi kupát (Amatőr liga)",
   "en": "The War Cup (Amateur League)"
  },
  "wrong": [
   {
    "hu": "A Húsvéti serleget",
    "en": "The Easter Cup"
   },
   {
    "hu": "Az Auguszta serleget",
    "en": "The Auguszta Cup"
   },
   {
    "hu": "A Vaspajzs serleget",
    "en": "The Iron Shield Cup"
   }
  ],
  "why": {
   "hu": "A Fővárosi TK elleni 8:0-val az FTC megnyerte a Hadi kupát, és nem hivatalosan visszavette a címet az MTK-tól.",
   "en": "With an 8–0 win over Fővárosi TK the FTC won the War Cup and, if not officially, took the title back from MTK."
  }
 },
 {
  "year": 1915,
  "scene": "y1915-schlosser",
  "q": {
   "hu": "Melyik klubhoz igazolt át Schlosser Imre 1915 decemberében?",
   "en": "Which club did Imre Schlosser move to in December 1915?"
  },
  "a": {
   "hu": "MTK",
   "en": "MTK"
  },
  "wrong": [
   {
    "hu": "BTC",
    "en": "BTC"
   },
   {
    "hu": "MAC",
    "en": "MAC"
   },
   {
    "hu": "TTC",
    "en": "TTC"
   }
  ],
  "why": {
   "hu": "Egy jegy miatti sértődés után Schlosser az MTK-ba lépett; az átigazolás december 15-én vált hivatalossá.",
   "en": "After taking offence over a ticket, Schlosser joined MTK; the transfer became official on 15 December."
  }
 },
 {
  "year": 1916,
  "scene": "y1916-vaslabda",
  "q": {
   "hu": "Melyik csapat vonult le a pályáról a Húsvéti Vaslabda elődöntőjében, 3:1-es FTC-vezetésnél?",
   "en": "Which team walked off in the Easter Iron Ball semi-final with the FTC 3–1 up?"
  },
  "a": {
   "hu": "MAC",
   "en": "MAC"
  },
  "wrong": [
   {
    "hu": "Törekvés",
    "en": "Törekvés"
   },
   {
    "hu": "BTC",
    "en": "BTC"
   },
   {
    "hu": "Vasas",
    "en": "Vasas"
   }
  ],
  "why": {
   "hu": "A régi rivális MAC a 26. percben egy ítélet miatt levonult, így az FTC jutott a Vaslabda döntőjébe.",
   "en": "The old rivals MAC walked off over a decision in the 26th minute, so the FTC reached the Iron Ball final."
  }
 },
 {
  "year": 1916,
  "scene": "y1916-pataky",
  "q": {
   "hu": "Hol raboskodott hadifogolyként Pataky Mihály, az FTC középcsatára?",
   "en": "Where was the FTC centre-forward Mihály Pataky held as a prisoner of war?"
  },
  "a": {
   "hu": "Novo-Nyikolajevszkben (Novoszibirszk)",
   "en": "Novo-Nikolayevsk (Novosibirsk)"
  },
  "wrong": [
   {
    "hu": "Omszkban",
    "en": "Omsk"
   },
   {
    "hu": "Tomszkban",
    "en": "Tomsk"
   },
   {
    "hu": "Irkutszkban",
    "en": "Irkutsk"
   }
  ],
  "why": {
   "hu": "A mai Novoszibirszkben a magyar tisztek csapata 5:1-re is legyőzte az osztrákokat; Pataky gólt lőtt.",
   "en": "In today's Novosibirsk the Hungarian officers' team also beat the Austrians 5–1, with Pataky scoring."
  }
 },
 {
  "year": 1916,
  "scene": "y1916-walkers",
  "q": {
   "hu": "Milyen számot rendeztek 1916 szeptemberében az OTE versenyén először magyar sportversenyen?",
   "en": "Which event did the OTE meeting stage in September 1916 for the first time in Hungary?"
  },
  "a": {
   "hu": "Kézigránát-hajítást",
   "en": "Hand-grenade throwing"
  },
  "wrong": [
   {
    "hu": "Gyaloglóváltót",
    "en": "A walking relay"
   },
   {
    "hu": "Egyórás gyaloglást",
    "en": "A one-hour walk"
   },
   {
    "hu": "Mezei váltófutást",
    "en": "A cross-country relay"
   }
  ],
  "why": {
   "hu": "A háború az OTE versenyén is látszott: a 3000 m-es gyaloglás katonai felszerelésben ment, ősszel kézigránát-hajítás is volt.",
   "en": "The war showed at the OTE meetings: the 3,000 m walk was in military kit, and in autumn came hand-grenade throwing."
  }
 },
 {
  "year": 1917,
  "scene": "y1917-letter",
  "q": {
   "hu": "Ki vádolta nyílt levélben professzionalizmussal az FTC-t 1917 januárjában?",
   "en": "Who accused the FTC of professionalism in an open letter in January 1917?"
  },
  "a": {
   "hu": "Weinber János",
   "en": "János Weinber"
  },
  "wrong": [
   {
    "hu": "Schlosser Imre",
    "en": "Imre Schlosser"
   },
   {
    "hu": "Feldmann Gyula",
    "en": "Gyula Feldmann"
   },
   {
    "hu": "Malaky Mihály",
    "en": "Mihály Malaky"
   }
  ],
  "why": {
   "hu": "Weinber később azt állította, hogy a levelet az MTK-tól kapta legépelve, és pénzt is kapott érte.",
   "en": "Weinber later claimed MTK had handed him the letter ready-typed and paid him to sign it."
  }
 },
 {
  "year": 1917,
  "scene": "y1917-warcup",
  "q": {
   "hu": "Melyik serleget nyerte meg az FTC 1917 pünkösdvasárnapján a MAC legyőzésével?",
   "en": "Which trophy did the FTC win by beating MAC on Whit Sunday 1917?"
  },
  "a": {
   "hu": "A Háborús serleget",
   "en": "The War Cup"
  },
  "wrong": [
   {
    "hu": "A Húsvéti Vaslabdát",
    "en": "The Easter Iron Ball"
   },
   {
    "hu": "Az Auguszta serleget",
    "en": "The Auguszta Cup"
   },
   {
    "hu": "A Húsvéti serleget",
    "en": "The Easter Cup"
   }
  ],
  "why": {
   "hu": "A MAC elleni fölényes győzelemmel a Háborús serleg a ferencvárosiaké lett – a gyenge év kiemelkedő sikere.",
   "en": "A comfortable win over MAC brought the War Cup to Ferencváros – the highlight of a poor league year."
  }
 },
 {
  "year": 1917,
  "scene": "y1917-fourth",
  "q": {
   "hu": "Hányadik lett az FTC az 1916/17-es hadibajnokságban?",
   "en": "Where did the FTC finish in the 1916/17 war championship?"
  },
  "a": {
   "hu": "Negyedik",
   "en": "Fourth"
  },
  "wrong": [
   {
    "hu": "Második",
    "en": "Second"
   },
   {
    "hu": "Harmadik",
    "en": "Third"
   },
   {
    "hu": "Ötödik",
    "en": "Fifth"
   }
  ],
  "why": {
   "hu": "A negyedik hely volt az FTC addigi legrosszabb helyezése: a bajnokságok kezdete óta először szorult le a dobogóról.",
   "en": "Fourth was the FTC's worst finish to date: the first time since the championship began that it missed the podium."
  }
 },
 {
  "year": 1918,
  "scene": "y1918-peace",
  "q": {
   "hu": "Melyik klubbal kötött békét az FTC az 1918 áprilisi békeokmányban?",
   "en": "Which club did the FTC make peace with in the peace document of April 1918?"
  },
  "a": {
   "hu": "MTK",
   "en": "MTK"
  },
  "wrong": [
   {
    "hu": "MAC",
    "en": "MAC"
   },
   {
    "hu": "BTC",
    "en": "BTC"
   },
   {
    "hu": "UTE",
    "en": "UTE"
   }
  ],
  "why": {
   "hu": "Mindkét klub visszavonta a kapcsolat megszakításáról hozott határozatát, és április 5-én az MLSZ feloldotta az FTC kizárását.",
   "en": "Both clubs rescinded their decisions to break off relations, and on 5 April the federation annulled the FTC's expulsion."
  }
 },
 {
  "year": 1918,
  "scene": "y1918-second",
  "q": {
   "hu": "Hányadik lett az FTC a kizárással is terhelt 1917/18-as hadibajnokságban?",
   "en": "Where did the FTC finish in the 1917/18 war championship, despite its expulsion?"
  },
  "a": {
   "hu": "Második",
   "en": "Second"
  },
  "wrong": [
   {
    "hu": "Első",
    "en": "First"
   },
   {
    "hu": "Harmadik",
    "en": "Third"
   },
   {
    "hu": "Negyedik",
    "en": "Fourth"
   }
  ],
  "why": {
   "hu": "Az utolsó fordulóban az UTE elleni 5:0-val az FTC második lett, és a negyedik hely után újra dobogóra állt.",
   "en": "A 5–0 win over UTE in the final round gave the FTC second place, back on the podium after the previous year's fourth."
  }
 },
 {
  "year": 1918,
  "scene": "y1918-wenk",
  "q": {
   "hu": "Melyik számban szerezte Wenk János az FTC úszósportjának első országos bajnoki címét?",
   "en": "In which event did János Wenk win the FTC's first ever national swimming title?"
  },
  "a": {
   "hu": "200 m mellúszás",
   "en": "200 m breaststroke"
  },
  "wrong": [
   {
    "hu": "100 m gyorsúszás",
    "en": "100 m freestyle"
   },
   {
    "hu": "200 m hátúszás",
    "en": "200 m backstroke"
   },
   {
    "hu": "400 m gyorsúszás",
    "en": "400 m freestyle"
   }
  ],
  "why": {
   "hu": "Wenk 200 m mellen nyert, majd négy góllal a vízilabdacsapatot is bajnoki címre vezette (FTC–MAFC 7:1).",
   "en": "Wenk won the 200 m breaststroke, then scored four to lead the water polo team to the title (FTC 7–1 MAFC)."
  }
 },
 {
  "year": 1919,
  "scene": "y1919-decider",
  "q": {
   "hu": "Miért vonultak le az FTC játékosai a pályáról a pünkösdvasárnapi MTK elleni rangadón 1919-ben?",
   "en": "Why did the FTC players walk off in the Whit Sunday 1919 match against MTK?"
  },
  "a": {
   "hu": "Lesnek tartották az MTK második gólját",
   "en": "They believed MTK's second goal was offside"
  },
  "wrong": [
   {
    "hu": "Köveket dobáltak a pályára",
    "en": "Stones were thrown onto the pitch"
   },
   {
    "hu": "A nézők a bíróra rontottak",
    "en": "Fans attacked the referee"
   },
   {
    "hu": "Besötétedett",
    "en": "Darkness had fallen"
   }
  ],
  "why": {
   "hu": "30 000 néző előtt az MTK 2:0-ra nyert; a második gól előtti lest a ferencvárosiak egyértelműnek látták.",
   "en": "MTK won 2–0 in front of 30,000; the FTC players saw the offside before the second goal as clear."
  }
 },
 {
  "year": 1919,
  "scene": "y1919-vienna",
  "q": {
   "hu": "Melyik bécsi klubba lépett Payer Imre, miután 1919 nyarán menesztették?",
   "en": "Which Vienna club did Imre Payer join after being dropped in summer 1919?"
  },
  "a": {
   "hu": "WAC",
   "en": "WAC"
  },
  "wrong": [
   {
    "hu": "Rapid",
    "en": "Rapid"
   },
   {
    "hu": "Rudolfshügel",
    "en": "Rudolfshügel"
   },
   {
    "hu": "Admira",
    "en": "Admira"
   }
  ],
  "why": {
   "hu": "A vérig sértett Payer a WAC-ba lépett – az FTC július 7-én éppen új klubját verte meg 4:1-re.",
   "en": "The deeply offended Payer joined WAC – and on 7 July the FTC beat his new club 4–1."
  }
 },
 {
  "year": 1919,
  "scene": "y1919-szablar",
  "q": {
   "hu": "Hányadik országos bajnoki címe volt az FTC-nek Szablár Péter 30 km-es gyaloglógyőzelme?",
   "en": "Péter Szablár's 30 km walking title in 1919 was which national title for the FTC?"
  },
  "a": {
   "hu": "Az 50.",
   "en": "The 50th"
  },
  "wrong": [
   {
    "hu": "A 25.",
    "en": "The 25th"
   },
   {
    "hu": "A 40.",
    "en": "The 40th"
   },
   {
    "hu": "A 100.",
    "en": "The 100th"
   }
  ],
  "why": {
   "hu": "Szablár mostoha körülmények között nyert – 1919-ben ez volt a harmadik címe, az FTC-nek pedig az 50. bajnoki sikere.",
   "en": "Szablár won in harsh conditions – his third title of 1919 and the FTC's 50th national championship."
  }
 }
];
