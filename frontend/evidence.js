// CyberShield – Evidence locker (stores data in this browser's localStorage)
const KEY = 'cybershield_evidence';
const $ = id => document.getElementById(id);

const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
const save = items => localStorage.setItem(KEY, JSON.stringify(items));

function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast.id);
  toast.id = setTimeout(() => t.classList.remove('show'), 2200);
}

// SHA-256 fingerprint
async function sha256(str) {
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  } catch { return 'unavailable (open the site via http://localhost for hashing)'; }
}

// shrink screenshot so localStorage does not fill up
function readImage(file) {
  return new Promise(resolve => {
    if (!file) return resolve('');
    const fr = new FileReader();
    fr.onload = () => {
      const img = new Image();
      img.onload = () => {
        const s = Math.min(1, 900 / img.width);
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * s);
        c.height = Math.round(img.height * s);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL('image/jpeg', 0.7));
      };
      img.onerror = () => resolve('');
      img.src = fr.result;
    };
    fr.onerror = () => resolve('');
    fr.readAsDataURL(file);
  });
}

function render() {
  const items = load();
  $('count').textContent = items.length;
  const list = $('list');
  list.innerHTML = '';

  if (!items.length) {
    list.innerHTML = '<div class="empty"><b>🗂</b>Nothing saved yet. Add your first item above.</div>';
    return;
  }

  items.slice().reverse().forEach(it => {
    const d = document.createElement('div');
    d.className = 'entry';

    const head = document.createElement('div');
    head.className = 'entry-head';
    const who = document.createElement('strong');
    who.textContent = it.platform + (it.sender ? ' · ' + it.sender : '');
    const when = document.createElement('span');
    when.textContent = new Date(it.time).toLocaleString();
    head.append(who, when);
    d.appendChild(head);

    if (it.text) {
      const p = document.createElement('pre');
      p.textContent = it.text;
      d.appendChild(p);
    }
    if (it.image) {
      const im = document.createElement('img');
      im.src = it.image;
      im.alt = 'Saved screenshot';
      d.appendChild(im);
    }
    if (it.note) {
      const n = document.createElement('div');
      n.className = 'note-line';
      n.textContent = 'Note: ' + it.note;
      d.appendChild(n);
    }

    const h = document.createElement('small');
    h.textContent = 'SHA-256: ' + it.hash;
    d.appendChild(h);

    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'danger no-print';
    del.textContent = 'Delete';
    del.onclick = () => {
      if (confirm('Delete this item?')) {
        save(load().filter(x => x.id !== it.id));
        render();
        toast('Item deleted');
      }
    };
    d.appendChild(del);

    list.appendChild(d);
  });
}

$('evForm').addEventListener('submit', async e => {
  e.preventDefault();
  const text = $('text').value.trim();
  const file = $('shot').files[0];
  if (!text && !file) { toast('Add the message text or a screenshot'); $('text').focus(); return; }

  const image = await readImage(file);
  const time = new Date().toISOString();
  const item = {
    id: Date.now(),
    time,
    platform: $('platform').value,
    sender: $('sender').value.trim(),
    text,
    note: $('note').value.trim(),
    image,
    hash: await sha256(time + '|' + text + '|' + image)
  };

  try { save([...load(), item]); }
  catch { toast('Storage full. Download a backup and delete old items.'); return; }

  e.target.reset();
  render();
  toast('Saved to locker ✔');
});

$('exportBtn').addEventListener('click', () => {
  const items = load();
  if (!items.length) { toast('Nothing to download yet'); return; }
  const blob = new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'cybershield-evidence-' + new Date().toISOString().slice(0, 10) + '.json';
  a.click();
  URL.revokeObjectURL(a.href);
  toast('Backup downloaded');
});

$('printBtn').addEventListener('click', () => window.print());

$('wipeBtn').addEventListener('click', () => {
  if (!load().length) return;
  if (confirm('Delete ALL saved evidence? This cannot be undone.')) {
    localStorage.removeItem(KEY);
    render();
    toast('All evidence deleted');
  }
});

// message sent from the home page checker ("Save as evidence" button)
try {
  const p = JSON.parse(sessionStorage.getItem('cs_prefill') || 'null');
  if (p) {
    $('text').value = p.text || '';
    $('note').value = p.note || '';
    sessionStorage.removeItem('cs_prefill');
  }
} catch {}

render();