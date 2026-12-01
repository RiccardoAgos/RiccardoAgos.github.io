"""Generate original Telegram-style demo illustrations; no personal chat data."""
from pathlib import Path
from html import escape
import textwrap

OUT = Path(__file__).resolve().parents[1] / 'public' / 'bots'
OUT.mkdir(parents=True, exist_ok=True)

def draw(filename, title, subtitle, messages, language='it'):
    demo_label = 'Conversazione dimostrativa · dati fittizi' if language == 'it' else 'Demo conversation · fictional data'
    demo_title = 'conversazione dimostrativa' if language == 'it' else 'demo conversation'
    demo_description = ('Esempio ricostruito con nomi e dati fittizi, non una schermata di conversazioni reali.'
                        if language == 'it' else 'Reconstructed example with fictional names and data, not a screenshot of a real conversation.')
    y = 142
    parts = []
    for sender, lines, outgoing in messages:
        wrapped = []
        for line in lines:
            wrapped.extend(textwrap.wrap(line, width=29, break_long_words=False) or [''])
        height = 50 + len(wrapped) * 29
        x = 70 if outgoing else 24
        fill = '#285d80' if outgoing else '#23313d'
        parts.append(f'<rect x="{x}" y="{y}" width="446" height="{height}" rx="17" fill="{fill}"/>')
        parts.append(f'<text x="{x+20}" y="{y+29}" fill="#9ed6fa" font-size="17" font-weight="700">{escape(sender)}</text>')
        for i, line in enumerate(wrapped):
            parts.append(f'<text x="{x+20}" y="{y+61+i*29}" fill="#edf4f8" font-size="23">{escape(line)}</text>')
        y += height + 16
    height = y + 100
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" lang="{language}" xml:lang="{language}" width="540" height="{height}" viewBox="0 0 540 {height}" font-family="Arial,Helvetica,sans-serif" role="img" aria-labelledby="title desc">
<title id="title">{escape(title)} — {demo_title}</title>
<desc id="desc">{demo_description}</desc>
<defs><pattern id="dots" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="15" cy="15" r="1" fill="#93afc1" opacity=".1"/></pattern></defs>
<rect width="540" height="{height}" rx="24" fill="#15212b"/>
<rect width="540" height="{height}" rx="24" fill="url(#dots)"/>
<path d="M24 0H516Q540 0 540 24V108H0V24Q0 0 24 0" fill="#20303e"/>
<path d="M31 44L20 55L31 66" fill="none" stroke="#a7c7dc" stroke-width="3"/>
<circle cx="72" cy="54" r="23" fill="#3e83af"/>
<text x="72" y="61" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" fill="#fff">{escape(title[:1])}</text>
<text x="110" y="46" fill="#edf4f8" font-size="23" font-weight="700">{escape(title)}</text>
<text x="110" y="74" fill="#a7becd" font-size="17">{escape(subtitle)}</text>
<g font-family="Arial,Helvetica,sans-serif">{''.join(parts)}</g>
<rect x="18" y="{height-65}" width="504" height="43" rx="20" fill="#233441"/>
<text x="40" y="{height-38}" fill="#b0c2cf" font-size="17" font-family="Arial,sans-serif">{demo_label}</text>
</svg>'''
    folder = OUT / language
    folder.mkdir(exist_ok=True)
    (folder / filename).write_text(svg)

draw('event-conversation.svg','Cena tra amici','Gruppo · scenario di esempio',[
 ('Luca',['Venerdì 18 o sabato 19 giugno, alle 20 alla Pizzeria Centro? Per me vanno bene entrambi.'],False),
 ('Sara',['Venerdì ci sono!'],False),
 ('Marco',['Venerdì forse. Sabato sì.'],False),
 ('Sara',['Cambio programma: venerdì no, sabato sì.'],False),
])
draw('event-summary.svg','Cena tra amici','Event Assistant · esempio',[
 ('Luca',['/riepilogo'],True),
 ('Event Assistant',['Titolo: Cena tra amici','','Proposta più confermata:','Data: 19/06/2027','Ora: 20:00 (Europe/Rome)','Luogo: Pizzeria Centro','','Sì: 3 — Luca, Sara, Marco','No: 0','Forse: 0','','Le disponibilità riguardano le risposte rilevate nella sessione.'],False),
])
draw('event-proposals.svg','Cena tra amici','Event Assistant · esempio',[
 ('Luca',['/proposte'],True),
 ('Event Assistant',['18/06/2027 · 20:00','Luogo: Pizzeria Centro','Sì: 1 — Luca','No: 1 — Sara','Forse: 1 — Marco','','19/06/2027 · 20:00','Luogo: Pizzeria Centro','Sì: 3 — Luca, Sara, Marco','No: 0','Forse: 0'],False),
])
draw('scheduler-create.svg','Scheduler Bot','Agenda personale · esempio',[
 ('Tu',['Allenamento 18:00 19:30 17/01/2027'],True),
 ('Scheduler Bot',['Impegno salvato','#12 18:00–19:30','Allenamento','domenica 17/01/2027'],False),
])
draw('scheduler-conflict.svg','Scheduler Bot','Controllo dei conflitti · esempio',[
 ('Tu',['Visita 19:00 20:00 17/01/2027'],True),
 ('Scheduler Bot',['Orario occupato','Hai già:','#12 18:00–19:30','Allenamento'],False),
 ('Tu',['Visita 19:30 20:00 17/01/2027'],True),
 ('Scheduler Bot',['Impegno salvato','#13 19:30–20:00','Visita'],False),
])
draw('scheduler-agenda.svg','Scheduler Bot','Agenda personale · esempio',[
 ('Tu',['/oggi'],True),
 ('Scheduler Bot',['domenica 17/01/2027','#12 18:00–19:30 Allenamento','#13 19:30–20:00 Visita'],False),
 ('Scheduler Bot',['Buongiorno!','domenica 17/01/2027','#12 18:00–19:30 Allenamento','#13 19:30–20:00 Visita'],False),
])

# Keep real command names unchanged: the images translate the demonstration,
# not the commands accepted by the deployed bots.
draw('event-conversation.svg', 'Dinner with friends', 'Group · example scenario', [
 ('Luca', ['Friday June 18 or Saturday June 19, at 20:00 at Pizzeria Centro? Both work for me.'], False),
 ('Sara', ["Friday works for me!"], False),
 ('Marco', ['Maybe Friday. Yes to Saturday.'], False),
 ('Sara', ['Change of plans: no to Friday, yes to Saturday.'], False),
], language='en')
draw('event-summary.svg', 'Dinner with friends', 'Event Assistant · example', [
 ('Luca', ['/riepilogo'], True),
 ('Event Assistant', ['Title: Dinner with friends', '', 'Most confirmed option:', 'Date: 19/06/2027', 'Time: 20:00 (Europe/Rome)', 'Place: Pizzeria Centro', '', 'Yes: 3 — Luca, Sara, Marco', 'No: 0', 'Maybe: 0', '', 'Availability reflects the replies collected during this event session.'], False),
], language='en')
draw('event-proposals.svg', 'Dinner with friends', 'Event Assistant · example', [
 ('Luca', ['/proposte'], True),
 ('Event Assistant', ['18/06/2027 · 20:00', 'Place: Pizzeria Centro', 'Yes: 1 — Luca', 'No: 1 — Sara', 'Maybe: 1 — Marco', '', '19/06/2027 · 20:00', 'Place: Pizzeria Centro', 'Yes: 3 — Luca, Sara, Marco', 'No: 0', 'Maybe: 0'], False),
], language='en')
draw('scheduler-create.svg', 'Scheduler Bot', 'Personal agenda · example', [
 ('You', ['Workout 18:00 19:30 17/01/2027'], True),
 ('Scheduler Bot', ['Appointment saved', '#12 18:00–19:30', 'Workout', 'Sunday 17/01/2027'], False),
], language='en')
draw('scheduler-conflict.svg', 'Scheduler Bot', 'Conflict detection · example', [
 ('You', ['Appointment 19:00 20:00 17/01/2027'], True),
 ('Scheduler Bot', ['Time slot already booked', 'You already have:', '#12 18:00–19:30', 'Workout'], False),
 ('You', ['Appointment 19:30 20:00 17/01/2027'], True),
 ('Scheduler Bot', ['Appointment saved', '#13 19:30–20:00', 'Appointment'], False),
], language='en')
draw('scheduler-agenda.svg', 'Scheduler Bot', 'Personal agenda · example', [
 ('You', ['/oggi'], True),
 ('Scheduler Bot', ['Sunday 17/01/2027', '#12 18:00–19:30 Workout', '#13 19:30–20:00 Appointment'], False),
 ('Scheduler Bot', ['Good morning!', 'Sunday 17/01/2027', '#12 18:00–19:30 Workout', '#13 19:30–20:00 Appointment'], False),
], language='en')
