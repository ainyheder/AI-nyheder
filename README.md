# AI-nyheder

Internationale AI-nyheder på dansk med en læsevenlig forside, korte overblik og permanente artikelsider. Siden bruger almindelig HTML, CSS og JavaScript og fungerer direkte på den eksisterende GitHub Pages-opsætning. Der er intet byggetrin.

Nyhedsbrevet er slået fra. Det daglige GitHub-workflow er fjernet, og både nyhedsbrev og Gmail-prøver springes over, før de bruger AI eller sender mails. Ugens overblik på hjemmesiden opdateres fortsat via crawleren.

## Kommandocentralen

Åbn **`Indstillinger.html`**. Her er udgavens overblik, AI-redaktørens retning,
kilder, modeller og instruktioner, billedstil, læsertal og drift samlet.
Fejl og reserveudvælgelse vises som de faktisk er rapporteret ved sidste kørsel.
Centralen viser ingen påstået liveforbindelse og bruger ikke besøgstal, når
målingen mangler eller fejler.

Tryk **Tilslut projektmappe** i Chrome eller Edge og vælg denne projektmappe.
Centralen læser de tre rigtige indstillingsfiler og kan gemme direkte i dem:
`opsaetning/feeds.json`, `_redaktion/hjerner.json` og `opsaetning/redaktoer.md`.
Ukendte felter bevares. Hvis filen er blevet ændret udefra, afvises overskrivning,
og kladden beholdes. En lokal gemning efterfølges af commit og push i GitHub
Desktop; centralen udgiver ikke selv. I browsere uden mappeadgang kan ændrede
filer hentes enkeltvis og lægges på den viste placering.

Indstillinger, status og begrænsede nøgletal leveres i `data/kommando-data.js`,
så panelet også virker ved dobbeltklik uden en lokal server. Crawleren opdaterer
pakken ved afslutningen af hver kørsel. Lokalt skriver
`python3 kommandocentral.py` i stedet en Git-ignoreret `data/kommando-lokal.js`,
uden netværk, AI-kald eller udsendelser. Browseren bruger denne forhåndsvisning
ved åbning fra Finder eller localhost. Et pull med en ny delt statuspakke
gør automatisk den gamle lokale cache ugyldig. Dermed ændrer lokal
forhåndsvisning aldrig crawlerens Git-fil og skaber ikke konflikter med den.
Kun udgivelse på GitHub bruger `--offentlig`. Et nyt
pakketidspunkt gør ikke gamle målinger aktuelle. Tilslut projektmappen for at
læse indstillinger, der er ændret siden sidste pakke.

Forside-redaktøren styres med den almindelige tekst under **AI-redaktør**.
Trinnet **Kontrollér artiklen** under modeller er artikelkorrektur, ikke
forside-redaktøren. Under **Billeder & stil** ændres instruktionen til motivet;
den skifter ikke billedgenerator og genlaver ikke eksisterende billeder.
Cloudflare-billedgenerering er tilsluttet i koden; liveadgang er ikke verificeret lokalt. Ønsker, opgaver, historik
og den fulde læseranalyse er bevaret i de avancerede værktøjer, som centralen
linker til under **Drift & arbejdsrum**.

Regressioner: `python3 _redaktion/proeve-kommandocentral.py` kontrollerer
datapakken. `NODE_PATH=/sti/til/node_modules node _redaktion/proeve-kommando.js`
bruger jsdom til at kontrollere visninger og filgem uden rigtige filændringer.
Husk de nye `kommandocentral.py`, `assets/kommando.js`, `assets/kommando.css` og
`assets/kommando-start.js` sammen med indgangsfilen ved push.
`data/kommando-data.js` vedligeholdes af GitHub; genopfrisk den ikke lokalt.

## Ombygningen, september 2026

Forsiden har en tydelig hovedhistorie og to andre udvalgte historier. Under **Mere at opdage** fortsætter andre historier; de tre fra toppen gentages ikke. De tidligere blokke med “Kort fortalt” og de samme historier endnu en gang er fjernet. Topfeltet bliver til én kolonne på mobil og fungerer også uden illustrationer.

Søgning, emnefiltre og **Nyeste først** viser én samlet liste og skjuler topfeltet. Her kan også de udvalgte historier findes. Nulstilling genskaber forsiden. Artikelvisningen har større tekst og en begrænset linjebredde. Mobilmenu, tastaturbetjening, delelinks og browserens tilbage/frem understøttes. Læste artikler markeres lokalt; besøgstal ændrer ikke udvælgelsen.

Alle eksisterende sider i `artikel/` bruger det fælles læsedesign i `assets/artikel.css`. Deres artikler, kilder, permanente adresser og canonical-links er bevaret. Det store antal ændrede arkivfiler skyldes tilføjelsen af fælles CSS, en tilbagegenvej og tastaturadgang.

## Sparetilstand

Under **Modeller & instrukser** er sparetilstand slået til med højst fem nye artikler pr. almindelig kørsel. Det giver op til 15 nye artikler i de tre planlagte kørsler pr. døgn. Loftet kan ændres til 4, 5, 8, 12, 20 eller 40. Der vurderes højst tre gange så mange kandidater fra de seneste 48 timer. Allerede godkendte tekster bevares. Skribenten leverer indledning og rubrik sammen med artiklen. Kildekontrol og en mulig rettelsesrunde er bevaret. Ved afvisning efter rettelse venter et nyt forsøg på ændret kilde, titel, instruks eller modelvalg.

I sparetilstand vælger de eksisterende redaktionelle regler forsiden. AI-redaktionsmødet, separat dagsoversigt og kladder til sociale medier springes over. Ugens overblik fortsætter. Ved manuel genkørsel af arkivet eller et søgeord gælder det almindelige genkørselsbudget. Målingen i panelet viser input og output fra de Meta-svar, som indeholdt forbrugsdata i den seneste hentede rapport.

## Crawlerens tid og genoptagelse

Artikler skrives og kildekontrolleres i op til tre samtidige spor. Gemini
bruger ét spor af hensyn til fartgrænsen. Chefens opgaver og nye, ufærdige
artikler kommer før genbehandling af færdige artikler. Grænsen på 40 artikler uden sparetilstand
gælder arbejde, der mangler, så allerede færdige historier ikke optager pladser.
Kravene til kildekontrol og færdige tekster er uændrede.

Et crawl har 75 minutters AI-budget med særskilte budgetter for hvert trin.
Netværkskald under crawleren venter højst 180 sekunder ad gangen og begrænses
af den resterende tid. Budgettet stopper nye kald; det afbryder ikke et svar,
der allerede modtages. GitHub bruger derfor også en ydre grænse på 95 minutter,
så en hængende proces kan stoppes med tid til at gemme Actions-cachen.
Resuméer, vurderinger og billedmotiver bruger MiMo uden thinking; artikler og
kildekontrol beholder det. Dubletkontrollen genbruges ved helt uændret input.
Billeder laves løbende, højst otte pr. kørsel, og fritlægningsmodellen klargøres særskilt før billedkøb. Fritlægning får højst 180
sekunder pr. billede inden for trinnets tidsbudget. Egne originaler fra den aktuelle
billedstil kan forsøges fritlagt igen uden et nyt billedkøb. Ved fejl beholdes originalbilledet.

Mellemresultater og nye billeder gemmes i `_redaktion/.crawl-cache`, som er
Git-ignoreret og ikke udgives. GitHub gendanner og gemmer mappen, også når
crawleren fejler. Artikelarbejde genbruges i højst 24 timer og kun med samme
udgivne udgave som udgangspunkt. Chefbestilte ændringer gemmes først efter
udgavekontrollen; ved afvisning bevares de tidligere tekster. Ændrede instrukser
udløser fortsat ny behandling. `data/crawl-status.json` og Actions-resuméet
viser tid pr. trin og AI-opgave uden kildetekster eller API-nøgler. Summen af
AI-opgavernes tid kan overstige samlet køretid, fordi artikler behandles samtidig.

Offlinekontrol: `python3 _redaktion/proeve-crawl-drift.py` tester bl.a.
parallel godkendelse/afvisning, genoptagelse, billedgenbrug og opbrugt budget.
Den faktiske svartid og udgivelse skal måles ved første GitHub-kørsel efter upload.

Seneste tekniske kontrol: [workflowgennemgang 6. november 2026](_redaktion/workflow-gennemgang.md), med produktionsmålinger, rettelser og åbne driftspunkter.

## AI-model

De aktive teksttrin og forsideredaktøren bruger **Meta Muse Ember 1.1** (`muse-ember-1.1`) med minimalt ræsonnement til vurdering, dubletter og billedmotiver og lavt niveau til skrivning og kontrol. Billeder bruger fortsat FLUX.2 Klein 4B via Cloudflare. Nyhedsbrevene er slået fra.

GitHub Actions læser `META_API_KEY` fra repository secrets til nyhedskørslen og den manuelle modelopdatering. Nøglen til [Meta Model API](https://dev.meta.ai/docs/overview) skal kun ligge i GitHub. Under **Modeller & instrukser** i `Indstillinger.html` kan du vælge Muse til enkelte teksttrin eller til alle på én gang. Gem og push `_redaktion/hjerner.json` for at aktivere nye valg.

Modellen på hvert trin har forrang. GitHub bruger Meta som daglig udbyder, medmindre variablen `AI_UDBYDER` er sat. Hvis alle kald til resuméer og artikler fejler, stopper udgivelseskontrollen før commit, og den tidligere udgave bliver liggende.

## Sådan udvælges nyhederne

`crawler.py` henter kilderne og får AI til at vurdere hver historie. Uden sparetilstand holder **redaktøragenten** derefter et redaktionsmøde med den valgte model. Den kan vælge hovedhistorier anderledes end den gamle pointliste. Den godkendte plan styrer forsiden, billedbudgettet, dagens overblik og kandidater til sociale opslag. `redaktion.py` er reserve og bruges fortsat til arkivets prioritering og ugens indhold.

Kildelisten har **12 aktive internationale kilder**: direkte modelnyheder, åbne modeller, praktiske tests og internationale medier. Den brede arXiv-strøm og Hacker News-søgningen er pauset. Dansk er formidlingssproget; Danmark eller EU giver ingen bonus i udvælgelsen. Se [kildegennemgangen](opsaetning/kildegennemgang.md) for adresser, begrundelser og adgangsbegrænsninger. `python3 opsaetning/proev-kilder.py` kontrollerer kilderne uden AI-kald, filændringer eller udsendelser. Husk også den nye `nyhedskilder.py` ved upload; den læser Anthropic og xAI direkte fra deres nyhedsoversigter.

### Redaktøragenten

- **Redaktionens retning:** Redigér `opsaetning/redaktoer.md` på almindeligt dansk. Filen læses ved hvert møde. Her står allerede præferencen for nye modeller, konkrete muligheder og variation.
- **Hukommelse:** Op til syv døgns tidligere forsider gemmes i `data/redaktoer-hukommelse.json`. Agenten får de seneste udgaver og en samlet oversigt over ugens tidligere omtaler. Mislykkede møder gemmes ikke som udgivne forsider.
- **Kildeadgang:** Agenten bruger ægte API-værktøjskald til at finde i kandidatlisten, læse kendte kilder og følge officielle henvisninger fundet i materialet. Den har ikke en generel websøgning. Kildetekster behandles som data; manglende adgang markeres som et RSS-resumé eller utilgængelig kilde.
- **Skriveopgaver:** Agenten vælger op til tre historier, bestiller en konkret vinkel og kan samle dokumenterede omtaler. Dens opgaver får plads før pointlisten i skrivebudgettet. Et ændret kildegrundlag eller en ændret opgave kan udløse omskrivning af en cached artikel.
- **Kontrol:** Skribentens udkast og hele udgaven kontrolleres mod de læste kilder. Et afvist udkast erstatter ikke en gemt artikel. Afviser slutkontrollen udgaven, gendannes også de tidligere artikeltekster. Nye kildehenvisninger følger med både i læseren og på den permanente artikelside.
- **Drift:** Højst fire researchrunder, otte kildehentninger og derefter op til tre runder til aflevering og rettelser. Ét afsluttende udgavetjek kommer efter skrivningen. Skrive- og korrekturkald følger crawlerens eksisterende budget med de tre chefvalgte historier først. Ved uændrede kandidater og instruktioner kan en kontrolleret plan genbruges i fire timer. Fejl bruger en stadig gyldig plan på højst 24 timer eller pointlisten.

`data/redaktoer-status.json` viser status, begrundelser, skriveopgaver, modelkald, kildehentninger og både agentens og pointlistens udvalg. Rå kildetekster og API-nøgler gemmes ikke i status eller hukommelse. De nye datafiler kommer automatisk med i den eksisterende GitHub-workflow.

Agenten bruger den nøgle, der hører til den valgte model. Nøglen bliver på GitHub. En lokal kørsel uden nøgle bruger reserven. Der er ikke foretaget et betalt modelkald i udviklingstesten; testene dokumenterer funktion og integration, ikke et målt kvalitetsløft fra modellen.

En separat sammenligning kan køres uden at udgive, omskrive artikeldata eller sende noget:

```bash
# Ingen model- eller kildekald: kontrol af datakopi og pointlistens udvalg.
python3 opsaetning/proev-redaktoer.py --rapport /tmp/redaktoer-proeve.json

# Med nøgle i miljøet: afgrænset redaktionsmøde og sammenligning på samme data.
python3 opsaetning/proev-redaktoer.py --live --rapport /tmp/redaktoer-proeve.json
```

Brug `--data /sti/til/articles.json` til en anden nyhedsdag. Rapporten angiver eksplicit, om agenten faktisk blev kaldt. Den separate prøve godkender ikke en udgave til udgivelse; det gør crawlerens fulde arbejdsgang efter skrivning og kontrol.

### Reserveudvælgelsen

| Kriterium | Vægt | Spørgsmål |
|---|---:|---|
| Nyhedsværdi | 30 % | Hvad er faktisk nyt? |
| Betydning | 25 % | Hvilke konkrete følger har det for mennesker? |
| Brugbarhed | 25 % | Kan læseren bruge indsigten eller træffe et bedre valg? |
| Dokumentation | 20 % | Hvor godt understøtter det tilgængelige materiale påstanden? |
| Geografisk bonus | 0 % | Internationale nyheder vurderes uden bonus for Danmark eller EU. |

**Modellanceringer er førsteprioritet.** Bekræftede nye AI-modeller og modelversioner får 36 ekstra prioritetspoint de første 48 timer. Derefter halveres bonussen for hver yderligere 48 timer og bortfalder efter en uge. Alle historier får desuden et stærkere aktualitetsfradrag efter tre døgn. Det giver friske historier plads uden tilfældig rotation. Forskellige modellanceringer straffes mindre for at dele kategori. Almindelige produktfunktioner, plugins, kundecases, tests og rygter tæller ikke som modellanceringer. Et smalt produktfilter afviser også åbenlyse fejlvurderinger, fx ChatGPT til en bestemt branche, selv når AI har sat modelflaget forkert.

AI giver hvert kriterium 0–5 og skriver en kort begrundelse samt eventuelle forbehold. Vurderingen bygger på det medsendte kildemateriale; den er ikke en selvstændig faktakontrol. Manglende oplysninger må ikke opfindes. Resultater matches med artikel-id og valideres, før de caches.

Udvælgelsen tager derefter højde for kildens **udgivelsesdato**, og gentagelser af samme kilde, kategori eller hovedaktør får et fradrag. Flere omtaler giver ikke i sig selv flere point. En vigtig forskningshistorie kan fortsat få en hovedplads. Reklameprægede opslag, perifert AI-stof, svagt dokumenterede historier og rygter får ingen hovedplads. På stille dage vises færre udvalgte historier.

Omtaler af samme historie samles ved fælles kildelinks, ens fulde overskrifter eller en entydig navngiven modellancering inden for syv døgn, fx Suno v6. Kildelinks og originale delelinks bevares. URL-sporing ignoreres, men betydende parametre bevares. Fælles firmanavn er ikke nok. Modelvarianter, sammenligninger, API-adgang og regionsspecifikke udgivelser samles ikke på modelnavnet alene. Ukendte navnevarianter springes over frem for at gætte. Reglerne findes både i Python og JavaScript og ændrer ikke de gemte artikeltekster.

En artikel kan blive i overblikket i op til syv døgn efter udgivelsen, selv om den falder ud af kildens RSS-feed. Kilder, der er slået fra, eller har `kun_aktuel`, genindlæses ikke fra arkivet. Hvis samtlige aktive kilder fejler, stoppes kørslen, så den eksisterende udgave bevares.

### Overgang fra gamle vurderinger

Vurderinger gemmes i artiklens `redaktion`-felt med versionsnummer. Version 3 tilføjer et eksplicit `model_lancering`-felt. Version 2-vurderinger og deres forbehold bevares, indtil de kan opdateres. En konservativ tekstanalyse prioriterer eksisterende modellanceringer med det samme. Ved næste kørsel med en fungerende AI-nøgle får op til 120 artikler den nye vurdering, i portioner på 12. Resten fortsætter ved næste kørsel. Artikler helt uden delvurderinger bruger den eksisterende `prio` med den nye modelprioritet og aktualitetslogik. Der skal ikke slettes data eller indstilles nye secrets.

Normalt prioriteres de 40 vigtigste artikler til dyb behandling med redaktørens opgaver forrest. Et manglende billede giver et almindeligt tekstlayout og påvirker ikke historiens placering.

## Læserfunktioner

Overblikket **AI på 30 sekunder** genbruger de første tre udvalgte historiers
resuméer. Nøgletallene i artiklerne tegnes i browseren. Ingen af delene
kræver ekstra modelkald. **Gemte** bruger `gemteArtikler` i browserens
localStorage til artiklernes overskrifter og lokale links.

De fælles funktioner og mobilmenuen ligger i `assets/magasin.js` og
`assets/magasin.css`. Logoerne i `assets/maerker` kommer fra
[Lobe Icons](https://github.com/lobehub/lobe-icons) under
[MIT-licensen](assets/maerker/LICENSE.txt). De vælges ud fra rubrikken.

`assets/overblik.js` vælger grafik fra `assets/lys` til historier uden egen
illustration ud fra rubrik og kategori. Billedkøen i crawleren bruger fortsat
kun feltet `billede` til historiens egen illustration. Den forsøger højst
otte gange pr. kørsel og springer tidligere filterafviste forslag over,
så længe billedgrundlaget er uændret.

**Nyt siden sidst** sammenligner links med den forrige forside i
`sidsteUdgave`. **Mine interesser** bruger `mineInteresser` i localStorage.
Begge felter slettes via siden om privatliv. **AI-trends** tæller
overskrifter og kategorier i den aktuelle udgave. **Læs også** prioriterer
fælles emner, kategorier og virksomheder. På forsiden følger bladring et
eventuelt filter. Direkte artikellinks bruger rækkefølgen i det offentlige
nyhedsfeed.

Når **Vis mine interesser først på forsiden** er valgt, står matchende
historier først i deres oprindelige rækkefølge. De øvrige kan stadig læses.
Slå valget fra for at få redaktionens rækkefølge tilbage. Indstillingen
ligger som `personligForside` i den samme browser.

## Arkiv, oplæsning og delingskort

* `arkiv.html` søger i overskrifter og resuméer i `data/arkiv.json`. Crawleren
  bygger registret ud fra de samme sider som artiklernes sitemap. Til lokal
  genopbygning fra sitemappet køres `python3 _redaktion/arkiv.py`.
* **Læs højt** bruger browserens talesyntese med dansk som sprog. En lokal
  dansk stemme foretrækkes. Stemmer og tilgængelighed afhænger af enheden.
  Arkivet henter den enkelte artikels tekst ved tryk på **Lyt**. Efter
  pause fortsætter afspilleren fra starten af det aktuelle tekststykke.
* `_redaktion/delingskort.py` laver delingskort på 1200 × 630 pixels til
  aktuelle og kommende artikler. Filnavnet afhænger af indholdet. Bevar
  tidligere kort, som permanente sider og delte links henviser til.
  `_redaktion/inter-latin.ttf` er en ukomprimeret udgave af projektets
  Inter-skrift under [SIL OFL](assets/fonts/OFL-Inter.txt).
* Test med `node _redaktion/proeve-arkiv.js` (jsdom) og
  `python3 _redaktion/proeve-delingskort.py` (Pillow).

## Se siden lokalt

Fra projektmappen:

```bash
python3 -m http.server 8000
```

Åbn `http://localhost:8000`. Brug en webserver; dobbeltklik på HTML-filen kan ikke hente JSON-data.

Genberegn forsiden på eksisterende artikler, uden netværk, AI-kald eller udsendelser:

```bash
python3 crawler.py --opdater-forside
```

Kommandoen opdaterer kun `forside`-metadata i `data/articles.json`. Artikeltekster og deres opdateringsdato ændres ikke.

Et fuldt crawl startes med `python3 crawler.py`. Det bruger de konfigurerede API-nøgler og den eksisterende automatisering, herunder eventuelle aktiverede sociale opslag. Til almindelig lokal designkontrol er et fuldt crawl unødvendigt.

## GitHub og automatisk opdatering

Nyhederne hentes kl. 07, 15 og 23 dansk tid. `.github/workflows/crawl.yml` følger `Europe/Copenhagen` året rundt. Push starter ingen nyhedsproduktion. Koden og indstillingerne fra `main` bruges ved næste kørsel. En ekstra kørsel kan startes manuelt i GitHub Actions. Kun en udtrykkelig manuel genkørsel med `ja` eller et søgeord kan omgå spareloftet, mens sparetilstand er slået til.

Jobbet deler kø med modelkataloget. Det tester først koden, kører crawleren og kontrollerer filerne før commit. Jobbet har en tidsgrænse på 120 minutter eller 180 minutter ved manuel kørsel.

Tekstmodellen anvender den valgte udbyders nøgle, som standard `META_API_KEY` i GitHub. FLUX kræver `CLOUDFLARE_ACCOUNT_ID` og `CLOUDFLARE_AI_TOKEN` eller et egnet `CLOUDFLARE_API_TOKEN`; Gemini-billeder kræver `GEMINI_API_KEY`. Eksisterende udbydervalg via `AI_UDBYDER` og individuelle instrukser i `_redaktion/hjerner.json` er bevaret. Ingen API-nøgler må lægges i kildekoden.

Ved upload skal de nye filer også med: især **`redaktion.py`, `assets/nyheder.css`, `assets/nyheder.js` og `assets/artikel.css`**. Ombygningen er lavet i det eksisterende projekt; den kræver hverken ny hosting eller et nyt repository.

## Filer

| Fil | Ansvar |
|---|---|
| `index.html` | Forsidens struktur og navigation |
| `assets/nyheder.css` | Forside og læsevisning på mobil og pc |
| `assets/nyheder.js` | Data, filtre, søgning, artikelvisning og fallback-sortering |
| `assets/artikel.css` | Læsedesign for permanente artikelsider |
| `crawler.py` | Kilder, AI-kald, cache, artikler og øvrig automatisering |
| `redaktion.py` | Vurderingsprompt, validering, aktualitet og udvælgelse |
| `opsaetning/feeds.json` | Nyhedskilder og deres indstillinger |
| `data/articles.json` | Genererede artikler og fælles forsidevalg |
| `opsaetning/opgrader-gamle-artikelsider.py` | Opgraderer gamle artikelsider uden at omskrive teksterne |

## Kontroller

Udvælgelse, cache, id-matching, datoer, kilderegler og offline-opdatering:

```bash
python3 _redaktion/proeve-redaktion.py
python3 _redaktion/proeve-redaktoer-agent.py
```

Forsidens DOM-adfærd testes med JSdom. Afhængigheden kan installeres uden for projektet:

```bash
npm install --prefix /tmp/ai-news-checks --no-audit --no-fund jsdom@26.1.0
NODE_PATH=/tmp/ai-news-checks/node_modules node _redaktion/proeve-forside.js
```

Prøven kontrollerer rigtige artikler, Python/JavaScript-enighed, unikke pladser på forsiden, samlede kilder, filtre, søgning, pagination, læser, fokus, historik, gamle links, blokeret lokal lagring og fejltilstande. Tiden er fastlåst til testdataenes udgave, så testen ikke fejler, blot fordi en artikel bliver gammel. En ekstra JSON-kopi kan kontrolleres med `AI_NEWS_DATA=/sti/til/articles.json` uden at ændre data i Git. Den tester DOM-adfærd, ikke pixel-layout i en rigtig browser.

Eksisterende crawlerregressioner:

```bash
PYTHONPATH=. python3 _redaktion/proeve-arv.py
PYTHONPATH=. python3 _redaktion/proeve-tid.py
PYTHONPATH=. python3 _redaktion/proeve-modelvalg.py
PYTHONPATH=. python3 _redaktion/proeve-kilder.py
```

Opgradering af ældre artikelsider kan kontrolleres uden at skrive:

```bash
python3 opsaetning/opgrader-gamle-artikelsider.py --toerloeb
```

### Modelvalg og modellister
Under **Modeller & instrukser** kan du folde de enkelte trin ud og vælge model og instrukser. Forsideagenten understøtter DeepSeek, Meta, OpenAI og Xiaomi MiMo. Billedgeneratoren understøtter FLUX og Gemini.
Vælg i menuen eller skriv et nyt API-ID. Manuelle modeller gemmes i feltet
`modeller` i `_redaktion/hjerner.json`; de er ikke adgangskontrolleret.

Modellisterne opdateres kun manuelt. Knappen **Opdatér modelliste** i
indstillingerne åbner workflowen **Opdatér modellister** på GitHub. Vælg
**Run workflow** for at starte den. Der er hverken tidsplan eller push-trigger.
Den bruger de eksisterende GitHub Secrets, henter alle sider fra API'erne og
bevarer sidste gode liste ved fejl. Den starter ingen artikelgenerering eller
opslag. Pull i GitHub Desktop og genindlæs centralen for at se nye modeller.
Dine modelvalg ændres aldrig af en katalogopdatering. Centralen beder ikke om
API-nøgler og har ingen adgang til at skrive til GitHub.

### Adgang til kommandocentralen
`Indstillinger.html` er et lokalt værktøj. Det kan kun skrive til en mappe,
som brugeren selv har givet browseren adgang til. Udgivelse kræver stadig
commit og push med skriverettigheder til repository'et.

`_config.yml` udelukker centralen, dens data, opsætning og interne statusfiler
fra GitHub Pages' almindelige Jekyll-udgivelse. Det er ikke adgangskontrol for
selve GitHub-repository'et: er repository'et offentligt, kan filerne og deres
historik stadig læses dér. Fortrolige indstillinger kræver privat opbevaring.
API-nøgler skal fortsat kun ligge i GitHub Secrets. Ved skift til en anden
udgivelsesmetode skal den samme udelukkelse bevares i byggetrinnet.

### FLUX.2 Klein 4B
Billedgeneratoren er valgt i `_redaktion/hjerner.json` som
`@cf/black-forest-labs/flux-2-klein-4b`. Nye illustrationer genereres i 1024×576
via Cloudflare Workers AI. Eksisterende billeder genbruges. Ved fejl bruges
ikke automatisk den dyrere Gemini-model.

Efter generering forsøger `_redaktion/fritlaeg_billede.py` at fjerne baggrunden
med **BiRefNet General** (`birefnet-general`, via `rembg[cpu]==2.0.84`). Det kører
på CPU i GitHub Actions uden ekstra API-nøgle. Modellen caches mellem kørsler.
Resultatet er en gennemsigtig WebP med plads om motivet; JPG-originalen bevares
og bruges til delingskort. Eksisterende billeder fritlægges ikke automatisk.
Hvert forsøg har 180 sekunders tidsloft. Fejl, manglende biblioteker og grove
maskefejl giver JPG som reserve uden et nyt betalt billedkald. Maskekontrollen
kan ikke bevise, at alle vigtige genstande er bevaret; motivprompten undgår
derfor flammer, røg, glas, tunge skygger og underlag, der let fjernes forkert.
Prøver: `python3 _redaktion/proeve-fritlaegning.py` og
`python3 _redaktion/proeve-flux.py` (ingen netværk eller modeldownload).

GitHub Actions bruger `CLOUDFLARE_ACCOUNT_ID` og enten `CLOUDFLARE_AI_TOKEN`
eller det eksisterende `CLOUDFLARE_API_TOKEN`. Tokenet skal have Workers AI
Edit-adgang til kontoen; et token med kun analytics-adgang er utilstrækkeligt.
Tokens gemmes kun som GitHub Secrets. Liveadgang er ikke verificeret lokalt.

### Redaktionelle instruktioner (12.09.2026)
De 14 aktive tekstprompts og billedgeneratorens stil er gennemgået og gemt
i `_redaktion/hjerner.json`. Forsideagentens retning ligger fortsat i
`opsaetning/redaktoer.md`. Begge redigeres gennem Indstillinger.html.
“Gendan indbygget standard” fjerner den aktive overstyring for det valgte trin.

Instrukserne prioriterer internationale modellanceringer, skelner mellem
annoncering/adgang/testresultater, reducerer dubletter og tillader korte
artikler uden fyld. Motivbeskrivelser skrives på engelsk til FLUX; læsertekster
er danske. Manglende kildebelæg må ikke udfyldes med gæt.

Særinstrukser for forskning, dybde, kildekontrol og manglende videotranskript
bevares også med egne prompts. `proeve-redaktionsprompter.py` tester, at de
aktive instrukser når API-transporten. Testene genererer ikke artikler eller
billeder og dokumenterer derfor ikke modellernes faktiske outputkvalitet.
Ændrede vurderingsinstrukser genvurderer op til 120 aktuelle artikler pr. kørsel.
Ændrede skrive- eller kontrolinstrukser genbehandler de aktuelle topartikler
inden for det normale loft på 40. Kun godkendte svar opdaterer cachen;
et afvist eller manglende kontrolsvar bevarer den tidligere tekst. Ældre arkivsider
og eksisterende billeder genproduceres ikke automatisk ved promptændringer.

### Workflowgennemgang (12.09.2026)

Den lokale status og den senest undersøgte status på GitHub viste begge en
mislykket aflevering efter syv modelrunder. Agenten manglede en gyldig
begrundelse eller skriveopgave, og havde ingen runde tilbage til at rette den.
Den nye arbejdsgang reserverer tid til rettelser og viser den konkrete
valideringsfejl i kommandocentralens eksisterende statusfelt.

Forløbet er nu: **hent → vurder → saml dubletter → redaktionsmøde → skriv og
kontrollér → godkend udgaven → illustrér → generér sider → kontrollér filer → commit**.
Billeder laves først efter udgavekontrollen og kun til de tre fremhævede
historier. Samlede dubletter kommer ikke tilbage i dagens overblik eller de
sociale kandidater. Et ændret udvalg kan opdatere dagens overblik inden for
samme tidsblok. En godkendt tom udgave bliver ikke fyldt op fra pointlisten.

Alle nye artikeludkast kræver godkendelse, også når de ikke er bestilt af
forsideagenten. De gamle separate AI-kald, som ændrede rubrik og betydning efter
artikelkontrollen, er fjernet fra det automatiske forløb. Kvalitetsarbejdet sker
nu i skrivning og kontrol med kildematerialet vedlagt.

`python3 _redaktion/proeve-workflow.py` afprøver fejl, rettelser, cacheændringer,
samlet udvælgelse og rækkefølgen i crawleren med isolerede testdata.
`python3 _redaktion/kontroller-udgave.py` kontrollerer de faktiske lokale
artikeldata, referencer, XML-filer og mergekonflikter uden at ændre noget.
Kontrollen før commit gælder hjemmesidens filer; den er ikke en transaktion
omkring eventuelle sociale udsendelser, som fortsat er
selvstændige sideeffekter i crawleren. Et push, der kolliderer med en nyere
ændring på GitHub, overskriver aldrig den nyere ændring med force-push.

Der er ikke kørt et betalt redaktionsmøde eller sendt noget under gennemgangen.
Testene dokumenterer arbejdsgangen; næste rigtige kørsel skal vise, om modellen
afleverer korrekt og vælger bedre historier. Agenten har fortsat et afgrænset
kildekatalog og kan ikke opdage lanceringer, som ingen af kilderne dækker.


### Xiaomi MiMo og ræsonnement pr. trin (22.09.2026)

I **Indstillinger → Modeller & instrukser** kan teksttrinene nu vælge
`mimo-v2.6-flash`, `mimo-v2.6-pro` og `mimo-v2.6-pro-ultraspeed`.
GitHub-workflows bruger den eksisterende secret `XIAOMI_API_KEY` til Xiaomis
API. Modelliste-opdateringen henter også Xiaomi og filtrerer TTS/ASR fra.
Forsideagenten kan vælge Meta, OpenAI, DeepSeek eller Xiaomi MiMo. Billedgeneratoren bruger FLUX/Gemini.
Eksisterende aktive modelvalg ændres ikke.

Modeldialogen har et **Ræsonnement · reasoning**-felt:

- DeepSeek Flash/V4 Pro: fra, low, high, max. Standard er projektets fælles high.
- MiMo 2.6 Flash/Pro/Pro UltraSpeed: til eller fra; standard er til.
- Gemini 3 Flash/Flash-Lite: modellens dokumenterede niveauer. 3.5/3.6 Flash
  tilbyder minimal/low/medium/high; 3.7/3.8 Flash og 3.1 Pro tilbyder low/medium/high.
- Gemini 3.1 Flash Image/Flash-Lite Image: minimal eller high.
- Gemini 2.5: dynamisk eller eget tokenbudget; Flash/Flash-Lite kan også slås fra.
  Pro tillader 128–32768 tokens, Flash 1–24576 plus fra, Flash-Lite 512–24576 plus fra.
- Ukendte model-ID'er bruger modelstandarden, indtil deres muligheder er verificeret.
  FLUX og billedmodeller uden justerbare niveauer har intet niveauvalg.

Valget gemmes som `thinking` i det enkelte trin i `_redaktion/hjerner.json`,
fx `"high"`, `"enabled"` eller `"budget:2048"`. Det følger også
forsideagentens værktøjskald. Skift af model nulstiller ræsonnement til
standard, så en udbyders niveau aldrig sendes til en anden. Ved fallback
bruges reservemodellens standard. Ræsonnement ændrer ikke JSON-formatkravene.

Regler og officielle kildelinks findes i `_redaktion/reasoning.json` og deles
af API-valideringen og modelmenuen. Nye modeller fra API-kataloget får ikke
automatisk gættede ræsonnementsniveauer. Kilder:
[Xiaomi Chat API](https://mimo.mi.com/docs/en-US/api/chat/openai-api),
[DeepSeek thinking](https://api-docs.deepseek.com/zh-cn/guides/thinking_mode/),
[Gemini thinking](https://ai.google.dev/gemini-api/docs/generate-content/thinking),
[Gemini billeder](https://ai.google.dev/gemini-api/docs/generate-content/image-generation).

`python3 kommandocentral.py` opdaterer den lokale indstillingsvisning.
Genindlæs siden, vælg model og ræsonnement, og gem i projektmappen. Som hidtil
træder ændringer i GitHub-kørslerne i kraft efter commit/push.
`python3 _redaktion/proeve-reasoning.py` tester transport, nøgleadskillelse,
fejlsvar og gyldige/ugyldige niveauer uden livekald. DOM-testen
`_redaktion/proeve-kommando.js` tester valg, modelskift, tokenbudget, gemning og nulstilling.


Knappen **Skift tekstmodel** under Modeller & instrukser ændrer model
og ræsonnement for alle teksttrin i oversigten på én gang, inklusive
redaktøragenten og motivbeskrivelsen. Fællesvalget viser
Meta, OpenAI, DeepSeek og MiMo, som også understøttes af redaktøragenten. Alle instrukser
og øvrige felter bevares; **Generér illustrationer** ændres ikke. Ændringerne
lægges i kladden og gemmes med den almindelige Gem-knap.

### OpenAI som tekstmodel

Under **Indstillinger → Modeller & instrukser** kan du også vælge OpenAI-modeller til teksttrinene og forsideagenten, enkeltvis eller med **Skift tekstmodel**. Eksisterende valg ændres ikke. Modelmenuen indeholder et udvalg, og flere GPT-model-ID'er kan tilføjes manuelt eller hentes med **Opdatér modelliste**. Adgang afhænger af din OpenAI-konto og modellens understøttelse af tekst og værktøjskald. For GPT-6.1 Terra, GPT-6.1 Sol, GPT-6 Astra, GPT-6 Sol og GPT-6 Luna kan ræsonnement vælges pr. trin; standarden bruges, hvis der ikke vælges et niveau.

Tilføj `OPENAI_API_KEY` som repository secret på GitHub. Modelopdateringen og crawleren får derefter adgang til nøglen. Ved lokal kørsel sættes samme miljøvariabel lokalt. Et valgt OpenAI-trin falder tilbage til den daglige model ved manglende nøgle eller API-fejl. Brug af OpenAI API kan medføre udgifter.

Ved xAI HTTP 403 kan crawleren bruge den officielle releaseoversigt i
`docs.x.ai/developers/release-notes`. De daterede opdateringer får separate
links og kildetekster; de dækker API- og modelnyheder. Browserudfordringer på
OpenAI-artikelsider registreres fælles under en kørsel, så de samme blokerede
artikelsider ikke hentes igen for hver kandidat. Næste kørsel prøver igen.
Feedets korte resumé bruges fortsat ikke som erstatning for en fuld kilde.
