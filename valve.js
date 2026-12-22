(() => {
  const controls = document.querySelector('.components');
  const buttons = [...controls.querySelectorAll('button')];
  function show(current) {
    for (const button of buttons) {
      const selected = current === button;
      button.setAttribute('aria-pressed', String(selected));
      document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
    }
  }
  for (const button of buttons) button.addEventListener('click', () => show(button));
  show(buttons[0]);
  controls.hidden = false;
})();
