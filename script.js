// Three small bits of interactivity: the stack tree, the post reader, and the copy buttons.

// ---- Stack tree ----
// Fixed points on the trunk: where the canopy forks, and where the roots fork.
const CROWN = [340, 222], BASE = [340, 478];

// [id, label, x, y, parent, where it was used]. A parent is another id, 'crown', 'base', or a joint id.
const joints = { ai: [432, 140, 'crown'] };
const nodes = [
  ['aspnet', 'ASP.NET Core', 188, 172, 'crown', 'Prodigy TRS, Convene, HR Portal, JengaX'],
  ['blazor', 'Blazor', 72, 104, 'aspnet', 'Convene Customer Portal, Roaster'],
  ['angular', 'Angular', 162, 48, 'aspnet', 'Data Path retirement admin, Insightin Health, Bureau of Statistics'],
  ['react', 'React', 276, 92, 'aspnet', 'Cefalo HR Portal'],
  ['openai', 'Azure OpenAI', 384, 46, 'ai', 'HR Portal RAG search, scoped per employee'],
  ['mcp', 'MCP server', 520, 40, 'ai', 'HR Portal: ask for your reports instead of filing a request'],
  ['sk', 'Semantic Kernel', 506, 108, 'ai', 'Document-Rag: fully local, multi-turn document Q&A'],
  ['ollama', 'Ollama', 626, 78, 'sk', "Roaster's three review agents, Document-Rag"],
  ['functions', 'Azure Functions', 484, 200, 'crown', 'JengaX: .NET 6 in-process to .NET 7 isolated in a month'],
  ['apim', 'API Mgmt', 618, 160, 'functions', 'Cefalo: watched API Management and Application Insights to catch problems before users did'],
  ['hangfire', 'Hangfire', 190, 526, 'base', 'Object Data reminders, Prodigy TRS, HR Portal scheduled jobs'],
  ['rabbit', 'RabbitMQ', 340, 560, 'base', 'Roaster background review worker'],
  ['servicebus', 'Service Bus', 494, 526, 'base', 'JengaX event-driven API platform'],
  ['sql', 'SQL Server', 84, 606, 'hangfire', 'Nearly everything, including SQL Server 2025 vector search'],
  ['postgres', 'PostgreSQL', 250, 622, 'rabbit', 'Convene Customer Portal, Roaster'],
  ['cosmos', 'Cosmos DB', 430, 622, 'servicebus', 'JengaX time-series storage, sharded by market'],
  ['redis', 'Redis', 594, 606, 'servicebus', 'JengaX caching, Convene'],
];
// Which parts worked together. Selecting one lights the path through the trunk to each partner.
const links = [
  ['blazor', 'aspnet'], ['angular', 'aspnet'], ['react', 'aspnet'],
  ['aspnet', 'functions'], ['apim', 'functions'], ['functions', 'servicebus'],
  ['aspnet', 'rabbit'], ['aspnet', 'hangfire'], ['aspnet', 'sql'], ['aspnet', 'postgres'], ['hangfire', 'sql'],
  ['functions', 'cosmos'], ['functions', 'redis'], ['servicebus', 'redis'], ['rabbit', 'postgres'],
  ['aspnet', 'openai'], ['aspnet', 'mcp'], ['mcp', 'openai'], ['rabbit', 'ollama'], ['sk', 'ollama'], ['aspnet', 'sk'],
];

const svgNS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs) => {
  const el = document.createElementNS(svgNS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
};
const tree = document.getElementById('tree');
const branchLayer = document.getElementById('branches');
const sparkLayer = document.getElementById('sparks');
const leafLayer = document.getElementById('leaves');
const readout = document.getElementById('readout');

// Every point that can hang off another: joints, nodes, and the two trunk ends.
const points = { crown: { xy: CROWN }, base: { xy: BASE } };
for (const [id, [x, y, parent]] of Object.entries(joints)) points[id] = { xy: [x, y], parent };
for (const [id, label, x, y, parent, usedIn] of nodes) points[id] = { xy: [x, y], parent, label, usedIn };

const depth = id => (points[id].parent ? 1 + depth(points[id].parent) : 0);
const isRoot = id => (points[id].parent ? isRoot(points[id].parent) : id === 'base');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Sway: canopy points drift side to side, more the further out they are. Roots stay put.
let t = 0, wind = 1, windTarget = 1;
tree.addEventListener('pointerenter', () => { windTarget = 0; });
tree.addEventListener('pointerleave', () => { windTarget = 1; });
const pos = id => {
  const p = points[id], [x, y] = p.xy;
  if (!p.parent || isRoot(id)) return [x, y];
  const k = depth(id) ** 1.4;
  return [x + Math.sin(t * .7 + x * .012) * 2.2 * k * wind, y + Math.cos(t * .9 + x * .02) * .8 * k * wind];
};
const curve = id => {
  const [px, py] = pos(points[id].parent), [x, y] = pos(id);
  return `M${px} ${py} C ${px} ${py + (y - py) * .7}, ${x - (x - px) * .25} ${y - (y - py) * .15}, ${x} ${y}`;
};

// Each segment is a branch plus a spark overlay that carries light along it.
const segments = {};
const addSegment = (key, d, width, root, delay) => {
  const branch = svgEl('path', { class: `branch grow${root ? ' root' : ''}`, d, 'stroke-width': width, pathLength: 1 });
  branch.style.animationDelay = `${delay}s`;
  const spark = svgEl('path', { class: 'spark', d, 'stroke-width': Math.max(1.6, width / 2.4) });
  branchLayer.append(branch); sparkLayer.append(spark);
  segments[key] = { branch, spark };
};
addSegment('trunk-up', `M340 244 L${CROWN[0]} ${CROWN[1]}`, 16, false, .2);
addSegment('trunk-down', `M340 452 L${BASE[0]} ${BASE[1]}`, 16, true, .2);
for (const id of Object.keys(points)) {
  if (!points[id].parent) continue;
  addSegment(id, curve(id), [0, 9, 5, 3][depth(id)] ?? 2.5, isRoot(id), .2 + depth(id) * .45);
}

// Path from a point back to the trunk, as segment keys.
const pathToHeart = id => {
  const keys = [];
  for (let at = id; points[at].parent; at = points[at].parent) keys.push(at);
  keys.push(isRoot(id) ? 'trunk-down' : 'trunk-up');
  return keys;
};

// Faint motes drifting up out of the hollow.
const motes = document.getElementById('motes');
for (let i = 0; i < 9; i++) {
  const c = svgEl('circle', { class: 'mote', cx: 312 + Math.random() * 56, cy: 400 + Math.random() * 30, r: .8 + Math.random() * 1.4 });
  c.style.animationDelay = `${-Math.random() * 9}s`;
  c.style.animationDuration = `${7 + Math.random() * 5}s`;
  motes.append(c);
}

const leaves = {};
const monk = document.getElementById('monk');
const show = (title, text) => {
  const strong = document.createElement('strong'), span = document.createElement('span');
  strong.textContent = title; span.textContent = text;
  readout.replaceChildren(strong, document.createElement('br'), span);
};

const select = id => {
  const partners = new Set(links.filter(l => l.includes(id)).map(l => (l[0] === id ? l[1] : l[0])));
  const own = new Set(pathToHeart(id));
  const linked = new Set([...partners].flatMap(pathToHeart));
  for (const [key, { branch, spark }] of Object.entries(segments)) {
    branch.classList.toggle('on', own.has(key));
    branch.classList.toggle('link', !own.has(key) && linked.has(key));
    spark.classList.toggle('on', own.has(key) || linked.has(key));
    // Light runs from the selection into the trunk, then back out to each partner.
    spark.classList.toggle('in', own.has(key));
  }
  for (const [nid, g] of Object.entries(leaves)) {
    g.classList.toggle('on', nid === id);
    g.classList.toggle('link', partners.has(nid));
    g.classList.toggle('dim', nid !== id && !partners.has(nid));
  }
  monk.classList.remove('on');
  tree.classList.add('active');
  show(points[id].label, points[id].usedIn);
};

const selectAll = () => {
  for (const { branch, spark } of Object.values(segments)) {
    branch.classList.add('on'); branch.classList.remove('link');
    spark.classList.add('on'); spark.classList.remove('in');
  }
  for (const g of Object.values(leaves)) { g.classList.remove('dim', 'link'); g.classList.add('on'); }
  monk.classList.add('on');
  tree.classList.add('active');
  show('Pritom', 'Ten years of it, and every path runs through the same place: .NET in the middle, clients and AI above, queues and data below.');
};

for (const [id, label, x, y] of nodes) {
  const w = label.length * 7.4 + 26;
  const g = svgEl('g', { class: 'leaf', tabindex: '0', role: 'button', 'aria-label': `${label}: ${points[id].usedIn}` });
  const bud = svgEl('g', { class: 'bud' });
  bud.style.transformOrigin = `${x}px ${y}px`;
  bud.style.animationDelay = `${.55 + depth(id) * .45}s`;
  const text = svgEl('text', { x: x + 5, y: y + 1 });
  text.textContent = label;
  bud.append(
    svgEl('rect', { x: x - w / 2, y: y - 14, width: w, height: 28, rx: 14 }),
    svgEl('circle', { cx: x - w / 2 + 13, cy: y, r: 3.5 }),
    text,
  );
  g.append(bud);
  leafLayer.append(g);
  leaves[id] = g;
  for (const ev of ['mouseenter', 'focus', 'click']) g.addEventListener(ev, () => select(id));
}
for (const ev of ['mouseenter', 'focus', 'click']) monk.addEventListener(ev, selectAll);

// Wind: redraw the canopy each frame. Skipped entirely when the visitor asks for less motion.
const canopy = Object.keys(points).filter(id => points[id].parent && !isRoot(id));
const tick = now => {
  t = now / 1000;
  wind += (windTarget - wind) * .04;
  for (const id of canopy) {
    const d = curve(id);
    segments[id].branch.setAttribute('d', d);
    segments[id].spark.setAttribute('d', d);
    if (leaves[id]) {
      const [x, y] = pos(id), [bx, by] = points[id].xy;
      leaves[id].setAttribute('transform', `translate(${(x - bx).toFixed(2)} ${(y - by).toFixed(2)})`);
    }
  }
  requestAnimationFrame(tick);
};
if (!calm) requestAnimationFrame(tick);

// ---- Writing: post cards that open in a side-sheet reader ----
const formatDate = date => new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

// Feed HTML is our own posts, but strip anything executable before showing it anyway.
const clean = html => {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll('script, iframe, style, object, embed').forEach(el => el.remove());
  doc.querySelectorAll('*').forEach(el => [...el.attributes].forEach(attr => {
    if (attr.name.startsWith('on') || /^\s*javascript:/i.test(attr.value)) el.removeAttribute(attr.name);
  }));
  doc.querySelectorAll('a').forEach(a => { a.target = '_blank'; a.rel = 'noreferrer'; });
  return doc.body.innerHTML;
};

const reader = document.getElementById('reader');
const postList = document.getElementById('posts');

for (const post of POSTS) {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'post';
  card.innerHTML = '<span class="meta"><span class="topic"></span><span class="src"></span></span><h3></h3><p></p><span class="read">Read here</span>';
  card.querySelector('.topic').textContent = post.topic;
  card.querySelector('.src').textContent = `${post.src}, ${formatDate(post.date)}`;
  card.querySelector('h3').textContent = post.title;
  card.querySelector('p').textContent = post.blurb;
  card.addEventListener('click', () => {
    document.getElementById('reader-title').textContent = post.title;
    document.getElementById('reader-src').textContent = `${post.src}, ${formatDate(post.date)}`;
    document.getElementById('reader-link').href = post.link;
    document.getElementById('reader-content').innerHTML = clean(post.html);
    reader.showModal();
    reader.scrollTop = 0;
  });
  postList.append(card);
}

document.getElementById('reader-close').addEventListener('click', () => reader.close());
reader.addEventListener('click', e => { if (e.target === reader) reader.close(); });

// ---- Copy buttons on `dotnet add package` lines ----
document.querySelectorAll('.cmd button').forEach(button => {
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.previousElementSibling.textContent);
      button.textContent = 'Copied';
      setTimeout(() => { button.textContent = 'Copy'; }, 1500);
    } catch { /* clipboard blocked; the command is still there to select by hand */ }
  });
});
