import { calcXP } from './gamification.js'

// Sessions added by request. Each one is merged into saved data once, by id,
// so nothing is duplicated and a deleted entry stays deleted.
const NOTE = 'Felt really good. My body was super tight and super sweaty. The coaches pushed me really hard through it.'

export const IMPORT_WORKOUTS = [
  { id: 'import-2026-12-06-yoga', date: '2026-12-06' },
  { id: 'import-2026-12-07-yoga', date: '2026-12-07' },
  { id: 'import-2026-12-09-yoga', date: '2026-12-09' },
].map(w => {
  const full = { ...w, type: 'mixed', duration: 60, exercises: ['Yoga'], notes: `${NOTE} Melike's studio.`, partner: null }
  return { ...full, xp: calcXP(full) }
})

// Dec 12. Each is only added if that day has nothing of that kind yet.
export const IMPORT_SPORT = {
  id: 'import-2026-12-12-basketball', date: '2026-12-12', sport: 'Basketball', duration: 120,
  partner: 'Masseh, Ahmad',
  notes: 'Felt great after. Overworked my body, played too hard.',
}
export const IMPORT_QUICKWIN = {
  id: 'import-2026-12-12-win', date: '2026-12-12',
  text: 'Got 6 to 7 shots in. Shot more aggressively and loved it. Also changed my shoes, a good errand done.',
}
export const IMPORT_ENTERTAINMENT = {
  date: '2026-12-12',
  entertainment: { done: true, minutes: 240, notes: 'Mainly in the evening, mainly to escape.' },
}
