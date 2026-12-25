// Populate only the visible prompts. The downloadable Markdown keeps example addresses.
(() => {
  const note = document.querySelector('#address-note');
  const hash = new URLSearchParams(location.hash.slice(1));
  const addresses = [
    { key: 'account', label: 'Google account', example: 'owner@example.com' },
    { key: 'alias', label: 'Sales alias', example: 'sales@example.com' },
  ];
  const placeholders = new RegExp(addresses.map(({ example }) => example.replaceAll('.', '\\.')).join('|'), 'g');
  const prompts = Array.from(document.querySelectorAll('pre code'), code => [code, code.textContent]);
  const form = document.createElement('div');
  form.className = 'mail-settings';

  function update() {
    const values = new Map();
    for (const { example, input } of addresses) {
      if (input.value && input.validity.valid) values.set(example, input.value);
    }
    for (const [code, original] of prompts) {
      // Substitute once so an address that matches the other example stays intact.
      code.textContent = original.replace(placeholders, example => values.get(example) ?? example);
    }
    const missing = addresses.filter(({ example }) => !values.has(example));
    let hint = 'Check both addresses before copying the prompts.';
    if (missing.length === addresses.length) {
      hint = 'Each complete email address updates the prompts as you type.';
    } else if (missing.length) {
      hint = 'Enter a full email address for ' + missing[0].label + ' to replace the remaining example.';
    }
    note.textContent = hint + ' The Markdown download uses example addresses.';
  }

  for (const item of addresses) {
    const label = document.createElement('label');
    label.textContent = item.label;
    const input = document.createElement('input');
    input.type = 'email';
    input.autocomplete = 'off';
    input.spellcheck = false;
    input.maxLength = 254;
    input.pattern = '[A-Za-z0-9._+\\-]+@[A-Za-z0-9.\\-]+[.][A-Za-z]{2,}';
    input.placeholder = item.example;
    const requested = hash.get(item.key) || '';
    if (requested.length <= input.maxLength && !/\s/.test(requested)) {
      input.value = requested;
      if (!input.checkValidity()) input.value = '';
    }
    item.input = input;
    input.addEventListener('input', update);
    input.addEventListener('change', update);
    label.append(input);
    form.append(label);
  }
  note.after(form);
  if (hash.has('account') || hash.has('alias')) {
    history.replaceState(null, '', location.pathname + location.search);
  }
  window.addEventListener('pageshow', update);
  update();
})();
