const sections = [...document.querySelectorAll('section[data-downloads]')];

fetch('downloads.json').then(r => r.json()).then(data => {
  const url = file => data.baseUrl.replace('{version}', data.version).replace('{file}', file.replaceAll('{version}', data.version));

  sections.forEach(section => {
    const groups = data[section.dataset.downloads];
    const gridEl = section.querySelector('.grid');
    section.querySelector('.version').textContent = data.version;

    gridEl.replaceChildren(...groups.flatMap(g => g.items.map(i => {
      const a = document.createElement('a');
      a.className = 'card';
      a.href = url(i.file);
      a.dataset.group = g.title;
      a.classList.toggle('flat', !!i.flat);
      a.innerHTML = '<img alt=""><b></b><small></small><span class="file"></span>';
      a.querySelector('img').src = `img/${i.img || g.img}`;
      a.querySelector('b').textContent = i.name;
      a.querySelector('small').textContent = i.desc;
      a.querySelector('.file').textContent = '↓ ' + (i.file.match(/\.[a-z.]+$/)?.[0] ?? 'download');
      return a;
    })));

    if (groups.length < 2) { section.querySelector('.filters').hidden = true; return; }
    const buttons = ['All', ...groups.map(g => g.title)].map(label => {
      const b = document.createElement('button');
      b.textContent = label;
      b.onclick = () => {
        buttons.forEach(x => x.setAttribute('aria-pressed', x === b));
        gridEl.querySelectorAll('.card').forEach(c => c.hidden = label !== 'All' && c.dataset.group !== label);
      };
      return b;
    });
    section.querySelector('.filters').replaceChildren(...buttons);
    buttons[0].click();
  });
}).catch(() => sections.forEach(s => { s.querySelector('.grid').textContent = 'Downloads could not be loaded.'; }));
