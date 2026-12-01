const projects = {
  events: {
    title: 'Telegram Event Assistant',
    tech: ['TypeScript', 'grammY', 'Mastra', 'OpenAI API', 'PostgreSQL', 'Zod'],
    it: {
      category: 'AI conversazionale · Telegram',
      headline: 'Meno messaggi da rincorrere. Più chiarezza per decidere.',
      lead: 'Organizzare una cena in gruppo significa incrociare proposte, disponibilità e cambi di programma. Ho realizzato un assistente che legge la conversazione e restituisce un riepilogo delle alternative, senza chiedere agli amici di compilare un altro modulo.',
      contextTitle: 'Il problema',
      context: 'Una data viene proposta, qualcuno risponde a un messaggio precedente, qualcun altro cambia idea. Le informazioni ci sono, ma sono sparse nella chat: ricostruirle a mano diventa il vero lavoro dell’organizzatore.',
      approachTitle: 'La soluzione',
      approach: 'Il gruppo apre un evento e continua a scrivere normalmente. Su richiesta, il bot estrae date, luoghi e disponibilità, mostra la proposta con più consensi e segnala ciò che resta da chiarire. Il comando /proposte permette di consultare anche le alternative.',
      galleryTitle: 'Dalla chat alla decisione.',
      galleryIntro: 'Una cena, due date e un cambio di programma. Ecco come il bot aiuta a ricomporre le informazioni.',
      scenes: [
        { image: 'event-conversation', title: 'Il gruppo parla. Le risposte si intrecciano.', description: 'Luca propone venerdì e sabato. Marco risponde con un forse; Sara cambia disponibilità. Il riepilogo deve tenere conto dell’ultima indicazione, senza contare due volte la stessa persona.', alt: 'Ricostruzione di una chat Telegram tra amici: Luca propone due date, Marco preferisce sabato e Sara cambia disponibilità da venerdì a sabato.' },
        { image: 'event-summary', title: 'Un riepilogo per capire dove siamo.', description: 'Con /riepilogo emerge il sabato, con tre disponibilità. Data, ora e luogo sono raccolti nello stesso messaggio: il gruppo può verificare il risultato e decidere.', alt: 'Esempio del riepilogo di Event Assistant: sabato 19 giugno 2027, ore 20, Pizzeria Centro, con tre sì di Luca, Sara e Marco.' },
        { image: 'event-proposals', title: 'Anche le alternative restano visibili.', description: 'Con /proposte si confrontano entrambe le date. I sì, i no e i forse mostrano perché una proposta ha più consensi, senza perdere le altre possibilità.', alt: 'Esempio di confronto delle proposte: venerdì ha un sì, un no e un forse; sabato ha tre sì.' },
      ],
      engineeringTitle: 'L’AI interpreta. Il codice verifica e conta.',
      engineering: 'Ho separato l’estrazione delle informazioni dalla logica che calcola il risultato. L’agente restituisce dati strutturati, validati con Zod; il codice ricollega le disponibilità agli autori, applica i cambi di idea e seleziona le proposte con più sì.',
      choices: [
        ['Persistenza e ciclo di vita', 'PostgreSQL conserva sessioni e messaggi. La raccolta dura 24 ore; alla scadenza vengono eliminati i messaggi raccolti e resta consultabile l’ultimo risultato riuscito.'],
        ['Verifiche su conversazioni', 'Scenari di test controllano estrazione, conteggi e testo del riepilogo. Il risultato resta verificabile dal gruppo: l’AI può interpretare male un messaggio e il bot segnala le incertezze rilevate.'],
      ],
    },
    en: {
      category: 'Conversational AI · Telegram',
      headline: 'Less catching up. More clarity to make a plan.',
      lead: 'Planning a group dinner means keeping track of suggestions, availability and changing plans. I built an assistant that reads the conversation and summarizes the alternatives, without asking friends to fill out another form.',
      contextTitle: 'The problem',
      context: 'Someone suggests a date, another person replies to an earlier message, and someone else changes their mind. The information is there, but scattered across the chat. Piecing it together becomes the organizer’s real task.',
      approachTitle: 'The solution',
      approach: 'The group opens an event and keeps chatting normally. On request, the bot extracts dates, places and availability, shows the most supported option and flags points needing clarification. The /proposte command also shows the alternatives.',
      galleryTitle: 'From conversation to a decision.',
      galleryIntro: 'One dinner, two dates and a change of plans. An illustrative conversation in Italian shows how the bot brings it together.',
      scenes: [
        { image: 'event-conversation', title: 'The group chats. The replies overlap.', description: 'Luca suggests Friday and Saturday. Marco gives a tentative answer; Sara changes her availability. The summary needs to reflect the latest reply without counting anyone twice.', alt: 'Illustrative Telegram chat in Italian: Luca suggests two dates, Marco prefers Saturday and Sara changes her availability from Friday to Saturday.' },
        { image: 'event-summary', title: 'One summary to see where things stand.', description: 'The /riepilogo command identifies Saturday with three positive replies. Date, time and location appear together, so the group can check the result and decide.', alt: 'Event Assistant demo summary in Italian: Saturday, June 19, 2027 at 8 pm at Pizzeria Centro, with three positive replies.' },
        { image: 'event-proposals', title: 'The other options stay in view.', description: 'The /proposte command compares both dates. Yes, no and maybe counts explain why one option has more support while keeping the alternatives visible.', alt: 'Illustrative comparison in Italian: Friday has one yes, one no and one maybe; Saturday has three yes replies.' },
      ],
      engineeringTitle: 'AI interprets. Application code validates and counts.',
      engineering: 'I separated information extraction from the logic calculating the result. The agent returns structured data validated with Zod; code links availability to the original authors, applies changed preferences and selects the options with the most positive replies.',
      choices: [
        ['Persistence and lifecycle', 'PostgreSQL stores sessions and messages. Collection lasts 24 hours; collected messages are then deleted while the last successful result remains available.'],
        ['Conversation-based checks', 'Test scenarios check extraction, counts and summary output. The group can review the result: AI may misinterpret a message, and the bot reports detected uncertainties.'],
      ],
    },
  },
  scheduler: {
    title: 'Telegram Scheduler Bot',
    tech: ['Node.js', 'Telegraf', 'Luxon', 'node-cron', 'JSON', 'Node.js Test Runner'],
    it: {
      category: 'Automazione · Agenda personale',
      headline: 'Un messaggio per organizzarsi. Un controllo per non sovrapporsi.',
      lead: 'Ho realizzato un bot personale per gestire gli impegni direttamente su Telegram. Interpreta messaggi con titolo, data e orario, controlla le sovrapposizioni e rende consultabile l’agenda, con riepiloghi automatici per oggi e domani.',
      contextTitle: 'Il problema',
      context: 'Annotare un impegno è semplice; accorgersi che occupa lo stesso orario di un altro lo è meno. Serve un modo rapido per registrare le attività, ricevere un riscontro immediato e ritrovare cosa è già in programma.',
      approachTitle: 'La soluzione',
      approach: 'Un formato testuale compatto e un parser a regole trasformano il messaggio in un evento. Prima del salvataggio, il bot verifica data, orari e conflitti. I comandi mostrano l’agenda giornaliera, i prossimi sette giorni o gli impegni futuri.',
      galleryTitle: 'Un conflitto rilevato prima di salvare.',
      galleryIntro: 'Un allenamento già fissato, una visita nello stesso intervallo e una correzione di orario. Il controllo lascia intatti gli impegni esistenti.',
      scenes: [
        { image: 'scheduler-create', title: 'L’impegno entra in agenda.', description: 'Un messaggio indica titolo, inizio, fine e data. Il bot conferma il salvataggio e assegna un ID, utilizzabile anche per cancellare l’impegno.', alt: 'Esempio di inserimento di Allenamento, dalle 18 alle 19:30 del 17 gennaio 2027. Il bot conferma il salvataggio con ID 12.' },
        { image: 'scheduler-conflict', title: 'La sovrapposizione viene fermata.', description: 'La visita delle 19 si sovrappone all’allenamento. Il bot non la salva e mostra l’impegno in conflitto. Spostandola alle 19:30, i due intervalli diventano adiacenti e la visita viene accettata.', alt: 'Chat dimostrativa: una visita alle 19 viene rifiutata perché si sovrappone all’allenamento; alle 19:30 viene salvata.' },
        { image: 'scheduler-agenda', title: 'L’agenda rimane a portata di chat.', description: 'Il comando /oggi riunisce gli impegni in ordine di orario. Il promemoria delle 09:00 mostra il programma della giornata; quello delle 23:00 anticipa gli impegni di domani.', alt: 'Esempio di agenda e promemoria mattutino con allenamento dalle 18 alle 19:30 e visita dalle 19:30 alle 20.' },
      ],
      engineeringTitle: 'Regole esplicite, date valide e dati conservati.',
      engineering: 'Il parser usa Luxon per interpretare le date nel fuso Europe/Rome. Sono presenti controlli su date passate, anni bisestili e orari ambigui durante il cambio dell’ora. Il salvataggio JSON usa scritture atomiche; un archivio non valido viene segnalato senza essere azzerato.',
      choices: [
        ['Promemoria e accesso', 'node-cron pianifica i riepiloghi nel fuso configurato. Ogni utente accede alla propria agenda in chat privata; i messaggi lunghi vengono suddivisi per rispettare i limiti di Telegram.'],
        ['Test senza dipendere da Telegram', 'Test del parser, della persistenza e dei flussi del bot verificano creazione, conflitti, cancellazioni e promemoria. Orologio e servizi esterni sono sostituiti nei test, senza inviare messaggi reali.'],
      ],
    },
    en: {
      category: 'Automation · Personal agenda',
      headline: 'One message to plan. One check to prevent a clash.',
      lead: 'I built a personal bot for managing appointments directly in Telegram. It reads messages containing a title, date and time, checks for overlaps and provides an agenda, with automatic summaries for today and tomorrow.',
      contextTitle: 'The problem',
      context: 'Writing down an appointment is easy; spotting that it overlaps another is less so. The goal is a quick way to record activities, receive immediate feedback and see what is already planned.',
      approachTitle: 'The solution',
      approach: 'A compact text format and a rule-based parser turn the message into an event. Before saving, the bot validates dates, times and conflicts. Commands show today’s agenda, the next seven days or future appointments.',
      galleryTitle: 'A conflict caught before saving.',
      galleryIntro: 'An existing workout, an overlapping appointment and a corrected time. Illustrative chats in Italian show how the existing schedule stays intact.',
      scenes: [
        { image: 'scheduler-create', title: 'An appointment goes on the agenda.', description: 'One message specifies a title, start, end and date. The bot confirms the entry and assigns an ID that can also be used to delete it.', alt: 'Illustrative chat in Italian: a workout from 6 to 7:30 pm on January 17, 2027 is saved as event 12.' },
        { image: 'scheduler-conflict', title: 'An overlapping entry is stopped.', description: 'The 7 pm appointment overlaps the workout. The bot refuses to save it and shows the conflicting event. Moving it to 7:30 pm makes the intervals adjacent, so the appointment is accepted.', alt: 'Illustrative chat in Italian: a 7 pm appointment is refused because it overlaps a workout; a 7:30 pm appointment is accepted.' },
        { image: 'scheduler-agenda', title: 'The agenda stays within reach.', description: 'The /oggi command lists appointments in time order. The 9 am reminder shows today’s agenda, while the 11 pm reminder previews tomorrow’s appointments.', alt: 'Illustrative agenda and morning reminder in Italian: a workout from 6 to 7:30 pm followed by an appointment until 8 pm.' },
      ],
      engineeringTitle: 'Explicit rules, valid dates and preserved data.',
      engineering: 'The parser uses Luxon to interpret dates in the Europe/Rome timezone. It includes checks for past dates, leap years and ambiguous daylight-saving times. JSON storage uses atomic writes; invalid data is reported rather than silently reset.',
      choices: [
        ['Reminders and access', 'node-cron schedules summaries in the configured timezone. Each user accesses their own agenda in a private chat; long responses are split to respect Telegram’s message limits.'],
        ['Tests without relying on Telegram', 'Parser, storage and bot-flow tests cover creation, overlaps, deletion and reminders. The clock and external services are replaced during tests, without sending real messages.'],
      ],
    },
  },
}

const botAccess = {
  events: {
    username: 'event_assistantAI_bot',
    url: 'https://t.me/event_assistantAI_bot?startgroup=portfolio',
    it: {
      title: 'Provalo nel tuo gruppo',
      action: 'Aggiungi a un gruppo',
      intro: 'Cerca @event_assistantAI_bot su Telegram oppure usa il pulsante per scegliere il gruppo a cui aggiungerlo.',
      steps: [
        { title: 'Aggiungi l’assistente', text: 'Inserisci Event Assistant tra i membri del gruppo in cui vuoi organizzare l’evento.' },
        { title: 'Apri un evento nel gruppo', text: 'Scegli un titolo e invia il comando. Da quel momento il bot raccoglie le proposte e le disponibilità.', commands: ['/nuovo Cena tra amici'] },
        { title: 'Chiedi il risultato', text: 'Continuate a parlare normalmente. Richiedi il riepilogo o consulta tutte le alternative; /info mostra i comandi disponibili.', commands: ['/riepilogo', '/proposte'] },
      ],
      note: 'La raccolta dura 24 ore e riguarda i messaggi successivi all’apertura dell’evento. Quando richiedi un’analisi, i testi raccolti vengono inviati al provider AI. Un nuovo evento sostituisce la raccolta precedente del gruppo.',
    },
    en: {
      title: 'Try it in your group',
      action: 'Add to a group',
      intro: 'Search for @event_assistantAI_bot on Telegram, or use the button to choose a group to add it to.',
      steps: [
        { title: 'Add the assistant', text: 'Add Event Assistant as a member of the group where you want to plan your event.' },
        { title: 'Open an event in the group', text: 'Choose a title and send the command. The bot then starts collecting suggestions and availability.', commands: ['/nuovo Cena tra amici'] },
        { title: 'Ask for the result', text: 'Keep chatting normally. Request a summary or view all alternatives; /info lists the available commands.', commands: ['/riepilogo', '/proposte'] },
      ],
      note: 'Collection lasts 24 hours and includes messages sent after the event opens. When you request an analysis, collected text is sent to the AI provider. A new event replaces the group’s previous collection.',
    },
  },
  scheduler: {
    username: 'SchedulerIO_bot',
    url: 'https://t.me/SchedulerIO_bot',
    it: {
      title: 'Apri la tua agenda su Telegram',
      action: 'Apri la chat con il bot',
      intro: 'Cerca @SchedulerIO_bot su Telegram oppure apri la chat dal pulsante. Si usa in privato: ogni persona ha la propria agenda.',
      steps: [
        { title: 'Avvia la chat privata', text: 'Premi Avvia su Telegram o invia /start. Il bot mostra le istruzioni e i comandi.', commands: ['/start'] },
        { title: 'Aggiungi un impegno', text: 'Scrivi titolo, ora di inizio, ora di fine e data. Se non indichi la fine, la durata è di un’ora.', commands: ['Visita 13:00 14:00 17/01'] },
        { title: 'Consulta e gestisci l’agenda', text: 'Visualizza gli impegni o cancella un evento usando il suo ID. /info mostra tutte le istruzioni.', commands: ['/oggi', '/settimana', '/prossimi', '/cancella 12'] },
      ],
      note: 'Il bot funziona nelle chat private, non nei gruppi. Gli appuntamenti sono separati per utente e conservati sul server del gestore. Ricevi i promemoria alle 09:00 e alle 23:00 nel fuso Europe/Rome quando ci sono impegni da ricordare.',
    },
    en: {
      title: 'Open your Telegram agenda',
      action: 'Open the bot chat',
      intro: 'Search for @SchedulerIO_bot on Telegram, or open the chat using the button. Use it privately: each person has their own agenda.',
      steps: [
        { title: 'Start a private chat', text: 'Tap Start in Telegram or send /start. The bot shows the instructions and available commands.', commands: ['/start'] },
        { title: 'Add an appointment', text: 'Send a title, start time, end time and date. Without an end time, the appointment lasts one hour.', commands: ['Visita 13:00 14:00 17/01'] },
        { title: 'View and manage your agenda', text: 'View appointments or delete an event using its ID. /info shows all instructions.', commands: ['/oggi', '/settimana', '/prossimi', '/cancella 12'] },
      ],
      note: 'The bot works in private chats, not groups. Appointments are separated by user and stored on the operator’s server. Reminders arrive at 9 am and 11 pm in the Europe/Rome timezone when there are appointments to remember.',
    },
  },
}

export default function BotCaseStudy({ projectId, language }) {
  const project = projects[projectId]
  const t = project[language]
  const access = botAccess[projectId]
  const usage = access[language]
  const demo = language === 'it' ? 'Chat ricostruite a scopo dimostrativo · nomi e dati fittizi' : 'Reconstructed demo chats · fictional names and data'
  return (
    <article className="bot-case-study">
      <header className="bot-case-header">
        <p className="project-eyebrow">{t.category}</p>
        <h3>{project.title}</h3>
        <p className="bot-case-headline">{t.headline}</p>
        <p className="bot-case-lead">{t.lead}</p>
        <div className="project-tech-row" aria-label={language === 'it' ? 'Tecnologie utilizzate' : 'Technologies used'}>
          {project.tech.map(tech => <span key={tech}>{tech}</span>)}
        </div>
      </header>
      <section className="bot-usage" aria-labelledby={`${projectId}-usage`}>
        <div className="bot-usage-header">
          <div><h4 id={`${projectId}-usage`}>{usage.title}</h4><p>{usage.intro}</p></div>
          <div className="bot-usage-links">
            <a className="bot-telegram-cta" href={access.url} target="_blank" rel="noreferrer">{usage.action}</a>
            <a className="bot-username" href={`https://t.me/${access.username}`} target="_blank" rel="noreferrer">@{access.username}</a>
          </div>
        </div>
        <ol className="bot-usage-steps">
          {usage.steps.map(step => <li key={step.title}><h5>{step.title}</h5><p>{step.text}</p>{step.commands && <div className="bot-usage-commands">{step.commands.map(command => <code key={command}>{command}</code>)}</div>}</li>)}
        </ol>
        <p className="bot-usage-note">{usage.note}</p>
      </section>
      <div className="bot-case-context">
        <section><h4>{t.contextTitle}</h4><p>{t.context}</p></section>
        <section><h4>{t.approachTitle}</h4><p>{t.approach}</p></section>
      </div>
      <section className="bot-case-experience" aria-labelledby={`${projectId}-experience`}>
        <div className="bot-case-section-heading">
          <h4 id={`${projectId}-experience`}>{t.galleryTitle}</h4>
          <p>{t.galleryIntro}</p>
        </div>
        <p className="bot-demo-label">{demo}</p>
        <div className="bot-scene-grid">
          {t.scenes.map(scene => (
            <figure className="bot-scene" key={scene.image}>
              <a className="bot-scene-image" href={`/bots/${scene.image}.svg`} target="_blank" rel="noreferrer" aria-label={`${language === 'it' ? 'Apri immagine' : 'Open image'}: ${scene.title}`}>
                <img src={`/bots/${scene.image}.svg`} alt={scene.alt} loading="lazy" />
              </a>
              <figcaption><h5>{scene.title}</h5><p>{scene.description}</p></figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="bot-case-engineering">
        <div className="bot-case-section-heading"><h4>{t.engineeringTitle}</h4><p>{t.engineering}</p></div>
        <div className="bot-engineering-choices">
          {t.choices.map(([title, detail]) => <div key={title}><h5>{title}</h5><p>{detail}</p></div>)}
        </div>
      </section>
    </article>
  )
}
