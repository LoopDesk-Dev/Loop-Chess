const POPUP_FALLBACK_DARK = 'data:image/png;base64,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';
const POPUP_FALLBACK_LIGHT = 'data:image/png;base64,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';

// Apply popup UI theme colors and transparent icon variant
function syncPopupTheme(theme) {
  const isLight = theme === 'light';
  document.body.classList.toggle('tc-light', isLight);
  const logo = document.getElementById('popup-logo');
  if (logo) {
    logo.dataset.fallbackApplied = '';
    logo.src = isLight ? 'icons/icon-light-48.png' : 'icons/icon-dark-48.png';
  }
  const dBtn = document.getElementById('theme-dark');
  const lBtn = document.getElementById('theme-light');
  if (dBtn) dBtn.className = 'theme-btn' + (!isLight ? ' active-dark' : '');
  if (lBtn) lBtn.className = 'theme-btn' + (isLight ? ' active-light' : '');
}

const popupLogoEl = document.getElementById('popup-logo');
if (popupLogoEl) {
  popupLogoEl.addEventListener('error', () => {
    if (popupLogoEl.dataset.fallbackApplied === '1') return;
    popupLogoEl.dataset.fallbackApplied = '1';
    popupLogoEl.src = document.body.classList.contains('tc-light') ? POPUP_FALLBACK_LIGHT : POPUP_FALLBACK_DARK;
  });
}

// Send message to active Chess.com tab, falling back to programmatic injection if needed
async function sendToActiveTab(payload) {
  try {
    const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
    const tab = tabs && tabs[0];
    if (!tab || !tab.id) return;
    try {
      await chrome.tabs.sendMessage(tab.id, payload);
    } catch (_err) {
      if (tab.url && tab.url.includes('chess.com') && chrome.scripting) {
        await chrome.scripting.insertCSS({ target: { tabId: tab.id }, files: ['content.css'] });
        await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['content.js'] });
        setTimeout(() => {
          chrome.tabs.sendMessage(tab.id, payload).catch(() => {});
        }, 120);
      }
    }
  } catch (_e) {}
}

// Restore stored theme and language preferences
if (chrome.storage && chrome.storage.local) {
  chrome.storage.local.get(['tc_theme', 'tc_lang'], (res) => {
    syncPopupTheme(res && res.tc_theme === 'light' ? 'light' : 'dark');
    const langSel = document.getElementById('popup-lang');
    if (langSel && res && res.tc_lang) langSel.value = res.tc_lang;
  });
}

async function setPopupTheme(theme) {
  syncPopupTheme(theme);
  if (chrome.storage && chrome.storage.local) {
    chrome.storage.local.set({ tc_theme: theme });
  }
  await sendToActiveTab({ type: 'SET_THEME', theme });
}

document.getElementById('theme-dark').addEventListener('click', () => setPopupTheme('dark'));
document.getElementById('theme-light').addEventListener('click', () => setPopupTheme('light'));

document.getElementById('popup-lang').addEventListener('change', async (e) => {
  const lang = e.target.value || 'en';
  if (chrome.storage && chrome.storage.local) {
    chrome.storage.local.set({ tc_lang: lang });
  }
  await sendToActiveTab({ type: 'SET_LANG', lang });
});

document.getElementById('toggle').addEventListener('click', async () => {
  await sendToActiveTab({ type: 'TOGGLE_PANEL' });
});