// Populate only the visible prompts. The downloadable Markdown keeps example addresses.
(() => {
  const note = document.querySelector('#address-note');
  const hash = new URLSearchParams(location.hash.slice(1));
  const addresses = [
    { key: 'account', label: 'Google account', example: 'owner@example.com' },
    { key: 'alias', label: 'Sales alias', example: 'sales@example.com' },
  ];
  const prompts = Array.from(document.querySelectorAll('pre code'), code => [code, code.textContent]);
  const form = document.createElement('div');
  form.className = 'mail-settings';

  function update() {
    const complete = addresses.every(({ input }) => input.value && input.checkValidity());
    for (const [code, original] of prompts) {
      let text = original;
      if (complete) {
        for (const { example, input } of addresses) {
          text = text.replaceAll(example, () => input.value);
        }
      }
      code.textContent = text;
    }
    note.textContent = complete
      ? 'Check both addresses before copying the prompts. The Markdown download uses example addresses.'
      : 'Enter both email addresses to personalise the prompts on this page. The Markdown download uses example addresses.';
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
    label.append(input);
    form.append(label);
  }
  note.after(form);
  if (hash.has('account') || hash.has('alias')) {
    history.replaceState(null, '', location.pathname + location.search);
  }
  update();
})();
