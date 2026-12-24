for (const [i, block] of [...document.querySelectorAll('pre')].entries()) {
  const code = block.querySelector('code');
  if (!code) continue;
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Copy';
  button.setAttribute('aria-label', 'Copy prompt ' + (i + 1));
  block.append(button);
  let reset;
  button.addEventListener('click', async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(code.textContent.trim());
      button.textContent = 'Copied';
      document.querySelector('#status').textContent = 'Prompt ' + (i + 1) + ' copied.';
    } catch {
      const selection = window.getSelection();
      selection.removeAllRanges();
      const range = document.createRange();
      range.selectNodeContents(code);
      selection.addRange(range);
      button.textContent = /Mac/.test(navigator.platform) ? '⌘C' : 'Ctrl+C';
      document.querySelector('#status').textContent = 'Prompt selected. Copy the selection.';
    }
    reset = setTimeout(() => {
      button.textContent = 'Copy';
      document.querySelector('#status').textContent = '';
    }, 2200);
  });
}
