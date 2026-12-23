// Keep the original one-tap estimates available even without JavaScript.
(() => {
  const calculator = document.getElementById('cost');
  const six = calculator.querySelector('#pets6');
  const row = six.closest('.choices');
  const overnight = !!calculator.querySelector('[name="days"]');
  const visitRates = { 30: 25, 45: 35, 60: 45 };
  const largerLabel = 'More than six pets, select seven';
  let extra = 0;

  function button(className, label) {
    const control = document.createElement('button');
    control.type = 'button';
    control.className = className;
    control.setAttribute('aria-label', label);
    return control;
  }
  const add = button('pet-add', largerLabel);
  const remove = button('pet-remove', 'Remove one pet');
  const count = document.createElement('output');
  const amount = document.createElement('span');
  const breakdown = document.createElement('span');
  const total = document.createElement('b');
  amount.className = 'amount pet-total';
  amount.append(breakdown, total);
  calculator.querySelector('.total').append(amount);
  count.hidden = remove.hidden = true;
  row.classList.add('pet-count');
  row.append(remove, count, add);

  function selected(name) {
    return Number(calculator.querySelector('input[name="' + name + '"]:checked').value);
  }
  function update() {
    if (!extra) return;
    const pets = 6 + extra;
    const units = selected(overnight ? 'days' : 'visits');
    const unit = overnight ? 'day' : 'visit';
    const base = overnight ? 55 : visitRates[selected('mins')];
    const price = base + (pets - 1) * (overnight ? 10 : 5);
    count.value = pets + ' pets';
    breakdown.textContent = '$' + price + ' × ' + units + ' ' + unit + (units === 1 ? '' : 's');
    total.textContent = '$' + (price * units);
  }
  add.addEventListener('click', () => {
    if (!extra) {
      // Deselect the preset so the original price table does not also show a total.
      row.querySelectorAll('input').forEach(input => { input.checked = false; });
      calculator.classList.add('more-pets');
      count.hidden = remove.hidden = false;
      add.setAttribute('aria-label', 'Add one pet');
    }
    extra++;
    update();
  });
  remove.addEventListener('click', () => {
    if (--extra > 0) {
      update();
      return;
    }
    count.hidden = remove.hidden = true;
    add.setAttribute('aria-label', largerLabel);
    calculator.classList.remove('more-pets');
    six.checked = true;
    six.focus({ preventScroll: true });
  });
  calculator.addEventListener('change', update);
  window.addEventListener('pageshow', () => {
    if (extra) update();
    else if (!row.querySelector('input:checked')) row.querySelector('input').checked = true;
  });
})();
