// Three small bits of interactivity: the stack map, the post reader, and the copy buttons.

// ---- Stack map ----
// Each node: [id, label, x, y, width, where it was used]. Coordinates are in the SVG's 640x460 viewBox.
const nodes = [
  ['blazor', 'Blazor', 150, 40, 110, 'Convene Customer Portal, Roaster'],
  ['angular', 'Angular', 300, 40, 110, 'Data Path retirement admin, Insightin Health, Bureau of Statistics'],
  ['react', 'React', 450, 40, 100, 'Cefalo HR Portal'],
  ['aspnet', 'ASP.NET Core', 190, 150, 150, 'Prodigy TRS, Convene, HR Portal, JengaX'],
  ['functions', 'Azure Functions', 380, 150, 170, 'JengaX: .NET 6 in-process to .NET 7 isolated in a month'],
  ['apim', 'API Management', 555, 150, 140, 'Cefalo: watched API Management and Application Insights to catch problems before users did'],
  ['hangfire', 'Hangfire', 170, 260, 120, 'Object Data reminders, Prodigy TRS, HR Portal scheduled jobs'],
  ['rabbit', 'RabbitMQ', 320, 260, 120, 'Roaster background review worker'],
  ['servicebus', 'Service Bus', 470, 260, 140, 'JengaX event-driven API platform'],
  ['sql', 'SQL Server', 140, 345, 120, 'Nearly everything, including SQL Server 2025 vector search'],
  ['postgres', 'PostgreSQL', 280, 345, 130, 'Convene Customer Portal, Roaster'],
  ['cosmos', 'Cosmos DB', 415, 345, 120, 'JengaX time-series storage, sharded by market'],
  ['redis', 'Redis', 545, 345, 100, 'JengaX caching, Convene'],
  ['openai', 'Azure OpenAI', 150, 430, 130, 'HR Portal RAG search, scoped per employee'],
  ['mcp', 'MCP server', 287, 430, 112, 'HR Portal: ask for your reports instead of filing a request'],
  ['sk', 'Semantic Kernel', 432, 430, 150, 'Document-Rag: fully local, multi-turn document Q&A'],
  ['ollama', 'Ollama', 568, 430, 90, "Roaster's three review agents, Document-Rag"],
];
const edges = [
  ['blazor', 'aspnet'], ['angular', 'aspnet'], ['react', 'aspnet'],
  ['aspnet', 'functions'], ['apim', 'functions'], ['functions', 'servicebus'],
  ['aspnet', 'rabbit'], ['aspnet', 'hangfire'], ['aspnet', 'sql'], ['aspnet', 'postgres'], ['hangfire', 'sql'],
  ['functions', 'cosmos'], ['functions', 'redis'], ['servicebus', 'redis'], ['rabbit', 'postgres'],
  ['aspnet', 'openai'], ['aspnet', 'mcp'], ['mcp', 'openai'], ['rabbit', 'ollama'], ['sk', 'ollama'], ['aspnet', 'sk'],
];

const svgNS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs) => {
  const el = document.createElementNS(svgNS, tag);
  for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
  return el;
};
const byId = Object.fromEntries(nodes.map(n => [n[0], n]));
const edgeLayer = document.getElementById('edges');
const nodeLayer = document.getElementById('nodes');
const readout = document.getElementById('readout');

for (const [a, b] of edges) {
  const [, , ax, ay] = byId[a], [, , bx, by] = byId[b], midY = (ay + by) / 2;
  const path = svgEl('path', { class: 'edge', d: `M${ax} ${ay} C ${ax} ${midY}, ${bx} ${midY}, ${bx} ${by}` });
  path.dataset.a = a; path.dataset.b = b;
  edgeLayer.append(path);
}

for (const [id, label, x, y, w, usedIn] of nodes) {
  const g = svgEl('g', { class: 'node', tabindex: '0', role: 'button', 'aria-label': `${label}: ${usedIn}` });
  g.dataset.id = id;
  const text = svgEl('text', { x, y: y + 1 });
  text.textContent = label;
  g.append(svgEl('rect', { x: x - w / 2, y: y - 16, width: w, height: 32, rx: 8 }), text);
  nodeLayer.append(g);

  const select = () => {
    const linked = new Set([id]);
    edgeLayer.querySelectorAll('.edge').forEach(edge => {
      const on = edge.dataset.a === id || edge.dataset.b === id;
      edge.classList.toggle('on', on);
      if (on) { linked.add(edge.dataset.a); linked.add(edge.dataset.b); }
    });
    nodeLayer.querySelectorAll('.node').forEach(node => {
      node.classList.toggle('on', node.dataset.id === id);
      node.classList.toggle('dim', !linked.has(node.dataset.id));
    });
    const strong = document.createElement('strong'), span = document.createElement('span');
    strong.textContent = label; span.textContent = usedIn;
    readout.replaceChildren(strong, document.createElement('br'), span);
  };
  g.addEventListener('mouseenter', select);
  g.addEventListener('focus', select);
  g.addEventListener('click', select);
}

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
