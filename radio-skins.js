(function () {
  'use strict';
  const stylesheetURL = new URL('radio-skins.css?v=20261215-boombox', document.currentScript.src).href;
  const definitionsURL = new URL('radio-skin-definitions.js?v=20261215-boombox', document.currentScript.src).href;
  let definitionsLoad;
  function loadDefinitions() {
    if (window.coltRadioSkinDefinitions) return Promise.resolve();
    if (!definitionsLoad) definitionsLoad = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = definitionsURL;
      script.onload = resolve;
      script.onerror = () => { script.remove(); definitionsLoad = null; reject(new Error('Radio skin definitions unavailable')); };
      document.head.append(script);
    });
    return definitionsLoad;
  }
  window.initializeColtRadioSkins = async function (panel) {
    if (panel.dataset.radioSkins) return;
    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = stylesheetURL;
    await Promise.all([loadDefinitions(), new Promise((resolve, reject) => {
      stylesheet.onload = resolve;
      stylesheet.onerror = () => { stylesheet.remove(); reject(new Error('Radio skin styles unavailable')); };
      document.head.append(stylesheet);
    })]);
    panel.dataset.radioSkins = 'true';
    const skins = window.coltRadioSkinDefinitions;
    const key = 'coltRadioIllustratedSkin';
    const backdrop = document.createElement('div');
    backdrop.className = 'colt-radio-skin-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 10; i++) backdrop.append(document.createElement('span'));
    const gear = document.createElement('button');
    gear.type = 'button';
    gear.className = 'colt-radio-skin-gear';
    gear.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><defs><linearGradient id="radio-gear-metal" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".45" stop-color="#c8d3e1"/><stop offset="1" stop-color="#64748b"/></linearGradient></defs><path fill="url(#radio-gear-metal)" stroke="#ecf5ff" stroke-width=".65" stroke-linejoin="round" fill-rule="evenodd" d="M9.5 2h5l.65 3.05 1.5.87 2.97-.96 2.5 4.33-2.32 2.1v1.72l2.32 2.1-2.5 4.33-2.97-.96-1.5.87L14.5 22h-5l-.65-3.05-1.5-.87-2.97.96-2.5-4.33 2.32-2.1v-1.72l-2.32-2.1 2.5-4.33 2.97.96 1.5-.87L9.5 2ZM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/><circle cx="12" cy="12" r="2.5" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>';
    gear.setAttribute('aria-label', 'Change Colt Radio skin');
    gear.setAttribute('aria-haspopup', 'dialog');
    gear.setAttribute('aria-expanded', 'false');
    const menu = document.createElement('div');
    menu.id = 'colt-radio-skin-menu';
    menu.className = 'colt-radio-skin-menu radio-gallery';
    menu.setAttribute('popover', 'auto');
    menu.setAttribute('role', 'dialog');
    menu.setAttribute('aria-label', 'Choose a radio skin');
    menu.innerHTML = '<div class="radio-gallery-head"><div><h2>Choose a skin</h2><p>A new look for your radio.</p></div><button type="button" class="radio-gallery-close" aria-label="Close skin selector">×</button></div><div class="radio-gallery-categories" aria-label="Skin categories"></div><div class="radio-gallery-search"><input type="search" class="radio-gallery-search-input" aria-label="Search radio skins" placeholder="Search skins..." autocomplete="off" spellcheck="false"></div><div class="radio-gallery-grid" role="radiogroup" aria-label="Radio skins"></div><p class="radio-gallery-empty" role="status" hidden>No skins match. Try another name or category.</p><div class="radio-gallery-footer"><span>Current: <strong></strong></span><button type="button" class="radio-gallery-reset">Original</button></div>';
    const grid = menu.querySelector('.radio-gallery-grid');
    const search = menu.querySelector('.radio-gallery-search-input');
    const empty = menu.querySelector('.radio-gallery-empty');
    grid.id = menu.id + '-choices';
    search.setAttribute('aria-controls', grid.id);
    const searchText = value => value.toLocaleLowerCase('en').replace(/[-–—]/g, ' ').replace(/\s+/g, ' ').trim();
    const fantasyIds = new Set(['inferno', 'frostfang', 'temple', 'nebula', 'cyberpunk', 'cybersamurai', 'jade-serpent', 'phoenix-rebirth', 'anubis-tomb']);
    let category = 'all';
    function categoryFor(skin) {
      if (['sleigh-bell-social','harvest-supper','bethlehem-starlight'].includes(skin.id)) return 'holidays';
      if (skin.id === 'midnight-hifi' || skin.id.startsWith('stereo-')) return 'neutral';
      if (fantasyIds.has(skin.id)) return 'fantasy';
      return skin.id === 'original' ? 'classic' : 'music';
    }
    for (const [id, label] of [['all', 'All'], ['music', 'Music'], ['fantasy', 'Fantasy'], ['holidays', 'Holidays'], ['neutral', 'Neutral']]) {
      const tab = document.createElement('button');
      tab.type = 'button'; tab.dataset.skinCategory = id;
      tab.setAttribute('aria-pressed', String(id === 'all'));
      tab.textContent = label + ' ' + skins.filter(skin => id === 'all' || categoryFor(skin) === id).length;
      menu.querySelector('.radio-gallery-categories').append(tab);
    }
    gear.setAttribute('popovertarget', menu.id);
    gear.setAttribute('aria-controls', menu.id);
    const choices = skins.map(({ id: value, label, swatch }) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.radioSkinChoice = value;
      button.setAttribute('role', 'radio');
      button.className = 'radio-gallery-choice';
      button.innerHTML = '<span class="radio-gallery-thumbnail" aria-hidden="true"><span class="radio-gallery-colt"></span></span><span class="radio-gallery-label"></span><span class="radio-skin-check" aria-hidden="true">✓</span>';
      if (value === 'original') button.children[0].style.background = swatch;
      button.children[1].textContent = label;
      grid.append(button);
      return button;
    });
    // Sort the visible cards without changing registry indexes used for images and filters.
    [...choices].sort((a, b) => {
      const originalFirst = Number(b.dataset.radioSkinChoice === 'original') - Number(a.dataset.radioSkinChoice === 'original');
      return originalFirst || a.querySelector('.radio-gallery-label').textContent.localeCompare(
        b.querySelector('.radio-gallery-label').textContent, 'en', { sensitivity: 'base' }
      );
    }).forEach(button => grid.append(button));
    panel.prepend(backdrop);
    panel.querySelector('.colt-radio-filters').append(gear);
    panel.append(menu);
    const header = panel.querySelector('.colt-radio-header');
    const fitBackdrop = () => panel.style.setProperty('--radio-skin-header-height', header.getBoundingClientRect().height + 'px');
    new ResizeObserver(fitBackdrop).observe(header);
    const kicker = panel.querySelector('.colt-radio-heading .feature-kicker');
    const defaultKicker = kicker?.textContent || 'Classroom Music';
    const title = panel.querySelector('.colt-radio-heading h2');
    const titleText = title.textContent;
    function styleTitle(skin) {
      title.textContent = titleText;
      title.removeAttribute('aria-label');
      if (skin.title === 'plain') return;
      title.setAttribute('aria-label', titleText);
      title.replaceChildren();
      titleText.split(' ').forEach((word, index) => {
        if (index) title.append(title.ownerDocument.createTextNode(' '));
        const part = title.ownerDocument.createElement('span');
        part.className = 'colt-radio-title-word';
        if (skin.title === 'letters') {
          for (const letter of word) {
            const cutout = title.ownerDocument.createElement('span');
            cutout.className = 'colt-radio-title-letter';
            cutout.textContent = letter;
            part.append(cutout);
          }
        } else part.textContent = word;
        title.append(part);
      });
    }
    let appliedVariables = {};
    function applySkin(skin) {
      const definition = skins.find(({ id }) => id === skin) || skins[0];
      skin = definition.id;
      panel.dataset.radioLayout = definition.layout;
      for (const name of Object.keys(appliedVariables)) {
        if (!(name in definition.variables)) panel.style.removeProperty(name);
      }
      appliedVariables = definition.variables;
      Object.entries(definition.variables).forEach(([name, value]) => panel.style.setProperty(name, value));
      if (skin === 'original') delete panel.dataset.radioSkin;
      else panel.dataset.radioSkin = skin;
      styleTitle(definition);
      if (kicker) kicker.textContent = definition.kicker || defaultKicker;
      fitBackdrop();
      choices.forEach(button => {
        const selected = button.dataset.radioSkinChoice === skin;
        button.setAttribute('aria-checked', String(selected));
        button.tabIndex = selected ? 0 : -1;
        button.autofocus = selected;
      });
      gear.title = 'Radio skin: ' + definition.label;
      menu.querySelector('.radio-gallery-footer strong').textContent = definition.label;
      try { localStorage.setItem(key, skin); } catch {}
    }
    let saved = 'original';
    try { saved = localStorage.getItem(key) || saved; } catch {}
    applySkin(saved);
    function closeMenu(focus = false) {
      menu.hidePopover();
      if (focus) gear.focus();
    }
    function positionMenu() {
      if (!menu.matches(':popover-open')) return;
      const view = menu.ownerDocument.defaultView;
      const viewport = view.visualViewport;
      const left = viewport?.offsetLeft || 0, top = viewport?.offsetTop || 0;
      const width = viewport?.width || view.innerWidth, height = viewport?.height || view.innerHeight;
      const anchor = gear.getBoundingClientRect();
      const above = Math.max(0, anchor.top - top - 14);
      const below = Math.max(0, top + height - anchor.bottom - 14);
      const placeAbove = above >= below;
      // Keep the gear exposed even when a longer skin list needs to scroll.
      menu.style.maxHeight = Math.max(0, placeAbove ? above : below) + 'px';
      menu.style.maxWidth = Math.max(0, width - 16) + 'px';
      const bounds = menu.getBoundingClientRect();
      menu.style.left = Math.max(left + 8, Math.min(anchor.right - bounds.width, left + width - bounds.width - 8)) + 'px';
      menu.style.top = (placeAbove ? anchor.top - bounds.height - 6 : anchor.bottom + 6) + 'px';
      menu.style.opacity = '1';
    }
    function loadThumbnail(button) {
      const thumbnail = button.querySelector('.radio-gallery-thumbnail');
      if (thumbnail.querySelector('img')) return;
      const prefix = 'assets/radio-gallery-thumbnails/' + button.dataset.radioSkinChoice;
      const image = suffix => {
        const img = document.createElement('img');
        img.alt = '';
        img.decoding = 'async';
        img.loading = 'lazy';
        img.src = prefix + suffix + '.webp';
        return img;
      };
      const scene = image('-scene');
      scene.className = 'radio-gallery-scene';
      thumbnail.prepend(scene);
      thumbnail.querySelector('.radio-gallery-colt').append(image('-colt'));
      thumbnail.style.removeProperty('background');
    }
    const observer = window.IntersectionObserver && new IntersectionObserver(entries => {
      if (!menu.matches(':popover-open')) return;
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.target.hidden) continue;
        loadThumbnail(entry.target);
        observer.unobserve(entry.target);
      }
    }, { root: grid, rootMargin: '90px 0px' });
    let unwatch = () => {};
    menu.addEventListener('beforetoggle', event => {
      gear.setAttribute('aria-expanded', String(event.newState === 'open'));
      if (event.newState === 'open') {
        menu.style.opacity = '0';
        search.value = '';
        filterChoices();
        grid.scrollTop = 0;

      }
    });
    menu.addEventListener('toggle', () => {
      unwatch();
      const open = menu.matches(':popover-open');
      gear.setAttribute('aria-expanded', String(open));
      observer?.disconnect();
      if (!open) return;
      positionMenu();
      for (const button of choices) {
        if (button.querySelector("img")) continue;
        if (observer) observer.observe(button);
        else if (!button.hidden) loadThumbnail(button);
      }
      const doc = menu.ownerDocument, view = doc.defaultView;
      view.addEventListener('resize', positionMenu);
      doc.addEventListener('scroll', positionMenu, true);
      view.visualViewport?.addEventListener('resize', positionMenu);
      unwatch = () => {
        view.removeEventListener('resize', positionMenu);
        doc.removeEventListener('scroll', positionMenu, true);
        view.visualViewport?.removeEventListener('resize', positionMenu);
      };
    });
    choices.forEach(button => button.addEventListener('click', () => {
      applySkin(button.dataset.radioSkinChoice);
      closeMenu(true);
    }));
    function visibleChoices() { return [...grid.querySelectorAll('[data-radio-skin-choice]')].filter(button => !button.hidden); }
    function filterChoices() {
      const query = searchText(search.value);
      choices.forEach((button, index) => {
        const skin = skins[index];
        button.hidden = (category !== 'all' && categoryFor(skin) !== category) || !searchText(skin.label).includes(query);
      });
      const visible = visibleChoices();
      if (!observer && menu.matches(':popover-open')) visible.forEach(loadThumbnail);
      grid.hidden = visible.length === 0;
      empty.hidden = visible.length > 0;
      const current = visible.find(button => button.getAttribute('aria-checked') === 'true') || visible[0];
      choices.forEach(button => { button.tabIndex = button === current ? 0 : -1; });
      positionMenu();
    }
    search.addEventListener('input', () => { filterChoices(); grid.scrollTop = 0; });
    search.addEventListener('keydown', event => {
      const visible = visibleChoices();
      if (event.key === 'ArrowDown' && visible.length) { event.preventDefault(); visible[0].focus(); }
      if (event.key === 'Enter' && visible.length === 1) { event.preventDefault(); visible[0].click(); }
    });
    menu.querySelectorAll('[data-skin-category]').forEach(tab => tab.addEventListener('click', () => {
      category = tab.dataset.skinCategory;
      menu.querySelectorAll('[data-skin-category]').forEach(other => other.setAttribute('aria-pressed', String(other === tab)));
      filterChoices(); grid.scrollTop = 0;
    }));
    menu.querySelector('.radio-gallery-close').addEventListener('click', () => closeMenu(true));
    menu.querySelector('.radio-gallery-reset').addEventListener('click', () => { applySkin('original'); filterChoices(); closeMenu(true); });
    menu.addEventListener('keydown', event => {
      if (!event.target.matches('[data-radio-skin-choice]')) return;
      const visible = visibleChoices();
      const current = visible.indexOf(menu.ownerDocument.activeElement);
      let next;
      if (event.key === 'ArrowRight') next = (current + 1) % visible.length;
      if (event.key === 'ArrowLeft') next = (current + visible.length - 1) % visible.length;
      if (event.key === 'ArrowDown') next = (current + 2) % visible.length;
      if (event.key === 'ArrowUp') next = (current + visible.length - 2) % visible.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = visible.length - 1;
      if (next !== undefined) { event.preventDefault(); visible[next].focus(); }
    });
    menu.addEventListener('focusout', () => {
      setTimeout(() => {
        const active = menu.ownerDocument.activeElement;
        if (menu.matches(':popover-open') && active !== gear && !menu.contains(active)) closeMenu();
      }, 0);
    });
    panel.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.matches(':popover-open')) {
        event.preventDefault();
        event.stopImmediatePropagation();
        closeMenu(true);
      }
    }, true);
  };
})();
