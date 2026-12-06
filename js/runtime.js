/* Filizadım mini çalışma zamanı: şablonlardaki {{...}}, <sc-if>, <sc-for> ve <dc-import> yapılarını ekrana çizer. */
(function () {
  const parts = {};
  class DCLogic {
    constructor(props) { this.props = props; this.state = {}; }
    setState(patch) { Object.assign(this.state, patch); this._inst.schedule(); }
  }
  const get = (scope, path) => {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    return path.split('.').reduce((o, k) => (o == null ? o : o[k]), scope);
  };
  const WHOLE = /^\{\{([^}]*)\}\}$/;
  const fill = (text, scope) => text.replace(/\{\{([^}]*)\}\}/g, (_, p) => { const v = get(scope, p); return v == null ? '' : v; });
  const value = (text, scope) => { const m = text.match(WHOLE); return m ? get(scope, m[1]) : fill(text, scope); };
  const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

  function build(nodes, scope, prefix, out) {
    Array.from(nodes).forEach((node, i) => {
      const key = prefix + '.' + i;
      if (node.nodeType === 3) { out.push({ key, text: fill(node.nodeValue, scope) }); return; }
      if (node.nodeType !== 1) return;
      const tag = node.localName;
      if (tag === 'sc-if') { if (value(node.getAttribute('value'), scope)) build(node.childNodes, scope, key, out); return; }
      if (tag === 'sc-for') {
        (value(node.getAttribute('list'), scope) || []).forEach((item, n) => {
          const id = item && item.id !== undefined ? item.id : '';
          build(node.childNodes, { ...scope, [node.getAttribute('as')]: item }, key + ':' + n + ':' + id, out);
        });
        return;
      }
      if (tag === 'dc-import') {
        const props = {};
        Array.from(node.attributes).forEach((a) => { if (a.name !== 'name' && a.name !== 'hint-size') props[camel(a.name)] = value(a.value, scope); });
        out.push({ key: key + node.getAttribute('name') + (props.kind || ''), comp: node.getAttribute('name'), props });
        return;
      }
      const v = { key, tag, ns: node.namespaceURI, attrs: {}, events: {}, children: [] };
      Array.from(node.attributes).forEach((a) => {
        if (a.name.startsWith('hint-')) return;
        if (a.name.startsWith('on')) v.events[a.name.slice(2).toLowerCase()] = value(a.value, scope);
        else if (a.name === 'ref') v.ref = value(a.value, scope);
        else v.attrs[a.name] = value(a.value, scope);
      });
      build(node.childNodes, scope, key, v.children);
      out.push(v);
    });
    return out;
  }

  function destroy(el) {
    if (el.nodeType !== 1) return;
    Array.from(el.children).forEach(destroy);
    if (el._inst && el._inst.logic.componentWillUnmount) el._inst.logic.componentWillUnmount();
  }

  function setAttrs(el, v) {
    const old = el._attrs || {};
    Object.keys(old).forEach((k) => { if (!(k in v.attrs)) el.removeAttribute(k); });
    Object.entries(v.attrs).forEach(([k, val]) => {
      if (old[k] === val) return;
      if (val === false || val == null) el.removeAttribute(k);
      else if (k === 'value') el.value = val;
      else el.setAttribute(k, val === true ? '' : val);
    });
    el._attrs = v.attrs;
    el._on = el._on || {};
    Object.entries(v.events).forEach(([type, fn]) => {
      if (!(type in el._on)) el.addEventListener(type, (e) => { if (el._on[type]) el._on[type](e); });
      el._on[type] = fn;
    });
  }

  function patch(parent, vnodes) {
    const old = new Map();
    Array.from(parent.childNodes).forEach((n) => old.set(n._key, n));
    const keep = new Set(vnodes.map((v) => v.key));
    old.forEach((n, k) => { if (!keep.has(k)) { destroy(n); n.remove(); } });
    vnodes.forEach((v, index) => {
      let el = old.get(v.key);
      const fresh = !el;
      if (fresh) {
        if (v.comp) { el = document.createElement('div'); el.style.display = 'contents'; }
        else if (v.tag) el = document.createElementNS(v.ns, v.tag);
        else el = document.createTextNode(v.text);
        el._key = v.key;
      }
      if (v.tag) setAttrs(el, v);
      else if (!v.comp && el.nodeValue !== v.text) el.nodeValue = v.text;
      if (parent.childNodes[index] !== el) parent.insertBefore(el, parent.childNodes[index] || null);
      if (v.tag) { patch(el, v.children); if (fresh && v.ref) v.ref(el); }
      if (v.comp) { if (fresh) mount(v.comp, el, v.props); else { el._inst.logic.props = v.props; el._inst.render(); } }
    });
  }

  function mount(name, host, props) {
    const part = parts[name];
    if (!part) { console.error('Bileşen bulunamadı: ' + name); return; }
    const Component = part.logic(DCLogic);
    const logic = new Component(props);
    const template = document.createElement('template');
    template.innerHTML = part.template;
    let waiting = false;
    const inst = {
      logic,
      render() { patch(host, build(template.content.childNodes, { ...logic.props, ...logic.renderVals() }, name, [])); },
      schedule() { if (waiting) return; waiting = true; queueMicrotask(() => { waiting = false; if (host.isConnected) inst.render(); }); }
    };
    logic._inst = inst;
    host._inst = inst;
    inst.render();
    if (logic.componentDidMount) logic.componentDidMount();
  }

  const PAL = [['#C8102E', '#1E6B45', '#A84300', '#1F2430', '#FFF9F7'], ['#0B5C8C', '#0F6E63', '#B3470F', '#0E2433', '#F3F9FC'], ['#1F5C3A', '#4F6B12', '#8F5200', '#17281E', '#F6F8EF'], ['#B83A1B', '#7A5B00', '#A8295A', '#33201C', '#FFF6EE'], ['#5A32A3', '#0E6B5C', '#B0306A', '#211A36', '#F8F5FF'], ['#9E1B32', '#3F5F52', '#6F4E37', '#202124', '#F7F5F2']];
  const applyTheme = (n) => { const p = PAL[n] || PAL[0], s = document.documentElement.style; ['--main', '--food', '--move', '--dark', '--ground'].forEach((k, i) => s.setProperty(k, p[i])); document.body && (document.body.style.background = p[4]); };
  const getTheme = () => { try { const v = parseInt(localStorage.getItem('filiz-tema'), 10); if (v >= 0 && v < PAL.length) return v; } catch (e) {} return window.__filizTema || 0; };
  applyTheme(getTheme());
  window.Filiz = {
    getTheme,
    setTheme(n) { window.__filizTema = n; try { localStorage.setItem('filiz-tema', String(n)); } catch (e) {} applyTheme(n); },
    define(name, template, logic) { parts[name] = { template, logic }; },
    start(name) {
      mount(name, document.getElementById('app'), {});
      const id = location.hash.slice(1);
      if (id) setTimeout(() => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth' }); }, 300);
    }
  };
})();
