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
