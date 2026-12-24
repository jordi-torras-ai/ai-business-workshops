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
  <div class="retention-actions">
    <span>Choose an offer for each group.</span>
    <button type="reset">Reset</button>
  </div>
  <div class="retention-total" role="status">
    <div><strong class="spent"></strong><strong class="balance"></strong></div>
    <div class="track" aria-hidden="true"><span></span></div>
    <div><span class="calculation"></span><span class="limit"></span></div>
  </div>
  <p class="comparison"></p>`;
const summary = form.querySelector('.retention-total');
const comparison = form.querySelector('.comparison');
const fields = [...form.querySelectorAll('input')];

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

// Compare the two promotions for the same group, without assuming either will work.
function compareOffers(prices, value) {
  const group = choices.at(-1);
  const extra = Math.abs(prices[2] - prices[1]) * groupSize;
  if (!extra) return 'Both promotions cost the same. Which one would persuade more customers to stay?';
  const [higher, lower] = prices[2] > prices[1] ? [2, 1] : [1, 2];
  const intro = `For the ${groupSize} high-value customers at high risk, Promotion ${higher} costs ${money(extra)} more than Promotion ${lower}. `;
  if (!value) return intro + 'With no loss per customer, retaining customers cannot cover the extra cost.';
  const needed = Math.ceil(extra / value);
  if (needed > group.expectedDepartures) {
    return intro + `Even keeping all ${group.expectedDepartures} customers expected to leave would save only ${money(group.expectedDepartures * value)}.`;
  }
  return intro + `At ${money(value)} per customer, the more expensive offer needs to keep ${needed} more ${needed === 1 ? 'customer' : 'customers'} to break even.`;
}

function updatePlan() {
  // Use integer cents so a plan that exactly fits the budget shows no overrun.
  const cents = field => Math.round(field.valueAsNumber * 100);
  const valid = fields.every(field => field.validity.valid &&
    Number.isSafeInteger(cents(field) * groupSize * choices.length));
  const counts = [0, 0, 0];
  const values = tiers.map(tier => cents(form.elements[tier.toLowerCase()]));
  for (const {select, loss, tier, expectedDepartures} of choices) {
    select.dataset.offer = select.value;
    counts[select.value] += groupSize;
    loss.textContent = valid ? money(expectedDepartures * values[tier]) + ' at risk' : '—';
  }
  summary.hidden = !valid;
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
  comparison.textContent = compareOffers(prices, values[2]);
}

form.addEventListener('input', updatePlan);
form.addEventListener('change', updatePlan);
form.addEventListener('reset', () => requestAnimationFrame(updatePlan));
form.addEventListener('submit', event => event.preventDefault());
updatePlan();
