/*! climate-overview-card 1.0.0 | MIT License */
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
var CARD_VERSION = "1.0.0";
var DEFAULT_SCROLL_INDICATOR = "both";
var CELSIUS = { temperature_min: 19, temperature_max: 23, trend_threshold: 0.2 };
var FAHRENHEIT = { temperature_min: 66, temperature_max: 73, trend_threshold: 0.4 };
var DEFAULT_HUMIDITY = { humidity_min: 30, humidity_max: 60 };
var DEFAULT_BATTERY_THRESHOLD = 20;
var HISTORY_HOURS = 24;
var REFETCH_MS = 5 * 6e4;
var MIN_SPAN = { celsius: 5, fahrenheit: 9, humidity: 25 };

// src/fade.ts
var SCROLL_INDICATORS = ["both", "fade", "scrollbar"];
function validScrollIndicator(config) {
  return config.scroll_indicator === void 0 || config.scroll_indicator === null || SCROLL_INDICATORS.includes(config.scroll_indicator);
}
function scrollIndicator(config, fallback) {
  return config.scroll_indicator ?? fallback;
}
function scrollIndicatorSchema(text) {
  return [
    {
      name: "scroll_indicator",
      selector: {
        select: {
          mode: "dropdown",
          options: SCROLL_INDICATORS.map((value) => ({ value, label: text(`editor.scroll_indicator_${value}`) }))
        }
      }
    }
  ];
}
function scrollIndicatorData(config, fallback) {
  return { ...config, scroll_indicator: scrollIndicator(config, fallback) };
}
function tidyScrollIndicator(config, fallback) {
  const tidied = { ...config };
  if (scrollIndicator(tidied, fallback) === fallback) {
    delete tidied.scroll_indicator;
  }
  return tidied;
}
var fadeStyles = i`
    .fades {
        --fade-length: min(24px, 25%);
        scroll-padding-block: calc(var(--fade-top-offset, 0px) + var(--fade-length, 24px)) var(--fade-length, 24px);
    }

    .fade-top {
        mask-image: linear-gradient(
            to bottom,
            #000 var(--fade-top-offset, 0px),
            transparent var(--fade-top-offset, 0px),
            #000 calc(var(--fade-top-offset, 0px) + var(--fade-length, 24px))
        );
    }

    .fade-bottom {
        mask-image: linear-gradient(to top, transparent, #000 var(--fade-length, 24px));
    }

    .fade-top.fade-bottom {
        mask-image: linear-gradient(
            to bottom,
            #000 var(--fade-top-offset, 0px),
            transparent var(--fade-top-offset, 0px),
            #000 calc(var(--fade-top-offset, 0px) + var(--fade-length, 24px)),
            #000 calc(100% - var(--fade-length, 24px)),
            transparent
        );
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
  constructor(host, parts, indicator) {
    this.host = host;
    this.parts = parts;
    this.indicator = indicator;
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
    const indicator = this.indicator();
    const now = new Set(indicator === "scrollbar" ? [] : this.parts());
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
      part.classList.toggle("scroll-hidden", indicator === "fade");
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

// src/height.ts
var HEIGHT_MODES = ["auto", "fixed", "max"];
var pixels = (value) => value == null || typeof value === "number" && Number.isFinite(value) && value > 0;
function validHeight(config) {
  return (config.height_mode == null || HEIGHT_MODES.includes(config.height_mode)) && pixels(config.height) && pixels(config.max_height);
}
function heightMode(config) {
  return config.height_mode ?? (config.height ? "fixed" : config.max_height ? "max" : "auto");
}
var ROW_HEIGHT = 56;
var ROW_GAP = 8;
function heightStyle(config, layout, minimum = 0) {
  const rows = config.grid_options ? config.grid_options.rows : config.layout_options?.grid_rows;
  if (layout === "grid" && typeof rows === "number") {
    return "height: 100%";
  }
  const mode = heightMode(config);
  if (mode === "fixed" && config.height) {
    return `height: ${Math.max(config.height, minimum)}px`;
  }
  return mode === "max" && config.max_height ? `max-height: ${Math.max(config.max_height, minimum)}px` : "";
}
function gridMinRows(minimum) {
  return Math.max(1, Math.ceil((minimum + ROW_GAP) / (ROW_HEIGHT + ROW_GAP)));
}
function heightCardSize(config, content, minimum = 0) {
  const mode = heightMode(config);
  if (mode === "fixed" && config.height) {
    return Math.max(1, Math.round(Math.max(config.height, minimum) / 50));
  }
  return mode === "max" && config.max_height ? Math.max(1, Math.min(content, Math.round(Math.max(config.max_height, minimum) / 50))) : content;
}

// src/rows.ts
var ROW_STEPS = ["full", "half"];
var ROW_PX = 64;
var ROW_GAP_PX = 8;
function validRowStep(config) {
  return config.row_step === void 0 || config.row_step === null || ROW_STEPS.includes(config.row_step);
}
var step = (config) => config.row_step === "half" ? ROW_PX / 2 : ROW_PX;
var SLACK_PX = 0.01;
function drawnScale(card) {
  const layout = Number.parseFloat(getComputedStyle(card).width) || 0;
  const drawn = card.getBoundingClientRect().width;
  return layout > 0 && drawn > 0 ? drawn / layout : 1;
}
function filledHeight(content, config, limit = Infinity) {
  return Math.min(Math.max(1, Math.ceil((content - SLACK_PX + ROW_GAP_PX) / step(config))) * step(config) - ROW_GAP_PX, limit);
}
function spareRoom(filled, content) {
  return Math.max(0, Math.floor(filled - content + SLACK_PX));
}
function fillLimit(config, layout, minimum = 0) {
  const rows = config.grid_options ? config.grid_options.rows : config.layout_options?.grid_rows;
  if (layout !== "grid" || typeof rows === "number") {
    return 0;
  }
  const mode = heightMode(config);
  if (mode === "fixed" && config.height) {
    return 0;
  }
  if (mode !== "max" || !config.max_height) {
    return Infinity;
  }
  const down = Math.floor((config.max_height + ROW_GAP_PX) / step(config)) * step(config) - ROW_GAP_PX;
  return Math.max(down, filledHeight(minimum, config));
}
function filledStyle(config, layout, minimum, filled) {
  const limit = fillLimit(config, layout, minimum);
  if (!limit) {
    return heightStyle(config, layout, minimum);
  }
  return [limit < Infinity && `max-height: ${limit}px`, filled && `min-height: ${filled}px`].filter(Boolean).join("; ");
}
function rowStepSchema(config, text) {
  if (heightMode(config) === "fixed" && config.height) {
    return [];
  }
  return [
    {
      name: "row_step",
      selector: {
        select: { mode: "dropdown", options: ROW_STEPS.map((value) => ({ value, label: text(`editor.row_step_${value}`) })) }
      }
    }
  ];
}
function rowStepData(config) {
  return { ...config, row_step: config.row_step ?? "full" };
}
function tidyRowStep(config) {
  const tidied = { ...config };
  if (tidied.row_step !== "half" || heightMode(tidied) === "fixed" && tidied.height) {
    delete tidied.row_step;
  }
  return tidied;
}

// src/config.ts
var ON_BY_DEFAULT = ["trend", "min_max", "humidity_graph", "thermostat", "battery", "comfort", "summary"];
var OWN_BOUNDS = ["temperature_min", "temperature_max", "humidity_min", "humidity_max"];
function editorDefaults(unit) {
  const base = unit === "\xB0F" ? FAHRENHEIT : CELSIUS;
  return { ...base, ...DEFAULT_HUMIDITY, battery_threshold: DEFAULT_BATTERY_THRESHOLD, layout: "rows", columns: "auto" };
}
var empty = (value) => value === void 0 || value === null || String(value) === "";
function tidyConfig(value, unit) {
  const config = tidyScrollIndicator(tidyRowStep({ ...value }), DEFAULT_SCROLL_INDICATOR);
  const record = config;
  for (const [key, fallback] of Object.entries(editorDefaults(unit))) {
    if (record[key] === fallback) delete record[key];
  }
  for (const key of ON_BY_DEFAULT) {
    if (config[key] === true) delete config[key];
  }
  if (config.layout !== "tiles") delete config.columns;
  if (config.title == null) delete config.title;
  for (const key of Object.keys(record)) {
    if (key !== "title" && empty(record[key])) delete record[key];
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
function batteryOf(hass, entity) {
  const device = hass.entities?.[entity]?.device_id;
  if (!device || !hass.entities) return void 0;
  for (const entry of Object.values(hass.entities)) {
    if (entry?.device_id !== device || !entry.entity_id.startsWith("sensor.")) continue;
    const state = hass.states[entry.entity_id];
    if (state?.attributes.device_class !== "battery") continue;
    const level = numberOf(state);
    if (level !== null) return { entity: entry.entity_id, level };
  }
  return void 0;
}
function itemsOf(hass, config) {
  const seen = /* @__PURE__ */ new Set();
  const configured = (config.items ?? []).filter((item) => {
    if (!item?.temperature || !hass.states[item.temperature] || seen.has(item.temperature)) return false;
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
    const unit = String(state.attributes.unit_of_measurement ?? "");
    const area = areaOf(hass, item.temperature);
    const areaName = area && areaCounts.get(area) === 1 ? hass.areas?.[area]?.name : void 0;
    const temperature = numberOf(state);
    const humidity = item.humidity ? numberOf(hass.states[item.humidity]) : null;
    const range = rangeOf(config, item, unit);
    const battery = batteryOf(hass, item.temperature);
    return {
      config: item,
      entity: item.temperature,
      name: item.name || areaName || deviceName(hass, state),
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
    const group = groups.get(item.unit) ?? [];
    for (const sensor of [item.entity, item.config.humidity]) if (sensor && !group.includes(sensor)) group.push(sensor);
    groups.set(item.unit, group);
  }
  return groups;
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
    invalid_height: "Invalid height. height and max_height must be positive numbers of pixels, and height_mode auto, fixed or max.",
    invalid_row_step: "Invalid rounding. row_step must be full or half.",
    invalid_scroll_indicator: "Invalid scroll_indicator. It must be both, fade or scrollbar.",
    no_items: "No sensors yet. Add them in the card's settings.",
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
    trend_flat: "Steady"
  },
  editor: {
    title: "Title",
    title_helper: "Leave empty to hide the title",
    layout: "Layout",
    layout_rows: "Rows",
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
    item_missing: "Sensor not found",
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
    show_section: "What each sensor shows",
    trend: "Trend arrow",
    trend_threshold: "Trend threshold",
    trend_threshold_helper: "How much the temperature must change in an hour before the arrow shows it rising or falling",
    min_max: "Lowest and highest of the last 24 hours",
    humidity_graph: "Humidity in the graph",
    thermostat: "Thermostat",
    battery: "Low battery warning",
    battery_threshold: "Warn below",
    comfort_section: "Comfort range",
    comfort: "Use a comfort range",
    comfort_helper: "A sensor outside the range is highlighted",
    temperature_min: "Lowest comfortable temperature",
    temperature_max: "Highest comfortable temperature",
    humidity_min: "Lowest comfortable humidity",
    humidity_max: "Highest comfortable humidity",
    summary: "Count in the title",
    row_step: "Rounding in a sections view",
    row_step_helper: "With automatic row height, the card's height is rounded up to whole rows, or to half rows to save space",
    row_step_full: "Whole rows",
    row_step_half: "Half rows",
    scroll_indicator: "Scrolling",
    scroll_indicator_helper: "Shown when the card's height is limited and its content doesn't all fit",
    scroll_indicator_both: "Faded edge and scrollbar",
    scroll_indicator_fade: "Faded edge",
    scroll_indicator_scrollbar: "Scrollbar"
  }
};

// src/localize/languages/fi.json
var fi_default = {
  common: {
    name: "Olosuhdekatsaus-kortti",
    description: "Monta l\xE4mp\xF6tila- ja kosteusanturia kerralla, niiden suunta, viimeiset 24 tuntia ja mukavuusalue",
    title: "Olosuhteet",
    invalid_configuration: "Virheelliset asetukset",
    invalid_height: "Virheellinen korkeus. Korkeuksien (height ja max_height) on oltava positiivisia lukuja pikselein\xE4, ja korkeustilan (height_mode) auto, fixed tai max.",
    invalid_row_step: "Virheellinen py\xF6ristys. Py\xF6ristyksen (row_step) on oltava full tai half.",
    invalid_scroll_indicator: "Virheellinen scroll_indicator. Sen on oltava both, fade tai scrollbar.",
    no_items: "Ei viel\xE4 antureita. Lis\xE4\xE4 ne kortin asetuksista.",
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
    trend_flat: "Tasainen"
  },
  editor: {
    title: "Otsikko",
    title_helper: "J\xE4t\xE4 tyhj\xE4ksi, niin otsikkoa ei n\xE4ytet\xE4",
    layout: "Asettelu",
    layout_rows: "Rivit",
    layout_tiles: "Laatat",
    layout_compact: "Kompakti",
    columns: "Sarakkeet",
    columns_auto: "Niin monta kuin mahtuu",
    items: "Anturit",
    items_none: "Ei viel\xE4 antureita",
    item_add: "Lis\xE4\xE4 l\xE4mp\xF6tila-anturi",
    fill: "T\xE4yt\xE4 alueista",
    item_up: "Siirr\xE4 yl\xF6s",
    item_down: "Siirr\xE4 alas",
    item_remove: "Poista",
    item_missing: "Anturia ei l\xF6ydy",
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
    show_section: "Mit\xE4 anturista n\xE4ytet\xE4\xE4n",
    trend: "Trendinuoli",
    trend_threshold: "Trendin kynnys",
    trend_threshold_helper: "Kuinka paljon l\xE4mp\xF6tilan on muututtava tunnissa, jotta nuoli n\xE4ytt\xE4\xE4 sen nousevan tai laskevan",
    min_max: "Viimeisen 24 tunnin alin ja ylin",
    humidity_graph: "Kosteus kuvaajassa",
    thermostat: "Termostaatti",
    battery: "Paristovaroitus",
    battery_threshold: "Varoitusraja",
    comfort_section: "Mukavuusalue",
    comfort: "K\xE4yt\xE4 mukavuusaluetta",
    comfort_helper: "Alueen ulkopuolella oleva anturi korostetaan",
    temperature_min: "Alin mukava l\xE4mp\xF6tila",
    temperature_max: "Ylin mukava l\xE4mp\xF6tila",
    humidity_min: "Alin mukava kosteus",
    humidity_max: "Ylin mukava kosteus",
    summary: "M\xE4\xE4r\xE4 otsikossa",
    row_step: "Py\xF6ristys osioihin jaetussa n\xE4kym\xE4ss\xE4",
    row_step_helper: "Automaattisella rivikorkeudella kortin korkeus py\xF6ristet\xE4\xE4n yl\xF6sp\xE4in kokonaisiin riveihin, tai tilan s\xE4\xE4st\xE4miseksi puolikkaisiin riveihin",
    row_step_full: "Kokonaisiin riveihin",
    row_step_half: "Puolikkaisiin riveihin",
    scroll_indicator: "Vieritys",
    scroll_indicator_helper: "N\xE4kyy, kun kortin korkeus on rajattu eik\xE4 koko sis\xE4lt\xF6 mahdu siihen",
    scroll_indicator_both: "H\xE4ivytetty reuna ja vierityspalkki",
    scroll_indicator_fade: "H\xE4ivytetty reuna",
    scroll_indicator_scrollbar: "Vierityspalkki"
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

// src/editor.ts
var TEMPERATURE = { domain: "sensor", device_class: "temperature" };
var HUMIDITY = { domain: "sensor", device_class: "humidity" };
var TYPING_MS = 350;
var bound = (name, unit) => ({ name, selector: { number: { mode: "box", step: 0.5, unit_of_measurement: unit } } });
function itemSchema(item, unit, text) {
  return [
    { name: "temperature", required: true, selector: { entity: { filter: TEMPERATURE } } },
    { name: "humidity", selector: { entity: { filter: HUMIDITY } } },
    { name: "name", selector: { text: {} } },
    { name: "climate", selector: { entity: { filter: { domain: "climate" } } } },
    { name: "group", selector: { text: {} } },
    {
      name: "comfort",
      selector: {
        select: {
          mode: "dropdown",
          options: ["card", "own", "none"].map((value) => ({ value, label: text(`editor.item_comfort_${value}`) }))
        }
      }
    },
    ...item.comfort === "own" ? [bound("temperature_min", unit), bound("temperature_max", unit), bound("humidity_min", "%"), bound("humidity_max", "%")] : []
  ];
}
function schema(config, text, unit) {
  const toggle = (name) => ({ name, selector: { boolean: {} } });
  return [
    {
      type: "expandable",
      name: "show_section",
      flatten: true,
      schema: [
        toggle("trend"),
        ...config.trend !== false ? [
          {
            name: "trend_threshold",
            selector: { number: { min: 0, mode: "box", step: 0.1, unit_of_measurement: `${unit}/h` } }
          }
        ] : [],
        toggle("min_max"),
        toggle("humidity_graph"),
        toggle("thermostat"),
        toggle("battery"),
        ...config.battery !== false ? [{ name: "battery_threshold", selector: { number: { min: 0, max: 100, mode: "box", unit_of_measurement: "%" } } }] : []
      ]
    },
    {
      type: "expandable",
      name: "comfort_section",
      flatten: true,
      schema: [
        toggle("comfort"),
        ...config.comfort !== false ? [
          bound("temperature_min", unit),
          bound("temperature_max", unit),
          bound("humidity_min", "%"),
          bound("humidity_max", "%"),
          toggle("summary")
        ] : []
      ]
    },
    ...rowStepSchema(config, text),
    ...scrollIndicatorSchema(text)
  ];
}
var ClimateOverviewCardEditor = class extends i4 {
  constructor() {
    super(...arguments);
    this.config = { type: "custom:climate-overview-card" };
    this.fill = () => {
      const items = this.config.items ?? [];
      this.commit({ ...this.config, items: [...items, ...itemsFromAreas(this.hass, items)] });
    };
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    if (this.pending !== void 0) this.send();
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
    const text = (key) => this.text(key);
    const data = {
      ...editorDefaults(this.unit()),
      ...Object.fromEntries(ON_BY_DEFAULT.map((key) => [key, true])),
      ...this.config,
      columns: String(this.config.columns ?? "auto")
    };
    const layoutSchema = [
      { name: "title", selector: { text: {} } },
      {
        name: "layout",
        selector: {
          select: {
            mode: "dropdown",
            options: ["rows", "tiles", "compact"].map((value) => ({ value, label: text(`editor.layout_${value}`) }))
          }
        }
      },
      ...this.config.layout === "tiles" ? [
        {
          name: "columns",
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
      ] : []
    ];
    const form = (entries) => b2`<ha-form
                .hass=${this.hass}
                .data=${scrollIndicatorData(rowStepData(data), DEFAULT_SCROLL_INDICATOR)}
                .schema=${entries}
                .computeLabel=${(entry) => this.text(`editor.${entry.name}`)}
                .computeHelper=${(entry) => this.helper(entry.name)}
                @value-changed=${this.valueChanged}
            ></ha-form>`;
    return b2`${form(layoutSchema)} ${this.items()} ${form(schema(this.config, text, this.unit()))}`;
  }
  /** The items in their order, each opening its own settings under it, with buttons to move and remove it. */
  items() {
    const hass = this.hass;
    const items = this.config.items ?? [];
    const shown = itemsOf(hass, { ...this.config, items });
    const row = (item, index) => {
      const found = shown.find((s5) => s5.entity === item.temperature);
      const open = this.open === index;
      const number = (value, digits) => new Intl.NumberFormat(this.language(), { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
      const reading = found ? [
        found.temperature === null ? this.text("common.unavailable") : `${number(found.temperature, 1)} ${found.unit}`,
        found.humidity === null ? "" : `${number(found.humidity, 0)} %`
      ].filter(Boolean).join(" \xB7 ") : this.text("editor.item_missing");
      return b2`<div class="item ${open ? "open" : ""}">
                    <button class="pick" @click=${() => this.open = open ? void 0 : index}>
                        <span class="text">
                            <b>${found?.name ?? item.temperature}${item.group ? b2`<span class="chip">${item.group}</span>` : A}</b>
                            <small>${reading}</small>
                        </span>
                        <ha-icon class="chev" icon=${open ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
                    </button>
                    <button class="act" title=${this.text("editor.item_up")} ?disabled=${index === 0} @click=${() => this.move(index, -1)}>
                        <ha-icon icon="mdi:arrow-up"></ha-icon>
                    </button>
                    <button
                        class="act"
                        title=${this.text("editor.item_down")}
                        ?disabled=${index === items.length - 1}
                        @click=${() => this.move(index, 1)}
                    >
                        <ha-icon icon="mdi:arrow-down"></ha-icon>
                    </button>
                    <button class="act" title=${this.text("editor.item_remove")} @click=${() => this.removeItem(index)}>
                        <ha-icon icon="mdi:delete-outline"></ha-icon>
                    </button>
                </div>
                ${open ? this.itemForm(item, index, found?.name) : A}`;
    };
    return b2`<div class="items">
            <div class="heading">${this.text("editor.items")}<span>${items.length}</span></div>
            ${items.length ? items.map(row) : b2`<div class="none">${this.text("editor.items_none")}</div>`}
            <ha-form
                class="add"
                .hass=${hass}
                .data=${{}}
                .schema=${[{ name: "add", selector: { entity: { filter: TEMPERATURE } } }]}
                .computeLabel=${() => this.text("editor.item_add")}
                @value-changed=${(event) => this.add(event.detail.value.add)}
            ></ha-form>
            <button class="fill" @click=${this.fill}><ha-icon icon="mdi:home-search-outline"></ha-icon>${this.text("editor.fill")}</button>
        </div>`;
  }
  itemForm(item, index, shown) {
    const entries = itemSchema(item, this.unit(), (key) => this.text(key));
    return b2`<div class="item-form">
            <ha-form
                .hass=${this.hass}
                .data=${{ comfort: "card", ...item }}
                .schema=${entries}
                .computeLabel=${(entry) => this.text(`editor.item_${entry.name}`)}
                .computeHelper=${(entry) => entry.name === "name" && !item.name && shown ? this.format("editor.item_name_default", { name: shown }) : this.helper(`item_${entry.name}`)}
                @value-changed=${(event) => this.setItem(index, event.detail.value)}
            ></ha-form>
        </div>`;
  }
  setItem(index, item) {
    const items = [...this.config.items ?? []];
    items[index] = item;
    this.commit({ ...this.config, items }, true);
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
    const items = this.config.items ?? [];
    if (items.some((item) => item.temperature === entity)) return;
    this.commit({ ...this.config, items: [...items, { temperature: entity }] });
  }
  valueChanged(event) {
    const value = { ...event.detail.value, items: this.config.items };
    const columns = value.columns;
    value.columns = columns === void 0 || columns === "auto" ? void 0 : Number(columns);
    this.commit(value, true);
  }
  /** Tidies a configuration and hands it to Home Assistant. */
  commit(value, typed = false) {
    const config = tidyConfig(value, this.unit());
    this.config = config;
    window.clearTimeout(this.pending);
    if (typed) this.pending = window.setTimeout(() => this.send(), TYPING_MS);
    else this.send();
  }
  send() {
    window.clearTimeout(this.pending);
    this.pending = void 0;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this.config }, bubbles: true, composed: true }));
  }
  format(key, values) {
    return Object.entries(values).reduce((text, [name, value]) => text.replace(`{${name}}`, value), this.text(key));
  }
  text(key) {
    return translate(this.language(), key);
  }
  helper(name) {
    const key = `editor.${name}_helper`;
    const helper = translate(this.language(), key);
    return helper === key ? void 0 : helper;
  }
  language() {
    return this.hass?.locale?.language ?? this.hass?.language ?? browserLanguage();
  }
};
ClimateOverviewCardEditor.styles = i`
        .items {
            margin: 16px 0;
        }
        .heading {
            display: flex;
            justify-content: space-between;
            font-weight: 500;
            margin-bottom: 6px;
        }
        .heading span,
        .none {
            color: var(--secondary-text-color);
            font-weight: 400;
        }
        .item {
            display: flex;
            align-items: center;
            border-radius: 8px;
        }
        .item.open {
            background: var(--secondary-background-color);
            border-radius: 8px 8px 0 0;
        }
        button {
            font: inherit;
            color: inherit;
            background: none;
            border: 0;
            cursor: pointer;
        }
        .pick {
            flex: 1;
            min-width: 0;
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 6px;
            text-align: left;
            border-radius: 8px;
        }
        .item:not(.open) .pick:hover {
            background: var(--secondary-background-color);
        }
        .text {
            flex: 1;
            min-width: 0;
            display: flex;
            flex-direction: column;
        }
        .text b {
            font-weight: 500;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .text small {
            color: var(--secondary-text-color);
            font-size: 12px;
        }
        .chip {
            margin-left: 6px;
            padding: 1px 7px;
            border-radius: 999px;
            font-size: 11px;
            font-weight: 400;
            background: color-mix(in srgb, var(--primary-color) 20%, transparent);
            color: var(--primary-color);
        }
        .chev,
        .act {
            color: var(--secondary-text-color);
        }
        .act {
            flex: none;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            display: grid;
            place-items: center;
        }
        .act:hover:not(:disabled) {
            background: var(--secondary-background-color);
            color: var(--primary-text-color);
        }
        .act:disabled {
            opacity: 0.35;
            cursor: default;
        }
        .item-form {
            background: var(--secondary-background-color);
            border-radius: 0 0 8px 8px;
            padding: 4px 12px 12px;
            margin-bottom: 6px;
        }
        .add {
            display: block;
            margin-top: 8px;
        }
        .fill {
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
    `;
__decorateClass([
  n4({ attribute: false })
], ClimateOverviewCardEditor.prototype, "hass", 2);
__decorateClass([
  r5()
], ClimateOverviewCardEditor.prototype, "config", 2);
__decorateClass([
  r5()
], ClimateOverviewCardEditor.prototype, "open", 2);
ClimateOverviewCardEditor = __decorateClass([
  t3("climate-overview-card-editor")
], ClimateOverviewCardEditor);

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
var LAYOUTS = ["rows", "tiles", "compact"];
var HEADER_PX = 34;
var ITEM_PX = { rows: 47, tiles: 106, compact: 54 };
var TILE_LINE_PX = 16;
var FRAME_PX = 24;
var INLINE_GAP_PX = 12;
var INLINE_SPARE_PX = 24;
var SCALE_MIN_PX = 64;
var ROW_CURVE = { width: 100, height: 26 };
var TILE_CURVE = { width: 100, height: 32 };
var HUMIDITY_LIMITS = [0, 100];
var blank = (name) => !name.trim();
var px = (value) => parseFloat(value) || 0;
var CARD_PARTS = [".hd", ".list"].map((part) => `:scope > ${part}`).join(", ");
var ClimateOverviewCard = class extends i4 {
  constructor() {
    super();
    this.series = /* @__PURE__ */ new Map();
    this.statistics = /* @__PURE__ */ new Map();
    this.filled = 0;
    this.share = 0;
    this.lines = 0;
    this.scrolls = false;
    this.inline = false;
    this.fetchedFor = "";
    this.fetchedAt = 0;
    this.fetching = false;
    this.resizes = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(() => this.measureSoon());
    this.items = [];
    this.watched = [];
    this.hideTip = () => {
      for (const part of this.renderRoot.querySelectorAll("ha-card > .tip, ha-card > .marker")) part.hidden = true;
    };
    new ScrollFade(
      this,
      () => this.heightStyle() ? this.renderRoot.querySelectorAll(".list") : [],
      () => scrollIndicator(this.config ?? {}, DEFAULT_SCROLL_INDICATOR)
    );
  }
  static getConfigElement() {
    return document.createElement("climate-overview-card-editor");
  }
  /** Every area's sensors, so the card shows something from the card picker. */
  static getStubConfig(hass) {
    return { items: hass ? itemsFromAreas(hass) : [] };
  }
  setConfig(config) {
    const columns = config?.columns;
    if (!config || config.items !== void 0 && !Array.isArray(config.items) || config.layout !== void 0 && !LAYOUTS.includes(config.layout) || columns !== void 0 && columns !== "auto" && !(Number.isInteger(columns) && columns >= 1 && columns <= 6) || (config.items ?? []).some(
      (item) => !item || typeof item.temperature !== "string" || !["card", "own", "none", void 0].includes(item.comfort)
    )) {
      throw new Error(translate(browserLanguage(), "common.invalid_configuration"));
    }
    if (!validHeight(config)) throw new Error(translate(browserLanguage(), "common.invalid_height"));
    if (!validRowStep(config)) throw new Error(translate(browserLanguage(), "common.invalid_row_step"));
    if (!validScrollIndicator(config)) throw new Error(translate(browserLanguage(), "common.invalid_scroll_indicator"));
    this.config = { ...config };
  }
  getCardSize() {
    return heightCardSize(this.config ?? {}, 1 + Math.min(this.items.length, 8), this.minimumHeight());
  }
  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto", min_rows: gridMinRows(this.minimumHeight()) };
  }
  layoutOf() {
    return this.config?.layout ?? "rows";
  }
  minimumHeight() {
    const layout = this.layoutOf();
    return FRAME_PX + (this.hasHeader() ? HEADER_PX : 0) + ITEM_PX[layout] + (layout === "tiles" ? this.tileLines() * TILE_LINE_PX : 0);
  }
  /**
   * The lines a tile can have over its readings and curve, from the configuration alone: the name unless every item's is
   * blank, the lowest and highest, and the thermostat where an item has one.
   */
  tileLines() {
    const config = this.config ?? {};
    const items = config.items ?? [];
    const named = !items.length || items.some((item) => item.name === void 0 || !blank(item.name));
    const thermostat = config.thermostat !== false && items.some((item) => item.climate);
    return Number(named) + Number(config.min_max !== false) + Number(thermostat);
  }
  hasHeader() {
    const config = this.config ?? {};
    return this.shownTitle() !== "" || config.comfort !== false && config.summary !== false;
  }
  /** The title shown: the default when none is set, and none for an empty or blank one, which takes no room. */
  shownTitle() {
    const title = this.config?.title;
    return title === void 0 ? this.text("common.title") : blank(title) ? "" : title;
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
    cancelAnimationFrame(this.frame ?? 0);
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
    const sensors = this.items.flatMap((item) => [item.entity, item.config.humidity ?? ""]).filter(Boolean);
    this.watched = [...sensors, ...this.items.flatMap((item) => [item.config.climate ?? "", item.batteryEntity ?? ""]).filter(Boolean)];
    const ids = [...new Set(sensors)].join(",");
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
    const card = this.renderRoot.querySelector("ha-card");
    if (card) this.resizes?.observe(card);
    this.measureSoon();
  }
  measureSoon() {
    cancelAnimationFrame(this.frame ?? 0);
    this.frame = requestAnimationFrame(() => this.fillRows());
  }
  /**
   * In a sections view whose rows are left automatic, the card takes the whole rows its content needs, or the half rows
   * with `row_step: half` (each item at its own height being its least), up to the limit of a card that grows up to one.
   * Then every line of items grows by the same amount to fill them, so the room left over never gathers into one gap. A
   * card held to a height grows its lines the same way to fill it, and scrolls when its items need more.
   */
  fillRows() {
    const card = this.renderRoot.querySelector("ha-card");
    if (!card || !card.clientWidth) return;
    const scale = drawnScale(card);
    const inline = this.tilesFitInline(card, scale);
    if (inline !== this.inline) {
      this.inline = inline;
      return;
    }
    const limit = fillLimit(this.config ?? {}, this.layout, this.minimumHeight());
    const held = !limit && Boolean(this.heightStyle());
    if (!limit && !held) {
      if (this.filled) this.filled = 0;
      if (this.share) this.share = 0;
      if (this.scrolls) this.scrolls = false;
      return;
    }
    const list = card.querySelector(":scope > .list");
    list?.classList.remove("scrolls");
    let content = this.contentHeight(card, scale);
    const height = card.getBoundingClientRect().height / scale;
    const scrolls = held && content > height + 0.5;
    if (scrolls) {
      list?.classList.add("scrolls");
      content = this.contentHeight(card, scale);
    }
    const lines = this.lineCount(card);
    const filled = held ? 0 : filledHeight(content, this.config ?? {}, limit);
    const spare = spareRoom(held ? height : filled, content);
    const share = lines ? spare / lines : 0;
    if (filled !== this.filled) this.filled = filled;
    if (share !== this.share) this.share = share;
    if (lines !== this.lines) this.lines = lines;
    if (scrolls !== this.scrolls) this.scrolls = scrolls;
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
  /** The height the card's parts need, without what the last render gave each line of items. */
  contentHeight(card, scale) {
    const style = getComputedStyle(card);
    let content = px(style.borderTopWidth) + px(style.borderBottomWidth) + px(style.paddingTop) + px(style.paddingBottom);
    const parts = [...card.querySelectorAll(CARD_PARTS)];
    for (const part of parts) {
      const partStyle = getComputedStyle(part);
      const measured = part.classList.contains("list") ? part.firstElementChild : part;
      content += px(partStyle.marginTop) + (measured?.getBoundingClientRect().height ?? 0) / scale + px(partStyle.marginBottom);
    }
    content += Math.max(0, parts.length - 1) * px(style.rowGap);
    return content - this.share * this.lines;
  }
  /** The lines of items: each row in rows, and each line of the grid in tiles and compact. */
  lineCount(card) {
    const groups = [...card.querySelectorAll(".items")];
    if (this.layoutOf() === "rows") return groups.reduce((sum, group) => sum + group.children.length, 0);
    return groups.reduce((sum, group) => sum + new Set([...group.children].map((item) => item.offsetTop)).size, 0);
  }
  heightStyle() {
    return heightStyle(this.config ?? {}, this.layout, this.minimumHeight());
  }
  render() {
    if (!this.config || !this.hass) return A;
    const layout = this.layoutOf();
    const held = Boolean(this.heightStyle());
    const share = this.share;
    const style = [filledStyle(this.config, this.layout, this.minimumHeight(), this.filled), share ? `--co-line-share: ${share}px` : ""].filter(Boolean).join("; ");
    const header = this.hasHeader();
    const classes = [held && "held", header ? "headed" : "bare", this.inline && "inline"].filter(Boolean).join(" ");
    const now = Date.now();
    return b2`<ha-card class=${classes} style=${style}>
            ${header ? this.header() : A}
            <div class="list ${held && this.scrolls ? "scrolls" : ""}">
                <div class="list-body">
                    ${this.items.length ? groupsOf(this.items).map(
      (group) => b2`<div class="grp">
                                          ${group.name ? b2`<div class="group" title=${group.name}>${group.name}</div>` : A}
                                          <div class="items ${layout}" style=${this.columnsStyle(layout)}>
                                              ${c4(
        group.items,
        (item) => item.entity,
        (item) => this.item(item, layout, now)
      )}
                                          </div>
                                      </div>`
    ) : b2`<div class="empty">${this.text("common.no_items")}</div>`}
                </div>
            </div>
            <div class="marker" hidden></div>
            <div class="tip" role="tooltip" hidden></div>
        </ha-card>`;
  }
  columnsStyle(layout) {
    const columns = this.config.columns;
    if (layout !== "tiles" || columns === void 0 || columns === "auto") return "";
    return `grid-template-columns: repeat(${columns}, minmax(0, 1fr))`;
  }
  header() {
    const config = this.config;
    const title = this.shownTitle();
    const count = this.items.filter(outside).length;
    const summary = config.comfort !== false && config.summary !== false ? count ? this.format(
      this.text(
        `common.summary_outside_${new Intl.PluralRules(this.language()).select(count) === "one" ? "one" : "other"}`
      ),
      {
        count
      }
    ) : this.text("common.summary_ok") : "";
    return b2`<div class="hd">
            ${title ? b2`<div class="hd-title" title=${title}>${title}</div>` : A}
            ${summary ? b2`<div class="hd-summary ${count ? "bad" : ""}" title=${summary}>${summary}</div>` : A}
        </div>`;
  }
  item(item, layout, now) {
    const config = this.config;
    const status = item.status;
    const statusClass = status.temperature ?? (status.humidity ? "humid" : "");
    const temperature = this.temperatureHtml(item);
    const humidity = item.config.humidity !== void 0 ? b2`<span
                      class="h ${status.humidity ? "off" : ""}"
                      title=${status.humidity ? this.text(`common.${status.humidity}`) : A}
                      >${layout === "tiles" ? b2`<ha-icon icon="mdi:water-percent"></ha-icon>` : A}${item.humidity === null ? "\u2013" : `${this.number(item.humidity, 0)} %`}</span
                  >` : A;
    const trend = config.trend !== false ? this.trend(item, now) : A;
    const name = b2`<span class="name"
            ><span class="n" title=${item.name}>${item.name}</span>${batteryLow(config, item) ? this.battery(item) : A}</span
        >`;
    const open = () => this.moreInfo(item.entity);
    const label = `${item.name} ${item.temperature === null ? this.text("common.unavailable") : this.temperature(item)}`;
    if (layout === "compact") {
      return b2`<button class="item chip ${statusClass}" aria-label=${label} @click=${open}>
                ${name}
                <span class="v">${temperature}${trend}${humidity}</span>
            </button>`;
    }
    const minMax = config.min_max !== false ? this.minMax(item, now) : "";
    const thermostat = config.thermostat !== false ? this.thermostat(item) : void 0;
    if (layout === "tiles") {
      const unnamed = this.items.every((each) => blank(each.name));
      const battery = unnamed && batteryLow(config, item) ? this.battery(item) : A;
      const details = humidity !== A || minMax || thermostat;
      return b2`<button class="item tile ${statusClass}" aria-label=${label} @click=${open}>
                ${unnamed ? A : name}
                <span class="head">
                    <span class="v">${temperature}${trend}${battery}</span>
                    ${details ? b2`<span class="details"
                                  >${humidity}${minMax ? b2`<span class="sub">${minMax}</span>` : A}${thermostat ? b2`<span class="sub">${thermostat.icon}${thermostat.text}</span>` : A}</span
                              >` : A}
                </span>
                ${this.tilePlot(item, now)}
            </button>`;
    }
    const sub = [minMax, thermostat?.text].filter(Boolean).join(" \xB7 ");
    return b2`<button class="item row ${statusClass}" aria-label=${label} @click=${open}>
            <span class="who">${name}${sub ? b2`<span class="sub" title=${sub}>${sub}</span>` : A}</span>
            ${this.curve(item, now, ROW_CURVE)}
            <span class="t-cell">${temperature}${trend}</span>
            ${humidity}
        </button>`;
  }
  battery(item) {
    return b2`<ha-icon
            class="battery"
            icon="mdi:battery-alert-variant-outline"
            title=${this.format(this.text("common.battery_low"), { level: Math.round(item.battery) })}
        ></ha-icon>`;
  }
  /**
   * A tile's curve, and once it has grown tall enough, its scale: the temperature's top and bottom on the left and the
   * humidity's on the right.
   */
  tilePlot(item, now) {
    const scaled = TILE_CURVE.height + this.share >= SCALE_MIN_PX;
    const temperature = scaled ? curveBounds(this.series.get(item.entity) ?? [], now, item.temperature, temperatureSpan(item.unit)) : void 0;
    const humidityId = this.config.humidity_graph !== false ? item.config.humidity : void 0;
    const humidity = scaled && humidityId ? curveBounds(this.series.get(humidityId) ?? [], now, item.humidity, MIN_SPAN.humidity, HUMIDITY_LIMITS) : void 0;
    const label = (value, side, digits, unit) => b2`<span class="scale ${side}">${this.number(value, digits)}${unit}</span>`;
    return b2`<span class="plot">
            ${this.curve(item, now, TILE_CURVE)}
            ${temperature ? [label(temperature[1], "scale-t top", 1, "\xB0"), label(temperature[0], "scale-t bottom", 1, "\xB0")] : A}
            ${humidity ? [label(humidity[1], "scale-h top", 0, " %"), label(humidity[0], "scale-h bottom", 0, " %")] : A}
        </span>`;
  }
  temperature(item) {
    return `${this.number(item.temperature, 1)} ${item.unit}`.trim();
  }
  temperatureHtml(item) {
    const status = item.status.temperature;
    const title = status ? this.text(`common.${status}`) : item.temperature === null ? this.text("common.unavailable") : "";
    if (item.temperature === null) return b2`<span class="t" title=${title}>–</span>`;
    return b2`<span class="t ${status ?? ""}" title=${title || A}
            >${this.number(item.temperature, 1)}<small>${item.unit}</small></span
        >`;
  }
  trend(item, now) {
    const threshold = cardDefaults(this.config, item.unit).trendThreshold;
    const trend = trendOf(this.series.get(item.entity) ?? [], now, item.temperature, threshold);
    if (!trend) return A;
    const icon = { up: "mdi:arrow-top-right", down: "mdi:arrow-bottom-right", flat: "mdi:arrow-right" }[trend];
    return b2`<ha-icon class="arrow ${trend}" icon=${icon} title=${this.text(`common.trend_${trend}`)}></ha-icon>`;
  }
  minMax(item, now) {
    const range = extremes(this.series.get(item.entity) ?? [], this.statistics.get(item.entity), now, item.temperature);
    if (!range) return "";
    return `${this.number(range[0], 1)} \u2013 ${this.number(range[1], 1)} ${item.unit}`.trim();
  }
  /** The thermostat's mode and target, its icon lit while it heats or cools. */
  thermostat(item) {
    const climate = item.climate;
    if (!climate) return void 0;
    const mode = this.hass.formatEntityState?.(climate) ?? climate.state;
    const attributes = climate.attributes;
    const number = (value) => typeof value === "number" ? this.number(value, 1) : void 0;
    const low = number(attributes.target_temp_low);
    const high = number(attributes.target_temp_high);
    const target = number(attributes.temperature) ?? (low && high ? `${low}\u2013${high}` : void 0);
    const action = String(attributes.hvac_action ?? "");
    const icon = action === "heating" ? "mdi:fire" : action === "cooling" ? "mdi:snowflake" : "mdi:thermostat";
    const unit = this.hass.config?.unit_system?.temperature ?? item.unit;
    const text = [mode, climate.state !== "off" && target ? `${target} ${unit}`.trim() : void 0].filter(Boolean).join(" \xB7 ");
    return { icon: b2`<ha-icon class="thermo ${action}" icon=${icon}></ha-icon>`, text };
  }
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
    return b2`<svg
            class="curve"
            viewBox="0 0 ${box.width} ${box.height}"
            preserveAspectRatio="none"
            aria-hidden="true"
            @pointermove=${(event) => this.tip(event, item, now, box.height)}
            @pointerleave=${this.hideTip}
            @pointercancel=${this.hideTip}
        >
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
   * The popup over a curve: the time under the mouse, the temperature and humidity nearest it, and a line down the curve
   * with a dot on each line. Drawn by hand, not with the redraw of the card, as it follows every movement of the mouse. A
   * finger's tap opens the item instead, as the curve is part of its button.
   */
  tip(event, item, now, height) {
    const card = this.renderRoot.querySelector("ha-card");
    const tip = card?.querySelector(":scope > .tip");
    const marker = card?.querySelector(":scope > .marker");
    if (!card || !tip || !marker || event.pointerType === "touch") return;
    const curve = event.currentTarget;
    const style = getComputedStyle(curve);
    const outer = curve.getBoundingClientRect();
    const border = (side) => px(style.getPropertyValue(`border-${side}-width`));
    const box = {
      left: outer.left + border("left"),
      width: outer.width - border("left") - border("right"),
      top: outer.top + border("top"),
      height: outer.height - border("top") - border("bottom")
    };
    const since = now - HISTORY_HOURS * HOUR_MS2;
    const at = since + Math.min(1, Math.max(0, (event.clientX - box.left) / box.width)) * (now - since);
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
    return new Intl.DateTimeFormat(this.language(), {
      ...today ? {} : { weekday: "short" },
      hour: "numeric",
      minute: "2-digit"
    }).format(time);
  }
  moreInfo(entityId) {
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }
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
    return new Intl.NumberFormat(this.language(), { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
  }
  static get styles() {
    return [
      fadeStyles,
      i`
                :host {
                    --co-warm: var(--error-color, #db4437);
                    --co-cold: var(--blue-color, #2196f3);
                    --co-humid: var(--warning-color, #ffa600);
                    --co-rise: var(--deep-orange-color, #ff6f22);
                    --co-fall: var(--blue-color, #2196f3);
                    --co-temperature: var(--orange-color, #ff9800);
                    --co-humidity: var(--blue-color, #2196f3);
                    --co-item: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
                    /* What each line of items grows by to fill the card's rows: a row's padding, a tile's curve, a chip's padding. */
                    --co-line-share: 0px;
                }
                ha-card {
                    position: relative;
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                    padding: 12px 12px 10px;
                    box-sizing: border-box;
                    transition: none;
                    container-type: inline-size;
                }
                ha-card.bare {
                    justify-content: center;
                }
                /* Held, the list scrolls with a thin scrollbar, its room kept so the items don't move when it shows. */
                ha-card.held .list {
                    flex: 1 1 0;
                    min-height: 0;
                    overflow-y: auto;
                    scrollbar-width: thin;
                }
                /* Only a list that needs more room than it has keeps its scrollbar's room, and a little more beside it. */
                ha-card.held .list.scrolls {
                    scrollbar-gutter: stable;
                }
                ha-card.held .list.scrolls .list-body {
                    padding-right: 6px;
                }
                .list-body,
                .grp {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }
                button {
                    font: inherit;
                    color: inherit;
                    background: none;
                    border: 0;
                    padding: 0;
                    cursor: pointer;
                    text-align: inherit;
                }
                small {
                    color: var(--secondary-text-color);
                    font-weight: 400;
                    margin-left: 2px;
                }
                ha-icon {
                    --mdc-icon-size: 16px;
                    display: inline-flex;
                    flex: none;
                }
                .hd {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: baseline;
                    column-gap: 12px;
                    row-gap: 2px;
                    min-width: 0;
                }
                .hd-title {
                    flex: 1 1 auto;
                    font-size: 16px;
                    font-weight: 600;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                }
                .hd-summary {
                    font-size: 12px;
                    color: var(--secondary-text-color);
                    margin-left: auto;
                }
                .hd-summary.bad {
                    color: var(--co-humid);
                }
                /* Held, the header keeps to one line, so the card's height depends on its width alone. */
                ha-card.held .hd {
                    flex-wrap: nowrap;
                }
                ha-card.held .hd-summary {
                    min-width: 0;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                }
                .group {
                    font-size: 12px;
                    color: var(--secondary-text-color);
                    margin: 4px 7px -2px;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                }
                /* The group's name starts where its items' names do, at their border and padding. */
                .group:has(+ .items.tiles) {
                    margin-inline: 11px;
                }
                .group:has(+ .items.compact) {
                    margin-inline: 9px;
                }
                .empty {
                    color: var(--secondary-text-color);
                    padding: 8px 0;
                }
                .item {
                    box-sizing: border-box;
                    min-width: 0;
                    border: 1px solid transparent;
                }
                /* Outside its comfort range, an item stands out by a 2 px border and a tint of the same colour. The border's
                   second pixel is an outline, so the item's content stays where it is on the others, and is drawn over a
                   tile's curve, which a shadow would go under. */
                .item.warm,
                .item.cold,
                .item.humid {
                    --co-status: var(--co-warm);
                    border-color: var(--co-status);
                    outline: 1px solid var(--co-status);
                    outline-offset: -2px;
                    background: color-mix(in srgb, var(--co-status) 12%, transparent);
                }
                .item.cold {
                    --co-status: var(--co-cold);
                }
                .item.humid {
                    --co-status: var(--co-humid);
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
                .battery {
                    color: var(--co-warm);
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
                .h {
                    color: var(--secondary-text-color);
                    white-space: nowrap;
                    display: inline-flex;
                    align-items: center;
                }
                .h.off {
                    color: var(--co-humid);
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
                .thermo.heating {
                    color: var(--co-rise);
                }
                .thermo.cooling {
                    color: var(--co-fall);
                }
                .sub {
                    font-size: 11px;
                    line-height: 15px;
                    color: var(--secondary-text-color);
                    min-width: 0;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                    display: flex;
                    align-items: center;
                    gap: 3px;
                }
                .sub ha-icon {
                    --mdc-icon-size: 13px;
                }
                /* The curve sits on a faint background with a grid, framed on every side in rows and along the top in tiles,
                   whose own border frames the rest. */
                .curve {
                    display: block;
                    overflow: visible;
                    background: color-mix(in srgb, var(--secondary-text-color) 5%, transparent);
                    --co-frame: color-mix(in srgb, var(--secondary-text-color) 22%, transparent);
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
                .tip {
                    position: absolute;
                    z-index: 2;
                    transform: translate(-50%, -100%);
                    pointer-events: none;
                    white-space: nowrap;
                    padding: 4px 8px;
                    border-radius: 6px;
                    font-size: 12px;
                    line-height: 1.4;
                    background: var(--card-background-color, #fff);
                    color: var(--primary-text-color);
                    border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
                }
                .tip[hidden],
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

                /* Rows: the name over its details, the curve, the temperature and the humidity. */
                .items.rows {
                    display: flex;
                    flex-direction: column;
                }
                .row {
                    position: relative;
                    display: grid;
                    grid-template-columns: minmax(0, 1fr) 84px 88px 44px;
                    gap: 8px;
                    align-items: center;
                    padding: calc(6px + var(--co-line-share) / 2) 6px;
                    border-radius: 8px;
                }
                /* The divider is drawn over a row's top border, and left out next to an item outside its range, so no line
                   runs into its border. */
                .row + .row::before {
                    content: "";
                    position: absolute;
                    top: -1px;
                    left: 6px;
                    right: 6px;
                    height: 1px;
                    background: var(--divider-color);
                }
                .row:is(.warm, .cold, .humid)::before,
                .row:is(.warm, .cold, .humid) + .row::before {
                    display: none;
                }
                .row:is(.warm, .cold, .humid) + .row:is(.warm, .cold, .humid) {
                    margin-top: 4px;
                }
                .row .name {
                    line-height: 18px;
                }
                /* A card of 380 px and less gives its room to the name. Its padding and border take 26 px. */
                @container (max-width: 354px) {
                    .row {
                        grid-template-columns: minmax(0, 1fr) 52px 80px 38px;
                        gap: 5px;
                    }
                }
                .who {
                    display: flex;
                    flex-direction: column;
                    min-width: 0;
                }
                .row .curve {
                    box-sizing: border-box;
                    width: 100%;
                    height: 28px;
                    border: 1px solid var(--co-frame);
                    border-radius: 4px;
                }
                .t-cell {
                    display: flex;
                    align-items: center;
                    justify-content: flex-end;
                    gap: 2px;
                    font-size: 17px;
                }
                .t-cell small {
                    font-size: 12px;
                }
                .row .h {
                    font-size: 13px;
                    justify-content: flex-end;
                }

                /* Tiles: the name, the readings, the details and the curve along the bottom. */
                .items.tiles {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
                    gap: 8px;
                }
                .tile {
                    display: flex;
                    flex-direction: column;
                    padding: 8px 10px 0;
                    border-radius: 12px;
                    background: var(--co-item);
                    border-color: var(--divider-color);
                    overflow: hidden;
                }
                .tile .name {
                    font-size: 12px;
                    line-height: 16px;
                    color: var(--secondary-text-color);
                }
                /* The temperature over its details, each on a line of its own, so the tiles side by side show their readings
                   alike, however wide each temperature is. With room for them all, the details go on the temperature's line,
                   at the tile's right edge. */
                .tile .head,
                .tile .details {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    min-width: 0;
                }
                ha-card.inline .tile .head {
                    flex-direction: row;
                    align-items: center;
                    justify-content: space-between;
                    gap: 12px;
                }
                ha-card.inline .tile .details {
                    flex-direction: row;
                    align-items: center;
                    gap: 12px;
                }
                ha-card.inline .tile .sub {
                    margin-top: 0;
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
                /* The humidity has a line of its own, so the chips side by side show their readings alike, however wide each
                   temperature is. */
                .chip .h {
                    flex-basis: 100%;
                }
                .tile .h {
                    font-size: 13px;
                }
                /* An icon's glyph starts where its box does plus the side its drawing leaves empty: 6 of 24 units on
                   mdi:water-percent, 5 on mdi:fire and 2 to 3 on the other thermostat icons, so each is moved back by that
                   to line up with the text. */
                .tile .h ha-icon {
                    margin-left: -4px;
                }
                .tile .sub ha-icon {
                    margin-left: -1px;
                }
                .tile .sub .thermo.heating {
                    margin-left: -3px;
                }
                .tile .arrow {
                    --mdc-icon-size: 18px;
                }
                .tile .sub {
                    margin-top: 1px;
                }
                /* A tile stretched to a taller neighbour's height keeps its curve along its bottom. */
                .tile .plot {
                    position: relative;
                    display: block;
                    width: calc(100% + 20px);
                    margin: auto -10px 0;
                }
                .tile .curve {
                    width: 100%;
                    height: calc(32px + var(--co-line-share));
                    border-top: 1px solid var(--co-frame);
                    box-sizing: content-box;
                }
                /* What comes before the curve keeps clear of it, however far the curve is pushed down. */
                .tile > :has(+ .plot) {
                    margin-bottom: 6px;
                }
                /* The scale sits in the curve's corners, under the mouse's popup and out of the way of its pointer. */
                .scale {
                    position: absolute;
                    pointer-events: none;
                    font-size: 10px;
                    line-height: 12px;
                    padding: 0 8px;
                    opacity: 0.8;
                }
                .scale.scale-t {
                    left: 0;
                    color: var(--co-temperature);
                }
                .scale.scale-h {
                    right: 0;
                    color: var(--co-humidity);
                }
                /* Clear of the tile's rounded corners, 12 px in radius, by a few pixels. */
                .scale.top {
                    top: 4px;
                }
                .scale.bottom {
                    bottom: 4px;
                }

                /* Compact: the name over the readings, as many to a line as fit. */
                .items.compact {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
                    gap: 6px;
                }
                .chip {
                    display: flex;
                    flex-direction: column;
                    padding: calc(5px + var(--co-line-share) / 2) 8px;
                    border-radius: 10px;
                    background: var(--co-item);
                    border-color: var(--divider-color);
                }
                .chip .name {
                    font-size: 11px;
                    line-height: 15px;
                    color: var(--secondary-text-color);
                }
                .chip .v {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    column-gap: 4px;
                    line-height: 22px;
                }
                .chip .t {
                    font-size: 16px;
                }
                .chip .t small {
                    font-size: 11px;
                }
                .chip .h {
                    font-size: 11px;
                }
                .chip .arrow {
                    --mdc-icon-size: 14px;
                }
                .item:focus-visible {
                    outline: 2px solid var(--primary-color);
                    outline-offset: 1px;
                }
            `
    ];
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
], ClimateOverviewCard.prototype, "filled", 2);
__decorateClass([
  r5()
], ClimateOverviewCard.prototype, "share", 2);
__decorateClass([
  r5()
], ClimateOverviewCard.prototype, "lines", 2);
__decorateClass([
  r5()
], ClimateOverviewCard.prototype, "scrolls", 2);
__decorateClass([
  r5()
], ClimateOverviewCard.prototype, "inline", 2);
ClimateOverviewCard = __decorateClass([
  t3("climate-overview-card")
], ClimateOverviewCard);
export {
  ClimateOverviewCard
};
