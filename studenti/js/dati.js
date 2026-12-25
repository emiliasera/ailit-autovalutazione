/* Autovalutazione AILit per studenti — dati delle competenze.
   Fonte: OECD / Unione europea (2026), «Preparare gli studenti all'era dell'IA», CC BY 4.0.
   Adattamento: domande, spiegazioni, approfondimenti e sfide scritti per studenti dai 14 anni;
   i tre livelli riprendono le «aspettative sugli studenti» del framework, riscritte in prima persona.
   Campi: id stabile · s nome breve · q domanda · e spiegazione · a approfondimento · l livelli Base, Intermedio, Avanzato
          · sfida prossimo passo da fare da soli · f enunciato ufficiale · x attività «In classe» (per il docente). */
window.AILIT_LIVELLI = ["Non ancora", "Base", "Intermedio", "Avanzato"];
window.AILIT_NON_ANCORA = "Per ora nessuna delle frasi qui sotto mi descrive.";
window.AILIT_AMBITI = [
{ id:"I", nome:"Interagire con l'IA", breve:"Interagire", colore:"var(--d1)", testo:"var(--d1t)",
  sub:"Riconoscere l'IA, capire come funziona e valutare quello che produce. È la base di tutto il framework.",
  items:[
{ id:"i1", s:"Riconoscere l'IA",
  q:"Mi accorgo di dove c'è l'IA intorno a me?",
  e:"L'IA non è solo nei chatbot. È nei video che i social ti propongono, nei filtri delle foto, nel navigatore, nella tastiera che completa le parole. Spesso lavora senza farsi vedere.",
  a:"Alcune app sono progettate per tenerti collegato il più a lungo possibile: le «serie» di giorni consecutivi, i personaggi con un nome, le risposte sempre gentili e d'accordo con te. Non sono dettagli casuali: servono ad aumentare il tempo che passi nell'app. Accorgersi di quando uno strumento cerca di convincerti, invece di informarti, fa parte di questa competenza.",
  l:["So riconoscere dove c'è l'IA nelle app e negli oggetti che uso ogni giorno.",
     "So fare esempi di come l'IA ha influenzato le mie scelte: che cosa guardo, ascolto, leggo o compro.",
     "So spiegare come l'IA può cambiare idee e comportamenti delle persone, quando comprano, studiano, lavorano o votano."],
  sfida:"Per un giorno, conta quante volte incontri l'IA senza cercarla: suggerimenti, filtri, correzioni automatiche. Poi chiediti quale di queste ti ha fatto cambiare una scelta.",
  f:"Riconoscere il ruolo e l'influenza dell'IA in diversi contesti.",
  x:"Il gioco «IA o non IA?»: la classe smista oggetti e app di uso quotidiano a seconda che usino o no l'IA, poi discute i casi dubbi." },
{ id:"i2", s:"Spiegare come funziona",
  q:"So spiegare come funziona l'IA senza parlarne come di una persona?",
  e:"Diciamo spesso «l'IA pensa» o «l'IA ha capito». Non è così: l'IA calcola la risposta più probabile partendo dai dati con cui è stata addestrata. Non capisce davvero e non prova emozioni, anche quando sembra.",
  a:"Molti strumenti sono costruiti per sembrare umani: hanno un nome, una voce amichevole, scrivono «penso» o «mi dispiace». Queste scelte aumentano la fiducia, ma non cambiano il funzionamento: dietro c'è sempre un calcolo sui dati. Per questo il framework ricorda che l'IA non è umana e non va trattata come un amico o come una persona di cui fidarsi.",
  l:["So che l'IA non è una persona: produce risposte in base agli schemi che trova nei dati, senza capire davvero.",
     "So spiegare come funziona uno strumento di IA preciso e smontare idee sbagliate, come «l'IA ha sempre ragione».",
     "Quando parlo di IA scelgo parole precise («genera», «calcola», «prevede»), perché so che le parole cambiano quanto ci fidiamo."],
  sfida:"Ascolta come parlano dell'IA amici, video o giornali. Trova una frase che la fa sembrare una persona e riscrivila in modo corretto.",
  f:"Descrivere il modo in cui i sistemi IA svolgono le attività, utilizzando un linguaggio che analizzi e chiarisca le convinzioni errate più comuni.",
  x:"La classe raccoglie frasi comuni sull'IA («l'IA pensa», «l'IA capisce»), individua quelle fuorvianti e le riscrive in modo corretto." },
{ id:"i3", s:"Controllare le risposte",
  q:"Controllo se l'IA ha ragione prima di fidarmi?",
  e:"L'IA può sbagliare o inventare informazioni che sembrano vere: si chiamano «allucinazioni». Prima di usare una risposta bisogna controllarla, poi decidere se tenerla, correggerla o scartarla.",
  a:"Se chiedi all'IA di raccontare un evento storico, può darti versioni diverse e tutte convincenti. Per scegliere quale usare in una relazione servono le fonti: documenti dell'epoca, manuali, studi. Lo stesso vale per una notizia, un consiglio sulla salute o le informazioni su un locale: l'IA può avere dati vecchi o sbagliati.",
  l:["So che le risposte dell'IA possono contenere errori e so come controllarle da solo.",
     "Confronto le risposte dell'IA con fonti affidabili, come il libro, un sito ufficiale o l'insegnante, e guardo se servono davvero al mio compito.",
     "Decido se usare una risposta così com'è, correggerla o scartarla, e so spiegare perché."],
  sfida:"La prossima volta che vedi una risposta dell'IA, tua, di un compagno o in un video, controlla un'informazione su una seconda fonte. Coincidono?",
  f:"Valutare se gli output dell'IA debbano essere accettati, modificati o rifiutati.",
  x:"Gli studenti confrontano la soluzione di un problema data dall'IA con il procedimento spiegato in classe e cercano eventuali errori." },
{ id:"i4", s:"Suggerimenti personalizzati",
  q:"Capisco perché un'app mi propone proprio quei contenuti?",
  e:"Social, piattaforme di video e musica e negozi online usano i tuoi dati (che cosa guardi, per quanto tempo, che cosa clicchi) per prevedere che cosa ti piacerà. Così puoi scoprire cose nuove, ma anche vedere sempre le stesse.",
  a:"Quando un social mostra a ognuno contenuti diversi, persone diverse possono farsi un'idea diversa dello stesso fatto: è la cosiddetta «bolla». Il framework porta l'esempio delle elezioni: i sistemi che consigliano i contenuti possono influenzare quali notizie vediamo e come ci facciamo un'opinione.",
  l:["So che le app usano i miei dati per suggerirmi contenuti o fare previsioni su di me.",
     "Mi accorgo quando i suggerimenti mi sono utili e quando invece sono troppo limitati o sempre uguali.",
     "So valutare vantaggi e rischi dei suggerimenti personalizzati e come possono influenzare idee e comportamenti, anche il modo di informarsi."],
  sfida:"Confronta con un amico la pagina iniziale della stessa app di video o di musica. Che cosa è uguale e che cosa è diverso? Perché, secondo te?",
  f:"Analizzare in che modo i sistemi di IA predittiva forniscono raccomandazioni che possono orientare o limitare le prospettive.",
  x:"Gli studenti confrontano i brani suggeriti da un'app musicale con i loro gusti reali e cercano dove l'algoritmo li ha sorpresi e dove li ha chiusi." },
{ id:"i5", s:"Impatto ambientale",
  q:"So che l'IA consuma energia e risorse?",
  e:"L'IA funziona grazie a enormi centri di calcolo, i data center, che consumano elettricità e acqua per raffreddare i computer. Anche costruire i dispositivi richiede minerali. Ogni uso ha un costo, anche se non lo vediamo.",
  a:"Addestrare un grande modello di IA richiede moltissima energia, e anche ogni singola richiesta ne consuma un po'. Allo stesso tempo l'IA viene usata per studiare il clima e per risparmiare energia. Per questo il framework invita a chiedersi, prima di usarla, se per quel compito esiste un'alternativa più ecologica.",
  l:["So che per far funzionare computer e sistemi di IA servono risorse: elettricità e macchine.",
     "So descrivere i diversi impatti ambientali dell'IA: costruzione dei dispositivi, data center, acqua, energia.",
     "So spiegare come le scelte di ciascuno e quelle delle aziende che progettano l'IA cambiano il consumo complessivo di energia e risorse."],
  sfida:"Prima di usare uno strumento di IA, chiediti: potrei farlo in un altro modo, consumando meno? Per esempio cercando sul libro o chiedendo a un compagno.",
  f:"Confrontare i modi in cui i sistemi IA consumano energia e risorse naturali.",
  x:"Gli studenti elencano i dispositivi della classe che vanno ricaricati o raffreddati e scoprono che anche l'IA ha bisogno di elettricità e di macchine." },
{ id:"i6", s:"Pregiudizi",
  q:"Mi accorgo quando l'IA ripete stereotipi o pregiudizi?",
  e:"L'IA impara da dati prodotti da persone. Se in quei dati ci sono stereotipi, per esempio su genere o provenienza, l'IA può ripeterli e perfino amplificarli.",
  a:"Alcuni sistemi di riconoscimento facciale funzionano meglio con certi gruppi di persone che con altri, perché sono stati addestrati con dati poco vari. Quando questi sistemi servono a decidere qualcosa, per esempio chi può entrare o chi va controllato, l'errore diventa un'ingiustizia.",
  l:["So che nei dati con cui si addestra l'IA possono esserci pregiudizi e che l'IA può ripeterli.",
     "So spiegare con un esempio come dati o scelte sbagliate (stereotipi, classificazioni errate, suggerimenti ingiusti) portano l'IA a trattare male alcuni gruppi.",
     "So analizzare chi costruisce un sistema di IA, con quali interessi, e chi ne è avvantaggiato o penalizzato."],
  sfida:"Quando vedi immagini create dall'IA per parole come «un medico», «un ingegnere» o «una persona che si prende cura dei bambini», osserva chi viene rappresentato. Che stereotipi noti?",
  f:"Spiegare in che modo l'IA potrebbe essere utilizzata per amplificare i pregiudizi sociali.",
  x:"Con l'insegnante, la classe esamina quali dati si possono raccogliere su una persona (altezza, colore preferito…) e scopre che cosa i dati non riescono a dire di lei." },
{ id:"i7", s:"Scelte etiche",
  q:"Mi chiedo se un uso dell'IA è giusto, oltre che comodo?",
  e:"Un uso dell'IA può essere comodo ma avere conseguenze sulla privacy, sull'equità o sul lavoro di altre persone. Valutarlo vuol dire chiedersi: chi ci guadagna? Chi ci perde?",
  a:"Un'app ti offre sconti in base ai siti che hai visitato: risparmi qualcosa, ma cedi informazioni su di te. Un'IA che crea immagini «nello stile di» un artista è divertente, ma l'artista non ha dato il permesso e non riceve nulla. Spesso non c'è una risposta unica: bisogna pesare pro e contro, subito e nel tempo.",
  l:["So che un uso dell'IA è più o meno giusto a seconda di come è costruito il sistema e di che cosa vuole fare chi lo usa.",
     "So riconoscere quando un uso dell'IA può avere effetti che nessuno voleva, per esempio sulla privacy o sul lavoro di altri.",
     "Valuto un uso dell'IA con diversi principi (equità, trasparenza, privacy, responsabilità), pesando chi ci guadagna e chi ci perde."],
  sfida:"Scegli un'app che usi spesso. Scrivi che cosa ti dà e che cosa sai, o non sai, di quello che dai tu in cambio.",
  f:"Analizzare in che misura l'uso di un sistema IA è in linea con i principi etici e i valori umani.",
  x:"La classe discute un caso: un'app usa la cronologia di navigazione per offrire sconti. Conviene? Che cosa si cede in cambio?" }
]},
{
 "id": "C",
 "nome": "Creare con l'IA",
 "breve": "Creare",
 "colore": "var(--d2)",
 "testo": "var(--d2t)",
 "sub": "Usare l'IA come partner creativo, tenendo le tue idee e le tue scelte al centro.",
 "items": [
  {
   "id": "c1",
   "s": "Trovare nuove idee",
   "q": "Uso l'IA per allargare le mie idee, senza farmele sostituire?",
   "e": "L'IA può essere un compagno di brainstorming: propone spunti a cui non avevi pensato. Ma l'idea di partenza e le scelte finali restano tue.",
   "a": "In un dibattito puoi preparare la tua posizione e poi esaminare le obiezioni più forti proposte dall'IA. Non per copiarle, ma per metterti alla prova: alcune le smonti, altre ti costringono a migliorare il ragionamento. Attenzione però: se guardi le idee dell'IA prima di pensare con la tua testa, rischi di farti condizionare e di perdere originalità.",
   "l": [
    "So che strumenti di IA diversi possono allargare il mio modo di pensare e darmi spunti nuovi.",
    "Quando faccio brainstorming, prima trovo le mie idee e poi le confronto con quelle dell'IA.",
    "Combino le mie idee con quelle dell'IA in modo mirato e so dire che cosa ho tenuto, cambiato o scartato."
   ],
   "sfida": "La prossima volta che devi trovare idee, per un tema, un progetto o un regalo, scrivine almeno tre da solo prima di cercare suggerimenti. Poi confronta: le tue erano diverse?",
   "f": "Utilizzare i sistemi IA per trovare nuovi punti di vista e approcci basati su idee originali.",
   "x": "Gli studenti fanno brainstorming da soli, poi confrontano le loro idee con quelle dell'IA e discutono come sono cambiate."
  },
  {
   "id": "c2",
   "s": "Dare forma alle idee",
   "q": "Uso strumenti di IA diversi per dare forma a un'idea?",
   "e": "Esistono IA che creano testi, immagini, musica, video e codice. Usate bene, aiutano a trasformare un'idea in qualcosa di concreto: una bozza, un'immagine, un prototipo.",
   "a": "Per presentare un progetto, per esempio un nuovo club a scuola, si possono provare richieste e strumenti diversi: ognuno interpreta la stessa idea a modo suo. Il lavoro creativo vero è scegliere, combinare e correggere, e controllare che testo, immagini e dati raccontino la stessa cosa. Usa solo strumenti adatti alla tua età e permessi dalla scuola.",
   "l": [
    "So usare uno strumento di IA per creare un'immagine, una storia o uno schema che rappresenti un'idea.",
    "Provo strumenti diversi (testo, immagini, musica) e confronto i risultati che ottengo.",
    "Scelgo e metto insieme i risultati di più strumenti per realizzare, migliorare o presentare un lavoro finito."
   ],
   "sfida": "Descrivi a parole un'immagine che hai in mente, nel modo più preciso possibile, come se dovessi spiegarla a chi non la vede. Quali dettagli contano davvero? È lo stesso lavoro che serve per scrivere una buona richiesta.",
   "f": "Visualizzare, creare prototipi e combinare idee utilizzando diversi tipi di sistemi IA.",
   "x": "Gli studenti scelgono un tema («la speranza», «l'inverno»), generano un'immagine e spiegano come le parole della richiesta hanno influito sul risultato."
  },
  {
   "id": "c3",
   "s": "Migliorare con un parere",
   "q": "So chiedere all'IA un parere utile sul mio lavoro e decidere io che cosa tenere?",
   "e": "La risposta dell'IA dipende da come chiedi: contesto, obiettivo, vincoli. E un suo parere non è un ordine: alcuni suggerimenti si accolgono, altri si scartano.",
   "a": "Confronta due richieste sullo stesso testo: «Correggi» e «È un testo argomentativo sul riciclo: dimmi se la tesi è chiara e se gli argomenti la sostengono, senza riscriverlo». La seconda dà un parere molto più utile. Alla fine chiediti: quali modifiche ho fatto perché l'ha detto l'IA e quali perché le ho decise io?",
   "l": [
    "So come chiedere all'IA un parere preciso e utile su un'idea o un lavoro.",
    "Miglioro un lavoro in più passaggi, confrontando ogni risposta dell'IA con le mie idee e i miei obiettivi.",
    "So valutare come i pareri dell'IA cambiano le mie idee e decido io quando e come usarla nel mio lavoro."
   ],
   "sfida": "Rileggi un tuo lavoro recente e scrivi tre domande precise che vorresti fare a chi lo legge, un compagno o un insegnante. Più le domande sono precise, più il parere è utile, anche quello di un'IA.",
   "f": "Indirizzare i sistemi di IA generativa per ottenere feedback, perfezionare i risultati e favorire la riflessione.",
   "x": "La classe confronta due richieste diverse per avere un riscontro sullo stesso testo e scopre quale funziona meglio e perché (contesto, precisione, vincoli)."
  },
  {
   "id": "c4",
   "s": "Autenticità e diritti d'autore",
   "q": "Rispetto il lavoro degli altri e dichiaro quando uso l'IA?",
   "e": "L'IA può imitare lo stile di un artista o riusare parti di opere protette. Chi crea con l'IA deve chiedersi: è davvero mio? Devo dire che ho usato l'IA? Sto usando il lavoro di qualcun altro senza permesso?",
   "a": "Pensa a tre opere: una fatta interamente da una persona, una generata dall'IA, una creata da un artista che ha usato l'IA come strumento. Chi è l'autore di ciascuna? Chi merita il riconoscimento? Che cosa andrebbe protetto? Non ci sono ancora risposte definitive, ed è proprio per questo che serve saper ragionare. Molte scuole hanno regole su come dichiarare l'uso dell'IA nei compiti: conoscerle fa parte di questa competenza.",
   "l": [
    "So che i contenuti creati dall'IA possono copiare opere protette e che questo può danneggiare chi le ha create.",
    "So quando devo dichiarare di aver usato l'IA, quando serve un permesso e quando è meglio non usarla, e lo faccio nei miei lavori.",
    "So distinguere tra ispirarsi e copiare e so spiegare perché il mio uso dell'IA rispetta l'autenticità e gli altri autori."
   ],
   "sfida": "Cerca le regole della tua scuola o della tua classe sull'uso dell'IA nei compiti. Se non ci sono, scrivi tre regole che ti sembrano giuste e proponile.",
   "f": "Analizzare in che modo l'IA può salvaguardare o violare l'autenticità dei contenuti e la proprietà intellettuale.",
   "x": "La classe ascolta un brano generato dall'IA «nello stile di» un artista famoso e discute: di chi è? È giusto? Chi va citato?"
  }
 ]
},
{
 "id": "G",
 "nome": "Gestire l'IA",
 "breve": "Gestire",
 "colore": "var(--d3)",
 "testo": "var(--d3t)",
 "sub": "Decidere se, quando e come affidare un compito all'IA, senza perdere il controllo.",
 "items": [
  {
   "id": "g1",
   "s": "Decidere se usarla",
   "q": "Prima di usare l'IA mi chiedo se serve davvero?",
   "e": "Non ogni compito ha bisogno dell'IA. A volte è meglio un motore di ricerca, il libro, un compagno o la tua testa. E ci sono compiti, come consolare un amico, in cui conta la persona.",
   "a": "Le fasi di un tema sono diverse: scegliere l'argomento, cercare le prove, organizzare le idee, scrivere, rivedere. In alcune l'IA può aiutare, in altre il ragionamento deve essere tuo, anche perché è lì che impari. Il framework avverte che affidarsi troppo all'IA può dare buoni risultati subito, ma lasciarti impreparato quando dovrai fare da solo, per esempio in una verifica.",
   "l": [
    "Conosco diversi strumenti di IA e so per quali compiti sono stati pensati, per esempio riassumere, tradurre o cercare.",
    "Uso quello che so sull'IA per decidere se è lo strumento giusto per un compito.",
    "Decido se usare l'IA pesando quanto è complesso il compito, quanto serve il giudizio di una persona e quali problemi etici ci sono."
   ],
   "sfida": "Per una settimana, prima di aprire uno strumento di IA, chiediti: «Che cosa imparo se lo faccio da solo?». Segna quante volte hai scelto di farlo senza.",
   "f": "Decidere se utilizzare i sistemi IA in base alla natura dell'attività.",
   "x": "La classe abbina compiti scolastici e strumenti: che cosa faccio con l'IA, che cosa con un motore di ricerca, che cosa da solo?"
  },
  {
   "id": "g2",
   "s": "Tipi diversi di IA",
   "q": "So che esistono tipi diversi di IA e che servono a cose diverse?",
   "e": "Alcuni sistemi seguono regole scritte da persone, come un termostato o un semaforo. Altri imparano dagli esempi contenuti nei dati, come il riconoscimento delle immagini o il traduttore. Ognuno funziona meglio per compiti diversi.",
   "a": "Un sistema a regole è prevedibile e facile da controllare, ma si blocca davanti a un caso che nessuno aveva previsto. Un sistema che impara dai dati gestisce meglio le situazioni nuove, ma può sbagliare in modi difficili da spiegare e dipende dalla qualità dei dati. Per pianificare un percorso, moderare commenti online o distribuire risorse, scegliere l'approccio giusto, o decidere di non usare l'IA, cambia il risultato.",
   "l": [
    "So che alcuni sistemi seguono regole fisse scritte da persone e altri imparano dagli esempi contenuti nei dati.",
    "So dire vantaggi e svantaggi di un sistema a regole e di uno che impara dai dati per risolvere un problema.",
    "So valutare se l'IA è adatta a un compito considerando il contesto, la quantità e la qualità dei dati, la trasparenza e le possibili conseguenze."
   ],
   "sfida": "Fai una lista di cinque oggetti o app che usi. Per ognuno chiediti: segue regole fisse o impara dai dati? Come fai a capirlo?",
   "f": "Scegliere un approccio all'intelligenza artificiale appropriato per una determinata attività facendo un confronto tra il modo in cui funzionano i diversi sistemi IA e ciò per cui sono più adatti.",
   "x": "Uno studente fa il «robot» che smista immagini di rifiuti seguendo le regole date dai compagni; poi la classe scopre che cosa succede con un oggetto mai visto."
  },
  {
   "id": "g3",
   "s": "Dividere il lavoro",
   "q": "So decidere quali parti di un lavoro affidare all'IA e quali tenere per me?",
   "e": "Un compito grande si può dividere in fasi. In alcune l'IA può fare da sola, in altre può aiutarti, in altre serve solo il lavoro di una persona: giudicare, creare, capire gli altri.",
   "a": "In una ricerca di gruppo l'IA può aiutare a riassumere fonti lunghe, ma verificare le informazioni, scoprire eventuali pregiudizi e costruire la vostra interpretazione tocca a voi. Una prova interessante: fare lo stesso lavoro una volta con l'IA e una senza, e confrontare qualità, affidabilità e quanto avete imparato.",
   "l": [
    "So riconoscere che tipo di problema ho davanti (di dati, creativo, emotivo) e capire se l'IA può aiutarmi.",
    "Divido un problema in parti e capisco in quali l'IA può essermi utile.",
    "In un lavoro con molte fasi assegno ogni parte all'IA o alle persone, in base a ciò che ciascuno sa fare meglio."
   ],
   "sfida": "Prendi il prossimo compito lungo e scrivine le fasi. Accanto a ognuna segna «solo io», «io con un aiuto» oppure «potrebbe aiutarmi uno strumento». Poi rispetta la tua scelta.",
   "f": "Scomporre un problema per determinare quando e in che modo i sistemi IA debbano essere utilizzati per automatizzare o potenziare lo svolgimento delle attività.",
   "x": "Gli studenti dividono la stesura di un tema in fasi (argomento, ricerca, scaletta, scrittura, revisione) e decidono dove l'IA può aiutare e dove no."
  },
  {
   "id": "g4",
   "s": "Tenere il controllo",
   "q": "Quando lavoro con l'IA, controllo se sto andando nella direzione giusta?",
   "e": "Lavorare con l'IA richiede di fermarsi ogni tanto: il risultato è quello che volevo? È corretto? Devo riformulare la richiesta o intervenire io?",
   "a": "Un'auto a guida autonoma prende decisioni in pochi istanti: in quali situazioni il giudizio umano dovrebbe prevalere sull'algoritmo? Lo stesso vale, in piccolo, per una campagna su un problema del quartiere: se l'IA produce messaggi fuorvianti o lontani dal pubblico, bisogna accorgersene e cambiare il modo di lavorare.",
   "l": [
    "So che usare l'IA richiede scelte responsabili, che non tolgano spazio al mio apprendimento e siano giuste per tutti.",
    "Confronto i risultati dell'IA con quello che volevo ottenere e so quando riformulare la richiesta o sistemare io il lavoro.",
    "Fisso in anticipo dei momenti di controllo e dei criteri per dire se il lavoro va bene, e se serve cambio chi fa che cosa."
   ],
   "sfida": "Prima di iniziare un lavoro, scrivi in una riga come deve essere il risultato per dirsi riuscito. A metà e alla fine rileggila: ci sei?",
   "f": "Monitorare e valutare l'uso dell'IA durante un processo di risoluzione dei problemi.",
   "x": "La classe esamina esempi di IA nello sport, nel giornalismo o nella musica e discute in quali momenti serve una persona a controllare."
  }
 ]
},
{
 "id": "P",
 "nome": "Plasmare l'IA",
 "breve": "Plasmare",
 "colore": "var(--d4)",
 "testo": "var(--d4t)",
 "sub": "Capire come sono costruiti gli strumenti di IA e proporre miglioramenti. È l'ambito più avanzato: è normale partire da qui con livelli bassi.",
 "items": [
  {
   "id": "p1",
   "s": "Capire a che cosa serve",
   "q": "So capire per chi è fatto uno strumento di IA e quali limiti ha?",
   "e": "Ogni strumento di IA nasce per uno scopo e per certi utenti. Sapere a che cosa serve, a chi è destinato e dove sbaglia aiuta a usarlo nel modo giusto. Queste informazioni spesso sono nelle condizioni d'uso, che indicano anche l'età minima.",
   "a": "Un'app di navigazione usa i dati sul traffico per suggerire la strada più veloce. È utile a chi guida, ma se manda tutti nella stessa via secondaria quel quartiere si riempie di traffico, rumore e pericoli. Valutare uno strumento significa guardare anche chi non lo usa ma ne subisce gli effetti. Alcuni sviluppatori pubblicano «schede del modello» che spiegano dati, usi previsti e limiti.",
   "l": [
    "So individuare per quale compito è stato pensato uno strumento di IA.",
    "So descrivere di uno strumento di IA lo scopo, gli utenti a cui è destinato e i limiti principali.",
    "So valutare punti di forza e limiti di uno strumento di IA, considerando scopo, utenti, vincoli e conseguenze sulle persone."
   ],
   "sfida": "Apri le condizioni d'uso di un'app che usi e cerca tre cose: da che età si può usare, quali dati raccoglie, a che cosa serve secondo chi l'ha fatta.",
   "f": "Indagare sul modo in cui un sistema IA è destinato a funzionare, sugli utenti per cui è stato progettato e sui suoi limiti.",
   "x": "La classe legge la scheda o le condizioni d'uso di uno strumento di IA e discute come usarlo in modo appropriato."
  },
  {
   "id": "p2",
   "s": "Valutare se funziona",
   "q": "So decidere con criteri chiari se uno strumento di IA funziona bene?",
   "e": "Per giudicare uno strumento non basta dire «mi piace». Servono criteri (è preciso? è chiaro? funziona allo stesso modo per tutti?) e prove con casi diversi.",
   "a": "Un sistema che consiglia musica può funzionare benissimo per chi ascolta pop e male per chi ascolta la musica tradizionale di un altro paese. Per scoprirlo bisogna provarlo con utenti diversi, confrontare i risultati con criteri decisi prima e ascoltare chi lo usa. È così che si progettano i miglioramenti.",
   "l": [
    "So stabilire dei criteri per decidere se uno strumento di IA ha fatto bene il suo lavoro.",
    "Valuto uno strumento di IA con criteri precisi, tenendo conto del parere di chi lo usa o di prove fatte con casi diversi.",
    "Creo i miei criteri, confronto come funziona lo strumento con richieste e persone diverse e uso i risultati per proporre miglioramenti."
   ],
   "sfida": "Scegli un'app che ti consiglia qualcosa (video, musica, prodotti). Scrivi tre criteri per dire se consiglia bene e per una settimana osserva: li rispetta?",
   "f": "Valutare i sistemi IA utilizzando criteri definiti, risultati attesi, casi prova e feedback degli utenti.",
   "x": "A gruppi, gli studenti decidono che cosa rende «buono» un sistema che consiglia musica e lo provano con gusti diversi."
  },
  {
   "id": "p3",
   "s": "Il ruolo dei dati",
   "q": "So che i dati con cui si addestra un'IA ne cambiano il comportamento?",
   "e": "Un'IA impara dagli esempi che riceve. Quanti sono, da dove vengono, chi rappresentano: ogni scelta sui dati cambia i risultati. Con dati poco vari l'IA sbaglia con chi non è rappresentato.",
   "a": "Un sondaggio in classe sull'animale preferito dà un risultato, uno su tutta la scuola può darne un altro: più dati, e più vari, cambiano la risposta. Lo stesso accade all'IA. Quando un sistema decide qualcosa che riguarda le persone, per esempio chi ottiene un'opportunità, il modo in cui sono stati scelti e raccolti i dati diventa una questione di giustizia.",
   "l": [
    "So fare esempi di dati che potrebbero servire per addestrare un sistema di IA.",
    "So spiegare perché è importante come vengono scelti e raccolti i dati, soprattutto quando l'IA prende decisioni sulle persone.",
    "So valutare come quantità, varietà e pregiudizi dei dati cambiano il funzionamento e gli effetti di un sistema di IA."
   ],
   "sfida": "Immagina di addestrare un'IA che riconosce i rifiuti da riciclare. Elenca dieci foto che le daresti. Rappresentano tutti i casi, anche quelli strani, come una bottiglia schiacciata o una lattina sporca?",
   "f": "Progettare sistemi IA prestando attenzione al modo in cui le fonti e la selezione di dati, nonché il flusso di informazioni, influenzano il comportamento e gli output.",
   "x": "A gruppi, gli studenti progettano un'IA che smista i rifiuti riciclabili e decidono quali immagini servirebbero per addestrarla."
  },
  {
   "id": "p4",
   "s": "Migliorarla per tutti",
   "q": "So proporre modifiche per rendere uno strumento di IA più utile e giusto per tutti?",
   "e": "Gli strumenti di IA non sono immutabili: li progettano le persone e si possono cambiare. Si possono rendere più chiari, più accessibili, più attenti a chi ha bisogni diversi e all'ambiente.",
   "a": "Un gruppo di studenti può progettare, anche solo sulla carta, un sistema che usa i dati sull'aria del quartiere per avvisare chi soffre di asma. Bisogna decidere quali dati usare, come fare le previsioni, come arrivano gli avvisi e a chi. Ogni scelta ha limiti tecnici, questioni etiche, come la privacy, ed effetti sulla fiducia delle persone.",
   "l": [
    "So che gli strumenti di IA possono essere progettati o modificati per aiutare meglio persone, comunità e ambiente.",
    "So proporre modifiche concrete per migliorare uno strumento di IA, per me e per gli altri.",
    "Propongo miglioramenti motivati, tenendo conto dei limiti tecnici, delle questioni etiche e dei bisogni reali di chi lo usa."
   ],
   "sfida": "Pensa a un'app che usi. Che cosa cambieresti perché funzioni meglio per un compagno con bisogni diversi dai tuoi, per esempio chi vede poco o chi parla un'altra lingua? Scrivi la tua proposta in tre righe.",
   "f": "Migliorare i sistemi IA per affrontare e promuovere il benessere delle persone e i benefici per la società.",
   "x": "Gli studenti partono dalle difficoltà quotidiane a scuola e propongono modifiche a uno strumento di IA per renderlo più utile o inclusivo."
  }
 ]
}
];
