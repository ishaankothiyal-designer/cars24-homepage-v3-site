const MENU_ID = 'console-select-menu';

export function createConsoleMenuMotion(menu) {
 const reducedMotion = menu.ownerDocument.defaultView.matchMedia('(prefers-reduced-motion: reduce)');
 let motion;

 function cancelMotion() {
  motion?.cancel();
  motion = undefined;
 }

 function frame() {
  const {opacity, transform} = getComputedStyle(menu);
  return {opacity, transform};
 }

 function animate(from, to, finish) {
  cancelMotion();
  const style = getComputedStyle(menu);
  const duration = parseFloat(style.getPropertyValue('--console-menu-duration'));
  if (!duration || reducedMotion.matches || !menu.animate) {
   finish?.();
   return;
  }
  const easing = style.getPropertyValue('--console-control-ease').trim();
  const animation = menu.animate([from, to], {duration, easing, fill: 'both'});
  motion = animation;
  animation.onfinish = () => {
   if (motion !== animation) return;
   cancelMotion();
   finish?.();
  };
 }
 return {cancelMotion, frame, animate, reducedMotion};
}

export function mountConsoleSelects(root, useCustom, useV2Labels) {
 const doc = root.ownerDocument;
 const controls = new Map();
 const menu = doc.createElement('span');
 menu.id = MENU_ID;
 menu.className = 'console-select-menu';
 menu.setAttribute('role', 'listbox');
 menu.setAttribute('popover', 'manual');
 const {cancelMotion, frame, animate, reducedMotion} = createConsoleMenuMotion(menu);
 let open, owner, opensAbove = false, active = -1, search = '', searchedAt = 0;

 function hideMenu() {
  cancelMotion();
  if (menu.isConnected) {
   menu.hidePopover?.();
   menu.remove();
  }
  owner = undefined;
 }

 function tuckedFrame() {
  return {opacity: 0, transform: `translateY(${opensAbove ? '' : '-'}0.25rem)`};
 }

 function close({immediate = false} = {}) {
  if (!open) {
   if (immediate) hideMenu();
   return;
  }
  open.trigger.setAttribute('aria-expanded', 'false');
  open.trigger.removeAttribute('aria-controls');
  open.trigger.removeAttribute('aria-activedescendant');
  open = undefined;
  if (immediate || reducedMotion.matches) {
   hideMenu();
   return;
  }
  menu.inert = true;
  menu.setAttribute('aria-hidden', 'true');
  animate(frame(), tuckedFrame(), hideMenu);
 }

 function position() {
  if (!open) return;
  const {trigger} = open;
  const rect = trigger.getBoundingClientRect();
  const drawer = trigger.closest('.console-drawer-scroll');
  const scroller = drawer || trigger.closest('.console-panel-scroll');
  const pane = scroller?.getBoundingClientRect();
  if (!rect.width || rect.bottom <= Math.max(0, pane?.top ?? 0) || rect.top >= Math.min(innerHeight, pane?.bottom ?? innerHeight)) {
   close({immediate: true});
   return;
  }
  const rem = parseFloat(getComputedStyle(doc.documentElement).fontSize);
  const gap = rem / 4;
  const viewport = window.visualViewport;
  const top = viewport?.offsetTop ?? 0;
  const bottom = top + (viewport?.height ?? innerHeight);
  const left = viewport?.offsetLeft ?? 0;
  const viewportWidth = viewport?.width ?? innerWidth;
  const width = drawer && !useV2Labels()
   ? Math.min(viewportWidth - 2 * gap, Math.max(rect.width, 12.4375 * rem))
   : rect.width;
  menu.style.width = `${width}px`;
  menu.style.left = `${Math.max(left + gap, rect.right - width)}px`;
  const below = bottom - rect.bottom - gap;
  const above = rect.top - top - gap;
  const fullHeight = menu.scrollHeight + menu.offsetHeight - menu.clientHeight;
  opensAbove = fullHeight > below && above > below;
  menu.style.maxHeight = `${Math.max(0, opensAbove ? above : below)}px`;
  menu.style.top = `${opensAbove ? rect.top - gap - menu.offsetHeight : rect.bottom + gap}px`;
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
  if (control.select.disabled) return;
  const reopening = owner === control && menu.isConnected;
  const from = reopening ? frame() : null;
  if (!reopening) close({immediate: true});
  const {select, trigger} = control;
  owner = open = control;
  menu.inert = false;
  menu.removeAttribute('aria-hidden');
  menu.dataset.consoleSelectDensity = select.name === 'console-device' ? 'device' : 'standard';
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
   if (option.hidden) row.style.display = 'none';
   row.textContent = (useV2Labels() && option.dataset.menuLabelV2) || option.text;
   return row;
  }));
  menu.style.maxHeight = '';
  if (!reopening) {
   trigger.after(menu);
   menu.showPopover?.();
  }
  position();
  if (!open) return;
  trigger.setAttribute('aria-expanded', 'true');
  trigger.setAttribute('aria-controls', MENU_ID);
  focusOption(select.selectedIndex);
  animate(from ?? tuckedFrame(), {opacity: 1, transform: 'translateY(0)'});
 }

 function choose(index) {
  const {select, trigger} = open;
  close();
  if (index >= 0 && !select.options[index].disabled && !select.options[index].hidden && select.selectedIndex !== index) {
   select.selectedIndex = index;
   select.dispatchEvent(new Event('input', {bubbles: true}));
   select.dispatchEvent(new Event('change', {bubbles: true}));
  }
  trigger.focus({preventScroll: true});
 }

 function toggle(control) {
  if (control.select.disabled) return;
  control.trigger.focus({preventScroll: true});
  if (open === control) close();
  else show(control);
 }

 function onKey(event, control) {
  const {key} = event;
  if (control.select.disabled || event.altKey || event.ctrlKey || event.metaKey) return;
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
  const enabled = Array.from(control.select.options, (option, index) => option.disabled || option.hidden ? -1 : index).filter(index => index >= 0);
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
   trigger.tabIndex = select.disabled ? -1 : 0;
   trigger.setAttribute('aria-disabled', String(select.disabled));
   if (select.disabled && open === control) close({immediate: true});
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
   const selected = select.selectedOptions[0];
   trigger.toggleAttribute('data-placeholder', !selected?.value);
   value.textContent = selected?.text ?? '';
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
 reducedMotion.addEventListener('change', () => {
  if (!reducedMotion.matches) return;
  if (open) cancelMotion();
  else hideMenu();
 });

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
