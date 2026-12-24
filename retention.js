// The Markdown table supplies the nine starting choices and a no-script example.
const example = document.querySelector('#simulator .retention-example');
const table = example.querySelector('table');
const groupSize = 100;
const offers = ['Do nothing', 'Promotion 1', 'Promotion 2'];
const tiers = ['Low', 'Medium', 'High'];
const euro = new Intl.NumberFormat('en-IE', {
  style: 'currency', currency: 'EUR', minimumFractionDigits: 0, maximumFractionDigits: 2
});
const money = cents => euro.format(cents / 100);

function amount(name, label, initial) {
  return `<label>${label}<span><span aria-hidden="true">€</span>
    <input name="${name}" type="number" inputmode="decimal" min="0" step="0.01"
      required value="${initial}"></span></label>`;
}

function effectiveness(id, label, initial) {
  return `<label>${label}
    <input type="range" min="0" max="100" step="1" name="${id}" value="${initial}"
      aria-label="${label} effectiveness" aria-describedby="effect-help">
    <strong aria-hidden="true"></strong>
  </label>`;
}

const form = document.createElement('form');
form.className = 'retention-plan';
form.autocomplete = 'off';
form.innerHTML = `
  <div class="retention-inputs">
    <fieldset><legend>Loss per customer who leaves</legend>
      ${amount('low', 'Low value', 50)}
      ${amount('medium', 'Medium value', 200)}
      ${amount('high', 'High value', 500)}
    </fieldset>
    <fieldset><legend>Cost per customer</legend>
      ${amount('promo1', 'Promotion 1', 10)}
      ${amount('promo2', 'Promotion 2', 50)}
    </fieldset>
    <fieldset><legend>Budget</legend>
      ${amount('budget', 'Total', 10000)}
    </fieldset>
  </div>
  <div class="effects">
    <div id="effect-help"><strong>Effectiveness</strong> is the share of customers who would have left but stay because of the offer.</div>
    <div>
      ${effectiveness('effect1', 'Promotion 1', 20)}
      ${effectiveness('effect2', 'Promotion 2', 50)}
    </div>
  </div>
  <div class="retention-actions">
    <span>Each of the nine cells represents <strong>100 customers</strong> with the same value and risk of leaving.</span>
    <button type="reset">Reset</button>
  </div>
  <div class="retention-total" role="status">
    <div><strong class="spent"></strong><strong class="balance"></strong></div>
    <div class="track" aria-hidden="true"><span></span></div>
    <div><span class="calculation"></span><span class="limit"></span></div>
  </div>
  <div class="outcomes" role="status" aria-atomic="true">
    <div><span>Loss without offers</span><strong class="baseline"></strong><small class="before-count"></small></div>
    <div><span>Total expected loss</span><strong class="expected"></strong><small class="after-count"></small></div>
    <div class="result"><span class="result-label"></span><strong class="savings"></strong><small>vs doing nothing</small></div>
  </div>
  <p class="loss-detail"></p>
  <p class="comparison"></p>`;
const summary = form.querySelector('.retention-total');
const comparison = form.querySelector('.comparison');
const fields = [...form.querySelectorAll('input[type=number]')];
const sliders = [...form.querySelectorAll('input[type=range]')];
const outcomes = form.querySelector('.outcomes');
const detail = form.querySelector('.loss-detail');
const people = new Intl.NumberFormat('en-IE', {maximumFractionDigits: 2});

table.className = 'retention';
table.setAttribute('aria-label', 'Offers by risk of leaving and customer value');
tiers.forEach((tier, i) => { table.tHead.rows[0].cells[i + 1].textContent = tier + ' value'; });
const choices = [];
for (const row of table.tBodies[0].rows) {
  const risk = row.cells[0].textContent;
  const expectedDepartures = groupSize * Number(risk.match(/(\d+)%/)[1]) / 100;
  for (const cell of [...row.cells].slice(1)) {
    const tier = cell.cellIndex - 1;
    const value = tiers[tier] + ' value';
    const select = document.createElement('select');
    select.setAttribute('aria-label', 'Risk of leaving ' + risk + ', ' + value);
    for (const [i, offer] of offers.entries()) {
      const initial = cell.textContent.trim() === offer;
      select.add(new Option(offer, String(i), initial, initial));
    }
    const loss = document.createElement('small');
    loss.id = 'loss-' + choices.length;
    select.setAttribute('aria-describedby', loss.id);
    cell.dataset.value = value;
    cell.replaceChildren(select, loss);
    choices.push({select, loss, tier, expectedDepartures});
  }
}
summary.before(table);
example.replaceWith(form);

// Compare offers for the high-risk, high-value cell, regardless of the selected plan.
function compareOffers(prices, value, rates) {
  const {expectedDepartures} = choices.at(-1);
  const leaving = rates.map(rate => people.format(expectedDepartures * (100 - rate) / 100));
  const lead = `In the high-risk, high-value cell, expected departures are ${leaving[0]} without an offer, ${leaving[1]} with Promotion 1 and ${leaving[2]} with Promotion 2. `;
  const extra = Math.abs(prices[2] - prices[1]) * groupSize;
  if (!extra) return lead + 'Both promotions cost the same.';
  const [higher, lower] = prices[2] > prices[1] ? [2, 1] : [1, 2];
  if (expectedDepartures * value < extra) {
    return lead + `Even keeping everyone who would leave cannot cover the extra ${money(extra)} for Promotion ${higher}.`;
  }
  const needed = Math.ceil(extra / value);
  return lead + `Promotion ${higher} needs to keep ${needed} more ${needed === 1 ? 'customer' : 'customers'} than Promotion ${lower} to cover the extra ${money(extra)}.`;
}

function showOutcomes(baseline, lostProfit, spend, before, after) {
  const expected = lostProfit + spend;
  const savings = baseline - expected;
  const sign = savings > 0 ? '+' : savings < 0 ? '−' : '';
  outcomes.dataset.result = savings > 0 ? 'gain' : savings < 0 ? 'loss' : 'even';
  const display = (selector, value) => { outcomes.querySelector(selector).textContent = value; };
  display('.baseline', money(baseline));
  display('.expected', money(expected));
  display('.before-count', people.format(before) + ' expected to leave');
  display('.after-count', people.format(after) + ' expected to leave');
  display('.result-label', savings > 0 ? 'Net savings' : savings < 0 ? 'Extra cost' : 'Break-even');
  display('.savings', sign + money(Math.abs(savings)));
  detail.textContent = `Total expected loss = ${money(lostProfit)} in lost profit + ${money(spend)} in promotions.`;
}

function updatePlan() {
  // Use integer cents so a plan that exactly fits the budget shows no overrun.
  const cents = field => Math.round(field.valueAsNumber * 100);
  const valid = fields.every(field => field.validity.valid &&
    Number.isSafeInteger(cents(field) * groupSize * choices.length * 100));
  const rates = [0, ...sliders.map(slider => {
    const label = slider.value + '%';
    slider.nextElementSibling.textContent = label;
    slider.setAttribute('aria-valuetext', label);
    return slider.valueAsNumber;
  })];
  const counts = [0, 0, 0];
  const values = tiers.map(tier => cents(form.elements[tier.toLowerCase()]));
  // Accumulate in hundredths of a cent, rounding only the final expected loss.
  let baseline = 0, lostHundredths = 0, before = 0, afterHundredths = 0;
  for (const {select, loss, tier, expectedDepartures} of choices) {
    select.dataset.offer = select.value;
    counts[select.value] += groupSize;
    if (!valid) {
      loss.textContent = '—';
      continue;
    }
    const atRisk = expectedDepartures * values[tier];
    const remainingPercent = 100 - rates[select.value];
    baseline += atRisk;
    lostHundredths += atRisk * remainingPercent;
    before += expectedDepartures;
    afterHundredths += expectedDepartures * remainingPercent;
    loss.textContent = money(atRisk) + ' without offer';
  }
  summary.hidden = outcomes.hidden = detail.hidden = !valid;
  if (!valid) {
    comparison.textContent = 'Enter a valid euro amount in each field, starting at zero, with up to two decimal places.';
    return;
  }
  const prices = [0, cents(form.elements.promo1), cents(form.elements.promo2)];
  const budget = cents(form.elements.budget);
  const total = counts[1] * prices[1] + counts[2] * prices[2];
  const remaining = budget - total;
  summary.dataset.over = String(remaining < 0);
  summary.querySelector('.spent').textContent = 'Total spend ' + money(total);
  summary.querySelector('.balance').textContent = remaining < 0
    ? money(-remaining) + ' over budget'
    : remaining === 0 ? 'Budget fully used' : money(remaining) + ' left';
  summary.querySelector('.limit').textContent = 'Budget ' + money(budget);
  summary.querySelector('.calculation').textContent =
    `${counts[1]} × ${money(prices[1])} + ${counts[2]} × ${money(prices[2])}`;
  const fraction = budget > 0 ? Math.min(total / budget, 1) : Number(total > 0);
  summary.querySelector('.track span').style.width = (100 * fraction) + '%';
  showOutcomes(baseline, Math.round(lostHundredths / 100), total, before, afterHundredths / 100);
  comparison.textContent = compareOffers(prices, values[2], rates);
}

form.addEventListener('input', updatePlan);
form.addEventListener('change', updatePlan);
form.addEventListener('reset', () => requestAnimationFrame(updatePlan));
form.addEventListener('submit', event => event.preventDefault());
updatePlan();
