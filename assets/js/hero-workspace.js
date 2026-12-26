export const WORKSPACE_STAGES = Object.freeze(['problem', 'build', 'solution']);

export function initHeroWorkspace() {
  const root = document.getElementById('hero-workspace');
  if (!root) return;
  const buttons = [...root.querySelectorAll('[data-ws-stage]')];
  const insight = root.querySelector('.insight div');
  const schedule = root.querySelector('.schedule');
  const logic = root.querySelector('.logic');
  const days = root.querySelector('.days');
  const choices = [...days.querySelectorAll('button')];
  for (const day of choices) {
    day.addEventListener('click', () => {
      for (const option of choices) {
        option.setAttribute('aria-pressed', String(option === day));
        document.getElementById(option.getAttribute('aria-controls')).hidden = option !== day;
      }
    });
  }
  const notes = [
    ['Start with a question', 'What can I do this weekend?'],
    ['Organize the listings', 'Check each time and place.'],
    [insight.firstElementChild.textContent, 'Pick a day to see what’s on.'],
  ];
  function show(index) {
    root.dataset.stage = WORKSPACE_STAGES[index];
    const stage = root.dataset.stage;
    logic.hidden = stage !== 'build';
    schedule.hidden = stage !== 'solution';
    const [headline, note] = notes[index];
    const strong = document.createElement('strong');
    strong.textContent = headline;
    insight.replaceChildren(strong, note);
    buttons.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === index));
      root
        .querySelector('[data-ws-panel="' + button.dataset.wsStage + '"]')
        .classList.toggle('highlight', i === index);
    });
  }
  buttons.forEach((button, i) => {
    button.onclick = () => show(i);
    button.onkeydown = (e) => {
      const n = buttons.length;
      const next = { ArrowRight: (i + 1) % n, ArrowLeft: (i + n - 1) % n, Home: 0, End: n - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      show(next);
      buttons[next].focus();
    };
  });
  days.hidden = false;
  show(2);
  root.querySelector('.stages').hidden = false;
}
