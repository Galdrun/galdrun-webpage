const sections = [...document.querySelectorAll('section[data-downloads]')];

const dialog = document.querySelector('dialog.info');
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });

function showInfo(name, img, info) {
  dialog.querySelector('h2').textContent = name;
  dialog.querySelector('img').src = img;
  dialog.querySelector('dl').replaceChildren(...Object.entries(info).flatMap(([label, value]) => {
    const dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = label;
    dd.textContent = value;
    return [dt, dd];
  }));
  dialog.showModal();
  dialog.scrollTop = 0;
}

fetch('downloads.json').then(r => r.json()).then(data => {
  sections.forEach(section => {
    const groups = data[section.dataset.downloads];
    // The server and the app have releases of their own (serverRelease, appRelease); the rest share one version.
    const { version, baseUrl } = data[section.dataset.downloads + 'Release'] ?? data;
    const url = file => baseUrl.replace('{version}', version).replace('{file}', file.replaceAll('{version}', version));
    const gridEl = section.querySelector('.grid');
    section.querySelector('.version').textContent = version;

    gridEl.replaceChildren(...groups.flatMap(g => g.items.map(i => {
      const a = document.createElement('a');
      a.className = 'card';
      a.href = url(i.file);
      a.classList.toggle('flat', !!i.flat);
      a.innerHTML = '<img alt=""><b></b><small></small><span class="file"></span>';
      a.querySelector('img').src = `img/${i.img || g.img}`;
      a.querySelector('b').textContent = i.name;
      a.querySelector('small').textContent = i.desc;
      a.querySelector('.file').textContent = '↓ ' + (i.file.match(/\.[a-z.]+$/)?.[0] ?? 'download');
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.dataset.group = g.title;
      cell.append(a);
      if (g.info || i.info) {
        const b = document.createElement('button');
        b.className = 'info-button';
        b.textContent = 'i';
        b.title = 'What it can do';
        b.setAttribute('aria-label', `${i.name}: what it can do`);
        b.onclick = () => showInfo(i.name, a.querySelector('img').src, { ...g.info, ...i.info });
        cell.append(b);
      }
      return cell;
    })));

    if (groups.length < 2) { section.querySelector('.filters').hidden = true; return; }
    const buttons = ['All', ...groups.map(g => g.title)].map(label => {
      const b = document.createElement('button');
      b.textContent = label;
      b.onclick = () => {
        buttons.forEach(x => x.setAttribute('aria-pressed', x === b));
        gridEl.querySelectorAll('.cell').forEach(c => c.hidden = label !== 'All' && c.dataset.group !== label);
      };
      return b;
    });
    section.querySelector('.filters').replaceChildren(...buttons);
    buttons[0].click();
  });
}).catch(() => sections.forEach(s => { s.querySelector('.grid').textContent = 'Downloads could not be loaded.'; }));
