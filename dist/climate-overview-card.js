/*! climate-overview-card 2.0.1 | MIT License */
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i7 = decorators.length - 1, decorator; i7 >= 0; i7--)
    if (decorator = decorators[i7])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp(target, key, result);
  return result;
};

// node_modules/@lit/reactive-element/css-tag.js
var t = globalThis;
var e = t.ShadowRoot && (void 0 === t.ShadyCSS || t.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype;
var s = /* @__PURE__ */ Symbol();
var o = /* @__PURE__ */ new WeakMap();
var n = class {
  constructor(t6, e6, o6) {
    if (this._$cssResult$ = true, o6 !== s) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t6, this.t = e6;
  }
  get styleSheet() {
    let t6 = this.o;
    const s5 = this.t;
    if (e && void 0 === t6) {
      const e6 = void 0 !== s5 && 1 === s5.length;
      e6 && (t6 = o.get(s5)), void 0 === t6 && ((this.o = t6 = new CSSStyleSheet()).replaceSync(this.cssText), e6 && o.set(s5, t6));
    }
    return t6;
  }
  toString() {
    return this.cssText;
  }
};
var r = (t6) => new n("string" == typeof t6 ? t6 : t6 + "", void 0, s);
var i = (t6, ...e6) => {
  const o6 = 1 === t6.length ? t6[0] : e6.reduce((e7, s5, o7) => e7 + ((t7) => {
    if (true === t7._$cssResult$) return t7.cssText;
    if ("number" == typeof t7) return t7;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + t7 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s5) + t6[o7 + 1], t6[0]);
  return new n(o6, t6, s);
};
var S = (s5, o6) => {
  if (e) s5.adoptedStyleSheets = o6.map((t6) => t6 instanceof CSSStyleSheet ? t6 : t6.styleSheet);
  else for (const e6 of o6) {
    const o7 = document.createElement("style"), n5 = t.litNonce;
    void 0 !== n5 && o7.setAttribute("nonce", n5), o7.textContent = e6.cssText, s5.appendChild(o7);
  }
};
var c = e ? (t6) => t6 : (t6) => t6 instanceof CSSStyleSheet ? ((t7) => {
  let e6 = "";
  for (const s5 of t7.cssRules) e6 += s5.cssText;
  return r(e6);
})(t6) : t6;

// node_modules/@lit/reactive-element/reactive-element.js
var { is: i2, defineProperty: e2, getOwnPropertyDescriptor: h, getOwnPropertyNames: r2, getOwnPropertySymbols: o2, getPrototypeOf: n2 } = Object;
var a = globalThis;
var c2 = a.trustedTypes;
var l = c2 ? c2.emptyScript : "";
var p = a.reactiveElementPolyfillSupport;
var d = (t6, s5) => t6;
var u = { toAttribute(t6, s5) {
  switch (s5) {
    case Boolean:
      t6 = t6 ? l : null;
      break;
    case Object:
    case Array:
      t6 = null == t6 ? t6 : JSON.stringify(t6);
  }
  return t6;
}, fromAttribute(t6, s5) {
  let i7 = t6;
  switch (s5) {
    case Boolean:
      i7 = null !== t6;
      break;
    case Number:
      i7 = null === t6 ? null : Number(t6);
      break;
    case Object:
    case Array:
      try {
        i7 = JSON.parse(t6);
      } catch (t7) {
        i7 = null;
      }
  }
  return i7;
} };
var f = (t6, s5) => !i2(t6, s5);
var b = { attribute: true, type: String, converter: u, reflect: false, useDefault: false, hasChanged: f };
Symbol.metadata ?? (Symbol.metadata = /* @__PURE__ */ Symbol("metadata")), a.litPropertyMetadata ?? (a.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
var y = class extends HTMLElement {
  static addInitializer(t6) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t6);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t6, s5 = b) {
    if (s5.state && (s5.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t6) && ((s5 = Object.create(s5)).wrapped = true), this.elementProperties.set(t6, s5), !s5.noAccessor) {
      const i7 = /* @__PURE__ */ Symbol(), h4 = this.getPropertyDescriptor(t6, i7, s5);
      void 0 !== h4 && e2(this.prototype, t6, h4);
    }
  }
  static getPropertyDescriptor(t6, s5, i7) {
    const { get: e6, set: r6 } = h(this.prototype, t6) ?? { get() {
      return this[s5];
    }, set(t7) {
      this[s5] = t7;
    } };
    return { get: e6, set(s6) {
      const h4 = e6?.call(this);
      r6?.call(this, s6), this.requestUpdate(t6, h4, i7);
    }, configurable: true, enumerable: true };
  }
  static getPropertyOptions(t6) {
    return this.elementProperties.get(t6) ?? b;
  }
  static _$Ei() {
    if (this.hasOwnProperty(d("elementProperties"))) return;
    const t6 = n2(this);
    t6.finalize(), void 0 !== t6.l && (this.l = [...t6.l]), this.elementProperties = new Map(t6.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(d("finalized"))) return;
    if (this.finalized = true, this._$Ei(), this.hasOwnProperty(d("properties"))) {
      const t7 = this.properties, s5 = [...r2(t7), ...o2(t7)];
      for (const i7 of s5) this.createProperty(i7, t7[i7]);
    }
    const t6 = this[Symbol.metadata];
    if (null !== t6) {
      const s5 = litPropertyMetadata.get(t6);
      if (void 0 !== s5) for (const [t7, i7] of s5) this.elementProperties.set(t7, i7);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t7, s5] of this.elementProperties) {
      const i7 = this._$Eu(t7, s5);
      void 0 !== i7 && this._$Eh.set(i7, t7);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(s5) {
    const i7 = [];
    if (Array.isArray(s5)) {
      const e6 = new Set(s5.flat(1 / 0).reverse());
      for (const s6 of e6) i7.unshift(c(s6));
    } else void 0 !== s5 && i7.push(c(s5));
    return i7;
  }
  static _$Eu(t6, s5) {
    const i7 = s5.attribute;
    return false === i7 ? void 0 : "string" == typeof i7 ? i7 : "string" == typeof t6 ? t6.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t6) => this.enableUpdating = t6), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t6) => t6(this));
  }
  addController(t6) {
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t6), void 0 !== this.renderRoot && this.isConnected && t6.hostConnected?.();
  }
  removeController(t6) {
    this._$EO?.delete(t6);
  }
  _$E_() {
    const t6 = /* @__PURE__ */ new Map(), s5 = this.constructor.elementProperties;
    for (const i7 of s5.keys()) this.hasOwnProperty(i7) && (t6.set(i7, this[i7]), delete this[i7]);
    t6.size > 0 && (this._$Ep = t6);
  }
  createRenderRoot() {
    const t6 = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return S(t6, this.constructor.elementStyles), t6;
  }
  connectedCallback() {
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(true), this._$EO?.forEach((t6) => t6.hostConnected?.());
  }
  enableUpdating(t6) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t6) => t6.hostDisconnected?.());
  }
  attributeChangedCallback(t6, s5, i7) {
    this._$AK(t6, i7);
  }
  _$ET(t6, s5) {
    const i7 = this.constructor.elementProperties.get(t6), e6 = this.constructor._$Eu(t6, i7);
    if (void 0 !== e6 && true === i7.reflect) {
      const h4 = (void 0 !== i7.converter?.toAttribute ? i7.converter : u).toAttribute(s5, i7.type);
      this._$Em = t6, null == h4 ? this.removeAttribute(e6) : this.setAttribute(e6, h4), this._$Em = null;
    }
  }
  _$AK(t6, s5) {
    const i7 = this.constructor, e6 = i7._$Eh.get(t6);
    if (void 0 !== e6 && this._$Em !== e6) {
      const t7 = i7.getPropertyOptions(e6), h4 = "function" == typeof t7.converter ? { fromAttribute: t7.converter } : void 0 !== t7.converter?.fromAttribute ? t7.converter : u;
      this._$Em = e6;
      const r6 = h4.fromAttribute(s5, t7.type);
      this[e6] = r6 ?? this._$Ej?.get(e6) ?? r6, this._$Em = null;
    }
  }
  requestUpdate(t6, s5, i7, e6 = false, h4) {
    if (void 0 !== t6) {
      const r6 = this.constructor;
      if (false === e6 && (h4 = this[t6]), i7 ?? (i7 = r6.getPropertyOptions(t6)), !((i7.hasChanged ?? f)(h4, s5) || i7.useDefault && i7.reflect && h4 === this._$Ej?.get(t6) && !this.hasAttribute(r6._$Eu(t6, i7)))) return;
      this.C(t6, s5, i7);
    }
    false === this.isUpdatePending && (this._$ES = this._$EP());
  }
  C(t6, s5, { useDefault: i7, reflect: e6, wrapped: h4 }, r6) {
    i7 && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t6) && (this._$Ej.set(t6, r6 ?? s5 ?? this[t6]), true !== h4 || void 0 !== r6) || (this._$AL.has(t6) || (this.hasUpdated || i7 || (s5 = void 0), this._$AL.set(t6, s5)), true === e6 && this._$Em !== t6 && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t6));
  }
  async _$EP() {
    this.isUpdatePending = true;
    try {
      await this._$ES;
    } catch (t7) {
      Promise.reject(t7);
    }
    const t6 = this.scheduleUpdate();
    return null != t6 && await t6, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [t8, s6] of this._$Ep) this[t8] = s6;
        this._$Ep = void 0;
      }
      const t7 = this.constructor.elementProperties;
      if (t7.size > 0) for (const [s6, i7] of t7) {
        const { wrapped: t8 } = i7, e6 = this[s6];
        true !== t8 || this._$AL.has(s6) || void 0 === e6 || this.C(s6, void 0, i7, e6);
      }
    }
    let t6 = false;
    const s5 = this._$AL;
    try {
      t6 = this.shouldUpdate(s5), t6 ? (this.willUpdate(s5), this._$EO?.forEach((t7) => t7.hostUpdate?.()), this.update(s5)) : this._$EM();
    } catch (s6) {
      throw t6 = false, this._$EM(), s6;
    }
    t6 && this._$AE(s5);
  }
  willUpdate(t6) {
  }
  _$AE(t6) {
    this._$EO?.forEach((t7) => t7.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t6)), this.updated(t6);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t6) {
    return true;
  }
  update(t6) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((t7) => this._$ET(t7, this[t7]))), this._$EM();
  }
  updated(t6) {
  }
  firstUpdated(t6) {
  }
};
y.elementStyles = [], y.shadowRootOptions = { mode: "open" }, y[d("elementProperties")] = /* @__PURE__ */ new Map(), y[d("finalized")] = /* @__PURE__ */ new Map(), p?.({ ReactiveElement: y }), (a.reactiveElementVersions ?? (a.reactiveElementVersions = [])).push("2.1.2");

// node_modules/lit-html/lit-html.js
var t2 = globalThis;
var i3 = (t6) => t6;
var s2 = t2.trustedTypes;
var e3 = s2 ? s2.createPolicy("lit-html", { createHTML: (t6) => t6 }) : void 0;
var h2 = "$lit$";
var o3 = `lit$${Math.random().toFixed(9).slice(2)}$`;
var n3 = "?" + o3;
var r3 = `<${n3}>`;
var l2 = document;
var c3 = () => l2.createComment("");
var a2 = (t6) => null === t6 || "object" != typeof t6 && "function" != typeof t6;
var u2 = Array.isArray;
var d2 = (t6) => u2(t6) || "function" == typeof t6?.[Symbol.iterator];
var f2 = "[ 	\n\f\r]";
var v = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
var _ = /-->/g;
var m = />/g;
var p2 = RegExp(`>|${f2}(?:([^\\s"'>=/]+)(${f2}*=${f2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g");
var g = /'/g;
var $ = /"/g;
var y2 = /^(?:script|style|textarea|title)$/i;
var x = (t6) => (i7, ...s5) => ({ _$litType$: t6, strings: i7, values: s5 });
var b2 = x(1);
var w = x(2);
var T = x(3);
var E = /* @__PURE__ */ Symbol.for("lit-noChange");
var A = /* @__PURE__ */ Symbol.for("lit-nothing");
var C = /* @__PURE__ */ new WeakMap();
var P = l2.createTreeWalker(l2, 129);
function V(t6, i7) {
  if (!u2(t6) || !t6.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return void 0 !== e3 ? e3.createHTML(i7) : i7;
}
var N = (t6, i7) => {
  const s5 = t6.length - 1, e6 = [];
  let n5, l3 = 2 === i7 ? "<svg>" : 3 === i7 ? "<math>" : "", c5 = v;
  for (let i8 = 0; i8 < s5; i8++) {
    const s6 = t6[i8];
    let a3, u5, d3 = -1, f3 = 0;
    for (; f3 < s6.length && (c5.lastIndex = f3, u5 = c5.exec(s6), null !== u5); ) f3 = c5.lastIndex, c5 === v ? "!--" === u5[1] ? c5 = _ : void 0 !== u5[1] ? c5 = m : void 0 !== u5[2] ? (y2.test(u5[2]) && (n5 = RegExp("</" + u5[2], "g")), c5 = p2) : void 0 !== u5[3] && (c5 = p2) : c5 === p2 ? ">" === u5[0] ? (c5 = n5 ?? v, d3 = -1) : void 0 === u5[1] ? d3 = -2 : (d3 = c5.lastIndex - u5[2].length, a3 = u5[1], c5 = void 0 === u5[3] ? p2 : '"' === u5[3] ? $ : g) : c5 === $ || c5 === g ? c5 = p2 : c5 === _ || c5 === m ? c5 = v : (c5 = p2, n5 = void 0);
    const x2 = c5 === p2 && t6[i8 + 1].startsWith("/>") ? " " : "";
    l3 += c5 === v ? s6 + r3 : d3 >= 0 ? (e6.push(a3), s6.slice(0, d3) + h2 + s6.slice(d3) + o3 + x2) : s6 + o3 + (-2 === d3 ? i8 : x2);
  }
  return [V(t6, l3 + (t6[s5] || "<?>") + (2 === i7 ? "</svg>" : 3 === i7 ? "</math>" : "")), e6];
};
var S2 = class _S {
  constructor({ strings: t6, _$litType$: i7 }, e6) {
    let r6;
    this.parts = [];
    let l3 = 0, a3 = 0;
    const u5 = t6.length - 1, d3 = this.parts, [f3, v3] = N(t6, i7);
    if (this.el = _S.createElement(f3, e6), P.currentNode = this.el.content, 2 === i7 || 3 === i7) {
      const t7 = this.el.content.firstChild;
      t7.replaceWith(...t7.childNodes);
    }
    for (; null !== (r6 = P.nextNode()) && d3.length < u5; ) {
      if (1 === r6.nodeType) {
        if (r6.hasAttributes()) for (const t7 of r6.getAttributeNames()) if (t7.endsWith(h2)) {
          const i8 = v3[a3++], s5 = r6.getAttribute(t7).split(o3), e7 = /([.?@])?(.*)/.exec(i8);
          d3.push({ type: 1, index: l3, name: e7[2], strings: s5, ctor: "." === e7[1] ? I : "?" === e7[1] ? L : "@" === e7[1] ? z : H }), r6.removeAttribute(t7);
        } else t7.startsWith(o3) && (d3.push({ type: 6, index: l3 }), r6.removeAttribute(t7));
        if (y2.test(r6.tagName)) {
          const t7 = r6.textContent.split(o3), i8 = t7.length - 1;
          if (i8 > 0) {
            r6.textContent = s2 ? s2.emptyScript : "";
            for (let s5 = 0; s5 < i8; s5++) r6.append(t7[s5], c3()), P.nextNode(), d3.push({ type: 2, index: ++l3 });
            r6.append(t7[i8], c3());
          }
        }
      } else if (8 === r6.nodeType) if (r6.data === n3) d3.push({ type: 2, index: l3 });
      else {
        let t7 = -1;
        for (; -1 !== (t7 = r6.data.indexOf(o3, t7 + 1)); ) d3.push({ type: 7, index: l3 }), t7 += o3.length - 1;
      }
      l3++;
    }
  }
  static createElement(t6, i7) {
    const s5 = l2.createElement("template");
    return s5.innerHTML = t6, s5;
  }
};
function M(t6, i7, s5 = t6, e6) {
  if (i7 === E) return i7;
  let h4 = void 0 !== e6 ? s5._$Co?.[e6] : s5._$Cl;
  const o6 = a2(i7) ? void 0 : i7._$litDirective$;
  return h4?.constructor !== o6 && (h4?._$AO?.(false), void 0 === o6 ? h4 = void 0 : (h4 = new o6(t6), h4._$AT(t6, s5, e6)), void 0 !== e6 ? (s5._$Co ?? (s5._$Co = []))[e6] = h4 : s5._$Cl = h4), void 0 !== h4 && (i7 = M(t6, h4._$AS(t6, i7.values), h4, e6)), i7;
}
var R = class {
  constructor(t6, i7) {
    this._$AV = [], this._$AN = void 0, this._$AD = t6, this._$AM = i7;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t6) {
    const { el: { content: i7 }, parts: s5 } = this._$AD, e6 = (t6?.creationScope ?? l2).importNode(i7, true);
    P.currentNode = e6;
    let h4 = P.nextNode(), o6 = 0, n5 = 0, r6 = s5[0];
    for (; void 0 !== r6; ) {
      if (o6 === r6.index) {
        let i8;
        2 === r6.type ? i8 = new k(h4, h4.nextSibling, this, t6) : 1 === r6.type ? i8 = new r6.ctor(h4, r6.name, r6.strings, this, t6) : 6 === r6.type && (i8 = new Z(h4, this, t6)), this._$AV.push(i8), r6 = s5[++n5];
      }
      o6 !== r6?.index && (h4 = P.nextNode(), o6++);
    }
    return P.currentNode = l2, e6;
  }
  p(t6) {
    let i7 = 0;
    for (const s5 of this._$AV) void 0 !== s5 && (void 0 !== s5.strings ? (s5._$AI(t6, s5, i7), i7 += s5.strings.length - 2) : s5._$AI(t6[i7])), i7++;
  }
};
var k = class _k {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t6, i7, s5, e6) {
    this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t6, this._$AB = i7, this._$AM = s5, this.options = e6, this._$Cv = e6?.isConnected ?? true;
  }
  get parentNode() {
    let t6 = this._$AA.parentNode;
    const i7 = this._$AM;
    return void 0 !== i7 && 11 === t6?.nodeType && (t6 = i7.parentNode), t6;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t6, i7 = this) {
    t6 = M(this, t6, i7), a2(t6) ? t6 === A || null == t6 || "" === t6 ? (this._$AH !== A && this._$AR(), this._$AH = A) : t6 !== this._$AH && t6 !== E && this._(t6) : void 0 !== t6._$litType$ ? this.$(t6) : void 0 !== t6.nodeType ? this.T(t6) : d2(t6) ? this.k(t6) : this._(t6);
  }
  O(t6) {
    return this._$AA.parentNode.insertBefore(t6, this._$AB);
  }
  T(t6) {
    this._$AH !== t6 && (this._$AR(), this._$AH = this.O(t6));
  }
  _(t6) {
    this._$AH !== A && a2(this._$AH) ? this._$AA.nextSibling.data = t6 : this.T(l2.createTextNode(t6)), this._$AH = t6;
  }
  $(t6) {
    const { values: i7, _$litType$: s5 } = t6, e6 = "number" == typeof s5 ? this._$AC(t6) : (void 0 === s5.el && (s5.el = S2.createElement(V(s5.h, s5.h[0]), this.options)), s5);
    if (this._$AH?._$AD === e6) this._$AH.p(i7);
    else {
      const t7 = new R(e6, this), s6 = t7.u(this.options);
      t7.p(i7), this.T(s6), this._$AH = t7;
    }
  }
  _$AC(t6) {
    let i7 = C.get(t6.strings);
    return void 0 === i7 && C.set(t6.strings, i7 = new S2(t6)), i7;
  }
  k(t6) {
    u2(this._$AH) || (this._$AH = [], this._$AR());
    const i7 = this._$AH;
    let s5, e6 = 0;
    for (const h4 of t6) e6 === i7.length ? i7.push(s5 = new _k(this.O(c3()), this.O(c3()), this, this.options)) : s5 = i7[e6], s5._$AI(h4), e6++;
    e6 < i7.length && (this._$AR(s5 && s5._$AB.nextSibling, e6), i7.length = e6);
  }
  _$AR(t6 = this._$AA.nextSibling, s5) {
    for (this._$AP?.(false, true, s5); t6 !== this._$AB; ) {
      const s6 = i3(t6).nextSibling;
      i3(t6).remove(), t6 = s6;
    }
  }
  setConnected(t6) {
    void 0 === this._$AM && (this._$Cv = t6, this._$AP?.(t6));
  }
};
var H = class {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t6, i7, s5, e6, h4) {
    this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t6, this.name = i7, this._$AM = e6, this.options = h4, s5.length > 2 || "" !== s5[0] || "" !== s5[1] ? (this._$AH = Array(s5.length - 1).fill(new String()), this.strings = s5) : this._$AH = A;
  }
  _$AI(t6, i7 = this, s5, e6) {
    const h4 = this.strings;
    let o6 = false;
    if (void 0 === h4) t6 = M(this, t6, i7, 0), o6 = !a2(t6) || t6 !== this._$AH && t6 !== E, o6 && (this._$AH = t6);
    else {
      const e7 = t6;
      let n5, r6;
      for (t6 = h4[0], n5 = 0; n5 < h4.length - 1; n5++) r6 = M(this, e7[s5 + n5], i7, n5), r6 === E && (r6 = this._$AH[n5]), o6 || (o6 = !a2(r6) || r6 !== this._$AH[n5]), r6 === A ? t6 = A : t6 !== A && (t6 += (r6 ?? "") + h4[n5 + 1]), this._$AH[n5] = r6;
    }
    o6 && !e6 && this.j(t6);
  }
  j(t6) {
    t6 === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t6 ?? "");
  }
};
var I = class extends H {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t6) {
    this.element[this.name] = t6 === A ? void 0 : t6;
  }
};
var L = class extends H {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t6) {
    this.element.toggleAttribute(this.name, !!t6 && t6 !== A);
  }
};
var z = class extends H {
  constructor(t6, i7, s5, e6, h4) {
    super(t6, i7, s5, e6, h4), this.type = 5;
  }
  _$AI(t6, i7 = this) {
    if ((t6 = M(this, t6, i7, 0) ?? A) === E) return;
    const s5 = this._$AH, e6 = t6 === A && s5 !== A || t6.capture !== s5.capture || t6.once !== s5.once || t6.passive !== s5.passive, h4 = t6 !== A && (s5 === A || e6);
    e6 && this.element.removeEventListener(this.name, this, s5), h4 && this.element.addEventListener(this.name, this, t6), this._$AH = t6;
  }
  handleEvent(t6) {
    "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t6) : this._$AH.handleEvent(t6);
  }
};
var Z = class {
  constructor(t6, i7, s5) {
    this.element = t6, this.type = 6, this._$AN = void 0, this._$AM = i7, this.options = s5;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t6) {
    M(this, t6);
  }
};
var j = { M: h2, P: o3, A: n3, C: 1, L: N, R, D: d2, V: M, I: k, H, N: L, U: z, B: I, F: Z };
var B = t2.litHtmlPolyfillSupport;
B?.(S2, k), (t2.litHtmlVersions ?? (t2.litHtmlVersions = [])).push("3.3.3");
var D = (t6, i7, s5) => {
  const e6 = s5?.renderBefore ?? i7;
  let h4 = e6._$litPart$;
  if (void 0 === h4) {
    const t7 = s5?.renderBefore ?? null;
    e6._$litPart$ = h4 = new k(i7.insertBefore(c3(), t7), t7, void 0, s5 ?? {});
  }
  return h4._$AI(t6), h4;
};

// node_modules/lit-element/lit-element.js
var s3 = globalThis;
var i4 = class extends y {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var _a;
    const t6 = super.createRenderRoot();
    return (_a = this.renderOptions).renderBefore ?? (_a.renderBefore = t6.firstChild), t6;
  }
  update(t6) {
    const r6 = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t6), this._$Do = D(r6, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(true);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(false);
  }
  render() {
    return E;
  }
};
i4._$litElement$ = true, i4["finalized"] = true, s3.litElementHydrateSupport?.({ LitElement: i4 });
var o4 = s3.litElementPolyfillSupport;
o4?.({ LitElement: i4 });
(s3.litElementVersions ?? (s3.litElementVersions = [])).push("4.2.2");

// node_modules/@lit/reactive-element/decorators/custom-element.js
var t3 = (t6) => (e6, o6) => {
  void 0 !== o6 ? o6.addInitializer(() => {
    customElements.define(t6, e6);
  }) : customElements.define(t6, e6);
};

// node_modules/@lit/reactive-element/decorators/property.js
var o5 = { attribute: true, type: String, converter: u, reflect: false, hasChanged: f };
var r4 = (t6 = o5, e6, r6) => {
  const { kind: n5, metadata: i7 } = r6;
  let s5 = globalThis.litPropertyMetadata.get(i7);
  if (void 0 === s5 && globalThis.litPropertyMetadata.set(i7, s5 = /* @__PURE__ */ new Map()), "setter" === n5 && ((t6 = Object.create(t6)).wrapped = true), s5.set(r6.name, t6), "accessor" === n5) {
    const { name: o6 } = r6;
    return { set(r7) {
      const n6 = e6.get.call(this);
      e6.set.call(this, r7), this.requestUpdate(o6, n6, t6, true, r7);
    }, init(e7) {
      return void 0 !== e7 && this.C(o6, void 0, t6, e7), e7;
    } };
  }
  if ("setter" === n5) {
    const { name: o6 } = r6;
    return function(r7) {
      const n6 = this[o6];
      e6.call(this, r7), this.requestUpdate(o6, n6, t6, true, r7);
    };
  }
  throw Error("Unsupported decorator location: " + n5);
};
function n4(t6) {
  return (e6, o6) => "object" == typeof o6 ? r4(t6, e6, o6) : ((t7, e7, o7) => {
    const r6 = e7.hasOwnProperty(o7);
    return e7.constructor.createProperty(o7, t7), r6 ? Object.getOwnPropertyDescriptor(e7, o7) : void 0;
  })(t6, e6, o6);
}

// node_modules/@lit/reactive-element/decorators/state.js
function r5(r6) {
  return n4({ ...r6, state: true, attribute: false });
}

// node_modules/lit-html/directive.js
var t4 = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4, EVENT: 5, ELEMENT: 6 };
var e5 = (t6) => (...e6) => ({ _$litDirective$: t6, values: e6 });
var i5 = class {
  constructor(t6) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t6, e6, i7) {
    this._$Ct = t6, this._$AM = e6, this._$Ci = i7;
  }
  _$AS(t6, e6) {
    return this.update(t6, e6);
  }
  update(t6, e6) {
    return this.render(...e6);
  }
};

// node_modules/lit-html/directive-helpers.js
var { I: t5 } = j;
var i6 = (o6) => o6;
var s4 = () => document.createComment("");
var v2 = (o6, n5, e6) => {
  const l3 = o6._$AA.parentNode, d3 = void 0 === n5 ? o6._$AB : n5._$AA;
  if (void 0 === e6) {
    const i7 = l3.insertBefore(s4(), d3), n6 = l3.insertBefore(s4(), d3);
    e6 = new t5(i7, n6, o6, o6.options);
  } else {
    const t6 = e6._$AB.nextSibling, n6 = e6._$AM, c5 = n6 !== o6;
    if (c5) {
      let t7;
      e6._$AQ?.(o6), e6._$AM = o6, void 0 !== e6._$AP && (t7 = o6._$AU) !== n6._$AU && e6._$AP(t7);
    }
    if (t6 !== d3 || c5) {
      let o7 = e6._$AA;
      for (; o7 !== t6; ) {
        const t7 = i6(o7).nextSibling;
        i6(l3).insertBefore(o7, d3), o7 = t7;
      }
    }
  }
  return e6;
};
var u3 = (o6, t6, i7 = o6) => (o6._$AI(t6, i7), o6);
var m2 = {};
var p3 = (o6, t6 = m2) => o6._$AH = t6;
var M2 = (o6) => o6._$AH;
var h3 = (o6) => {
  o6._$AR(), o6._$AA.remove();
};

// node_modules/lit-html/directives/repeat.js
var u4 = (e6, s5, t6) => {
  const r6 = /* @__PURE__ */ new Map();
  for (let l3 = s5; l3 <= t6; l3++) r6.set(e6[l3], l3);
  return r6;
};
var c4 = e5(class extends i5 {
  constructor(e6) {
    if (super(e6), e6.type !== t4.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(e6, s5, t6) {
    let r6;
    void 0 === t6 ? t6 = s5 : void 0 !== s5 && (r6 = s5);
    const l3 = [], o6 = [];
    let i7 = 0;
    for (const s6 of e6) l3[i7] = r6 ? r6(s6, i7) : i7, o6[i7] = t6(s6, i7), i7++;
    return { values: o6, keys: l3 };
  }
  render(e6, s5, t6) {
    return this.dt(e6, s5, t6).values;
  }
  update(s5, [t6, r6, c5]) {
    const d3 = M2(s5), { values: p4, keys: a3 } = this.dt(t6, r6, c5);
    if (!Array.isArray(d3)) return this.ut = a3, p4;
    const h4 = this.ut ?? (this.ut = []), v3 = [];
    let m3, y3, x2 = 0, j2 = d3.length - 1, k2 = 0, w2 = p4.length - 1;
    for (; x2 <= j2 && k2 <= w2; ) if (null === d3[x2]) x2++;
    else if (null === d3[j2]) j2--;
    else if (h4[x2] === a3[k2]) v3[k2] = u3(d3[x2], p4[k2]), x2++, k2++;
    else if (h4[j2] === a3[w2]) v3[w2] = u3(d3[j2], p4[w2]), j2--, w2--;
    else if (h4[x2] === a3[w2]) v3[w2] = u3(d3[x2], p4[w2]), v2(s5, v3[w2 + 1], d3[x2]), x2++, w2--;
    else if (h4[j2] === a3[k2]) v3[k2] = u3(d3[j2], p4[k2]), v2(s5, d3[x2], d3[j2]), j2--, k2++;
    else if (void 0 === m3 && (m3 = u4(a3, k2, w2), y3 = u4(h4, x2, j2)), m3.has(h4[x2])) if (m3.has(h4[j2])) {
      const e6 = y3.get(a3[k2]), t7 = void 0 !== e6 ? d3[e6] : null;
      if (null === t7) {
        const e7 = v2(s5, d3[x2]);
        u3(e7, p4[k2]), v3[k2] = e7;
      } else v3[k2] = u3(t7, p4[k2]), v2(s5, d3[x2], t7), d3[e6] = null;
      k2++;
    } else h3(d3[j2]), j2--;
    else h3(d3[x2]), x2++;
    for (; k2 <= w2; ) {
      const e6 = v2(s5, v3[w2 + 1]);
      u3(e6, p4[k2]), v3[k2++] = e6;
    }
    for (; x2 <= j2; ) {
      const e6 = d3[x2++];
      null !== e6 && h3(e6);
    }
    return this.ut = a3, p3(s5, v3), E;
  }
});

// src/const.ts
var CARD_VERSION = "2.0.1";
var DEFAULT_ICON = "mdi:home-thermometer-outline";
var LAYOUTS = ["rows", "tiles", "compact", "line"];
var CHART_ROWS = [0.5, 1, 2, 3];
var DEFAULT_CHART_ROWS = 1;
var CELSIUS = { temperature_min: 19, temperature_max: 23, trend_threshold: 0.2 };
var FAHRENHEIT = { temperature_min: 66, temperature_max: 73, trend_threshold: 0.4 };
var DEFAULT_HUMIDITY = { humidity_min: 30, humidity_max: 60 };
var DEFAULT_BATTERY_THRESHOLD = 20;
var HISTORY_HOURS = 24;
var REFETCH_MS = 5 * 6e4;
var MIN_SPAN = { celsius: 5, fahrenheit: 9, humidity: 25 };

// src/config.ts
var PARTS = ["summary", "trend", "min_max", "thermostat", "battery", "graph", "humidity_graph"];
function partsOf(config) {
  if (config.layout === "compact") return ["summary", "trend", "battery"];
  return PARTS.filter((part) => part !== "humidity_graph" || config.graph !== false);
}
var OWN_BOUNDS = ["temperature_min", "temperature_max", "humidity_min", "humidity_max"];
function editorDefaults(unit) {
  const base = unit === "\xB0F" ? FAHRENHEIT : CELSIUS;
  return {
    ...base,
    ...DEFAULT_HUMIDITY,
    battery_threshold: DEFAULT_BATTERY_THRESHOLD,
    layout: "rows",
    icon: DEFAULT_ICON,
    icon_color: true,
    columns: "auto",
    chart_rows: DEFAULT_CHART_ROWS,
    comfort: true
  };
}
function formData(config, unit) {
  const data = { ...editorDefaults(unit), ...config };
  data.columns = String(data.columns);
  data.chart_rows = String(data.chart_rows);
  data.shown = partsOf(config).filter((part) => config[part] !== false);
  return data;
}
function configFromForm(data, before, unit) {
  const { shown, ...rest } = data;
  const config = { ...rest, icon: rest.icon ?? "", items: before.items };
  if (Array.isArray(shown)) {
    for (const part of partsOf(before)) config[part] = shown.includes(part);
  }
  config.columns = config.columns === void 0 || config.columns === "auto" ? void 0 : Number(config.columns);
  config.chart_rows = Number(config.chart_rows ?? DEFAULT_CHART_ROWS);
  return tidyConfig(config, unit);
}
var empty = (value) => value === void 0 || value === null || String(value) === "";
function tidyConfig(value, unit) {
  const config = { ...value };
  const record = config;
  for (const [key, fallback] of Object.entries(editorDefaults(unit))) {
    if (record[key] === fallback) delete record[key];
  }
  for (const key of PARTS) {
    if (config[key] === true) delete config[key];
  }
  for (const key of Object.keys(record)) {
    if (record[key] == null || key !== "title" && key !== "icon" && empty(record[key])) delete record[key];
  }
  config.items = (config.items ?? []).filter((item) => item?.temperature).map((item) => {
    const kept = Object.fromEntries(Object.entries(item).filter(([, value2]) => !empty(value2)));
    if (kept.comfort === "card") delete kept.comfort;
    if (kept.comfort !== "own") for (const key of OWN_BOUNDS) delete kept[key];
    const { temperature, ...rest } = kept;
    return { temperature, ...rest };
  });
  if (!config.items.length) delete config.items;
  return config;
}

// src/editor-parts.ts
function helperOf(text, name, title = "") {
  const key = `editor.${name}_helper`;
  const helper = text(key);
  return helper === key ? void 0 : helper.replace("{title}", () => title);
}
function dropdown(name, values, text) {
  return {
    name,
    required: true,
    selector: { select: { mode: "dropdown", options: values.map((value) => ({ value, label: text(`editor.${name}_${value}`) })) } }
  };
}
function layoutField(layouts, text) {
  return dropdown("layout", layouts, text);
}
function shownField(offered, label) {
  return {
    name: "shown",
    selector: { select: { multiple: true, mode: "list", options: offered.map((value) => ({ value, label: label(value) })) } }
  };
}
var TYPING_MS = 350;
function typedOnly(after, before, texts) {
  const a3 = after ?? {};
  const b3 = before ?? {};
  const changed = [.../* @__PURE__ */ new Set([...Object.keys(a3), ...Object.keys(b3)])].filter((key) => JSON.stringify(a3[key]) !== JSON.stringify(b3[key]));
  return changed.length > 0 && changed.every((key) => texts.includes(key));
}
var Typing = class {
  constructor(host, send) {
    this.send = send;
    host.addEventListener("focusout", () => {
      if (this.pending !== void 0) this.now();
    });
  }
  /** A change made: a typed one waits, any other goes now. */
  changed(typed) {
    window.clearTimeout(this.pending);
    if (typed) this.pending = window.setTimeout(() => this.now(), TYPING_MS);
    else this.now();
  }
  now() {
    window.clearTimeout(this.pending);
    this.pending = void 0;
    this.send();
  }
};
function editorTools(index, count, texts, move, remove) {
  return b2`<button class="editor-act" title=${texts.up} ?disabled=${index === 0} @click=${() => move(-1)}>
            <ha-icon icon="mdi:arrow-up"></ha-icon>
        </button>
        <button class="editor-act" title=${texts.down} ?disabled=${index === count - 1} @click=${() => move(1)}>
            <ha-icon icon="mdi:arrow-down"></ha-icon>
        </button>
        <button class="editor-act" title=${texts.remove} @click=${remove}>
            <ha-icon icon="mdi:delete-outline"></ha-icon>
        </button>`;
}
function itemRow(item, nested) {
  return b2`<div class="editor-item ${item.open ? "open" : ""}">
            <button class="editor-pick" aria-expanded=${item.open ? "true" : "false"} @click=${item.toggle}>
                <span class="editor-icon"><ha-icon icon=${item.icon}></ha-icon></span>
                <span class="editor-text"><b>${item.title}</b>${item.sub ? b2`<small>${item.sub}</small>` : A}</span>
                ${nested ? A : b2`<ha-icon class="editor-chevron" icon="mdi:chevron-right"></ha-icon>`}
            </button>
            ${item.tools}
        </div>
        ${item.open ? b2`<div class="editor-item-form">${item.form()}</div>` : A}`;
}
function editorList(items, texts, add, options = {}) {
  const nested = options.nested ?? false;
  return b2`<div class="editor-list ${nested ? "nested" : ""}">
        <div class="editor-heading">${texts.heading}<span>${items.length}</span></div>
        ${items.length ? items.map((item) => itemRow(item, nested)) : b2`<div class="editor-none">${texts.none}</div>`}
        <button class="editor-add" aria-expanded=${options.adding === void 0 ? A : String(options.adding)} @click=${add}>
            <ha-icon icon=${options.adding ? "mdi:close" : "mdi:plus"}></ha-icon>${texts.add}
        </button>
        ${options.after ?? A}
    </div>`;
}
var editorListStyle = /* @__PURE__ */ (() => i`
    .editor-list {
        margin: 16px 0;
        --editor-panel: var(--secondary-background-color);
    }
    .editor-list.nested {
        margin: 12px 0 4px;
        --editor-panel: var(--card-background-color);
    }
    .editor-heading {
        display: flex;
        justify-content: space-between;
        font-weight: 500;
        margin-bottom: 6px;
    }
    .editor-heading span,
    .editor-none {
        color: var(--secondary-text-color);
        font-weight: 400;
    }
    .editor-item {
        display: flex;
        align-items: center;
        gap: 4px;
        border-radius: 8px;
    }
    .editor-item.open {
        background: var(--editor-panel);
        border-radius: 8px 8px 0 0;
    }
    .editor-pick,
    .editor-act,
    .editor-add {
        font: inherit;
        color: inherit;
        background: none;
        border: 0;
        cursor: pointer;
    }
    .editor-act:disabled {
        cursor: default;
        opacity: 0.35;
    }
    .editor-pick {
        flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 6px;
        text-align: left;
        border-radius: 8px;
    }
    .editor-list.nested .editor-pick {
        padding: 4px;
    }
    .editor-icon {
        flex: none;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        background: var(--editor-panel);
        color: var(--state-icon-color);
        --mdc-icon-size: 18px;
        line-height: 0;
    }
    .editor-text {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
    }
    .editor-text b {
        font-weight: 500;
    }
    .editor-text b,
    .editor-text small {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    .editor-text small {
        color: var(--secondary-text-color);
        font-size: 12px;
    }
    .editor-chevron {
        flex: none;
        color: var(--secondary-text-color);
        --mdc-icon-size: 20px;
        transition: transform var(--ha-animation-duration-normal, 250ms) ease;
    }
    .editor-item.open .editor-chevron {
        transform: rotate(90deg);
    }
    .editor-act {
        flex: none;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        color: var(--secondary-text-color);
        --mdc-icon-size: 20px;
    }
    .editor-item-form {
        background: var(--editor-panel);
        border-radius: 0 0 8px 8px;
        padding: 4px 12px 12px;
        margin-bottom: 6px;
    }
    .editor-list.nested .editor-item-form {
        padding: 4px 8px;
    }
    .editor-add {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        margin-top: 8px;
        padding: 6px 12px;
        border-radius: 999px;
        color: var(--primary-color);
        border: 1px solid color-mix(in srgb, var(--primary-color) 40%, transparent);
        --mdc-icon-size: 18px;
    }
    @media (hover: hover) {
        .editor-item:not(.open) .editor-pick:hover {
            background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
        }
        .editor-pick:hover .editor-chevron {
            color: var(--primary-text-color);
        }
        .editor-act:not(:disabled):hover {
            background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
            color: var(--primary-text-color);
        }
        .editor-add:hover {
            border-color: var(--secondary-text-color);
        }
    }
    @media (prefers-reduced-motion: reduce) {
        .editor-chevron {
            transition: none;
        }
    }
`)();

// src/format.ts
var formatters = /* @__PURE__ */ new Map();
function numberText(language, value, digits) {
  const key = `${language} ${digits}`;
  let formatter = formatters.get(key);
  if (!formatter) {
    formatter = new Intl.NumberFormat(language, { minimumFractionDigits: digits, maximumFractionDigits: digits });
    formatters.set(key, formatter);
  }
  return formatter.format(Number(value.toFixed(digits)) || 0);
}
var timeFormatters = /* @__PURE__ */ new Map();
function timeText(language, time, weekday) {
  const key = `${language} ${weekday}`;
  let formatter = timeFormatters.get(key);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(language, { ...weekday ? { weekday: "short" } : {}, hour: "numeric", minute: "2-digit" });
    timeFormatters.set(key, formatter);
  }
  return formatter.format(time);
}

// src/items.ts
var HOUR_MS = 36e5;
function numberOf(state) {
  if (!state) return null;
  const value = Number.parseFloat(state.state);
  return Number.isFinite(value) ? value : null;
}
function isFahrenheit(unit) {
  return unit === "\xB0F";
}
function temperatureSpan(unit) {
  return isFahrenheit(unit) ? MIN_SPAN.fahrenheit : MIN_SPAN.celsius;
}
function cardDefaults(config, unit) {
  const base = isFahrenheit(unit) ? FAHRENHEIT : CELSIUS;
  return {
    temperatureMin: config.temperature_min ?? base.temperature_min,
    temperatureMax: config.temperature_max ?? base.temperature_max,
    humidityMin: config.humidity_min ?? DEFAULT_HUMIDITY.humidity_min,
    humidityMax: config.humidity_max ?? DEFAULT_HUMIDITY.humidity_max,
    trendThreshold: config.trend_threshold ?? base.trend_threshold
  };
}
function rangeOf(config, item, unit) {
  if (config.comfort === false || item.comfort === "none") return void 0;
  const card = cardDefaults(config, unit);
  const own = item.comfort === "own" ? item : {};
  return {
    temperatureMin: own.temperature_min ?? card.temperatureMin,
    temperatureMax: own.temperature_max ?? card.temperatureMax,
    humidityMin: own.humidity_min ?? card.humidityMin,
    humidityMax: own.humidity_max ?? card.humidityMax
  };
}
function statusOf(temperature, humidity, range) {
  if (!range) return {};
  const status = {};
  if (temperature !== null && temperature < range.temperatureMin) status.temperature = "cold";
  if (temperature !== null && temperature > range.temperatureMax) status.temperature = "warm";
  if (humidity !== null && humidity < range.humidityMin) status.humidity = "dry";
  if (humidity !== null && humidity > range.humidityMax) status.humidity = "humid";
  return status;
}
function outside(item) {
  return Boolean(item.status.temperature || item.status.humidity);
}
function areaOf(hass, entity) {
  const entry = hass.entities?.[entity];
  if (entry?.area_id) return entry.area_id;
  const device = entry?.device_id ? hass.devices?.[entry.device_id] : void 0;
  return device?.area_id ?? void 0;
}
function deviceName(hass, state) {
  if (hass.formatEntityName && hass.entities?.[state.entity_id]?.device_id) return hass.formatEntityName(state, [{ type: "device" }]);
  return String(state.attributes.friendly_name ?? state.entity_id);
}
var deviceSensors = /* @__PURE__ */ new WeakMap();
function sensorsByDevice(entities) {
  let devices = deviceSensors.get(entities);
  if (!devices) {
    devices = /* @__PURE__ */ new Map();
    for (const entry of Object.values(entities)) {
      if (!entry?.device_id || !entry.entity_id.startsWith("sensor.")) continue;
      const sensors = devices.get(entry.device_id);
      if (sensors) sensors.push(entry.entity_id);
      else devices.set(entry.device_id, [entry.entity_id]);
    }
    deviceSensors.set(entities, devices);
  }
  return devices;
}
function batteryOf(hass, entity) {
  const device = hass.entities?.[entity]?.device_id;
  if (!device || !hass.entities) return void 0;
  for (const sensor of sensorsByDevice(hass.entities).get(device) ?? []) {
    const state = hass.states[sensor];
    if (state?.attributes.device_class !== "battery") continue;
    const level = numberOf(state);
    if (level !== null) return { entity: sensor, level };
  }
  return void 0;
}
function itemsOf(hass, config) {
  const seen = /* @__PURE__ */ new Set();
  const configured = (config.items ?? []).filter((item) => {
    if (!item?.temperature || seen.has(item.temperature)) return false;
    seen.add(item.temperature);
    return true;
  });
  const areaCounts = /* @__PURE__ */ new Map();
  for (const item of configured.filter((item2) => !item2.name)) {
    const area = areaOf(hass, item.temperature);
    if (area) areaCounts.set(area, (areaCounts.get(area) ?? 0) + 1);
  }
  return configured.map((item) => {
    const state = hass.states[item.temperature];
    const unit = String(state?.attributes.unit_of_measurement ?? "");
    const area = areaOf(hass, item.temperature);
    const areaName = area && areaCounts.get(area) === 1 ? hass.areas?.[area]?.name : void 0;
    const temperature = numberOf(state);
    const humidity = state && item.humidity ? numberOf(hass.states[item.humidity]) : null;
    const range = rangeOf(config, item, unit);
    const battery = batteryOf(hass, item.temperature);
    return {
      config: item,
      entity: item.temperature,
      name: item.name || areaName || (state ? deviceName(hass, state) : item.temperature),
      missing: !state,
      temperature,
      humidity,
      unit,
      range,
      status: statusOf(temperature, humidity, range),
      climate: item.climate ? hass.states[item.climate] : void 0,
      battery: battery?.level,
      batteryEntity: battery?.entity,
      group: item.group?.trim() ?? ""
    };
  });
}
function sensorsByUnit(items) {
  const groups = /* @__PURE__ */ new Map();
  for (const item of items) {
    if (item.missing) continue;
    const group = groups.get(item.unit) ?? [];
    for (const sensor of [item.entity, item.config.humidity]) if (sensor && !group.includes(sensor)) group.push(sensor);
    groups.set(item.unit, group);
  }
  return groups;
}
function rangeNow(items) {
  const reading = items.filter((item) => item.temperature !== null);
  const own = reading.filter((item) => item.range && item.config.comfort !== "own");
  const shown = own.length ? own : reading;
  if (!shown.length || shown.some((item) => item.unit !== shown[0].unit)) return void 0;
  const values = shown.map((item) => item.temperature);
  return { low: Math.min(...values), high: Math.max(...values), unit: shown[0].unit };
}
function groupsOf(items) {
  const groups = [];
  for (const item of items) {
    let group = groups.find((g2) => g2.name === item.group);
    if (!group) groups.push(group = { name: item.group, items: [] });
    group.items.push(item);
  }
  return groups.sort((a3, b3) => Number(Boolean(a3.name)) - Number(Boolean(b3.name)));
}
function batteryLow(config, item) {
  return config.battery !== false && item.battery !== void 0 && item.battery < (config.battery_threshold ?? DEFAULT_BATTERY_THRESHOLD);
}
function seriesFromStatistics(rows) {
  return rows.filter((row) => typeof row.mean === "number").map((row) => [row.start + 15e4, row.mean]);
}
function seriesFromHistory(rows) {
  return rows.map((row) => [row.lu * 1e3, Number.parseFloat(row.s)]).filter(([, value]) => Number.isFinite(value));
}
function extremes(series, rows, now, current) {
  const since = now - HISTORY_HOURS * HOUR_MS;
  const values = [
    ...series.filter(([time]) => time >= since).map(([, value]) => value),
    ...(rows ?? []).filter((row) => row.start >= since).flatMap((row) => [row.min, row.max]),
    current
  ].filter((value) => typeof value === "number");
  return values.length ? [Math.min(...values), Math.max(...values)] : void 0;
}
function trendOf(series, now, current, threshold) {
  if (current === null) return void 0;
  const then = series.filter(([time]) => time <= now - HOUR_MS).at(-1);
  if (!then || then[0] < now - 2 * HOUR_MS) return void 0;
  const change = current - then[1];
  if (change > threshold) return "up";
  if (change < -threshold) return "down";
  return "flat";
}
function bounds(values, span, limits) {
  let low = Math.min(...values);
  let high = Math.max(...values);
  if (high - low >= span) return [low, high];
  const [lowest, highest] = [low, high];
  const middle = (high + low) / 2;
  low = middle - span / 2;
  high = middle + span / 2;
  let shift = 0;
  if (limits && high > limits[1]) shift = -Math.min(high - limits[1], high - highest);
  else if (limits && low < limits[0]) shift = Math.min(limits[0] - low, lowest - low);
  return [low + shift, high + shift];
}
function shownSeries(series, now, current) {
  const since = now - HISTORY_HOURS * HOUR_MS;
  const shown = series.filter(([time]) => time >= since && time <= now);
  if (current !== null) shown.push([now, current]);
  return shown;
}
function drawnY(value, [low, high], height) {
  return height - 1 - (value - low) / (high - low) * (height - 2);
}
function points(series, now, current, span, width, height, limits) {
  const shown = shownSeries(series, now, current);
  if (shown.length < 2) return [];
  const since = now - HISTORY_HOURS * HOUR_MS;
  const range = bounds(
    shown.map(([, value]) => value),
    span,
    limits
  );
  return shown.map(([time, value]) => [(time - since) / (now - since) * width, drawnY(value, range, height)]);
}
function curveBounds(series, now, current, span, limits) {
  const shown = shownSeries(series, now, current);
  return shown.length < 2 ? void 0 : bounds(
    shown.map(([, value]) => value),
    span,
    limits
  );
}
function readingAt(series, now, current, span, at, height, limits) {
  const shown = shownSeries(series, now, current);
  if (shown.length < 2) return void 0;
  let [time, value] = shown[0];
  for (const [t6, v3] of shown) if (Math.abs(t6 - at) < Math.abs(time - at)) [time, value] = [t6, v3];
  const range = bounds(
    shown.map(([, v3]) => v3),
    span,
    limits
  );
  return { time, value, y: drawnY(value, range, height) };
}
function isSensor(hass, entity, deviceClass) {
  const state = hass.states[entity];
  const entry = hass.entities?.[entity];
  return entity.startsWith("sensor.") && state?.attributes.device_class === deviceClass && !entry?.hidden && !entry?.entity_category && state.state !== "unavailable";
}
function itemsFromAreas(hass, existing = []) {
  const deviceOf = (entity) => hass.entities?.[entity]?.device_id ?? entity;
  const devices = new Set(existing.map((item) => deviceOf(item.temperature)));
  const areas = Object.values(hass.areas ?? {}).filter((area) => area !== void 0).sort((a3, b3) => a3.name.localeCompare(b3.name));
  const sensors = Object.keys(hass.states).sort();
  const items = [];
  for (const area of areas) {
    const inArea = (deviceClass) => sensors.filter((e6) => isSensor(hass, e6, deviceClass) && areaOf(hass, e6) === area.area_id);
    const humidity = inArea("humidity");
    const found = inArea("temperature").map((temperature) => ({
      temperature,
      humidity: humidity.find((h4) => deviceOf(h4) === deviceOf(temperature))
    }));
    const withHumidity = found.filter((f3) => f3.humidity);
    const climates = Object.keys(hass.states).filter((e6) => e6.startsWith("climate.") && areaOf(hass, e6) === area.area_id);
    for (const f3 of withHumidity.length ? withHumidity : found) {
      if (devices.has(deviceOf(f3.temperature))) continue;
      devices.add(deviceOf(f3.temperature));
      items.push({
        temperature: f3.temperature,
        ...f3.humidity ? { humidity: f3.humidity } : {},
        ...climates.length === 1 ? { climate: climates[0] } : {}
      });
    }
  }
  return items;
}

// src/localize/languages/en.json
var en_default = {
  common: {
    name: "Climate overview card",
    description: "Many temperature and humidity sensors at once, with their trend, last 24 hours and a comfort range",
    title: "Climate",
    invalid_configuration: "Invalid configuration",
    invalid_height: "Invalid height. It must be a number of pixels, at least {min}.",
    no_items: "Add the sensors in the card's settings",
    unavailable: "Unavailable",
    summary_outside_one: "{count} outside the comfort range",
    summary_outside_other: "{count} outside the comfort range",
    summary_ok: "All within the comfort range",
    battery_low: "Battery {level} %",
    warm: "Temperature above the comfort range",
    cold: "Temperature below the comfort range",
    dry: "Humidity below the comfort range",
    humid: "Humidity above the comfort range",
    trend_up: "Rising",
    trend_down: "Falling",
    trend_flat: "Steady",
    removed_options: "These options are no longer in use, {options}. Remove them.",
    invalid_layout: "Invalid layout. It must be rows, tiles, compact or line.",
    invalid_icon_color: "Invalid icon_color. It must be true or false.",
    invalid_chart_rows: "Invalid chart_rows. It must be 0.5, 1, 2 or 3.",
    invalid_rows: "Invalid rows. It must be a whole number of at least {min}.",
    missing: "Sensor not found",
    humidity: "Humidity",
    outside: "{count} outside",
    inside: "Comfortable",
    over_limit: "{value}, upper limit {limit}",
    under_limit: "{value}, lower limit {limit}"
  },
  editor: {
    title: "Title",
    title_helper: "Left empty, the title shown is {title}. If a space is set as its content, the title is hidden. With no title, no icon and no number outside the range the whole header is hidden.",
    layout: "Layout",
    layout_rows: "List",
    layout_tiles: "Tiles",
    layout_compact: "Compact",
    columns: "Columns",
    columns_auto: "As many as fit",
    items: "Sensors",
    items_none: "No sensors yet",
    item_add: "Add a temperature sensor",
    fill: "Fill in from areas",
    item_up: "Move up",
    item_down: "Move down",
    item_remove: "Remove",
    item_temperature: "Temperature sensor",
    item_humidity: "Humidity sensor",
    item_name: "Name",
    item_name_default: "Shown as {name} when left empty",
    item_climate: "Thermostat",
    item_climate_helper: "Its mode and target are shown with the sensor",
    item_group: "Group",
    item_group_helper: "Sensors in the same group are shown together",
    item_comfort: "Comfort range",
    item_comfort_card: "The card's",
    item_comfort_own: "Its own",
    item_comfort_none: "None",
    item_temperature_min: "Lowest comfortable temperature",
    item_temperature_max: "Highest comfortable temperature",
    item_humidity_min: "Lowest comfortable humidity",
    item_humidity_max: "Highest comfortable humidity",
    item_temperature_min_helper: "Left empty, the card's is used",
    item_temperature_max_helper: "Left empty, the card's is used",
    item_humidity_min_helper: "Left empty, the card's is used",
    item_humidity_max_helper: "Left empty, the card's is used",
    trend_threshold: "Trend threshold",
    trend_threshold_helper: "How much the temperature must change in an hour before the arrow shows it rising or falling",
    battery_threshold: "Battery warning below",
    comfort_section: "Comfort range",
    comfort: "Use a comfort range",
    comfort_helper: "A sensor outside the range is highlighted",
    temperature_min: "Lowest comfortable temperature",
    temperature_max: "Highest comfortable temperature",
    humidity_min: "Lowest comfortable humidity",
    humidity_max: "Highest comfortable humidity",
    icon: "Icon",
    icon_helper: "Left empty, no icon is shown",
    icon_color: "Colour the icon by state",
    layout_line: "Line",
    chart_rows: "Height of the graph, in rows",
    chart_rows_0_5: "Half a row, without a scale",
    chart_rows_1: "1",
    chart_rows_2: "2",
    chart_rows_3: "3",
    shown: "Details shown",
    part_summary: "Number outside the range in the title",
    part_trend: "Trend arrow",
    part_min_max: "Lowest and highest of the last 24 hours",
    part_thermostat: "Thermostat",
    part_battery: "Low battery warning",
    part_graph: "Graph of the last 24 hours",
    part_humidity_graph: "Humidity in the graph"
  }
};

// src/localize/languages/fi.json
var fi_default = {
  common: {
    name: "Olosuhdekatsaus-kortti",
    description: "Monta l\xE4mp\xF6tila- ja kosteusanturia kerralla, niiden suunta, viimeiset 24 tuntia ja mukavuusalue",
    title: "Olosuhteet",
    invalid_configuration: "Virheelliset asetukset",
    invalid_height: "Virheellinen height. Sen on oltava luku pikselein\xE4, v\xE4hint\xE4\xE4n {min}.",
    no_items: "Lis\xE4\xE4 anturit kortin asetuksista",
    unavailable: "Ei saatavilla",
    summary_outside_one: "{count} kohde mukavuusalueen ulkopuolella",
    summary_outside_other: "{count} kohdetta mukavuusalueen ulkopuolella",
    summary_ok: "Kaikki mukavuusalueella",
    battery_low: "Paristo {level} %",
    warm: "L\xE4mp\xF6 mukavuusalueen yl\xE4puolella",
    cold: "L\xE4mp\xF6 mukavuusalueen alapuolella",
    dry: "Kosteus mukavuusalueen alapuolella",
    humid: "Kosteus mukavuusalueen yl\xE4puolella",
    trend_up: "Nousee",
    trend_down: "Laskee",
    trend_flat: "Tasainen",
    removed_options: "N\xE4m\xE4 asetukset eiv\xE4t ole en\xE4\xE4 k\xE4yt\xF6ss\xE4, {options}. Poista ne.",
    invalid_layout: "Virheellinen layout. Sen on oltava rows, tiles, compact tai line.",
    invalid_icon_color: "Virheellinen icon_color. Sen on oltava true tai false.",
    invalid_chart_rows: "Virheellinen chart_rows. Sen on oltava 0.5, 1, 2 tai 3.",
    invalid_rows: "Virheellinen rows. Sen on oltava kokonaisluku, v\xE4hint\xE4\xE4n {min}.",
    missing: "Anturia ei l\xF6ydy",
    humidity: "Kosteus",
    outside: "{count} poikkeaa",
    inside: "Mukavuusalueella",
    over_limit: "{value}, yl\xE4raja {limit}",
    under_limit: "{value}, alaraja {limit}"
  },
  editor: {
    title: "Otsikko",
    title_helper: "Tyhj\xE4ksi j\xE4tettyn\xE4 otsikkona n\xE4ytet\xE4\xE4n {title}. Jos sis\xE4ll\xF6ksi asetetaan v\xE4lily\xF6nti, otsikko piilotetaan. Ilman otsikkoa, kuvaketta ja poikkeavien m\xE4\xE4r\xE4\xE4 koko otsikkorivi piilotetaan.",
    layout: "Asettelu",
    layout_rows: "Lista",
    layout_tiles: "Laatat",
    layout_compact: "Tiivis",
    columns: "Sarakkeet",
    columns_auto: "Niin monta kuin mahtuu",
    items: "Anturit",
    items_none: "Ei viel\xE4 antureita",
    item_add: "Lis\xE4\xE4 l\xE4mp\xF6tila-anturi",
    fill: "T\xE4yt\xE4 alueista",
    item_up: "Siirr\xE4 yl\xF6s",
    item_down: "Siirr\xE4 alas",
    item_remove: "Poista",
    item_temperature: "L\xE4mp\xF6tila-anturi",
    item_humidity: "Kosteusanturi",
    item_name: "Nimi",
    item_name_default: "Tyhj\xE4n\xE4 n\xE4ytet\xE4\xE4n {name}",
    item_climate: "Termostaatti",
    item_climate_helper: "Sen tila ja tavoitel\xE4mp\xF6tila n\xE4ytet\xE4\xE4n anturin kohdalla",
    item_group: "Ryhm\xE4",
    item_group_helper: "Saman ryhm\xE4n anturit n\xE4ytet\xE4\xE4n yhdess\xE4",
    item_comfort: "Mukavuusalue",
    item_comfort_card: "Kortin",
    item_comfort_own: "Oma",
    item_comfort_none: "Ei mit\xE4\xE4n",
    item_temperature_min: "Alin mukava l\xE4mp\xF6tila",
    item_temperature_max: "Ylin mukava l\xE4mp\xF6tila",
    item_humidity_min: "Alin mukava kosteus",
    item_humidity_max: "Ylin mukava kosteus",
    item_temperature_min_helper: "Tyhj\xE4n\xE4 k\xE4ytet\xE4\xE4n kortin rajaa",
    item_temperature_max_helper: "Tyhj\xE4n\xE4 k\xE4ytet\xE4\xE4n kortin rajaa",
    item_humidity_min_helper: "Tyhj\xE4n\xE4 k\xE4ytet\xE4\xE4n kortin rajaa",
    item_humidity_max_helper: "Tyhj\xE4n\xE4 k\xE4ytet\xE4\xE4n kortin rajaa",
    trend_threshold: "Trendin kynnys",
    trend_threshold_helper: "Kuinka paljon l\xE4mp\xF6tilan on muututtava tunnissa, jotta nuoli n\xE4ytt\xE4\xE4 sen nousevan tai laskevan",
    battery_threshold: "Paristovaroituksen raja",
    comfort_section: "Mukavuusalue",
    comfort: "K\xE4yt\xE4 mukavuusaluetta",
    comfort_helper: "Alueen ulkopuolella oleva anturi korostetaan",
    temperature_min: "Alin mukava l\xE4mp\xF6tila",
    temperature_max: "Ylin mukava l\xE4mp\xF6tila",
    humidity_min: "Alin mukava kosteus",
    humidity_max: "Ylin mukava kosteus",
    icon: "Kuvake",
    icon_helper: "Tyhj\xE4ksi j\xE4tettyn\xE4 kuvaketta ei n\xE4ytet\xE4",
    icon_color: "V\xE4rit\xE4 kuvake tilan mukaan",
    layout_line: "Rivi",
    chart_rows: "Kuvaajan korkeus rivein\xE4",
    chart_rows_0_5: "Puoli rivi\xE4, ilman asteikkoa",
    chart_rows_1: "1",
    chart_rows_2: "2",
    chart_rows_3: "3",
    shown: "N\xE4ytett\xE4v\xE4t tiedot",
    part_summary: "Poikkeavien m\xE4\xE4r\xE4 otsikossa",
    part_trend: "Trendinuoli",
    part_min_max: "Viimeisen 24 tunnin alin ja ylin",
    part_thermostat: "Termostaatti",
    part_battery: "Paristovaroitus",
    part_graph: "Viimeisen 24 tunnin kuvaaja",
    part_humidity_graph: "Kosteus kuvaajassa"
  }
};

// src/localize/localize.ts
var FILES = { "./languages/en.json": en_default, "./languages/fi.json": fi_default };
var LANGUAGES = Object.fromEntries(
  Object.entries(FILES).map(([path, table]) => [path.replace(/^.*\/|\.json$/g, "").toLowerCase(), table])
);
var LANGUAGE_CODES = Object.keys(LANGUAGES).sort();
function translate(language, key) {
  for (const code of languageCodes(language)) {
    const text = read(LANGUAGES[code], key);
    if (text !== void 0) {
      return text;
    }
  }
  return read(LANGUAGES.en, key) ?? key;
}
function languageCodes(language) {
  const tag = (language ?? "en").trim().toLowerCase().replace(/_/g, "-");
  const base = tag.split("-")[0];
  return tag === base ? [base] : [tag, base];
}
function read(table, key) {
  let value = table;
  for (const part of key.split(".")) {
    if (value === null || typeof value !== "object") {
      return void 0;
    }
    value = value[part];
  }
  return typeof value === "string" ? value : void 0;
}
function browserLanguage() {
  return document.documentElement.lang || navigator.language || "en";
}

// src/list-size.ts
var ROW_PX = 56;
var ROW_GAP_PX = 8;
var REMOVED_OPTIONS = ["height_mode", "max_height", "row_step", "scroll_indicator"];
function removedOptions(config) {
  return REMOVED_OPTIONS.filter((name) => name in config);
}
function rowsHeight(rows) {
  return rows * (ROW_PX + ROW_GAP_PX) - ROW_GAP_PX;
}
function rowsOf(height) {
  return Math.max(1, Math.ceil((height + ROW_GAP_PX) / (ROW_PX + ROW_GAP_PX)));
}
function validRows(config, minRows2) {
  const rows = config.rows;
  return rows === void 0 || rows === null || Number.isInteger(rows) && rows >= minRows2;
}
function validHeight(config, minRows2) {
  const height = config.height;
  return height === void 0 || height === null || typeof height === "number" && height >= rowsHeight(minRows2);
}
function layoutRows(config) {
  return config.grid_options ? config.grid_options.rows : config.layout_options?.grid_rows;
}
function wholeRows(height) {
  return rowsHeight(rowsOf(height));
}
function ownHeight(config) {
  if (typeof config.rows === "number") {
    return rowsHeight(config.rows);
  }
  return typeof config.height === "number" ? config.height : void 0;
}
function gridRows(config) {
  const height = ownHeight(config);
  return height === void 0 ? void 0 : rowsOf(height);
}
function heightStyle(config, layout) {
  if (layout === "grid" && typeof layoutRows(config) === "number") {
    return "height: 100%";
  }
  const height = ownHeight(config);
  return height === void 0 ? "" : `height: ${height}px`;
}

// src/size.ts
var CHART_PX = { 0.5: 28, 1: 56, 2: 120, 3: 184 };
var FRAME_PX = 34;
var HEADER_PX = 40;
var ROW_PX2 = 46;
var CHIP_PX = 62;
var TILE_PX = { padding: 8, name: 16, temperature: 32, humidity: 18, detail: 15, curveGap: 7 };
var blank = (text) => !text.trim();
function chartRowsOf(config) {
  return config.chart_rows ?? DEFAULT_CHART_ROWS;
}
function iconOf(config) {
  return config.icon ?? DEFAULT_ICON;
}
function hasHeader(config) {
  const counts = config.comfort !== false && config.summary !== false && (config.items ?? []).some((item) => item.comfort !== "none");
  return config.title == null || !blank(config.title) || iconOf(config) !== "" || counts;
}
function tileHeight(config) {
  const items = config.items ?? [];
  const named = !items.length || items.some((item) => !item.name || !blank(item.name));
  const thermostat = config.thermostat !== false && items.some((item) => item.climate);
  return TILE_PX.padding + (named ? TILE_PX.name : 0) + TILE_PX.temperature + (items.some((item) => item.humidity) ? TILE_PX.humidity : 0) + (Number(config.min_max !== false) + Number(thermostat)) * TILE_PX.detail + (config.graph !== false ? TILE_PX.curveGap + CHART_PX[chartRowsOf(config)] : TILE_PX.padding);
}
function minRows(config) {
  const layout = config.layout ?? "rows";
  if (layout === "line") return 1;
  const item = layout === "rows" ? ROW_PX2 : layout === "compact" ? CHIP_PX : tileHeight(config);
  return Math.ceil((FRAME_PX + (hasHeader(config) ? HEADER_PX : 0) + item + 8) / 64);
}
function gridOptions(config) {
  const layout = config.layout ?? "rows";
  if (layout === "line") return { columns: 12, min_columns: 6, max_columns: 12, rows: 1, min_rows: 1, max_rows: 1 };
  const rows = gridRows(config);
  return {
    columns: 12,
    min_columns: layout === "rows" ? 12 : 6,
    max_columns: 12,
    min_rows: minRows(config),
    ...rows === void 0 ? {} : { rows }
  };
}
var SQUEEZE_PX = { rows: 6, compact: 4, tiles: 4 };
var SLACK_PX = 0.01;
var DRAWN_PX = 1 / 8;
function steadyHeight(content, last, lines) {
  return content < last && last - content <= lines * DRAWN_PX ? last : content;
}
function lineShare(spare, lines, layout) {
  if (!lines || Math.abs(spare) <= SLACK_PX) return 0;
  if (spare > 0) return Math.floor(spare / lines * 32) / 32;
  const share = Math.ceil(-spare / lines * 32) / 32;
  return share <= SQUEEZE_PX[layout] ? -share : 0;
}

// src/editor.ts
var TEMPERATURE = { domain: "sensor", device_class: "temperature" };
var HUMIDITY = { domain: "sensor", device_class: "humidity" };
var BOUNDS = ["temperature_min", "temperature_max", "humidity_min", "humidity_max"];
var TYPED = ["title", "trend_threshold", "battery_threshold", ...BOUNDS];
var ITEM_TYPED = ["name", "group", ...BOUNDS];
var bound = (name, unit) => ({ name, selector: { number: { mode: "box", step: 0.5, unit_of_measurement: unit } } });
var bounds2 = (unit) => [
  bound("temperature_min", unit),
  bound("temperature_max", unit),
  bound("humidity_min", "%"),
  bound("humidity_max", "%")
];
function itemSchema(item, unit, text) {
  return [
    { name: "temperature", required: true, selector: { entity: { filter: TEMPERATURE } } },
    { name: "humidity", selector: { entity: { filter: HUMIDITY } } },
    { name: "name", selector: { text: {} } },
    { name: "climate", selector: { entity: { filter: { domain: "climate" } } } },
    { name: "group", selector: { text: {} } },
    dropdown("comfort", ["card", "own", "none"], (key) => text(key.replace("editor.comfort_", "editor.item_comfort_"))),
    ...item.comfort === "own" ? bounds2(unit) : []
  ];
}
function topSchema(config, text) {
  return [
    layoutField(LAYOUTS, text),
    { name: "title", selector: { text: {} } },
    { name: "icon", selector: { icon: {} } },
    ...iconOf(config) ? [{ name: "icon_color", selector: { boolean: {} } }] : []
  ];
}
function restSchema(config, unit, text) {
  const parts = partsOf(config);
  const shows = (part) => parts.includes(part) && config[part] !== false;
  const tiles = config.layout === "tiles";
  return [
    ...tiles ? [
      {
        name: "columns",
        required: true,
        selector: {
          select: {
            mode: "dropdown",
            options: ["auto", "1", "2", "3", "4", "5", "6"].map((value) => ({
              value,
              label: value === "auto" ? text("editor.columns_auto") : value
            }))
          }
        }
      }
    ] : [],
    shownField(parts, (part) => text(`editor.part_${part}`)),
    ...shows("trend") ? [{ name: "trend_threshold", selector: { number: { min: 0, mode: "box", step: 0.1, unit_of_measurement: `${unit}/h` } } }] : [],
    ...shows("battery") ? [{ name: "battery_threshold", selector: { number: { min: 0, max: 100, mode: "box", unit_of_measurement: "%" } } }] : [],
    ...tiles && shows("graph") ? [dropdown("chart_rows", CHART_ROWS.map(String), (key) => text(key.replace(".5", "_5")))] : [],
    {
      type: "expandable",
      name: "comfort_section",
      flatten: true,
      schema: [{ name: "comfort", selector: { boolean: {} } }, ...config.comfort !== false ? bounds2(unit) : []]
    }
  ];
}
var ClimateOverviewCardEditor = class extends i4 {
  constructor() {
    super(...arguments);
    this.config = { type: "custom:climate-overview-card" };
    this.adding = false;
    this.typing = new Typing(this, () => this.send());
    this.fill = () => {
      const items = this.config.items ?? [];
      this.commit({ ...this.config, items: [...items, ...itemsFromAreas(this.hass, items)] });
    };
    this.text = (key) => translate(this.language(), key);
  }
  setConfig(config) {
    this.config = { ...config };
  }
  /** The unit of the first item's temperature, which the card's defaults and the editor's fields follow. */
  unit() {
    const first = this.config.items?.find((item) => this.hass?.states[item.temperature]);
    const unit = first ? this.hass.states[first.temperature].attributes.unit_of_measurement : this.hass?.config?.unit_system?.temperature;
    return typeof unit === "string" ? unit : "\xB0C";
  }
  render() {
    if (!this.hass) return A;
    const unit = this.unit();
    const data = formData(this.config, unit);
    const form = (entries) => b2`<ha-form
                .hass=${this.hass}
                .data=${data}
                .schema=${entries}
                .computeLabel=${(entry) => this.text(`editor.${entry.name}`)}
                .computeHelper=${(entry) => this.helper(entry.name)}
                @value-changed=${this.valueChanged}
            ></ha-form>`;
    return b2`${form(topSchema(this.config, this.text))} ${this.items()} ${form(restSchema(this.config, unit, this.text))}`;
  }
  /** The items in their order, each opening its own settings under it, with buttons to move and remove it. */
  items() {
    const hass = this.hass;
    const items = this.config.items ?? [];
    const shown = itemsOf(hass, this.config);
    const tools = { up: this.text("editor.item_up"), down: this.text("editor.item_down"), remove: this.text("editor.item_remove") };
    return editorList(
      items.map((item, index) => {
        const found = shown.find((s5) => s5.entity === item.temperature);
        return {
          icon: "mdi:thermometer",
          title: found?.name ?? item.temperature,
          sub: [this.reading(found), item.group].filter(Boolean).join(" \xB7 "),
          open: this.open === index,
          toggle: () => this.open = this.open === index ? void 0 : index,
          tools: editorTools(
            index,
            items.length,
            tools,
            (by) => this.move(index, by),
            () => this.removeItem(index)
          ),
          form: () => this.itemForm(item, index, found?.name)
        };
      }),
      { heading: this.text("editor.items"), none: this.text("editor.items_none"), add: this.text("editor.item_add") },
      () => this.adding = !this.adding,
      {
        adding: this.adding,
        after: b2`${this.adding ? b2`<ha-form
                                  .hass=${hass}
                                  .data=${{}}
                                  .schema=${[{ name: "add", selector: { entity: { filter: TEMPERATURE } } }]}
                                  .computeLabel=${() => this.text("editor.item_temperature")}
                                  @value-changed=${(event) => this.add(event.detail.value.add)}
                              ></ha-form>` : A}<button class="editor-add" @click=${this.fill}>
                        <ha-icon icon="mdi:home-search-outline"></ha-icon>${this.text("editor.fill")}
                    </button>`
      }
    );
  }
  reading(item) {
    if (!item || item.missing) return this.text("common.missing");
    const number = (value, digits) => numberText(this.language(), value, digits);
    return [
      item.temperature === null ? this.text("common.unavailable") : `${number(item.temperature, 1)} ${item.unit}`,
      item.humidity === null ? "" : `${number(item.humidity, 0)} %`
    ].filter(Boolean).join(" \xB7 ");
  }
  itemForm(item, index, shown) {
    return b2`<ha-form
            .hass=${this.hass}
            .data=${{ comfort: "card", ...item }}
            .schema=${itemSchema(item, this.unit(), this.text)}
            .computeLabel=${(entry) => this.text(`editor.item_${entry.name}`)}
            .computeHelper=${(entry) => entry.name === "name" && !item.name && shown ? this.text("editor.item_name_default").replace("{name}", shown) : this.helper(`item_${entry.name}`)}
            @value-changed=${(event) => this.setItem(event, index)}
        ></ha-form>`;
  }
  setItem(event, index) {
    event.stopPropagation();
    const items = [...this.config.items ?? []];
    const before = items[index];
    items[index] = event.detail.value;
    this.commit({ ...this.config, items }, typedOnly(event.detail.value, { comfort: "card", ...before }, ITEM_TYPED));
  }
  move(index, by) {
    const items = [...this.config.items ?? []];
    const [item] = items.splice(index, 1);
    items.splice(index + by, 0, item);
    if (this.open === index) this.open = index + by;
    else if (this.open === index + by) this.open = index;
    this.commit({ ...this.config, items });
  }
  removeItem(index) {
    const items = (this.config.items ?? []).filter((_2, i7) => i7 !== index);
    if (this.open === index) this.open = void 0;
    else if (this.open !== void 0 && this.open > index) this.open -= 1;
    this.commit({ ...this.config, items });
  }
  add(entity) {
    if (!entity) return;
    this.adding = false;
    const items = this.config.items ?? [];
    if (items.some((item) => item.temperature === entity)) return;
    this.commit({ ...this.config, items: [...items, { temperature: entity }] });
  }
  valueChanged(event) {
    event.stopPropagation();
    const unit = this.unit();
    const typed = typedOnly(event.detail.value, formData(this.config, unit), TYPED);
    this.commit(configFromForm(event.detail.value, this.config, unit), typed);
  }
  /** Tidies a configuration and hands it to Home Assistant, a typed change once typing pauses. */
  commit(value, typed = false) {
    this.config = tidyConfig(value, this.unit());
    this.typing.changed(typed);
  }
  send() {
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this.config }, bubbles: true, composed: true }));
  }
  helper(name) {
    return helperOf(this.text, name, this.text("common.title"));
  }
  language() {
    return this.hass?.locale?.language ?? this.hass?.language ?? browserLanguage();
  }
};
ClimateOverviewCardEditor.styles = editorListStyle;
__decorateClass([
  n4({ attribute: false })
], ClimateOverviewCardEditor.prototype, "hass", 2);
__decorateClass([
  r5()
], ClimateOverviewCardEditor.prototype, "config", 2);
__decorateClass([
  r5()
], ClimateOverviewCardEditor.prototype, "open", 2);
__decorateClass([
  r5()
], ClimateOverviewCardEditor.prototype, "adding", 2);
ClimateOverviewCardEditor = __decorateClass([
  t3("climate-overview-card-editor")
], ClimateOverviewCardEditor);

// src/fade.ts
var fadeStyles = i`
    .fades {
        --fade-length: min(24px, 25%);
        scroll-padding-block: calc(var(--fade-top-offset, 0px) + var(--fade-length, 24px)) var(--fade-length, 24px);
    }

    .fade-top {
        mask-image:
            linear-gradient(
                to bottom,
                #000 var(--fade-top-offset, 0px),
                transparent var(--fade-top-offset, 0px),
                #000 calc(var(--fade-top-offset, 0px) + var(--fade-length, 24px))
            ),
            linear-gradient(#000, #000);
    }

    .fade-bottom {
        mask-image: linear-gradient(to top, transparent, #000 var(--fade-length, 24px)), linear-gradient(#000, #000);
    }

    .fade-top.fade-bottom {
        mask-image:
            linear-gradient(
                to bottom,
                #000 var(--fade-top-offset, 0px),
                transparent var(--fade-top-offset, 0px),
                #000 calc(var(--fade-top-offset, 0px) + var(--fade-length, 24px)),
                #000 calc(100% - var(--fade-length, 24px)),
                transparent
            ),
            linear-gradient(#000, #000);
    }

    /*
     * The fade stops short of the part's own scrollbar, which a second layer keeps whole. --look-bar is what the bar
     * takes, from look.ts, and nothing in a card without it.
     */
    .fade-top,
    .fade-bottom {
        mask-size:
            calc(100% - var(--look-bar, 0px)) 100%,
            var(--look-bar, 0px) 100%;
        mask-position:
            0 0,
            100% 0;
        mask-repeat: no-repeat;
    }

    /* Over the card's own scrollbar style, whatever its selector. */
    .scroll-hidden {
        scrollbar-width: none !important;
    }

    .scroll-hidden::-webkit-scrollbar {
        display: none;
    }
`;
function markFade(part) {
  const hidden = part.scrollHeight - part.clientHeight;
  part.classList.toggle("fade-top", hidden > 1 && part.scrollTop > 1);
  part.classList.toggle("fade-bottom", hidden > 1 && hidden - part.scrollTop > 1);
}
var onScroll = (event) => markFade(event.currentTarget);
var ScrollFade = class {
  constructor(host, parts, hidesBar = () => false) {
    this.host = host;
    this.parts = parts;
    this.hidesBar = hidesBar;
    /** Each followed part with the children whose size it watches. */
    this.followed = /* @__PURE__ */ new Map();
    this.resized = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver((entries) => {
      for (const { target } of entries) {
        const part = this.followed.has(target) ? target : target.parentElement;
        if (part && this.followed.has(part)) {
          markFade(part);
        }
      }
    });
    host.addController(this);
  }
  hostConnected() {
    if (this.host.hasUpdated) {
      this.follow();
    }
  }
  hostUpdated() {
    if (this.host.isConnected) {
      this.follow();
    }
  }
  hostDisconnected() {
    for (const part of [...this.followed.keys()]) {
      this.forget(part);
    }
  }
  follow() {
    const hidesBar = this.hidesBar();
    const now = new Set(this.parts());
    for (const part of [...this.followed.keys()]) {
      if (!now.has(part)) {
        this.forget(part);
      }
    }
    for (const part of now) {
      if (!this.followed.has(part)) {
        part.addEventListener("scroll", onScroll, { passive: true });
        this.resized?.observe(part);
      }
      part.classList.add("fades");
      part.classList.toggle("scroll-hidden", hidesBar);
      const before = this.followed.get(part) ?? [];
      const children = [...part.children];
      before.filter((child) => !children.includes(child)).forEach((child) => this.resized?.unobserve(child));
      children.filter((child) => !before.includes(child)).forEach((child) => this.resized?.observe(child));
      this.followed.set(part, children);
      markFade(part);
    }
  }
  forget(part) {
    this.followed.get(part)?.forEach((child) => this.resized?.unobserve(child));
    this.followed.delete(part);
    part.removeEventListener("scroll", onScroll);
    this.resized?.unobserve(part);
    part.classList.remove("fades", "fade-top", "fade-bottom", "scroll-hidden");
  }
};

// src/look.ts
var lookHeader = /* @__PURE__ */ (() => i`
    .look-header {
        flex: none;
        display: flex;
        align-items: center;
        gap: 8px;
        height: 32px;
        min-width: 0;
    }

    .look-title {
        flex: 1 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 20px;
        line-height: 24px;
        font-weight: 400;
        color: var(--primary-text-color);
    }

    /* Flex boxes without a line height: an inline icon's line box sits it below the disc's centre. */
    .look-disc {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 0;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--look-state, var(--secondary-text-color)) 16%, transparent);
        color: var(--look-state, var(--state-icon-color, var(--secondary-text-color)));
        --mdc-icon-size: 20px;
    }

    .look-disc ha-icon {
        display: flex;
    }

    /* The title's 24 px line ends 4 px above the row's end, so this line starts 2 px under it. */
    .look-sub {
        flex: none;
        min-width: 0;
        margin-top: -2px;
        font-size: 12px;
        line-height: 16px;
        color: var(--secondary-text-color);
    }

    /* Indented to the title: the disc and the gap. */
    .look-header:has(.look-disc) + .look-sub {
        padding-inline-start: 40px;
    }
`)();
var lookScroll = /* @__PURE__ */ (() => i`
    .look-scroll {
        overflow-y: auto;
        scrollbar-gutter: stable;
        scrollbar-color: auto;
        --look-before-bar: max(4px, (var(--look-pad, 16px) - var(--look-bar, 0px)) / 2);
        margin-inline-end: calc(-1 * (var(--look-before-bar) + var(--look-bar, 0px)));
        padding-inline-end: var(--look-before-bar);
    }

    .look-scroll::-webkit-scrollbar {
        width: 4px;
    }

    .look-scroll::-webkit-scrollbar-thumb {
        border-radius: 999px;
        background: color-mix(in srgb, var(--secondary-text-color) 45%, transparent);
    }

    .look-scroll::-webkit-scrollbar-thumb:hover {
        background: var(--secondary-text-color);
    }

    /* While a fold slides, set by the card on an ancestor, the thumb would change size on every frame. */
    .look-sliding .look-scroll::-webkit-scrollbar-thumb {
        background: transparent;
    }

    @supports not selector(::-webkit-scrollbar) {
        .look-scroll {
            scrollbar-width: thin;
            scrollbar-color: color-mix(in srgb, var(--secondary-text-color) 45%, transparent) transparent;
        }
    }
`)();
function markBar(host, scroller) {
  host.style.setProperty("--look-bar", `${scroller ? scroller.offsetWidth - scroller.clientWidth : 0}px`);
}
var lookLine = /* @__PURE__ */ (() => i`
    .look-line {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 10px;
        box-sizing: border-box;
        height: 56px;
        padding: 12px;
    }

    /* A line inside a card of 56 px, rather than the card itself, has what the card's border leaves, or it runs past the
       card's inside and its content sits below the middle. A panel view and some themes set the border's width to a 0
       without a unit, which makes the sum invalid, so the least height fills the card where a line has no disc. */
    .look-line.look-line-inset {
        height: calc(56px - 2 * var(--ha-card-border-width, 1px));
        min-height: min(56px, 100%);
    }

    .look-line-main {
        flex: 0 1 auto;
        min-width: 0;
        font-size: 16px;
        line-height: 24px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    /* Its basis is 0, so the main text has the first claim on the room. The words and the icons lie in one cell, the
       hidden one keeping its width, so each can be measured whichever is shown. */
    .look-line-rest {
        flex: 1 1 0;
        min-width: 0;
        display: grid;
        justify-items: end;
        font-size: 13px;
        line-height: 20px;
        color: var(--secondary-text-color);
    }

    .look-rest-long,
    .look-rest-short {
        grid-area: 1 / 1;
        max-width: 100%;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .look-rest-short {
        display: flex;
        align-items: center;
        gap: 10px;
        visibility: hidden;
    }

    .look-fit-icons .look-rest-long,
    .look-fit-none .look-rest-long {
        visibility: hidden;
    }

    .look-fit-icons .look-rest-short {
        visibility: visible;
    }

    .look-rest-item {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        --mdc-icon-size: 16px;
    }

    .look-rest-item ha-icon {
        display: flex;
    }

    /* A part that is only an icon, in the words before the rest. */
    .look-rest-icon {
        display: inline-flex;
        vertical-align: -3px;
        margin-inline-end: 6px;
        --mdc-icon-size: 16px;
    }

    .look-rest-short .look-rest-icon {
        margin-inline-end: 0;
    }

    /* Hidden but still laid out, out of the flow at the row's end, so measureLine() can read the room it needs. */
    .look-line-iconic .look-line-label {
        position: absolute;
        inset-inline-end: 0;
        visibility: hidden;
        white-space: nowrap;
        pointer-events: none;
    }
`)();
var SLACK_PX2 = 0.01;
var LABEL_ROOM_PX = 24;
function measureLine(root, drawn) {
  const cut = (part) => !!part && part.scrollWidth > part.clientWidth + SLACK_PX2;
  const empty2 = (part) => !part || !part.textContent?.trim() && !part.childElementCount;
  const main = root.querySelector(".look-line-main");
  const text = root.querySelector(".look-line-label");
  let label = true;
  if (text && main) {
    if (drawn.label) {
      label = !cut(main);
    } else {
      const free = root.querySelector(".look-line-rest")?.clientWidth ?? 0;
      label = !cut(main) && free >= text.offsetWidth + LABEL_ROOM_PX;
    }
  }
  const long = root.querySelector(".look-rest-long");
  const short = root.querySelector(".look-rest-short");
  const rest = empty2(long) || !cut(long) ? "words" : !empty2(short) && !cut(short) ? "icons" : "none";
  return { rest, label };
}
var lookPlot = /* @__PURE__ */ (() => i`
    .look-plot {
        position: relative;
        box-sizing: border-box;
        overflow: hidden;
        border: 1px solid var(--plot-border, color-mix(in srgb, var(--secondary-text-color) 22%, transparent));
        border-radius: var(--plot-radius, 7px);
        background: var(--plot-ground, color-mix(in srgb, var(--secondary-text-color) 6%, transparent));
    }

    .look-plate {
        position: absolute;
        padding: 0 3px;
        border-radius: 3px;
        font-size: 10.5px;
        line-height: 15px;
        white-space: nowrap;
        color: var(--secondary-text-color);
        background: color-mix(in srgb, var(--card-background-color, #fff) 85%, transparent);
        pointer-events: none;
    }

    .look-plate.look-legend {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 0 5px;
        font-size: 11px;
        line-height: 18px;
    }

    .look-axis-in {
        position: absolute;
        inset: auto 3px 3px;
        height: 15px;
        pointer-events: none;
    }

    .look-axis-in > .look-plate {
        bottom: 0;
        transform: translateX(-50%);
    }

    .look-axis-in > .look-plate:first-child {
        transform: none;
    }

    .look-axis-in > .look-plate:last-child {
        transform: translateX(-100%);
    }
`)();
var lookTip = /* @__PURE__ */ (() => i`
    .look-tip {
        position: absolute;
        z-index: 2;
        box-sizing: border-box;
        padding: 6px 8px;
        border-radius: 8px;
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
        background: var(--card-background-color, #fff);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        color: var(--primary-text-color);
        font-size: 11px;
        line-height: 15px;
        white-space: nowrap;
        pointer-events: none;
    }

    .look-tip[hidden] {
        display: none;
    }
`)();
var PROBLEM_ICONS = {
  /** Nothing has been chosen in the card's settings yet. */
  setup: "mdi:cog-outline",
  /** What is chosen doesn't exist, or the card can't draw it. */
  missing: "mdi:help-circle-outline",
  /** It exists, but has no data right now. */
  unavailable: "mdi:cloud-off-outline"
};
var IDS_GAP_PX = 6;
var IDS_EDGE_PX = 8;
var lookMessage = /* @__PURE__ */ (() => i`
    .look-message {
        flex: none;
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        font-size: 13px;
        line-height: 18px;
        color: var(--secondary-text-color);
        --mdc-icon-size: 20px;
    }

    .look-message > ha-icon {
        flex: none;
        display: flex;
    }

    .look-message-text {
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .look-header + .look-message:not(.look-middle) {
        margin-top: 8px;
    }

    .look-message.look-middle {
        flex: 1 1 auto;
        box-sizing: border-box;
        justify-content: center;
        text-align: center;
    }

    .look-message.look-middle:not(.look-beside) {
        flex-direction: column;
        gap: 6px;
        --mdc-icon-size: 24px;
    }

    .look-plot > .look-message.look-middle {
        position: absolute;
        inset: 0;
        padding: 0 12px;
    }

    /* Beside its icon the text has one line, and the button after it stays whole. */
    .look-message.look-beside .look-message-text {
        display: flex;
        align-items: center;
        gap: 4px;
    }

    .look-message.look-beside .look-message-words {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    /* A 24 px target that leaves the line 18 px high. */
    .look-ids-button {
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        width: 24px;
        height: 24px;
        margin: -3px 0;
        padding: 0;
        border: 0;
        border-radius: 50%;
        vertical-align: middle;
        line-height: 0;
        background: none;
        color: inherit;
        cursor: pointer;
        --mdc-icon-size: 16px;
    }

    .look-ids-button ha-icon {
        display: flex;
    }

    .look-ids-button.look-pinned {
        background: color-mix(in srgb, var(--secondary-text-color) 16%, transparent);
    }

    .look-ids-button:focus-visible {
        outline: 2px solid var(--primary-color);
    }

    @media (hover: hover) {
        .look-ids-button:hover {
            background: color-mix(in srgb, var(--secondary-text-color) 16%, transparent);
        }
    }

    /* The tooltip's box, in the top layer, where no card clips it. */
    .look-ids {
        position: fixed;
        inset: auto;
        margin: 0;
        box-sizing: border-box;
        max-width: calc(100vw - 16px);
        padding: 6px 8px;
        border-radius: 8px;
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
        background: var(--card-background-color, #fff);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        color: var(--primary-text-color);
        font-size: 11px;
        line-height: 15px;
        text-align: start;
        overflow-wrap: anywhere;
        user-select: text;
    }
`)();
var shownIds;
function hideIds() {
  shownIds?.togglePopover(false);
}
function showIds(button) {
  const popup = button.nextElementSibling;
  popup.togglePopover(true);
  const at = button.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = popup;
  const left = Math.min(at.left + at.width / 2 - width / 2, window.innerWidth - width - IDS_EDGE_PX);
  const above = at.top - IDS_GAP_PX - height;
  popup.style.left = `${Math.max(left, IDS_EDGE_PX)}px`;
  popup.style.top = `${above >= IDS_EDGE_PX ? above : at.bottom + IDS_GAP_PX}px`;
  shownIds = popup;
  window.addEventListener("scroll", hideIds, true);
}
function enterIds(event) {
  const button = event.currentTarget;
  button.popoverTargetElement = button.nextElementSibling;
  if (event.pointerType === "mouse" && !button.classList.contains("look-pinned")) showIds(button);
}
function leaveIds(event) {
  const button = event.currentTarget;
  if (event.pointerType === "mouse" && !button.classList.contains("look-pinned")) {
    button.nextElementSibling.togglePopover(false);
  }
}
function pinIds(event) {
  event.preventDefault();
  event.stopPropagation();
  const button = event.currentTarget;
  if (button.classList.toggle("look-pinned")) showIds(button);
  else button.nextElementSibling.togglePopover(false);
}
function closingIds(event) {
  if (event.newState !== "closed") return;
  const popup = event.currentTarget;
  popup.previousElementSibling?.classList.remove("look-pinned");
  if (shownIds === popup) {
    shownIds = void 0;
    window.removeEventListener("scroll", hideIds, true);
  }
}
function idsInfo(ids) {
  return b2`<button
            class="look-ids-button"
            type="button"
            aria-label=${ids.join(", ")}
            @pointerenter=${enterIds}
            @pointerleave=${leaveIds}
            @click=${pinIds}
        >
            <ha-icon icon="mdi:information-outline"></ha-icon>
        </button>
        <div class="look-ids" popover="auto" @beforetoggle=${closingIds} @click=${(event) => event.stopPropagation()}>
            ${ids.map((id) => b2`<div>${id}</div>`)}
        </div>`;
}
function message(classes, icon, text, ids) {
  return b2`<div class="look-message ${classes}">
        <ha-icon icon=${icon}></ha-icon>
        <div class="look-message-text">
            <span class="look-message-words" title=${classes.includes("look-beside") ? text : A}>${text}</span>
            ${ids.length ? idsInfo(ids) : A}
        </div>
    </div>`;
}
function problem(kind, text, { ids = [], beside = false } = {}) {
  return message(beside ? "look-middle look-beside" : "look-middle", PROBLEM_ICONS[kind], text, ids);
}
var DIALOG_MIN_PX = 320;
var DIALOG_EDGE_PX = 8;
var lookDialog = /* @__PURE__ */ (() => i`
    .look-dialog {
        position: fixed;
        inset: auto;
        margin: 0;
        box-sizing: border-box;
        flex-direction: column;
        /* The browser's own limit leaves a dialog narrower than its card in a narrow window. */
        max-width: none;
        max-height: min(70vh, 480px);
        border: 1px solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
        border-radius: var(--ha-card-border-radius, 12px);
        background:
            linear-gradient(
                var(--ha-card-background, var(--card-background-color, #fff)),
                var(--ha-card-background, var(--card-background-color, #fff))
            ),
            var(--primary-background-color, #fff);
        color: var(--primary-text-color);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
        /* The dialog itself takes the focus after a press on nothing in it, and a key then outlines all of it. */
        outline: none;
        animation: look-dialog-in var(--ha-animation-duration-normal, 250ms) ease;
    }

    .look-dialog[open] {
        display: flex;
    }

    .look-dialog::backdrop {
        background: rgba(0, 0, 0, 0.2);
    }

    /* A dialog over a whole card dims that card alone. The backdrop stays, clear, as it takes the clicks beside it. */
    .look-dims {
        position: relative;
    }

    .look-dims dialog::backdrop {
        background: none;
    }

    .look-dims:has(dialog:modal)::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 10;
        border-radius: inherit;
        background: rgba(0, 0, 0, 0.6);
        animation: look-dim-in var(--ha-animation-duration-normal, 250ms) ease;
    }

    @keyframes look-dim-in {
        from {
            opacity: 0;
        }
    }

    @keyframes look-dialog-in {
        from {
            opacity: 0;
            transform: scale(0.97);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .look-dialog,
        .look-dims:has(dialog:modal)::after {
            animation: none;
        }
    }
`)();
function placeDialog(dialog, line) {
  const box = line.getBoundingClientRect();
  const width = Math.min(Math.max(box.width, DIALOG_MIN_PX), window.innerWidth - 2 * DIALOG_EDGE_PX);
  dialog.style.width = `${width}px`;
  dialog.style.left = `${Math.min(Math.max(box.left, DIALOG_EDGE_PX), window.innerWidth - width - DIALOG_EDGE_PX)}px`;
  const lowest = window.innerHeight - dialog.offsetHeight - DIALOG_EDGE_PX;
  dialog.style.top = `${Math.max(Math.min(box.top, lowest), DIALOG_EDGE_PX)}px`;
}
var pressedBeside = /* @__PURE__ */ new WeakSet();
function closeBeside(event) {
  const dialog = event.currentTarget;
  const { clientX: x2, clientY: y3 } = event;
  const box = dialog.getBoundingClientRect();
  const beside = event.target === dialog && (x2 < box.left || x2 > box.right || y3 < box.top || y3 > box.bottom);
  if (event.type === "pointerdown") {
    pressedBeside[beside ? "add" : "delete"](dialog);
  } else if (beside && pressedBeside.has(dialog)) {
    dialog.close();
  }
}

// src/styles.ts
var styles = [
  lookHeader,
  lookScroll,
  lookPlot,
  lookTip,
  lookLine,
  lookMessage,
  lookDialog,
  fadeStyles,
  i`
        :host {
            --co-warm: var(--error-color, #db4437);
            --co-cold: var(--blue-color, #2196f3);
            --co-humid: var(--warning-color, #ffa600);
            --co-ok: var(--success-color, #43a047);
            --co-rise: var(--deep-orange-color, #ff6f22);
            --co-fall: var(--blue-color, #2196f3);
            --co-temperature: var(--orange-color, #ff9800);
            --co-humidity: var(--blue-color, #2196f3);
            --co-item: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
            /* What each line of items grows by to fill the card's rows: a row's or a chip's padding, or a tile's curve. */
            --co-line-share: 0px;
        }

        ha-card {
            position: relative;
            display: flex;
            flex-direction: column;
            gap: 8px;
            padding: 16px;
            box-sizing: border-box;
            transition: none;
        }

        ha-card.narrow {
            padding: 12px;
            --look-pad: 12px;
        }

        button {
            font: inherit;
            color: inherit;
            background: none;
            border: 0;
            margin: 0;
            padding: 0;
            cursor: pointer;
            text-align: inherit;
        }

        small {
            color: var(--secondary-text-color);
            font-weight: 400;
            margin-inline-start: 2px;
        }

        /* Flex and without a line height, or the icon's line box sets it below its text's centre. */
        ha-icon {
            --mdc-icon-size: 16px;
            display: inline-flex;
            flex: none;
            line-height: 0;
        }

        .look-disc ha-icon {
            --mdc-icon-size: 20px;
        }

        .look-message ha-icon {
            --mdc-icon-size: inherit;
        }

        .pill {
            flex: none;
            padding: 0 8px;
            border-radius: 999px;
            font-size: 12px;
            line-height: 18px;
            white-space: nowrap;
            color: var(--co-state);
            background: color-mix(in srgb, var(--co-state) 15%, transparent);
        }

        /* A tick, as high as the words it stands for. */
        .pill ha-icon {
            --mdc-icon-size: 14px;
            display: flex;
            height: 18px;
            align-items: center;
        }

        .pill.off {
            --co-state: var(--co-humid);
        }

        .pill.ok {
            --co-state: var(--co-ok);
        }

        /* ---- The list ---- */

        /* The lit area of a row reaches 4 px past its text, so a list that clips reaches as far at its start too. */
        .list {
            margin-inline-start: -4px;
            padding-inline-start: 4px;
        }

        ha-card.scrolls .list {
            flex: 1 1 auto;
            min-height: 0;
        }

        ha-card.follows .list {
            overflow: visible;
        }

        .groups {
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        .panel {
            padding: 8px;
            border-radius: 10px;
            background: var(--co-item);
        }

        .group {
            margin-bottom: 4px;
            font-size: 14px;
            line-height: 20px;
            font-weight: 600;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        /* With no items, the text that says so is in the middle of what the header leaves. */
        .list.empty {
            flex: 1 1 auto;
            display: flex;
            flex-direction: column;
            justify-content: center;
        }

        /* ---- An item ---- */

        .item {
            position: relative;
            isolation: isolate;
            box-sizing: border-box;
            min-width: 0;
        }

        .item.opens {
            cursor: pointer;
        }

        .item.warm {
            --co-status: var(--co-warm);
        }

        .item.cold {
            --co-status: var(--co-cold);
        }

        .item.humid {
            --co-status: var(--co-humid);
        }

        /* An item's ground, under its texts: its tint, its hover and its focus ring. */
        .cover {
            position: absolute;
            z-index: -1;
            inset: 0;
            border-radius: inherit;
            cursor: inherit;
        }

        .item:is(.warm, .cold, .humid) .cover {
            background: color-mix(in srgb, var(--co-status) 14%, transparent);
        }

        .cover:focus-visible {
            outline: 2px solid var(--primary-color);
            outline-offset: -2px;
        }

        .name {
            display: flex;
            align-items: center;
            gap: 4px;
            min-width: 0;
        }

        .n {
            min-width: 0;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        /* Taller than a small name's line, so it takes no height of its own. */
        .battery {
            color: var(--co-warm);
            margin-block: -2px;
        }

        .t {
            font-weight: 500;
            white-space: nowrap;
        }

        .t.warm {
            color: var(--co-warm);
        }

        .t.cold {
            color: var(--co-cold);
        }

        .arrow {
            color: var(--secondary-text-color);
        }

        .arrow.up {
            color: var(--co-rise);
        }

        .arrow.down {
            color: var(--co-fall);
        }

        /* A humidity or a thermostat, a button of its own in the item, its room to tap reaching past its text. */
        .part {
            position: relative;
            display: inline-flex;
            align-items: center;
            color: var(--secondary-text-color);
            white-space: nowrap;
        }

        .part::after {
            content: "";
            position: absolute;
            inset: -4px -5px;
        }

        .part:focus-visible {
            outline: 2px solid var(--primary-color);
            outline-offset: 1px;
            border-radius: 4px;
        }

        .part.off {
            color: var(--co-humid);
        }

        .thermo {
            gap: 2px;
        }

        .thermo ha-icon {
            --mdc-icon-size: 13px;
        }

        .thermo .heating {
            color: var(--co-rise);
        }

        .thermo .cooling {
            color: var(--co-fall);
        }

        .sub {
            display: flex;
            align-items: center;
            gap: 4px;
            min-width: 0;
            max-width: 100%;
            white-space: nowrap;
            font-size: 11px;
            line-height: 15px;
            color: var(--secondary-text-color);
        }

        /* Its texts are cut, not the line, which would clip a thermostat's room to tap and its focus ring. */
        .sub > span {
            min-width: 0;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        /* Its target is taller than the line, and takes no height of its own. */
        .sub .look-ids-button {
            margin-block: -5px;
        }

        /* ---- The curves ---- */

        .curve {
            display: block;
            width: 100%;
            height: 100%;
        }

        .curve .grid {
            stroke: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
            stroke-width: 1;
        }

        .curve polyline,
        .curve line {
            fill: none;
            vector-effect: non-scaling-stroke;
            stroke-linejoin: round;
        }

        .curve .temp {
            stroke: var(--co-temperature);
            stroke-width: 2;
        }

        .curve .fill {
            fill: color-mix(in srgb, var(--co-temperature) 12%, transparent);
            stroke: none;
        }

        .curve .hum {
            stroke: color-mix(in srgb, var(--co-humidity) 55%, transparent);
            stroke-width: 1.5;
        }

        .look-tip {
            transform: translate(-50%, -100%);
        }

        .marker[hidden] {
            display: none;
        }

        /* The hovered time's line down the curve and a dot on each of its lines. */
        .marker {
            position: absolute;
            z-index: 1;
            width: 0;
            pointer-events: none;
        }

        .marker span {
            position: absolute;
            inset: 0 auto 0 -0.5px;
            width: 1px;
            background: color-mix(in srgb, var(--primary-text-color) 45%, transparent);
        }

        .marker b {
            position: absolute;
            left: -3px;
            width: 6px;
            height: 6px;
            margin-top: -3px;
            border-radius: 50%;
            background: var(--co-temperature);
            box-shadow: 0 0 0 2px var(--card-background-color, #fff);
        }

        .marker b.hum {
            background: var(--co-humidity);
        }

        /* ---- Rows: the name over its details, the curve, the temperature and the humidity ----
           One grid for every row, the groups' too, so the columns line up down the card. The names take what the longest needs
           and the curves the rest. Past the curves' greatest width the room goes between the two. */

        .groups.rows {
            display: grid;
            gap: 10px;
            grid-template-columns: fit-content(100%) minmax(60px, 1fr) minmax(88px, max-content) minmax(40px, max-content);
        }

        .groups.rows.dry {
            grid-template-columns: fit-content(100%) minmax(60px, 1fr) minmax(88px, max-content);
        }

        .groups.rows.plain {
            grid-template-columns: minmax(0, 1fr) minmax(88px, max-content) minmax(40px, max-content);
        }

        .groups.rows.plain.dry {
            grid-template-columns: minmax(0, 1fr) minmax(88px, max-content);
        }

        .narrow .groups.rows {
            column-gap: 8px;
            grid-template-columns: fit-content(100%) minmax(60px, 1fr) minmax(74px, max-content);
        }

        .narrow .groups.rows.plain {
            grid-template-columns: minmax(0, 1fr) minmax(74px, max-content);
        }

        .groups.rows > div,
        .items.rows,
        .row {
            display: grid;
            grid-template-columns: subgrid;
            grid-column: 1 / -1;
            row-gap: 0;
            min-width: 0;
        }

        .groups.rows .group {
            grid-column: 1 / -1;
        }

        .row {
            align-items: center;
            min-height: calc(46px + var(--co-line-share));
            padding-block: calc(5px + var(--co-line-share) / 2);
        }

        .row + .row::before {
            content: "";
            position: absolute;
            top: 0;
            inset-inline: 0;
            height: 1px;
            background: var(--divider-color);
        }

        /* Clear of the rules over and under it by 2 px and 1 px, the rule over the next row taking the last one. */
        .row .cover {
            inset: 2px -4px 1px;
            width: calc(100% + 8px);
            height: calc(100% - 3px);
            border-radius: 8px;
        }

        .who {
            display: flex;
            flex-direction: column;
            min-width: 0;
        }

        /* A temperature rarely fills its column, so the curve looks as far from it as from the longest name. */
        .row .who {
            padding-inline-end: 14px;
        }

        .narrow .row .who {
            padding-inline-end: 4px;
        }

        .row .n {
            font-size: 14px;
            line-height: 18px;
        }

        .row .look-plot {
            display: block;
            box-sizing: border-box;
            justify-self: end;
            width: 100%;
            max-width: 180px;
            height: 28px;
        }

        .t-cell {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            gap: 2px;
            font-size: 17px;
            line-height: 20px;
        }

        .no-arrow {
            flex: none;
            width: 16px;
        }

        .t-cell small {
            font-size: 12px;
        }

        .h-cell {
            text-align: end;
        }

        .row .h {
            font-size: 13px;
            line-height: 18px;
        }

        .stack {
            display: flex;
            flex-direction: column;
            align-items: flex-end;
        }

        .stack .h {
            font-size: 12px;
            line-height: 16px;
        }

        /* ---- Tiles: the name, the readings, the details and the curve along the bottom ---- */

        .items.tiles {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(min(132px, 100%), 1fr));
            gap: 8px;
        }

        .tile {
            display: flex;
            flex-direction: column;
            padding: 8px 10px 0;
            border-radius: 12px;
            background: var(--co-item);
            overflow: hidden;
        }

        .tile.plain {
            padding-block: calc(8px + var(--co-line-share) / 2);
        }

        .tile .name {
            font-size: 12px;
            line-height: 16px;
            color: var(--secondary-text-color);
        }

        /* The temperature over its details, each on a line of its own, so the tiles side by side show their readings alike,
           however wide each temperature is. With room for them all, the details go on the temperature's line, at the
           tile's right edge. */
        .head,
        .details {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            min-width: 0;
        }

        .inline .head {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
        }

        .inline .details {
            flex-direction: row;
            align-items: center;
            gap: 12px;
        }

        .tile .v {
            display: flex;
            align-items: center;
            column-gap: 6px;
            margin-top: 2px;
        }

        .tile .t {
            font-size: 24px;
            line-height: 30px;
            letter-spacing: -0.5px;
        }

        .tile .t small {
            font-size: 13px;
            letter-spacing: 0;
        }

        .tile .h {
            font-size: 13px;
            line-height: 18px;
        }

        /* A glyph starts where its box does plus the side its drawing leaves empty, 6 of 24 units on mdi:water-percent, so
           it is moved back by that to line up with the text. */
        .tile .h ha-icon {
            margin-inline-start: -4px;
        }

        .tile .thermo ha-icon {
            margin-inline-start: -2px;
        }

        .tile .arrow {
            --mdc-icon-size: 18px;
        }

        /* The curve runs to the tile's edges with a line over it alone, not in the cards' framed plot, whose padding would take
           a sixth of a narrow tile's width. A tile stretched to a taller neighbour's height keeps it along its bottom. */
        .plot {
            position: relative;
            box-sizing: border-box;
            margin: auto -10px 0;
            border-top: 1px solid color-mix(in srgb, var(--secondary-text-color) 22%, transparent);
            background: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
            height: calc(var(--co-chart) + 1px + var(--co-line-share));
            --co-chart: 56px;
        }

        .plot.rows-0-5 {
            --co-chart: 28px;
        }

        .plot.rows-2 {
            --co-chart: 120px;
        }

        .plot.rows-3 {
            --co-chart: 184px;
        }

        .plot .curve {
            position: absolute;
            inset: 0;
        }

        .head:has(+ .plot) {
            margin-bottom: 6px;
        }

        .look-plate.left {
            inset-inline-start: 4px;
        }

        .look-plate.right {
            inset-inline-end: 4px;
        }

        .look-plate.top {
            top: 3px;
        }

        .look-plate.bottom {
            bottom: 3px;
        }

        /* ---- Compact: the name over the readings, as many to a line as fit ---- */

        .items.compact {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(min(100px, 100%), 1fr));
            gap: 6px;
        }

        .chip {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            padding: calc(5px + var(--co-line-share) / 2) 8px;
            border-radius: 10px;
            background: var(--co-item);
        }

        .chip .name {
            max-width: 100%;
            font-size: 11px;
            line-height: 15px;
            color: var(--secondary-text-color);
        }

        .chip .v {
            display: flex;
            align-items: center;
            column-gap: 4px;
            line-height: 22px;
        }

        .chip .t {
            font-size: 16px;
        }

        .chip .t small,
        .chip .h {
            font-size: 11px;
        }

        .chip .h {
            line-height: 15px;
        }

        .chip .arrow {
            --mdc-icon-size: 14px;
        }

        /* ---- The line ---- */

        ha-card.line {
            display: block;
            padding: 0;
            overflow: visible;
        }

        .look-line {
            border-radius: var(--ha-card-border-radius, 12px);
        }

        .look-line[role="button"] {
            cursor: pointer;
        }

        .look-line:focus-visible {
            outline: 2px solid var(--primary-color);
            outline-offset: -2px;
        }

        .look-line-rest .cold,
        .pop .cold {
            color: var(--co-cold);
        }

        .look-line-rest .warm,
        .pop .warm {
            color: var(--co-warm);
        }

        .look-line-rest .humid,
        .pop .humid {
            color: var(--co-humid);
        }

        /* The counts are small, so what shows their popup reaches the line's whole height and a little to their sides. */
        .look-rest-short {
            padding: 12px 6px;
            margin: -12px -6px;
            max-width: none;
        }

        .pop {
            position: absolute;
            z-index: 3;
            inset-inline-end: 6px;
            top: calc(100% + 6px);
            width: max-content;
            max-width: min(320px, calc(100% - 12px));
            box-sizing: border-box;
            padding: 8px;
            border-radius: 8px;
            font-size: 11px;
            line-height: 15px;
            color: var(--primary-text-color);
            background: var(--card-background-color, #fff);
            border: 1px solid var(--divider-color);
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
            pointer-events: none;
        }

        .pop.above {
            top: auto;
            bottom: calc(100% + 6px);
        }

        .pop[hidden] {
            display: none;
        }

        .pop.pinned {
            pointer-events: auto;
        }

        .pop-in {
            --look-pad: 8px;
        }

        .pop-block + .pop-block {
            margin-top: 8px;
        }

        .pop-name {
            display: flex;
            align-items: center;
            gap: 4px;
            font-size: 12px;
            line-height: 16px;
            font-weight: 600;
            --mdc-icon-size: 13px;
        }

        .pop-id {
            color: var(--secondary-text-color);
            overflow-wrap: anywhere;
            user-select: text;
        }

        .pop-name ha-icon {
            --mdc-icon-size: 13px;
        }

        .look-dialog {
            padding: 0;
            overflow: hidden;
        }

        /* In the dialog the card shrinks to the dialog's height, and its list scrolls, never the dialog. It draws no frame of
           its own, as the dialog is its card. */
        :host([in-dialog]) {
            display: flex;
            flex-direction: column;
            min-height: 0;
        }

        :host([in-dialog]) ha-card {
            flex: 0 1 auto;
            min-height: 0;
            --ha-card-border-width: 0;
            --ha-card-box-shadow: none;
            --ha-card-background: transparent;
        }

        /* ---- Hover ---- */

        @media (hover: hover) {
            .item.opens:hover:not(:has(.part:hover)) .cover {
                background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
            }

            .item.opens:is(.warm, .cold, .humid):hover:not(:has(.part:hover)) .cover {
                background: color-mix(in srgb, var(--co-status) 24%, transparent);
            }

            .part:hover {
                color: var(--primary-text-color);
            }

            .look-line[role="button"]:hover:not(:has(.look-rest-long:hover, .look-rest-short:hover)) {
                background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
            }
        }
    `
];

// src/climate-overview-card.ts
console.info(
  `%c  CLIMATE-OVERVIEW-CARD 
%c  ${CARD_VERSION}    `,
  "color: orange; font-weight: bold; background: black",
  "color: white; font-weight: bold; background: dimgray"
);
var registry = window;
registry.customCards = registry.customCards ?? [];
registry.customCards.push({
  type: "climate-overview-card",
  name: translate(browserLanguage(), "common.name"),
  description: translate(browserLanguage(), "common.description"),
  documentationURL: "https://github.com/jesmak/climate-overview-card",
  preview: true
});
var HOUR_MS2 = 36e5;
var NARROW_PX = 400;
var TIGHT_PX = 300;
var INLINE_GAP_PX = 12;
var INLINE_SPARE_PX = 24;
var POP_GAP_PX = 6;
var POP_EDGE_PX = 8;
var POP_LEAST_PX = 60;
var ROW_CURVE = { width: 100, height: 26 };
var TILE_CURVE = { width: 100, height: 32 };
var HUMIDITY_LIMITS = [0, 100];
var MODE_ICONS = {
  heat: "mdi:fire",
  cool: "mdi:snowflake",
  heat_cool: "mdi:sun-snowflake-variant",
  auto: "mdi:thermostat-auto",
  dry: "mdi:water-percent",
  fan_only: "mdi:fan",
  off: "mdi:power"
};
var MISSING_ICON = "mdi:help-circle-outline";
var px = (value) => parseFloat(value) || 0;
function drawnScale(element) {
  const layout = px(getComputedStyle(element).width) || element.offsetWidth;
  return layout ? element.getBoundingClientRect().width / layout || 1 : 1;
}
var ClimateOverviewCard = class extends i4 {
  constructor() {
    super();
    this.series = /* @__PURE__ */ new Map();
    this.statistics = /* @__PURE__ */ new Map();
    this.narrow = false;
    this.tight = false;
    this.filled = 0;
    this.share = 0;
    /** The content's height the rows were last filled by. */
    this.content = 0;
    this.inline = false;
    this.lineFit = { rest: "words", label: true };
    this.popAbove = false;
    this.fetchedFor = "";
    this.fetchedAt = 0;
    this.fetching = false;
    this.resizes = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(() => this.measure());
    this.items = [];
    this.watched = [];
    this.popClick = (event) => {
      event.stopPropagation();
      if (this.pop === "pinned") {
        this.closePop();
        return;
      }
      this.pop = "pinned";
      document.addEventListener("click", this.outsideClick, true);
      document.addEventListener("keydown", this.popKey);
    };
    /** Escape closes a pinned popup wherever the focus is. */
    this.popKey = (event) => {
      if (event.key === "Escape") this.closePop();
    };
    /** A click anywhere but on the popup and what pins it closes a pinned popup. */
    this.outsideClick = (event) => {
      const inside = event.composedPath().some((part) => part.matches?.(".pop, .look-rest-long, .look-rest-short"));
      if (!inside || !event.composedPath().includes(this)) this.closePop();
    };
    this.lineKey = (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      this.openDialog();
    };
    /** The whole card in rows, in a dialog over the line. Escape, a tap outside it, or its line closes it. */
    this.openDialog = () => {
      const dialog = this.renderRoot.querySelector(".look-dialog");
      const line = this.renderRoot.querySelector("ha-card");
      if (!dialog || !line || dialog.open || !this.config) return;
      this.closePop();
      const inner = document.createElement("climate-overview-card");
      const whole = { ...this.config };
      for (const key of ["layout", "rows", "height", "grid_options", "layout_options"]) delete whole[key];
      inner.toggleAttribute("in-dialog", true);
      inner.setConfig(whole);
      inner.hass = this.hass;
      this.inner = inner;
      dialog.replaceChildren(inner);
      dialog.showModal();
      placeDialog(dialog, line);
      void inner.updateComplete.then(this.place);
      window.addEventListener("resize", this.place);
      window.addEventListener("scroll", this.place, true);
      this.grown?.observe(inner);
    };
    /** Places the dialog again when the card in it grows, as its history comes. */
    this.grown = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(() => this.place());
    this.place = () => {
      const dialog = this.renderRoot.querySelector(".look-dialog");
      const line = this.renderRoot.querySelector("ha-card");
      if (dialog?.open && line) placeDialog(dialog, line);
    };
    this.dialogClosed = () => {
      this.stopFollowing();
      this.renderRoot.querySelector(".look-dialog")?.replaceChildren();
      this.inner = void 0;
      this.renderRoot.querySelector(".look-line")?.focus();
    };
    this.hideTip = () => {
      for (const part of this.renderRoot.querySelectorAll("ha-card > .look-tip, ha-card > .marker")) part.hidden = true;
    };
    new ScrollFade(this, () => this.scrolls() ? this.renderRoot.querySelectorAll(".list") : []);
  }
  static getConfigElement() {
    return document.createElement("climate-overview-card-editor");
  }
  /** Every area's sensors, so the card shows something from the card picker. */
  static getStubConfig(hass) {
    return { items: hass ? itemsFromAreas(hass) : [] };
  }
  setConfig(config) {
    const fail = (key, values = {}) => {
      throw new Error(this.format(translate(browserLanguage(), `common.${key}`), values));
    };
    const columns = config?.columns;
    if (!config || config.items != null && !Array.isArray(config.items) || columns != null && columns !== "auto" && !(Number.isInteger(columns) && columns >= 1 && columns <= 6) || (config.items ?? []).some(
      (item) => !item || typeof item.temperature !== "string" || !["card", "own", "none", void 0].includes(item.comfort)
    )) {
      fail("invalid_configuration");
    }
    const written = (text) => text == null ? void 0 : String(text);
    config = {
      ...config,
      title: written(config.title),
      items: config.items?.map((item) => ({ ...item, name: written(item.name), group: written(item.group) }))
    };
    const removed = removedOptions(config);
    if (removed.length) fail("removed_options", { options: removed.join(", ") });
    if (config.icon_color != null && typeof config.icon_color !== "boolean") fail("invalid_icon_color");
    if (config.layout != null && !LAYOUTS.includes(config.layout)) fail("invalid_layout");
    if (config.chart_rows != null && !CHART_ROWS.includes(config.chart_rows)) fail("invalid_chart_rows");
    const least = minRows(config);
    if (!validRows(config, least)) fail("invalid_rows", { min: least });
    if (!validHeight(config, least)) fail("invalid_height", { min: rowsHeight(least) });
    this.config = { ...config };
  }
  getCardSize() {
    return this.isLine() ? 2 : 1 + Math.min(this.items.length, 8);
  }
  getGridOptions() {
    return gridOptions(this.config ?? { type: "" });
  }
  layoutOf() {
    return this.config?.layout ?? "rows";
  }
  isLine() {
    return this.layoutOf() === "line";
  }
  heightStyle() {
    return this.isLine() ? "" : heightStyle(this.config ?? {}, this.layout);
  }
  /** Whether the list scrolls when it is too long: in a card held to a height, and in the line's dialog. */
  scrolls() {
    return this.heightStyle() !== "" || this.hasAttribute("in-dialog");
  }
  /** The title shown: the default when none is set, and none for an empty or blank one. */
  shownTitle() {
    const title = this.config?.title;
    return title == null ? this.text("common.title") : blank(title) ? "" : title;
  }
  connectedCallback() {
    super.connectedCallback();
    this.timer = window.setInterval(() => {
      if (Date.now() - this.fetchedAt > REFETCH_MS) this.fetchedFor = "";
      this.requestUpdate();
    }, 6e4);
    this.requestUpdate();
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    window.clearInterval(this.timer);
    this.resizes?.disconnect();
    this.closePop();
    this.renderRoot.querySelector(".look-dialog")?.close();
    this.stopFollowing();
  }
  shouldUpdate(changed) {
    if (changed.size > 1 || !changed.has("hass")) return true;
    const old = changed.get("hass");
    const registries = ["entities", "devices", "areas", "locale", "language"];
    if (!old || !this.hass || registries.some((key) => old[key] !== this.hass[key])) return true;
    return this.watched.some((entity) => old.states[entity] !== this.hass.states[entity]) || this.wanted !== this.fetchedFor;
  }
  willUpdate() {
    if (!this.hass || !this.config) return;
    this.items = itemsOf(this.hass, this.config);
    const sensors = this.items.filter((item) => !item.missing).flatMap((item) => [item.entity, item.config.humidity ?? ""]).filter(Boolean);
    this.watched = [
      ...sensors,
      ...this.items.flatMap((item) => [item.entity, item.config.climate ?? "", item.batteryEntity ?? ""]).filter(Boolean)
    ];
    const ids = this.isLine() ? "" : [...new Set(sensors)].join(",");
    this.wanted = ids;
    if (ids !== this.fetchedFor && !this.fetching) void this.fetch(ids);
  }
  /**
   * The last 24 hours of every sensor: the recorder's 5-minute statistics, and the history for a sensor it keeps none of,
   * such as one without a state class.
   */
  async fetch(ids) {
    if (!this.hass) return;
    if (!ids) {
      this.fetchedFor = ids;
      return;
    }
    this.fetching = true;
    const now = Date.now();
    const start = new Date(now - HISTORY_HOURS * HOUR_MS2 - 5 * 6e4).toISOString();
    const entities = ids.split(",");
    try {
      const answers = await Promise.all(
        [...sensorsByUnit(this.items)].map(
          ([unit, sensors]) => this.hass.callWS({
            type: "recorder/statistics_during_period",
            start_time: start,
            statistic_ids: sensors,
            period: "5minute",
            types: ["mean", "min", "max"],
            ...unit ? { units: { temperature: unit } } : {}
          })
        )
      );
      const rows = Object.assign({}, ...answers);
      const series = new Map(Object.entries(rows).map(([id, list]) => [id, seriesFromStatistics(list)]));
      this.series = series;
      this.statistics = new Map(Object.entries(rows));
      const missing = entities.filter((id) => !series.get(id)?.length);
      if (missing.length) {
        const history = await this.hass.callWS({
          type: "history/history_during_period",
          start_time: start,
          entity_ids: missing,
          minimal_response: true,
          no_attributes: true,
          significant_changes_only: false
        });
        const withHistory = new Map(series);
        for (const [id, list] of Object.entries(history)) withHistory.set(id, seriesFromHistory(list));
        this.series = withHistory;
      }
    } catch (error) {
      console.warn("climate-overview-card: no history", error);
    } finally {
      this.fetchedFor = ids;
      this.fetchedAt = now;
      this.fetching = false;
    }
  }
  updated() {
    if (!this.isConnected) return;
    if (this.inner && this.inner.hass !== this.hass) this.inner.hass = this.hass;
    const card = this.renderRoot.querySelector("ha-card");
    if (card) this.resizes?.observe(card, { box: "border-box" });
    this.measure();
  }
  /** Fits the card to its width and its rows. What it finds goes into the state, and the render after it measures again. */
  measure() {
    const card = this.renderRoot.querySelector("ha-card");
    if (!card?.offsetWidth) return;
    const narrow = card.offsetWidth < NARROW_PX;
    const tight = card.offsetWidth < TIGHT_PX;
    if (narrow !== this.narrow || tight !== this.tight) {
      this.narrow = narrow;
      this.tight = tight;
      return;
    }
    if (this.isLine()) {
      const fit = measureLine(this.renderRoot, this.lineFit);
      if (fit.rest !== this.lineFit.rest) this.lineFit = fit;
      this.placePop(card);
      return;
    }
    markBar(this, card.querySelector(".look-scroll"));
    this.nameCutTexts(card);
    const scale = drawnScale(card);
    const inline = this.tilesFitInline(card, scale);
    if (inline !== this.inline) {
      this.inline = inline;
      return;
    }
    this.fillRows(card, scale);
  }
  /** A text cut short has the whole of it as its tooltip. */
  nameCutTexts(card) {
    for (const part of card.querySelectorAll(".n, .sub > span, .group, .look-title")) {
      const cut = part.scrollWidth > part.clientWidth;
      if (cut) part.title = part.innerText.trim();
      else part.removeAttribute("title");
    }
  }
  /**
   * Following its content in a sections view, the card ends on a whole row, and every line of items grows by the same
   * amount to fill it, so the room left over never gathers into one gap. A card a few pixels over a whole row takes them
   * from its lines instead. Held to a height, it grows its lines the same way, and scrolls when its items need more.
   */
  fillRows(card, scale) {
    const list = card.querySelector(":scope > .list");
    const held = this.heightStyle() !== "";
    const layout = this.layoutOf();
    if (!list || !held && this.layout !== "grid") {
      if (this.filled) this.filled = 0;
      if (this.share) this.share = 0;
      return;
    }
    const style = getComputedStyle(card);
    const top = card.getBoundingClientRect().top;
    const inside = list.firstElementChild.getBoundingClientRect();
    const before = (list.getBoundingClientRect().top - top) / scale;
    const lines = this.lineCount(card);
    const measured = before + inside.height / scale + px(style.paddingBottom) + px(style.borderBottomWidth) - this.share * lines;
    const content = steadyHeight(measured, this.content, lines);
    this.content = content;
    let filled = held ? 0 : wholeRows(content - SLACK_PX);
    const fewer = filled - 64;
    if (fewer >= rowsHeight(minRows(this.config)) && lineShare(fewer - content, lines, layout) < 0) filled = fewer;
    const share = lineShare((held ? px(style.height) : filled) - content, lines, layout);
    if (filled !== this.filled) this.filled = filled;
    if (Math.abs(share - this.share) > SLACK_PX) this.share = share;
  }
  /**
   * Whether every tile's temperature and details, laid end to end with their gaps, fit its width with room to spare.
   * The texts are measured as they are, whichever layout is drawn, as their widths are the same in both, so the choice
   * never flips back and forth. All tiles take the same layout, so tiles side by side show their readings alike.
   */
  tilesFitInline(card, scale) {
    if (this.layoutOf() !== "tiles") return false;
    const tiles = [...card.querySelectorAll(".tile")];
    const width = (element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      return range.getBoundingClientRect().width / scale;
    };
    return tiles.length > 0 && tiles.every((tile) => {
      const head = tile.querySelector(".head");
      const v3 = head?.querySelector(".v");
      if (!head || !v3) return false;
      const parts = [v3, ...head.querySelector(".details")?.children ?? []];
      const need = parts.reduce((sum, part) => sum + width(part), 0) + (parts.length - 1) * INLINE_GAP_PX;
      return need + INLINE_SPARE_PX <= head.clientWidth;
    });
  }
  /** The lines of items: each row in rows, and each line of the grid in tiles and compact. */
  lineCount(card) {
    const groups = [...card.querySelectorAll(".items")];
    if (this.layoutOf() === "rows") return groups.reduce((sum, group) => sum + group.children.length, 0);
    return groups.reduce((sum, group) => sum + new Set([...group.children].map((item) => item.offsetTop)).size, 0);
  }
  render() {
    if (!this.config || !this.hass) return A;
    if (this.isLine()) return this.line();
    const layout = this.layoutOf();
    const height = this.heightStyle();
    const style = [
      height,
      !height && this.filled ? `min-height: ${this.filled}px` : "",
      this.share ? `--co-line-share: ${this.share}px` : ""
    ].filter(Boolean).join("; ");
    const classes = [this.scrolls() ? "scrolls" : "follows", this.narrow && "narrow", this.inline && "inline"].filter(Boolean).join(" ");
    const now = Date.now();
    return b2`<ha-card class=${classes} style=${style}>
            ${this.header()}
            <div class="list look-scroll ${this.items.length ? "" : "empty"}">
                <div class="groups ${layout === "rows" && this.items.length ? this.rowColumns() : ""}">
                    ${this.items.length ? groupsOf(this.items).map(
      (group) => b2`<div class=${group.name ? "panel" : ""}>
                                          ${group.name ? b2`<div class="group">${group.name}</div>` : A}
                                          <div class="items ${layout}" style=${this.columnsStyle(layout)}>
                                              ${c4(
        group.items,
        (item) => item.entity,
        (item) => this.item(item, layout, now)
      )}
                                          </div>
                                      </div>`
    ) : problem("setup", this.text("common.no_items"))}
                </div>
            </div>
            <div class="marker" hidden></div>
            <div class="look-tip" role="tooltip" hidden></div>
        </ha-card>`;
  }
  columnsStyle(layout) {
    const columns = this.config.columns;
    if (layout !== "tiles" || columns == null || columns === "auto") return "";
    return `grid-template-columns: repeat(${columns}, minmax(0, 1fr))`;
  }
  /** How many items are outside their range, in a few words and in full, or nothing when none with a reading is held to one. */
  summary() {
    if (!this.items.some((item) => item.range && (item.temperature !== null || item.humidity !== null))) return void 0;
    const count = this.items.filter(outside).length;
    if (!count) return { count, short: this.text("common.inside"), full: this.text("common.summary_ok") };
    const form = new Intl.PluralRules(this.language()).select(count) === "one" ? "one" : "other";
    return {
      count,
      short: this.format(this.text("common.outside"), { count }),
      full: this.format(this.text(`common.summary_outside_${form}`), { count })
    };
  }
  /** The card's icon, in the colour of its state unless the user has turned that off, or nothing for an emptied icon. */
  disc(summary) {
    const icon = iconOf(this.config);
    if (!icon) return A;
    const coloured = summary && this.config.icon_color !== false;
    const tone = coloured ? `--look-state: var(${summary.count ? "--co-humid" : "--co-ok"})` : A;
    return b2`<span class="look-disc" style=${tone} title=${summary?.full ?? A}><ha-icon icon=${icon}></ha-icon></span>`;
  }
  /** The icon, the title and the count, or nothing when there is none of them, as with a count alone and no readings. */
  header() {
    const summary = this.summary();
    const counted = summary && this.config.summary !== false;
    const title = this.shownTitle();
    if (!title && !counted && !iconOf(this.config)) return A;
    return b2`<div class="look-header">
            ${this.disc(summary)}
            <span class="look-title">${title}</span>
            ${counted ? this.countPill(summary) : A}
        </div>`;
  }
  /** The count of items outside their range. Where the words would leave the title no room, the number or a tick alone. */
  countPill({ count, short, full }) {
    const words = this.tight ? count ? String(count) : b2`<ha-icon icon="mdi:check"></ha-icon>` : short;
    return b2`<span class="pill ${count ? "off" : "ok"}" role="img" title=${full} aria-label=${full}>${words}</span>`;
  }
  // ---- The items ----
  item(item, layout, now) {
    const status = item.status.temperature ?? (item.status.humidity ? "humid" : "");
    const opens = !item.missing;
    const reading = item.temperature === null ? this.text("common.unavailable") : this.temperature(item);
    const label = `${item.name} ${item.missing ? this.text("common.missing") : reading}`;
    return b2`<div
            class="item ${this.kindOf(layout)} ${status} ${opens ? "opens" : ""}"
            @pointerleave=${this.hideTip}
            @pointermove=${(event) => this.tip(event, item, now, layout === "tiles" ? TILE_CURVE.height : ROW_CURVE.height)}
            @click=${(event) => opens && this.openPart(event, item.entity)}
        >
            ${opens ? b2`<button class="cover" aria-label=${label}></button>` : b2`<span class="cover"></span>`}
            ${layout === "tiles" ? this.tile(item, now) : layout === "compact" ? this.chip(item, now) : this.row(item, now)}
        </div>`;
  }
  kindOf(layout) {
    if (layout === "tiles") return this.config.graph === false ? "tile plain" : "tile";
    if (layout === "compact") return "chip";
    return "row";
  }
  /** Which columns the rows have, without those of the curve or the humidity where there are none. */
  rowColumns() {
    const dry = this.narrow || !this.hasHumidity();
    return ["rows", this.config.graph === false && "plain", dry && "dry"].filter(Boolean).join(" ");
  }
  hasHumidity() {
    return this.items.some((item) => item.config.humidity);
  }
  name(item) {
    const battery = batteryLow(this.config, item) ? this.battery(item) : A;
    return b2`<span class="name"><span class="n">${item.name}</span>${battery}</span>`;
  }
  row(item, now) {
    const trend = this.trend(item, now);
    const arrow = trend === A && this.config.trend !== false ? b2`<span class="no-arrow"></span>` : trend;
    const temperature = b2`<span class="t-cell">${this.temperatureHtml(item)}${arrow}</span>`;
    const humidity = this.humidity(item);
    return b2`<span class="who">${this.name(item)}${this.detail(item, now)}</span>
            ${this.config.graph === false ? A : b2`<span class="look-plot">${this.curve(item, now, ROW_CURVE)}</span>`}
            ${this.narrow ? b2`<span class="stack">${temperature}${humidity}</span>` : b2`${temperature}${this.hasHumidity() ? b2`<span class="h-cell">${humidity}</span>` : A}`}`;
  }
  /** The line under a row's name: the day's lowest and highest and the thermostat, or that the sensor is missing. */
  detail(item, now) {
    if (item.missing) return this.missing(item);
    const minMax = this.minMax(item, now);
    const thermostat = this.thermostat(item);
    if (!minMax && thermostat === A) return A;
    return b2`<span class="sub"
            >${minMax ? b2`<span>${minMax}</span>` : A}${minMax && thermostat !== A ? b2`<span>·</span>` : A}${thermostat}</span
        >`;
  }
  tile(item, now) {
    const unnamed = this.items.every((each) => blank(each.name));
    const battery = unnamed && batteryLow(this.config, item) ? this.battery(item) : A;
    const minMax = this.minMax(item, now);
    const thermostat = this.thermostat(item);
    return b2`${unnamed ? A : this.name(item)}
            <span class="head">
                <span class="v">${this.temperatureHtml(item)}${this.trend(item, now)}${battery}</span>
                <span class="details"
                    >${item.missing ? this.missing(item) : b2`${this.humidity(item, true)}${minMax ? b2`<span class="sub"><span>${minMax}</span></span>` : A}${thermostat === A ? A : b2`<span class="sub">${thermostat}</span>`}`}</span
                >
            </span>
            ${this.config.graph === false ? A : this.tilePlot(item, now)}`;
  }
  chip(item, now) {
    return b2`${this.name(item)}
            <span class="v">${this.temperatureHtml(item)}${this.trend(item, now)}</span>
            ${item.missing ? this.missing(item) : this.humidity(item)}`;
  }
  /** What a missing sensor has in place of its details, with the sensor's ID in a popup. */
  missing(item) {
    return b2`<span class="sub"><span>${this.text("common.missing")}</span>${idsInfo([item.entity])}</span>`;
  }
  /** The humidity, which opens its own sensor, as the rest of the item opens the temperature's. */
  humidity(item, icon = false) {
    const entity = item.config.humidity;
    if (!entity || item.missing) return A;
    const status = item.status.humidity;
    const title = status ? this.text(`common.${status}`) : this.text("common.humidity");
    const text = item.humidity === null ? "\u2013" : `${this.number(item.humidity, 0)} %`;
    return b2`<button
            class="part h ${status ? "off" : ""}"
            title=${title}
            aria-label="${item.name} ${this.text("common.humidity")} ${text}"
            @click=${(event) => this.openPart(event, entity)}
        >
            ${icon ? b2`<ha-icon icon="mdi:water-percent"></ha-icon>` : A}${text}
        </button>`;
  }
  /** The thermostat's mode as an icon, lit while it heats or cools, and its target. It opens the thermostat. */
  thermostat(item) {
    const climate = item.climate;
    if (!climate || this.config.thermostat === false) return A;
    const mode = this.hass.formatEntityState?.(climate) ?? climate.state;
    const attributes = climate.attributes;
    const number = (value) => typeof value === "number" ? this.number(value, 1) : void 0;
    const low = number(attributes.target_temp_low);
    const high = number(attributes.target_temp_high);
    const target = climate.state === "off" ? void 0 : number(attributes.temperature) ?? (low && high ? `${low}\u2013${high}` : void 0);
    const action = String(attributes.hvac_action ?? "");
    const lit = action === "heating" || action === "cooling" ? action : "";
    const unit = this.hass.config?.unit_system?.temperature ?? item.unit;
    const full = [mode, target ? `${target} ${unit}`.trim() : ""].filter(Boolean).join(" \xB7 ");
    return b2`<button
            class="part thermo"
            title=${full}
            aria-label="${item.name} ${full}"
            @click=${(event) => this.openPart(event, climate.entity_id)}
        >
            <ha-icon class=${lit} icon=${MODE_ICONS[climate.state] ?? "mdi:thermostat"}></ha-icon>${target ? `${target}\xB0` : mode}
        </button>`;
  }
  openPart(event, entityId) {
    event.stopPropagation();
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }
  battery(item) {
    return b2`<ha-icon
            class="battery"
            icon="mdi:battery-alert-variant-outline"
            title=${this.format(this.text("common.battery_low"), { level: Math.round(item.battery) })}
        ></ha-icon>`;
  }
  /** A tile's curve, with its scale from one row of height up: the temperature's on the left and the humidity's on the right. */
  tilePlot(item, now) {
    const scaled = chartRowsOf(this.config) >= 1;
    const temperature = scaled ? curveBounds(this.series.get(item.entity) ?? [], now, item.temperature, temperatureSpan(item.unit)) : void 0;
    const humidityId = this.config.humidity_graph !== false ? item.config.humidity : void 0;
    const humidity = scaled && humidityId ? curveBounds(this.series.get(humidityId) ?? [], now, item.humidity, MIN_SPAN.humidity, HUMIDITY_LIMITS) : void 0;
    const plate = (value, side, digits, unit) => b2`<span class="look-plate ${side}">${this.number(value, digits)}${unit}</span>`;
    return b2`<span class="plot rows-${String(chartRowsOf(this.config)).replace(".", "-")}">
            ${this.curve(item, now, TILE_CURVE)}
            ${temperature ? [plate(temperature[1], "left top", 1, "\xB0"), plate(temperature[0], "left bottom", 1, "\xB0")] : A}
            ${humidity ? [plate(humidity[1], "right top", 0, " %"), plate(humidity[0], "right bottom", 0, " %")] : A}
        </span>`;
  }
  temperature(item) {
    return `${this.number(item.temperature, 1)} ${item.unit}`.trim();
  }
  temperatureHtml(item) {
    if (item.temperature === null) return b2`<span class="t" title=${this.text("common.unavailable")}>–</span>`;
    const status = item.status.temperature;
    return b2`<span class="t ${status ?? ""}" title=${status ? this.text(`common.${status}`) : A}
            >${this.number(item.temperature, 1)}<small>${item.unit}</small></span
        >`;
  }
  trend(item, now) {
    if (this.config.trend === false) return A;
    const threshold = cardDefaults(this.config, item.unit).trendThreshold;
    const trend = trendOf(this.series.get(item.entity) ?? [], now, item.temperature, threshold);
    if (!trend) return A;
    const icon = { up: "mdi:arrow-top-right", down: "mdi:arrow-bottom-right", flat: "mdi:arrow-right" }[trend];
    return b2`<ha-icon class="arrow ${trend}" icon=${icon} title=${this.text(`common.trend_${trend}`)}></ha-icon>`;
  }
  minMax(item, now) {
    if (this.config.min_max === false) return "";
    const range = extremes(this.series.get(item.entity) ?? [], this.statistics.get(item.entity), now, item.temperature);
    if (!range) return "";
    return `${this.number(range[0], 1)} \u2013 ${this.number(range[1], 1)} ${item.unit}`.trim();
  }
  // ---- The line ----
  /**
   * One row: the title, and the items outside their range or without a sensor by name and reading, as counts where the names
   * don't fit, with a popup that says what is wrong with each. With none of them, the range the readings are in. The rest
   * of the line opens the whole card.
   */
  line() {
    if (!this.items.length) {
      return b2`<ha-card class="line">
                <div class="look-line look-line-inset">${problem("setup", this.text("common.no_items"), { beside: true })}</div>
            </ha-card>`;
    }
    const summary = this.summary();
    const off = this.items.filter((item) => item.missing || outside(item));
    const now = rangeNow(this.items);
    const readings = now ? `${[...new Set([now.low, now.high].map((value) => this.number(value, 1)))].join(" \u2013 ")} ${now.unit}`.trim() : "";
    const title = this.shownTitle() || (summary?.count ? summary.short : summary?.full) || this.text("common.title");
    const label = [title, summary?.full, off.length ? off.map((item) => item.name).join(", ") : readings].filter(Boolean).join(", ");
    return b2`<ha-card class="line">
            <div
                class="look-line look-line-inset look-fit-${this.lineFit.rest}"
                role="button"
                tabindex="0"
                aria-haspopup="dialog"
                aria-label=${label}
                @click=${this.openDialog}
                @keydown=${this.lineKey}
            >
                ${this.disc(summary)}
                <span class="look-line-main">${title}</span>
                <span class="look-line-rest">
                    ${off.length ? [this.offRest("long", this.offWords(off)), this.offRest("short", this.offCounts(off))] : b2`<span class="look-rest-long">${readings}</span>`}
                </span>
            </div>
            ${off.length ? this.popBox(off) : A}
            <dialog
                class="look-dialog"
                aria-label=${title}
                @close=${this.dialogClosed}
                @pointerdown=${closeBeside}
                @click=${closeBeside}
            ></dialog>
        </ha-card>`;
  }
  /** One wording of the items something is wrong with. A hover shows their popup and a click or a tap pins it. */
  offRest(wording, content) {
    return b2`<span
            class="look-rest-${wording} ${this.pop === "pinned" ? "open" : ""}"
            @pointerenter=${(event) => event.pointerType !== "touch" && !this.pop && (this.pop = "shown")}
            @pointerleave=${() => this.pop === "shown" && (this.pop = void 0)}
            @click=${this.popClick}
            >${content}</span
        >`;
  }
  offWords(off) {
    return off.map((item, index) => {
      const { temperature } = item.status;
      if (item.missing) return b2`${index ? " \xB7 " : ""}${item.name} <span>–</span>`;
      const value = temperature ? `${this.number(item.temperature, 1)}\xB0` : `${this.number(item.humidity, 0)} %`;
      return b2`${index ? " \xB7 " : ""}${item.name} <span class=${temperature ?? "humid"}>${value}</span>`;
    });
  }
  offCounts(off) {
    const kinds = [
      { kind: "cold", icon: "mdi:snowflake", count: off.filter((item) => item.status.temperature === "cold").length },
      { kind: "warm", icon: "mdi:fire", count: off.filter((item) => item.status.temperature === "warm").length },
      { kind: "humid", icon: "mdi:water-percent", count: off.filter((item) => outside(item) && !item.status.temperature).length },
      { kind: "", icon: MISSING_ICON, count: off.filter((item) => item.missing).length }
    ];
    return kinds.filter(({ count }) => count).map(({ kind, icon, count }) => b2`<span class="look-rest-item ${kind}"><ha-icon icon=${icon}></ha-icon>${count}</span>`);
  }
  /**
   * The popup: a block for each item outside its range, with each reading that is out and the limit it has passed, and for
   * each one whose sensor is missing, with the sensor's ID.
   */
  popBox(off) {
    const degrees = (value, unit) => `${this.number(value, Number.isInteger(value) ? 0 : 1)} ${unit}`.trim();
    const reason = (value, limit, over) => this.format(this.text(over ? "common.over_limit" : "common.under_limit"), { value, limit });
    return b2`<div class="pop ${this.pop ?? ""} ${this.popAbove ? "above" : ""}" role="tooltip" ?hidden=${!this.pop}>
            <div class="pop-in look-scroll">
                ${off.map((item) => {
      if (item.missing) {
        return b2`<div class="pop-block">
                            <div class="pop-name"><ha-icon icon=${MISSING_ICON}></ha-icon><span>${item.name}</span></div>
                            <div>${this.text("common.missing")}</div>
                            <div class="pop-id">${item.entity}</div>
                        </div>`;
      }
      const { temperature, humidity } = item.status;
      const range = item.range;
      const icon = temperature === "cold" ? "mdi:snowflake" : temperature === "warm" ? "mdi:fire" : "mdi:water-percent";
      return b2`<div class="pop-block">
                        <div class="pop-name">
                            <ha-icon class=${temperature ?? "humid"} icon=${icon}></ha-icon><span>${item.name}</span>
                        </div>
                        ${temperature ? b2`<div>
                                      ${reason(
        this.temperature(item),
        degrees(temperature === "cold" ? range.temperatureMin : range.temperatureMax, item.unit),
        temperature === "warm"
      )}
                                  </div>` : A}
                        ${humidity ? b2`<div>
                                      ${reason(
        `${this.number(item.humidity, 0)} %`,
        degrees(humidity === "dry" ? range.humidityMin : range.humidityMax, "%"),
        humidity === "humid"
      )}
                                  </div>` : A}
                    </div>`;
    })}
            </div>
        </div>`;
  }
  closePop() {
    this.pop = void 0;
    document.removeEventListener("click", this.outsideClick, true);
    document.removeEventListener("keydown", this.popKey);
  }
  /** The popup goes under the line, or over it where the window has more room there, and scrolls past that room. */
  placePop(card) {
    const pop = card.querySelector(".pop");
    const inside = pop?.querySelector(".pop-in");
    if (!pop || !inside || !this.pop) return;
    const box = card.getBoundingClientRect();
    const below = window.innerHeight - box.bottom - POP_GAP_PX - POP_EDGE_PX;
    const over = box.top - POP_GAP_PX - POP_EDGE_PX;
    const frame = pop.offsetHeight - inside.clientHeight;
    const above = inside.scrollHeight + frame > below && over > below;
    inside.style.maxHeight = `${Math.max((above ? over : below) - frame, POP_LEAST_PX)}px`;
    markBar(this, inside);
    if (above !== this.popAbove) this.popAbove = above;
  }
  stopFollowing() {
    window.removeEventListener("resize", this.place);
    window.removeEventListener("scroll", this.place, true);
    this.grown?.disconnect();
  }
  // ---- The curves ----
  /** The last 24 hours' temperature, and the humidity's behind it, each scaled to its own values. */
  curve(item, now, box) {
    const line = (list) => list.map(([x2, y3]) => `${x2.toFixed(2)},${y3.toFixed(2)}`).join(" ");
    const temperature = points(
      this.series.get(item.entity) ?? [],
      now,
      item.temperature,
      temperatureSpan(item.unit),
      box.width,
      box.height
    );
    const humidity = this.config.humidity_graph !== false && item.config.humidity ? points(
      this.series.get(item.config.humidity) ?? [],
      now,
      item.humidity,
      MIN_SPAN.humidity,
      box.width,
      box.height,
      HUMIDITY_LIMITS
    ) : [];
    return b2`<svg class="curve" viewBox="0 0 ${box.width} ${box.height}" preserveAspectRatio="none" aria-hidden="true">
            ${this.grid(now, box)} ${humidity.length ? w`<polyline class="hum" points=${line(humidity)} />` : A}
            ${temperature.length ? w`<polyline class="fill" points="0,${box.height} ${line(temperature)} ${box.width},${box.height}" />
                          <polyline class="temp" points=${line(temperature)} />` : A}
        </svg>`;
  }
  /** The curve's grid: its quarters across, and down it every six hours of the clock. */
  grid(now, box) {
    const since = now - HISTORY_HOURS * HOUR_MS2;
    const hour = new Date(since);
    hour.setMinutes(0, 0, 0);
    const times = [];
    for (let time = hour.getTime() + HOUR_MS2; time < now; time += HOUR_MS2) {
      if (new Date(time).getHours() % 6 === 0) times.push(time);
    }
    return w`${[0.25, 0.5, 0.75].map((share) => w`<line class="grid" x1="0" x2=${box.width} y1=${share * box.height} y2=${share * box.height} />`)}
            ${times.map((time) => {
      const x2 = (time - since) / (now - since) * box.width;
      return w`<line class="grid" x1=${x2} x2=${x2} y1="0" y2=${box.height} />`;
    })}`;
  }
  /**
   * The tooltip over a curve: the time under the mouse, the temperature and humidity nearest it, and a line down the
   * curve with a dot on each line. Drawn by hand, not with the redraw of the card, as it follows every movement of the
   * mouse. A finger's tap opens the item instead.
   */
  tip(event, item, now, height) {
    const card = this.renderRoot.querySelector("ha-card");
    const tip = card?.querySelector(":scope > .look-tip");
    const marker = card?.querySelector(":scope > .marker");
    const curve = event.currentTarget.querySelector(".curve");
    if (!card || !tip || !marker || !curve || event.pointerType === "touch") return;
    const box = curve.getBoundingClientRect();
    const over = event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
    if (!over) return this.hideTip();
    const since = now - HISTORY_HOURS * HOUR_MS2;
    const at = since + (event.clientX - box.left) / box.width * (now - since);
    const temperature = readingAt(this.series.get(item.entity) ?? [], now, item.temperature, temperatureSpan(item.unit), at, height);
    if (!temperature) return this.hideTip();
    const humidityId = this.config.humidity_graph !== false ? item.config.humidity : void 0;
    const humidity = humidityId ? readingAt(this.series.get(humidityId) ?? [], now, item.humidity, MIN_SPAN.humidity, at, height, HUMIDITY_LIMITS) : void 0;
    const cardBox = card.getBoundingClientRect();
    const left = cardBox.left + card.clientLeft;
    const top = cardBox.top + card.clientTop;
    const x2 = box.left - left + (temperature.time - since) / (now - since) * box.width;
    marker.style.left = `${x2}px`;
    marker.style.top = `${box.top - top}px`;
    marker.style.height = `${box.height}px`;
    const dot = (reading, kind) => Object.assign(document.createElement("b"), { className: kind, style: `top: ${reading.y / height * 100}%` });
    marker.replaceChildren(document.createElement("span"), ...humidity ? [dot(humidity, "hum")] : [], dot(temperature, "temp"));
    marker.hidden = false;
    const readings = [
      `${this.number(temperature.value, 1)} ${item.unit}`.trim(),
      ...humidity ? [`${this.number(humidity.value, 0)} %`] : []
    ].join(" \xB7 ");
    tip.replaceChildren(
      ...[this.when(temperature.time, now), readings].map(
        (line) => Object.assign(document.createElement("div"), { textContent: line })
      )
    );
    tip.hidden = false;
    const half = tip.offsetWidth / 2;
    tip.style.left = `${Math.min(card.clientWidth - half - 4, Math.max(half + 4, x2))}px`;
    tip.style.top = `${box.top - top - 6}px`;
  }
  /** A time of the last 24 hours, with its weekday when it was not today. */
  when(time, now) {
    const today = new Date(time).toDateString() === new Date(now).toDateString();
    return timeText(this.language(), time, !today);
  }
  // ---- Texts ----
  language() {
    return this.hass?.locale?.language ?? this.hass?.language ?? browserLanguage();
  }
  text(key) {
    return translate(this.language(), key);
  }
  format(text, values) {
    return text.replace(/\{(\w+)\}/g, (match, key) => key in values ? String(values[key]) : match);
  }
  number(value, digits) {
    return numberText(this.language(), value, digits);
  }
  static get styles() {
    return styles;
  }
};
__decorateClass([
  n4({ attribute: false })
], ClimateOverviewCard.prototype, "hass", 2);
__decorateClass([
  n4({ attribute: false })
], ClimateOverviewCard.prototype, "layout", 2);
__decorateClass([
  r5()
], ClimateOverviewCard.prototype, "config", 2);
__decorateClass([
  r5()
], ClimateOverviewCard.prototype, "series", 2);
__decorateClass([
  r5()
], ClimateOverviewCard.prototype, "statistics", 2);
__decorateClass([
  r5()
], ClimateOverviewCard.prototype, "narrow", 2);
__decorateClass([
  r5()
], ClimateOverviewCard.prototype, "tight", 2);
__decorateClass([
  r5()
], ClimateOverviewCard.prototype, "filled", 2);
__decorateClass([
  r5()
], ClimateOverviewCard.prototype, "share", 2);
__decorateClass([
  r5()
], ClimateOverviewCard.prototype, "inline", 2);
__decorateClass([
  r5()
], ClimateOverviewCard.prototype, "lineFit", 2);
__decorateClass([
  r5()
], ClimateOverviewCard.prototype, "pop", 2);
__decorateClass([
  r5()
], ClimateOverviewCard.prototype, "popAbove", 2);
ClimateOverviewCard = __decorateClass([
  t3("climate-overview-card")
], ClimateOverviewCard);
export {
  ClimateOverviewCard
};
