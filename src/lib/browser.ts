const prefix = 'unsubscribe-day:';

export function readLocal(key: string) {
  try { return localStorage.getItem(prefix + key) ?? ''; }
  catch { return ''; }
}

export function writeLocal(key: string, value: string) {
  try { localStorage.setItem(prefix + key, value); }
  catch { /* Session still works when browser storage is unavailable. */ }
}

export async function copyText(text: string, status: HTMLElement) {
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = 'Copied to clipboard.';
  } catch {
    status.textContent = 'Clipboard unavailable. Copy this text: ' + text;
  }
}

export async function shareText(text: string, status: HTMLElement) {
  const url = 'https://unsubscribeday.com/';
  if (navigator.share) {
    try { await navigator.share({ text, url }); return; }
    catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
    }
  }
  await copyText(text + ' ' + url, status);
}
