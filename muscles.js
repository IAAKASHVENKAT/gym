// Simple front/back body map. Red = main muscle, orange = helper.
window.muscleMap = (primary, secondary) => {
  const cls = m => 'm' + (primary.has(m) ? ' p' : secondary.has(m) ? ' s' : '');
  const mir = (m, d) => `<path class="${cls(m)}" d="${d}"><title>${m}</title></path><path class="${cls(m)}" d="${d}" transform="matrix(-1 0 0 1 100 0)"><title>${m}</title></path>`;
  const body = `<circle class="skin" cx="50" cy="14" r="10"/><path class="skin" d="M42 24h16l18 8 8 30 6 34-7 2-11-30-5-14-3 34 4 20-3 42-4 40h-9l-1-44-1-22-1 22-1 44h-9l-4-40-3-42 4-20-3-34-5 14-11 30-7-2 6-34 8-30z"/>`;
  const front = body + mir('neck', 'M44 23h5v8l-6-3z') + mir('traps', 'M42 28l-10 5 17 1v-2z')
    + mir('shoulders', 'M32 33c-9 0-12 7-11 16l9-5 5-10z') + mir('chest', 'M36 35h13v17c-8 4-16 0-18-7z')
    + mir('biceps', 'M22 49l8-3-2 18-9 3z') + mir('forearms', 'M18 69l9-2-8 27-6-2z')
    + mir('abdominals', 'M41 56h8v36l-7-6z') + mir('abductors', 'M32 90l6 2-3 20-4-6z')
    + mir('quadriceps', 'M36 94l10 4-2 42-8-2-3-22z') + mir('adductors', 'M46 98l3 3-2 24-2-3z')
    + mir('calves', 'M36 148h8l-1 30h-4z');
  const back = body + mir('neck', 'M45 23h4v7h-5z') + mir('traps', 'M44 27l5 2v34L38 40l-7-6z')
    + mir('shoulders', 'M31 34c-8 1-11 7-10 15l10-5 4-6z') + mir('triceps', 'M21 49l9-4-3 20-9 3z')
    + mir('forearms', 'M18 69l9-2-8 27-6-2z') + mir('middle back', 'M36 42l12 22v8l-12-12z')
    + mir('lats', 'M33 48l3 14 12 12-1 10-11-12z') + mir('lower back', 'M40 76l9 3v11l-9-2z')
    + mir('abductors', 'M34 85l8 5-9 8z') + mir('glutes', 'M36 91l13 2v17c-7 5-15 2-15-5z')
    + mir('hamstrings', 'M34 115l14-1-4 30h-8z') + mir('adductors', 'M46 114h3l-3 18z')
    + mir('calves', 'M36 148c4-3 8 0 9 6l-3 18h-4l-3-14z');
  return `<svg class="body" viewBox="0 0 210 200" role="img" aria-label="Muscles worked: ${[...primary, ...secondary].join(', ')}">
    <g>${front}</g><g transform="translate(110 0)">${back}</g>
    <text x="50" y="199" fill="#99a2ac" font-size="9" text-anchor="middle">Front</text><text x="160" y="199" fill="#99a2ac" font-size="9" text-anchor="middle">Back</text></svg>`;
};
