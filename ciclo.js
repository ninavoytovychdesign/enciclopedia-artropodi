(()=>{
const I={
uovo:'<ellipse cx="24" cy="25" rx="10" ry="13"/><path class="nf" d="M19 20c1-3 3-5 5-5"/>',
uova:'<ellipse cx="15" cy="29" rx="6" ry="8"/><ellipse cx="33" cy="29" rx="6" ry="8"/><ellipse cx="24" cy="21" rx="6" ry="8"/>',
ooteca:'<path d="M14 12c6-5 14-5 20 0 3 8 3 17 0 24-6 5-14 5-20 0-3-7-3-16 0-24Z"/><path class="nf" d="M13 18h22M12 24h24M13 30h22M24 9v30"/>',
grub:'<path d="M35 13C26 5 10 10 10 24s16 19 25 11c2-3-1-6-4-4-6 4-13 1-13-7s7-11 13-7c3 2 6-1 4-4Z"/><path class="nf" d="M20 10l2 7M12 17l7 4M11 28l7-2M18 37l4-6"/>',
bruco:'<circle cx="38" cy="22" r="5"/><circle cx="30" cy="26" r="6"/><circle cx="21" cy="27" r="6"/><circle cx="12" cy="28" r="6"/><path class="nf" d="M37 17l-2-5M40 17l3-4M30 32v4M21 33v4M12 34v4"/>',
verme:'<path d="M7 30c2-6 9-5 14-7s10-7 17-5c4 1 4 7 0 9-6 2-10 8-17 9S6 36 7 30Z"/><path class="nf" d="M16 25l2 11M24 22l3 11M32 18l3 10"/>',
acqua:'<path class="nf" d="M5 9q5 4 10 0t10 0 10 0 9 0"/><circle cx="31" cy="38" r="5"/><path d="M27 34L17 14l-4 2 9 21Z"/><path class="nf" d="M35 35l4-3M35 41l4 2M17 20l4-2M20 26l4-2"/>',
pupa:'<path d="M24 6c8 0 12 11 11 21s-6 16-11 16-10-6-11-16S16 6 24 6Z"/><path class="nf" d="M14 22h20M13 29h22M16 36h16"/>',
crisalide:'<path class="nf" d="M12 5h24M24 5v5"/><path d="M24 10c8 2 11 9 9 17-1 7-5 12-9 17-4-5-8-10-9-17-2-8 1-15 9-17Z"/><path class="nf" d="M15 25c6 3 12 3 18 0M17 32c5 2 9 2 14 0"/>',
bozzolo:'<ellipse cx="24" cy="25" rx="18" ry="11"/><path class="nf" d="M11 20c8 6 18 7 28 2M10 28c10 3 20 1 27-7M16 34c6-3 14-4 22-3"/>',
coleottero:'<path class="nf" d="M20 13c-5-3-7-7-5-10M28 13c5-3 7-7 5-10M16 25l-7-4M16 31l-8 2M18 37l-6 6M32 25l7-4M32 31l8 2M30 37l6 6"/><path d="M18 13h12l2 7H16Z"/><path d="M16 21h16c1 10 0 19-8 23-8-4-9-13-8-23Z"/><path class="nf" d="M24 21v23"/>',
farfalla:'<path d="M23 23C18 10 8 7 4 11c-1 8 5 15 19 14ZM25 23c5-13 15-16 19-12 1 8-5 15-19 14ZM23 26c-10 0-15 5-13 12 5 5 12 0 13-12ZM25 26c10 0 15 5 13 12-5 5-12 0-13-12Z"/><path class="nf" d="M24 17v20M23 16l-5-8M25 16l5-8"/>',
vespa:'<circle cx="24" cy="11" r="5"/><ellipse cx="24" cy="21" rx="6" ry="5"/><path d="M24 27c7 2 8 12 0 18-8-6-7-16 0-18Z"/><path d="M19 20C10 20 5 27 8 33c6 0 11-5 12-11ZM29 20c9 0 14 7 11 13-6 0-11-5-12-11Z"/><path class="nf" d="M19 33h10M20 38h8M22 6l-4-4M26 6l4-4"/>',
formica:'<path class="nf" d="M21 7l-6-1-3-4M27 7l6-1 3-4M21 19l-9-4-4-5M20 22l-12 2-3 6M21 25l-8 7-1 9M27 19l9-4 4-5M28 22l12 2 3 6M27 25l8 7 1 9"/><circle cx="24" cy="10" r="5"/><ellipse cx="24" cy="21" rx="4" ry="6"/><ellipse cx="24" cy="36" rx="6" ry="9"/>',
cavalletta:'<path d="M8 20c0-5 6-7 10-4l25 12c-8 4-21 4-28 1-4-1-7-4-7-9Z"/><path class="nf" d="M10 15C9 9 14 5 20 4M15 29l-3 9M21 31l1 8M27 29l5-19 9 28"/><circle class="nf" cx="12" cy="20" r="1"/>',
mantide:'<path d="M12 8h12l-6 8Z"/><path d="M18 16l5 13 19 12c-8 2-18-1-23-8L15 18Z"/><path class="nf" d="M18 22L8 27l1-9M14 8L11 3M22 8l3-5M24 35l-5 9M31 38l-1 7M27 31l9-5"/>',
blatta:'<path class="nf" d="M21 10C17 4 11 3 6 5M27 10c4-6 10-7 15-5M14 22l-8-3M13 29l-8 3M16 36l-7 7M34 22l8-3M35 29l8 3M32 36l7 7"/><ellipse cx="24" cy="28" rx="11" ry="17"/><ellipse cx="24" cy="16" rx="11" ry="6"/><path class="nf" d="M24 22v22"/>',
cimice:'<path class="nf" d="M21 9l-5-7M27 9l5-7M12 20l-7-4M12 28l-8 2M15 35l-6 7M36 20l7-4M36 28l8 2M33 35l6 7"/><path d="M20 9h8l8 9c2 10-2 21-12 26C14 39 10 28 12 18Z"/><path class="nf" d="M12 19h24L24 34Z"/>',
stecco:'<path d="M22 8h4l1 34h-6Z"/><path class="nf" d="M23 8l-3-6M25 8l3-6M22 14L10 5M26 14L38 5M22 21l-11 5-4 9M26 21l11 5 4 9M22 28l-9 8-1 9M26 28l9 8 1 9"/>',
mosca:'<path d="M20 18C9 22 4 33 9 39c7 0 12-9 13-19ZM28 18c11 4 16 15 11 21-7 0-12-9-13-19Z"/><ellipse cx="24" cy="30" rx="6" ry="11"/><circle cx="24" cy="17" r="6"/><circle cx="19" cy="9" r="4"/><circle cx="29" cy="9" r="4"/>'
};
// fase: [icona, nome, tempo, testo]; "n:" = ninfa, cioè l'adulto disegnato più piccolo
const S={
coleotteri:['Dalla larva alla corazza',[
 ['uovo','Uovo','giorni o settimane','La femmina depone le uova vicino al cibo delle larve: su una pianta, nel legno, nella terra o nel compost.'],
 ['grub','Larva','settimane o anni','È molto diversa dall’adulto e passa il tempo a mangiare. Per crescere cambia pelle più volte. Nel legno o sottoterra questa fase può durare anni.'],
 ['pupa','Pupa','giorni o mesi','Non mangia e quasi non si muove. Intanto si formano le zampe lunghe, le antenne e le elitre.'],
 ['coleottero','Adulto','settimane o anni','Appena uscito è chiaro e morbido. Poi la corazza si indurisce e prende colore.']]],
farfalle:['Da bruco a farfalla',[
 ['uovo','Uovo','giorni o mesi','La femmina sceglie con cura la pianta: deve essere quella che il bruco sa mangiare.'],
 ['bruco','Bruco','settimane o mesi','Mangia foglie quasi senza fermarsi. Quando la pelle diventa stretta, la cambia.'],
 ['crisalide','Crisalide','settimane o mesi','Sembra ferma, ma dentro il corpo del bruco si trasforma e nascono le ali. In alcune specie dura tutto l’inverno.'],
 ['farfalla','Adulto','settimane o mesi','Esce con le ali molli e stropicciate. Le distende, le fa asciugare e vola via.']]],
falene:['Da bruco a falena',[
 ['uovo','Uovo','giorni o settimane','La femmina depone le uova sulle piante che il bruco sa mangiare, o vicino.'],
 ['bruco','Bruco','settimane','Mangia foglie e mette da parte energia. Quando la pelle diventa stretta, la cambia.'],
 ['bozzolo','Pupa','settimane o mesi','Molte falene si chiudono in un bozzolo di seta. Altre si trasformano sottoterra o tra le foglie secche.'],
 ['farfalla','Adulto','giorni o mesi','Esce con le ali molli, le distende e le fa asciugare prima di volare.']]],
sociali:['Cresciute dentro il nido',[
 ['uovo','Uovo','giorni o settimane','Le uova sono deposte nel nido, quasi sempre dalla regina.'],
 ['verme','Larva','settimane','Non ha zampe e non può cercare il cibo da sola: glielo portano la regina o le operaie.'],
 ['pupa','Pupa','settimane','Smette di mangiare e si trasforma. In molte specie lo fa dentro un bozzolo di seta.'],
 ['vespa','Adulto','settimane o anni','Le operaie vivono settimane o mesi e lavorano per la colonia. La regina di solito vive più a lungo.']]],
solitarie:['Una cameretta piena di polline',[
 ['uovo','Uovo','giorni','La mamma prepara una celletta, ci mette polline e nettare e depone un solo uovo. Poi chiude la porta.'],
 ['verme','Larva','settimane','Trova il cibo già pronto e lo mangia tutto, da sola, dentro la sua celletta.'],
 ['pupa','Pupa','settimane','Si trasforma al riparo nel nido, durante l’estate.'],
 ['vespa','Adulto','fino alla primavera dopo','Passa l’inverno al riparo. In primavera vola tra i fiori e comincia un nuovo nido.']]],
ortotteri:['Un adulto in miniatura che cresce',[
 ['uova','Uova','settimane o mesi','Quasi sempre la femmina le nasconde nel terreno, oppure dentro le piante. Molte passano lì l’inverno.'],
 ['n:cavalletta','Ninfa','settimane o mesi','Somiglia già all’adulto, ma è piccola e non ha le ali complete. Cresce cambiando pelle più volte. Non c’è la pupa.'],
 ['cavalletta','Adulto','settimane o mesi','Dopo l’ultima muta è adulto. In molte specie solo adesso ci sono le ali complete, per volare o per cantare.']]],
mantidi:['Dalla schiuma escono piccole mantidi',[
 ['ooteca','Ooteca','settimane o mesi','La femmina avvolge le uova in una schiuma che si indurisce e le protegge: si chiama ooteca.'],
 ['n:mantide','Ninfa','mesi','È una piccola mantide senza ali e caccia fin da subito. Cresce cambiando pelle più volte. Non c’è la pupa.'],
 ['mantide','Adulto','mesi','Con l’ultima muta le ali, se la specie le ha, sono complete. Ora può riprodursi.']]],
blatte:['Le uova nell’astuccio',[
 ['ooteca','Ooteca','settimane o mesi','Le uova stanno in fila dentro un astuccio duro, l’ooteca. La femmina lo porta con sé per un po’, poi lo lascia in un posto riparato.'],
 ['n:blatta','Ninfa','mesi','Somiglia all’adulto, ma è più piccola e senza ali. Cresce cambiando pelle. Non c’è la pupa.'],
 ['blatta','Adulto','settimane o mesi','Dopo l’ultima muta è adulto e può riprodursi. Appena cambiata la pelle è bianco, poi scurisce.']]],
blattevive:['I piccoli nascono già vivi',[
 ['ooteca','Uova nella mamma','settimane o mesi','La femmina tiene le uova dentro il suo corpo finché i piccoli sono pronti a uscire.'],
 ['n:blatta','Ninfa','mesi o anni','Somiglia all’adulto, ma è piccola e senza ali. Cresce cambiando pelle più volte. Non c’è la pupa.'],
 ['blatta','Adulto','mesi o anni','Dopo l’ultima muta è adulto e può riprodursi. Appena cambiata la pelle è bianco, poi scurisce.']]],
termiti:['A ognuno il suo lavoro',[
 ['uova','Uova','settimane','Le depone la regina. Gli altri membri della colonia le puliscono e le proteggono.'],
 ['n:blatta','Giovane','mesi','È pallido e morbido e all’inizio viene nutrito dai compagni. Cresce cambiando pelle. Non c’è la pupa.'],
 ['blatta','Nella colonia','mesi o anni','Crescendo prende un ruolo: chi lavora, chi difende il nido e chi mette le ali per fondare una nuova colonia.']]],
cimici:['Cinque pelli prima delle ali',[
 ['uova','Uova','giorni o settimane','La femmina le depone in gruppo, sulle piante o a terra.'],
 ['n:cimice','Ninfa','settimane','Cambia pelle cinque volte. Spesso ha colori diversi dall’adulto e non ha ancora le ali. Non c’è la pupa.'],
 ['cimice','Adulto','mesi','Passa l’inverno al riparo e in primavera si riproduce.']]],
emitteri:['Piccoli che somigliano ai grandi',[
 ['uova','Uova','settimane o mesi','La femmina le depone sulla pianta o vicino.'],
 ['n:cimice','Ninfa','settimane o mesi','Succhia già la linfa, come l’adulto, ma non ha le ali. Cresce cambiando pelle. Non c’è la pupa.'],
 ['cimice','Adulto','settimane o mesi','Dopo l’ultima muta ha le ali complete e può riprodursi.']]],
fasmidi:['Da un seme esce un rametto',[
 ['uova','Uova','mesi','Sono dure e in molte specie sembrano semi. La femmina le lascia cadere o le nasconde nel terreno.'],
 ['n:stecco','Ninfa','mesi','È già un piccolo adulto che si mimetizza. Cresce cambiando pelle più volte. Non c’è la pupa.'],
 ['stecco','Adulto','mesi','Dopo l’ultima muta comincia a riprodursi. In alcune specie le femmine fanno le uova anche senza maschi.']]],
mosche:['Da larva senza zampe a volatore',[
 ['uova','Uova','ore o giorni','La femmina le depone vicino al cibo delle larve.'],
 ['verme','Larva','giorni o mesi','Non ha vere zampe. Secondo la specie mangia cose che marciscono, frutta, afidi o altre larve.'],
 ['pupa','Pupa','giorni o mesi','Non mangia più. Dentro si formano le zampe, i grandi occhi e le due ali.'],
 ['mosca','Adulto','giorni o mesi','Appena uscito ha le ali piegate: le distende, aspetta che si asciughino e vola.']]],
zanzare:['Prima nell’acqua, poi in aria',[
 ['uova','Uova','giorni o mesi','La femmina le depone sull’acqua ferma o appena sopra. Basta un sottovaso.'],
 ['acqua','Larva','giorni o settimane','Vive nell’acqua e sta a testa in giù: respira con un tubicino vicino alla coda.'],
 ['pupa','Pupa','pochi giorni','Ha la forma di una virgola. Non mangia, ma se la disturbi nuota via.'],
 ['mosca','Adulto','settimane','Esce dalla pupa sulla superficie dell’acqua e aspetta che le ali si asciughino.']]]
};
const DEF={coleotteri:'coleotteri',lepidotteri:'farfalle',imenotteri:'sociali',ortotteri:'ortotteri',mantidi:'mantidi',blattodei:'blatte',emitteri:'emitteri',fasmidi:'fasmidi',ditteri:'mosche'};
const ALT={};
const alt=(k,...l)=>l.forEach(x=>ALT[x]=k);
alt('falene','acherontia-atropos','attacus-atlas','saturnia-pyri','macroglossum-stellatarum');
alt('solitarie','xylocopa-violacea','osmia-bicornis');
alt('blattevive','gromphadorhina-portentosa','macropanesthia-rhinoceros','blaberus-giganteus','panchlora-nivea');
alt('termiti','reticulitermes-lucifugus','kalotermes-flavicollis');
alt('cimici','graphosoma-italicum','pyrrhocoris-apterus','palomena-prasina','halyomorpha-halys');
alt('zanzare','aedes-albopictus','culex-pipiens');
// correzioni per specie: t = titolo, full = tutti i tempi sono della specie, poi fase: [tempo, testo]
const X={
'lucanus-cervus':{t:'Anni nel legno, poche settimane in volo',full:1,0:['~3 settimane','La femmina scava vicino al legno marcio e depone le uova sottoterra.'],1:['fino a 5–6 anni','La larva mangia legno morto al buio. Quanto mangia adesso decide quanto sarà grande da adulto.'],2:['~6 settimane','In autunno si costruisce una cella nel terreno e si trasforma. L’adulto resta lì sotto fino a maggio o giugno.'],3:['poche settimane','Esce all’inizio dell’estate e beve solo liquidi dolci, come la linfa. Usa soprattutto l’energia messa da parte da larva.']},
'coccinella-septempunctata':{t:'Affamata di afidi fin da piccola',full:1,0:['5–7 giorni','Le uova sono gialle e stanno in gruppo sulle foglie, vicino agli afidi.'],1:['10–30 giorni','È grigia con macchie arancioni e non somiglia per niente a una coccinella. Mangia afidi e cambia pelle più volte.'],2:['3–12 giorni','Si attacca a una foglia o a uno stelo e si trasforma. Con il caldo fa più in fretta.'],3:['settimane o mesi','Mangia ancora afidi. Le coccinelle di fine estate passano l’inverno al riparo.']},
'melolontha-melolontha':{1:['3–4 anni','La larva vive sottoterra e mangia radici. Per crescere cambia pelle più volte.']},
'cerambyx-cerdo':{1:['3–4 anni','La larva scava gallerie nel legno delle querce e cresce lì dentro.']},
'danaus-plexippus':{t:'Un mese per diventare farfalla',full:1,0:['3–5 giorni','La femmina depone le uova sull’asclepiade, l’unica pianta che il bruco mangia.'],1:['10–14 giorni','Mangia quasi senza sosta e cambia pelle più volte. Quando è pronto si appende a testa in giù, a forma di J.'],2:['10–14 giorni','Dentro la crisalide verde il bruco si trasforma. Anche la bocca cambia: da masticare a succhiare.'],3:['2–5 settimane','D’estate vive poche settimane. Le monarca che migrano in autunno vivono molto di più: 6–9 mesi.']},
'attacus-atlas':{3:['1–2 settimane','Non ha una bocca per mangiare: vive con l’energia messa da parte dal bruco, giusto il tempo di riprodursi.']},
'saturnia-pyri':{3:['giorni o settimane','Non mangia mai: vive con l’energia messa da parte dal bruco, giusto il tempo di riprodursi.']},
'apis-mellifera':{t:'Ventuno giorni per fare un’operaia',full:1,0:['3 giorni','La regina depone un uovo in ogni celletta di cera.'],1:['6 giorni','Le api nutrici le danno da mangiare: prima pappa reale, poi polline e nettare.'],2:['12 giorni','Le operaie chiudono la celletta con un tappo di cera. Dentro, la larva diventa ape.'],3:['~6 settimane d’estate','Rosicchia il tappo, esce e si mette subito al lavoro. La regina vive anni.']},
'gryllus-campestris':{t:'Un inverno nella tana, un’estate di canto',full:1,0:['2–4 settimane','La femmina depone le uova nel terreno tra maggio e luglio.'],1:['~10 mesi','Cambia pelle una decina di volte e passa l’inverno in una tana, quasi adulta. Non c’è la pupa.'],2:['6–8 settimane','L’ultima muta arriva in primavera. Adesso il maschio può cantare.']},
'mantis-religiosa':{t:'Dalla primavera all’autunno',full:1,0:['tutto l’inverno','In autunno la femmina avvolge le uova in una schiuma che si indurisce. Restano lì dentro fino a primavera.'],1:['primavera ed estate','Escono tante piccole mantidi senza ali, già cacciatrici. Crescono cambiando pelle più volte. Non c’è la pupa.'],2:['fine estate e autunno','Con l’ultima muta ha le ali complete. Muore con l’arrivo del freddo, dopo aver deposto le uova.']},
'blattella-germanica':{t:'Circa cento giorni da uovo a uovo',full:1,0:['20–30 giorni','La femmina porta l’astuccio con le uova attaccato al corpo quasi fino alla schiusa.'],1:['40–60 giorni','È scura e senza ali. Cambia pelle 6 o 7 volte. Con il freddo cresce più piano. Non c’è la pupa.'],2:['fino a 6–7 mesi','La femmina vive più a lungo del maschio.']},
'halyomorpha-halys':{full:1,0:['4–7 giorni','La femmina le attacca sotto una foglia, in gruppi di circa 28.'],1:['5–8 settimane','Cambia pelle cinque volte. Appena nata è rossa e nera e resta vicino alle uova. Non c’è la pupa.'],2:['diversi mesi','Passa l’inverno al riparo, spesso nelle case. In primavera esce e si riproduce.']},
'cicada-orni':{t:'Anni al buio per un’estate di canto',ic:{0:'uova',1:'n:cimice',2:'cimice'},0:['settimane o mesi','La femmina le infila nei rametti, una dopo l’altra.'],1:['anni','Vive sottoterra e succhia la linfa delle radici. Alla fine esce, sale su un albero e cambia pelle per l’ultima volta. Non c’è la pupa.'],2:['poche settimane','Vive sugli alberi. I maschi cantano per chiamare le femmine.']},
'cercopis-vulnerata':{1:['mesi','Vive sottoterra, vicino alle radici, protetta da una schiuma che si fa da sola. Non c’è la pupa.']},
'aphis-fabae':{t:'D’estate non servono le uova',0:['tutto l’inverno','Le uova si fanno in autunno e resistono al freddo. In primavera e in estate, invece, i piccoli nascono già vivi.'],1:['circa una settimana o più','Succhia subito la linfa e cambia pelle più volte. Non c’è la pupa.'],2:['settimane','Le femmine d’estate fanno tanti piccoli senza bisogno dei maschi.']},
'carausius-morosus':{full:1,0:['10–12 settimane','Sembrano semi con un tappino. La femmina le lascia cadere a terra.'],1:['settimane o mesi','Cambia pelle cinque volte e intanto si allunga. Non c’è la pupa.'],2:['diversi mesi','Quasi tutti sono femmine: fanno centinaia di uova anche senza maschi.']},
'musca-domestica':{t:'Pronta in poco più di una settimana',full:1,0:['8–20 ore','La femmina ne depone 75–150 alla volta su rifiuti e letame.'],1:['4–7 giorni','È bianca e senza zampe. Mangia dove è nata e cambia pelle due volte.'],2:['2–4 giorni','La pelle della larva diventa un guscio marrone. Dentro si forma la mosca.'],3:['2–3 settimane','Con il caldo tutto va veloce. Con il fresco, per diventare adulta può metterci settimane.']}
};
for(const a of ['formica-rufa','atta-cephalotes','messor-barbarus','oecophylla-smaragdina'])X[a]={ic:{3:'formica'}};
// ucraino: stesso ordine delle fasi italiane, [nome, tempo, testo]
const SU={
coleotteri:['Від личинки до панцира',[['Яйце','дні або тижні','Самка відкладає яйця біля їжі для личинок: на рослині, у деревині, землі чи компості.'],['Личинка','тижні або роки','Зовсім не схожа на дорослого жука й увесь час їсть. Щоб рости, кілька разів змінює шкірку. У деревині чи під землею це може тривати роками.'],['Лялечка','дні або місяці','Не їсть і майже не рухається. Тим часом формуються довгі ноги, вусики й надкрила.'],['Дорослий','тижні або роки','Щойно з’явившись, він світлий і м’який. Потім панцир твердне й набуває кольору.']]],
farfalle:['Від гусені до метелика',[['Яйце','дні або місяці','Самка ретельно обирає рослину: гусінь має вміти її їсти.'],['Гусінь','тижні або місяці','Їсть листя майже без перерви. Коли шкірка стає затісною, змінює її.'],['Лялечка','тижні або місяці','Здається нерухомою, але всередині гусінь перетворюється і з’являються крила. У деяких видів це триває всю зиму.'],['Метелик','тижні або місяці','Виходить із м’якими зім’ятими крилами. Розправляє їх, сушить і летить.']]],
falene:['Від гусені до нічного метелика',[['Яйце','дні або тижні','Самка відкладає яйця на рослини, які вміє їсти гусінь, або поруч.'],['Гусінь','тижні','Їсть листя і запасає енергію. Коли шкірка стає затісною, змінює її.'],['Лялечка','тижні або місяці','Багато нічних метеликів ховається в шовковий кокон. Інші перетворюються під землею або серед сухого листя.'],['Метелик','дні або місяці','Виходить із м’якими крилами, розправляє їх і сушить, перш ніж полетіти.']]],
sociali:['Виросли в гнізді',[['Яйце','дні або тижні','Яйця відкладає в гнізді майже завжди королева.'],['Личинка','тижні','Не має ніг і не може шукати їжу сама: її годують королева або робочі.'],['Лялечка','тижні','Перестає їсти й перетворюється. У багатьох видів – у шовковому коконі.'],['Доросла','тижні або роки','Робочі живуть тижні або місяці й працюють для сім’ї. Королева зазвичай живе довше.']]],
solitarie:['Кімнатка, повна пилку',[['Яйце','дні','Мама готує комірку, кладе туди пилок і нектар та відкладає одне яйце. Потім зачиняє двері.'],['Личинка','тижні','Їжа вже готова, і личинка з’їдає її всю сама у своїй комірці.'],['Лялечка','тижні','Улітку перетворюється в гнізді, у безпеці.'],['Доросла','до наступної весни','Зимує в сховку. Навесні літає між квітами й починає нове гніздо.']]],
ortotteri:['Мініатюрний дорослий, що росте',[['Яйця','тижні або місяці','Майже завжди самка ховає їх у землю або всередину рослин. Багато яєць там зимує.'],['Німфа','тижні або місяці','Уже схожа на дорослого, але маленька й без повних крил. Росте, кілька разів змінюючи шкірку. Лялечки немає.'],['Дорослий','тижні або місяці','Стає дорослим після останньої линьки. У багатьох видів лише тепер є повні крила, щоб літати чи співати.']]],
mantidi:['З піни виходять маленькі богомоли',[['Оотека','тижні або місяці','Самка огортає яйця піною, яка твердне й захищає їх. Це називається оотека.'],['Німфа','місяці','Це маленький богомол без крил, який одразу полює. Росте, кілька разів змінюючи шкірку. Лялечки немає.'],['Дорослий','місяці','Після останньої линьки крила, якщо вид їх має, повністю готові. Тепер він може розмножуватися.']]],
blatte:['Яйця у футлярі',[['Оотека','тижні або місяці','Яйця лежать рядком у твердому футлярі – оотеці. Самка трохи носить його із собою, а потім залишає в захищеному місці.'],['Німфа','місяці','Схожа на дорослого, але менша й без крил. Росте, змінюючи шкірку. Лялечки немає.'],['Дорослий','тижні або місяці','Після останньої линьки може розмножуватися. Щойно змінивши шкірку, він білий, а потім темнішає.']]],
blattevive:['Малюки народжуються живими',[['Яйця в мамі','тижні або місяці','Самка тримає яйця у своєму тілі, доки малюки не будуть готові вийти.'],['Німфа','місяці або роки','Схожа на дорослого, але маленька й без крил. Росте, кілька разів змінюючи шкірку. Лялечки немає.'],['Дорослий','місяці або роки','Після останньої линьки може розмножуватися. Щойно змінивши шкірку, він білий, а потім темнішає.']]],
termiti:['У кожного своя робота',[['Яйця','тижні','Їх відкладає королева. Інші члени колонії чистять яйця й захищають їх.'],['Малюк','місяці','Блідий і м’який, спершу його годують інші. Росте, змінюючи шкірку. Лялечки немає.'],['У колонії','місяці або роки','Коли виростає, отримує свою роль: хтось працює, хтось захищає гніздо, а хтось отримує крила, щоб заснувати нову колонію.']]],
cimici:['П’ять шкірок до крил',[['Яйця','дні або тижні','Самка відкладає їх групою, на рослини або на землю.'],['Німфа','тижні','П’ять разів змінює шкірку. Часто має інший колір, ніж дорослий, і ще не має крил. Лялечки немає.'],['Дорослий','місяці','Зимує в сховку, а навесні розмножується.']]],
emitteri:['Малюки, схожі на дорослих',[['Яйця','тижні або місяці','Самка відкладає їх на рослину або поруч.'],['Німфа','тижні або місяці','Уже смокче сік, як дорослий, але не має крил. Росте, змінюючи шкірку. Лялечки немає.'],['Дорослий','тижні або місяці','Після останньої линьки має повні крила й може розмножуватися.']]],
fasmidi:['З насінини виходить гілочка',[['Яйця','місяці','Вони тверді й у багатьох видів схожі на насіння. Самка кидає їх додолу або ховає в землю.'],['Німфа','місяці','Це вже маленький дорослий, який маскується. Росте, кілька разів змінюючи шкірку. Лялечки немає.'],['Дорослий','місяці','Після останньої линьки починає розмножуватися. У деяких видів самки відкладають яйця і без самців.']]],
mosche:['Від безногої личинки до льотчика',[['Яйця','години або дні','Самка відкладає їх біля їжі для личинок.'],['Личинка','дні або місяці','Справжніх ніг не має. Залежно від виду їсть гниль, фрукти, попелиць або інших личинок.'],['Лялечка','дні або місяці','Більше не їсть. Усередині формуються ноги, великі очі й два крила.'],['Доросла','дні або місяці','Щойно вийшовши, має складені крила: розправляє їх, чекає, доки висохнуть, і летить.']]],
zanzare:['Спершу у воді, потім у повітрі',[['Яйця','дні або місяці','Самка відкладає їх на стоячу воду або трохи вище. Досить піддона від вазона.'],['Личинка','дні або тижні','Живе у воді головою вниз: дихає трубочкою біля хвоста.'],['Лялечка','кілька днів','Схожа на кому. Не їсть, але якщо потурбувати, відпливає.'],['Дорослий','тижні','Виходить із лялечки на поверхні води й чекає, доки висохнуть крила.']]]
};
const XU={
'lucanus-cervus':{t:'Роки в деревині, кілька тижнів у польоті',0:['~3 тижні','Самка риє землю біля гнилої деревини й відкладає яйця під землею.'],1:['до 5–6 років','Личинка в темряві їсть мертву деревину. Від того, скільки вона з’їсть, залежить розмір дорослого жука.'],2:['~6 тижнів','Восени робить собі комірку в землі й перетворюється. Дорослий сидить там до травня або червня.'],3:['кілька тижнів','Виходить на початку літа й п’є лише солодкі рідини, як-от сік дерев. Живе переважно на запасах, зроблених личинкою.']},
'coccinella-septempunctata':{t:'Полює на попелиць із дитинства',0:['5–7 днів','Яйця жовті й лежать групою на листі, поруч із попелицями.'],1:['10–30 днів','Сіра з помаранчевими плямами й зовсім не схожа на сонечко. Їсть попелиць і кілька разів змінює шкірку.'],2:['3–12 днів','Прикріплюється до листка чи стебла й перетворюється. У тепло це швидше.'],3:['тижні або місяці','Далі їсть попелиць. Сонечка кінця літа зимують у сховку.']},
'melolontha-melolontha':{1:['3–4 роки','Личинка живе під землею і їсть коріння. Щоб рости, кілька разів змінює шкірку.']},
'cerambyx-cerdo':{1:['3–4 роки','Личинка прогризає ходи в деревині дубів і росте там усередині.']},
'danaus-plexippus':{t:'Місяць, щоб стати метеликом',0:['3–5 днів','Самка відкладає яйця на ваточник – єдину рослину, яку їсть гусінь.'],1:['10–14 днів','Їсть майже без упину й кілька разів змінює шкірку. Коли готова, повисає головою вниз у формі літери J.'],2:['10–14 днів','У зеленій лялечці гусінь перетворюється. Змінюється навіть рот: щоб уже не жувати, а смоктати.'],3:['2–5 тижнів','Улітку живе кілька тижнів. Монархи, які восени летять на зимівлю, живуть набагато довше: 6–9 місяців.']},
'attacus-atlas':{3:['1–2 тижні','Не має рота, щоб їсти: живе на запасах гусені, рівно стільки, щоб розмножитися.']},
'saturnia-pyri':{3:['дні або тижні','Ніколи не їсть: живе на запасах гусені, рівно стільки, щоб розмножитися.']},
'apis-mellifera':{t:'Двадцять один день, щоб стати робочою бджолою',0:['3 дні','Королева відкладає по одному яйцю в кожну воскову комірку.'],1:['6 днів','Її годують бджоли-няньки: спершу маточним молочком, потім пилком і нектаром.'],2:['12 днів','Робочі бджоли закривають комірку восковою кришечкою. Усередині личинка стає бджолою.'],3:['~6 тижнів улітку','Прогризає кришечку, виходить і одразу береться до роботи. Королева живе роками.']},
'gryllus-campestris':{t:'Зима в нірці, літо зі співом',0:['2–4 тижні','Самка відкладає яйця в землю з травня до липня.'],1:['~10 місяців','Змінює шкірку разів десять і зимує в нірці, майже доросла. Лялечки немає.'],2:['6–8 тижнів','Остання линька буває навесні. Тепер самець може співати.']},
'mantis-religiosa':{t:'Від весни до осені',0:['усю зиму','Восени самка огортає яйця піною, яка твердне. Вони лишаються там до весни.'],1:['весна й літо','Виходить багато маленьких богомолів без крил, уже мисливців. Ростуть, кілька разів змінюючи шкірку. Лялечки немає.'],2:['кінець літа й осінь','Після останньої линьки має повні крила. Відклавши яйця, самка гине з приходом холодів.']},
'blattella-germanica':{t:'Близько ста днів від яйця до яйця',0:['20–30 днів','Самка носить футляр з яйцями на тілі майже до вилуплення.'],1:['40–60 днів','Темна й без крил. Змінює шкірку 6–7 разів. У холоді росте повільніше. Лялечки немає.'],2:['до 6–7 місяців','Самка живе довше за самця.']},
'halyomorpha-halys':{0:['4–7 днів','Самка приклеює їх під листок, приблизно по 28 разом.'],1:['5–8 тижнів','П’ять разів змінює шкірку. Щойно вилупившись, вона червоно-чорна й тримається біля яєць. Лялечки немає.'],2:['кілька місяців','Зимує в сховку, часто в будинках. Навесні виходить і розмножується.']},
'cicada-orni':{t:'Роки в темряві заради літа зі співом',0:['тижні або місяці','Самка ховає їх у гілочки, одне за одним.'],1:['роки','Живе під землею і смокче сік коренів. Нарешті вилазить, піднімається на дерево й востаннє змінює шкірку. Лялечки немає.'],2:['кілька тижнів','Живе на деревах. Самці співають, щоб покликати самок.']},
'cercopis-vulnerata':{1:['місяці','Живе під землею біля коріння, у піні, яку робить сама. Лялечки немає.']},
'aphis-fabae':{t:'Улітку яйця не потрібні',0:['усю зиму','Яйця з’являються восени й витримують холод. А навесні та влітку малюки народжуються вже живими.'],1:['тиждень або більше','Одразу смокче сік і кілька разів змінює шкірку. Лялечки немає.'],2:['тижні','Улітку самки народжують багато малюків без самців.']},
'carausius-morosus':{0:['10–12 тижнів','Схожі на насінини з кришечкою. Самка кидає їх додолу.'],1:['тижні або місяці','П’ять разів змінює шкірку й дедалі довшає. Лялечки немає.'],2:['кілька місяців','Майже всі вони самки: відкладають сотні яєць і без самців.']},
'musca-domestica':{t:'Готова трохи більш ніж за тиждень',0:['8–20 годин','Самка відкладає 75–150 яєць за раз на відходи й гній.'],1:['4–7 днів','Біла й без ніг. Їсть там, де з’явилася, і двічі змінює шкірку.'],2:['2–4 дні','Шкірка личинки стає коричневою оболонкою. Усередині формується муха.'],3:['2–3 тижні','У тепло все відбувається швидко. У прохолоді на розвиток можуть піти тижні.']}
};
window.CICLO={
 data(slug,sub,lg){const k=ALT[slug]||DEF[sub];if(!k)return null;const x=X[slug]||{},u=lg==='uk',xu=XU[slug]||{};
  return {t:u?xu.t||SU[k][0]:x.t||S[k][0],full:!!x.full,s:S[k][1].map((f,i)=>{const v=u?SU[k][1][i]:f.slice(1),y=u?xu[i]:x[i];return {ic:(x.ic&&x.ic[i])||f[0],n:v[0],w:y?y[0]:v[1],d:y?y[1]:v[2]}})}},
 html(slug,sub,lg){const c=this.data(slug,sub,lg),t=(a,b)=>lg==='uk'?b:a;if(!c)return '';
  const svg=k=>{const n=k.startsWith('n:');return `<svg viewBox="0 0 48 48" aria-hidden="true">${n?`<g transform="translate(9 14) scale(.64)" style="stroke-width:2.6">${I[k.slice(2)]}</g>`:I[k]}</svg>`};
  return `<section class="ciclo" id="ciclo"><div class="ci-head"><div><p class="eye">${t("Ciclo vitale","Цикл розвитку")}</p><h3>${c.t}</h3></div><p class="ci-lead">${c.full?t('I tempi cambiano con la temperatura e la stagione.','Строки залежать від температури й пори року.'):t('Schema generale del gruppo: i tempi cambiano da una specie all’altra.','Загальна схема групи: у різних видів строки різні.')}</p></div>
<div class="ci-st ci-${c.s.length}" role="group" aria-label="${t("Fasi della vita","Етапи життя")}">${c.s.map((f,i)=>`<button type="button" data-ci="${i}" aria-pressed="false">${svg(f.ic)}<span class="ci-n">${f.n}</span><span class="ci-w">${f.w}</span></button>`).join('')}</div>
<div class="ci-box" aria-live="polite">${c.s.map((f,i)=>`<div data-cd="${i}"><p class="ci-t">${f.w[0].toUpperCase()+f.w.slice(1)}</p><p class="ci-d">${f.d}</p></div>`).join('')}</div></section>`},
 init(){const r=document.getElementById('ciclo');if(!r)return;const b=[...r.querySelectorAll('[data-ci]')],d=[...r.querySelectorAll('[data-cd]')];
  const set=i=>{b.forEach((e,j)=>e.setAttribute('aria-pressed',j===i));d.forEach((e,j)=>{e.classList.toggle('on',j===i);e.setAttribute('aria-hidden',j!==i)})};
  b.forEach((e,i)=>{e.onclick=e.onfocus=()=>set(i);e.onpointerenter=v=>{if(v.pointerType==='mouse')set(i)}});set(1)}
};
})();
