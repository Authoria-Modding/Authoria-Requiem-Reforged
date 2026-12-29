(() => {
  'use strict';
  const root = document.querySelector('.lo');
  if (!root) return;
  const status = root.querySelector('.lo-status');
  const search = root.querySelector('.lo-search');
  const showOff = root.querySelector('.lo-off');
  const tools = root.querySelector('.lo-tools');
  const panels = { mods: root.querySelector('#lo-mods'), plugins: root.querySelector('#lo-plugins') };
  const tabs = { mods: root.querySelector('#lo-tab-mods'), plugins: root.querySelector('#lo-tab-plugins') };
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = text => String(text).replace(/[&<>"']/g, character => entities[character]);
  const hex = (value, width) => value.toString(16).toUpperCase().padStart(width, '0');
  let view = location.hash === '#plugins' ? 'plugins' : 'mods';
  let mods = [];
  let categories = [];
  let plugins = [];
  let timer;

  function modRow(mod) {
    const name = mod.url ? `<a href="${esc(mod.url)}" target="_blank" rel="noopener">${esc(mod.name)}</a>` : esc(mod.name);
    const tag = mod.on ? '' : '<span class="lo-tag">Off by default</span>';
    return `<li${mod.on ? '' : ' class="is-off"'}><span class="lo-num">${mod.number}</span><span class="lo-name">${name}${tag}</span><span class="lo-meta">${esc(mod.version)}</span></li>`;
  }

  function pluginRow(plugin) {
    const owner = plugin.owner ? esc(plugin.owner.name) : 'Base game';
    return `<li><span class="lo-num">${plugin.index}</span><span class="lo-name">${esc(plugin.name)}</span><span class="lo-meta">${owner}</span></li>`;
  }

  function fill(category, rows) {
    category.list.innerHTML = rows.map(modRow).join('');
    category.count.textContent = rows.length;
    category.shown = rows;
  }

  function renderMods(term) {
    let total = 0;
    categories.forEach(category => {
      const rows = category.mods.filter(mod => (showOff.checked || mod.on) && (!term || mod.key.includes(term)));
      category.node.hidden = rows.length === 0;
      total += rows.length;
      if (term) { category.node.open = rows.length > 0; fill(category, rows); }
      else if (category.node.open) fill(category, rows);
      else { category.list.innerHTML = ''; category.count.textContent = rows.length; category.shown = null; category.pending = rows; }
    });
    panels.mods.querySelectorAll('.lo-section').forEach(section => {
      section.hidden = !section.querySelector('.lo-cat:not([hidden])');
    });
    return total;
  }

  function renderPlugins(term) {
    const rows = term ? plugins.filter(plugin => plugin.key.includes(term)) : plugins;
    panels.plugins.innerHTML = rows.length ? `<ol class="lo-list lo-plugin-list">${rows.map(pluginRow).join('')}</ol>` : '';
    return rows.length;
  }

  function render() {
    const term = search.value.trim().toLowerCase();
    const total = view === 'mods' ? renderMods(term) : renderPlugins(term);
    const noun = view === 'mods' ? 'mod' : 'plugin';
    status.textContent = total === 0 ? `No ${noun}s match “${search.value.trim()}”.`
      : term ? `${total.toLocaleString()} ${noun}${total === 1 ? '' : 's'} match.`
      : `${total.toLocaleString()} ${noun}s, in install order.`;
  }

  function select(next, focus) {
    view = next;
    Object.keys(tabs).forEach(key => {
      const active = key === view;
      tabs[key].setAttribute('aria-selected', String(active));
      tabs[key].tabIndex = active ? 0 : -1;
      panels[key].hidden = !active;
    });
    tools.hidden = view !== 'mods';
    if (focus) tabs[view].focus();
    history.replaceState(null, '', view === 'plugins' ? '#plugins' : location.pathname + location.search);
    render();
  }

  function build(data) {
    const stats = [
      ['Version', data.version || '—'],
      ['Updated', data.updated],
      ['Mods', data.counts.mods.toLocaleString()],
      ['Plugins', data.counts.plugins.toLocaleString()],
      ['Full plugins', `${data.counts.full} / 254`],
      ['Light plugins', data.counts.light.toLocaleString()]
    ];
    root.querySelector('.lo-stats').innerHTML = stats.map(([label, value]) => `<div><dt>${label}</dt><dd>${esc(value)}</dd></div>`).join('');
    let number = 0;
    data.sections.forEach(section => {
      const block = document.createElement('section');
      block.className = 'lo-section';
      if (section.n) block.innerHTML = `<h2>${esc(section.n)}</h2>`;
      section.c.forEach(entry => {
        const node = document.createElement('details');
        node.className = 'lo-cat';
        node.innerHTML = `<summary><span>${esc(entry.n || 'General')}</span><span class="lo-count"></span></summary><ol class="lo-list"></ol>`;
        const category = { node, list: node.querySelector('ol'), count: node.querySelector('.lo-count'), shown: null, pending: [] };
        category.mods = entry.m.map(([name, version, url, on]) => {
          const mod = { name, version, url, on, number: ++number, key: name.toLowerCase() };
          mods.push(mod);
          return mod;
        });
        node.addEventListener('toggle', () => { if (node.open && !category.shown) fill(category, category.pending); });
        categories.push(category);
        block.append(node);
      });
      panels.mods.append(block);
    });
    let full = 0;
    let light = 0;
    plugins = data.plugins.map(([name, kind, owner]) => {
      const index = kind === 'l' ? `FE:${hex(light++, 3)}` : hex(full++, 2);
      const mod = owner >= 0 ? mods[owner] : null;
      return { name, index, owner: mod, key: `${name} ${mod ? mod.name : 'base game'}`.toLowerCase() };
    });
    select(view);
  }

  Object.keys(tabs).forEach(key => {
    tabs[key].addEventListener('click', () => select(key));
    tabs[key].addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); select(key === 'mods' ? 'plugins' : 'mods', true); }
    });
  });
  search.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(render, 140); });
  showOff.addEventListener('change', render);
  root.querySelector('.lo-expand').addEventListener('click', () => categories.forEach(category => { if (!category.node.hidden) category.node.open = true; }));
  root.querySelector('.lo-collapse').addEventListener('click', () => categories.forEach(category => { category.node.open = false; }));

  fetch(root.dataset.source)
    .then(response => { if (!response.ok) throw new Error(response.status); return response.json(); })
    .then(build)
    .catch(() => { status.textContent = 'The load order could not be loaded. Refresh the page to try again.'; });
})();
