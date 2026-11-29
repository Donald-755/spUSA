/* Scouting Report – App-Logik */
(function(){"use strict";
/* ================= UI strings (DE / EN) ================= */
const listDE=a=>a.length<2?a.join(""):a.slice(0,-1).join(", ")+" und "+a[a.length-1];
const listEN=a=>a.length<2?a.join(""):a.slice(0,-1).join(", ")+" and "+a[a.length-1];
const STR={
de:{
 nav_start:"Start",nav_teams:"Teams",nav_map:"Karte",nav_learn:"Lernen",brandSub:"NFL · NBA · MLB · College · 230 Teams",themeToggle:"Hell/Dunkel umschalten",switchLang:"Switch to English",
 footer:"Lernsoftware für NFL, NBA, MLB und College Football · Stand: November 2026 · Logos sind Marken der jeweiligen Teams und Ligen.",
 copied:l=>`${l} kopiert`,selected:l=>`${l} markiert – mit Strg+C / ⌘+C kopieren`,ontario:"Ontario (Kanada)",
 chooseLeague:"Liga wählen",allLeagues:"Alle Ligen",allShort:"Alle",learned:"Gelernt",learnedLow:"gelernt",firstSeason:"Erste Saison",founded:"Gegründet",
 title_NFL:"Super Bowls",title_NBA:"NBA-Titel",title_MLB:"World Series",title_CFB:"Nat. Titel",
 titlePhrase_NFL:n=>n===0?"noch keinen Super Bowl":n===1?"einen Super Bowl":`${n} Super Bowls`,
 titlePhrase_NBA:n=>n===0?"noch keine NBA-Meisterschaft":n===1?"eine NBA-Meisterschaft":`${n} NBA-Meisterschaften`,
 titlePhrase_MLB:n=>n===0?"noch keine World Series":n===1?"eine World Series":`${n} World Series`,
 titlePhrase_CFB:n=>n===0?"noch keinen nationalen Titel":n===1?"einen nationalen Titel":`${n} nationale Titel`,
 m_karteikarten:"Karteikarten",md_karteikarten:"Logo ansehen, Karte umdrehen, Fakten einprägen.",mt_karteikarten:"Lernen",
 m_logo:"Logo-Quiz",md_logo:"Zu welchem Team gehört dieses Logo?",mt_logo:"Quiz",
 m_stadt:"Stadt & Stadion",md_stadt:"Städte, Spielstätten und Divisionen zuordnen.",mt_stadt:"Quiz",
 m_kartenquiz:"Karten-Quiz",md_kartenquiz:"Tippe auf die Karte, wo das Team zu Hause ist.",mt_kartenquiz:"Geografie",
 m_division:"Division sortieren",md_division:"Ordne Teams ihren Divisionen zu, bei College ihren Conferences.",mt_division:"Puzzle",
 m_memory:"Memory",md_memory:"Finde die Paare aus Logo und Stadt.",mt_memory:"Spiel",
 m_zeit:"Zeit-Challenge",md_zeit:"60 Sekunden: Erkenne so viele Logos wie möglich.",mt_zeit:"Highscore",
 m_wahrfalsch:"Wahr oder falsch",md_wahrfalsch:"Stimmt die Aussage über das Team?",mt_wahrfalsch:"Quiz",
 pat_diagonal:"Diagonal",pat_field:"Spielfeld",pat_pinstripe:"Nadelstreifen",pat_hardwood:"Parkett",pat_stars:"Sterne",pat_mesh:"Waben",pat_plaid:"Karo",pat_split:"Split",pat_chevron:"Chevron",pat_lights:"Flutlicht",
 lgSub_NFL:"National Football League · 2 Conferences, 8 Divisions",lgSub_NBA:"National Basketball Association · 2 Conferences, 6 Divisions",lgSub_MLB:"Major League Baseball · 2 Ligen, 6 Divisions",lgSub_CFB:"Division I FBS · 10 Conferences und 2 unabhängige Teams",
 heroEyebrow:"Lernsoftware · US-Sport",heroLeagues:"4 Ligen.",heroScouted:"Voll gescoutet.",
 heroLede:"Lerne alle Teams aus NFL, NBA, MLB und dem College Football der FBS kennen: Logos, Städte, Stadien, Divisionen und die Geschichten dahinter. Mit Steckbriefen, interaktiver Karte und neun Lernmodi – Antworten auswählen oder selbst eintippen.",
 learnNow:"Jetzt lernen",toEnum:"Alle aufzählen",toMap:"Zur Karte",
 teamOfDay:"Team des Tages",yourRecord:"Deine Bilanz",details:"Details",answers:"Antworten",accuracy:"Trefferquote",correct:"Richtig",
 learnedHint:"Ein Team gilt als gelernt, wenn du es in den Lernmodi dreimal öfter richtig als falsch beantwortet hast. Der Fortschritt wird nur in diesem Browser gespeichert.",
 nineModes:"Neun Lernmodi",chooseTraining:"Wähle dein Training",allModes:"Alle Modi",
 allProfiles:"Alle Steckbriefe",searchTeams:"Team, Stadt oder Stadion suchen",search:"Suchen",sorting:"Sortierung",byDivision:"Nach Division",noTeam:"Kein Team gefunden. Versuche es mit einem Stadt- oder Teamnamen.",
 mapEyebrow:"Interaktive Karte",mapTitle:"Wo die Teams spielen",mapHelp:"Klicke auf ein Logo für den Kurz-Steckbrief oder auf einen Bundesstaat, um hineinzuzoomen und seine Teams zu sehen. Ziehen zum Verschieben, Mausrad oder Plus/Minus zum Zoomen.",
 zoomNE:"Nordosten zoomen",mapAria:"Karte der USA mit Teamstandorten",zoomIn:"Hineinzoomen",zoomOut:"Herauszoomen",zoomReset:"Ansicht zurücksetzen",
 venue:"Spielstätte",stadium:"Stadion",place:"Ort",lastShort:"zuletzt",record:"Bilanz",highscore:"Rekord",openProfile:"Steckbrief öffnen",state:"Bundesstaat",noTeamHere:"Hier spielt kein Team der gewählten Liga.",overview:"Überblick",mostTeams:"Die meisten Teams",mostTeamsHint:"Bundesstaaten mit den meisten Teams der gewählten Liga. Tippe einen an.",
 secHistory:"Geschichte",secSuccess:"Erfolge & Legenden",secArena:"Arena & Fans",secBallpark:"Ballpark & Fans",secStadium:"Stadion & Fans",
 path:"Pfad",patternBtn:"Muster des Banners wechseln",prevTeam:"Vorheriges Team",nextTeam:"Nächstes Team",lastTitle:"Letzter Titel",capacity:"Kapazität",
 learnedCheck:"Gelernt ✓",markLearned:"Als gelernt markieren",practiceCards:"Karteikarten üben",moreInConf:c=>`Weitere Teams der ${c}`,rivalsIn:d=>`Rivalen in der ${d}`,
 city:"Stadt",seats:n=>`ca. ${n} Plätze`,league:"Liga",level:"Spielklasse",teamColors:"Teamfarben",copyColor:c=>`Farbe ${c} kopieren`,copyHex:"HEX kopieren",copyAll:"Alle kopieren",wordmark:"Schriftzug",showOnMap:"Auf der Karte zeigen",nColors:n=>`${n} Farben`,
 capAria:n=>`Baseballkappe der ${n} mit Kappen-Logo`,onTheCap:"Auf der Kappe",capText:n=>`So tragen die ${n} ihr Logo auf dem Cap. Kappenfarbe`,
 resetProgress:"Fortschritt zurücksetzen",resetSure:"Wirklich alles löschen?",resetYes:"Ja, zurücksetzen",cancel:"Abbrechen",localOnly:"Alle Lerndaten liegen nur in diesem Browser.",resetDone:"Fortschritt zurückgesetzt",
 learnModes:"Lernmodi",learnHubLede:"Wähle eine Liga. Alle Modi verwenden diese Auswahl.",recordFor:(l,n)=>`Rekord (${l}): ${n}`,
 question:"Frage",points:"Punkte",right:"Richtig!",wrong:"Leider falsch.",next:"Weiter",results:"Auswertung",final:"Endstand",newRound:"Neue Runde",otherModes:"Andere Modi",perfect:"Perfekte Runde!",strong:"Starke Leistung.",keepGoing:"Weiter trainieren, das wird!",
 qWhichTeam:"Welches Team ist das?",exLogo:(n,m,d)=>`Das sind die ${n} aus ${m} (${d}).`,mixed:"Gemischt",qType:"Fragetyp",
 qCityCFB:s=>`In welcher Stadt spielt ${s}?`,qCityPro:n=>`Wo sind die ${n} zu Hause?`,exCity:(n,v,p)=>`Die ${n} spielen ${v} in ${p}.`,qVenue:v=>`Wer spielt ${v}?`,exVenue:(v,ns)=>`${/Arena$/.test(v)?"Die":"Das"} ${v} ist die Heimat der ${listDE(ns)}.`,
 qConfCFB:s=>`In welcher Conference spielt ${s}?`,qDivPro:n=>`In welcher Division spielen die ${n}?`,exConfCFB:(s,d)=>`${s} spielt in der ${d}.`,exDivPro:(n,d,c)=>`Die ${n} gehören zur ${d} (${c}).`,
 tfVenue:(n,v)=>`Die ${n} tragen ihre Heimspiele ${v} aus.`,tfVenueEx:(n,v,p)=>`Die ${n} spielen ${v} (${p}).`,tfFirstCFB:(s,y)=>`${s} spielt seit ${y} Football.`,tfFirstCFBEx:(s,y)=>`Die erste Saison von ${s} war ${y}.`,tfFounded:(n,y)=>`Die ${n} wurden ${y} gegründet.`,tfFoundedEx:(n,y)=>`Gründungsjahr der ${n}: ${y}.`,
 tfTitles:(n,p)=>`Die ${n} haben ${p} gewonnen.`,tfTitlesEx:(n,p,l)=>`Die ${n} haben ${p} gewonnen${l?`, zuletzt ${l}`:""}.`,tfDiv:(n,d)=>`Die ${n} spielen in der ${d}.`,
 tfHomeCFB:(s,m)=>`${s} ist in ${m} zu Hause.`,tfHomeCFBEx:(n,p)=>`Die ${n} spielen in ${p}.`,tfHome:(n,m)=>`Die ${n} sind in ${m} zu Hause.`,tfHomeEx:(k,n,m)=>`Die ${k} sind die ${n} aus ${m}.`,
 statement:"Aussage",true:"Wahr",false:"Falsch",stmtIs:b=>`Die Aussage ist ${b?"wahr":"falsch"}.`,trueLow:"wahr",falseLow:"falsch",
 card:"Karte",known:"Gewusst",frontLogo:"Vorderseite: Logo",frontName:"Vorderseite: Name",onlyNew:"Nur ungelernte",allLearned:"In dieser Auswahl hast du schon alle Teams gelernt.",showAllCards:"Alle Karten zeigen",deckDone:"Stapel durch",deckDoneText:"gewusst. Die übrigen Karten kommen in der nächsten Runde zuerst.",newDeck:"Neuer Stapel",whoIsIt:"Wer ist das? Tippen zum Umdrehen",cityVenueDiv:"Stadt, Stadion, Division? Tippen zum Umdrehen",flipCard:"Karte umdrehen",practiceAgain:"Nochmal üben",cardKeys:"Tastatur: Leertaste dreht, ← nochmal, → gewusst",
 tapMap:"Tippe auf die Karte, wo das Team seine Heimspiele austrägt.",kmOff:(k,p)=>`${k} km daneben · +${p} Punkte`,ofPossible:n=>`von ${n} möglichen Punkten`,newRecord:"Neuer Rekord!",recordN:n=>`Rekord: ${n}`,exploreMap:"Karte erkunden",
 assigned:"Zugeordnet",allAssigned:"Alle Teams zugeordnet.",check:"Prüfen",nOfMRight:(a,b)=>`${a} von ${b} richtig`,allGroupsRight:"Alles richtig zugeordnet.",redWrong:"Rot markierte Teams gehören woandershin.",
 confSortHint:"Je fünf Teams aus drei zufälligen Conferences. Tippe ein Team an und dann die passende Conference.",divSortHint:"Tippe ein Team an und dann die passende Division. Ein Team in einer Division antippen schickt es zurück.",
 moves:"Züge",pairs:"Paare",memoryHint:"Finde zu jedem Logo die Stadt, in der das Team zu Hause ist.",memDone:(m,s)=>`Geschafft in ${m} Zügen und ${s} Sekunden`,newGame:"Neues Spiel",
 sixtySec:"60 Sekunden",timeIntro:"Erkenne so viele Logos wie möglich. Jede falsche Antwort kostet 3 Sekunden. Tasten 1–4 funktionieren auch.",startChallenge:"Challenge starten",timeUp:"Zeit abgelaufen",again:"Nochmal",
 m_aufzaehlen:"Alle aufzählen",md_aufzaehlen:"Nenne aus dem Kopf alle Teams einer Liga oder Conference. Getippte Treffer werden sofort eingetragen.",mt_aufzaehlen:"Gedächtnis",
 profile:"Steckbrief",theTeam:n=>`Die ${n}`,didYouKnow:"Wusstest du?",streak:"Serie",
 viewMode:"Ansicht",viewList:"Liste",viewMap:"Karte",dotsLabel:"Punkte auf der Karte",dotsAll:"Alle Orte",dotsFound:"Nur Treffer",hideFound:"Treffer erst am Ende zeigen",hideFoundHint:"Gefundene Teams bleiben verdeckt, bis du fertig bist oder aufgibst",close:"Schließen",coverNames:"Namen im Logo abdecken",coverHint:"Verdeckt Teamnamen, die im Logo geschrieben stehen",answerMode:"Antwortmodus",modeChoice:"Auswahl",modeType:"Eintippen",
 phTeam:"Teamnamen eintippen …",phCity:"Stadt eintippen …",phDiv:"Division eintippen …",phConf:"Conference eintippen …",
 reveal:"Auflösen",skip:"Überspringen",notRecognized:"Kein Team erkannt – prüfe die Schreibweise.",notRecognizedTxt:"Das passt nicht – versuch es noch einmal oder lass auflösen.",
 beMorePrecise:"Mehrdeutig – bitte genauer, zum Beispiel mit Stadt oder Hochschule.",typoOk:"Kleiner Tippfehler, zählt trotzdem.",typoFix:n=>`Kleiner Tippfehler – richtig geschrieben: ${n}.`,
 youTyped:n=>`Getippt: ${n}.`,revealed:"Aufgelöst.",typeKeys:"Enter prüft · Esc löst auf",
 timeIntroType:"Erkenne so viele Logos wie möglich und tippe den Teamnamen. Enter prüft, Esc überspringt. Jede falsche Antwort kostet 3 Sekunden.",
 enumEyebrow:"Aus dem Kopf",enumPh:"Team eintippen …",enumHint:"Teamname, Spitzname oder Hochschule – eindeutige Namen werden sofort eingetragen, sonst mit Enter bestätigen. Kleine Tippfehler sind erlaubt.",
 found:"Gefunden",giveUp:"Aufgeben",restart:"Neu starten",alreadyFound:n=>`${n} hast du schon.`,pressEnter:n=>`Enter für ${n}`,
 enumAll:"Alle gefunden!",enumResult:(f,n,t)=>`${f} von ${n} in ${t}`,enumBest:(f,t)=>`Bestwert: ${f} · ${t}`,missingTeams:"Nicht gefunden",wholeLeague:"Ganze Liga",allConfs:"Alle Conferences",
 resetProgress:"Fortschritt zurücksetzen",resetSure:"Wirklich alles löschen?",resetYes:"Ja, zurücksetzen",cancel:"Abbrechen",resetDone:"Fortschritt zurückgesetzt"
},
en:{
 nav_start:"Home",nav_teams:"Teams",nav_map:"Map",nav_learn:"Learn",brandSub:"NFL · NBA · MLB · College · 230 Teams",themeToggle:"Toggle light/dark",switchLang:"Auf Deutsch wechseln",
 footer:"Learning app for the NFL, NBA, MLB and college football · As of November 2026 · Logos are trademarks of their teams and leagues.",
 copied:l=>`${l} copied`,selected:l=>`${l} selected – press Ctrl+C / ⌘+C to copy`,ontario:"Ontario (Canada)",
 chooseLeague:"Choose league",allLeagues:"All leagues",allShort:"All",learned:"Learned",learnedLow:"learned",firstSeason:"First season",founded:"Founded",
 title_NFL:"Super Bowls",title_NBA:"NBA titles",title_MLB:"World Series",title_CFB:"Nat'l titles",
 titlePhrase_NFL:n=>n===0?"no Super Bowl yet":n===1?"one Super Bowl":`${n} Super Bowls`,
 titlePhrase_NBA:n=>n===0?"no NBA title yet":n===1?"one NBA title":`${n} NBA titles`,
 titlePhrase_MLB:n=>n===0?"no World Series yet":n===1?"one World Series":`${n} World Series`,
 titlePhrase_CFB:n=>n===0?"no national title yet":n===1?"one national title":`${n} national titles`,
 m_karteikarten:"Flashcards",md_karteikarten:"See the logo, flip the card, remember the facts.",mt_karteikarten:"Learn",
 m_logo:"Logo Quiz",md_logo:"Which team does this logo belong to?",mt_logo:"Quiz",
 m_stadt:"City & Venue",md_stadt:"Match cities, venues and divisions.",mt_stadt:"Quiz",
 m_kartenquiz:"Map Quiz",md_kartenquiz:"Tap the map where the team plays.",mt_kartenquiz:"Geography",
 m_division:"Sort Divisions",md_division:"Sort teams into their divisions (college: conferences).",mt_division:"Puzzle",
 m_memory:"Memory",md_memory:"Match each logo with its city.",mt_memory:"Game",
 m_zeit:"Time Challenge",md_zeit:"60 seconds: name as many logos as you can.",mt_zeit:"High score",
 m_wahrfalsch:"True or False",md_wahrfalsch:"Is the statement about the team correct?",mt_wahrfalsch:"Quiz",
 pat_diagonal:"Diagonal",pat_field:"Field",pat_pinstripe:"Pinstripes",pat_hardwood:"Hardwood",pat_stars:"Stars",pat_mesh:"Mesh",pat_plaid:"Plaid",pat_split:"Split",pat_chevron:"Chevron",pat_lights:"Floodlights",
 lgSub_NFL:"National Football League · 2 conferences, 8 divisions",lgSub_NBA:"National Basketball Association · 2 conferences, 6 divisions",lgSub_MLB:"Major League Baseball · 2 leagues, 6 divisions",lgSub_CFB:"Division I FBS · 10 conferences and 2 independents",
 heroEyebrow:"Learning app · US sports",heroLeagues:"4 leagues.",heroScouted:"Fully scouted.",
 heroLede:"Get to know every team in the NFL, NBA, MLB and FBS college football: logos, cities, venues, divisions and the stories behind them. With team profiles, an interactive map and nine learning modes – pick answers or type them yourself.",
 learnNow:"Start learning",toEnum:"Name them all",toMap:"Open the map",
 teamOfDay:"Team of the day",yourRecord:"Your progress",details:"Details",answers:"Answers",accuracy:"Accuracy",correct:"Correct",
 learnedHint:"A team counts as learned once you've answered it correctly three more times than wrong. Progress is stored only in this browser.",
 nineModes:"Nine learning modes",chooseTraining:"Pick your training",allModes:"All modes",
 allProfiles:"All team profiles",searchTeams:"Search team, city or venue",search:"Search",sorting:"Sort order",byDivision:"By division",noTeam:"No team found. Try a city or team name.",
 mapEyebrow:"Interactive map",mapTitle:"Where the teams play",mapHelp:"Click a logo for a quick profile, or a state to zoom in and list its teams. Drag to pan; use the mouse wheel or plus/minus to zoom.",
 zoomNE:"Zoom to Northeast",mapAria:"Map of the USA with team locations",zoomIn:"Zoom in",zoomOut:"Zoom out",zoomReset:"Reset view",
 venue:"Venue",stadium:"Stadium",place:"Location",lastShort:"last",record:"Record",highscore:"Best",openProfile:"Open profile",state:"State",noTeamHere:"No team of the selected league plays here.",overview:"Overview",mostTeams:"Most teams",mostTeamsHint:"States with the most teams of the selected league. Tap one.",
 secHistory:"History",secSuccess:"Titles & legends",secArena:"Arena & fans",secBallpark:"Ballpark & fans",secStadium:"Stadium & fans",
 path:"Breadcrumb",patternBtn:"Change banner pattern",prevTeam:"Previous team",nextTeam:"Next team",lastTitle:"Last title",capacity:"Capacity",
 learnedCheck:"Learned ✓",markLearned:"Mark as learned",practiceCards:"Practice flashcards",moreInConf:c=>`More ${c} teams`,rivalsIn:d=>`${d} rivals`,
 city:"City",seats:n=>`approx. ${n} seats`,league:"League",level:"Level",teamColors:"Team colors",copyColor:c=>`Copy color ${c}`,copyHex:"Copy HEX",copyAll:"Copy all",wordmark:"Wordmark",showOnMap:"Show on map",nColors:n=>`${n} colors`,
 capAria:n=>`${n} baseball cap with cap logo`,onTheCap:"On the cap",capText:n=>`This is how the ${n} wear their logo on the cap. Cap color`,
 resetProgress:"Reset progress",resetSure:"Really delete everything?",resetYes:"Yes, reset",cancel:"Cancel",localOnly:"All learning data stays in this browser.",resetDone:"Progress reset",
 learnModes:"Learning modes",learnHubLede:"Pick a league. All modes use this selection.",recordFor:(l,n)=>`Best (${l}): ${n}`,
 question:"Question",points:"Points",right:"Correct!",wrong:"Not quite.",next:"Next",results:"Results",final:"Final score",newRound:"New round",otherModes:"Other modes",perfect:"Perfect round!",strong:"Strong effort.",keepGoing:"Keep practicing, you'll get there!",
 qWhichTeam:"Which team is this?",exLogo:(n,m,d)=>`That's the ${n} from ${m} (${d}).`,mixed:"Mixed",qType:"Question type",
 qCityCFB:s=>`Which city is ${s} in?`,qCityPro:n=>`Where do the ${n} play?`,exCity:(n,v,p)=>`The ${n} play ${v} in ${p}.`,qVenue:v=>`Who plays ${v}?`,exVenue:(v,ns)=>`${v} is home to the ${listEN(ns)}.`,
 qConfCFB:s=>`Which conference is ${s} in?`,qDivPro:n=>`Which division are the ${n} in?`,exConfCFB:(s,d)=>`${s} plays in the ${d}.`,exDivPro:(n,d,c)=>`The ${n} belong to the ${d} (${c}).`,
 tfVenue:(n,v)=>`The ${n} play their home games ${v}.`,tfVenueEx:(n,v,p)=>`The ${n} play ${v} (${p}).`,tfFirstCFB:(s,y)=>`${s} has played football since ${y}.`,tfFirstCFBEx:(s,y)=>`${s}'s first season was ${y}.`,tfFounded:(n,y)=>`The ${n} were founded in ${y}.`,tfFoundedEx:(n,y)=>`The ${n} were founded in ${y}.`,
 tfTitles:(n,p)=>`The ${n} have won ${p}.`,tfTitlesEx:(n,p,l)=>`The ${n} have won ${p}${l?`, most recently in ${l}`:""}.`,tfDiv:(n,d)=>`The ${n} play in the ${d}.`,
 tfHomeCFB:(s,m)=>`${s} is based in ${m}.`,tfHomeCFBEx:(n,p)=>`The ${n} play in ${p}.`,tfHome:(n,m)=>`The ${n} are based in ${m}.`,tfHomeEx:(k,n,m)=>`The ${k} are the ${n} from ${m}.`,
 statement:"Statement",true:"True",false:"False",stmtIs:b=>`The statement is ${b?"true":"false"}.`,trueLow:"true",falseLow:"false",
 card:"Card",known:"Got it",frontLogo:"Front: logo",frontName:"Front: name",onlyNew:"Only unlearned",allLearned:"You have already learned every team in this selection.",showAllCards:"Show all cards",deckDone:"Deck finished",deckDoneText:"known. The remaining cards come first next round.",newDeck:"New deck",whoIsIt:"Who is it? Tap to flip",cityVenueDiv:"City, venue, division? Tap to flip",flipCard:"Flip card",practiceAgain:"Practice again",cardKeys:"Keyboard: space flips, ← again, → got it",
 tapMap:"Tap the map where the team plays its home games.",kmOff:(k,p)=>`${k} km off · +${p} points`,ofPossible:n=>`out of ${n} possible points`,newRecord:"New record!",recordN:n=>`Best: ${n}`,exploreMap:"Explore the map",
 assigned:"Placed",allAssigned:"All teams placed.",check:"Check",nOfMRight:(a,b)=>`${a} of ${b} correct`,allGroupsRight:"Everything is in the right place.",redWrong:"Teams marked red belong elsewhere.",
 confSortHint:"Five teams each from three random conferences. Tap a team, then the matching conference.",divSortHint:"Tap a team, then the matching division. Tapping a placed team sends it back.",
 moves:"Moves",pairs:"Pairs",memoryHint:"Match each logo with the team's home city.",memDone:(m,s)=>`Done in ${m} moves and ${s} seconds`,newGame:"New game",
 sixtySec:"60 seconds",timeIntro:"Name as many logos as you can. Each wrong answer costs 3 seconds. Keys 1–4 work too.",startChallenge:"Start challenge",timeUp:"Time's up",again:"Play again",
 m_aufzaehlen:"Name Them All",md_aufzaehlen:"Name every team of a league or conference from memory. Typed hits are filled in instantly.",mt_aufzaehlen:"Memory",
 profile:"Profile",theTeam:n=>`The ${n}`,didYouKnow:"Did you know?",streak:"Streak",
 viewMode:"View",viewList:"List",viewMap:"Map",dotsLabel:"Dots on the map",dotsAll:"All locations",dotsFound:"Hits only",hideFound:"Reveal hits only at the end",hideFoundHint:"Found teams stay hidden until you finish or give up",close:"Close",coverNames:"Cover names in logos",coverHint:"Hides team names written inside the logo",answerMode:"Answer mode",modeChoice:"Choices",modeType:"Type",
 phTeam:"Type the team name …",phCity:"Type the city …",phDiv:"Type the division …",phConf:"Type the conference …",
 reveal:"Show answer",skip:"Skip",notRecognized:"No team recognised – check the spelling.",notRecognizedTxt:"That doesn't match – try again or show the answer.",
 beMorePrecise:"Ambiguous – be more specific, e.g. add the city or school.",typoOk:"Small typo, still counts.",typoFix:n=>`Small typo – correct spelling: ${n}.`,
 youTyped:n=>`You typed: ${n}.`,revealed:"Answer shown.",typeKeys:"Enter checks · Esc shows the answer",
 timeIntroType:"Name as many logos as you can by typing the team. Enter checks, Esc skips. Each wrong answer costs 3 seconds.",
 enumEyebrow:"From memory",enumPh:"Type a team …",enumHint:"Team name, nickname or school – unique names are filled in instantly, otherwise press Enter. Small typos are fine.",
 found:"Found",giveUp:"Give up",restart:"Restart",alreadyFound:n=>`You already have the ${n}.`,pressEnter:n=>`Enter for ${n}`,
 enumAll:"All found!",enumResult:(f,n,t)=>`${f} of ${n} in ${t}`,enumBest:(f,t)=>`Best: ${f} · ${t}`,missingTeams:"Missed",wholeLeague:"Whole league",allConfs:"All conferences",
 resetProgress:"Reset progress",resetSure:"Really delete everything?",resetYes:"Yes, reset",cancel:"Cancel",resetDone:"Progress reset"
}};

/* ================= helpers ================= */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.random()*a.length|0];
const LEAGUES=["NFL","NBA","MLB","CFB"];
const isCFB=t=>t.lg==="CFB";
const BY={};TEAMS.forEach(t=>BY[t.id]=t);

/* ================= storage ================= */
const KEY="btp-v1";
let S={prog:{},best:{},answered:0,correct:0,lg:"ALL",theme:null,lang:null,input:"choice",cover:false};
try{const raw=localStorage.getItem(KEY);if(raw){const o=JSON.parse(raw);delete o.st;S=Object.assign(S,o)}}catch(e){}
if(!S.lang){try{S.lang=(navigator.language||"de").toLowerCase().startsWith("de")?"de":"en"}catch(e){S.lang="de"}}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const learned=id=>(S.prog[id]||0)>=3;
let CUR_MODE=null;
function bump(id,ok){
  S.answered++;if(ok)S.correct++;const v=S.prog[id]||0;S.prog[id]=ok?Math.min(5,v+1):Math.max(0,v-1);
  save();
}
const pool=(lg=S.lg)=>lg==="ALL"?TEAMS.slice():TEAMS.filter(t=>t.lg===lg);

/* ================= i18n ================= */
const tr=(k,...a)=>{const d=STR[S.lang]||STR.de;let v=d[k];if(v===undefined)v=STR.de[k];if(v===undefined)return k;return typeof v==="function"?v(...a):v};
const fmt=(n,d)=>n==null||n===""?"–":Number(n).toLocaleString(S.lang==="en"?"en-US":"de-DE",d!=null?{minimumFractionDigits:d,maximumFractionDigits:d}:{});
const LBL=lg=>lg==="CFB"?"College":lg;
const TX=t=>S.lang==="en"&&t.text_en?t.text_en:t.text;
const FX=t=>S.lang==="en"&&t.facts_en?t.facts_en:t.facts;

/* logos -> blob URLs */
const URLS={};
for(const [k,v] of Object.entries(LOGOS)){
  try{const m=v.match(/^data:([^;]+);base64,(.*)$/);const bin=atob(m[2]);const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);URLS[k]=URL.createObjectURL(new Blob([u],{type:m[1]}))}catch(e){URLS[k]=v}
}
const L1=t=>URLS[t.logo];
/* logo with optional "name covered" redaction (shapes in a 0–100 square) */
const COVER_MODES=["logo","zeit","karteikarten","memory"];
const hasCover=t=>!!COVER[t.id];
function arcPath(cx,cy,r,a0,a1){const span=((a1-a0)%360+360)%360,R=d=>d*Math.PI/180,P=d=>[cx+r*Math.sin(R(d)),cy-r*Math.cos(R(d))];const [x0,y0]=P(a0),[x1,y1]=P(a0+span);return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 ${span>180?1:0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`}
function coverShapes(list){return list.map(s=>s[0]==="r"?`<rect x="${s[1]}" y="${s[2]}" width="${s[3]}" height="${s[4]}" rx="2"/>`:s[0]==="a"?`<path d="${arcPath(s[1],s[2],s[3],s[5],s[6])}" fill="none" stroke-width="${s[4]}" stroke-linecap="round"/>`:`<polygon points="${s.slice(1).join(" ")}"/>`).join("")}
function logoEl(t,cls="",alt="Logo",force){
  const on=force!==undefined?force:(S.cover&&COVER_MODES.includes(CUR_MODE));
  if(on&&COVER[t.id])return `<svg class="${cls} lgc" data-tid="${t.id}" data-cls="${cls}" viewBox="0 0 100 100" role="img" aria-label="${esc(alt)}"><image href="${L1(t)}" width="100" height="100" preserveAspectRatio="xMidYMid meet"/><g class="redact">${coverShapes(COVER[t.id])}</g></svg>`;
  return `<img class="${cls}" data-tid="${t.id}" data-cls="${cls}" src="${L1(t)}" alt="${esc(alt)}">`;
}
const L2=t=>t.logo2?URLS[t.logo2]:null;
const LL=lg=>URLS[LEAGUE_LOGOS[lg]];

const MULTI=["Trail Blazers","Red Sox","White Sox","Blue Jays"];
const nick=t=>isCFB(t)?t.mascot:t.name==="Athletics"?"Athletics":(MULTI.find(m=>t.name.endsWith(m))||t.name.split(" ").pop());
const confLabel=t=>isCFB(t)?"Division I FBS":t.lg==="NFL"?t.conf:t.lg==="NBA"?(t.conf==="East"?"Eastern Conference":"Western Conference"):(t.conf==="AL"?"American League":"National League");
const divLabel=t=>isCFB(t)?(t.conf==="FBS Independent"?"FBS Independents":t.conf):t.lg==="NBA"?`${t.div} Division`:`${t.conf} ${t.div}`;
const foundedLabel=t=>isCFB(t)?tr("firstSeason"):tr("founded");
const groupWord=t=>isCFB(t)?"Conference":"Division";
const titleName=lg=>tr("title_"+lg);
const titlePhrase=(lg,n)=>tr("titlePhrase_"+lg,n);
function ink(hex){const h=hex.replace("#","");const r=parseInt(h.substr(0,2),16)/255,g=parseInt(h.substr(2,2),16)/255,b=parseInt(h.substr(4,2),16)/255;const f=c=>c<=.03928?c/12.92:Math.pow((c+.055)/1.055,2.4);const L=.2126*f(r)+.7152*f(g)+.0722*f(b);return L>.45?"#0C1526":"#FFFFFF"}
const im=v=>S.lang==="en"?"at "+v:(/Arena$/.test(v)?"in der ":"im ")+v;
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)).join(", ");
let toastT=null;
function toast(msg,hex){const el=$("#toast");el.innerHTML=(hex?`<i style="background:${hex}"></i>`:"")+esc(msg);el.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove("on"),1800)}
function copyText(txt,label,input){
  const hex=/^#[0-9A-F]{6}$/i.test(txt)?txt:null;
  const fallback=()=>{if(input){input.focus();input.select()}let ok=false;try{ok=document.execCommand("copy")}catch(e){}toast(ok?tr("copied",label):tr("selected",label),hex)};
  try{navigator.clipboard.writeText(txt).then(()=>toast(tr("copied",label),hex),fallback)}catch(e){fallback()}
}
const stateOf=t=>t.place.split(", ").pop();
const STATES={AL:"Alabama",AK:"Alaska",AZ:"Arizona",AR:"Arkansas",CA:"California",CO:"Colorado",CT:"Connecticut",DE:"Delaware",FL:"Florida",GA:"Georgia",HI:"Hawaii",ID:"Idaho",IL:"Illinois",IN:"Indiana",IA:"Iowa",KS:"Kansas",KY:"Kentucky",LA:"Louisiana",ME:"Maine",MD:"Maryland",MA:"Massachusetts",MI:"Michigan",MN:"Minnesota",MS:"Mississippi",MO:"Missouri",MT:"Montana",NE:"Nebraska",NV:"Nevada",NH:"New Hampshire",NJ:"New Jersey",NM:"New Mexico",NY:"New York",NC:"North Carolina",ND:"North Dakota",OH:"Ohio",OK:"Oklahoma",OR:"Oregon",PA:"Pennsylvania",RI:"Rhode Island",SC:"South Carolina",SD:"South Dakota",TN:"Tennessee",TX:"Texas",UT:"Utah",VT:"Vermont",VA:"Virginia",WA:"Washington",WV:"West Virginia",WI:"Wisconsin",WY:"Wyoming","D.C.":"District of Columbia",ON:"Ontario"};
const stateName=t=>STATES[stateOf(t)]||stateOf(t);
const stateLabel=t=>stateOf(t)==="ON"?tr("ontario"):stateName(t);

/* theme + language */
function applyTheme(){if(S.theme)document.documentElement.setAttribute("data-theme",S.theme);else document.documentElement.removeAttribute("data-theme")}
applyTheme();
$("#themeBtn").addEventListener("click",()=>{const dark=S.theme?S.theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches;S.theme=dark?"light":"dark";save();applyTheme()});
function applyLang(){
  document.documentElement.lang=S.lang;
  $$("[data-i18n]").forEach(el=>{el.textContent=tr(el.dataset.i18n)});
  $$("[data-i18n-aria]").forEach(el=>{el.setAttribute("aria-label",tr(el.dataset.i18nAria))});
  const b=$("#langBtn");if(b){b.textContent=S.lang==="de"?"EN":"DE";b.setAttribute("aria-label",tr("switchLang"))}
}
$("#langBtn").addEventListener("click",()=>{S.lang=S.lang==="de"?"en":"de";save();applyLang();route()});

/* ================= icons ================= */
const I={
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.4l-6.1 3.5 1.5-6.8L2.2 9.5l6.9-.7z"/></svg>',
 cards:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 012 2v12"/></svg>',
 logo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
 city:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M5 21V9l5-3v15M10 21V4l9 4v13M13 10h3M13 14h3M13 18h3"/></svg>',
 pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
 sort:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="7" height="7" rx="1"/><rect x="14" y="4" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 17.5h7M17.5 14v7"/></svg>',
 mem:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/></svg>',
 clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/></svg>',
 tf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12l4 4 8-9"/><path d="M14 15l6 6M20 15l-6 6"/></svg>',
 list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6h12M9 12h12M9 18h12"/><path d="M3.5 6l1 1 2-2M3.5 12l1 1 2-2"/><circle cx="5" cy="18" r="1.3"/></svg>',
 fact:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.4l-6.1 3.5 1.5-6.8L2.2 9.5l6.9-.7z"/></svg>'
};
const MODE_IDS=[["karteikarten","cards"],["logo","logo"],["stadt","city"],["kartenquiz","pin"],["division","sort"],["memory","mem"],["zeit","clock"],["wahrfalsch","tf"],["aufzaehlen","list"]];
const MODES=()=>MODE_IDS.map(([id,ic])=>({id,ic:I[ic],name:tr("m_"+id),desc:tr("md_"+id),tag:tr("mt_"+id)}));
const modeOf=id=>MODES().find(m=>m.id===id);

/* ================= banner patterns ================= */
const PATTERNS=["diagonal","field","pinstripe","hardwood","stars","mesh","plaid","split","chevron","lights"];
const AUTO_SETS={NFL:["field","split","chevron","lights"],NBA:["hardwood","mesh","diagonal","lights"],MLB:["pinstripe","stars","split","diagonal"],CFB:["plaid","chevron","field","stars"]};
const hashStr=x=>{let h=0;for(const ch of x)h=(h*31+ch.charCodeAt(0))|0;return Math.abs(h)};
const autoPattern=t=>{const set=AUTO_SETS[t.lg];return set[hashStr(t.id)%set.length]};
const patternOf=t=>!S.pattern||S.pattern==="auto"?autoPattern(t):S.pattern;
const patternName=k=>tr("pat_"+k);
const hexRgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)).join(",");
const svgURI=svg=>`url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
function bannerStyle(t,kind=patternOf(t)){
  const c1=t.colors[0],lite=ink(c1)!=="#FFFFFF",w=lite?"0,0,0":"255,255,255";
  let c2=t.colors.find((c,i)=>i>0&&c.toUpperCase()!==c1.toUpperCase())||(lite?"#000000":"#FFFFFF");
  const W=a=>`rgba(${w},${a})`,C2=a=>`rgba(${hexRgb(c2)},${a})`;
  let img="",size="",pos="",rep="";
  switch(kind){
    case "field": img=[`linear-gradient(90deg,${W(.2)} 0 2px,transparent 2px)`,`linear-gradient(90deg,${W(.16)} 0 1px,transparent 1px)`,`linear-gradient(90deg,${W(.16)} 0 1px,transparent 1px)`,`repeating-linear-gradient(90deg,rgba(0,0,0,.07) 0 45px,transparent 45px 90px)`].join(",");size="90px 100%,18px 12px,18px 12px,auto";pos="0 0,0 26%,0 74%,0 0";rep="repeat-x,repeat-x,repeat-x,repeat";break;
    case "pinstripe": img=`repeating-linear-gradient(90deg,${W(.26)} 0 1.5px,transparent 1.5px 18px)`;break;
    case "hardwood": img=[`radial-gradient(circle at 100% 50%,transparent 0 170px,${W(.28)} 170px 173px,transparent 173px)`,`radial-gradient(circle at 100% 50%,transparent 0 60px,${W(.22)} 60px 62px,transparent 62px)`,`repeating-linear-gradient(90deg,rgba(0,0,0,.09) 0 1px,transparent 1px 34px)`,`repeating-linear-gradient(90deg,${W(.04)} 0 34px,transparent 34px 68px)`,`repeating-linear-gradient(0deg,rgba(0,0,0,.07) 0 1px,transparent 1px 110px)`].join(",");break;
    case "stars": {const st="M0,-6 L1.76,-2.43 5.71,-1.85 2.85,0.93 3.53,4.85 0,3 -3.53,4.85 -2.85,0.93 -5.71,-1.85 -1.76,-2.43Z";
      img=svgURI(`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><g fill="rgba(${w},0.16)"><path transform="translate(16 16)" d="${st}"/><path transform="translate(48 48)" d="${st}"/></g></svg>`);size="64px 64px";break;}
    case "mesh": img=svgURI(`<svg xmlns="http://www.w3.org/2000/svg" width="28" height="48"><path d="M14 0 L28 8 L28 24 L14 32 L0 24 L0 8Z M14 32 L14 48 M0 8 L0 0 M28 8 L28 0" fill="none" stroke="rgba(${w},0.13)" stroke-width="1.5"/></svg>`);size="28px 48px";break;
    case "plaid": img=[`repeating-linear-gradient(0deg,${C2(.22)} 0 12px,transparent 12px 44px)`,`repeating-linear-gradient(90deg,${C2(.22)} 0 12px,transparent 12px 44px)`,`repeating-linear-gradient(0deg,${W(.08)} 0 2px,transparent 2px 22px)`,`repeating-linear-gradient(90deg,${W(.08)} 0 2px,transparent 2px 22px)`].join(",");break;
    case "split": img=`linear-gradient(108deg,transparent 0 60%,${c2} 60% 62.5%,rgba(0,0,0,.24) 62.5% 100%)`;break;
    case "chevron": img=svgURI(`<svg xmlns="http://www.w3.org/2000/svg" width="44" height="26"><path d="M-2 22 L22 4 L46 22" fill="none" stroke="rgba(${w},0.13)" stroke-width="6"/></svg>`);size="44px 26px";break;
    case "lights": img=[`radial-gradient(ellipse 45% 70% at 12% -10%,rgba(255,255,255,.34),transparent 70%)`,`radial-gradient(ellipse 40% 65% at 88% -10%,rgba(255,255,255,.26),transparent 70%)`,`linear-gradient(180deg,transparent 55%,rgba(0,0,0,.28))`].join(",");break;
    default: img=`repeating-linear-gradient(135deg,${W(.07)} 0 14px,transparent 14px 28px)`;
  }
  return `background-color:${c1};background-image:${img};${size?`background-size:${size};`:""}${pos?`background-position:${pos};`:""}${rep?`background-repeat:${rep};`:""}--hi-ink:${ink(c1)}`;
}

/* ================= router ================= */
const app=$("#app");
let cleanup=null;
function setCleanup(fn){if(cleanup){try{cleanup()}catch(e){}}cleanup=fn}
function route(){
  if(cleanup){try{cleanup()}catch(e){}cleanup=null}
  CUR_MODE=null;
  const h=(location.hash||"#start").slice(1);
  let nav="start";
  if(h.startsWith("team-")&&BY[h.slice(5)]){renderTeam(BY[h.slice(5)]);nav="teams"}
  else if(h==="teams"){renderTeams();nav="teams"}
  else if(h==="karte"){renderMap();nav="karte"}
  else if(h==="lernen"){renderLearn();nav="lernen"}
  else if(h.startsWith("m-")&&MODE_IDS.find(m=>m[0]===h.slice(2))){renderMode(h.slice(2));nav="lernen"}
  else renderHome();
  $$(".nav a").forEach(a=>{if(a.dataset.nav===nav)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",route);

/* shared bits */
function leagueChips(cur,withAll=true,only=LEAGUES){
  const opts=(withAll?["ALL"]:[]).concat(only);
  return `<div class="chips" role="group" aria-label="${esc(tr("chooseLeague"))}">${opts.map(o=>`<button type="button" class="chip" data-lg="${o}" aria-pressed="${o===cur}">${o==="ALL"?esc(tr("allLeagues")):`<img src="${LL(o)}" alt="">${LBL(o)}`}</button>`).join("")}</div>`;
}
function bindChips(root,fn){$$(".chip[data-lg]",root).forEach(b=>b.addEventListener("click",()=>{$$(".chip[data-lg]",root).forEach(x=>x.setAttribute("aria-pressed",x===b));fn(b.dataset.lg)}))}
function tile(t){
  return `<a class="tile card" href="#team-${t.id}"><span class="lg">${LBL(t.lg)}</span>${learned(t.id)?`<span class="dot-learned" title="${esc(tr("learned"))}">${I.check}</span>`:""}<img src="${L1(t)}" alt="" loading="lazy"><b>${esc(t.name)}</b><small>${esc(divLabel(t))}</small><span class="cbar">${t.colors.slice(0,3).map(c=>`<i style="background:${c}"></i>`).join("")}</span></a>`;
}

/* ================= HOME ================= */
function renderHome(){
  const day=Math.floor(Date.now()/864e5);const totd=TEAMS[(day*37)%TEAMS.length];
  const learnedN=TEAMS.filter(t=>learned(t.id)).length;
  const acc=S.answered?Math.round(S.correct/S.answered*100):0;
  const lgRow=lg=>{const ts=TEAMS.filter(t=>t.lg===lg);const n=ts.filter(t=>learned(t.id)).length;
    return `<a class="league-row card" href="#teams" data-golg="${lg}"><img src="${LL(lg)}" alt="${LBL(lg)} Logo"><div><b>${LBL(lg)}</b><small>${esc(tr("lgSub_"+lg))}</small><div class="bar"><i style="width:${n/ts.length*100}%"></i></div></div><div class="num">${n}/${ts.length}<small>${esc(tr("learnedLow"))}</small></div></a>`};
  app.innerHTML=`
  <section class="hero">
    <div>
      <div class="eyebrow">${esc(tr("heroEyebrow"))}</div>
      <h1>${TEAMS.length} Teams.<br>${esc(tr("heroLeagues"))}<br><em>${esc(tr("heroScouted"))}</em></h1>
      <p class="lede">${esc(tr("heroLede"))}</p>
      <div class="hero-cta"><a class="btn red" href="#lernen">${esc(tr("learnNow"))}</a><a class="btn ghost" href="#m-aufzaehlen">${esc(tr("toEnum"))}</a><a class="btn ghost" href="#karte">${esc(tr("toMap"))}</a></div>
    </div>
    <div class="league-stack">${LEAGUES.map(lgRow).join("")}</div>
  </section>
  <section class="home-grid">
    <div>
      <div class="sec-head"><div><div class="eyebrow">${esc(tr("teamOfDay"))}</div></div></div>
      <a class="totd card" href="#team-${totd.id}">
        <div class="swatch" style="${esc(bannerStyle(totd))}"><img src="${L1(totd)}" alt=""></div>
        <div class="body"><div class="eyebrow" style="color:var(--muted)">${LBL(totd.lg)} · ${esc(divLabel(totd))}</div><h3 style="margin-top:6px">${esc(totd.name)}</h3><p>${esc(TX(totd)[0])}</p></div>
      </a>
    </div>
    <div>
      <div class="sec-head"><div><div class="eyebrow">${esc(tr("yourRecord"))}</div></div></div>
      <div class="scoreboard">
        <div><div class="lbl">${esc(tr("learned"))}</div><div class="val">${learnedN}<small>/${TEAMS.length}</small></div></div>
        <div><div class="lbl">${esc(tr("answers"))}</div><div class="val">${fmt(S.answered)}</div></div>
        <div><div class="lbl">${esc(tr("accuracy"))}</div><div class="val">${acc}<small>%</small></div></div>
      </div>
      <p class="hint" style="margin:10px 0 0">${esc(tr("learnedHint"))}</p>
    </div>
  </section>
  <section style="margin-top:40px">
    <div class="sec-head"><div><div class="eyebrow">${esc(tr("nineModes"))}</div><h2 style="margin-top:6px">${esc(tr("chooseTraining"))}</h2></div><a class="btn ghost" href="#lernen">${esc(tr("allModes"))}</a></div>
    <div class="modes">${MODES().map(m=>`<a class="mode card" href="#m-${m.id}"><span class="tag">${esc(m.tag)}</span><span class="ic">${m.ic}</span><b>${esc(m.name)}</b><span>${esc(m.desc)}</span></a>`).join("")}</div>
  </section>`;
  $$("[data-golg]",app).forEach(a=>a.addEventListener("click",()=>{teamsState.lg=a.dataset.golg}));
}

/* ================= TEAMS ================= */
const teamsState={lg:"ALL",q:"",sort:"div"};
function renderTeams(){
  app.innerHTML=`
  <div class="sec-head"><div><div class="eyebrow">${esc(tr("allProfiles"))}</div><h2 style="margin-top:6px">Teams</h2></div></div>
  <div class="toolbar">${leagueChips(teamsState.lg)}<input class="input" id="tq" type="search" placeholder="${esc(tr("searchTeams"))}" value="${esc(teamsState.q)}" aria-label="${esc(tr("search"))}">
  <div class="chips" role="group" aria-label="${esc(tr("sorting"))}"><button type="button" class="chip" data-sort="div" aria-pressed="${teamsState.sort==="div"}">${esc(tr("byDivision"))}</button><button type="button" class="chip" data-sort="az" aria-pressed="${teamsState.sort==="az"}">A–Z</button></div></div>
  <div id="tlist"></div>`;
  const draw=()=>{
    const q=teamsState.q.trim().toLowerCase();
    let ts=pool(teamsState.lg).filter(t=>!q||[t.name,t.market,t.place,t.venue,t.abbr].join(" ").toLowerCase().includes(q));
    const box=$("#tlist");
    if(!ts.length){box.innerHTML=`<div class="empty card">${esc(tr("noTeam"))}</div>`;return}
    if(teamsState.sort==="az"){box.innerHTML=`<div class="tgrid">${ts.sort((a,b)=>a.name.localeCompare(b.name)).map(tile).join("")}</div>`;return}
    let html="";
    for(const lg of LEAGUES){const lt=ts.filter(t=>t.lg===lg);if(!lt.length)continue;
      const groups=[...new Set(lt.map(divLabel))];
      for(const g of groups){const gt=lt.filter(t=>divLabel(t)===g).sort((a,b)=>a.name.localeCompare(b.name));
        html+=`<div class="group-h"><img src="${LL(lg)}" alt="">${LBL(lg)} · ${esc(g)}</div><div class="tgrid">${gt.map(tile).join("")}</div>`}}
    box.innerHTML=html;
  };
  bindChips(app,lg=>{teamsState.lg=lg;draw()});
  $("#tq").addEventListener("input",e=>{teamsState.q=e.target.value;draw()});
  $$("[data-sort]",app).forEach(b=>b.addEventListener("click",()=>{teamsState.sort=b.dataset.sort;$$("[data-sort]",app).forEach(x=>x.setAttribute("aria-pressed",x===b));draw()}));
  draw();
}

/* ================= MAP CORE ================= */
function baseMap(opts={}){
  const hiState=opts.hiState;
  const I0=MAP.inset;return `<g class="neighbors"><path d="${MAP.neighbors}"/></g><rect class="inset" x="${I0.x}" y="${I0.y}" width="${I0.w}" height="${I0.h}" rx="6"/><text class="inset-l" x="${I0.x+10}" y="${I0.y+16}">HAWAII</text><g>${MAP.states.map(s=>`<path class="state${s.n===hiState?" sel":""}" data-st="${esc(s.n)}" d="${s.d}"/>`).join("")}</g>`;
}
function layoutMarkers(ts,k){
  const R=13*Math.min(1.8,Math.pow(k,.3))/k, gap=R*2.05;
  const pts=ts.map(t=>({t,x:t.x,y:t.y}));
  const groups=[];const used=new Set();
  for(let i=0;i<pts.length;i++){if(used.has(i))continue;const g=[i];used.add(i);
    for(let j=i+1;j<pts.length;j++){if(used.has(j))continue;if(g.some(a=>Math.hypot(pts[a].x-pts[j].x,pts[a].y-pts[j].y)<gap)){g.push(j);used.add(j)}}
    groups.push(g)}
  const out=[];
  for(const g of groups){
    if(g.length===1){out.push({t:pts[g[0]].t,x:pts[g[0]].x,y:pts[g[0]].y,ox:pts[g[0]].x,oy:pts[g[0]].y});continue}
    const cx=g.reduce((s,i)=>s+pts[i].x,0)/g.length,cy=g.reduce((s,i)=>s+pts[i].y,0)/g.length;
    const r=Math.max(gap*.75,(gap*g.length)/(2*Math.PI));
    g.sort((a,b)=>pts[a].t.lg.localeCompare(pts[b].t.lg)).forEach((i,n)=>{const a=-Math.PI/2+n*2*Math.PI/g.length;out.push({t:pts[i].t,x:cx+r*Math.cos(a),y:cy+r*Math.sin(a),ox:pts[i].x,oy:pts[i].y})});
  }
  return {out,R};
}
function markersSVG(ts,k,sel){
  const {out,R}=layoutMarkers(ts,k);
  const lines=out.filter(m=>Math.hypot(m.x-m.ox,m.y-m.oy)>1).map(m=>`<line x1="${m.ox}" y1="${m.oy}" x2="${m.x}" y2="${m.y}" stroke="var(--muted)" stroke-width="${1/k}" opacity=".6"/><circle cx="${m.ox}" cy="${m.oy}" r="${2.2/k}" fill="var(--muted)"/>`).join("");
  return lines+out.map(m=>`<g class="mk${sel===m.t.id?" on":""}" data-id="${m.t.id}" transform="translate(${m.x.toFixed(2)},${m.y.toFixed(2)})" tabindex="0" role="button" aria-label="${esc(m.t.name)}"><circle class="bg" r="${R}" stroke="${m.t.colors[0]}" style="stroke-width:${2.5/k}"/><image href="${L1(m.t)}" x="${-R*.72}" y="${-R*.72}" width="${R*1.44}" height="${R*1.44}"/></g>`).join("");
}

/* ================= MAP VIEW ================= */
const mapState={lg:"ALL",sel:null,state:null,vb:null};
function renderMap(){
  const full={x:0,y:0,w:MAP.W,h:MAP.H};
  let vb=mapState.vb||{...full};
  app.innerHTML=`
  <div class="sec-head"><div><div class="eyebrow">${esc(tr("mapEyebrow"))}</div><h2 style="margin-top:6px">${esc(tr("mapTitle"))}</h2><p>${esc(tr("mapHelp"))}</p></div></div>
  <div class="toolbar">${leagueChips(mapState.lg)}<button type="button" class="chip" id="zNE">${esc(tr("zoomNE"))}</button></div>
  <div class="map-layout">
    <div class="map-box card" id="mbox">
      <svg id="msvg" viewBox="${vb.x} ${vb.y} ${vb.w} ${vb.h}" role="img" aria-label="${esc(tr("mapAria"))}">${baseMap({hiState:mapState.state})}<g id="mk"></g></svg>
      <div class="map-ctrl"><button type="button" id="zin" aria-label="${esc(tr("zoomIn"))}">+</button><button type="button" id="zout" aria-label="${esc(tr("zoomOut"))}">−</button><button type="button" id="zrst" aria-label="${esc(tr("zoomReset"))}" style="font-size:14px">⟲</button></div>
      <div class="map-legend" id="mleg"></div>
      <div class="map-tip" id="mtip" hidden></div>
    </div>
    <aside class="panel card" id="mpanel" aria-live="polite"></aside>
  </div>`;
  const svg=$("#msvg"),mk=$("#mk"),tip=$("#mtip"),box=$("#mbox");
  const k=()=>MAP.W/vb.w;
  const setVB=()=>{svg.setAttribute("viewBox",`${vb.x} ${vb.y} ${vb.w} ${vb.h}`);mapState.vb={...vb};drawMk()};
  const drawMk=()=>{const ts=pool(mapState.lg);mk.innerHTML=markersSVG(ts,k(),mapState.sel);$("#mleg").textContent=`${ts.length} Teams · Zoom ${k().toFixed(1)}×`};
  const clampVB=()=>{vb.w=Math.min(MAP.W,Math.max(MAP.W/8,vb.w));vb.h=vb.w*MAP.H/MAP.W;vb.x=Math.min(MAP.W-vb.w,Math.max(0,vb.x));vb.y=Math.min(MAP.H-vb.h,Math.max(0,vb.y))};
  const zoomAt=(f,cx,cy)=>{const nw=vb.w/f;vb.x=cx-(cx-vb.x)*(nw/vb.w);vb.y=cy-(cy-vb.y)*(nw/vb.w);vb.w=nw;clampVB();setVB()};
  const toMap=(ev)=>{const r=svg.getBoundingClientRect();return [vb.x+(ev.clientX-r.left)/r.width*vb.w,vb.y+(ev.clientY-r.top)/r.height*vb.h]};
  let anim=null;
  const animateTo=(t,dur=520)=>{cancelAnimationFrame(anim);const from={...vb};vb={...t};clampVB();const tgt={...vb};vb={...from};
    if(matchMedia("(prefers-reduced-motion: reduce)").matches){vb=tgt;setVB();return}
    const t0=performance.now();const ease=x=>1-Math.pow(1-x,3);
    const step=now=>{const p=Math.min(1,(now-t0)/dur),e=ease(p);vb={x:from.x+(tgt.x-from.x)*e,y:from.y+(tgt.y-from.y)*e,w:from.w+(tgt.w-from.w)*e};vb.h=vb.w*MAP.H/MAP.W;setVB();if(p<1)anim=requestAnimationFrame(step)};
    anim=requestAnimationFrame(step)};
  const zoomBtn=f=>{const nw=vb.w/f;animateTo({x:vb.x+vb.w/2-nw/2,y:vb.y+vb.h/2-(nw*MAP.H/MAP.W)/2,w:nw},300)};
  $("#zin").onclick=()=>zoomBtn(1.5);
  $("#zout").onclick=()=>zoomBtn(1/1.5);
  $("#zrst").onclick=()=>animateTo({...full});
  $("#zNE").onclick=()=>animateTo({x:700,y:120,w:300});
  const zoomToState=n=>{const el=$$(".state",svg).find(s=>s.dataset.st===n);if(!el)return;const bb=el.getBBox();
    const w=Math.max(bb.width*1.6,bb.height*1.6*MAP.W/MAP.H,MAP.W/7);const h=w*MAP.H/MAP.W;
    animateTo({x:bb.x+bb.width/2-w/2,y:bb.y+bb.height/2-h/2,w})};
  let wAcc=0,wPt=null,wRaf=null;
  setCleanup(()=>{cancelAnimationFrame(anim);cancelAnimationFrame(wRaf)});
  svg.addEventListener("wheel",e=>{e.preventDefault();cancelAnimationFrame(anim);
    let d=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?400:1);d=Math.max(-50,Math.min(50,d));wAcc+=d;wPt=toMap(e);
    if(!wRaf)wRaf=requestAnimationFrame(()=>{zoomAt(Math.exp(-wAcc*0.0022),wPt[0],wPt[1]);wAcc=0;wRaf=null})},{passive:false});
  const ptrs=new Map();let start=null,moved=false,pinch=null;
  svg.addEventListener("pointerdown",e=>{ptrs.set(e.pointerId,e);moved=false;start={x:e.clientX,y:e.clientY,vb:{...vb}};if(ptrs.size===2){const [a,b]=[...ptrs.values()];pinch={d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),vb:{...vb}}}});
  svg.addEventListener("pointermove",e=>{
    if(!ptrs.has(e.pointerId)){hover(e);return}
    ptrs.set(e.pointerId,e);const r=svg.getBoundingClientRect();
    if(ptrs.size===2&&pinch){const [a,b]=[...ptrs.values()];const d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);const f=Math.pow(d/pinch.d,.8);const cx=pinch.vb.x+pinch.vb.w/2,cy=pinch.vb.y+pinch.vb.h/2;vb={...pinch.vb};const nw=vb.w/f;vb.x=cx-nw/2;vb.y=cy-(nw*MAP.H/MAP.W)/2;vb.w=nw;clampVB();setVB();moved=true;return}
    const dx=e.clientX-start.x,dy=e.clientY-start.y;if(Math.hypot(dx,dy)>4){moved=true;svg.classList.add("dragging");if(!svg.hasPointerCapture(e.pointerId))svg.setPointerCapture(e.pointerId)}
    if(moved){vb.x=start.vb.x-dx/r.width*vb.w;vb.y=start.vb.y-dy/r.height*vb.h;clampVB();svg.setAttribute("viewBox",`${vb.x} ${vb.y} ${vb.w} ${vb.h}`);mapState.vb={...vb}}
  });
  const end=e=>{ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=null;svg.classList.remove("dragging")};
  svg.addEventListener("pointerup",e=>{const wasMoved=moved;end(e);if(wasMoved)return;const g=e.target.closest(".mk");if(g){selectTeam(g.dataset.id);return}const st=e.target.closest(".state");if(st){selectState(st.dataset.st)}});
  svg.addEventListener("pointercancel",end);
  svg.addEventListener("pointerleave",()=>{tip.hidden=true});
  svg.addEventListener("keydown",e=>{const g=e.target.closest&&e.target.closest(".mk");if(g&&(e.key==="Enter"||e.key===" ")){e.preventDefault();selectTeam(g.dataset.id)}});
  function hover(e){const g=e.target.closest(".mk"),st=e.target.closest(".state");const br=box.getBoundingClientRect();
    if(g||st){tip.hidden=false;tip.textContent=g?BY[g.dataset.id].name:st.dataset.st;tip.style.left=(e.clientX-br.left)+"px";tip.style.top=(e.clientY-br.top)+"px"}else tip.hidden=true}
  function selectTeam(id){mapState.sel=id;mapState.state=null;$$(".state.sel",svg).forEach(s=>s.classList.remove("sel"));drawMk();panel()}
  function selectState(n){mapState.state=n;mapState.sel=null;$$(".state",svg).forEach(s=>s.classList.toggle("sel",s.dataset.st===n));drawMk();panel();zoomToState(n)}
  function panel(){
    const p=$("#mpanel");const ts=pool(mapState.lg);
    if(mapState.sel){const t=BY[mapState.sel];
      p.innerHTML=`<div class="pt"><img src="${L1(t)}" alt=""><div><div class="eyebrow" style="color:var(--muted)">${LBL(t.lg)} · ${esc(divLabel(t))}</div><h3>${esc(t.name)}</h3></div></div>
      <dl class="dl" style="padding:0"><div class="row"><dt>${esc(tr("venue"))}</dt><dd>${esc(t.venue)}</dd></div><div class="row"><dt>${esc(tr("place"))}</dt><dd>${esc(t.place)}</dd></div><div class="row"><dt>${esc(foundedLabel(t))}</dt><dd class="num">${t.founded}</dd></div><div class="row"><dt>${esc(titleName(t.lg))}</dt><dd class="num">${t.titles}${t.last?` (${esc(tr("lastShort"))} ${t.last})`:""}</dd></div></dl>
      <a class="btn" href="#team-${t.id}">${esc(tr("openProfile"))}</a>`;return}
    if(mapState.state){const st=ts.filter(t=>stateName(t)===mapState.state);
      p.innerHTML=`<div><div class="eyebrow">${esc(tr("state"))}</div><h3 style="margin-top:4px">${esc(mapState.state)}</h3></div>${st.length?`<div class="plist">${st.map(t=>`<a href="#team-${t.id}"><img src="${L1(t)}" alt=""><span><b>${esc(t.name)}</b><small>${LBL(t.lg)} · ${esc(t.venue)}</small></span></a>`).join("")}</div>`:`<p class="hint">${esc(tr("noTeamHere"))}</p>`}`;return}
    const cnt={};ts.forEach(t=>{const n=stateName(t);cnt[n]=(cnt[n]||0)+1});
    const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,8);
    p.innerHTML=`<div><div class="eyebrow">${esc(tr("overview"))}</div><h3 style="margin-top:4px">${esc(tr("mostTeams"))}</h3></div><p class="hint" style="margin:0">${esc(tr("mostTeamsHint"))}</p><div class="plist">${top.map(([n,c])=>`<a href="#karte" data-st="${esc(n)}"><span class="num" style="font-size:22px;font-weight:700;width:32px;text-align:center">${c}</span><span><b>${esc(n)}</b><small>${c} Teams</small></span></a>`).join("")}</div>`;
    $$("[data-st]",p).forEach(a=>a.addEventListener("click",e=>{e.preventDefault();selectState(a.dataset.st)}));
  }
  bindChips(app,lg=>{mapState.lg=lg;if(mapState.sel&&BY[mapState.sel].lg!==lg&&lg!=="ALL")mapState.sel=null;drawMk();panel()});
  drawMk();panel();
}

/* ================= TEAM PROFILE ================= */
function renderTeam(t){
  const same=TEAMS.filter(x=>x.lg===t.lg);const i=same.indexOf(t);
  const prev=same[(i-1+same.length)%same.length],next=same[(i+1)%same.length];
  const rivals=TEAMS.filter(x=>x.lg===t.lg&&x.conf===t.conf&&x.div===t.div&&x!==t);
  const hi=t.colors[0];
  const vx=Math.max(0,Math.min(MAP.W-360,t.x-180)),vy=Math.max(0,Math.min(MAP.H-220,t.y-110));
  const secTitles=[tr("secHistory"),tr("secSuccess"),t.lg==="NBA"?tr("secArena"):t.lg==="MLB"?tr("secBallpark"):tr("secStadium")];
  app.innerHTML=`
  <nav class="crumbs" aria-label="${esc(tr("path"))}"><a href="#teams">Teams</a><span>›</span><a href="#teams" id="crLg">${LBL(t.lg)}</a><span>›</span><span>${esc(t.name)}</span></nav>
  <section class="pf-head" id="pfHead" style="${esc(bannerStyle(t))}">
    <button type="button" class="pat-btn" id="patBtn" aria-label="${esc(tr("patternBtn"))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 15l6-6 6 6 6-6M3 21l6-6 6 6"/></svg><span id="patLbl"></span></button>
    <div class="pf-logo"><img src="${L1(t)}" alt="${esc(t.name)} Logo"></div>
    <div style="position:relative;min-width:0">
      <span class="lgbadge"><img src="${LL(t.lg)}" alt="">${isCFB(t)?"College · "+esc(t.conf==="FBS Independent"?"Independent":t.conf):t.lg}</span>
      <h1>${esc(t.name)}</h1>
      <div class="meta">${esc(confLabel(t))} · ${esc(divLabel(t))}</div>
    </div>
    <div class="pf-nav"><a class="btn" href="#team-${prev.id}" aria-label="${esc(tr("prevTeam"))}">‹ ${esc(prev.abbr)}</a><a class="btn" href="#team-${next.id}" aria-label="${esc(tr("nextTeam"))}">${esc(next.abbr)} ›</a></div>
  </section>
  <div class="stats">
    <div><div class="lbl">${esc(foundedLabel(t))}</div><div class="val">${t.founded}</div></div>
    <div><div class="lbl">${esc(titleName(t.lg))}</div><div class="val">${t.titles}</div></div>
    <div><div class="lbl">${esc(tr("lastTitle"))}</div><div class="val">${t.last||"–"}</div></div>
    <div><div class="lbl">${esc(tr("capacity"))}</div><div class="val">${fmt(t.cap)}</div></div>
  </div>
  <div class="pf-body">
    <div class="side-col">
      <article class="pf-text card">
        <div class="eyebrow">${esc(tr("profile"))}</div>
        <h2 style="margin-top:6px">${esc(tr("theTeam",nick(t)))}</h2>
        <div class="story-wrap">${TX(t).map((p,i)=>`<section class="story-sec"><h3 class="story-h"><span class="num">${["I","II","III"][i]}</span>${esc(secTitles[i])}</h3><p class="story">${esc(p)}</p></section>`).join("")}</div>
        <h3 style="margin-top:26px;font-size:20px">${esc(tr("didYouKnow"))}</h3>
        <ul class="facts">${FX(t).map(f=>`<li>${I.fact}<span>${esc(f)}</span></li>`).join("")}</ul>
        <div class="row-btns" style="justify-content:flex-start;margin-top:22px">
          <button type="button" class="btn ghost learn-toggle" id="lt" aria-pressed="${learned(t.id)}">${esc(learned(t.id)?tr("learnedCheck"):tr("markLearned"))}</button>
          <a class="btn ghost" href="#m-karteikarten">${esc(tr("practiceCards"))}</a>
        </div>
      </article>
      ${rivals.length?`<section><div class="eyebrow">${esc(isCFB(t)?tr("moreInConf",divLabel(t)):tr("rivalsIn",divLabel(t)))}</div><div class="rivals">${rivals.map(r=>`<a class="card" href="#team-${r.id}"><img src="${L1(r)}" alt="">${esc(r.name)}</a>`).join("")}</div></section>`:""}
    </div>
    <div class="side-col">
      ${t.lg==="MLB"&&L2(t)?capCard(t):""}
      <dl class="dl card">
        <div class="row"><dt>${esc(tr("city"))}</dt><dd>${esc(t.market)}</dd></div>
        <div class="row"><dt>${esc(isCFB(t)?tr("stadium"):tr("venue"))}</dt><dd>${esc(t.venue)}</dd></div>
        <div class="row"><dt>${esc(tr("place"))}</dt><dd>${esc(t.place)}</dd></div>
        <div class="row"><dt>${esc(tr("state"))}</dt><dd>${esc(stateLabel(t))}</dd></div>
        <div class="row"><dt>${esc(tr("capacity"))}</dt><dd class="num">${esc(tr("seats",fmt(t.cap)))}</dd></div>
        <div class="row"><dt>${esc(t.lg==="MLB"?tr("league"):isCFB(t)?tr("level"):"Conference")}</dt><dd>${esc(confLabel(t))}</dd></div>
        <div class="row"><dt>${groupWord(t)}</dt><dd>${esc(divLabel(t))}</dd></div>
        <div class="row"><dt>${esc(titleName(t.lg))}</dt><dd class="num">${t.titles}${t.last?` · ${esc(tr("lastShort"))} ${t.last}`:""}</dd></div>
        <div class="row"><dt>${esc(tr("teamColors"))}</dt><dd><div class="sw">${t.colors.map((c,n)=>`<span class="swb"><button type="button" class="swbtn" data-hex="${c}" style="background:${c}" aria-label="${esc(tr("copyColor",c))}"></button><span class="swpop"><span class="chip-c" style="display:block;background:${c}"></span><input id="hex-${t.id}-${n}" readonly value="${c}" aria-label="HEX"><small>RGB ${rgb(c)}</small><button type="button" class="btn swbtn" data-hex="${c}">${esc(tr("copyHex"))}</button></span></span>`).join("")}<button type="button" class="copy-all" id="copyAll">${esc(tr("copyAll"))}</button></div></dd></div>
        ${L2(t)&&t.lg==="NFL"?`<div class="row"><dt>${esc(tr("wordmark"))}</dt><dd><img class="logo2" src="${L2(t)}" alt=""></dd></div>`:""}
      </dl>
      <a class="mini-map card" href="#karte" id="mm" aria-label="${esc(tr("showOnMap"))}">
        <svg viewBox="${vx} ${vy} 360 220">${baseMap({hiState:stateName(t)})}<circle cx="${t.x}" cy="${t.y}" r="16" fill="${hi}" opacity=".25"/><circle cx="${t.x}" cy="${t.y}" r="7" fill="${hi}" stroke="#fff" stroke-width="2.5"/></svg>
        <div class="hint" style="padding:8px 4px 0">${esc(t.place)} · ${esc(tr("showOnMap"))} ›</div>
      </a>
    </div>
  </div>`;
  const bindProfile=()=>{
    $("#mm").addEventListener("click",()=>{mapState.sel=t.id;mapState.state=null;mapState.lg="ALL";mapState.vb=null});
    $$(".swbtn",app).forEach(b=>b.addEventListener("click",()=>copyText(b.dataset.hex,b.dataset.hex,b.closest(".swb")?.querySelector("input"))));
    $("#copyAll").addEventListener("click",()=>copyText(t.colors.join(", "),tr("nColors",t.colors.length)));
    $("#lt").addEventListener("click",e=>{const on=!learned(t.id);S.prog[t.id]=on?3:0;save();e.currentTarget.setAttribute("aria-pressed",on);e.currentTarget.textContent=on?tr("learnedCheck"):tr("markLearned")});
  };
  $("#crLg").addEventListener("click",()=>{teamsState.lg=t.lg});
  const patLabel=()=>{$("#patLbl").textContent=(!S.pattern||S.pattern==="auto")?`Auto · ${patternName(autoPattern(t))}`:patternName(S.pattern)};patLabel();
  $("#patBtn").addEventListener("click",()=>{const keys=["auto",...PATTERNS];const cur=keys.indexOf(S.pattern||"auto");S.pattern=keys[(cur+1)%keys.length];save();$("#pfHead").setAttribute("style",bannerStyle(t));patLabel()});
  bindProfile();
}

/* ---- baseball cap illustration with the team's cap insignia ---- */
function capCard(t){
  const c=t.capColor,u=t.id,lite=ink(c)==="#0C1526";
  const crown="M28 128C26 70 58 26 110 24C162 26 194 70 192 128Z";
  return `<figure class="capcard card">
  <div class="cap-stage">
  <svg class="capsvg" viewBox="0 0 220 190" role="img" aria-label="${esc(tr("capAria",t.name))}">
    <defs>
      <clipPath id="cr-${u}"><path d="${crown}"/></clipPath>
      <linearGradient id="sh-${u}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".38"/><stop offset=".3" stop-color="#000" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient>
      <radialGradient id="hl-${u}" cx=".38" cy=".18" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <linearGradient id="br-${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></linearGradient>
    </defs>
    <ellipse cx="110" cy="180" rx="82" ry="6" fill="#000" opacity=".14"/>
    <path d="${crown}" fill="${c}"/>
    <g clip-path="url(#cr-${u})">
      <image href="${L2(t)}" x="74" y="50" width="72" height="72" preserveAspectRatio="xMidYMid slice"/>
      <path d="M110 27C90 50 70 88 60 132M110 27C130 50 150 88 160 132" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="1.6"/>
      <path d="M108 28C88 52 68 90 58 132M112 28C132 52 152 90 162 132" fill="none" stroke="${lite?"#000":"#fff"}" stroke-opacity=".18" stroke-width=".8" stroke-dasharray="2.5 2.5"/>
      <rect x="0" y="0" width="220" height="140" fill="url(#sh-${u})"/>
      <rect x="0" y="0" width="220" height="140" fill="url(#hl-${u})"/>
    </g>
    <ellipse cx="58" cy="66" rx="2.6" ry="2" fill="#000" opacity=".35"/><ellipse cx="162" cy="66" rx="2.6" ry="2" fill="#000" opacity=".35"/>
    <ellipse cx="110" cy="25.5" rx="9" ry="4.2" fill="${c}"/><ellipse cx="110" cy="25.5" rx="9" ry="4.2" fill="#000" opacity=".25"/>
    <path d="M22 126C60 115 160 115 198 126C206 139 201 153 187 160C150 177 70 177 33 160C19 153 14 139 22 126Z" fill="${c}"/>
    <path d="M22 126C60 115 160 115 198 126C206 139 201 153 187 160C150 177 70 177 33 160C19 153 14 139 22 126Z" fill="url(#br-${u})"/>
    <path d="M30 133C70 124 150 124 190 133M36 153C72 168 148 168 184 153" fill="none" stroke="${lite?"#000":"#fff"}" stroke-opacity=".2" stroke-width=".8" stroke-dasharray="3 2.5"/>
  </svg></div>
  <figcaption><div class="eyebrow">${esc(tr("onTheCap"))}</div><p>${esc(tr("capText",nick(t)))} <button type="button" class="hexlink swbtn" data-hex="${c.toUpperCase()}">${c.toUpperCase()}</button></p></figcaption>
  </figure>`;
}

/* ================= typed answers: normalising & fuzzy matching ================= */
const norm=s=>{
  let x=String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
  x=x.replace(/&/g," and ").replace(/['’`´.]/g,"").replace(/[^a-z0-9]+/g," ").trim();
  x=x.replace(/^the /,"").replace(/^la /,"los angeles ").replace(/^ny /,"new york ").replace(/^st /,"saint ").replace(/ st /g," saint ").replace(/^ft /,"fort ");
  return x.replace(/\s+/g," ").trim();
};
/* extra names people really use */
const ALIAS_EXTRA={
  "nba-phi":["Sixers","Philly"],"nfl-sf":["Niners"],"mlb-ari":["D-backs","Dbacks"],"mlb-ath":["A's","As","Oakland Athletics","Oakland A's"],
  "nba-cle":["Cavs"],"nba-dal":["Mavs"],"nba-min":["Wolves","T-Wolves"],"nba-por":["Blazers"],"mlb-wsh":["Nats"],"mlb-tor":["Jays"],
  "nfl-ne":["Pats"],"nfl-was":["Washington"],"nfl-tb":["Bucs"],"nfl-jax":["Jags"],"nfl-lv":["Oakland Raiders"],"nba-okc":["OKC"],
  "cfb-miami-oh":["Miami Ohio","Miami of Ohio","Miami OH"],"cfb-ole-miss":["Mississippi"],"cfb-lsu":["Louisiana State"],"cfb-ucf":["Central Florida"],
  "cfb-byu":["Brigham Young"],"cfb-smu":["Southern Methodist"],"cfb-tcu":["Texas Christian"],"cfb-uab":["Alabama Birmingham"],
  "cfb-utep":["Texas El Paso"],"cfb-utsa":["Texas San Antonio"],"cfb-nc-state":["North Carolina State"],"cfb-uconn":["Connecticut"],
  "cfb-umass":["Massachusetts"],"cfb-usc":["Southern California","Southern Cal"],"cfb-ucla":["California Los Angeles"],
  "cfb-southern-mississippi":["Southern Mississippi","USM"],"cfb-florida-international":["Florida International"],"cfb-florida-atlantic":["FAU"],
  "cfb-louisiana":["Louisiana Lafayette","UL Lafayette"],"cfb-louisiana-monroe":["ULM","UL Monroe"],"cfb-middle-tennessee":["MTSU","Middle Tennessee State"],
  "cfb-western-kentucky":["WKU"],"cfb-north-texas":["UNT"],"cfb-new-mexico-state":["NMSU"],"cfb-texas-am":["TAMU","Texas AM"],
  "cfb-unlv":["Nevada Las Vegas"],"cfb-california":["Cal","Berkeley"],"cfb-pittsburgh":["Pitt"],"cfb-mississippi-state":["Miss State"],
  "cfb-jacksonville-state":["Jax State"],"cfb-sam-houston-state":["Sam Houston State"],"cfb-san-jose-state":["SJSU"],"cfb-south-florida":["USF"],
  "cfb-north-dakota-state":["NDSU"],"cfb-sacramento-state":["Sac State"],"cfb-appalachian-state":["App State"],"cfb-james-madison":["JMU"],
  "cfb-old-dominion":["ODU"],"cfb-northern-illinois":["NIU"],"cfb-bowling-green":["BGSU"],"cfb-georgia-tech":["Georgia Institute of Technology"],
  "cfb-virginia-tech":["VA Tech"],"cfb-boston-college":["BC"],"cfb-penn-state":["PSU"],"cfb-ohio-state":["OSU"],"cfb-hawaii":["Hawaii"]
};
function aliasesOf(t){
  const a=new Set([t.name]);
  if(isCFB(t)){a.add(t.school);a.add(t.mascot);if(t.school.includes("State"))a.add(t.school.replace(/ State$/," St"))}
  else{a.add(nick(t));a.add(t.market+" "+nick(t))}
  (ALIAS_EXTRA[t.id]||[]).forEach(x=>a.add(x));
  return [...a].map(norm).filter(Boolean);
}
/* Damerau–Levenshtein with early exit */
function dist(a,b,max){
  if(Math.abs(a.length-b.length)>max)return max+1;
  const m=a.length,n=b.length;let p2=null,p=Array.from({length:n+1},(_,j)=>j);
  for(let i=1;i<=m;i++){const c=[i];let rowMin=i;
    for(let j=1;j<=n;j++){let v=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));
      if(p2&&i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])v=Math.min(v,p2[j-2]+1);c[j]=v;if(v<rowMin)rowMin=v}
    if(rowMin>max)return max+1;p2=p;p=c}
  return p[n];
}
const tolFor=len=>len>=9?2:len>=5?1:0;
/* matcher over a pool of teams: alias -> Set(team ids) */
function makeMatcher(ts){
  const map=new Map();
  for(const t of ts)for(const a of aliasesOf(t)){if(!map.has(a))map.set(a,new Set());map.get(a).add(t.id)}
  return {
    map,
    exact(input){const n=norm(input);const s=map.get(n);return s?[...s]:[]},
    /* -> {kind:"ok",id,fuzzy} | {kind:"ambiguous",ids} | {kind:"none"} */
    match(input,{fuzzy=true,among=null}={}){
      const n=norm(input);if(!n)return {kind:"none"};
      const ok=id=>!among||among.has(id);
      const ex=map.get(n);
      if(ex){const ids=[...ex].filter(ok);if(ids.length===1)return {kind:"ok",id:ids[0]};if(ids.length>1)return {kind:"ambiguous",ids};}
      if(!fuzzy)return {kind:"none"};
      let best=99,ids=new Set();
      for(const [a,s] of map){const tol=tolFor(Math.min(a.length,n.length));if(!tol)continue;const d=dist(n,a,tol);if(d>tol)continue;
        const cand=[...s].filter(ok);if(!cand.length)continue;
        if(d<best){best=d;ids=new Set(cand)}else if(d===best)cand.forEach(x=>ids.add(x))}
      if(ids.size===1)return {kind:"ok",id:[...ids][0],fuzzy:true};
      if(ids.size>1)return {kind:"ambiguous",ids:[...ids]};
      return {kind:"none"};
    }
  };
}
const MATCHERS={};
const leagueMatcher=lg=>MATCHERS[lg]||(MATCHERS[lg]=makeMatcher(TEAMS.filter(t=>t.lg===lg)));
/* free-text answers (cities, divisions) */
function textMatch(input,answers){const n=norm(input);if(!n)return null;for(const a of answers){const b=norm(a);if(b&&b===n)return {ans:a,fuzzy:false}}for(const a of answers){const b=norm(a);if(b&&dist(n,b,tolFor(b.length))<=tolFor(b.length))return {ans:a,fuzzy:true}}return null}
function textMatches(input,answers){const n=norm(input);if(!n)return false;return answers.some(a=>{const b=norm(a);return b&&(b===n||dist(n,b,tolFor(b.length))<=tolFor(b.length))})}
const CONF_ALT={"SEC":["Southeastern Conference","Southeastern"],"Big Ten":["B1G","Big 10"],"ACC":["Atlantic Coast Conference","Atlantic Coast"],"Big 12":["Big Twelve"],
  "FBS Independent":["Independent","Independents","FBS Independents"],"American":["AAC","American Athletic","American Athletic Conference"],"Sun Belt":["Sun Belt Conference"],
  "Conference USA":["C-USA","CUSA"],"MAC":["Mid-American","Mid-American Conference"],"Mountain West":["MWC","Mountain West Conference"],"Pac-12":["Pac 12","Pac12","Pacific-12"]};
function divAnswers(t){
  if(isCFB(t))return [t.conf,...(CONF_ALT[t.conf]||[])];
  if(t.lg==="NBA")return [t.div,t.div+" Division"];
  const long=t.lg==="MLB"?(t.conf==="AL"?"American League":"National League"):t.conf;
  return [`${t.conf} ${t.div}`,`${long} ${t.div}`];
}
const cityAnswers=t=>[t.market,t.place.split(",")[0]];

/* answer-mode toggle (choice vs typing) */
const TYPE_MODES=["logo","stadt","zeit"];
function inputToggle(){
  return `<div class="seg" role="tablist" aria-label="${esc(tr("answerMode"))}" id="inmode"><button type="button" class="seg-b" role="tab" data-in="choice" aria-selected="${S.input!=="type"}">${esc(tr("modeChoice"))}</button><button type="button" class="seg-b" role="tab" data-in="type" aria-selected="${S.input==="type"}">${esc(tr("modeType"))}</button></div>`;
}

/* ================= LEARN HUB ================= */
function renderLearn(){
  app.innerHTML=`
  <div class="sec-head"><div><div class="eyebrow">Training</div><h2 style="margin-top:6px">${esc(tr("learnModes"))}</h2><p>${esc(tr("learnHubLede"))}</p></div><div id="resetBox"><button type="button" class="btn ghost" id="resetBtn">${esc(tr("resetProgress"))}</button></div></div>
  <div class="toolbar">${leagueChips(S.lg)}</div>
  <div class="modes">${MODES().map(m=>`<a class="mode card" href="#m-${m.id}"><span class="tag">${esc(m.tag)}</span><span class="ic">${m.ic}</span><b>${esc(m.name)}</b><span>${esc(m.desc)}</span>${m.id==="zeit"?`<span class="hint" id="zbest"></span>`:""}</a>`).join("")}</div>`;
  const best=()=>{const z=$("#zbest");if(z)z.textContent=tr("recordFor",S.lg==="ALL"?tr("allShort"):LBL(S.lg),S.best["zeit-"+S.lg]||0)};
  bindChips(app,lg=>{S.lg=lg;save();best()});best();
  const rb=$("#resetBox");const armReset=()=>{rb.innerHTML=`<button type="button" class="btn ghost" id="resetBtn">${esc(tr("resetProgress"))}</button>`;$("#resetBtn").onclick=()=>{rb.innerHTML=`<span class="hint">${esc(tr("resetSure"))}</span> <button type="button" class="btn red" id="resetYes">${esc(tr("resetYes"))}</button> <button type="button" class="btn ghost" id="resetNo">${esc(tr("cancel"))}</button>`;$("#resetYes").onclick=()=>{S.prog={};S.best={};S.answered=0;S.correct=0;save();toast(tr("resetDone"));armReset();best()};$("#resetNo").onclick=armReset}};armReset();
}

/* ================= MODES ================= */
const coverToggle=()=>`<button type="button" class="chip cover-chip" id="coverBtn" aria-pressed="${!!S.cover}" title="${esc(tr("coverHint"))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="9" width="18" height="6" rx="1.5" fill="currentColor"/><path d="M5 5h14M5 19h9"/></svg>${esc(tr("coverNames"))}</button>`;
function shell(m){
  app.innerHTML=`<div class="mode-shell">
  <nav class="crumbs" aria-label="${esc(tr("path"))}"><a href="#lernen">${esc(tr("learnModes"))}</a><span>›</span><span>${esc(m.name)}</span></nav>
  <div class="qhead"><h2>${esc(m.name)}</h2><div id="bug"></div></div>
  <div class="toolbar" id="lgbar">${leagueChips(S.lg)}${TYPE_MODES.includes(m.id)?inputToggle():""}${COVER_MODES.includes(m.id)?coverToggle():""}</div>
  <div id="stage"></div></div>`;
}
function renderMode(id){
  const m=modeOf(id);shell(m);CUR_MODE=id;
  const start=()=>{if(cleanup){try{cleanup()}catch(e){}cleanup=null}CUR_MODE=id;({karteikarten:modeCards,logo:modeLogo,stadt:modeCity,kartenquiz:modeMapQuiz,division:modeDivision,memory:modeMemory,zeit:modeTime,wahrfalsch:modeTF,aufzaehlen:modeEnum})[id]()};
  bindChips($("#lgbar"),lg=>{S.lg=lg;save();start()});
  const cb=$("#coverBtn");if(cb)cb.addEventListener("click",()=>{S.cover=!S.cover;save();cb.setAttribute("aria-pressed",S.cover);
    $$("[data-tid]",stage()).forEach(el=>{el.outerHTML=logoEl(BY[el.dataset.tid],el.dataset.cls,el.getAttribute("aria-label")||el.getAttribute("alt")||"Logo")})});
  $$("[data-in]",app).forEach(b=>b.addEventListener("click",()=>{S.input=b.dataset.in;save();$$("[data-in]",app).forEach(x=>x.setAttribute("aria-selected",x===b));start()}));
  start();
}
const stage=()=>$("#stage");
const bug=(a,b)=>{$("#bug").innerHTML=`<div class="scorebug">${a}${b?b:""}</div>`};
const resultMsg=(s,n)=>s===n?tr("perfect"):s>=n*.7?tr("strong"):tr("keepGoing");

/* ---- typed-answer helpers ---- */
const typedQ=q=>S.input==="type"&&TYPE_MODES.includes(CUR_MODE)&&!!q.typed;
function typeBox(ph){return `<form class="type-form" id="tf" autocomplete="off" novalidate><input class="type-in" id="ti" type="text" placeholder="${esc(tr(ph))}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="${esc(tr(ph))}"><button type="submit" class="btn red">${esc(tr("check"))}</button></form>
  <div class="type-msg" id="tmsg" aria-live="polite"></div>
  <div class="row-btns" style="margin-top:0"><button type="button" class="btn ghost" id="rev">${esc(tr("reveal"))}</button></div><div class="hint">${esc(tr("typeKeys"))}</div>`}
function typeMsg(m,warn){const el=$("#tmsg");if(!el)return;el.textContent=m||"";el.classList.toggle("warn",!!warn);const ti=$("#ti");if(warn&&ti){ti.classList.remove("shake");void ti.offsetWidth;ti.classList.add("shake")}}
function bindType(onSubmit,onReveal){
  const f=$("#tf"),ti=$("#ti");
  f.addEventListener("submit",e=>{e.preventDefault();const v=ti.value.trim();if(!v){ti.focus();return}onSubmit(v)});
  ti.addEventListener("keydown",e=>{if(e.key==="Escape"){e.preventDefault();onReveal()}});
  ti.addEventListener("input",()=>typeMsg(""));
  $("#rev").addEventListener("click",onReveal);
  setTimeout(()=>ti.focus(),30);
}
/* -> {ok,fuzzy} or {retry:msg} */
function checkTyped(spec,v){
  if(spec.kind==="text"){const m=textMatch(v,spec.answers);return {ok:!!m,fuzzy:!!(m&&m.fuzzy),fix:m?m.ans:null}}
  const t=spec.t;const r=leagueMatcher(t.lg).match(v);
  const hit=id=>spec.venue?BY[id].venue===spec.venue:id===t.id;
  if(r.kind==="none")return {retry:tr("notRecognized")};
  if(r.kind==="ambiguous")return r.ids.some(hit)?{retry:tr("beMorePrecise")}:{ok:false};
  return {ok:hit(r.id),fuzzy:!!r.fuzzy,fix:BY[r.id].name};
}

/* ---- generic multiple-choice runner ---- */
function runMC(qs,{label=tr("question"),again=()=>route()}={}){
  let i=0,score=0;const log=[];
  const show=()=>{
    const q=qs[i];
    bug(`<span>${esc(label)} <b>${i+1}</b>/${qs.length}</span>`,`<span>${esc(tr("points"))} <b>${score}</b></span>`);
    stage().innerHTML=`<div class="progress"><i style="width:${i/qs.length*100}%"></i></div>
    <div class="qcard card">
      ${q.logoT?logoEl(q.logoT,"big-logo"):""}
      <div class="prompt">${esc(q.prompt)}</div>${q.sub?`<div class="sub">${esc(q.sub)}</div>`:""}
      ${typedQ(q)?typeBox(q.typed.ph):`<div class="opts">${q.options.map((o,n)=>`<button type="button" class="opt" data-n="${n}"><kbd>${n+1}</kbd>${o.img?`<img src="${o.img}" alt="" style="width:34px;height:34px;object-fit:contain">`:""}<span>${esc(o.label)}</span></button>`).join("")}</div>`}
      <div id="fb" style="width:100%"></div>
    </div>`;
    if(typedQ(q))bindType(v=>typedAnswer(v),()=>finish(false,{revealed:true}));
    else $$(".opt",stage()).forEach(b=>b.addEventListener("click",()=>answer(+b.dataset.n)));
  };
  const typedAnswer=v=>{const q=qs[i];if(q.done)return;const r=checkTyped(q.typed,v);
    if(r.retry){typeMsg(r.retry,true);return}
    finish(r.ok,{typed:v,fuzzy:r.fuzzy,fix:r.fix})};
  const finish=(ok,{typed=null,fuzzy=false,revealed=false,fix=null}={})=>{
    const q=qs[i];if(q.done)return;q.done=true;if(ok)score++;
    bump(q.teamId,ok);log.push({q,ok});
    $$("#tf input,#tf button,#rev",stage()).forEach(b=>b.disabled=true);$("#ti")&&$("#ti").classList.add(ok?"ok":"no");if(ok&&fuzzy&&fix&&$("#ti")){$("#ti").value=fix;$("#ti").classList.add("fixed")}
    const t=BY[q.teamId];
    const note=ok?(fuzzy&&fix?tr("typoFix",fix)+" ":""):revealed?tr("revealed")+" ":typed?tr("youTyped",typed)+" ":"";
    $("#fb").innerHTML=`<div class="feedback ${ok?"ok":"no"}"><div><b>${esc(ok?tr("right"):tr("wrong"))}</b>${esc(note)}${esc(q.explain||"")} <a href="#team-${t.id}">${esc(tr("profile"))}</a></div></div>
    <div class="row-btns" style="margin-top:14px"><button type="button" class="btn red" id="nx">${esc(i+1<qs.length?tr("next"):tr("results"))} ›</button></div>`;
    bug(`<span>${esc(label)} <b>${i+1}</b>/${qs.length}</span>`,`<span>${esc(tr("points"))} <b>${score}</b></span>`);
    $("#nx").focus();$("#nx").addEventListener("click",next);
  };
  const answer=n=>{
    const q=qs[i];if(q.done)return;q.done=true;
    const ok=q.options[n].correct;if(ok)score++;
    bump(q.teamId,ok);log.push({q,ok});
    $$(".opt",stage()).forEach((b,k)=>{b.disabled=true;if(q.options[k].correct)b.classList.add("ok");else if(k===n)b.classList.add("no")});
    const t=BY[q.teamId];
    $("#fb").innerHTML=`<div class="feedback ${ok?"ok":"no"}"><div><b>${esc(ok?tr("right"):tr("wrong"))}</b>${esc(q.explain||"")} <a href="#team-${t.id}">${esc(tr("profile"))}</a></div></div>
    <div class="row-btns" style="margin-top:14px"><button type="button" class="btn red" id="nx">${esc(i+1<qs.length?tr("next"):tr("results"))} ›</button></div>`;
    bug(`<span>${esc(label)} <b>${i+1}</b>/${qs.length}</span>`,`<span>${esc(tr("points"))} <b>${score}</b></span>`);
    $("#nx").focus();$("#nx").addEventListener("click",next);
  };
  const next=()=>{i++;if(i<qs.length)show();else done()};
  const done=()=>{
    stage().innerHTML=`<div class="result card"><div class="eyebrow">${esc(tr("final"))}</div><div class="big num">${score}/${qs.length}</div><p class="lede" style="margin:0">${esc(resultMsg(score,qs.length))}</p>
    <div class="review">${log.map(l=>`<div><img src="${L1(BY[l.q.teamId])}" alt=""><span>${esc(l.q.prompt)}</span><span class="m" style="color:${l.ok?"var(--good)":"var(--bad)"}">${l.ok?"✓":"✗"}</span></div>`).join("")}</div>
    <div class="row-btns"><button type="button" class="btn red" id="again">${esc(tr("newRound"))}</button><a class="btn ghost" href="#lernen">${esc(tr("otherModes"))}</a></div></div>`;
    $("#again").addEventListener("click",again);
  };
  const key=e=>{if(e.target.tagName==="INPUT")return;const q=qs[i];if(!q)return;if(!q.done&&/^[1-4]$/.test(e.key)&&q.options[+e.key-1])answer(+e.key-1);else if(q.done&&e.key==="Enter"&&$("#nx")&&document.activeElement!==$("#nx"))next()};
  document.addEventListener("keydown",key);setCleanup(()=>document.removeEventListener("keydown",key));
  show();
}
function weighted(ps,n){const w=ps.map(t=>({t,w:1+Math.max(0,3-(S.prog[t.id]||0))+Math.random()*3}));return w.sort((a,b)=>b.w-a.w).slice(0,n).map(x=>x.t)}
function distract(t,n,key){const seen=new Set([key(t)]);const out=[];for(const x of shuffle(TEAMS.filter(x=>x.lg===t.lg))){const k=key(x);if(seen.has(k))continue;seen.add(k);out.push(x);if(out.length===n)break}return out}

function modeLogo(){
  const qs=shuffle(weighted(pool(),10)).map(t=>{
    const ds=distract(t,3,x=>x.name);
    return {teamId:t.id,logoT:t,prompt:tr("qWhichTeam"),typed:{kind:"team",t,ph:"phTeam"},options:shuffle([{label:t.name,correct:true},...ds.map(d=>({label:d.name}))]),explain:" "+tr("exLogo",t.name,t.market,divLabel(t))};
  });runMC(qs);
}
let cityType="mix";
function modeCity(){
  const types=[["mix",tr("mixed")],["stadt",tr("city")],["stadion",tr("stadium")],["division","Division"]];
  $("#ctbar")&&$("#ctbar").remove();const bar=document.createElement("div");bar.className="chips";bar.id="ctbar";bar.setAttribute("role","group");bar.setAttribute("aria-label",tr("qType"));
  bar.innerHTML=types.map(([k,l])=>`<button type="button" class="chip" data-ct="${k}" aria-pressed="${cityType===k}">${esc(l)}</button>`).join("");
  const qs=shuffle(weighted(pool(),10)).map(t=>{
    const ty=cityType==="mix"?pick(["stadt","stadion","division"]):cityType;
    if(ty==="stadt"){const ds=distract(t,3,x=>x.market);return {teamId:t.id,typed:{kind:"text",answers:cityAnswers(t),ph:"phCity"},prompt:isCFB(t)?tr("qCityCFB",t.school):tr("qCityPro",nick(t)),sub:`${LBL(t.lg)} · ${divLabel(t)}`,options:shuffle([{label:t.market,correct:true},...ds.map(d=>({label:d.market}))]),explain:" "+tr("exCity",t.name,im(t.venue),t.place)}}
    if(ty==="stadion"){const ds=distract(t,3,x=>x.venue);const others=TEAMS.filter(x=>x.venue===t.venue&&x!==t).map(x=>x.name);return {teamId:t.id,typed:{kind:"team",t,venue:t.venue,ph:"phTeam"},prompt:tr("qVenue",im(t.venue)),sub:`${LBL(t.lg)} · ${t.place}`,options:shuffle([{label:t.name,img:L1(t),correct:true},...ds.map(d=>({label:d.name,img:L1(d)}))]),explain:" "+tr("exVenue",t.venue,[t.name,...others])}}
    const ds=distract(t,3,divLabel);return {teamId:t.id,typed:{kind:"text",answers:divAnswers(t),ph:isCFB(t)?"phConf":"phDiv"},logoT:t,prompt:isCFB(t)?tr("qConfCFB",t.school):tr("qDivPro",nick(t)),sub:LBL(t.lg),options:shuffle([{label:divLabel(t),correct:true},...ds.map(d=>({label:divLabel(d)}))]),explain:" "+(isCFB(t)?tr("exConfCFB",t.school,divLabel(t)):tr("exDivPro",t.name,divLabel(t),confLabel(t)))};
  });
  runMC(qs);$("#lgbar").appendChild(bar);
  $$("[data-ct]",bar).forEach(b=>b.addEventListener("click",()=>{cityType=b.dataset.ct;modeCity()}));
}
function modeTF(){
  const gens=[
    t=>{const o=pick(TEAMS.filter(x=>x.lg===t.lg&&x.venue!==t.venue));return [tr("tfVenue",t.name,im(t.venue)),tr("tfVenue",t.name,im(o.venue)),tr("tfVenueEx",t.name,im(t.venue),t.place)]},
    t=>{const d=(Math.random()<.5?-1:1)*(3+(Math.random()*12|0));return isCFB(t)?[tr("tfFirstCFB",t.school,t.founded),tr("tfFirstCFB",t.school,t.founded+d),tr("tfFirstCFBEx",t.school,t.founded)]:[tr("tfFounded",t.name,t.founded),tr("tfFounded",t.name,t.founded+d),tr("tfFoundedEx",t.name,t.founded)]},
    t=>{const alt=t.titles===0?1+(Math.random()*2|0):Math.max(0,t.titles+(Math.random()<.5?-1:1)*(1+(Math.random()*2|0)));const f=alt===t.titles?t.titles+1:alt;return [tr("tfTitles",t.name,titlePhrase(t.lg,t.titles)),tr("tfTitles",t.name,titlePhrase(t.lg,f)),tr("tfTitlesEx",t.name,titlePhrase(t.lg,t.titles),t.last)]},
    t=>{const o=pick(TEAMS.filter(x=>x.lg===t.lg&&divLabel(x)!==divLabel(t)));return [tr("tfDiv",t.name,divLabel(t)),tr("tfDiv",t.name,divLabel(o)),tr("tfDiv",t.name,divLabel(t))]},
    t=>{const o=pick(TEAMS.filter(x=>x.market!==t.market&&x.lg===t.lg));if(isCFB(t))return [tr("tfHomeCFB",t.school,t.market),tr("tfHomeCFB",t.school,o.market),tr("tfHomeCFBEx",t.name,t.place)];return [tr("tfHome",nick(t),t.market),tr("tfHome",nick(t),o.market),tr("tfHomeEx",nick(t),t.name,t.market)]}
  ];
  const items=shuffle(weighted(pool(),10)).map(t=>{const [tru,fa,ex]=pick(gens)(t);const truth=Math.random()<.5;return {t,stmt:truth?tru:fa,truth,ex}});
  let i=0,score=0;const log=[];
  const show=()=>{const it=items[i];
    bug(`<span>${esc(tr("statement"))} <b>${i+1}</b>/${items.length}</span>`,`<span>${esc(tr("points"))} <b>${score}</b></span>`);
    stage().innerHTML=`<div class="progress"><i style="width:${i/items.length*100}%"></i></div><div class="qcard card"><img class="big-logo" src="${L1(it.t)}" alt="" style="width:120px;height:120px"><div class="prompt" style="font-size:clamp(22px,3vw,30px)">${esc(it.stmt)}</div><div class="tf-btns"><button type="button" class="btn" data-a="1">${esc(tr("true"))}</button><button type="button" class="btn red" data-a="0">${esc(tr("false"))}</button></div><div id="fb" style="width:100%"></div></div>`;
    $$("[data-a]",stage()).forEach(b=>b.addEventListener("click",()=>ans(b.dataset.a==="1")));
  };
  const ans=a=>{const it=items[i];if(it.done)return;it.done=true;const ok=a===it.truth;if(ok)score++;bump(it.t.id,ok);log.push(ok);
    $$("[data-a]",stage()).forEach(b=>{b.disabled=true});
    $("#fb").innerHTML=`<div class="feedback ${ok?"ok":"no"}"><div><b>${esc(ok?tr("right"):tr("wrong"))}</b>${esc(tr("stmtIs",it.truth))} ${esc(it.ex)} <a href="#team-${it.t.id}">${esc(tr("profile"))}</a></div></div><div class="row-btns" style="margin-top:14px"><button type="button" class="btn red" id="nx">${esc(i+1<items.length?tr("next"):tr("results"))} ›</button></div>`;
    bug(`<span>${esc(tr("statement"))} <b>${i+1}</b>/${items.length}</span>`,`<span>${esc(tr("points"))} <b>${score}</b></span>`);
    $("#nx").focus();$("#nx").addEventListener("click",()=>{i++;i<items.length?show():done()})};
  const done=()=>{stage().innerHTML=`<div class="result card"><div class="eyebrow">${esc(tr("final"))}</div><div class="big num">${score}/${items.length}</div><div class="review">${items.map((it,k)=>`<div><img src="${L1(it.t)}" alt=""><span>${esc(it.stmt)} <i class="hint">(${esc(it.truth?tr("trueLow"):tr("falseLow"))})</i></span><span class="m" style="color:${log[k]?"var(--good)":"var(--bad)"}">${log[k]?"✓":"✗"}</span></div>`).join("")}</div><div class="row-btns"><button type="button" class="btn red" id="again">${esc(tr("newRound"))}</button><a class="btn ghost" href="#lernen">${esc(tr("otherModes"))}</a></div></div>`;$("#again").addEventListener("click",modeTF)};
  const key=e=>{const it=items[i];if(!it)return;if(!it.done&&(e.key==="w"||e.key==="t"||e.key==="1"))ans(true);else if(!it.done&&(e.key==="f"||e.key==="2"))ans(false)};
  document.addEventListener("keydown",key);setCleanup(()=>document.removeEventListener("keydown",key));
  show();
}

/* ---- flashcards ---- */
let cardFront="logo",cardOnlyNew=false;
function modeCards(){
  let deck=shuffle(pool().filter(t=>!cardOnlyNew||!learned(t.id)));let i=0,known=0;
  const draw=()=>{
    bug(`<span>${esc(tr("card"))} <b>${Math.min(i+1,deck.length)}</b>/${deck.length}</span>`,`<span>${esc(tr("known"))} <b>${known}</b></span>`);
    const opts=`<div class="chips" style="margin-bottom:16px"><button type="button" class="chip" data-cf="logo" aria-pressed="${cardFront==="logo"}">${esc(tr("frontLogo"))}</button><button type="button" class="chip" data-cf="name" aria-pressed="${cardFront==="name"}">${esc(tr("frontName"))}</button><button type="button" class="chip" id="onlyNew" aria-pressed="${cardOnlyNew}">${esc(tr("onlyNew"))}</button></div>`;
    if(!deck.length){stage().innerHTML=opts+`<div class="result card"><div class="big">✓</div><p class="lede" style="margin:0">${esc(tr("allLearned"))}</p><div class="row-btns"><button type="button" class="btn red" id="allc">${esc(tr("showAllCards"))}</button></div></div>`;bindOpts();$("#allc").onclick=()=>{cardOnlyNew=false;modeCards()};return}
    if(i>=deck.length){stage().innerHTML=opts+`<div class="result card"><div class="eyebrow">${esc(tr("deckDone"))}</div><div class="big num">${known}/${deck.length}</div><p class="lede" style="margin:0">${esc(tr("deckDoneText"))}</p><div class="row-btns"><button type="button" class="btn red" id="again">${esc(tr("newDeck"))}</button></div></div>`;bindOpts();$("#again").onclick=modeCards;return}
    const t=deck[i];
    const front=cardFront==="logo"?`${logoEl(t,"")}<div class="hint">${esc(tr("whoIsIt"))}</div>`:`<div class="eyebrow">${LBL(t.lg)}</div><h3 style="font-size:40px;text-align:center">${esc(t.name)}</h3><div class="hint">${esc(tr("cityVenueDiv"))}</div>`;
    stage().innerHTML=opts+`<div class="progress"><i style="width:${i/deck.length*100}%"></i></div><div class="qcard card" style="background:none;border:0;padding:0">
      <button type="button" class="flip" id="flip" aria-label="${esc(tr("flipCard"))}"><div class="inner"><div class="face">${front}</div>
      <div class="face back" style="${esc(bannerStyle(t))}"><div style="background:#fff;border-radius:50%;width:84px;height:84px;display:grid;place-items:center"><img src="${L1(t)}" alt="" style="width:62px;height:62px"></div><h3>${esc(t.name)}</h3>
      <dl><dt>${esc(tr("city"))}</dt><dd>${esc(t.market)}</dd><dt>${esc(tr("stadium"))}</dt><dd>${esc(t.venue)}</dd><dt>${groupWord(t)}</dt><dd>${esc(divLabel(t))}</dd><dt>${esc(foundedLabel(t))}</dt><dd>${t.founded}</dd><dt>${esc(titleName(t.lg))}</dt><dd>${t.titles}</dd></dl></div></div></button>
      <div class="row-btns"><button type="button" class="btn ghost" id="no">${esc(tr("practiceAgain"))}</button><button type="button" class="btn" id="yes">${esc(tr("known"))}</button></div>
      <div class="hint">${esc(tr("cardKeys"))}</div></div>`;
    bindOpts();
    $("#flip").onclick=()=>$("#flip").classList.toggle("on");
    $("#yes").onclick=()=>{bump(t.id,true);known++;i++;draw()};
    $("#no").onclick=()=>{bump(t.id,false);deck.push(t);deck.splice(i,1);draw()};
  };
  const bindOpts=()=>{$$("[data-cf]",stage()).forEach(b=>b.onclick=()=>{cardFront=b.dataset.cf;draw()});$("#onlyNew").onclick=()=>{cardOnlyNew=!cardOnlyNew;modeCards()}};
  const key=e=>{if(!$("#flip"))return;if(e.key===" "){e.preventDefault();$("#flip").classList.toggle("on")}else if(e.key==="ArrowRight")$("#yes").click();else if(e.key==="ArrowLeft")$("#no").click()};
  document.addEventListener("keydown",key);setCleanup(()=>document.removeEventListener("keydown",key));
  draw();
}

/* ---- map quiz ---- */
function modeMapQuiz(){
  const qs=shuffle(weighted(pool(),8));let i=0,total=0;const log=[];
  const draw=()=>{const t=qs[i];
    bug(`<span>Team <b>${i+1}</b>/${qs.length}</span>`,`<span>${esc(tr("points"))} <b>${total}</b></span>`);
    stage().innerHTML=`<div class="progress"><i style="width:${i/qs.length*100}%"></i></div><div class="qcard card">
      <div class="mq-target"><img src="${L1(t)}" alt=""><div style="text-align:left"><div class="eyebrow" style="color:var(--muted)">${LBL(t.lg)}</div><div class="prompt" style="font-size:28px">${esc(t.name)}</div></div></div>
      <div class="sub" style="margin:0">${esc(tr("tapMap"))}</div>
      <div class="mq-map" id="mq"><svg viewBox="0 0 ${MAP.W} ${MAP.H}" id="mqs">${baseMap()}<g id="mqo"></g></svg></div>
      <div id="fb" style="width:100%"></div></div>`;
    const svg=$("#mqs");
    svg.addEventListener("click",e=>{if(t.done)return;t.done=true;
      const r=svg.getBoundingClientRect();const x=(e.clientX-r.left)/r.width*MAP.W,y=(e.clientY-r.top)/r.height*MAP.H;
      const km=Math.round(Math.hypot(x-t.x,y-t.y)*MAP.kmpx);const pts=km<=75?100:Math.max(0,Math.round(100-(km-75)/8));total+=pts;log.push({t,km,pts});
      bump(t.id,km<=300);
      $("#mqo").innerHTML=`<line x1="${x}" y1="${y}" x2="${t.x}" y2="${t.y}" stroke="var(--hot)" stroke-width="2" stroke-dasharray="5 4"/><circle cx="${x}" cy="${y}" r="6" fill="var(--hot)"/><g transform="translate(${t.x},${t.y})"><circle r="17" fill="#fff" stroke="${t.colors[0]}" stroke-width="3"/><image href="${L1(t)}" x="-12" y="-12" width="24" height="24"/></g>`;
      $("#fb").innerHTML=`<div class="feedback ${pts>=60?"ok":"no"}"><div><b>${esc(tr("kmOff",fmt(km),pts))}</b>${esc(tr("exCity",t.name,im(t.venue),t.place))} <a href="#team-${t.id}">${esc(tr("profile"))}</a></div></div><div class="row-btns" style="margin-top:14px"><button type="button" class="btn red" id="nx">${esc(i+1<qs.length?tr("next"):tr("results"))} ›</button></div>`;
      bug(`<span>Team <b>${i+1}</b>/${qs.length}</span>`,`<span>${esc(tr("points"))} <b>${total}</b></span>`);
      $("#nx").onclick=()=>{i++;i<qs.length?draw():done()}});
  };
  const done=()=>{const best=S.best["map-"+S.lg]||0;if(total>best){S.best["map-"+S.lg]=total;save()}
    stage().innerHTML=`<div class="result card"><div class="eyebrow">${esc(tr("final"))}</div><div class="big num">${total}</div><p class="lede" style="margin:0">${esc(tr("ofPossible",qs.length*100))}${total>best?" · "+esc(tr("newRecord")):` · ${esc(tr("recordN",best))}`}</p><div class="review">${log.map(l=>`<div><img src="${L1(l.t)}" alt=""><span>${esc(l.t.name)}</span><span class="m num">${fmt(l.km)} km · ${l.pts}</span></div>`).join("")}</div><div class="row-btns"><button type="button" class="btn red" id="again">${esc(tr("newRound"))}</button><a class="btn ghost" href="#karte">${esc(tr("exploreMap"))}</a></div></div>`;$("#again").onclick=modeMapQuiz};
  draw();
}

/* ---- division sort ---- */
let divPick={lg:null,conf:null};
function sortGame({title,ts,buckets,bucketLabel,target,chipLabel,hint,again,topChips=""}){
  const place={};ts.forEach(t=>place[t.id]=null);let sel=null,checked=false;
  const draw=()=>{
    const placed=ts.filter(t=>place[t.id]).length;
    bug(`<span>${esc(title)}</span>`,`<span>${esc(tr("assigned"))} <b>${placed}</b>/${ts.length}</span>`);
    const chip=t=>`<button type="button" class="ds-team${sel===t.id?" picked":""}${checked?(place[t.id]===target(t)?" ok":" no"):""}" data-t="${t.id}"><img src="${L1(t)}" alt="">${esc(chipLabel(t))}</button>`;
    stage().innerHTML=`${topChips}<div class="qcard card" style="align-items:stretch;text-align:left">
      <div class="hint">${esc(hint)}</div>
      <div class="ds-pool">${ts.filter(t=>!place[t.id]).map(chip).join("")||`<span class="hint">${esc(tr("allAssigned"))}</span>`}</div>
      <div class="ds-buckets">${buckets.map(d=>`<div class="ds-bucket" data-d="${esc(d)}" role="button" tabindex="0" aria-label="${esc(bucketLabel(d))}"><h4>${esc(bucketLabel(d))}</h4>${ts.filter(t=>place[t.id]===d).map(chip).join("")}</div>`).join("")}</div>
      <div class="row-btns">${checked?`<button type="button" class="btn red" id="again">${esc(tr("newRound"))}</button>`:`<button type="button" class="btn red" id="chk" ${placed<ts.length?"disabled":""}>${esc(tr("check"))}</button>`}</div>
      <div id="fb"></div></div>`;
    $$("[data-cf]",stage()).forEach(b=>b.onclick=()=>{divPick={lg:divPick.lg,conf:b.dataset.cf};modeDivision()});
    if(checked){const ok=ts.filter(t=>place[t.id]===target(t)).length;$("#fb").innerHTML=`<div class="feedback ${ok===ts.length?"ok":"no"}"><div><b>${esc(tr("nOfMRight",ok,ts.length))}</b>${esc(ok===ts.length?tr("allGroupsRight"):tr("redWrong"))}</div></div>`;$("#again").onclick=again;return}
    $$(".ds-team",stage()).forEach(b=>b.addEventListener("click",e=>{e.stopPropagation();const id=b.dataset.t;if(place[id]&&sel&&sel!==id){place[sel]=place[id];sel=null}else if(place[id]){place[id]=null;sel=null}else sel=sel===id?null:id;draw()}));
    $$(".ds-bucket",stage()).forEach(b=>{const go=()=>{if(sel){place[sel]=b.dataset.d;sel=null;draw()}};b.addEventListener("click",go);b.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}})});
    const c=$("#chk");if(c)c.onclick=()=>{checked=true;ts.forEach(t=>bump(t.id,place[t.id]===target(t)));draw()};
  };
  draw();
}
function modeDivision(){
  const lg=S.lg==="ALL"?pick(LEAGUES):S.lg;
  if(lg==="CFB"){
    const all=[...new Set(TEAMS.filter(t=>t.lg==="CFB"&&t.conf!=="FBS Independent").map(t=>t.conf))];
    const confs=shuffle(all).slice(0,3);
    const ts=shuffle(confs.flatMap(c=>shuffle(TEAMS.filter(t=>t.lg==="CFB"&&t.conf===c)).slice(0,5)));
    return sortGame({title:"College · 3 Conferences",ts,buckets:confs,bucketLabel:c=>c,target:t=>t.conf,chipLabel:t=>t.school,hint:tr("confSortHint"),again:modeDivision});
  }
  const confs=[...new Set(TEAMS.filter(t=>t.lg===lg).map(t=>t.conf))];
  const conf=divPick.lg===lg&&divPick.conf?divPick.conf:pick(confs);divPick={lg,conf};
  const ts=TEAMS.filter(t=>t.lg===lg&&t.conf===conf);
  const divs=[...new Set(ts.map(t=>t.div))];
  const topChips=`<div class="chips" style="margin-bottom:16px">${confs.map(c=>`<button type="button" class="chip" data-cf="${c}" aria-pressed="${c===conf}">${esc(confLabel(TEAMS.find(t=>t.lg===lg&&t.conf===c)))}</button>`).join("")}</div>`;
  sortGame({title:`${lg} · ${confLabel(ts[0])}`,ts:shuffle(ts),buckets:divs,bucketLabel:d=>lg==="NBA"?d:conf+" "+d,target:t=>t.div,chipLabel:t=>nick(t),hint:tr("divSortHint"),again:()=>{divPick={lg:null,conf:null};modeDivision()},topChips});
}

/* ---- memory ---- */
function modeMemory(){
  const seen=new Set();const chosen=[];
  for(const t of shuffle(pool())){if(seen.has(t.market))continue;seen.add(t.market);chosen.push(t);if(chosen.length===8)break}
  const cards=shuffle(chosen.flatMap(t=>[{t,kind:"logo"},{t,kind:"city"}]));
  let open=[],moves=0,pairs=0,lock=false;const t0=Date.now();
  const head=()=>bug(`<span>${esc(tr("moves"))} <b>${moves}</b></span>`,`<span>${esc(tr("pairs"))} <b>${pairs}</b>/8</span>`);
  stage().innerHTML=`<div class="qcard card"><div class="hint">${esc(tr("memoryHint"))}</div><div class="mem">${cards.map((c,n)=>`<button type="button" class="mcard" data-n="${n}" aria-label="${esc(tr("card"))} ${n+1}"><div class="inner"><div class="f">${I.star}</div><div class="b">${c.kind==="logo"?logoEl(c.t,""):esc(c.t.market)}</div></div></button>`).join("")}</div><div id="fb" style="width:100%"></div></div>`;
  head();
  $$(".mcard",stage()).forEach(b=>b.addEventListener("click",()=>{
    if(lock||b.classList.contains("on")||b.classList.contains("done"))return;
    b.classList.add("on");open.push(b);
    if(open.length===2){moves++;lock=true;const [a,c]=open.map(x=>cards[+x.dataset.n]);
      if(a.t===c.t&&a.kind!==c.kind){setTimeout(()=>{if(!$("#fb"))return;open.forEach(x=>{x.classList.remove("on");x.classList.add("done")});bump(a.t.id,true);open=[];lock=false;pairs++;head();
        if(pairs===8){const s=Math.round((Date.now()-t0)/1000);$("#fb").innerHTML=`<div class="feedback ok"><div><b>${esc(tr("memDone",moves,s))}</b>${chosen.map(t=>`<a href="#team-${t.id}">${esc(t.name)}</a>`).join(" · ")}</div></div><div class="row-btns" style="margin-top:14px"><button type="button" class="btn red" id="again">${esc(tr("newGame"))}</button></div>`;$("#again").onclick=modeMemory}},350)}
      else setTimeout(()=>{open.forEach(x=>x.classList.remove("on"));open=[];lock=false;head()},900)}
    head();
  }));
}

/* ---- time challenge ---- */
function modeTime(){
  const key="zeit-"+S.lg+(S.input==="type"?"-t":"");const best=S.best[key]||0;
  bug(`<span>${esc(tr("highscore"))} <b>${best}</b></span>`);
  stage().innerHTML=`<div class="result card"><div class="eyebrow">${esc(tr("sixtySec"))}</div><div class="big">GO!</div><p class="lede" style="margin:0">${esc(S.input==="type"?tr("timeIntroType"):tr("timeIntro"))}</p><div class="row-btns"><button type="button" class="btn red" id="go">${esc(tr("startChallenge"))}</button></div></div>`;
  $("#go").onclick=play;
  function play(){
    let left=60,score=0,streak=0,cur=null,timer=null,lock=false;const ps=pool();
    const typing=S.input==="type";let last=null;
    const nextQ=()=>{if(!$("#tq"))return;let t=pick(ps);if(ps.length>1)while(t===last)t=pick(ps);last=t;const ds=distract(t,3,x=>x.name);cur={t,opts:shuffle([t,...ds])};lock=false;
      if(typing){
        $("#tq").innerHTML=`${logoEl(t,"big-logo")}<form class="type-form" id="tf" autocomplete="off" novalidate><input class="type-in" id="ti" type="text" placeholder="${esc(tr("phTeam"))}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="${esc(tr("phTeam"))}"><button type="submit" class="btn red">${esc(tr("check"))}</button></form><div class="type-msg" id="tmsg" aria-live="polite"></div><div class="hint">${esc(tr("typeKeys"))}</div>`;
        const ti=$("#ti");ti.focus();
        $("#tf").addEventListener("submit",e=>{e.preventDefault();if(lock)return;const v=ti.value.trim();if(!v)return;const r=checkTyped({kind:"team",t},v);if(r.retry){typeMsg(r.retry,true);return}typedRes(r.ok,r.fuzzy?r.fix:null)});
        ti.addEventListener("keydown",e=>{if(e.key==="Escape"){e.preventDefault();if(!lock)typedRes(false)}});
        ti.addEventListener("input",()=>typeMsg(""));
        return}
      $("#tq").innerHTML=`${logoEl(t,"big-logo")}<div class="opts">${cur.opts.map((o,n)=>`<button type="button" class="opt" data-n="${n}"><kbd>${n+1}</kbd><span>${esc(o.name)}</span></button>`).join("")}</div>`;
      $$(".opt",stage()).forEach(b=>b.addEventListener("click",()=>ans(+b.dataset.n)))};
    const typedRes=(ok,fix)=>{lock=true;bump(cur.t.id,ok);const ti=$("#ti");ti.disabled=true;
      if(ok){score++;streak++;ti.classList.add("ok");if(fix){ti.value=fix;ti.classList.add("fixed");typeMsg(tr("typoFix",fix))}setTimeout(nextQ,fix?1300:220)}else{streak=0;left-=3;ti.classList.add("no");typeMsg(cur.t.name,true);setTimeout(nextQ,900)}hud();if(left<=0)end()};
    const hud=()=>{bug(`<span>${esc(tr("points"))} <b>${score}</b></span>`,`<span>${esc(tr("streak"))} <b>${streak}</b></span>`);const tm=$("#tm");if(tm){tm.textContent=`0:${String(Math.max(0,left)).padStart(2,"0")}`;tm.classList.toggle("low",left<=10)}};
    const ans=n=>{if(lock||!cur)return;lock=true;const ok=cur.opts[n]===cur.t;bump(cur.t.id,ok);const bs=$$(".opt",stage());
      if(ok){score++;streak++;bs[n].classList.add("ok");setTimeout(nextQ,180)}else{streak=0;left-=3;bs[n].classList.add("no");bs[cur.opts.indexOf(cur.t)].classList.add("ok");setTimeout(nextQ,650)}hud();if(left<=0)end()};
    const end=()=>{clearInterval(timer);document.removeEventListener("keydown",key);const rec=score>best;if(rec){S.best[key]=score;save()}
      stage().innerHTML=`<div class="result card"><div class="eyebrow">${esc(tr("timeUp"))}</div><div class="big num">${score}</div><p class="lede" style="margin:0">${esc(rec?tr("newRecord"):tr("recordN",best))}</p><div class="row-btns"><button type="button" class="btn red" id="go2">${esc(tr("again"))}</button><a class="btn ghost" href="#lernen">${esc(tr("otherModes"))}</a></div></div>`;$("#go2").onclick=play;bug(`<span>${esc(tr("highscore"))} <b>${Math.max(best,score)}</b></span>`)};
    const key=e=>{if(typing||e.target.tagName==="INPUT")return;if(/^[1-4]$/.test(e.key))ans(+e.key-1)};
    stage().innerHTML=`<div class="qcard card"><div class="timer num" id="tm">1:00</div><div id="tq" style="display:contents"></div></div>`;
    document.addEventListener("keydown",key);
    timer=setInterval(()=>{left--;hud();if(left<=0)end()},1000);
    setCleanup(()=>{clearInterval(timer);document.removeEventListener("keydown",key)});
    nextQ();hud();
  }
}

/* ---- name them all ---- */
const enumGrp={};
const enumDots=()=>S.enumDots==="none"?"found":S.enumDots||(S.enumLocs===false?"found":"all");
const mmss=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;
function modeEnum(){
  const lg=S.lg;let ts=pool(lg);
  const confs=lg==="ALL"?[]:[...new Set(ts.map(t=>t.conf))];
  let grp=enumGrp[lg]||"all";if(grp!=="all"&&!confs.includes(grp))grp="all";
  if(grp!=="all")ts=ts.filter(t=>t.conf===grp);
  const confName=c=>lg==="CFB"?(c==="FBS Independent"?"FBS Independents":c):confLabel(TEAMS.find(t=>t.lg===lg&&t.conf===c));
  const chips=confs.length>1?`<div class="chips" id="egrp" role="group">${["all",...confs].map(c=>`<button type="button" class="chip" data-eg="${esc(c)}" aria-pressed="${c===grp}">${esc(c==="all"?(lg==="CFB"?tr("allConfs"):tr("wholeLeague")):confName(c))}</button>`).join("")}</div>`:"";
  const gkey=t=>lg==="ALL"?t.lg:lg==="CFB"?t.conf:t.conf+"|"+t.div;
  const glabel=k=>lg==="ALL"?LBL(k):lg==="CFB"?confName(k):divLabel(ts.find(t=>gkey(t)===k));
  const groups=[...new Set(ts.map(gkey))].map(k=>({k,label:glabel(k),ids:ts.filter(t=>gkey(t)===k).map(t=>t.id)}));
  const M=makeMatcher(ts);
  const recKey="enum-"+lg+"-"+grp;
  const found=[],foundSet=new Set();let t0=null,secs=0,timer=null,over=false,lastNew=null,fixT=null;
  const hud=()=>bug(`<span>${esc(tr("found"))} <b>${found.length}</b>/${ts.length}</span>`,`<span class="num">${mmss(secs)}</span>`);
  stage().innerHTML=`${chips}<div class="card enum-card">
    <div class="enum-top"><form class="type-form" id="tf" autocomplete="off" novalidate><input class="type-in" id="ti" type="text" placeholder="${esc(tr("enumPh"))}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="${esc(tr("enumPh"))}"><button type="submit" class="btn red">OK</button></form>
    <div class="row-btns"><button type="button" class="btn ghost" id="giveUp">${esc(tr("giveUp"))}</button><button type="button" class="btn ghost" id="restart">${esc(tr("restart"))}</button></div></div>
    <div class="type-msg" id="tmsg" aria-live="polite"></div>
    <div class="enum-opts"><div class="seg" role="tablist" aria-label="${esc(tr("viewMode"))}" style="margin:0"><button type="button" class="seg-b" role="tab" data-ev="list" aria-selected="${S.enumView!=="map"}">${esc(tr("viewList"))}</button><button type="button" class="seg-b" role="tab" data-ev="map" aria-selected="${S.enumView==="map"}">${esc(tr("viewMap"))}</button></div><div class="seg" role="tablist" id="dotSeg" aria-label="${esc(tr("dotsLabel"))}" style="margin:0" ${S.enumView==="map"?"":"hidden"}>${[["all","dotsAll"],["found","dotsFound"]].map(([k,l])=>`<button type="button" class="seg-b" role="tab" data-dots="${k}" aria-selected="${enumDots()===k}">${esc(tr(l))}</button>`).join("")}</div><button type="button" class="chip" id="hideBtn" aria-pressed="${!!S.enumHide}" title="${esc(tr("hideFoundHint"))}">${esc(tr("hideFound"))}</button><p class="hint" style="margin:0">${esc(tr("enumHint"))}</p></div>
    <div id="eres"></div>
    <div class="enum-groups" id="eg"></div></div><div class="epop card" id="epop" role="dialog" hidden></div>`;
  const lay=layoutMarkers(ts,1);
  const drawMap=()=>{const R=lay.R,dots=enumDots(),locs=dots==="all";
    const mk=lay.out.map(m=>{const t=m.t,fd=foundSet.has(t.id),show=over||(fd&&!S.enumHide);
      if(show)return `<g class="mk${over&&!fd?" miss":""}" data-id="${t.id}" transform="translate(${m.x.toFixed(2)},${m.y.toFixed(2)})" role="button" aria-label="${esc(t.name)}"><circle class="bg" r="${R}" stroke="${over&&!fd?"var(--bad)":t.colors[0]}" style="stroke-width:2.5"/><image href="${L1(t)}" x="${-R*.72}" y="${-R*.72}" width="${R*1.44}" height="${R*1.44}"/></g>`;
      return locs?`<circle class="emap-dot" cx="${m.x.toFixed(2)}" cy="${m.y.toFixed(2)}" r="${(R*.42).toFixed(2)}"/>`:""}).join("");
    $("#eg").innerHTML=`<div class="emap card"><svg viewBox="0 0 ${MAP.W} ${MAP.H}" role="img" aria-label="${esc(tr("mapAria"))}">${baseMap()}<g>${mk}</g></svg></div>`;
    hud()};
  const draw=()=>{
    $("#eg").classList.toggle("is-map",S.enumView==="map");
    if(S.enumView==="map")return drawMap();
    $("#eg").innerHTML=groups.map(g=>{const f=found.filter(id=>g.ids.includes(id));const miss=over?g.ids.filter(id=>!foundSet.has(id)):[];
      const slot=(id,cls)=>{const t=BY[id];if(S.enumHide&&!over)return `<span class="eg-s hid ${cls}" aria-label="${esc(tr("found"))}">${I.check}</span>`;return `<button type="button" class="eg-s ${cls}" data-id="${t.id}"><img src="${L1(t)}" alt=""><span>${esc(t.name)}</span></button>`};
      return `<section class="eg ${g.ids.length>10?"wide":""}"><h4><span>${esc(g.label)}</span><span class="num">${f.length}/${g.ids.length}</span></h4><div class="eg-slots">${f.map(id=>slot(id,id===lastNew?"new":"")).join("")}${miss.map(id=>slot(id,"miss")).join("")}${over?"":Array.from({length:g.ids.length-f.length},()=>`<span class="eg-s empty"></span>`).join("")}</div></section>`}).join("");
    hud();
  };
  const tick=()=>{secs=Math.floor((Date.now()-t0)/1000);hud()};
  const startClock=()=>{if(t0||over)return;t0=Date.now();timer=setInterval(tick,1000)};
  const stop=()=>{if(timer)clearInterval(timer);timer=null;if(t0)secs=Math.floor((Date.now()-t0)/1000)};
  const add=id=>{found.push(id);foundSet.add(id);lastNew=id;bump(id,true);const ti=$("#ti");ti.value="";typeMsg("");ti.classList.remove("ok");void ti.offsetWidth;ti.classList.add("ok");draw();if(found.length===ts.length)finish()};
  const finish=()=>{if(over)return;over=true;stop();
    if(found.length<ts.length)ts.forEach(t=>{if(!foundSet.has(t.id))bump(t.id,false)});
    const prev=S.best[recKey];const better=!prev||found.length>prev.f||(found.length===prev.f&&secs<prev.s);if(better&&found.length){S.best[recKey]={f:found.length,s:secs};save()}
    const b=S.best[recKey];
    $("#ti").disabled=true;$$("#tf button,#giveUp",stage()).forEach(x=>x.disabled=true);
    $("#eres").innerHTML=`<div class="feedback ${found.length===ts.length?"ok":"no"}"><div><b>${esc(found.length===ts.length?tr("enumAll"):tr("enumResult",found.length,ts.length,mmss(secs)))}</b>${found.length===ts.length?esc(tr("enumResult",found.length,ts.length,mmss(secs)))+" · ":""}${esc(better&&found.length?tr("newRecord"):b?tr("enumBest",b.f,mmss(b.s)):"")}</div></div>`;
    draw();$("#restart").focus();
  };
  const conflict=(n,id)=>{for(const [a,set] of M.map){if(a.startsWith(n+" ")&&[...set].some(x=>x!==id&&!foundSet.has(x)))return true}return false};
  const ti=$("#ti");
  ti.addEventListener("input",()=>{if(over)return;if(ti.value.trim())startClock();ti.classList.remove("ok");
    const n=norm(ti.value);if(!n){typeMsg("");return}
    const r=M.match(ti.value,{fuzzy:false});
    if(r.kind==="ok"&&!foundSet.has(r.id)){if(!conflict(n,r.id)){add(r.id);return}typeMsg(tr("pressEnter",BY[r.id].name),false);return}
    typeMsg("")});
  $("#tf").addEventListener("submit",e=>{e.preventDefault();if(over)return;const v=ti.value.trim();if(!v)return;startClock();
    const r=M.match(v);
    if(r.kind==="ok"){if(foundSet.has(r.id)){typeMsg(tr("alreadyFound",BY[r.id].name),true);ti.select();return}add(r.id);if(r.fuzzy&&!over){const msg=tr("typoFix",BY[r.id].name);typeMsg(msg);clearTimeout(fixT);fixT=setTimeout(()=>{if($("#tmsg")&&$("#tmsg").textContent===msg)typeMsg("")},2600)}return}
    if(r.kind==="ambiguous"){const open=r.ids.filter(x=>!foundSet.has(x));if(!open.length){typeMsg(tr("alreadyFound",listOf(r.ids.map(x=>BY[x].name))),true);ti.select();return}typeMsg(tr("beMorePrecise"),true);return}
    typeMsg(tr("notRecognized"),true)});
  $("#giveUp").onclick=finish;
  const hb=$("#hideBtn");hb.onclick=()=>{S.enumHide=!S.enumHide;save();hb.setAttribute("aria-pressed",S.enumHide);closePop();draw();$("#ti").focus()};
  /* info popover instead of navigating away */
  const pop=$("#epop");let popId=null;
  const closePop=()=>{pop.hidden=true;popId=null};
  const openPop=(el)=>{const t=BY[el.dataset.id];if(popId===t.id){closePop();return}popId=t.id;
    pop.innerHTML=`<div class="epop-h"><img src="${L1(t)}" alt=""><div><div class="eyebrow" style="color:var(--muted)">${LBL(t.lg)} · ${esc(divLabel(t))}</div><b>${esc(t.name)}</b></div><button type="button" class="epop-x" aria-label="${esc(tr("close"))}">×</button></div>
      <dl><dt>${esc(tr("city"))}</dt><dd>${esc(t.place)}</dd><dt>${esc(isCFB(t)?tr("stadium"):tr("venue"))}</dt><dd>${esc(t.venue)}</dd><dt>${esc(foundedLabel(t))}</dt><dd>${t.founded}</dd><dt>${esc(titleName(t.lg))}</dt><dd>${t.titles}${t.last?` · ${esc(tr("lastShort"))} ${t.last}`:""}</dd></dl>
      <div class="epop-c">${t.colors.map(c=>`<i style="background:${c}"></i>`).join("")}</div>`;
    pop.hidden=false;const r=el.getBoundingClientRect(),pw=pop.offsetWidth,ph=pop.offsetHeight;
    let x=Math.min(Math.max(8,r.left+r.width/2-pw/2),innerWidth-pw-8),y=r.bottom+8;if(y+ph>innerHeight-8)y=Math.max(8,r.top-ph-8);
    pop.style.left=x+"px";pop.style.top=y+"px";pop.querySelector(".epop-x").onclick=closePop};
  $$("[data-ev]",stage()).forEach(b=>b.onclick=()=>{S.enumView=b.dataset.ev;save();$$("[data-ev]",stage()).forEach(x=>x.setAttribute("aria-selected",x===b));$("#dotSeg").hidden=S.enumView!=="map";closePop();draw();$("#ti").focus()});
  $$("[data-dots]",stage()).forEach(b=>b.onclick=()=>{S.enumDots=b.dataset.dots;save();$$("[data-dots]",stage()).forEach(x=>x.setAttribute("aria-selected",x===b));draw();$("#ti").focus()});
  $("#eg").addEventListener("click",e=>{const el=e.target.closest(".eg-s[data-id],.mk[data-id]");if(el){e.stopPropagation();openPop(el)}});
  const outside=e=>{if(!pop.hidden&&!pop.contains(e.target)&&!e.target.closest(".eg-s[data-id],.mk[data-id]"))closePop()};
  const esc_=e=>{if(e.key==="Escape"&&!pop.hidden)closePop()};
  document.addEventListener("click",outside);document.addEventListener("keydown",esc_);addEventListener("scroll",closePop,{passive:true});
  const unbind=()=>{document.removeEventListener("click",outside);document.removeEventListener("keydown",esc_);removeEventListener("scroll",closePop)};
  $("#restart").onclick=()=>{stop();unbind();modeEnum()};
  $$("[data-eg]",stage()).forEach(b=>b.onclick=()=>{enumGrp[lg]=b.dataset.eg;stop();unbind();modeEnum()});
  setCleanup(()=>{stop();unbind()});
  draw();setTimeout(()=>ti.focus(),30);
  const b=S.best[recKey];if(b)typeMsg(tr("enumBest",b.f,mmss(b.s)));
}
const listOf=a=>S.lang==="en"?listEN(a):listDE(a);

applyLang();route();
})();
