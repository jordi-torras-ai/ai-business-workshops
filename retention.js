// The Markdown table supplies the starting offers and also works without JavaScript.
const table = document.querySelector('article table');
const groupSize = 100;
const offers = ['Do nothing', 'Promotion 1', 'Promotion 2'];
const prices = [0, 10, 50];
const euro = new Intl.NumberFormat('en-IE', {
  style: 'currency', currency: 'EUR', maximumFractionDigits: 0
});

table.className = 'retention';
table.createCaption().textContent = 'Change any offer to see how much the bank would spend.';
const choices = [];
for (const row of table.tBodies[0].rows) {
  for (const cell of [...row.cells].slice(1)) {
    const value = table.tHead.rows[0].cells[cell.cellIndex].textContent;
    const select = document.createElement('select');
    select.setAttribute('aria-label', 'Risk of leaving ' + row.cells[0].textContent + ', ' + value);
    for (const [i, offer] of offers.entries()) {
      select.add(new Option(offer, String(i)));
    }
    select.selectedIndex = offers.indexOf(cell.textContent.trim());
    cell.dataset.value = value;
    cell.replaceChildren(select);
    choices.push({select, initial: select.selectedIndex});
  }
}

const summary = table.nextElementSibling;
summary.className = 'retention-total';
const spend = document.createElement('output');
const reset = document.createElement('button');
reset.type = 'button';
reset.textContent = 'Reset';
summary.replaceChildren(spend, reset);

function updateSpend() {
  const counts = [0, 0, 0];
  for (const {select} of choices) {
    select.dataset.offer = select.value;
    counts[select.value] += groupSize;
  }
  const total = counts.reduce((sum, n, i) => sum + n * prices[i], 0);
  const title = document.createElement('strong');
  title.textContent = 'Total spend ' + euro.format(total);
  spend.replaceChildren(title, counts[1] + ' × ' + euro.format(prices[1]) + ' + ' +
    counts[2] + ' × ' + euro.format(prices[2]));
}

table.addEventListener('change', updateSpend);
reset.addEventListener('click', () => {
  for (const {select, initial} of choices) select.selectedIndex = initial;
  updateSpend();
});
updateSpend();
