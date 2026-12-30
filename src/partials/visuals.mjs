/* Product visuals: plain HTML, so they stay sharp, readable and translatable.
   Ink = done by a person. Pale tile with a square = done by the system. */
import { icon, list } from './util.mjs';
import { heroFlow } from '../data/home.mjs';

/* ---- Hero: one conversation beside one day in the diary ---- */

// [step it appears at, who, text, extra]
const chat = [
  [1, 'patient', 'Hi, do you have anything for a check-up this week?'],
  [2, 'clinic', 'Hi Emma. Thursday has two openings. Which suits you?', '<span class="chips"><b>10:30 am</b><b class="is-picked">2:30 pm</b></span>'],
  [3, 'clinic', 'Booked. Thursday at 2:30 pm with Dr. Patel.'],
  [4, 'clinic', 'See you tomorrow at 2:30 pm. Can you still make it?'],
  [4, 'patient', 'Yes, I’ll be there'],
];

// [chair, first half-hour row, rows, label, kind]
const day = [
  [1, 1, 2, 'Crown fitting'], [1, 3, 1, 'Cleaning', 'auto'], [1, 4, 1, 'Open', 'open'], [1, 5, 2, 'Root canal'],
  [1, 9, 2, 'Filling', 'auto'], [1, 11, 1, 'Cleaning'], [1, 12, 1, 'Open', 'target'], [1, 13, 2, 'Whitening'],
  [2, 1, 1, 'Check-up'], [2, 2, 2, 'Cleaning', 'auto'], [2, 4, 3, 'Implant review'],
  [2, 9, 1, 'Check-up'], [2, 10, 2, 'Extraction'], [2, 12, 3, 'Braces fitting', 'auto'],
];
const hours = ['9 am', '10', '11', '12 pm', '1', '2', '3'];

export const heroStage = () => `<div class="stage" data-step="5" role="group" aria-label="Example: a patient books by message and the diary fills itself">
  <div class="stage__chat">
    <p class="stage__bar"><strong>WhatsApp</strong><span data-when>Tuesday, 9:40 pm</span></p>
    <div class="bubbles">
      ${list(chat, ([step, who, text, extra = '']) => `<div class="bubble bubble--${who}" data-at="${step}"><span class="sr">${who === 'patient' ? 'Patient' : 'Assistant'}: </span>${text}${extra}</div>`)}
    </div>
  </div>
  <div class="stage__diary">
    <p class="stage__bar"><strong>Thursday</strong><span>Your diary</span></p>
    <div class="diary">
      <div class="diary__grid">
        ${list(hours, (h, i) => `<span class="diary__hour" style="grid-row:${i * 2 + 1}/span 2">${h}</span>`)}
        ${list(day, ([chair, row, span, label, kind = 'hand']) => {
          const place = `style="grid-column:${chair + 1};grid-row:${row}/span ${span}"`;
          if (kind !== 'target') return `<span class="slot slot--${kind}" ${place}>${label}</span>`;
          return `<span class="slot slot--open" ${place}>${label}</span><span class="slot slot--target" ${place}><b>Emma, check-up</b><i class="slot__ok">${icon('check')}</i></span>`;
        })}
      </div>
    </div>
    <p class="stage__key"><span class="key key--hand">Booked by hand</span><span class="key key--auto">Booked automatically</span></p>
  </div>
</div>`;

export { heroFlow };

/* The field behind the hero: loose squares on the left fall into a grid on the right.
   Same drawing on every build, so diffs stay quiet. */
export const pixelField = () => {
  let seed = 87;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const out = [];
  const cols = 22, rows = 28, pitch = 32;
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const lean = (rows - r) * 0.2;                     // the slope of the cut
      const order = Math.min(1, Math.max(0, (c - 2 - lean) / 12)); // 0 loose, 1 set
      if (rnd() > 0.08 + order * 1.1) continue;
      const loose = 1 - order;
      const x = c * pitch + (rnd() - 0.5) * 44 * loose;
      const y = r * pitch + (rnd() - 0.5) * 44 * loose;
      out.push(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="10" height="10" rx="1"/>`);
    }
  }
  return `<svg class="field" width="${cols * pitch}" height="${rows * pitch}" aria-hidden="true" focusable="false">${out.join('')}</svg>`;
};

/* ---- Problems: small drawings made of the logo's square ---- */
const sq = (x, y, w = 12, h = 12, c = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1"${c ? ` class="${c}"` : ''}/>`;
const scenes = {
  // the same message, over and over
  manual: () => Array.from({ length: 12 }, (_, i) => sq((i % 6) * 34, Math.floor(i / 6) * 36 + 8, 26, 20, i > 8 ? 'faint' : '')).join(''),
  // a question, a long wait, a late reply
  slow: () => sq(0, 8, 52, 24) + Array.from({ length: 7 }, (_, i) => sq(64 + i * 11, 46, 4, 4, 'faint')).join('') + sq(148, 40, 52, 24, 'edge'),
  // a full row of chairs with one gap
  missed: () => [0, 1, 2, 4, 5].map((i) => sq(i * 34, 16, 28, 44)).join('') + sq(103, 17, 26, 42, 'gap'),
  // back and forth
  friction: () => [0, 1, 2, 3, 4].map((i) => sq(i * 40, i % 2 ? 44 : 8, 34, 20, i % 2 ? 'edge' : '')).join(''),
  // the same line copied into three places
  admin: () => [0, 1, 2].map((i) => sq(i * 70 + 1, 5, 58, 66, 'edge') + sq(i * 70 + 12, 18, 36, 6) + sq(i * 70 + 12, 32, 36, 6) + sq(i * 70 + 12, 46, 22, 6)).join(''),
  // a trail that fades out
  follow: () => [1, 0.8, 0.55, 0.35, 0.2, 0.1].map((o, i) => `<rect x="${i * 35}" y="26" width="24" height="24" rx="1" opacity="${o}"/>`).join(''),
};
export const scene = (name) => `<svg class="scene" viewBox="0 0 200 76" aria-hidden="true" focusable="false">${scenes[name]()}</svg>`;

/* ---- Services ---- */
const tile = (by, title, text, extra = '') => `<div class="note" data-by="${by}"><span class="ka-flow__by">${title}</span><p>${text}</p>${extra}</div>`;

const views = {
  booking: () => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    const times = ['9:00', '10:30', '1:00', '2:30', '4:00'];
    const open = new Set(['1-1', '2-3', '3-0', '3-3', '4-2', '4-4']);
    return `<div class="panel week">
      <p class="panel__title">Times the agent can offer</p>
      <div class="week__grid">
        <span></span>${list(days, (d) => `<b>${d}</b>`)}
        ${list(times, (t, r) => `<b>${t}</b>${list(days, (_, c) => `<i class="${`${c}-${r}` === '3-3' ? 'is-picked' : open.has(`${c}-${r}`) ? 'is-open' : 'is-taken'}"></i>`)}`)}
      </div>
      <p class="panel__keys"><span class="key key--hand">Taken</span><span class="key key--open">Open</span><span class="key key--auto">Just booked</span></p>
    </div>
    <dl class="panel facts"><div><dt>Patient</dt><dd>New</dd></div><div><dt>Reason</dt><dd>Check-up and clean</dd></div><div><dt>Booked for</dt><dd>Thursday, 2:30</dd></div></dl>`;
  },
  reminders: () => `<ol class="track">
      <li><span class="track__when">One week before</span>${tile('system', 'Automated', 'Your check-up is next Thursday at 2:30 pm.')}</li>
      <li><span class="track__when">One day before</span>${tile('system', 'Automated', 'See you tomorrow at 2:30 pm. Reply YES to confirm.')}${tile('person', 'Patient', 'Can we move it to Friday?')}</li>
      <li><span class="track__when">A minute later</span>${tile('system', 'Automated', 'Done. Friday at 10:30 am. Thursday’s slot is open again.')}</li>
    </ol>`,
  answers: () => `<ul class="routes">
      <li><p>“Are you taking new patients?”</p>${tile('system', 'Automated', 'Answered, with a link to book')}</li>
      <li><p>“How much is whitening?”</p>${tile('system', 'Automated', 'Answered from your price list')}</li>
      <li><p>“My gum is still bleeding.”</p>${tile('person', 'Person', 'Passed to reception, marked urgent')}</li>
    </ul>`,
  followup: () => {
    const m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const kind = { 0: 'hand', 5: 'auto', 6: 'hand', 11: 'auto' };
    return `<div class="panel year">
      <p class="panel__title">One patient, one year</p>
      <div class="year__row">${list(m, (x, i) => `<span class="${kind[i] ? `is-${kind[i]}` : ''}">${x}</span>`)}</div>
      <ul class="year__notes">
        <li><b>January</b><span>Check-up. A short check-in goes out the next day.</span></li>
        <li><b>June</b><span>“You’re due next month. Shall we find a time?”</span></li>
        <li><b>July</b><span>Check-up, booked in the same conversation.</span></li>
        <li><b>December</b><span>The next invitation goes out by itself.</span></li>
      </ul>
      <p class="panel__keys"><span class="key key--hand">Visit</span><span class="key key--auto">Automated message</span></p>
    </div>`;
  },
  confirmations: () => {
    const rows = [['9:00', 'Crown fitting', 'Confirmed', 'check'], ['10:30', 'Cleaning', 'Confirmed', 'check'], ['1:00', 'Check-up', 'Cancelled, offered to waiting list', 'close'], ['2:30', 'Filling', 'Confirmed', 'check'], ['4:00', 'Check-up', 'No reply, please call', 'phone']];
    return `<div class="panel tomorrow">
      <p class="panel__title">Tomorrow</p>
      <table><thead class="sr"><tr><th>Time</th><th>Visit</th><th>Status</th></tr></thead><tbody>
      ${list(rows, ([t, v, s, i]) => `<tr${i === 'phone' ? ' class="is-you"' : ''}><td>${t}</td><td>${v}</td><td><span class="status">${icon(i)}${s}</span></td></tr>`)}
      </tbody></table>
      <p class="t-small">Reception has one call to make.</p>
    </div>`;
  },
};
export const serviceVisual = (name) => `<div class="view view--${name}">${views[name]()}</div>`;

/* ---- About: what sits behind one booking ---- */
export const system = () => {
  const node = (cls, by, title, text) => `<li class="node ${cls}" data-by="${by}"><span class="ka-flow__by">${by === 'person' ? 'Person' : 'Automated'}</span><strong>${title}</strong><p>${text}</p></li>`;
  return `<ol class="system" aria-label="What sits behind one booking">
    ${node('n1 to-right', 'person', 'Patient writes', 'On WhatsApp')}
    ${node('n2 to-right to-down', 'system', 'Assistant reads', 'Using your approved answers')}
    ${node('n3 to-down', 'system', 'Calendar is read', 'Live, before every offer')}
    ${node('n4', 'person', 'Reception takes over', 'If the patient needs a person')}
    ${node('n5 to-left', 'system', 'Hand over?', 'Clinical, urgent or unsure')}
    ${node('n6 to-down', 'system', 'Reminders set', 'On your schedule')}
    ${node('n7', 'person', 'Dentist sees them', 'With everything ready')}
    ${node('n8 to-left', 'system', 'List confirmed', 'The day before')}
  </ol>`;
};
