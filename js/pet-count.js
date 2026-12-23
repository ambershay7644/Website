// Keep the original one-tap estimates available even without JavaScript.
(() => {
  const calculator = document.getElementById('cost');
  const overnight = !!calculator.querySelector('[name="days"]');
  const unit = overnight ? 'day' : 'visit';
  const unitLabel = overnight ? 'night' : calculator.dataset.unit || 'visit';
  const visitRates = { 30: 25, 45: 35, 60: 45, 120: 55, 240: 65, 360: 75, 480: 85, 600: 95, 720: 105 };

  function button(className, label) {
    const control = document.createElement('button');
    control.type = 'button';
    control.className = className;
    control.setAttribute('aria-label', label);
    return control;
  }
  function counter(noun, label = noun) {
    const inputs = calculator.querySelectorAll('input[name="' + noun + 's"]');
    const last = inputs[inputs.length - 1];
    const limit = Number(last.value);
    const row = last.closest('.choices');
    const largerLabel = 'More than ' + limit + ' ' + label + 's, select ' + (limit + 1);
    const add = button(noun + '-add', largerLabel);
    const remove = button(noun + '-remove', 'Remove one ' + label);
    const count = document.createElement('output');
    let extended = 0;

    count.hidden = remove.hidden = true;
    row.classList.add('count-row', noun + '-count');
    row.style.setProperty('--columns', inputs.length + 1);
    row.append(remove, count, add);

    add.addEventListener('click', () => {
      if (!extended) {
        // Clear this row's preset so the original table won't show a second total.
        inputs.forEach(input => { input.checked = false; });
        row.classList.add('expanded');
        count.hidden = remove.hidden = false;
        add.setAttribute('aria-label', 'Add one ' + label);
      }
      extended = (extended || limit) + 1;
      count.value = extended + ' ' + label + 's';
      update();
    });
    remove.addEventListener('click', () => {
      if (--extended === limit) {
        extended = 0;
        count.hidden = remove.hidden = true;
        add.setAttribute('aria-label', largerLabel);
        row.classList.remove('expanded');
        last.checked = true;
        last.focus({ preventScroll: true });
      } else {
        count.value = extended + ' ' + label + 's';
      }
      update();
    });
    return {
      get expanded() { return extended > 0; },
      get value() { return extended || selected(noun + 's'); },
      restore() {
        // A browser may restore radio selections independently of the counters.
        if (extended) inputs.forEach(input => { input.checked = false; });
        else if (!row.querySelector('input:checked')) row.querySelector('[checked]').checked = true;
      }
    };
  }
  // The live total below replaces the preset overnight totals.
  if (overnight) calculator.querySelectorAll('.total .amount').forEach(preset => preset.remove());
  // These choices need this script to add them to the total.
  calculator.querySelectorAll('.js-only').forEach(row => { row.hidden = false; });
  const pets = counter('pet');
  const units = counter(unit, unitLabel);
  const amount = document.createElement('span');
  const breakdown = document.createElement('span');
  const total = document.createElement('b');
  amount.className = 'amount pet-total';
  amount.append(breakdown, total);
  calculator.querySelector('.total').append(amount);

  function selected(name) {
    return Number(calculator.querySelector('input[name="' + name + '"]:checked').value);
  }
  function update() {
    const expanded = overnight || pets.expanded || units.expanded;
    calculator.classList.toggle('extended-estimate', expanded);
    if (!expanded) return;
    const quantity = units.value;
    const base = overnight ? 55 : visitRates[selected('mins')];
    const price = base + (pets.value - 1) * (overnight ? 10 : 5) + (overnight ? selected('small') * 5 : 0);
    // Home at 5 PM or later: the last day is charged like one more night.
    const late = overnight && selected('late') ? price : 0;
    breakdown.textContent = '$' + price + ' × ' + quantity + ' ' + unitLabel + (quantity === 1 ? '' : 's') +
      (late ? ' + $' + late + ' last day' : '');
    total.textContent = '$' + (price * quantity + late);
  }
  calculator.addEventListener('change', update);
  update();
  window.addEventListener('pageshow', () => {
    pets.restore();
    units.restore();
    update();
  });
})();
