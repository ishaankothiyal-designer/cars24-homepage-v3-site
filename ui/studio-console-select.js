const MENU_ID = 'console-select-menu';

export function mountConsoleSelects(root, useCustom, useV2Labels) {
 const doc = root.ownerDocument;
 const controls = new Map();
 const menu = doc.createElement('span');
 menu.id = MENU_ID;
 menu.className = 'console-select-menu';
 menu.setAttribute('role', 'listbox');
 menu.setAttribute('popover', 'manual');
 let open, active = -1, search = '', searchedAt = 0;

 function close() {
  if (!open) return;
  open.trigger.setAttribute('aria-expanded', 'false');
  open.trigger.removeAttribute('aria-controls');
  open.trigger.removeAttribute('aria-activedescendant');
  menu.hidePopover?.();
  menu.remove();
  open = undefined;
 }

 function position() {
  if (!open) return;
  const {trigger} = open;
  const rect = trigger.getBoundingClientRect();
  const drawer = trigger.closest('.console-drawer-scroll');
  const scroller = drawer || trigger.closest('.console-panel-scroll');
  const pane = scroller?.getBoundingClientRect();
  if (!rect.width || rect.bottom <= Math.max(0, pane?.top ?? 0) || rect.top >= Math.min(innerHeight, pane?.bottom ?? innerHeight)) {
   close();
   return;
  }
  const rem = parseFloat(getComputedStyle(doc.documentElement).fontSize);
  const gap = rem / 4;
  const viewport = window.visualViewport;
  const top = viewport?.offsetTop ?? 0;
  const bottom = top + (viewport?.height ?? innerHeight);
  const left = viewport?.offsetLeft ?? 0;
  const viewportWidth = viewport?.width ?? innerWidth;
  const width = drawer ? Math.min(viewportWidth - 2 * gap, Math.max(rect.width, 12.4375 * rem)) : rect.width;
  menu.style.width = `${width}px`;
  menu.style.left = `${Math.max(left + gap, rect.right - width)}px`;
  const below = bottom - rect.bottom - gap;
  const above = rect.top - top - gap;
  const fullHeight = menu.scrollHeight + menu.offsetHeight - menu.clientHeight;
  const flip = fullHeight > below && above > below;
  menu.style.maxHeight = `${Math.max(0, flip ? above : below)}px`;
  menu.style.top = `${flip ? rect.top - gap - menu.offsetHeight : rect.bottom + gap}px`;
 }

 function focusOption(index) {
  const row = menu.children[index];
  if (!row) return;
  menu.children[active]?.removeAttribute('data-active');
  active = index;
  row.setAttribute('data-active', '');
  open.trigger.setAttribute('aria-activedescendant', row.id);
  const start = row.offsetTop;
  const end = start + row.offsetHeight;
  if (start < menu.scrollTop) menu.scrollTop = start;
  else if (end > menu.scrollTop + menu.clientHeight) menu.scrollTop = end - menu.clientHeight;
 }

 function show(control) {
  close();
  const {select, trigger} = control;
  open = control;
  search = '';
  active = -1;
  menu.setAttribute('aria-label', trigger.getAttribute('aria-label'));
  menu.replaceChildren(...Array.from(select.options, (option, index) => {
   const row = doc.createElement('span');
   row.id = `${MENU_ID}-${index}`;
   row.className = 'console-select-option';
   row.setAttribute('role', 'option');
   row.setAttribute('aria-selected', String(option.selected));
   if (option.disabled) row.setAttribute('aria-disabled', 'true');
   row.textContent = (useV2Labels() && option.dataset.menuLabelV2) || option.text;
   return row;
  }));
  menu.style.maxHeight = '';
  trigger.after(menu);
  menu.showPopover?.();
  position();
  if (!open) return;
  trigger.setAttribute('aria-expanded', 'true');
  trigger.setAttribute('aria-controls', MENU_ID);
  focusOption(select.selectedIndex);
 }

 function choose(index) {
  const {select, trigger} = open;
  close();
  if (index >= 0 && !select.options[index].disabled && select.selectedIndex !== index) {
   select.selectedIndex = index;
   select.dispatchEvent(new Event('input', {bubbles: true}));
   select.dispatchEvent(new Event('change', {bubbles: true}));
  }
  trigger.focus({preventScroll: true});
 }

 function toggle(control) {
  control.trigger.focus({preventScroll: true});
  if (open === control) close();
  else show(control);
 }

 function onKey(event, control) {
  const {key} = event;
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  const arrow = key === 'ArrowDown' || key === 'ArrowUp';
  const edge = key === 'Home' || key === 'End';
  const accept = key === 'Enter' || key === ' ';
  const letter = !accept && key.length === 1;
  if (!arrow && !edge && !accept && !letter) return;
  event.preventDefault();
  const wasOpen = open === control;
  if (!wasOpen) show(control);
  if (!open) return;
  if (accept) {
   if (wasOpen) choose(active);
   return;
  }
  const enabled = Array.from(control.select.options, (option, index) => option.disabled ? -1 : index).filter(index => index >= 0);
  if (edge) focusOption(key === 'Home' ? enabled[0] : enabled.at(-1));
  else if (arrow && wasOpen) {
   const next = enabled.indexOf(active) + (key === 'ArrowDown' ? 1 : -1);
   focusOption(enabled[next] ?? active);
  } else if (letter) {
   const now = performance.now();
   const char = key.toLocaleLowerCase();
   if (now - searchedAt > 700) search = '';
   search = search !== char ? search + char : char;
   searchedAt = now;
   const start = search.length === 1 ? active + 1 : active;
   const ordered = [...enabled.filter(index => index >= start), ...enabled.filter(index => index < start)];
   const matches = prefix => ordered.find(index => menu.children[index].textContent.toLocaleLowerCase().startsWith(prefix));
   const match = matches(search);
   if (match !== undefined) focusOption(match);
  }
 }

 function refresh() {
  for (const select of root.querySelectorAll('#console-controls select')) {
   let control = controls.get(select);
   if (!control) {
    const trigger = doc.createElement('span');
    trigger.className = 'console-select-trigger';
    trigger.setAttribute('role', 'combobox');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.tabIndex = 0;
    const value = doc.createElement('span');
    trigger.append(value);
    control = {select, trigger, value};
    controls.set(select, control);
    trigger.addEventListener('click', event => { event.preventDefault(); toggle(control); });
    trigger.addEventListener('keydown', event => onKey(event, control));
    select.addEventListener('focus', () => {
     if (!trigger.hidden) trigger.focus({preventScroll: true});
    });
   }
   const {trigger, value} = control;
   const custom = useCustom();
   if (select.nextElementSibling !== trigger) select.after(trigger);
   trigger.hidden = !custom;
   select.classList.toggle('console-select-native', custom);
   if (custom) {
    select.tabIndex = -1;
    select.setAttribute('aria-hidden', 'true');
   } else {
    select.removeAttribute('tabindex');
    select.removeAttribute('aria-hidden');
   }
   trigger.setAttribute('aria-label', select.getAttribute('aria-label'));
   const description = select.getAttribute('aria-describedby');
   if (description) trigger.setAttribute('aria-describedby', description);
   value.textContent = select.selectedOptions[0]?.text ?? '';
  }
  position();
 }

 menu.addEventListener('pointerdown', event => {
  if (event.pointerType === 'mouse') event.preventDefault();
 });
 menu.addEventListener('click', event => {
  const row = event.target.closest('[role="option"]');
  if (!open || !row) return;
  event.preventDefault();
  if (row.getAttribute('aria-disabled') !== 'true') choose([...menu.children].indexOf(row));
 });
 root.addEventListener('click', event => {
  if (event.defaultPrevented) return;
  const control = controls.get(event.target.closest('label')?.control);
  if (!control || control.trigger.hidden) return;
  event.preventDefault();
  toggle(control);
 });
 root.addEventListener('change', event => {
  if (controls.has(event.target)) refresh();
 });
 doc.addEventListener('pointerdown', event => {
  if (open && !open.trigger.contains(event.target) && !menu.contains(event.target) &&
      ![...open.select.labels].some(label => label.contains(event.target))) close();
 }, true);
 doc.addEventListener('focusin', event => {
  if (open && event.target !== open.trigger && !menu.contains(event.target)) close();
 });
 doc.addEventListener('scroll', event => {
  if (event.target !== menu) position();
 }, {capture: true, passive: true});
 window.visualViewport?.addEventListener('scroll', position);

 return {
  close,
  refresh,
  handleKey(event) {
   if (!open) return false;
   if (event.key === 'Tab') choose(active);
   if (event.key !== 'Escape') return false;
   close();
   event.preventDefault();
   event.stopImmediatePropagation();
   return true;
  },
 };
}
