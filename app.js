/* Core logic */
const input = document.getElementById('input');
const output = document.getElementById('output');
const btnPaste = document.getElementById('btnPaste');
const btnCopy = document.getElementById('btnCopy');
const btnClear = document.getElementById('btnClear');
const autoCopy = document.getElementById('autoCopy');
const toast = document.getElementById('toast');

const lenOriginal = document.getElementById('lenOriginal');
const lenRemoved = document.getElementById('lenRemoved');
const lenResult = document.getElementById('lenResult');

function stripWhitespace(text) {
  // Remove all Unicode whitespace plus common zero-width separators
  // \p{White_Space} requires the u flag and modern browsers
  // Also remove U+200B..U+200D and U+2060 explicitly
  return text.replace(/[\p{White_Space}\u200B-\u200D\u2060]+/gu, '');
}

function updateStats(original, result) {
  const removed = original.length - result.length;
  lenOriginal.textContent = `Original ${original.length}`;
  lenRemoved.textContent = `Removed ${removed}`;
  lenResult.textContent = `Result ${result.length}`;
}

async function copyToClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      // Fallback for non secure contexts
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    showToast('Copied');
  } catch (err) {
    console.error('Copy failed', err);
    showToast('Copy failed');
  }
}

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1400);
}

function processText(text, doCopy = false) {
  const result = stripWhitespace(text);
  output.value = result;
  updateStats(text, result);
  if (doCopy) copyToClipboard(result);
}

input.addEventListener('input', () => {
  processText(input.value, false);
});

input.addEventListener('paste', async (e) => {
  e.preventDefault();
  const text = e.clipboardData.getData('text/plain');
  input.value = text;
  processText(text, autoCopy.checked);
});

btnPaste.addEventListener('click', async () => {
  try {
    const text = await navigator.clipboard.readText();
    input.value = text;
    processText(text, autoCopy.checked);
  } catch (err) {
    console.error('Read clipboard failed', err);
    showToast('Clipboard read blocked');
  }
});

btnCopy.addEventListener('click', () => {
  copyToClipboard(output.value);
});

btnClear.addEventListener('click', () => {
  input.value = '';
  output.value = '';
  updateStats('', '');
});

// Initial stats
updateStats('', '');
