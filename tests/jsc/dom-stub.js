// DOM mínimo para rodar o <script> do index.html no JavaScriptCore (jsc), sem navegador.
// Não é um DOM de verdade: serve para testar estado, cálculo e o HTML gerado por render().
// Regras do stub:
// - getElementById devolve null se o id não existe no HTML estático nem no HTML renderizado;
// - ao trocar innerHTML, os elementos com id que estavam dentro são recriados (listeners antigos somem);
// - __click() respeita o atributo disabled, como o navegador.
(function () {
  const registry = new Map();
  const containers = new Set();

  function attrsOf(tagHtml) {
    const attrs = {};
    const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*"([^"]*)")?/g;
    const inner = tagHtml.replace(/^<\s*[a-zA-Z0-9-]+/, "").replace(/\/?>$/, "");
    let m;
    while ((m = re.exec(inner))) attrs[m[1]] = m[2] === undefined ? "" : m[2];
    return attrs;
  }

  function findTagById(id) {
    const re = new RegExp('<[a-zA-Z][^>]*\\sid="' + id.replace(/[-]/g, "\\-") + '"[^>]*>');
    const sources = [globalThis.__STATIC_HTML || ""];
    containers.forEach(c => sources.push(c.innerHTML));
    for (const s of sources) { const m = s.match(re); if (m) return m[0]; }
    return null;
  }

  function makeElement(tagHtml, id) {
    const attrs = tagHtml ? attrsOf(tagHtml) : {};
    const listeners = {};
    let html = "";
    const el = {
      id,
      __attrs: attrs,
      textContent: "",
      style: {},
      value: attrs.value !== undefined ? attrs.value : "",
      checked: "checked" in attrs,
      disabled: "disabled" in attrs,
      href: attrs.href,
      classList: {
        _s: new Set((attrs.class || "").split(/\s+/).filter(Boolean)),
        toggle(c, on) { const want = on === undefined ? !this._s.has(c) : !!on; want ? this._s.add(c) : this._s.delete(c); return want; },
        add(c) { this._s.add(c); }, remove(c) { this._s.delete(c); }, contains(c) { return this._s.has(c); }
      },
      getAttribute(n) { return n in attrs ? attrs[n] : null; },
      hasAttribute(n) { return n in attrs; },
      setAttribute(n, v) { attrs[n] = String(v); },
      addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
      __fire(type, ev) { (listeners[type] || []).forEach(fn => fn(Object.assign({ target: el, preventDefault() {} }, ev || {}))); },
      __click() { if (el.disabled) return false; el.__fire("click"); return true; },
      scrollIntoView() {}, focus() {},
      get offsetTop() { return 0; }, get offsetParent() { return null; },
      querySelectorAll(sel) {
        const m = sel.match(/^\[([-a-zA-Z0-9_]+)\]$/);
        if (!m) return [];
        const out = [];
        const re = new RegExp('<[a-zA-Z][^>]*\\s' + m[1] + '(="[^"]*")?[^>]*>', "g");
        let t;
        while ((t = re.exec(html))) out.push(makeElement(t[0], null));
        el.__children = out;
        return out;
      },
      querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
    };
    Object.defineProperty(el, "innerHTML", {
      get() { return html; },
      set(v) {
        html = String(v);
        containers.add(el);
        const ids = html.match(/\sid="([^"]+)"/g) || [];
        ids.forEach(s => registry.delete(s.slice(5, -1)));
      }
    });
    return el;
  }

  const body = makeElement('<body>', "body");
  const documentElement = makeElement('<html>', "html");

  globalThis.document = {
    body, documentElement,
    getElementById(id) {
      if (registry.has(id)) return registry.get(id);
      const tag = findTagById(id);
      if (!tag) return null;
      const el = makeElement(tag, id);
      registry.set(id, el);
      return el;
    },
    // M1: <head> e createElement mínimos; os <script> anexados ficam em __scriptsAnexados.
    head: { appendChild(n) { globalThis.__scriptsAnexados.push(n); return n; } },
    createElement(tag) {
      const attrs = {};
      return { tagName: String(tag).toUpperCase(), __attrs: attrs, setAttribute(n, v) { attrs[n] = String(v); }, getAttribute(n) { return n in attrs ? attrs[n] : null; } };
    },
    addEventListener() {},
    querySelector() { return null; },
    querySelectorAll() { return []; }
  };
  globalThis.__scriptsAnexados = [];
  globalThis.window = globalThis;
  globalThis.scrollTo = function () {};
  globalThis.requestAnimationFrame = function (fn) { fn(); return 0; };
  globalThis.MutationObserver = function () { this.observe = function () {}; this.disconnect = function () {}; };
  globalThis.navigator = { clipboard: { writeText() { return Promise.resolve(); } } };
  globalThis.console = globalThis.console || { log: print, error: print, warn: print };

  // Ajudas para os testes
  globalThis.__el = id => document.getElementById(id);
  globalThis.__html = () => ["stepper", "stepper-mobile", "step-container", "mobile-sticky-bar"]
    .map(id => (document.getElementById(id) || { innerHTML: "" }).innerHTML).join("\n");
  // Abas do topo como ficaram no último render (com os listeners que o app ligou).
  globalThis.__tabs = () => (document.getElementById("stepper").__children || []);
})();
