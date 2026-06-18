/* Theme variant switcher — toggles html[data-theme-variant] and persists in localStorage.
   Add new variants here. Each one needs a matching CSS file scoped via
   :root[data-theme-variant="<id>"]  and  [data-theme-variant="<id>"] selectors. */
(function () {
  var THEMES = [
    { id: 'knopka',     label: 'Knopka',     emoji: '🥐' },
    { id: 'apple',      label: 'Apple',      emoji: '🍎' },
    { id: 'stripe',     label: 'Stripe',     emoji: '💳' },
    { id: 'vercel',     label: 'Vercel',     emoji: '▲'  },
    { id: 'notion',     label: 'Notion',     emoji: '📝' },
    { id: 'arc',        label: 'Arc',        emoji: '🌈' },
    { id: 'revolut',    label: 'Revolut',    emoji: '🌑' },
    { id: 'quickbooks', label: 'QuickBooks', emoji: '🟢' }
  ];

  function current() {
    return localStorage.getItem('themeVariant') || THEMES[0].id;
  }
  function nextId(id) {
    var i = THEMES.findIndex(function (t) { return t.id === id; });
    return THEMES[(i + 1) % THEMES.length].id;
  }
  function apply(id) {
    document.documentElement.setAttribute('data-theme-variant', id);
  }

  // Safety re-apply (inline head script already did it before first paint).
  apply(current());

  function span(cls, text) {
    var s = document.createElement('span');
    s.className = cls;
    s.textContent = text;
    return s;
  }

  function render() {
    var existing = document.getElementById('theme-switcher');
    if (existing) existing.remove();

    var cur  = current();
    var meta = THEMES.find(function (t) { return t.id === cur; });
    var next = THEMES.find(function (t) { return t.id === nextId(cur); });

    var b = document.createElement('button');
    b.id = 'theme-switcher';
    b.type = 'button';
    b.title = 'Переключить на ' + next.label;
    b.setAttribute('aria-label', 'Сменить тему оформления');

    b.appendChild(span('ts-emoji',      meta.emoji));
    b.appendChild(span('ts-label',      meta.label));
    b.appendChild(span('ts-sep',        '→'));
    b.appendChild(span('ts-next-emoji', next.emoji));
    b.appendChild(span('ts-next-label', next.label));

    b.onclick = function () {
      var n = nextId(current());
      localStorage.setItem('themeVariant', n);
      apply(n);
      render();
    };

    document.body.appendChild(b);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
