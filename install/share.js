const canonical = 'https://phuketmultimedia-hub.github.io/100-tower-mobile/install/';
const labels = [...document.querySelectorAll('[data-en]')];
const messages = {
  th: 'มาลองเล่น 100 Tower: Lantern Crypt กัน ⚔️\nขึ้นหอคอย 100 ชั้นด้วยการต่อสู้แบบผลัดเทิร์น เล่นได้ทั้งภาษาไทยและอังกฤษ\nดาวน์โหลดบน Android หรือติดตั้งบน iPhone ได้ที่ลิงก์เดียว\n' + canonical,
  en: 'Join me in 100 Tower: Lantern Crypt!\nClimb 100 floors in a turn-based adventure in English or Thai.\nDownload for Android or install on iPhone here:\n' + canonical
};
const languageButton = document.getElementById('language');
const copyButton = document.getElementById('copy');
const manual = document.getElementById('manual');
const status = document.getElementById('status');

for (const label of labels) label.dataset.th = label.textContent;
function setLanguage(language) {
  document.documentElement.lang = language;
  document.title = language === 'th' ? '100 Tower — ดาวน์โหลดและติดตั้ง' : '100 Tower — Download and install';
  for (const label of labels) label.textContent = label.dataset[language];
  languageButton.textContent = language === 'th' ? 'English' : 'ไทย';
  manual.hidden = true;
  status.textContent = '';
}

languageButton.hidden = false;
copyButton.hidden = false;
const requestedLanguage = new URLSearchParams(location.search).get('lang');
const deviceLanguage = navigator.language.toLowerCase().startsWith('th') ? 'th' : 'en';
setLanguage(['th', 'en'].includes(requestedLanguage) ? requestedLanguage : deviceLanguage);
languageButton.addEventListener('click', () => setLanguage(document.documentElement.lang === 'th' ? 'en' : 'th'));
copyButton.addEventListener('click', async () => {
  const lang = document.documentElement.lang;
  try {
    await navigator.clipboard.writeText(messages[lang]);
    manual.hidden = true;
    status.textContent = lang === 'th' ? 'คัดลอกแล้ว วางในแชตได้เลย' : 'Copied. Paste the invitation into a chat.';
  } catch {
    manual.value = messages[lang];
    manual.hidden = false;
    manual.focus();
    manual.select();
    status.textContent = lang === 'th' ? 'เลือกข้อความไว้แล้ว แตะคัดลอก' : 'The invitation is selected. Choose Copy.';
  }
});
