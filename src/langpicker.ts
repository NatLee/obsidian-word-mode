// 程式碼區塊的語言選單：按區塊右上角的語言名稱打開，上面是搜尋框、下面是語言清單。
// 取代原生的 <select>：原生的下拉選單樣子跟著系統、不能搜尋，清單外的語言還要另外開一個對話框輸入。
// 這裡打字就篩選（也認得 js、py、sh 這類別名），清單裡沒有的語言直接按 Enter 用打的字。
// 手機（body 的 is-phone）跟功能區的面板一樣，改成從畫面下方滑上來的抽屜
import { t } from './i18n.js';
import { el, isRtl, keepFocus, keyboardHints, popupLeft, visibleBottom } from './dom.js';
import { hideHint } from './hints.js';
import { CODE_LANGUAGES, matchCodeLanguages } from './commands.js';
import type { CodeLanguage } from './commands.js';
import type { I18nKey } from './i18n.js';

export interface LangPickerOptions {
  // 區塊現在的語言（``` 後面寫的字，可能是清單外的語言）
  current: string;
  isMobile: boolean;
  icon(target: HTMLElement, name: string, fallback: string): void;
  // 選了語言（空字串＝純文字）
  pick(lang: string): void;
  // 沒選就關掉（Esc、點外面）；用來把焦點還給編輯區
  cancel?(): void;
}

// 語言在選單上的名稱：lang 是空字串時 label 是介面文字「純文字」，要翻譯；其他是語言本身的名稱，不翻譯
export function langLabel(l: CodeLanguage): string {
  return l[0] ? l[1] : t(l[1] as I18nKey);
}

// 同一時間只有一個選單
let box: HTMLDivElement | null = null;
let backdrop: HTMLDivElement | null = null;
let boxOwner: HTMLElement | null = null;
let unlisten: (() => void) | null = null;

export function closeLangPicker(owner?: HTMLElement): void {
  if (owner && owner !== boxOwner) return;
  if (unlisten) unlisten();
  unlisten = null;
  if (box) box.remove();
  if (backdrop) backdrop.remove();
  if (boxOwner) { boxOwner.classList.remove('is-open'); boxOwner.setAttribute('aria-expanded', 'false'); }
  box = null; backdrop = null; boxOwner = null;
}

export function langPickerOpen(): HTMLDivElement | null { return box; }

// 在 owner 旁邊打開；同一顆按鈕再按一次就關閉
export function openLangPicker(owner: HTMLElement, o: LangPickerOptions): HTMLDivElement | null {
  if (box && boxOwner === owner) { closeLangPicker(); return null; }
  closeLangPicker();
  hideHint();
  const doc = owner.ownerDocument;
  const p = el('div', 'wm-popup wm-langpick' + (o.isMobile ? ' is-mobile' : ''), doc.body);
  p.setAttribute('role', 'dialog');
  p.setAttribute('aria-label', t('程式語言'));
  if (o.isMobile) p.dataset.ignoreSwipe = 'true';
  box = p; boxOwner = owner;
  owner.classList.add('is-open');
  owner.setAttribute('aria-expanded', 'true');
  const phone = doc.body.classList.contains('is-phone');
  if (phone) el('div', 'wm-sheet-title', p, t('程式語言'));

  const input = el('input', 'wm-langpick-input', p);
  input.type = 'search';
  keyboardHints(input, { plain: true, enter: 'done' });
  input.placeholder = t('搜尋或輸入語言…');
  input.setAttribute('aria-label', t('搜尋或輸入語言…'));
  const list = el('div', 'wm-langpick-list', p);
  list.setAttribute('role', 'listbox');

  const cur = o.current.trim();
  // 筆記裡寫的語言不在清單裡：放在清單最後，選單打開時看得到現在是什麼
  const all = CODE_LANGUAGES.slice();
  if (cur && !all.some(([v]) => v === cur)) all.push([cur, cur]);

  // 目前畫出來的選項（value 是要存的語言）與反白的那一個
  let rows: { value: string; row: HTMLElement }[] = [];
  let active = 0;
  const setActive = (i: number, scroll: boolean) => {
    if (!rows.length) return;
    active = (i + rows.length) % rows.length;
    rows.forEach((r, j) => { r.row.classList.toggle('is-active', j === active); r.row.setAttribute('aria-selected', String(j === active)); });
    const row = rows[active].row;
    if (scroll && typeof row.scrollIntoView === 'function') row.scrollIntoView({ block: 'nearest' });
  };
  const choose = (value: string) => { closeLangPicker(); o.pick(value); };
  const addRow = (value: string, name: string, code: string, extra?: string) => {
    const row = el('div', 'wm-langpick-item' + (extra ? ' ' + extra : '') + (value === cur ? ' is-current' : ''), list);
    row.setAttribute('role', 'option');
    const check = el('span', 'wm-langpick-check', row);
    if (value === cur) o.icon(check, 'check', '✓');
    el('span', 'wm-langpick-name', row, name);
    if (code) el('span', 'wm-langpick-code', row, code);
    const i = rows.length;
    rows.push({ value, row });
    // 不搶走搜尋框的焦點（手機上鍵盤才不會收起來又彈出來）
    keepFocus(row);
    row.addEventListener('mousemove', () => { if (active !== i) setActive(i, false); });
    row.addEventListener('click', () => choose(value));
  };
  const render = () => {
    const q = input.value.trim();
    list.replaceChildren();
    rows = [];
    const found = matchCodeLanguages(q, all, langLabel);
    for (const l of found) addRow(l[0], langLabel(l), l[0]);
    // 打的字不是清單裡任何一個語言的寫法：最後多一項「使用 xxx」，清單外的語言也能直接用
    if (q && !all.some(([v]) => v.toLowerCase() === q.toLowerCase())) addRow(q, t('使用「{lang}」', { lang: q }), '', 'is-custom');
    // 沒打字時反白現在的語言；有打字時反白最符合的那一個
    const at = q ? 0 : Math.max(0, rows.findIndex(r => r.value === cur));
    setActive(at, true);
  };
  input.addEventListener('input', render);
  p.addEventListener('keydown', e => {
    if (e.isComposing) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setActive(active + (e.key === 'ArrowDown' ? 1 : -1), true); }
    else if (e.key === 'Enter') { e.preventDefault(); if (rows[active]) choose(rows[active].value); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeLangPicker(); if (o.cancel) o.cancel(); }
  });
  render();

  if (phone) {
    p.classList.add('is-sheet');
    backdrop = el('div', 'wm-sheet-backdrop');
    keepFocus(backdrop);
    p.before(backdrop);
  } else {
    // 按鈕在區塊的右上角：選單的右緣對齊按鈕的右緣、往左展開（由右到左的介面反過來）。下面放不下時放上面
    const r = owner.getBoundingClientRect();
    const win = doc.defaultView || window;
    const vw = win.innerWidth; const vh = visibleBottom(win);
    const w = p.offsetWidth || 240; const h = p.offsetHeight || 320;
    p.style.left = popupLeft(r, w, vw, !isRtl(owner)) + 'px';
    p.style.top = Math.max(4, r.bottom + 4 + h > vh && r.top - h - 4 > 0 ? r.top - h - 4 : r.bottom + 4) + 'px';
  }
  // 打開就能直接打字（手機不自動跳出鍵盤）
  if (!o.isMobile) window.setTimeout(() => { if (input.isConnected) input.focus(); }, 0);

  // 點選單以外的地方就關閉（點原本的按鈕交給按鈕自己處理：再按一次是關閉）
  const down = (e: Event) => {
    const n = e.target as Node | null;
    if (box && !box.contains(n) && !(boxOwner && boxOwner.contains(n))) { closeLangPicker(); if (o.cancel) o.cancel(); }
  };
  doc.addEventListener('pointerdown', down, true);
  unlisten = () => doc.removeEventListener('pointerdown', down, true);
  return p;
}
