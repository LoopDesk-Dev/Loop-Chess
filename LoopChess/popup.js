// Apply popup UI theme colors and transparent icon variant
function syncPopupTheme(theme) {
  const isLight = theme === 'light';
  document.body.classList.toggle('tc-light', isLight);
  const logo = document.getElementById('popup-logo');
  if (logo) logo.src = isLight ? 'icons/icon-light-48.png' : 'icons/icon-dark-48.png';
  const dBtn = document.getElementById('theme-dark');
  const lBtn = document.getElementById('theme-light');
  if (dBtn) dBtn.className = 'theme-btn' + (!isLight ? ' active-dark' : '');
  if (lBtn) lBtn.className = 'theme-btn' + (isLight ? ' active-light' : '');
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