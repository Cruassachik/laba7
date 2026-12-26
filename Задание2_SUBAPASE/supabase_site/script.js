const toastEl = document.getElementById('toast');
let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove('is-visible'), 1900);
}

// Generic toast triggers (Coming soon badges, etc.)
document.querySelectorAll('[data-toast]').forEach(el => {
  el.addEventListener('click', () => showToast(el.dataset.toast));
});

// Dropdown menus
const dropdownButtons = document.querySelectorAll('[data-dropdown]');
function closeDropdowns() {
  document.querySelectorAll('.dropdown.is-open').forEach(d => d.classList.remove('is-open'));
  dropdownButtons.forEach(b => b.setAttribute('aria-expanded', 'false'));
}
dropdownButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const target = document.getElementById(btn.dataset.dropdown);
    const willOpen = !target.classList.contains('is-open');
    closeDropdowns();
    if (willOpen) {
      target.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});
document.addEventListener('click', closeDropdowns);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDropdowns(); });

// Dashboard tabs
const dashData = [
  { title: 'File previews', desc: 'Preview any media type, including video and audio.' },
  { title: 'Column view', desc: 'Navigate deep folder hierarchies cleanly side by side, just like macOS Finder.' },
  { title: 'List view', desc: 'Scan file sizes, MIME types, and timestamps quickly in a compact table.' },
  { title: 'Multi select actions', desc: 'Select multiple files at once to move, download, or delete in bulk.' },
  { title: 'Path navigator', desc: 'Jump straight to any nested bucket path using interactive breadcrumbs.' }
];
const dashOverlay = document.getElementById('dash-overlay');
const dashTitle = document.getElementById('dash-title');
const dashDesc = document.getElementById('dash-desc');
document.querySelectorAll('[data-dash]').forEach(btn => {
  btn.addEventListener('click', () => {
    const idx = Number(btn.dataset.dash);
    document.querySelectorAll('[data-dash]').forEach(b => b.classList.toggle('is-active', b === btn));
    if (idx === 0) {
      dashOverlay.classList.remove('is-open');
    } else {
      dashTitle.textContent = dashData[idx].title;
      dashDesc.textContent = dashData[idx].desc;
      dashOverlay.classList.add('is-open');
    }
  });
});

// API tabs & code snippets
const apiSnippets = [
  {
    plain: `// Upload an image to the "avatars" bucket\nconst spaceCat = event.target.files[0]\nconst { data, error } = await supabase\n  .storage\n  .from('avatars')\n  .upload('space-cat.png', spaceCat)`,
    html: ''
  },
  {
    plain: `// Download an image from the "avatars" bucket\nconst { data, error } = await supabase\n  .storage\n  .from('avatars')\n  .download('space-cat.png')`,
    html: `<span class="tk-cm">// Download an image from the "avatars" bucket</span>\n<span class="tk-kw">const</span> { data, error } = <span class="tk-kw">await</span> supabase\n  .storage\n  .from(<span class="tk-str">'avatars'</span>)\n  .download(<span class="tk-str">'space-cat.png'</span>)`
  },
  {
    plain: `// List all files inside the "avatars" bucket\nconst { data, error } = await supabase\n  .storage\n  .from('avatars')\n  .list('folder', {\n    limit: 100,\n    offset: 0,\n    sortBy: { column: 'name', order: 'asc' }\n  })`,
    html: `<span class="tk-cm">// List all files inside the "avatars" bucket</span>\n<span class="tk-kw">const</span> { data, error } = <span class="tk-kw">await</span> supabase\n  .storage\n  .from(<span class="tk-str">'avatars'</span>)\n  .list(<span class="tk-str">'folder'</span>, {\n    limit: 100,\n    offset: 0,\n    sortBy: { column: <span class="tk-str">'name'</span>, order: <span class="tk-str">'asc'</span> }\n  })`
  },
  {
    plain: `// Move and rename an existing file\nconst { data, error } = await supabase\n  .storage\n  .from('avatars')\n  .move('public/avatar1.png', 'private/avatar2.png')`,
    html: `<span class="tk-cm">// Move and rename an existing file</span>\n<span class="tk-kw">const</span> { data, error } = <span class="tk-kw">await</span> supabase\n  .storage\n  .from(<span class="tk-str">'avatars'</span>)\n  .move(<span class="tk-str">'public/avatar1.png'</span>, <span class="tk-str">'private/avatar2.png'</span>)`
  },
  {
    plain: `// Delete files from the "avatars" bucket\nconst { data, error } = await supabase\n  .storage\n  .from('avatars')\n  .remove(['avatar1.png', 'space-cat.png'])`,
    html: `<span class="tk-cm">// Delete files from the "avatars" bucket</span>\n<span class="tk-kw">const</span> { data, error } = <span class="tk-kw">await</span> supabase\n  .storage\n  .from(<span class="tk-str">'avatars'</span>)\n  .remove([<span class="tk-str">'avatar1.png'</span>, <span class="tk-str">'space-cat.png'</span>])`
  }
];
let activeApiIdx = 0;
const apiOverlay = document.getElementById('api-overlay');
const apiCodeDisplay = document.getElementById('api-code-display');
document.querySelectorAll('[data-api]').forEach(btn => {
  btn.addEventListener('click', () => {
    activeApiIdx = Number(btn.dataset.api);
    document.querySelectorAll('[data-api]').forEach(b => b.classList.toggle('is-active', b === btn));
    if (activeApiIdx === 0) {
      apiOverlay.classList.remove('is-open');
    } else {
      apiCodeDisplay.innerHTML = apiSnippets[activeApiIdx].html;
      apiOverlay.classList.add('is-open');
    }
  });
});

// Policy tabs & SQL snippets
const policySnippets = [
  {
    plain: `create policy "Public Access"\non storage.objects for all\nusing ( bucket_id = 'avatars' );`,
    html: '',
    title: 'Allow public CRUD access to a bucket',
    desc: `This will allow any user access to the bucket named 'avatars'`
  },
  {
    plain: `create policy "Public folder access"\non storage.objects for select\nusing (\n  bucket_id = 'avatars'\n  and (storage.foldername(name))[1] = 'public'\n);`,
    html: `<span class="tk-kw">create policy</span> <span class="tk-str">"Public folder access"</span>\n<span class="tk-kw">on</span> storage.objects <span class="tk-kw">for select</span>\n<span class="tk-kw">using</span> (\n  bucket_id = <span class="tk-str">'avatars'</span>\n  <span class="tk-kw">and</span> (storage.foldername(name))[1] = <span class="tk-str">'public'</span>\n);`,
    title: 'Allow public access to a folder',
    desc: `Only objects inside the 'public' folder of the 'avatars' bucket are readable.`
  },
  {
    plain: `create policy "Authenticated access"\non storage.objects for insert\nto authenticated\nwith check ( bucket_id = 'avatars' );`,
    html: `<span class="tk-kw">create policy</span> <span class="tk-str">"Authenticated access"</span>\n<span class="tk-kw">on</span> storage.objects <span class="tk-kw">for insert</span>\n<span class="tk-kw">to</span> authenticated\n<span class="tk-kw">with check</span> ( bucket_id = <span class="tk-str">'avatars'</span> );`,
    title: 'Allow authenticated access to a bucket',
    desc: `Only signed-in users can upload files to the 'avatars' bucket.`
  }
];
let activePolIdx = 0;
const polOverlay = document.getElementById('policy-overlay');
const polCodeDisplay = document.getElementById('policy-code-display');
const polTitle = document.getElementById('policy-title');
const polDesc = document.getElementById('policy-desc-text');
document.querySelectorAll('[data-pol]').forEach(btn => {
  btn.addEventListener('click', () => {
    activePolIdx = Number(btn.dataset.pol);
    document.querySelectorAll('[data-pol]').forEach(b => b.classList.toggle('is-active', b === btn));
    if (activePolIdx === 0) {
      polOverlay.classList.remove('is-open');
    } else {
      polCodeDisplay.innerHTML = policySnippets[activePolIdx].html;
      polTitle.textContent = policySnippets[activePolIdx].title;
      polDesc.textContent = policySnippets[activePolIdx].desc;
      polOverlay.classList.add('is-open');
    }
  });
});

// Clipboard helper with file:// fallback
async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {}
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.left = '-9999px';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch { ok = false; }
  document.body.removeChild(ta);
  return ok;
}
document.querySelectorAll('[data-copy]').forEach(btn => {
  btn.addEventListener('click', async () => {
    const kind = btn.dataset.copy;
    const text = kind === 'api' ? apiSnippets[activeApiIdx].plain : policySnippets[activePolIdx].plain;
    const ok = await copyText(text);
    if (ok) {
      btn.classList.add('is-copied');
      showToast(kind === 'api' ? 'API example copied!' : 'SQL policy copied!');
      window.setTimeout(() => btn.classList.remove('is-copied'), 1200);
    } else {
      showToast('Clipboard unavailable');
    }
  });
});

// Theme switcher with persistence
const THEME_KEY = 'supabase-storage-theme';
function applyTheme(mode, notify = false) {
  const isLight = mode === 'light';
  document.documentElement.classList.toggle('theme-light', isLight);
  const l = document.querySelector('[data-theme="light"]');
  const d = document.querySelector('[data-theme="dark"]');
  const t = document.querySelector('[data-theme="toggle"]');
  if (l) l.setAttribute('aria-pressed', String(isLight));
  if (d) d.setAttribute('aria-pressed', String(!isLight));
  if (t) t.setAttribute('aria-pressed', String(isLight));
  try { localStorage.setItem(THEME_KEY, isLight ? 'light' : 'dark'); } catch {}
  if (notify) showToast(isLight ? 'Light theme enabled' : 'Dark theme enabled');
}
let savedTheme = 'dark';
try {
  const s = localStorage.getItem(THEME_KEY);
  if (s === 'light' || s === 'dark') savedTheme = s;
} catch {}
applyTheme(savedTheme, false);
document.querySelectorAll('[data-theme]').forEach(btn => {
  btn.addEventListener('click', () => {
    const m = btn.dataset.theme;
    if (m === 'toggle') {
      applyTheme(document.documentElement.classList.contains('theme-light') ? 'dark' : 'light', true);
    } else {
      applyTheme(m, true);
    }
  });
});

// Optional hotspot debug mode: ?debug=1
if (new URLSearchParams(window.location.search).get('debug') === '1') {
  document.documentElement.classList.add('debug-hotspots');
}
