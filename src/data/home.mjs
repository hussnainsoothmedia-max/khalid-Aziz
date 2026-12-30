export const problems = [
  ['8:05 am', 'manual', 'Manual reminders', 'Reception starts the day by messaging tomorrow’s patients, one at a time.'],
  ['9:20 am', 'slow', 'Slow replies', 'Someone asked about a check-up last night. Nobody has seen the message yet.'],
  ['11:00 am', 'missed', 'Missed appointments', 'The eleven o’clock forgot. The chair is empty and the hour is gone.'],
  ['1:15 pm', 'friction', 'Booking back and forth', 'It takes five messages to agree on one appointment.'],
  ['3:40 pm', 'admin', 'Too much admin', 'The same patient details go into the form, the diary and the spreadsheet.'],
  ['5:50 pm', 'follow', 'Forgotten follow-ups', 'Some patients were due a check-up this month. There was no time to ask them.'],
];

export const steps = [
  ['person', 'Discover', 'We learn how appointments work at your clinic today, who does what, and where time gets lost.', 'A list of the tasks worth automating first'],
  ['person', 'Strategize', 'We design a workflow around your clinic: what is automated, what stays with your team, which tools connect.', 'A plan on one page, for you to approve'],
  ['system', 'Implement', 'We build the assistant, the reminders and the booking flow, then test them on real situations from your clinic.', 'A working system, checked by your team'],
  ['system', 'Optimize', 'We read the logs, fix what slips and refine the messages as patients use it.', 'Regular fixes, based on real conversations'],
];

export const commitments = [
  ['Your team can step in', 'Staff can take over any conversation at any point.'],
  ['You approve the words', 'No message reaches a patient until you’ve signed off the wording.'],
  ['No clinical advice', 'Clinical questions go to your team, never to the assistant.'],
  ['We’ll say no', 'If automation doesn’t fit a task, we’ll tell you before you pay for it.'],
];

/* Hero demo: one appointment in five moments. [who does it, title, line] */
export const heroFlow = [
  ['person', 'Patient writes', 'Tuesday, 9:40 pm'],
  ['system', 'Assistant replies', 'With the times you have open'],
  ['system', 'Slot is booked', 'Straight into your diary'],
  ['system', 'Reminder goes out', 'On WhatsApp, the day before'],
  ['person', 'Dentist sees them', 'The chair is full'],
];
