(function() {
  "use strict";
  /**
  * MapLibre GL JS
  * @license 3-Clause BSD. Full text of license: https://github.com/maplibre/maplibre-gl-js/blob/v6.21.0/LICENSE.txt
  */
  var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e5, t5) => () => (t5 || (e5((t5 = { exports: {} }).exports, t5, t5.exports), e5 = null), t5.exports), s = (e5, i5, o5, s5) => {
    if (i5 && typeof i5 == `object` || typeof i5 == `function`) for (let c5 of r(i5)) !a.call(e5, c5) && c5 !== o5 && (s5 = n(i5, c5), t(e5, c5, { get: s5 && s5.get && !s5.configurable ? s5.get : () => i5[c5], enumerable: !s5 || s5.enumerable }));
    return e5;
  }, c = (n5, r5, o5) => (o5 = n5 == null ? {} : e(i(n5)), s(t(o5, `default`, { value: n5, enumerable: true }), n5));
  function l(e5, t5) {
    this.x = e5, this.y = t5;
  }
  l.prototype = { clone() {
    return new l(this.x, this.y);
  }, add(e5) {
    return this.clone()._add(e5);
  }, sub(e5) {
    return this.clone()._sub(e5);
  }, multByPoint(e5) {
    return this.clone()._multByPoint(e5);
  }, divByPoint(e5) {
    return this.clone()._divByPoint(e5);
  }, mult(e5) {
    return this.clone()._mult(e5);
  }, div(e5) {
    return this.clone()._div(e5);
  }, rotate(e5) {
    return this.clone()._rotate(e5);
  }, rotateAround(e5, t5) {
    return this.clone()._rotateAround(e5, t5);
  }, matMult(e5) {
    return this.clone()._matMult(e5);
  }, unit() {
    return this.clone()._unit();
  }, perp() {
    return this.clone()._perp();
  }, round() {
    return this.clone()._round();
  }, mag() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }, equals(e5) {
    return this.x === e5.x && this.y === e5.y;
  }, dist(e5) {
    return Math.sqrt(this.distSqr(e5));
  }, distSqr(e5) {
    let t5 = e5.x - this.x, n5 = e5.y - this.y;
    return t5 * t5 + n5 * n5;
  }, angle() {
    return Math.atan2(this.y, this.x);
  }, angleTo(e5) {
    return Math.atan2(this.y - e5.y, this.x - e5.x);
  }, angleWith(e5) {
    return this.angleWithSep(e5.x, e5.y);
  }, angleWithSep(e5, t5) {
    return Math.atan2(this.x * t5 - this.y * e5, this.x * e5 + this.y * t5);
  }, _matMult(e5) {
    let t5 = e5[0] * this.x + e5[1] * this.y, n5 = e5[2] * this.x + e5[3] * this.y;
    return this.x = t5, this.y = n5, this;
  }, _add(e5) {
    return this.x += e5.x, this.y += e5.y, this;
  }, _sub(e5) {
    return this.x -= e5.x, this.y -= e5.y, this;
  }, _mult(e5) {
    return this.x *= e5, this.y *= e5, this;
  }, _div(e5) {
    return this.x /= e5, this.y /= e5, this;
  }, _multByPoint(e5) {
    return this.x *= e5.x, this.y *= e5.y, this;
  }, _divByPoint(e5) {
    return this.x /= e5.x, this.y /= e5.y, this;
  }, _unit() {
    return this._div(this.mag()), this;
  }, _perp() {
    let e5 = this.y;
    return this.y = this.x, this.x = -e5, this;
  }, _rotate(e5) {
    let t5 = Math.cos(e5), n5 = Math.sin(e5), r5 = t5 * this.x - n5 * this.y, i5 = n5 * this.x + t5 * this.y;
    return this.x = r5, this.y = i5, this;
  }, _rotateAround(e5, t5) {
    let n5 = Math.cos(e5), r5 = Math.sin(e5), i5 = t5.x + n5 * (this.x - t5.x) - r5 * (this.y - t5.y), a5 = t5.y + r5 * (this.x - t5.x) + n5 * (this.y - t5.y);
    return this.x = i5, this.y = a5, this;
  }, _round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }, constructor: l }, l.convert = function(e5) {
    if (e5 instanceof l) return e5;
    if (Array.isArray(e5)) return new l(+e5[0], +e5[1]);
    if (e5.x !== void 0 && e5.y !== void 0) return new l(+e5.x, +e5.y);
    throw Error(`Expected [x, y] or {x, y} point format`);
  };
  let d;
  function f() {
    return d ??= typeof OffscreenCanvas < `u` && !!new OffscreenCanvas(1, 1).getContext(`2d`) && typeof createImageBitmap == `function`, d;
  }
  let p;
  function m() {
    if (p == null && (p = false, f())) {
      let e5 = new OffscreenCanvas(5, 5).getContext(`2d`, { willReadFrequently: true });
      if (e5) {
        for (let t6 = 0; t6 < 25; t6++) {
          let n5 = t6 * 4;
          e5.fillStyle = `rgb(${n5},${n5 + 1},${n5 + 2})`, e5.fillRect(t6 % 5, Math.floor(t6 / 5), 1, 1);
        }
        let t5 = e5.getImageData(0, 0, 5, 5).data;
        for (let e6 = 0; e6 < 100; e6++) if (e6 % 4 != 3 && t5[e6] !== e6) {
          p = true;
          break;
        }
      }
    }
    return p || false;
  }
  var h = typeof Float32Array < `u` ? Float32Array : Array;
  function g(e5, t5) {
    return e5[0] = t5[0], e5[1] = t5[1], e5[2] = t5[2], e5[3] = t5[3], e5[4] = t5[4], e5[5] = t5[5], e5[6] = t5[6], e5[7] = t5[7], e5[8] = t5[8], e5[9] = t5[9], e5[10] = t5[10], e5[11] = t5[11], e5[12] = t5[12], e5[13] = t5[13], e5[14] = t5[14], e5[15] = t5[15], e5;
  }
  function _(e5) {
    return e5[0] = 1, e5[1] = 0, e5[2] = 0, e5[3] = 0, e5[4] = 0, e5[5] = 1, e5[6] = 0, e5[7] = 0, e5[8] = 0, e5[9] = 0, e5[10] = 1, e5[11] = 0, e5[12] = 0, e5[13] = 0, e5[14] = 0, e5[15] = 1, e5;
  }
  function v(e5, t5, n5) {
    var r5 = t5[0], i5 = t5[1], a5 = t5[2], o5 = t5[3], s5 = t5[4], c5 = t5[5], l5 = t5[6], u = t5[7], d5 = t5[8], f5 = t5[9], p3 = t5[10], m3 = t5[11], h3 = t5[12], g3 = t5[13], _3 = t5[14], v3 = t5[15], y3 = n5[0], b3 = n5[1], x3 = n5[2], S3 = n5[3];
    return e5[0] = y3 * r5 + b3 * s5 + x3 * d5 + S3 * h3, e5[1] = y3 * i5 + b3 * c5 + x3 * f5 + S3 * g3, e5[2] = y3 * a5 + b3 * l5 + x3 * p3 + S3 * _3, e5[3] = y3 * o5 + b3 * u + x3 * m3 + S3 * v3, y3 = n5[4], b3 = n5[5], x3 = n5[6], S3 = n5[7], e5[4] = y3 * r5 + b3 * s5 + x3 * d5 + S3 * h3, e5[5] = y3 * i5 + b3 * c5 + x3 * f5 + S3 * g3, e5[6] = y3 * a5 + b3 * l5 + x3 * p3 + S3 * _3, e5[7] = y3 * o5 + b3 * u + x3 * m3 + S3 * v3, y3 = n5[8], b3 = n5[9], x3 = n5[10], S3 = n5[11], e5[8] = y3 * r5 + b3 * s5 + x3 * d5 + S3 * h3, e5[9] = y3 * i5 + b3 * c5 + x3 * f5 + S3 * g3, e5[10] = y3 * a5 + b3 * l5 + x3 * p3 + S3 * _3, e5[11] = y3 * o5 + b3 * u + x3 * m3 + S3 * v3, y3 = n5[12], b3 = n5[13], x3 = n5[14], S3 = n5[15], e5[12] = y3 * r5 + b3 * s5 + x3 * d5 + S3 * h3, e5[13] = y3 * i5 + b3 * c5 + x3 * f5 + S3 * g3, e5[14] = y3 * a5 + b3 * l5 + x3 * p3 + S3 * _3, e5[15] = y3 * o5 + b3 * u + x3 * m3 + S3 * v3, e5;
  }
  function y(e5, t5, n5) {
    var r5 = n5[0], i5 = n5[1], a5 = n5[2], o5, s5, c5, l5, u, d5, f5, p3, m3, h3, g3, _3;
    return t5 === e5 ? (e5[12] = t5[0] * r5 + t5[4] * i5 + t5[8] * a5 + t5[12], e5[13] = t5[1] * r5 + t5[5] * i5 + t5[9] * a5 + t5[13], e5[14] = t5[2] * r5 + t5[6] * i5 + t5[10] * a5 + t5[14], e5[15] = t5[3] * r5 + t5[7] * i5 + t5[11] * a5 + t5[15]) : (o5 = t5[0], s5 = t5[1], c5 = t5[2], l5 = t5[3], u = t5[4], d5 = t5[5], f5 = t5[6], p3 = t5[7], m3 = t5[8], h3 = t5[9], g3 = t5[10], _3 = t5[11], e5[0] = o5, e5[1] = s5, e5[2] = c5, e5[3] = l5, e5[4] = u, e5[5] = d5, e5[6] = f5, e5[7] = p3, e5[8] = m3, e5[9] = h3, e5[10] = g3, e5[11] = _3, e5[12] = o5 * r5 + u * i5 + m3 * a5 + t5[12], e5[13] = s5 * r5 + d5 * i5 + h3 * a5 + t5[13], e5[14] = c5 * r5 + f5 * i5 + g3 * a5 + t5[14], e5[15] = l5 * r5 + p3 * i5 + _3 * a5 + t5[15]), e5;
  }
  function b(e5, t5, n5) {
    var r5 = n5[0], i5 = n5[1], a5 = n5[2];
    return e5[0] = t5[0] * r5, e5[1] = t5[1] * r5, e5[2] = t5[2] * r5, e5[3] = t5[3] * r5, e5[4] = t5[4] * i5, e5[5] = t5[5] * i5, e5[6] = t5[6] * i5, e5[7] = t5[7] * i5, e5[8] = t5[8] * a5, e5[9] = t5[9] * a5, e5[10] = t5[10] * a5, e5[11] = t5[11] * a5, e5[12] = t5[12], e5[13] = t5[13], e5[14] = t5[14], e5[15] = t5[15], e5;
  }
  function x() {
    var e5 = new h(3);
    return h != Float32Array && (e5[0] = 0, e5[1] = 0, e5[2] = 0), e5;
  }
  function S(e5) {
    var t5 = new h(3);
    return t5[0] = e5[0], t5[1] = e5[1], t5[2] = e5[2], t5;
  }
  function C(e5) {
    var t5 = e5[0], n5 = e5[1], r5 = e5[2];
    return Math.sqrt(t5 * t5 + n5 * n5 + r5 * r5);
  }
  function w(e5, t5, n5) {
    return e5[0] = t5[0] + n5[0], e5[1] = t5[1] + n5[1], e5[2] = t5[2] + n5[2], e5;
  }
  function T(e5, t5, n5) {
    return e5[0] = t5[0] - n5[0], e5[1] = t5[1] - n5[1], e5[2] = t5[2] - n5[2], e5;
  }
  function E(e5, t5, n5) {
    return e5[0] = t5[0] * n5, e5[1] = t5[1] * n5, e5[2] = t5[2] * n5, e5;
  }
  function ee(e5, t5, n5, r5) {
    return e5[0] = t5[0] + n5[0] * r5, e5[1] = t5[1] + n5[1] * r5, e5[2] = t5[2] + n5[2] * r5, e5;
  }
  function D(e5, t5) {
    var n5 = t5[0], r5 = t5[1], i5 = t5[2], a5 = n5 * n5 + r5 * r5 + i5 * i5;
    return a5 > 0 && (a5 = 1 / Math.sqrt(a5)), e5[0] = t5[0] * a5, e5[1] = t5[1] * a5, e5[2] = t5[2] * a5, e5;
  }
  function O(e5, t5) {
    return e5[0] * t5[0] + e5[1] * t5[1] + e5[2] * t5[2];
  }
  function k(e5, t5, n5) {
    var r5 = t5[0], i5 = t5[1], a5 = t5[2], o5 = n5[0], s5 = n5[1], c5 = n5[2];
    return e5[0] = i5 * c5 - a5 * s5, e5[1] = a5 * o5 - r5 * c5, e5[2] = r5 * s5 - i5 * o5, e5;
  }
  function te(e5, t5, n5, r5) {
    var i5 = t5[0], a5 = t5[1], o5 = t5[2];
    return e5[0] = i5 + r5 * (n5[0] - i5), e5[1] = a5 + r5 * (n5[1] - a5), e5[2] = o5 + r5 * (n5[2] - o5), e5;
  }
  var A = T, ne = C;
  (function() {
    var e5 = x();
    return function(t5, n5, r5, i5, a5, o5) {
      var s5, c5;
      for (n5 ||= 3, r5 ||= 0, c5 = i5 ? Math.min(i5 * n5 + r5, t5.length) : t5.length, s5 = r5; s5 < c5; s5 += n5) e5[0] = t5[s5], e5[1] = t5[s5 + 1], e5[2] = t5[s5 + 2], a5(e5, e5, o5), t5[s5] = e5[0], t5[s5 + 1] = e5[1], t5[s5 + 2] = e5[2];
      return t5;
    };
  })();
  function re() {
    var e5 = new h(4);
    return h != Float32Array && (e5[0] = 0, e5[1] = 0, e5[2] = 0, e5[3] = 0), e5;
  }
  function ie(e5, t5, n5) {
    return e5[0] = t5[0] * n5[0], e5[1] = t5[1] * n5[1], e5[2] = t5[2] * n5[2], e5[3] = t5[3] * n5[3], e5;
  }
  function oe(e5, t5, n5) {
    var r5 = t5[0], i5 = t5[1], a5 = t5[2], o5 = t5[3];
    return e5[0] = n5[0] * r5 + n5[4] * i5 + n5[8] * a5 + n5[12] * o5, e5[1] = n5[1] * r5 + n5[5] * i5 + n5[9] * a5 + n5[13] * o5, e5[2] = n5[2] * r5 + n5[6] * i5 + n5[10] * a5 + n5[14] * o5, e5[3] = n5[3] * r5 + n5[7] * i5 + n5[11] * a5 + n5[15] * o5, e5;
  }
  var se = ie;
  (function() {
    var e5 = re();
    return function(t5, n5, r5, i5, a5, o5) {
      var s5, c5;
      for (n5 ||= 4, r5 ||= 0, c5 = i5 ? Math.min(i5 * n5 + r5, t5.length) : t5.length, s5 = r5; s5 < c5; s5 += n5) e5[0] = t5[s5], e5[1] = t5[s5 + 1], e5[2] = t5[s5 + 2], e5[3] = t5[s5 + 3], a5(e5, e5, o5), t5[s5] = e5[0], t5[s5 + 1] = e5[1], t5[s5 + 2] = e5[2], t5[s5 + 3] = e5[3];
      return t5;
    };
  })();
  const j = 8192;
  function ce(e5) {
    return e5 instanceof Error ? e5 : Error(typeof e5 == `string` ? e5 : String(e5));
  }
  function le() {
    return /* @__PURE__ */ new Float64Array(4);
  }
  function M() {
    return /* @__PURE__ */ new Float64Array(3);
  }
  function ue() {
    return /* @__PURE__ */ new Float64Array(16);
  }
  function de() {
    return /* @__PURE__ */ new Float32Array(16);
  }
  function fe() {
    let e5 = /* @__PURE__ */ new Float32Array(16);
    return _(e5), e5;
  }
  function pe(e5, t5) {
    return e5[0] * t5[0] + e5[1] * t5[1] + e5[2] * t5[2] + e5[3];
  }
  function he(e5, t5) {
    let n5 = ge(e5, 360), r5 = ge(t5, 360), i5 = r5 - n5, a5 = r5 > n5 ? i5 - 360 : i5 + 360;
    return Math.abs(i5) < Math.abs(a5) ? i5 : a5;
  }
  function ge(e5, t5) {
    return (e5 % t5 + t5) % t5;
  }
  function _e(e5, t5, n5) {
    return e5 * (1 - n5) + t5 * n5;
  }
  function ve(e5) {
    if (e5 <= 0) return 0;
    if (e5 >= 1) return 1;
    let t5 = e5 * e5, n5 = t5 * e5;
    return 4 * (e5 < 0.5 ? n5 : 3 * (e5 - t5) + n5 - 0.75);
  }
  function N(e5, t5, n5) {
    return Math.min(n5, Math.max(t5, e5));
  }
  function be(e5, t5, n5) {
    let r5 = n5 - t5, i5 = ((e5 - t5) % r5 + r5) % r5 + t5;
    return i5 === t5 ? n5 : i5;
  }
  function xe(e5) {
    return Math.log(e5) / Math.LN2 % 1 == 0;
  }
  function Se(e5) {
    return 2 ** e5;
  }
  function Ce(e5, t5, n5) {
    let r5 = {};
    for (let i5 in e5) t5.call(this, e5[i5], i5, e5) && (r5[i5] = e5[i5]);
    return r5;
  }
  function we(e5, t5) {
    if (Array.isArray(e5)) {
      if (!Array.isArray(t5) || e5.length !== t5.length) return false;
      for (let n5 = 0; n5 < e5.length; n5++) if (!we(e5[n5], t5[n5])) return false;
      return true;
    }
    if (typeof e5 == `object` && e5 && t5 !== null) {
      if (typeof t5 != `object` || Object.keys(e5).length !== Object.keys(t5).length) return false;
      for (let n5 in e5) if (!we(e5[n5], t5[n5])) return false;
      return true;
    }
    return e5 === t5;
  }
  function Te(e5) {
    return Array.isArray(e5) ? e5.map(Te) : typeof e5 == `object` && e5 ? Object.fromEntries(Object.entries(e5).map(([e6, t5]) => [e6, Te(t5)])) : e5;
  }
  const Ee = {};
  function De(e5) {
    Ee[e5] || (typeof console < `u` && console.warn(e5), Ee[e5] = true);
  }
  function Oe(e5, t5, n5) {
    return (n5.y - e5.y) * (t5.x - e5.x) > (t5.y - e5.y) * (n5.x - e5.x);
  }
  function ke(e5) {
    return typeof WorkerGlobalScope < `u` && e5 !== void 0 && e5 instanceof WorkerGlobalScope;
  }
  function Ae(e5) {
    return typeof ImageBitmap < `u` && e5 instanceof ImageBitmap;
  }
  function je(e5, t5, n5, r5, i5) {
    let a5 = Math.max(-t5, 0) * 4, o5 = (Math.max(0, n5) - n5) * r5 * 4 + a5, s5 = r5 * 4, c5 = Math.max(0, t5), l5 = Math.max(0, n5), u = Math.min(e5.width, t5 + r5), d5 = Math.min(e5.height, n5 + i5);
    return { rect: { x: c5, y: l5, width: u - c5, height: d5 - l5 }, layout: [{ offset: o5, stride: s5 }] };
  }
  async function Me(e5, t5, n5, r5, i5) {
    if (typeof VideoFrame > `u`) throw Error(`VideoFrame not supported`);
    let a5 = new VideoFrame(e5, { timestamp: 0 });
    try {
      let o5 = a5?.format;
      if (!o5 || !(o5.startsWith(`BGR`) || o5.startsWith(`RGB`))) throw Error(`Unrecognized format ${o5}`);
      let s5 = o5.startsWith(`BGR`), c5 = new Uint8ClampedArray(r5 * i5 * 4);
      if (await a5.copyTo(c5, je(e5, t5, n5, r5, i5)), s5) for (let e6 = 0; e6 < c5.length; e6 += 4) {
        let t6 = c5[e6];
        c5[e6] = c5[e6 + 2], c5[e6 + 2] = t6;
      }
      return c5;
    } finally {
      a5.close();
    }
  }
  let Ne, Pe;
  function Fe(e5, t5, n5, r5, i5) {
    let a5 = e5.width, o5 = e5.height;
    Ne && Pe || (Ne = new OffscreenCanvas(a5, o5), Pe = Ne.getContext(`2d`, { willReadFrequently: true })), Ne.width = a5, Ne.height = o5, Pe.drawImage(e5, 0, 0, a5, o5);
    let s5 = Pe.getImageData(t5, n5, r5, i5);
    return Pe.clearRect(0, 0, a5, o5), s5.data;
  }
  async function Ie(e5, t5, n5, r5, i5) {
    if (m()) try {
      return await Me(e5, t5, n5, r5, i5);
    } catch {
    }
    return Fe(e5, t5, n5, r5, i5);
  }
  function Le(e5, t5, n5, r5) {
    return e5.addEventListener(t5, n5, r5), { unsubscribe: () => {
      e5.removeEventListener(t5, n5, r5);
    } };
  }
  function Re(e5) {
    return e5 * Math.PI / 180;
  }
  function ze(e5, t5, n5) {
    n5[e5]?.includes(t5) || (n5[e5] ||= [], n5[e5].push(t5));
  }
  function Be(e5, t5, n5) {
    if (n5?.[e5]) {
      let r5 = n5[e5].indexOf(t5);
      r5 !== -1 && n5[e5].splice(r5, 1);
    }
  }
  function Ve(e5, t5) {
    if (t5) for (let [n5, r5] of Object.entries(t5)) Object.defineProperty(e5, n5, { value: r5, writable: true, enumerable: true, configurable: true });
  }
  var He = class {
    constructor(e5, t5 = {}) {
      Ve(this, t5), this.type = e5;
    }
  }, Ue = class extends He {
    constructor(e5, t5 = {}) {
      super(`error`, { error: e5, ...t5 });
    }
  }, We = class {
    on(e5, t5) {
      return this._listeners ||= {}, ze(e5, t5, this._listeners), { unsubscribe: () => {
        this.off(e5, t5);
      } };
    }
    off(e5, t5) {
      return Be(e5, t5, this._listeners), Be(e5, t5, this._oneTimeListeners), this;
    }
    once(e5, t5) {
      return t5 ? (this._oneTimeListeners ||= {}, ze(e5, t5, this._oneTimeListeners), this) : new Promise((t6) => this.once(e5, t6));
    }
    fire(e5, t5) {
      let n5 = typeof e5 == `string` ? new He(e5, t5 || {}) : e5, r5 = n5.type;
      if (this.listens(r5)) {
        n5.target = this;
        let e6 = this._listeners?.[r5]?.slice() ?? [];
        for (let t7 of e6) t7.call(this, n5);
        let t6 = this._oneTimeListeners?.[r5]?.slice() ?? [];
        for (let e7 of t6) Be(r5, e7, this._oneTimeListeners), e7.call(this, n5);
        let i5 = this._eventedParent;
        i5 && (Ve(n5, typeof this._eventedParentData == `function` ? this._eventedParentData() : this._eventedParentData), i5.fire(n5));
      } else n5 instanceof Ue && console.error(n5.error);
      return this;
    }
    listens(e5) {
      return !!(this._listeners?.[e5]?.length || this._oneTimeListeners?.[e5]?.length || this._eventedParent?.listens(e5));
    }
    setEventedParent(e5, t5) {
      return this._eventedParent = e5, this._eventedParentData = t5, this;
    }
  };
  const Ge = `AbortError`;
  var Ke = class extends Error {
    constructor(e5 = Ge) {
      super(e5 instanceof Error ? e5.message : e5), this.name = Ge, e5 instanceof Error && e5.stack && (this.stack = e5.stack);
    }
  };
  function qe(e5) {
    return e5 instanceof Error && e5.name === `AbortError`;
  }
  function Je(e5) {
    if (e5.aborted) throw new Ke(e5.reason);
  }
  var Ye = class e5 {
    constructor(e6, t5, n5) {
      let r5 = this.cells = [];
      if (e6 instanceof ArrayBuffer) {
        this.arrayBuffer = e6;
        let i6 = new Int32Array(this.arrayBuffer);
        e6 = i6[0], t5 = i6[1], n5 = i6[2], this.d = t5 + 2 * n5;
        for (let e7 = 0; e7 < this.d * this.d; e7++) {
          let t6 = i6[3 + e7], n6 = i6[3 + e7 + 1];
          r5.push(t6 === n6 ? null : i6.subarray(t6, n6));
        }
        let a5 = i6[3 + r5.length], o5 = i6[3 + r5.length + 1];
        this.keys = i6.subarray(a5, o5), this.bboxes = i6.subarray(o5), this.insert = this._insertReadonly;
      } else {
        this.d = t5 + 2 * n5;
        for (let e7 = 0; e7 < this.d * this.d; e7++) r5.push([]);
        this.keys = [], this.bboxes = [];
      }
      this.n = t5, this.extent = e6, this.padding = n5, this.scale = t5 / e6, this.uid = 0;
      let i5 = n5 / t5 * e6;
      this.min = -i5, this.max = e6 + i5;
    }
    insert(e6, t5, n5, r5, i5) {
      this._forEachCell(t5, n5, r5, i5, this._insertCell, this.uid++, void 0, void 0), this.keys.push(e6), this.bboxes.push(t5), this.bboxes.push(n5), this.bboxes.push(r5), this.bboxes.push(i5);
    }
    _insertReadonly() {
      throw Error(`Cannot insert into a GridIndex created from an ArrayBuffer.`);
    }
    _insertCell(e6, t5, n5, r5, i5, a5) {
      this.cells[i5].push(a5);
    }
    query(e6, t5, n5, r5, i5) {
      let a5 = this.min, o5 = this.max;
      if (e6 <= a5 && t5 <= a5 && o5 <= n5 && o5 <= r5 && !i5) return [...this.keys];
      {
        let a6 = [];
        return this._forEachCell(e6, t5, n5, r5, this._queryCell, a6, {}, i5), a6;
      }
    }
    _queryCell(e6, t5, n5, r5, i5, a5, o5, s5) {
      let c5 = this.cells[i5];
      if (c5 !== null) {
        let i6 = this.keys, l5 = this.bboxes;
        for (let u of c5) if (o5[u] === void 0) {
          let c6 = u * 4;
          (s5 ? s5(l5[c6 + 0], l5[c6 + 1], l5[c6 + 2], l5[c6 + 3]) : e6 <= l5[c6 + 2] && t5 <= l5[c6 + 3] && n5 >= l5[c6 + 0] && r5 >= l5[c6 + 1]) ? (o5[u] = true, a5.push(i6[u])) : o5[u] = false;
        }
      }
    }
    _forEachCell(e6, t5, n5, r5, i5, a5, o5, s5) {
      let c5 = this._convertToCellCoord(e6), l5 = this._convertToCellCoord(t5), u = this._convertToCellCoord(n5), d5 = this._convertToCellCoord(r5);
      for (let f5 = c5; f5 <= u; f5++) for (let c6 = l5; c6 <= d5; c6++) {
        let l6 = this.d * c6 + f5;
        if ((!s5 || s5(this._convertFromCellCoord(f5), this._convertFromCellCoord(c6), this._convertFromCellCoord(f5 + 1), this._convertFromCellCoord(c6 + 1))) && i5.call(this, e6, t5, n5, r5, l6, a5, o5, s5)) return;
      }
    }
    _convertFromCellCoord(e6) {
      return (e6 - this.padding) / this.scale;
    }
    _convertToCellCoord(e6) {
      return Math.max(0, Math.min(this.d - 1, Math.floor(e6 * this.scale) + this.padding));
    }
    toArrayBuffer() {
      if (this.arrayBuffer) return this.arrayBuffer;
      let e6 = this.cells, t5 = 3 + this.cells.length + 1 + 1, n5 = 0;
      for (let e7 of this.cells) n5 += e7.length;
      let r5 = new Int32Array(t5 + n5 + this.keys.length + this.bboxes.length);
      r5[0] = this.extent, r5[1] = this.n, r5[2] = this.padding;
      let i5 = t5;
      for (let t6 = 0; t6 < e6.length; t6++) {
        let n6 = e6[t6];
        r5[3 + t6] = i5, r5.set(n6, i5), i5 += n6.length;
      }
      return r5[3 + e6.length] = i5, r5.set(this.keys, i5), i5 += this.keys.length, r5[3 + e6.length + 1] = i5, r5.set(this.bboxes, i5), i5 += this.bboxes.length, r5.buffer;
    }
    static serialize(e6, t5) {
      let n5 = e6.toArrayBuffer();
      return t5 && t5.push(n5), { buffer: n5 };
    }
    static deserialize(t5) {
      return new e5(t5.buffer);
    }
  };
  const P = { $version: 8, $root: { version: { required: true, type: `enum`, values: [8] }, name: { type: `string` }, metadata: { type: `*` }, center: { type: `array`, value: `number`, length: 2 }, centerAltitude: { type: `number` }, zoom: { type: `number` }, bearing: { type: `number`, default: 0, period: 360, units: `degrees` }, pitch: { type: `number`, default: 0, units: `degrees` }, roll: { type: `number`, default: 0, units: `degrees` }, state: { type: `state`, default: {} }, light: { type: `light` }, sky: { type: `sky` }, projection: { type: `projection` }, terrain: { type: `terrain` }, sources: { required: true, type: `sources` }, sprite: { type: `sprite` }, glyphs: { type: `string` }, "font-faces": { type: `fontFaces` }, transition: { type: `transition` }, layers: { required: true, type: `array`, value: `layer` } }, sources: { "*": { type: `source` } }, source: [`source_vector`, `source_raster`, `source_raster_dem`, `source_geojson`, `source_video`, `source_image`], source_vector: { type: { required: true, type: `enum`, values: { vector: {} } }, url: { type: `string` }, tiles: { type: `array`, value: `string` }, bounds: { type: `array`, value: `number`, length: 4, default: [-180, -85.051129, 180, 85.051129] }, scheme: { type: `enum`, values: { xyz: {}, tms: {} }, default: `xyz` }, sparse: { type: `boolean`, default: false }, minzoom: { type: `number`, default: 0 }, maxzoom: { type: `number`, default: 22 }, attribution: { type: `string` }, promoteId: { type: `promoteId` }, volatile: { type: `boolean`, default: false }, encoding: { type: `enum`, values: { mvt: {}, mlt: {} }, default: `mvt` }, "*": { type: `*` } }, source_raster: { type: { required: true, type: `enum`, values: { raster: {} } }, url: { type: `string` }, tiles: { type: `array`, value: `string` }, bounds: { type: `array`, value: `number`, length: 4, default: [-180, -85.051129, 180, 85.051129] }, minzoom: { type: `number`, default: 0 }, maxzoom: { type: `number`, default: 22 }, tileSize: { type: `number`, default: 512, units: `pixels` }, scheme: { type: `enum`, values: { xyz: {}, tms: {} }, default: `xyz` }, attribution: { type: `string` }, volatile: { type: `boolean`, default: false }, "*": { type: `*` } }, source_raster_dem: { type: { required: true, type: `enum`, values: { "raster-dem": {} } }, url: { type: `string` }, tiles: { type: `array`, value: `string` }, bounds: { type: `array`, value: `number`, length: 4, default: [-180, -85.051129, 180, 85.051129] }, minzoom: { type: `number`, default: 0 }, maxzoom: { type: `number`, default: 22 }, tileSize: { type: `number`, default: 512, units: `pixels` }, attribution: { type: `string` }, encoding: { type: `enum`, values: { terrarium: {}, mapbox: {}, custom: {} }, default: `mapbox` }, redFactor: { type: `number`, default: 1 }, blueFactor: { type: `number`, default: 1 }, greenFactor: { type: `number`, default: 1 }, baseShift: { type: `number`, default: 0 }, volatile: { type: `boolean`, default: false }, "*": { type: `*` } }, source_geojson: { type: { required: true, type: `enum`, values: { geojson: {} } }, data: { required: true, type: `*` }, maxzoom: { type: `number`, default: 18 }, attribution: { type: `string` }, buffer: { type: `number`, default: 128, maximum: 512, minimum: 0 }, filter: { type: `filter` }, tolerance: { type: `number`, default: 0.375 }, cluster: { type: `boolean`, default: false }, clusterRadius: { type: `number`, default: 50, minimum: 0 }, clusterMaxZoom: { type: `number` }, clusterMinPoints: { type: `number` }, clusterProperties: { type: `*` }, lineMetrics: { type: `boolean`, default: false }, generateId: { type: `boolean`, default: false }, promoteId: { type: `promoteId` } }, source_video: { type: { required: true, type: `enum`, values: { video: {} } }, urls: { required: true, type: `array`, value: `string` }, coordinates: { required: true, type: `array`, length: 4, value: { type: `array`, length: 2, value: `number` } } }, source_image: { type: { required: true, type: `enum`, values: { image: {} } }, url: { type: `string` }, coordinates: { required: true, type: `array`, length: 4, value: { type: `array`, length: 2, value: `number` } } }, layer: { id: { type: `string`, required: true }, type: { type: `enum`, values: { fill: {}, line: {}, symbol: {}, circle: {}, heatmap: {}, "fill-extrusion": {}, raster: {}, hillshade: {}, "color-relief": {}, background: {} }, required: true }, metadata: { type: `*` }, source: { type: `string` }, "source-layer": { type: `string` }, minzoom: { type: `number`, minimum: 0, maximum: 24 }, maxzoom: { type: `number`, minimum: 0, maximum: 24 }, filter: { type: `filter` }, layout: { type: `layout` }, paint: { type: `paint` } }, layout: [`layout_fill`, `layout_line`, `layout_circle`, `layout_heatmap`, `layout_fill-extrusion`, `layout_symbol`, `layout_raster`, `layout_hillshade`, `layout_color-relief`, `layout_background`], layout_background: { visibility: { type: `enum`, values: { visible: {}, none: {} }, default: `visible`, expression: { interpolated: false, parameters: [`global-state`] }, "property-type": `data-constant` } }, layout_fill: { "fill-sort-key": { type: `number`, expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, visibility: { type: `enum`, values: { visible: {}, none: {} }, default: `visible`, expression: { interpolated: false, parameters: [`global-state`] }, "property-type": `data-constant` } }, layout_circle: { "circle-sort-key": { type: `number`, expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, visibility: { type: `enum`, values: { visible: {}, none: {} }, default: `visible`, expression: { interpolated: false, parameters: [`global-state`] }, "property-type": `data-constant` } }, layout_heatmap: { visibility: { type: `enum`, values: { visible: {}, none: {} }, default: `visible`, expression: { interpolated: false, parameters: [`global-state`] }, "property-type": `data-constant` } }, "layout_fill-extrusion": { visibility: { type: `enum`, values: { visible: {}, none: {} }, default: `visible`, expression: { interpolated: false, parameters: [`global-state`] }, "property-type": `data-constant` }, "fill-extrusion-rounded-corner-distance": { type: `number`, default: 0, minimum: 0, units: `meters`, "property-type": `constant` } }, layout_line: { "line-cap": { type: `enum`, values: { butt: {}, round: {}, square: {} }, default: `butt`, expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "line-join": { type: `enum`, values: { bevel: {}, round: {}, miter: {} }, default: `miter`, expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "line-miter-limit": { type: `number`, default: 2, requires: [{ "line-join": `miter` }], expression: { interpolated: true, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "line-round-limit": { type: `number`, default: 1.05, requires: [{ "line-join": `round` }], expression: { interpolated: true, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "line-sort-key": { type: `number`, expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, visibility: { type: `enum`, values: { visible: {}, none: {} }, default: `visible`, expression: { interpolated: false, parameters: [`global-state`] }, "property-type": `data-constant` } }, layout_symbol: { "symbol-placement": { type: `enum`, values: { point: {}, line: {}, "line-center": {} }, default: `point`, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "symbol-spacing": { type: `number`, default: 250, minimum: 1, units: `pixels`, requires: [{ "symbol-placement": `line` }], expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "symbol-avoid-edges": { type: `boolean`, default: false, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "symbol-sort-key": { type: `number`, expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "symbol-z-order": { type: `enum`, values: { auto: {}, "viewport-y": {}, source: {} }, default: `auto`, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "icon-allow-overlap": { type: `boolean`, default: false, requires: [`icon-image`, { "!": `icon-overlap` }], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "icon-overlap": { type: `enum`, values: { never: {}, always: {}, cooperative: {} }, requires: [`icon-image`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "icon-ignore-placement": { type: `boolean`, default: false, requires: [`icon-image`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "icon-optional": { type: `boolean`, default: false, requires: [`icon-image`, `text-field`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "icon-rotation-alignment": { type: `enum`, values: { map: {}, viewport: {}, auto: {} }, default: `auto`, requires: [`icon-image`], expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "icon-size": { type: `number`, default: 1, minimum: 0, units: `factor of the original icon size`, requires: [`icon-image`], expression: { interpolated: true, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "icon-text-fit": { type: `enum`, values: { none: {}, width: {}, height: {}, both: {} }, default: `none`, requires: [`icon-image`, `text-field`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "icon-text-fit-padding": { type: `array`, value: `number`, length: 4, default: [0, 0, 0, 0], units: `pixels`, requires: [`icon-image`, `text-field`, { "icon-text-fit": [`both`, `width`, `height`] }], expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "icon-image": { type: `resolvedImage`, tokens: true, expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "icon-rotate": { type: `number`, default: 0, period: 360, units: `degrees`, requires: [`icon-image`], expression: { interpolated: true, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "icon-padding": { type: `padding`, default: [2], units: `pixels`, requires: [`icon-image`], expression: { interpolated: true, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "icon-keep-upright": { type: `boolean`, default: false, requires: [`icon-image`, { "icon-rotation-alignment": `map` }, { "symbol-placement": [`line`, `line-center`] }], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "icon-offset": { type: `array`, value: `number`, length: 2, default: [0, 0], requires: [`icon-image`], expression: { interpolated: true, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "icon-anchor": { type: `enum`, values: { center: {}, left: {}, right: {}, top: {}, bottom: {}, "top-left": {}, "top-right": {}, "bottom-left": {}, "bottom-right": {} }, default: `center`, requires: [`icon-image`], expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "icon-pitch-alignment": { type: `enum`, values: { map: {}, viewport: {}, auto: {} }, default: `auto`, requires: [`icon-image`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-pitch-alignment": { type: `enum`, values: { map: {}, viewport: {}, auto: {} }, default: `auto`, requires: [`text-field`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-rotation-alignment": { type: `enum`, values: { map: {}, viewport: {}, "viewport-glyph": {}, auto: {} }, default: `auto`, requires: [`text-field`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-field": { type: `formatted`, default: ``, tokens: true, expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "text-font": { type: `array`, value: `string`, default: [`Open Sans Regular`, `Arial Unicode MS Regular`], requires: [`text-field`], expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "text-size": { type: `number`, default: 16, minimum: 0, units: `pixels`, requires: [`text-field`], expression: { interpolated: true, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "text-max-width": { type: `number`, default: 10, minimum: 0, units: `ems`, requires: [`text-field`], expression: { interpolated: true, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "text-line-height": { type: `number`, default: 1.2, units: `ems`, requires: [`text-field`], expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-letter-spacing": { type: `number`, default: 0, units: `ems`, requires: [`text-field`], expression: { interpolated: true, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "text-justify": { type: `enum`, values: { auto: {}, left: {}, center: {}, right: {} }, default: `center`, requires: [`text-field`], expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "text-radial-offset": { type: `number`, units: `ems`, default: 0, requires: [`text-field`], "property-type": `data-driven`, expression: { interpolated: true, parameters: [`zoom`, `feature`] } }, "text-variable-anchor": { type: `array`, value: `enum`, values: { center: {}, left: {}, right: {}, top: {}, bottom: {}, "top-left": {}, "top-right": {}, "bottom-left": {}, "bottom-right": {} }, requires: [`text-field`, { "symbol-placement": [`point`] }], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-variable-anchor-offset": { type: `variableAnchorOffsetCollection`, requires: [`text-field`, { "symbol-placement": [`point`] }], expression: { interpolated: true, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "text-anchor": { type: `enum`, values: { center: {}, left: {}, right: {}, top: {}, bottom: {}, "top-left": {}, "top-right": {}, "bottom-left": {}, "bottom-right": {} }, default: `center`, requires: [`text-field`, { "!": `text-variable-anchor` }], expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "text-max-angle": { type: `number`, default: 45, units: `degrees`, requires: [`text-field`, { "symbol-placement": [`line`, `line-center`] }], expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-writing-mode": { type: `array`, value: `enum`, values: { horizontal: {}, vertical: {} }, requires: [`text-field`, { "symbol-placement": [`point`] }], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-rotate": { type: `number`, default: 0, period: 360, units: `degrees`, requires: [`text-field`], expression: { interpolated: true, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "text-padding": { type: `number`, default: 2, minimum: 0, units: `pixels`, requires: [`text-field`], expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-keep-upright": { type: `boolean`, default: true, requires: [`text-field`, { "text-rotation-alignment": `map` }, { "symbol-placement": [`line`, `line-center`] }], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-transform": { type: `enum`, values: { none: {}, uppercase: {}, lowercase: {} }, default: `none`, requires: [`text-field`], expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "text-offset": { type: `array`, value: `number`, units: `ems`, length: 2, default: [0, 0], requires: [`text-field`, { "!": `text-radial-offset` }], expression: { interpolated: true, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "text-allow-overlap": { type: `boolean`, default: false, requires: [`text-field`, { "!": `text-overlap` }], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-overlap": { type: `enum`, values: { never: {}, always: {}, cooperative: {} }, requires: [`text-field`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-ignore-placement": { type: `boolean`, default: false, requires: [`text-field`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-optional": { type: `boolean`, default: false, requires: [`text-field`, `icon-image`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "symbol-height-offset": { type: `number`, default: 0, units: `meters`, requires: [{ "symbol-placement": [`point`] }], expression: { interpolated: true, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "symbol-height-anchor": { type: `enum`, values: { ground: {}, absolute: {} }, default: `ground`, requires: [`symbol-height-offset`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, visibility: { type: `enum`, values: { visible: {}, none: {} }, default: `visible`, expression: { interpolated: false, parameters: [`global-state`] }, "property-type": `data-constant` } }, layout_raster: { visibility: { type: `enum`, values: { visible: {}, none: {} }, default: `visible`, expression: { interpolated: false, parameters: [`global-state`] }, "property-type": `data-constant` } }, layout_hillshade: { visibility: { type: `enum`, values: { visible: {}, none: {} }, default: `visible`, expression: { interpolated: false, parameters: [`global-state`] }, "property-type": `data-constant` } }, "layout_color-relief": { visibility: { type: `enum`, values: { visible: {}, none: {} }, default: `visible`, expression: { interpolated: false, parameters: [`global-state`] }, "property-type": `data-constant` } }, filter: { type: `boolean`, expression: { interpolated: false, parameters: [`zoom`, `feature`, `pitch`, `bearing`] }, "property-type": `data-driven` }, filter_operator: { type: `enum`, values: { "==": {}, "!=": {}, ">": {}, ">=": {}, "<": {}, "<=": {}, in: {}, "!in": {}, all: {}, any: {}, none: {}, has: {}, "!has": {} } }, geometry_type: { type: `enum`, values: { Point: {}, LineString: {}, Polygon: {} } }, function: { expression: { type: `expression` }, stops: { type: `array`, value: `function_stop` }, base: { type: `number`, default: 1, minimum: 0 }, property: { type: `string`, default: `$zoom` }, type: { type: `enum`, values: { identity: {}, exponential: {}, interval: {}, categorical: {} }, default: `exponential` }, colorSpace: { type: `enum`, values: { rgb: {}, lab: {}, hcl: {}, oklch: {}, oklab: {} }, default: `rgb` }, default: { type: `*`, required: false } }, function_stop: { type: `array`, minimum: 0, maximum: 24, value: [`number`, `color`], length: 2 }, expression: { type: `array`, value: `expression_name`, minimum: 1 }, light: { anchor: { type: `enum`, default: `viewport`, values: { map: {}, viewport: {} }, "property-type": `data-constant`, transition: false, expression: { interpolated: false, parameters: [`zoom`] } }, position: { type: `array`, default: [1.15, 210, 30], length: 3, value: `number`, "property-type": `data-constant`, transition: true, expression: { interpolated: true, parameters: [`zoom`] } }, color: { type: `color`, "property-type": `data-constant`, default: `#ffffff`, expression: { interpolated: true, parameters: [`zoom`] }, transition: true }, intensity: { type: `number`, "property-type": `data-constant`, default: 0.5, minimum: 0, maximum: 1, expression: { interpolated: true, parameters: [`zoom`] }, transition: true } }, sky: { "sky-color": { type: `color`, "property-type": `data-constant`, default: `#88C6FC`, expression: { interpolated: true, parameters: [`zoom`] }, transition: true }, "horizon-color": { type: `color`, "property-type": `data-constant`, default: `#ffffff`, expression: { interpolated: true, parameters: [`zoom`] }, transition: true }, "fog-color": { type: `color`, "property-type": `data-constant`, default: `#ffffff`, expression: { interpolated: true, parameters: [`zoom`] }, transition: true }, "fog-ground-blend": { type: `number`, "property-type": `data-constant`, default: 0.5, minimum: 0, maximum: 1, expression: { interpolated: true, parameters: [`zoom`] }, transition: true }, "horizon-fog-blend": { type: `number`, "property-type": `data-constant`, default: 0.8, minimum: 0, maximum: 1, expression: { interpolated: true, parameters: [`zoom`] }, transition: true }, "sky-horizon-blend": { type: `number`, "property-type": `data-constant`, default: 0.8, minimum: 0, maximum: 1, expression: { interpolated: true, parameters: [`zoom`] }, transition: true }, "atmosphere-blend": { type: `number`, "property-type": `data-constant`, default: 0.8, minimum: 0, maximum: 1, expression: { interpolated: true, parameters: [`zoom`] }, transition: true } }, terrain: { source: { type: `string`, required: true }, exaggeration: { type: `number`, minimum: 0, default: 1 } }, projection: { type: { type: `projectionDefinition`, default: `mercator`, "property-type": `data-constant`, transition: false, expression: { interpolated: true, parameters: [`zoom`] } } }, paint: [`paint_fill`, `paint_line`, `paint_circle`, `paint_heatmap`, `paint_fill-extrusion`, `paint_symbol`, `paint_raster`, `paint_hillshade`, `paint_color-relief`, `paint_background`], paint_fill: { "fill-antialias": { type: `boolean`, default: true, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "fill-opacity": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "fill-layer-opacity": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`, `global-state`] }, "property-type": `data-constant` }, "fill-layer-blend": { type: `enum`, values: { normal: {}, multiply: {}, color: {}, luminosity: {}, "plus-lighter": {}, screen: {}, overlay: {}, difference: {}, exclusion: {}, "soft-light": {}, "hard-light": {}, darken: {}, lighten: {}, "color-dodge": {}, "color-burn": {}, hue: {}, saturation: {} }, default: `normal`, "property-type": `constant`, transition: false }, "fill-color": { type: `color`, default: `#000000`, transition: true, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "fill-outline-color": { type: `color`, transition: true, requires: [{ "!": `fill-pattern` }, { "fill-antialias": true }], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "fill-translate": { type: `array`, value: `number`, length: 2, default: [0, 0], transition: true, units: `pixels`, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "fill-translate-anchor": { type: `enum`, values: { map: {}, viewport: {} }, default: `map`, requires: [`fill-translate`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "fill-pattern": { type: `resolvedImage`, transition: true, expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `cross-faded-data-driven` }, "fill-rounded-corner-distance": { type: `number`, default: 0, minimum: 0, units: `meters`, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` } }, "paint_fill-extrusion": { "fill-extrusion-opacity": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "fill-extrusion-color": { type: `color`, default: `#000000`, transition: true, requires: [{ "!": `fill-extrusion-pattern` }], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`, `elevation`] }, "property-type": `data-driven` }, "fill-extrusion-translate": { type: `array`, value: `number`, length: 2, default: [0, 0], transition: true, units: `pixels`, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "fill-extrusion-translate-anchor": { type: `enum`, values: { map: {}, viewport: {} }, default: `map`, requires: [`fill-extrusion-translate`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "fill-extrusion-pattern": { type: `resolvedImage`, transition: true, expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `cross-faded-data-driven` }, "fill-extrusion-height": { type: `number`, default: 0, units: `meters`, transition: true, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "fill-extrusion-base": { type: `number`, default: 0, units: `meters`, transition: true, requires: [`fill-extrusion-height`], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "fill-extrusion-vertical-gradient": { type: `boolean`, default: true, transition: false, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` } }, paint_line: { "line-opacity": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "line-layer-opacity": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`, `global-state`] }, "property-type": `data-constant` }, "line-layer-blend": { type: `enum`, values: { normal: {}, multiply: {}, color: {}, luminosity: {}, "plus-lighter": {}, screen: {}, overlay: {}, difference: {}, exclusion: {}, "soft-light": {}, "hard-light": {}, darken: {}, lighten: {}, "color-dodge": {}, "color-burn": {}, hue: {}, saturation: {} }, default: `normal`, "property-type": `constant`, transition: false }, "line-color": { type: `color`, default: `#000000`, transition: true, requires: [{ "!": `line-pattern` }], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "line-translate": { type: `array`, value: `number`, length: 2, default: [0, 0], transition: true, units: `pixels`, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "line-translate-anchor": { type: `enum`, values: { map: {}, viewport: {} }, default: `map`, requires: [`line-translate`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "line-width": { type: `number`, default: 1, minimum: 0, transition: true, units: `pixels`, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "line-gap-width": { type: `number`, default: 0, minimum: 0, transition: true, units: `pixels`, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "line-offset": { type: `number`, default: 0, transition: true, units: `pixels`, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "line-blur": { type: `number`, default: 0, minimum: 0, transition: true, units: `pixels`, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "line-dasharray": { type: `array`, value: `number`, minimum: 0, transition: true, units: `line widths`, requires: [{ "!": `line-pattern` }], expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `cross-faded-data-driven` }, "line-pattern": { type: `resolvedImage`, transition: true, expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `cross-faded-data-driven` }, "line-gradient": { type: `color`, transition: false, requires: [{ "!": `line-dasharray` }, { "!": `line-pattern` }, { source: `geojson`, has: { lineMetrics: true } }], expression: { interpolated: true, parameters: [`line-progress`] }, "property-type": `color-ramp` } }, paint_circle: { "circle-radius": { type: `number`, default: 5, minimum: 0, transition: true, units: `pixels`, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "circle-color": { type: `color`, default: `#000000`, transition: true, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "circle-blur": { type: `number`, default: 0, transition: true, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "circle-opacity": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "circle-translate": { type: `array`, value: `number`, length: 2, default: [0, 0], transition: true, units: `pixels`, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "circle-translate-anchor": { type: `enum`, values: { map: {}, viewport: {} }, default: `map`, requires: [`circle-translate`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "circle-pitch-scale": { type: `enum`, values: { map: {}, viewport: {} }, default: `map`, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "circle-pitch-alignment": { type: `enum`, values: { map: {}, viewport: {} }, default: `viewport`, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "circle-stroke-width": { type: `number`, default: 0, minimum: 0, transition: true, units: `pixels`, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "circle-stroke-color": { type: `color`, default: `#000000`, transition: true, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "circle-stroke-opacity": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` } }, paint_heatmap: { "heatmap-radius": { type: `number`, default: 30, minimum: 1, transition: true, units: `pixels`, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "heatmap-weight": { type: `number`, default: 1, minimum: 0, transition: false, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "heatmap-intensity": { type: `number`, default: 1, minimum: 0, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "heatmap-color": { type: `color`, default: [`interpolate`, [`linear`], [`heatmap-density`], 0, `rgba(0, 0, 255, 0)`, 0.1, `royalblue`, 0.3, `cyan`, 0.5, `lime`, 0.7, `yellow`, 1, `red`], transition: false, expression: { interpolated: true, parameters: [`heatmap-density`] }, "property-type": `color-ramp` }, "heatmap-opacity": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` } }, paint_symbol: { "icon-opacity": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, requires: [`icon-image`], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "icon-color": { type: `color`, default: `#000000`, transition: true, requires: [`icon-image`], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "icon-halo-color": { type: `color`, default: `rgba(0, 0, 0, 0)`, transition: true, requires: [`icon-image`], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "icon-halo-width": { type: `number`, default: 0, minimum: 0, transition: true, units: `pixels`, requires: [`icon-image`], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "icon-halo-blur": { type: `number`, default: 0, minimum: 0, transition: true, units: `pixels`, requires: [`icon-image`], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "icon-translate": { type: `array`, value: `number`, length: 2, default: [0, 0], transition: true, units: `pixels`, requires: [`icon-image`], expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "icon-translate-anchor": { type: `enum`, values: { map: {}, viewport: {} }, default: `map`, requires: [`icon-image`, `icon-translate`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-opacity": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, requires: [`text-field`], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "text-color": { type: `color`, default: `#000000`, transition: true, overridable: true, requires: [`text-field`], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "text-halo-color": { type: `color`, default: `rgba(0, 0, 0, 0)`, transition: true, requires: [`text-field`], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "text-halo-width": { type: `number`, default: 0, minimum: 0, transition: true, units: `pixels`, requires: [`text-field`], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "text-halo-blur": { type: `number`, default: 0, minimum: 0, transition: true, units: `pixels`, requires: [`text-field`], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "text-translate": { type: `array`, value: `number`, length: 2, default: [0, 0], transition: true, units: `pixels`, requires: [`text-field`], expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-translate-anchor": { type: `enum`, values: { map: {}, viewport: {} }, default: `map`, requires: [`text-field`, `text-translate`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` } }, paint_raster: { "raster-opacity": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "raster-layer-blend": { type: `enum`, values: { normal: {}, multiply: {}, color: {}, luminosity: {}, "plus-lighter": {}, screen: {}, overlay: {}, difference: {}, exclusion: {}, "soft-light": {}, "hard-light": {}, darken: {}, lighten: {}, "color-dodge": {}, "color-burn": {}, hue: {}, saturation: {} }, default: `normal`, "property-type": `constant`, transition: false }, "raster-hue-rotate": { type: `number`, default: 0, period: 360, transition: true, units: `degrees`, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "raster-brightness-min": { type: `number`, default: 0, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "raster-brightness-max": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "raster-saturation": { type: `number`, default: 0, minimum: -1, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "raster-contrast": { type: `number`, default: 0, minimum: -1, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, resampling: { type: `enum`, values: { linear: {}, nearest: {} }, default: `linear`, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "raster-resampling": { type: `enum`, values: { linear: {}, nearest: {} }, default: `linear`, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "raster-fade-duration": { type: `number`, default: 300, minimum: 0, transition: false, units: `milliseconds`, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` } }, paint_hillshade: { "hillshade-illumination-direction": { type: `numberArray`, default: 335, minimum: 0, maximum: 359, transition: false, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "hillshade-illumination-altitude": { type: `numberArray`, default: 45, minimum: 0, maximum: 90, transition: false, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "hillshade-illumination-anchor": { type: `enum`, values: { map: {}, viewport: {} }, default: `viewport`, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "hillshade-exaggeration": { type: `number`, default: 0.5, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "hillshade-shadow-color": { type: `colorArray`, default: `#000000`, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "hillshade-highlight-color": { type: `colorArray`, default: `#FFFFFF`, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "hillshade-accent-color": { type: `color`, default: `#000000`, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "hillshade-method": { type: `enum`, values: { standard: {}, basic: {}, combined: {}, igor: {}, multidirectional: {} }, default: `standard`, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, resampling: { type: `enum`, values: { linear: {}, nearest: {} }, default: `linear`, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` } }, "paint_color-relief": { "color-relief-opacity": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "color-relief-color": { type: `color`, transition: false, expression: { interpolated: true, parameters: [`elevation`] }, "property-type": `color-ramp` }, resampling: { type: `enum`, values: { linear: {}, nearest: {} }, default: `linear`, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` } }, paint_background: { "background-color": { type: `color`, default: `#000000`, transition: true, requires: [{ "!": `background-pattern` }], expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "background-pattern": { type: `resolvedImage`, transition: true, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `cross-faded` }, "background-opacity": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` } }, transition: { duration: { type: `number`, default: 300, minimum: 0, units: `milliseconds` }, delay: { type: `number`, default: 0, minimum: 0, units: `milliseconds` } }, "property-type": { "data-driven": { type: `property-type` }, "cross-faded": { type: `property-type` }, "cross-faded-data-driven": { type: `property-type` }, "color-ramp": { type: `property-type` }, "data-constant": { type: `property-type` }, constant: { type: `property-type` } }, promoteId: { "*": { type: `string` } }, interpolation: { type: `array`, value: `interpolation_name`, minimum: 1 }, interpolation_name: { type: `enum`, values: { linear: { syntax: { overloads: [{ parameters: [], "output-type": `interpolation` }], parameters: [] } }, exponential: { syntax: { overloads: [{ parameters: [`base`], "output-type": `interpolation` }], parameters: [{ name: `base`, type: `number literal` }] } }, "cubic-bezier": { syntax: { overloads: [{ parameters: [`x1`, `y1`, `x2`, `y2`], "output-type": `interpolation` }], parameters: [{ name: `x1`, type: `number literal` }, { name: `y1`, type: `number literal` }, { name: `x2`, type: `number literal` }, { name: `y2`, type: `number literal` }] } } } } }, Xe = [`type`, `source`, `source-layer`, `minzoom`, `maxzoom`, `filter`, `layout`];
  var Ze = class extends Error {
    constructor(e5, t5) {
      super(t5), this.message = t5, this.key = e5;
    }
  }, Qe = class e5 {
    constructor(e6, t5 = []) {
      this.parent = e6, this.bindings = new Map(t5);
    }
    concat(t5) {
      return new e5(this, t5);
    }
    get(e6) {
      if (this.bindings.has(e6)) return this.bindings.get(e6);
      if (this.parent) return this.parent.get(e6);
      throw Error(`${e6} not found in scope.`);
    }
    has(e6) {
      return this.bindings.has(e6) ? true : this.parent ? this.parent.has(e6) : false;
    }
  };
  const $e = { kind: `null` }, F = { kind: `number` }, I = { kind: `string` }, L = { kind: `boolean` }, et = { kind: `color` }, tt = { kind: `projectionDefinition` }, nt = { kind: `object` }, R = { kind: `value` }, rt = { kind: `error` }, it = { kind: `collator` }, at = { kind: `formatted` }, ot = { kind: `padding` }, st = { kind: `colorArray` }, ct = { kind: `numberArray` }, lt = { kind: `resolvedImage` }, ut = { kind: `variableAnchorOffsetCollection` };
  function z(e5, t5) {
    return { kind: `array`, itemType: e5, N: t5 };
  }
  function B(e5) {
    if (e5.kind === `array`) {
      let t5 = B(e5.itemType);
      return typeof e5.N == `number` ? `array<${t5}, ${e5.N}>` : e5.itemType.kind === `value` ? `array` : `array<${t5}>`;
    }
    return e5.kind;
  }
  const dt = [$e, F, I, L, et, tt, at, nt, z(R), ot, ct, st, lt, ut];
  function ft(e5, t5) {
    if (t5.kind === `error`) return null;
    if (e5.kind === `array`) {
      if (t5.kind === `array` && (t5.N === 0 && t5.itemType.kind === `value` || !ft(e5.itemType, t5.itemType)) && (typeof e5.N != `number` || e5.N === t5.N)) return null;
    } else if (e5.kind === t5.kind) return null;
    else if (e5.kind === `value`) {
      for (let e6 of dt) if (!ft(e6, t5)) return null;
    }
    return `Expected ${B(e5)} but found ${B(t5)} instead.`;
  }
  function pt(e5, t5) {
    return t5.some((t6) => t6.kind === e5.kind);
  }
  function mt(e5, t5) {
    return t5.some((t6) => t6 === `null` ? e5 === null : t6 === `array` ? Array.isArray(e5) : t6 === `object` ? e5 && !Array.isArray(e5) && typeof e5 == `object` : t6 === typeof e5);
  }
  function ht(e5, t5) {
    return e5.kind === `array` && t5.kind === `array` ? e5.itemType.kind === t5.itemType.kind && typeof e5.N == `number` : e5.kind === t5.kind;
  }
  const gt = 0.96422, _t = 0.82521, vt = 4 / 29, yt = 6 / 29, bt = 3 * yt * yt, xt = Math.PI / 180, St = 180 / Math.PI;
  function Ct(e5) {
    return e5 %= 360, e5 < 0 && (e5 += 360), e5;
  }
  function wt([e5, t5, n5, r5]) {
    e5 = Tt(e5), t5 = Tt(t5), n5 = Tt(n5);
    let i5, a5, o5 = Et(0.2225045 * e5 + 0.7168786 * t5 + 0.0606169 * n5);
    return e5 === t5 && t5 === n5 ? i5 = a5 = o5 : (i5 = Et((0.4360747 * e5 + 0.3850649 * t5 + 0.1430804 * n5) / gt), a5 = Et((0.0139322 * e5 + 0.0971045 * t5 + 0.7141733 * n5) / _t)), [116 * o5 - 16, 500 * (i5 - o5), 200 * (o5 - a5), r5];
  }
  function Tt(e5) {
    let t5 = Math.abs(e5);
    return t5 <= 0.04045 ? e5 / 12.92 : Math.sign(e5) * ((t5 + 0.055) / 1.055) ** 2.4;
  }
  function Et(e5) {
    return e5 > 0.008856451679035631 ? e5 ** (1 / 3) : e5 / bt + vt;
  }
  function Dt([e5, t5, n5, r5]) {
    let i5 = (e5 + 16) / 116, a5 = isNaN(t5) ? i5 : i5 + t5 / 500, o5 = isNaN(n5) ? i5 : i5 - n5 / 200;
    return i5 = +kt(i5), a5 = gt * kt(a5), o5 = _t * kt(o5), [Ot(3.1338561 * a5 - 1.6168667 * i5 - 0.4906146 * o5), Ot(-0.9787684 * a5 + 1.9161415 * i5 + 0.033454 * o5), Ot(0.0719453 * a5 - 0.2289914 * i5 + 1.4052427 * o5), r5];
  }
  function Ot(e5) {
    let t5 = Math.abs(e5);
    return t5 <= 304e-5 ? 12.92 * e5 : Math.sign(e5) * (1.055 * t5 ** (1 / 2.4) - 0.055);
  }
  function kt(e5) {
    return e5 > yt ? e5 * e5 * e5 : bt * (e5 - vt);
  }
  function At(e5) {
    let [t5, n5, r5, i5] = wt(e5), a5 = Math.sqrt(n5 * n5 + r5 * r5);
    return [Math.round(a5 * 1e4) ? Ct(Math.atan2(r5, n5) * St) : NaN, a5, t5, i5];
  }
  function jt([e5, t5, n5, r5]) {
    return e5 = isNaN(e5) ? 0 : e5 * xt, Dt([n5, Math.cos(e5) * t5, Math.sin(e5) * t5, r5]);
  }
  function Mt([e5, t5, n5, r5]) {
    e5 = Ct(e5), t5 /= 100, n5 /= 100;
    function i5(r6) {
      let i6 = (r6 + e5 / 30) % 12, a5 = t5 * Math.min(n5, 1 - n5);
      return n5 - a5 * Math.max(-1, Math.min(i6 - 3, 9 - i6, 1));
    }
    return [i5(0), i5(8), i5(4), r5];
  }
  const Nt = [[506752 / 1228815, 87881 / 245763, 12673 / 70218], [87098 / 409605, 175762 / 245763, 12673 / 175545], [7918 / 409605, 87881 / 737289, 1001167 / 1053270]], Pt = [[12831 / 3959, -329 / 214, -1974 / 3959], [-851781 / 878810, 1648619 / 878810, 36519 / 878810], [705 / 12673, -2585 / 12673, 705 / 667]], Ft = [[0.819022437996703, 0.3619062600528904, -0.1288737815209879], [0.0329836539323885, 0.9292868615863434, 0.0361446663506424], [0.0481771893596242, 0.2642395317527308, 0.6335478284694309]], It = [[0.210454268309314, 0.7936177747023054, -0.0040720430116193], [1.9779985324311684, -2.42859224204858, 0.450593709617411], [0.0259040424655478, 0.7827717124575296, -0.8086757549230774]], Lt = [[1, 0.3963377773761749, 0.2158037573099136], [1, -0.1055613458156586, -0.0638541728258133], [1, -0.0894841775298119, -1.2914855480194092]], Rt = [[1.2268798758459243, -0.5578149944602171, 0.2813910456659647], [-0.0405757452148008, 1.112286803280317, -0.0717110580655164], [-0.0763729366746601, -0.4214933324022432, 1.5869240198367816]];
  function zt(e5, [t5, n5, r5]) {
    return [e5[0][0] * t5 + e5[0][1] * n5 + e5[0][2] * r5, e5[1][0] * t5 + e5[1][1] * n5 + e5[1][2] * r5, e5[2][0] * t5 + e5[2][1] * n5 + e5[2][2] * r5];
  }
  function Bt(e5) {
    let t5 = Math.abs(e5);
    return t5 > 31308e-7 ? Math.sign(e5) * (1.055 * t5 ** (1 / 2.4) - 0.055) : 12.92 * e5;
  }
  function Vt([e5, t5, n5]) {
    let [r5, i5, a5] = zt(Ft, zt(Nt, [Tt(e5), Tt(t5), Tt(n5)]));
    return zt(It, [Math.cbrt(r5), Math.cbrt(i5), Math.cbrt(a5)]);
  }
  function Ht(e5) {
    let [t5, n5, r5] = zt(Lt, e5), [i5, a5, o5] = zt(Pt, zt(Rt, [t5 * t5 * t5, n5 * n5 * n5, r5 * r5 * r5]));
    return [Bt(i5), Bt(a5), Bt(o5)];
  }
  function Ut([e5, t5, n5, r5]) {
    let [i5, a5, o5] = Vt([e5, t5, n5]);
    return [i5, a5, o5, r5];
  }
  function Wt([e5, t5, n5, r5]) {
    let [i5, a5, o5] = Vt([e5, t5, n5]), s5 = Math.sqrt(a5 * a5 + o5 * o5);
    return s5 <= 4e-6 ? [i5, 0, NaN, r5] : [i5, s5, Ct(Math.atan2(o5, a5) * St), r5];
  }
  function Gt([e5, t5, n5, r5]) {
    let i5 = isNaN(n5) ? 0 : n5 * xt, a5 = Math.min(t5, 1e6), [o5, s5, c5] = Ht([e5, a5 * Math.cos(i5), a5 * Math.sin(i5)]);
    return [o5, s5, c5, r5];
  }
  function Kt([e5, t5, n5, r5]) {
    return Gt([e5, Math.hypot(t5, n5), Math.atan2(n5, t5) * St, r5]);
  }
  const qt = [[608311 / 1250200, 189793 / 714400, 198249 / 1000160], [35783 / 156275, 247089 / 357200, 198249 / 2500400], [0, 32229 / 714400, 5220557 / 5000800]], Jt = [[446124 / 178915, -333277 / 357830, -72051 / 178915], [-14852 / 17905, 63121 / 35810, 423 / 17905], [11844 / 330415, -50337 / 660830, 316169 / 330415]];
  function Yt([e5, t5, n5, r5]) {
    let [i5, a5, o5] = [e5, t5, n5].map((e6) => Tt(Math.min(Math.max(e6, -1e6), 1e6))), [s5, c5, l5] = zt(Pt, zt(qt, [i5, a5, o5])).map(Bt);
    return [s5, c5, l5, r5];
  }
  function Xt([e5, t5, n5, r5]) {
    let [i5, a5, o5] = zt(Jt, zt(Nt, [Tt(e5), Tt(t5), Tt(n5)])).map((e6) => Math.min(Math.max(Bt(e6), 0), 1));
    return [i5, a5, o5, r5];
  }
  const Zt = Object.hasOwn || function(e5, t5) {
    return Object.prototype.hasOwnProperty.call(e5, t5);
  };
  function Qt(e5, t5) {
    return Zt(e5, t5) ? e5[t5] : void 0;
  }
  function $t(e5) {
    if (e5 = e5.toLowerCase().trim(), e5 === `transparent`) return [0, 0, 0, 0];
    let t5 = Qt(dn, e5);
    if (t5) {
      let [e6, n6, r6] = t5;
      return [e6 / 255, n6 / 255, r6 / 255, 1];
    }
    if (e5.startsWith(`#`) && /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.test(e5)) {
      let t6 = e5.length < 6 ? 1 : 2, n6 = 1;
      return [sn(e5.slice(n6, n6 += t6)), sn(e5.slice(n6, n6 += t6)), sn(e5.slice(n6, n6 += t6)), sn(e5.slice(n6, n6 + t6) || `ff`)];
    }
    if (e5.startsWith(`rgb`)) {
      let t6 = e5.match(/^rgba?\(\s*([\de.+-]+)(%)?(?:\s+|\s*(,)\s*)([\de.+-]+)(%)?(?:\s+|\s*(,)\s*)([\de.+-]+)(%)?(?:\s*([,\/])\s*([\de.+-]+)(%)?)?\s*\)$/);
      if (t6) {
        let [e6, n6, r6, i6, a6, o5, s5, c5, l5, u, d5, f5] = t6, p3 = [i6 || ` `, s5 || ` `, u].join(``);
        if (p3 === `  ` || p3 === `  /` || p3 === `,,` || p3 === `,,,`) {
          let e7 = [r6, o5, l5].join(``), t7 = e7 === `%%%` ? 100 : e7 === `` ? 255 : 0;
          if (t7) {
            let e8 = [ln(+n6 / t7, 0, 1), ln(+a6 / t7, 0, 1), ln(+c5 / t7, 0, 1), d5 ? cn(+d5, f5) : 1];
            if (un(e8)) return e8;
          }
        }
        return;
      }
    }
    let n5 = e5.match(/^hsla?\(\s*([\de.+-]+)(?:deg)?(?:\s+|\s*(,)\s*)([\de.+-]+)%(?:\s+|\s*(,)\s*)([\de.+-]+)%(?:\s*([,\/])\s*([\de.+-]+)(%)?)?\s*\)$/);
    if (n5) {
      let [e6, t6, r6, i6, a6, o5, s5, c5, l5] = n5, u = [r6 || ` `, a6 || ` `, s5].join(``);
      if (u === `  ` || u === `  /` || u === `,,` || u === `,,,`) {
        let e7 = [+t6, ln(+i6, 0, 100), ln(+o5, 0, 100), c5 ? cn(+c5, l5) : 1];
        if (un(e7)) return Mt(e7);
      }
    }
    let r5 = e5.match(tn);
    if (r5) {
      let [, e6, t6, n6, i6] = r5, a6 = [on(e6, 1), on(t6, 0.4), on(n6, 1), i6 === void 0 ? 1 : on(i6, 1)];
      if (a6.every(Number.isFinite)) return Gt([ln(a6[0], 0, 1), Math.max(a6[1], 0), a6[2] % 360, ln(a6[3], 0, 1)]);
    }
    let i5 = e5.match(nn);
    if (i5) {
      let [, e6, t6, n6, r6] = i5, a6 = [on(e6, 1), on(t6, 0.4), on(n6, 0.4), r6 === void 0 ? 1 : on(r6, 1)];
      if (a6.every(Number.isFinite)) return Kt([ln(a6[0], 0, 1), a6[1], a6[2], ln(a6[3], 0, 1)]);
    }
    let a5 = e5.match(rn);
    if (a5) {
      let [, e6, t6, n6, r6] = a5, i6 = [on(e6, 1), on(t6, 1), on(n6, 1), r6 === void 0 ? 1 : on(r6, 1)];
      if (i6.every(Number.isFinite)) return Yt([i6[0], i6[1], i6[2], ln(i6[3], 0, 1)]);
    }
  }
  const en = `[+-]?(?:\\d+(?:\\.\\d+)?|\\.\\d+)(?:e[+-]?\\d+)?`, tn = RegExp(`^oklch\\(\\s*(none|${en}%?)\\s+(none|${en}%?)\\s+(none|${en}(?:deg|grad|rad|turn)?)\\s*(?:\\/\\s*(none|${en}%?)\\s*)?\\)$`), nn = RegExp(`^oklab\\(\\s*(none|${en}%?)\\s+(none|${en}%?)\\s+(none|${en}%?)\\s*(?:\\/\\s*(none|${en}%?)\\s*)?\\)$`), rn = RegExp(`^color\\(\\s*display-p3\\s+(none|${en}%?)\\s+(none|${en}%?)\\s+(none|${en}%?)\\s*(?:\\/\\s*(none|${en}%?)\\s*)?\\)$`), an = { deg: 1, grad: 0.9, rad: 180 / Math.PI, turn: 360 };
  function on(e5, t5) {
    if (e5 === `none`) return 0;
    let [, n5, r5] = e5.match(/^(.+?)(%|[a-z]+)?$/);
    return r5 === `%` ? n5 / 100 * t5 : r5 ? +n5 % (360 / an[r5]) * an[r5] : +n5;
  }
  function sn(e5) {
    return parseInt(e5.padEnd(2, e5), 16) / 255;
  }
  function cn(e5, t5) {
    return ln(t5 ? e5 / 100 : e5, 0, 1);
  }
  function ln(e5, t5, n5) {
    return Math.min(Math.max(t5, e5), n5);
  }
  function un(e5) {
    return !e5.some(Number.isNaN);
  }
  const dn = { aliceblue: [240, 248, 255], antiquewhite: [250, 235, 215], aqua: [0, 255, 255], aquamarine: [127, 255, 212], azure: [240, 255, 255], beige: [245, 245, 220], bisque: [255, 228, 196], black: [0, 0, 0], blanchedalmond: [255, 235, 205], blue: [0, 0, 255], blueviolet: [138, 43, 226], brown: [165, 42, 42], burlywood: [222, 184, 135], cadetblue: [95, 158, 160], chartreuse: [127, 255, 0], chocolate: [210, 105, 30], coral: [255, 127, 80], cornflowerblue: [100, 149, 237], cornsilk: [255, 248, 220], crimson: [220, 20, 60], cyan: [0, 255, 255], darkblue: [0, 0, 139], darkcyan: [0, 139, 139], darkgoldenrod: [184, 134, 11], darkgray: [169, 169, 169], darkgreen: [0, 100, 0], darkgrey: [169, 169, 169], darkkhaki: [189, 183, 107], darkmagenta: [139, 0, 139], darkolivegreen: [85, 107, 47], darkorange: [255, 140, 0], darkorchid: [153, 50, 204], darkred: [139, 0, 0], darksalmon: [233, 150, 122], darkseagreen: [143, 188, 143], darkslateblue: [72, 61, 139], darkslategray: [47, 79, 79], darkslategrey: [47, 79, 79], darkturquoise: [0, 206, 209], darkviolet: [148, 0, 211], deeppink: [255, 20, 147], deepskyblue: [0, 191, 255], dimgray: [105, 105, 105], dimgrey: [105, 105, 105], dodgerblue: [30, 144, 255], firebrick: [178, 34, 34], floralwhite: [255, 250, 240], forestgreen: [34, 139, 34], fuchsia: [255, 0, 255], gainsboro: [220, 220, 220], ghostwhite: [248, 248, 255], gold: [255, 215, 0], goldenrod: [218, 165, 32], gray: [128, 128, 128], green: [0, 128, 0], greenyellow: [173, 255, 47], grey: [128, 128, 128], honeydew: [240, 255, 240], hotpink: [255, 105, 180], indianred: [205, 92, 92], indigo: [75, 0, 130], ivory: [255, 255, 240], khaki: [240, 230, 140], lavender: [230, 230, 250], lavenderblush: [255, 240, 245], lawngreen: [124, 252, 0], lemonchiffon: [255, 250, 205], lightblue: [173, 216, 230], lightcoral: [240, 128, 128], lightcyan: [224, 255, 255], lightgoldenrodyellow: [250, 250, 210], lightgray: [211, 211, 211], lightgreen: [144, 238, 144], lightgrey: [211, 211, 211], lightpink: [255, 182, 193], lightsalmon: [255, 160, 122], lightseagreen: [32, 178, 170], lightskyblue: [135, 206, 250], lightslategray: [119, 136, 153], lightslategrey: [119, 136, 153], lightsteelblue: [176, 196, 222], lightyellow: [255, 255, 224], lime: [0, 255, 0], limegreen: [50, 205, 50], linen: [250, 240, 230], magenta: [255, 0, 255], maroon: [128, 0, 0], mediumaquamarine: [102, 205, 170], mediumblue: [0, 0, 205], mediumorchid: [186, 85, 211], mediumpurple: [147, 112, 219], mediumseagreen: [60, 179, 113], mediumslateblue: [123, 104, 238], mediumspringgreen: [0, 250, 154], mediumturquoise: [72, 209, 204], mediumvioletred: [199, 21, 133], midnightblue: [25, 25, 112], mintcream: [245, 255, 250], mistyrose: [255, 228, 225], moccasin: [255, 228, 181], navajowhite: [255, 222, 173], navy: [0, 0, 128], oldlace: [253, 245, 230], olive: [128, 128, 0], olivedrab: [107, 142, 35], orange: [255, 165, 0], orangered: [255, 69, 0], orchid: [218, 112, 214], palegoldenrod: [238, 232, 170], palegreen: [152, 251, 152], paleturquoise: [175, 238, 238], palevioletred: [219, 112, 147], papayawhip: [255, 239, 213], peachpuff: [255, 218, 185], peru: [205, 133, 63], pink: [255, 192, 203], plum: [221, 160, 221], powderblue: [176, 224, 230], purple: [128, 0, 128], rebeccapurple: [102, 51, 153], red: [255, 0, 0], rosybrown: [188, 143, 143], royalblue: [65, 105, 225], saddlebrown: [139, 69, 19], salmon: [250, 128, 114], sandybrown: [244, 164, 96], seagreen: [46, 139, 87], seashell: [255, 245, 238], sienna: [160, 82, 45], silver: [192, 192, 192], skyblue: [135, 206, 235], slateblue: [106, 90, 205], slategray: [112, 128, 144], slategrey: [112, 128, 144], snow: [255, 250, 250], springgreen: [0, 255, 127], steelblue: [70, 130, 180], tan: [210, 180, 140], teal: [0, 128, 128], thistle: [216, 191, 216], tomato: [255, 99, 71], turquoise: [64, 224, 208], violet: [238, 130, 238], wheat: [245, 222, 179], white: [255, 255, 255], whitesmoke: [245, 245, 245], yellow: [255, 255, 0], yellowgreen: [154, 205, 50] };
  function fn(e5, t5, n5) {
    return e5 + n5 * (t5 - e5);
  }
  function pn(e5, t5, n5) {
    return e5.map((e6, r5) => fn(e6, t5[r5], n5));
  }
  function mn(e5) {
    return e5 === `rgb` || e5 === `hcl` || e5 === `lab` || e5 === `oklch` || e5 === `oklab`;
  }
  var hn = class e5 {
    constructor(e6, t5, n5, r5 = 1, i5 = true) {
      !i5 && (Math.min(e6, t5, n5) < 0 || Math.max(e6, t5, n5) > 1) && (this.overwriteGetter(`unclippedRgb`, [e6, t5, n5, r5]), e6 = Math.min(Math.max(e6, 0), 1), t5 = Math.min(Math.max(t5, 0), 1), n5 = Math.min(Math.max(n5, 0), 1)), this.r = e6, this.g = t5, this.b = n5, this.a = r5, i5 || (this.r *= r5, this.g *= r5, this.b *= r5, r5 || this.overwriteGetter(`rgb`, [e6, t5, n5, r5]));
    }
    static {
      this.black = new e5(0, 0, 0, 1);
    }
    static {
      this.white = new e5(1, 1, 1, 1);
    }
    static {
      this.transparent = new e5(0, 0, 0, 0);
    }
    static {
      this.red = new e5(1, 0, 0, 1);
    }
    static parse(t5) {
      if (t5 instanceof e5) return t5;
      if (typeof t5 != `string`) return;
      let n5 = $t(t5);
      if (n5) return new e5(...n5, false);
    }
    get rgb() {
      let { r: e6, g: t5, b: n5, a: r5 } = this, i5 = r5 || 1 / 0;
      return this.overwriteGetter(`rgb`, [e6 / i5, t5 / i5, n5 / i5, r5]);
    }
    get hcl() {
      return this.overwriteGetter(`hcl`, At(this.unclippedRgb));
    }
    get lab() {
      return this.overwriteGetter(`lab`, wt(this.unclippedRgb));
    }
    get oklch() {
      return this.overwriteGetter(`oklch`, Wt(this.unclippedRgb));
    }
    get oklab() {
      return this.overwriteGetter(`oklab`, Ut(this.unclippedRgb));
    }
    get displayP3() {
      return this.overwriteGetter(`displayP3`, Xt(this.unclippedRgb));
    }
    get unclippedRgb() {
      return this.rgb;
    }
    overwriteGetter(e6, t5) {
      return Object.defineProperty(this, e6, { value: t5 }), t5;
    }
    toString() {
      let [e6, t5, n5, r5] = this.rgb;
      return `rgba(${[e6, t5, n5].map((e7) => Math.round(e7 * 255)).join(`,`)},${r5})`;
    }
    static interpolate(t5, n5, r5, i5 = `rgb`) {
      switch (i5) {
        case `rgb`: {
          let [i6, a5, o5, s5] = pn(t5.unclippedRgb, n5.unclippedRgb, r5);
          return new e5(i6, a5, o5, s5, false);
        }
        case `hcl`: {
          let [i6, a5, o5, s5] = t5.hcl, [c5, l5, u, d5] = n5.hcl, f5, p3;
          if (!isNaN(i6) && !isNaN(c5)) {
            let e6 = c5 - i6;
            c5 > i6 && e6 > 180 ? e6 -= 360 : c5 < i6 && i6 - c5 > 180 && (e6 += 360), f5 = i6 + r5 * e6;
          } else isNaN(i6) ? isNaN(c5) ? f5 = NaN : (f5 = c5, (o5 === 1 || o5 === 0) && (p3 = l5)) : (f5 = i6, (u === 1 || u === 0) && (p3 = a5));
          let [m3, h3, g3, _3] = jt([f5, p3 ?? fn(a5, l5, r5), fn(o5, u, r5), fn(s5, d5, r5)]);
          return new e5(m3, h3, g3, _3, false);
        }
        case `lab`: {
          let [i6, a5, o5, s5] = Dt(pn(t5.lab, n5.lab, r5));
          return new e5(i6, a5, o5, s5, false);
        }
        case `oklch`: {
          let [i6, a5, o5, s5] = t5.oklch, [c5, l5, u, d5] = n5.oklch, f5 = isNaN(o5) ? u : o5, p3 = isNaN(u) ? o5 : u;
          p3 - f5 > 180 ? f5 += 360 : p3 - f5 < -180 && (p3 += 360);
          let m3 = fn(s5, d5, r5), h3 = m3 === 0 ? 1 : m3, [g3, _3, v3] = Gt([fn(i6 * s5, c5 * d5, r5) / h3, fn(a5 * s5, l5 * d5, r5) / h3, fn(f5, p3, r5), m3]);
          return new e5(g3, _3, v3, m3, false);
        }
        case `oklab`: {
          let [i6, a5, o5, s5] = t5.oklab, [c5, l5, u, d5] = n5.oklab, f5 = fn(s5, d5, r5), p3 = f5 === 0 ? 1 : f5, [m3, h3, g3] = Kt([fn(i6 * s5, c5 * d5, r5) / p3, fn(a5 * s5, l5 * d5, r5) / p3, fn(o5 * s5, u * d5, r5) / p3, f5]);
          return new e5(m3, h3, g3, f5, false);
        }
      }
    }
  }, gn = class {
    constructor(e5, t5, n5) {
      this.sensitivity = e5 ? t5 ? `variant` : `case` : t5 ? `accent` : `base`, this.locale = n5, this.collator = new Intl.Collator(this.locale ? this.locale : [], { sensitivity: this.sensitivity, usage: `search` });
    }
    compare(e5, t5) {
      return this.collator.compare(e5, t5);
    }
    resolvedLocale() {
      return new Intl.Collator(this.locale ? this.locale : []).resolvedOptions().locale;
    }
  };
  const _n = [`bottom`, `center`, `top`];
  var vn = class {
    constructor(e5, t5, n5, r5, i5, a5) {
      this.text = e5, this.image = t5, this.scale = n5, this.fontStack = r5, this.textColor = i5, this.verticalAlign = a5;
    }
  }, yn = class e5 {
    constructor(e6) {
      this.sections = e6;
    }
    static fromString(t5) {
      return new e5([new vn(t5, null, null, null, null, null)]);
    }
    isEmpty() {
      return this.sections.length === 0 || !this.sections.some((e6) => e6.text.length !== 0 || e6.image && e6.image.name.length !== 0);
    }
    static factory(t5) {
      return t5 instanceof e5 ? t5 : e5.fromString(t5);
    }
    toString() {
      return this.sections.length === 0 ? `` : this.sections.map((e6) => e6.text).join(``);
    }
  }, bn = class e5 {
    constructor(e6) {
      this.values = e6.slice();
    }
    static parse(t5) {
      if (t5 instanceof e5) return t5;
      if (typeof t5 == `number`) return new e5([t5, t5, t5, t5]);
      if (Array.isArray(t5) && !(t5.length < 1 || t5.length > 4)) {
        for (let e6 of t5) if (typeof e6 != `number`) return;
        switch (t5.length) {
          case 1:
            t5 = [t5[0], t5[0], t5[0], t5[0]];
            break;
          case 2:
            t5 = [t5[0], t5[1], t5[0], t5[1]];
            break;
          case 3:
            t5 = [t5[0], t5[1], t5[2], t5[1]];
        }
        return new e5(t5);
      }
    }
    toString() {
      return JSON.stringify(this.values);
    }
    static interpolate(t5, n5, r5) {
      return new e5(pn(t5.values, n5.values, r5));
    }
  }, xn = class e5 {
    constructor(e6) {
      this.values = e6.slice();
    }
    static parse(t5) {
      if (t5 instanceof e5) return t5;
      if (typeof t5 == `number`) return new e5([t5]);
      if (Array.isArray(t5)) {
        for (let e6 of t5) if (typeof e6 != `number`) return;
        return new e5(t5);
      }
    }
    toString() {
      return JSON.stringify(this.values);
    }
    static interpolate(t5, n5, r5) {
      return new e5(pn(t5.values, n5.values, r5));
    }
  }, Sn = class e5 {
    constructor(e6) {
      this.values = e6.slice();
    }
    static parse(t5) {
      if (t5 instanceof e5) return t5;
      if (typeof t5 == `string`) {
        let n6 = hn.parse(t5);
        return n6 ? new e5([n6]) : void 0;
      }
      if (!Array.isArray(t5)) return;
      let n5 = [];
      for (let e6 of t5) {
        if (typeof e6 != `string`) return;
        let t6 = hn.parse(e6);
        if (!t6) return;
        n5.push(t6);
      }
      return new e5(n5);
    }
    toString() {
      return JSON.stringify(this.values);
    }
    static interpolate(t5, n5, r5, i5 = `rgb`) {
      let a5 = [];
      if (t5.values.length != n5.values.length) throw Error(`colorArray: Arrays have mismatched length (${t5.values.length} vs. ${n5.values.length}), cannot interpolate.`);
      for (let e6 = 0; e6 < t5.values.length; e6++) a5.push(hn.interpolate(t5.values[e6], n5.values[e6], r5, i5));
      return new e5(a5);
    }
  }, V = class extends Error {
    constructor(e5, t5) {
      super(e5), this.name = `RuntimeError`, this.path = t5;
    }
    toJSON() {
      return this.message;
    }
  };
  const Cn = /* @__PURE__ */ new Set([`center`, `left`, `right`, `top`, `bottom`, `top-left`, `top-right`, `bottom-left`, `bottom-right`]);
  var wn = class e5 {
    constructor(e6) {
      this.values = e6.slice();
    }
    static parse(t5) {
      if (t5 instanceof e5) return t5;
      if (!(!Array.isArray(t5) || t5.length < 1 || t5.length % 2 != 0)) {
        for (let e6 = 0; e6 < t5.length; e6 += 2) {
          let n5 = t5[e6], r5 = t5[e6 + 1];
          if (typeof n5 != `string` || !Cn.has(n5) || !Array.isArray(r5) || r5.length !== 2 || typeof r5[0] != `number` || typeof r5[1] != `number`) return;
        }
        return new e5(t5);
      }
    }
    toString() {
      return JSON.stringify(this.values);
    }
    static interpolate(t5, n5, r5, i5) {
      let a5 = t5.values, o5 = n5.values;
      if (a5.length !== o5.length) throw new V(`Cannot interpolate values of different length. from: ${t5.toString()}, to: ${n5.toString()}`, i5);
      let s5 = [];
      for (let e6 = 0; e6 < a5.length; e6 += 2) {
        if (a5[e6] !== o5[e6]) throw new V(`Cannot interpolate values containing mismatched anchors. from[${e6}]: ${a5[e6]}, to[${e6}]: ${o5[e6]}`, i5);
        s5.push(a5[e6]);
        let [t6, n6] = a5[e6 + 1], [c5, l5] = o5[e6 + 1];
        s5.push([fn(t6, c5, r5), fn(n6, l5, r5)]);
      }
      return new e5(s5);
    }
  }, Tn = class e5 {
    constructor(e6) {
      this.name = e6.name, this.available = e6.available;
    }
    toString() {
      return this.name;
    }
    static fromString(t5) {
      return t5 ? new e5({ name: t5, available: false }) : null;
    }
  }, En = class e5 {
    constructor(e6, t5, n5) {
      this.from = e6, this.to = t5, this.transition = n5;
    }
    toString() {
      return this.from === this.to && this.transition === 1 ? this.from : JSON.stringify([this.from, this.to, this.transition]);
    }
    static interpolate(t5, n5, r5) {
      return new e5(t5, n5, r5);
    }
    static parse(t5) {
      if (t5 instanceof e5) return t5;
      if (Array.isArray(t5) && t5.length === 3 && typeof t5[0] == `string` && typeof t5[1] == `string` && typeof t5[2] == `number`) return new e5(t5[0], t5[1], t5[2]);
      if (typeof t5 == `object` && typeof t5.from == `string` && typeof t5.to == `string` && typeof t5.transition == `number`) return new e5(t5.from, t5.to, t5.transition);
      if (typeof t5 == `string`) return new e5(t5, t5, 1);
    }
  };
  function Dn(e5, t5, n5, r5) {
    return typeof e5 == `number` && e5 >= 0 && e5 <= 255 && typeof t5 == `number` && t5 >= 0 && t5 <= 255 && typeof n5 == `number` && n5 >= 0 && n5 <= 255 ? r5 === void 0 || typeof r5 == `number` && r5 >= 0 && r5 <= 1 ? null : `Invalid rgba value [${[e5, t5, n5, r5].join(`, `)}]: 'a' must be between 0 and 1.` : `Invalid rgba value [${(typeof r5 == `number` ? [e5, t5, n5, r5] : [e5, t5, n5]).join(`, `)}]: 'r', 'g', and 'b' must be between 0 and 255.`;
  }
  function On(e5) {
    if (e5 === null || typeof e5 == `string` || typeof e5 == `boolean` || typeof e5 == `number` || e5 instanceof En || e5 instanceof hn || e5 instanceof gn || e5 instanceof yn || e5 instanceof bn || e5 instanceof xn || e5 instanceof Sn || e5 instanceof wn || e5 instanceof Tn) return true;
    if (Array.isArray(e5)) {
      for (let t5 of e5) if (!On(t5)) return false;
      return true;
    }
    if (typeof e5 == `object`) {
      for (let t5 in e5) if (!On(e5[t5])) return false;
      return true;
    }
    return false;
  }
  function kn(e5) {
    if (e5 === null) return $e;
    if (typeof e5 == `string`) return I;
    if (typeof e5 == `boolean`) return L;
    if (typeof e5 == `number`) return F;
    if (e5 instanceof hn) return et;
    if (e5 instanceof En) return tt;
    if (e5 instanceof gn) return it;
    if (e5 instanceof yn) return at;
    if (e5 instanceof bn) return ot;
    if (e5 instanceof xn) return ct;
    if (e5 instanceof Sn) return st;
    if (e5 instanceof wn) return ut;
    if (e5 instanceof Tn) return lt;
    if (Array.isArray(e5)) {
      let t5 = e5.length, n5;
      for (let t6 of e5) {
        let e6 = kn(t6);
        if (!n5) n5 = e6;
        else if (n5 === e6) continue;
        else {
          n5 = R;
          break;
        }
      }
      return z(n5 || R, t5);
    }
    return nt;
  }
  function An(e5) {
    let t5 = typeof e5;
    return e5 === null ? `` : t5 === `string` || t5 === `number` || t5 === `boolean` ? String(e5) : e5 instanceof hn || e5 instanceof En || e5 instanceof yn || e5 instanceof bn || e5 instanceof xn || e5 instanceof Sn || e5 instanceof wn || e5 instanceof Tn ? e5.toString() : JSON.stringify(e5);
  }
  var jn = class e5 {
    constructor(e6, t5) {
      this.type = e6, this.value = t5;
    }
    static parse(t5, n5) {
      if (t5.length !== 2) return n5.error(`'literal' expression requires exactly one argument, but found ${t5.length - 1} instead.`);
      if (!On(t5[1])) return n5.error(`invalid value of type "${typeof t5[1]}"`);
      let r5 = t5[1], i5 = kn(r5), a5 = n5.expectedType;
      return i5.kind === `array` && i5.N === 0 && a5 && a5.kind === `array` && (typeof a5.N != `number` || a5.N === 0) && (i5 = a5), new e5(i5, r5);
    }
    evaluate() {
      return this.value;
    }
    eachChild() {
    }
    outputDefined() {
      return true;
    }
  };
  const Mn = { string: I, number: F, boolean: L, object: nt };
  var Nn = class e5 {
    constructor(e6, t5, n5) {
      this.type = e6, this.args = t5, this.key = n5;
    }
    static parse(t5, n5) {
      if (t5.length < 2) return n5.error(`Expected at least one argument.`);
      let r5 = 1, i5, a5 = t5[0];
      if (a5 === `array`) {
        let e6;
        if (t5.length > 2) {
          let i6 = t5[1];
          if (typeof i6 != `string` || !(i6 in Mn) || i6 === `object`) return n5.error(`The item type argument of "array" must be one of string, number, boolean`, 1);
          e6 = Mn[i6], r5++;
        } else e6 = R;
        let a6;
        if (t5.length > 3) {
          if (t5[2] !== null && (typeof t5[2] != `number` || t5[2] < 0 || t5[2] !== Math.floor(t5[2]))) return n5.error(`The length argument to "array" must be a positive integer literal`, 2);
          a6 = t5[2], r5++;
        }
        i5 = z(e6, a6);
      } else {
        if (!Mn[a5]) throw Error(`Types doesn't contain name = ${a5}`);
        i5 = Mn[a5];
      }
      let o5 = [];
      for (; r5 < t5.length; r5++) {
        let e6 = n5.parse(t5[r5], r5, R);
        if (!e6) return null;
        o5.push(e6);
      }
      return new e5(i5, o5, n5.key);
    }
    evaluate(e6) {
      for (let t5 = 0; t5 < this.args.length; t5++) {
        let n5 = this.args[t5].evaluate(e6);
        if (!ft(this.type, kn(n5))) return n5;
        if (t5 === this.args.length - 1) throw new V(`Expected value to be of type ${B(this.type)}, but found ${B(kn(n5))} instead.`, this.key);
      }
      throw Error();
    }
    eachChild(e6) {
      this.args.forEach(e6);
    }
    outputDefined() {
      return this.args.every((e6) => e6.outputDefined());
    }
  };
  const Pn = { "to-boolean": L, "to-color": et, "to-number": F, "to-string": I };
  var Fn = class e5 {
    constructor(e6, t5, n5) {
      this.type = e6, this.args = t5, this.key = n5;
    }
    static parse(t5, n5) {
      if (t5.length < 2) return n5.error(`Expected at least one argument.`);
      let r5 = t5[0];
      if (!Pn[r5]) throw Error(`Can't parse ${r5} as it is not part of the known types`);
      if ((r5 === `to-boolean` || r5 === `to-string`) && t5.length !== 2) return n5.error(`Expected one argument.`);
      let i5 = Pn[r5], a5 = [];
      for (let e6 = 1; e6 < t5.length; e6++) {
        let r6 = n5.parse(t5[e6], e6, R);
        if (!r6) return null;
        a5.push(r6);
      }
      return new e5(i5, a5, n5.key);
    }
    evaluate(e6) {
      switch (this.type.kind) {
        case `boolean`:
          return !!this.args[0].evaluate(e6);
        case `color`: {
          let t5, n5;
          for (let r5 of this.args) {
            if (t5 = r5.evaluate(e6), n5 = null, t5 instanceof hn) return t5;
            if (typeof t5 == `string`) {
              let n6 = e6.parseColor(t5);
              if (n6) return n6;
            } else if (Array.isArray(t5) && (n5 = t5.length < 3 || t5.length > 4 ? `Invalid rgba value ${JSON.stringify(t5)}: expected an array containing either three or four numeric values.` : Dn(t5[0], t5[1], t5[2], t5[3]), !n5)) return new hn(t5[0] / 255, t5[1] / 255, t5[2] / 255, t5[3]);
          }
          throw new V(n5 || `Could not parse color from value '${typeof t5 == `string` ? t5 : JSON.stringify(t5)}'`, this.key);
        }
        case `padding`: {
          let t5;
          for (let n5 of this.args) {
            t5 = n5.evaluate(e6);
            let r5 = bn.parse(t5);
            if (r5) return r5;
          }
          throw new V(`Could not parse padding from value '${typeof t5 == `string` ? t5 : JSON.stringify(t5)}'`, this.key);
        }
        case `numberArray`: {
          let t5;
          for (let n5 of this.args) {
            t5 = n5.evaluate(e6);
            let r5 = xn.parse(t5);
            if (r5) return r5;
          }
          throw new V(`Could not parse numberArray from value '${typeof t5 == `string` ? t5 : JSON.stringify(t5)}'`, this.key);
        }
        case `colorArray`: {
          let t5;
          for (let n5 of this.args) {
            t5 = n5.evaluate(e6);
            let r5 = Sn.parse(t5);
            if (r5) return r5;
          }
          throw new V(`Could not parse colorArray from value '${typeof t5 == `string` ? t5 : JSON.stringify(t5)}'`, this.key);
        }
        case `variableAnchorOffsetCollection`: {
          let t5;
          for (let n5 of this.args) {
            t5 = n5.evaluate(e6);
            let r5 = wn.parse(t5);
            if (r5) return r5;
          }
          throw new V(`Could not parse variableAnchorOffsetCollection from value '${typeof t5 == `string` ? t5 : JSON.stringify(t5)}'`, this.key);
        }
        case `number`: {
          let t5 = null;
          for (let n5 of this.args) {
            if (t5 = n5.evaluate(e6), t5 === null) return 0;
            let r5 = Number(t5);
            if (!isNaN(r5)) return r5;
          }
          throw new V(`Could not convert ${JSON.stringify(t5)} to number.`, this.key);
        }
        case `formatted`:
          return yn.fromString(An(this.args[0].evaluate(e6)));
        case `resolvedImage`:
          return Tn.fromString(An(this.args[0].evaluate(e6)));
        case `projectionDefinition`: {
          let t5 = this.args[0].evaluate(e6);
          if (En.parse(t5)) return t5;
          throw new V(`Could not parse projectionDefinition from value '${typeof t5 == `string` ? t5 : JSON.stringify(t5)}'`, this.key);
        }
        default:
          return An(this.args[0].evaluate(e6));
      }
    }
    eachChild(e6) {
      this.args.forEach(e6);
    }
    outputDefined() {
      return this.args.every((e6) => e6.outputDefined());
    }
  };
  const In = [`Unknown`, `Point`, `LineString`, `Polygon`];
  var Ln = class {
    constructor() {
      this.globals = null, this.feature = null, this.featureState = null, this.formattedSection = null, this._parseColorCache = /* @__PURE__ */ new Map(), this.availableImages = null, this.canonical = null;
    }
    id() {
      return this.feature && `id` in this.feature ? this.feature.id : null;
    }
    geometryType() {
      return this.feature ? typeof this.feature.type == `number` ? In[this.feature.type] : this.feature.type : null;
    }
    geometry() {
      return this.feature && `geometry` in this.feature ? this.feature.geometry : null;
    }
    canonicalID() {
      return this.canonical;
    }
    properties() {
      return this.feature && this.feature.properties || {};
    }
    parseColor(e5) {
      let t5 = this._parseColorCache.get(e5);
      return t5 || (t5 = hn.parse(e5), this._parseColorCache.set(e5, t5)), t5;
    }
  }, Rn = class e5 {
    constructor(e6, t5, n5 = [], r5, i5 = new Qe(), a5 = []) {
      this.registry = e6, this.path = n5, this.key = n5.map((e7) => `[${e7}]`).join(``), this.scope = i5, this.errors = a5, this.expectedType = r5, this._isConstant = t5;
    }
    parse(e6, t5, n5, r5, i5 = {}) {
      return t5 == null ? this._parse(e6, i5) : this.concat(t5, n5, r5)._parse(e6, i5);
    }
    _parse(e6, t5) {
      (e6 === null || typeof e6 == `string` || typeof e6 == `boolean` || typeof e6 == `number`) && (e6 = [`literal`, e6]);
      let n5 = this.key;
      function r5(e7, t6, r6) {
        return r6 === `assert` ? new Nn(t6, [e7], n5) : r6 === `coerce` ? new Fn(t6, [e7], n5) : e7;
      }
      if (Array.isArray(e6)) {
        if (e6.length === 0) return this.error(`Expected an array with at least one element. If you wanted a literal array, use ["literal", []].`);
        let n6 = e6[0];
        if (typeof n6 != `string`) return this.error(`Expression name must be a string, but found ${typeof n6} instead. If you wanted a literal array, use ["literal", [...]].`, 0), null;
        let i5 = Qt(this.registry, n6);
        if (i5) {
          let n7 = i5.parse(e6, this);
          if (!n7) return null;
          if (this.expectedType) {
            let e7 = this.expectedType, i6 = n7.type;
            if ((e7.kind === `string` || e7.kind === `number` || e7.kind === `boolean` || e7.kind === `object` || e7.kind === `array`) && i6.kind === `value`) n7 = r5(n7, e7, t5.typeAnnotation || `assert`);
            else if (e7.kind === `projectionDefinition` && [`string`, `array`, `value`].includes(i6.kind) || [`color`, `formatted`, `resolvedImage`].includes(e7.kind) && [`value`, `string`].includes(i6.kind) || [`padding`, `numberArray`].includes(e7.kind) && [`value`, `number`, `array`].includes(i6.kind) || e7.kind === `colorArray` && [`value`, `string`, `array`].includes(i6.kind) || e7.kind === `variableAnchorOffsetCollection` && [`value`, `array`].includes(i6.kind)) n7 = r5(n7, e7, t5.typeAnnotation || `coerce`);
            else if (this.checkSubtype(e7, i6)) return null;
          }
          if (!(n7 instanceof jn) && n7.type.kind !== `resolvedImage` && this._isConstant(n7)) {
            let e7 = new Ln();
            try {
              n7 = new jn(n7.type, n7.evaluate(e7));
            } catch (e8) {
              return this.error(e8.message), null;
            }
          }
          return n7;
        }
        return this.error(`Unknown expression "${n6}". If you wanted a literal array, use ["literal", [...]].`, 0);
      }
      return e6 === void 0 ? this.error(`'undefined' value invalid. Use null instead.`) : typeof e6 == `object` ? this.error(`Bare objects invalid. Use ["literal", {...}] instead.`) : this.error(`Expected an array, but found ${typeof e6} instead.`);
    }
    concat(t5, n5, r5) {
      let i5 = typeof t5 == `number` ? this.path.concat(t5) : this.path, a5 = r5 ? this.scope.concat(r5) : this.scope;
      return new e5(this.registry, this._isConstant, i5, n5 || null, a5, this.errors);
    }
    error(e6, ...t5) {
      let n5 = `${this.key}${t5.map((e7) => `[${e7}]`).join(``)}`;
      this.errors.push(new Ze(n5, e6));
    }
    checkSubtype(e6, t5) {
      let n5 = ft(e6, t5);
      return n5 && this.error(n5), n5;
    }
  }, zn = class e5 {
    constructor(e6, t5) {
      this.type = t5.type, this.bindings = [].concat(e6), this.result = t5;
    }
    evaluate(e6) {
      return this.result.evaluate(e6);
    }
    eachChild(e6) {
      for (let t5 of this.bindings) e6(t5[1]);
      e6(this.result);
    }
    static parse(t5, n5) {
      if (t5.length < 4) return n5.error(`Expected at least 3 arguments, but found ${t5.length - 1} instead.`);
      let r5 = [];
      for (let e6 = 1; e6 < t5.length - 1; e6 += 2) {
        let i6 = t5[e6];
        if (typeof i6 != `string`) return n5.error(`Expected string, but found ${typeof i6} instead.`, e6);
        if (/[^a-zA-Z0-9_]/.test(i6)) return n5.error(`Variable names must contain only alphanumeric characters or '_'.`, e6);
        let a5 = n5.parse(t5[e6 + 1], e6 + 1);
        if (!a5) return null;
        r5.push([i6, a5]);
      }
      let i5 = n5.parse(t5[t5.length - 1], t5.length - 1, n5.expectedType, r5);
      return i5 ? new e5(r5, i5) : null;
    }
    outputDefined() {
      return this.result.outputDefined();
    }
  }, Bn = class e5 {
    constructor(e6, t5) {
      this.type = t5.type, this.name = e6, this.boundExpression = t5;
    }
    static parse(t5, n5) {
      if (t5.length !== 2 || typeof t5[1] != `string`) return n5.error(`'var' expression requires exactly one string literal argument.`);
      let r5 = t5[1];
      return n5.scope.has(r5) ? new e5(r5, n5.scope.get(r5)) : n5.error(`Unknown variable "${r5}". Make sure "${r5}" has been bound in an enclosing "let" expression before using it.`, 1);
    }
    evaluate(e6) {
      return this.boundExpression.evaluate(e6);
    }
    eachChild() {
    }
    outputDefined() {
      return false;
    }
  }, Vn = class e5 {
    constructor(e6, t5, n5, r5) {
      this.type = e6, this.index = t5, this.input = n5, this.key = r5;
    }
    static parse(t5, n5) {
      if (t5.length !== 3) return n5.error(`Expected 2 arguments, but found ${t5.length - 1} instead.`);
      let r5 = n5.parse(t5[1], 1, F), i5 = n5.parse(t5[2], 2, z(n5.expectedType || R));
      if (!r5 || !i5) return null;
      let a5 = i5.type;
      return new e5(a5.itemType, r5, i5, n5.key);
    }
    evaluate(e6) {
      let t5 = this.index.evaluate(e6), n5 = this.input.evaluate(e6);
      if (t5 < 0) throw new V(`Array index out of bounds: ${t5} < 0.`, this.key);
      if (t5 >= n5.length) throw new V(`Array index out of bounds: ${t5} > ${n5.length - 1}.`, this.key);
      if (t5 !== Math.floor(t5)) throw new V(`Array index must be an integer, but found ${t5} instead.`, this.key);
      return n5[t5];
    }
    eachChild(e6) {
      e6(this.index), e6(this.input);
    }
    outputDefined() {
      return false;
    }
  }, Hn = class e5 {
    constructor(e6, t5, n5) {
      this.needle = e6, this.haystack = t5, this.key = n5, this.type = L;
    }
    static parse(t5, n5) {
      if (t5.length !== 3) return n5.error(`Expected 2 arguments, but found ${t5.length - 1} instead.`);
      let r5 = n5.parse(t5[1], 1, R), i5 = n5.parse(t5[2], 2, R);
      return !r5 || !i5 ? null : pt(r5.type, [L, I, F, $e, R]) ? new e5(r5, i5, n5.key) : n5.error(`Expected first argument to be of type boolean, string, number or null, but found ${B(r5.type)} instead`);
    }
    evaluate(e6) {
      let t5 = this.needle.evaluate(e6), n5 = this.haystack.evaluate(e6);
      if (!n5) return false;
      if (!mt(t5, [`boolean`, `string`, `number`, `null`])) throw new V(`Expected first argument to be of type boolean, string, number or null, but found ${B(kn(t5))} instead.`, this.key);
      if (!mt(n5, [`string`, `array`])) throw new V(`Expected second argument to be of type array or string, but found ${B(kn(n5))} instead.`, this.key);
      return n5.indexOf(t5) >= 0;
    }
    eachChild(e6) {
      e6(this.needle), e6(this.haystack);
    }
    outputDefined() {
      return true;
    }
  }, Un = class e5 {
    constructor(e6, t5, n5, r5) {
      this.needle = e6, this.haystack = t5, this.key = n5, this.fromIndex = r5, this.type = F;
    }
    static parse(t5, n5) {
      if (t5.length <= 2 || t5.length >= 5) return n5.error(`Expected 2 or 3 arguments, but found ${t5.length - 1} instead.`);
      let r5 = n5.parse(t5[1], 1, R), i5 = n5.parse(t5[2], 2, R);
      if (!r5 || !i5) return null;
      if (!pt(r5.type, [L, I, F, $e, R])) return n5.error(`Expected first argument to be of type boolean, string, number or null, but found ${B(r5.type)} instead`);
      if (t5.length === 4) {
        let a5 = n5.parse(t5[3], 3, F);
        return a5 ? new e5(r5, i5, n5.key, a5) : null;
      }
      return new e5(r5, i5, n5.key);
    }
    evaluate(e6) {
      let t5 = this.needle.evaluate(e6), n5 = this.haystack.evaluate(e6);
      if (!mt(t5, [`boolean`, `string`, `number`, `null`])) throw new V(`Expected first argument to be of type boolean, string, number or null, but found ${B(kn(t5))} instead.`, this.key);
      let r5;
      if (this.fromIndex && (r5 = this.fromIndex.evaluate(e6)), mt(n5, [`string`])) {
        let e7 = n5.indexOf(t5, r5);
        return e7 === -1 ? -1 : [...n5.slice(0, e7)].length;
      }
      if (mt(n5, [`array`])) return n5.indexOf(t5, r5);
      throw new V(`Expected second argument to be of type array or string, but found ${B(kn(n5))} instead.`, this.key);
    }
    eachChild(e6) {
      e6(this.needle), e6(this.haystack), this.fromIndex && e6(this.fromIndex);
    }
    outputDefined() {
      return false;
    }
  }, Wn = class e5 {
    constructor(e6, t5, n5, r5, i5, a5) {
      this.inputType = e6, this.type = t5, this.input = n5, this.cases = r5, this.outputs = i5, this.otherwise = a5;
    }
    static parse(t5, n5) {
      if (t5.length < 5) return n5.error(`Expected at least 4 arguments, but found only ${t5.length - 1}.`);
      if (t5.length % 2 != 1) return n5.error(`Expected an even number of arguments.`);
      let r5, i5;
      n5.expectedType && n5.expectedType.kind !== `value` && (i5 = n5.expectedType);
      let a5 = {}, o5 = [];
      for (let e6 = 2; e6 < t5.length - 1; e6 += 2) {
        let s6 = t5[e6], c6 = t5[e6 + 1];
        Array.isArray(s6) || (s6 = [s6]);
        let l5 = n5.concat(e6);
        if (s6.length === 0) return l5.error(`Expected at least one branch label.`);
        for (let e7 of s6) {
          if (typeof e7 != `number` && typeof e7 != `string`) return l5.error(`Branch labels must be numbers or strings.`);
          if (typeof e7 == `number` && Math.abs(e7) > 2 ** 53 - 1) return l5.error(`Branch labels must be integers no larger than ${2 ** 53 - 1}.`);
          if (typeof e7 == `number` && Math.floor(e7) !== e7) return l5.error(`Numeric branch labels must be integer values.`);
          if (!r5) r5 = kn(e7);
          else if (l5.checkSubtype(r5, kn(e7))) return null;
          if (a5[String(e7)] !== void 0) return l5.error(`Branch labels must be unique.`);
          a5[String(e7)] = o5.length;
        }
        let u = n5.parse(c6, e6, i5);
        if (!u) return null;
        i5 ||= u.type, o5.push(u);
      }
      let s5 = n5.parse(t5[1], 1, R);
      if (!s5) return null;
      let c5 = n5.parse(t5[t5.length - 1], t5.length - 1, i5);
      return !c5 || s5.type.kind !== `value` && n5.concat(1).checkSubtype(r5, s5.type) ? null : new e5(r5, i5, s5, a5, o5, c5);
    }
    evaluate(e6) {
      let t5 = this.input.evaluate(e6);
      return (kn(t5) === this.inputType && this.outputs[this.cases[t5]] || this.otherwise).evaluate(e6);
    }
    eachChild(e6) {
      e6(this.input), this.outputs.forEach(e6), e6(this.otherwise);
    }
    outputDefined() {
      return this.outputs.every((e6) => e6.outputDefined()) && this.otherwise.outputDefined();
    }
  }, Gn = class e5 {
    constructor(e6, t5, n5) {
      this.type = e6, this.branches = t5, this.otherwise = n5;
    }
    static parse(t5, n5) {
      if (t5.length < 4) return n5.error(`Expected at least 3 arguments, but found only ${t5.length - 1}.`);
      if (t5.length % 2 != 0) return n5.error(`Expected an odd number of arguments.`);
      let r5;
      n5.expectedType && n5.expectedType.kind !== `value` && (r5 = n5.expectedType);
      let i5 = [];
      for (let e6 = 1; e6 < t5.length - 1; e6 += 2) {
        let a6 = n5.parse(t5[e6], e6, L);
        if (!a6) return null;
        let o5 = n5.parse(t5[e6 + 1], e6 + 1, r5);
        if (!o5) return null;
        i5.push([a6, o5]), r5 ||= o5.type;
      }
      let a5 = n5.parse(t5[t5.length - 1], t5.length - 1, r5);
      if (!a5) return null;
      if (!r5) throw Error(`Can't infer output type`);
      return new e5(r5, i5, a5);
    }
    evaluate(e6) {
      for (let [t5, n5] of this.branches) if (t5.evaluate(e6)) return n5.evaluate(e6);
      return this.otherwise.evaluate(e6);
    }
    eachChild(e6) {
      for (let [t5, n5] of this.branches) e6(t5), e6(n5);
      e6(this.otherwise);
    }
    outputDefined() {
      return this.branches.every(([e6, t5]) => t5.outputDefined()) && this.otherwise.outputDefined();
    }
  }, Kn = class e5 {
    constructor(e6, t5, n5, r5, i5) {
      this.type = e6, this.input = t5, this.beginIndex = n5, this.key = r5, this.endIndex = i5;
    }
    static parse(t5, n5) {
      if (t5.length <= 2 || t5.length >= 5) return n5.error(`Expected 2 or 3 arguments, but found ${t5.length - 1} instead.`);
      let r5 = n5.parse(t5[1], 1, R), i5 = n5.parse(t5[2], 2, F);
      if (!r5 || !i5) return null;
      if (!pt(r5.type, [z(R), I, R])) return n5.error(`Expected first argument to be of type array or string, but found ${B(r5.type)} instead`);
      if (t5.length === 4) {
        let a5 = n5.parse(t5[3], 3, F);
        return a5 ? new e5(r5.type, r5, i5, n5.key, a5) : null;
      }
      return new e5(r5.type, r5, i5, n5.key);
    }
    evaluate(e6) {
      let t5 = this.input.evaluate(e6), n5 = this.beginIndex.evaluate(e6), r5;
      if (this.endIndex && (r5 = this.endIndex.evaluate(e6)), mt(t5, [`string`])) return [...t5].slice(n5, r5).join(``);
      if (mt(t5, [`array`])) return t5.slice(n5, r5);
      throw new V(`Expected first argument to be of type array or string, but found ${B(kn(t5))} instead.`, this.key);
    }
    eachChild(e6) {
      e6(this.input), e6(this.beginIndex), this.endIndex && e6(this.endIndex);
    }
    outputDefined() {
      return false;
    }
  };
  function qn(e5, t5, n5) {
    let r5 = e5.length - 1, i5 = 0, a5 = r5, o5 = 0, s5, c5;
    for (; i5 <= a5; ) if (o5 = Math.floor((i5 + a5) / 2), s5 = e5[o5], c5 = e5[o5 + 1], s5 <= t5) {
      if (o5 === r5 || t5 < c5) return o5;
      i5 = o5 + 1;
    } else if (s5 > t5) a5 = o5 - 1;
    else throw new V(`Input is not a number.`, n5);
    return 0;
  }
  var Jn = class e5 {
    constructor(e6, t5, n5, r5) {
      this.type = e6, this.input = t5, this.key = r5, this.labels = [], this.outputs = [];
      for (let [e7, t6] of n5) this.labels.push(e7), this.outputs.push(t6);
    }
    static parse(t5, n5) {
      if (t5.length - 1 < 4) return n5.error(`Expected at least 4 arguments, but found only ${t5.length - 1}.`);
      if ((t5.length - 1) % 2 != 0) return n5.error(`Expected an even number of arguments.`);
      let r5 = n5.parse(t5[1], 1, F);
      if (!r5) return null;
      let i5 = [], a5 = null;
      n5.expectedType && n5.expectedType.kind !== `value` && (a5 = n5.expectedType);
      for (let e6 = 1; e6 < t5.length; e6 += 2) {
        let r6 = e6 === 1 ? -1 / 0 : t5[e6], o5 = t5[e6 + 1], s5 = e6, c5 = e6 + 1;
        if (typeof r6 != `number`) return n5.error(`Input/output pairs for "step" expressions must be defined using literal numeric values (not computed expressions) for the input values.`, s5);
        if (i5.length && i5[i5.length - 1][0] >= r6) return n5.error(`Input/output pairs for "step" expressions must be arranged with input values in strictly ascending order.`, s5);
        let l5 = n5.parse(o5, c5, a5);
        if (!l5) return null;
        a5 ||= l5.type, i5.push([r6, l5]);
      }
      return new e5(a5, r5, i5, n5.key);
    }
    evaluate(e6) {
      let t5 = this.labels, n5 = this.outputs;
      if (t5.length === 1) return n5[0].evaluate(e6);
      let r5 = this.input.evaluate(e6);
      if (r5 <= t5[0]) return n5[0].evaluate(e6);
      let i5 = t5.length;
      return r5 >= t5[i5 - 1] ? n5[i5 - 1].evaluate(e6) : n5[qn(t5, r5, this.key)].evaluate(e6);
    }
    eachChild(e6) {
      e6(this.input);
      for (let t5 of this.outputs) e6(t5);
    }
    outputDefined() {
      return this.outputs.every((e6) => e6.outputDefined());
    }
  };
  function Yn(e5, t5, n5, r5) {
    let i5 = 3 * e5, a5 = 3 * (n5 - e5) - i5, o5 = 1 - i5 - a5, s5 = 3 * t5, c5 = 3 * (r5 - t5) - s5, l5 = 1 - s5 - c5;
    return function(e6, t6 = 1e-6) {
      if (e6 <= 0) return 0;
      if (e6 >= 1) return 1;
      let n6 = e6;
      for (let r7 = 0; r7 < 8; r7++) {
        let r8 = ((o5 * n6 + a5) * n6 + i5) * n6 - e6;
        if (Math.abs(r8) < t6) return ((l5 * n6 + c5) * n6 + s5) * n6;
        let u5 = (3 * o5 * n6 + 2 * a5) * n6 + i5;
        if (Math.abs(u5) < 1e-6) break;
        n6 -= r8 / u5;
      }
      let r6 = 0, u = 1;
      n6 = e6;
      for (let s6 = 0; s6 < 20; s6++) {
        let s7 = ((o5 * n6 + a5) * n6 + i5) * n6;
        if (Math.abs(s7 - e6) < t6) break;
        e6 > s7 ? r6 = n6 : u = n6, n6 = (r6 + u) * 0.5;
      }
      return ((l5 * n6 + c5) * n6 + s5) * n6;
    };
  }
  function Xn(e5, t5) {
    if (!(e5 instanceof t5)) return false;
    try {
      return t5.prototype.valueOf.call(e5), true;
    } catch {
      return false;
    }
  }
  function Zn(e5) {
    return Xn(e5, Number) || Xn(e5, String) || Xn(e5, Boolean) ? e5.valueOf() : e5;
  }
  function Qn(e5) {
    let t5 = Zn(e5);
    return typeof t5 == `object` && t5 ? JSON.stringify(t5) : String(t5);
  }
  var $n = class e5 {
    constructor(e6, t5, n5, r5, i5, a5) {
      this.type = e6, this.operator = t5, this.interpolation = n5, this.input = r5, this.key = a5, this.labels = [], this.outputs = [];
      for (let [e7, t6] of i5) this.labels.push(e7), this.outputs.push(t6);
    }
    static interpolationFactor(e6, t5, n5, r5) {
      let i5 = 0;
      if (e6.name === `exponential`) i5 = er(t5, e6.base, n5, r5);
      else if (e6.name === `linear`) i5 = er(t5, 1, n5, r5);
      else if (e6.name === `cubic-bezier`) {
        let a5 = e6.controlPoints;
        i5 = Yn(a5[0], a5[1], a5[2], a5[3])(er(t5, 1, n5, r5));
      }
      return i5;
    }
    static parse(t5, n5) {
      let [r5, i5, a5, ...o5] = t5;
      if (!Array.isArray(i5) || i5.length === 0) return n5.error(`Expected an interpolation type expression.`, 1);
      if (i5[0] === `linear`) i5 = { name: `linear` };
      else if (i5[0] === `exponential`) {
        let e6 = i5[1];
        if (typeof e6 != `number`) return n5.error(`Exponential interpolation requires a numeric base.`, 1, 1);
        i5 = { name: `exponential`, base: e6 };
      } else if (i5[0] === `cubic-bezier`) {
        let e6 = i5.slice(1);
        if (e6.length !== 4 || e6.some((e7) => typeof e7 != `number` || e7 < 0 || e7 > 1)) return n5.error(`Cubic bezier interpolation requires four numeric arguments with values between 0 and 1.`, 1);
        i5 = { name: `cubic-bezier`, controlPoints: e6 };
      } else return n5.error(`Unknown interpolation type ${Qn(i5[0])}`, 1, 0);
      if (t5.length - 1 < 4) return n5.error(`Expected at least 4 arguments, but found only ${t5.length - 1}.`);
      if ((t5.length - 1) % 2 != 0) return n5.error(`Expected an even number of arguments.`);
      if (a5 = n5.parse(a5, 2, F), !a5) return null;
      let s5 = [], c5 = null;
      (r5 === `interpolate-hcl` || r5 === `interpolate-lab` || r5 === `interpolate-oklch` || r5 === `interpolate-oklab`) && n5.expectedType != st ? c5 = et : n5.expectedType && n5.expectedType.kind !== `value` && (c5 = n5.expectedType);
      for (let e6 = 0; e6 < o5.length; e6 += 2) {
        let t6 = o5[e6], r6 = o5[e6 + 1], i6 = e6 + 3, a6 = e6 + 4;
        if (typeof t6 != `number`) return n5.error(`Input/output pairs for "interpolate" expressions must be defined using literal numeric values (not computed expressions) for the input values.`, i6);
        if (s5.length && s5[s5.length - 1][0] >= t6) return n5.error(`Input/output pairs for "interpolate" expressions must be arranged with input values in strictly ascending order.`, i6);
        let l5 = n5.parse(r6, a6, c5);
        if (!l5) return null;
        c5 ||= l5.type, s5.push([t6, l5]);
      }
      return !ht(c5, F) && !ht(c5, tt) && !ht(c5, et) && !ht(c5, ot) && !ht(c5, ct) && !ht(c5, st) && !ht(c5, ut) && !ht(c5, z(F)) ? n5.error(`Type ${B(c5)} is not interpolatable.`) : new e5(c5, r5, i5, a5, s5, n5.key);
    }
    evaluate(t5) {
      let n5 = this.labels, r5 = this.outputs;
      if (n5.length === 1) return r5[0].evaluate(t5);
      let i5 = this.input.evaluate(t5);
      if (i5 <= n5[0]) return r5[0].evaluate(t5);
      let a5 = n5.length;
      if (i5 >= n5[a5 - 1]) return r5[a5 - 1].evaluate(t5);
      let o5 = qn(n5, i5, this.key), s5 = n5[o5], c5 = n5[o5 + 1], l5 = e5.interpolationFactor(this.interpolation, i5, s5, c5), u = r5[o5].evaluate(t5), d5 = r5[o5 + 1].evaluate(t5);
      switch (this.operator) {
        case `interpolate`:
          switch (this.type.kind) {
            case `number`:
              return fn(u, d5, l5);
            case `color`:
              return hn.interpolate(u, d5, l5);
            case `padding`:
              return bn.interpolate(u, d5, l5);
            case `colorArray`:
              return Sn.interpolate(u, d5, l5);
            case `numberArray`:
              return xn.interpolate(u, d5, l5);
            case `variableAnchorOffsetCollection`:
              return wn.interpolate(u, d5, l5, this.key);
            case `array`:
              return pn(u, d5, l5);
            case `projectionDefinition`:
              return En.interpolate(u, d5, l5);
          }
        case `interpolate-hcl`:
          switch (this.type.kind) {
            case `color`:
              return hn.interpolate(u, d5, l5, `hcl`);
            case `colorArray`:
              return Sn.interpolate(u, d5, l5, `hcl`);
          }
        case `interpolate-lab`:
          switch (this.type.kind) {
            case `color`:
              return hn.interpolate(u, d5, l5, `lab`);
            case `colorArray`:
              return Sn.interpolate(u, d5, l5, `lab`);
          }
        case `interpolate-oklch`:
          switch (this.type.kind) {
            case `color`:
              return hn.interpolate(u, d5, l5, `oklch`);
            case `colorArray`:
              return Sn.interpolate(u, d5, l5, `oklch`);
          }
        case `interpolate-oklab`:
          switch (this.type.kind) {
            case `color`:
              return hn.interpolate(u, d5, l5, `oklab`);
            case `colorArray`:
              return Sn.interpolate(u, d5, l5, `oklab`);
          }
      }
    }
    eachChild(e6) {
      e6(this.input);
      for (let t5 of this.outputs) e6(t5);
    }
    outputDefined() {
      return this.outputs.every((e6) => e6.outputDefined());
    }
  };
  function er(e5, t5, n5, r5) {
    let i5 = r5 - n5, a5 = e5 - n5;
    return i5 === 0 ? 0 : t5 === 1 ? a5 / i5 : (t5 ** +a5 - 1) / (t5 ** +i5 - 1);
  }
  const tr = { color: hn.interpolate, number: fn, padding: bn.interpolate, numberArray: xn.interpolate, colorArray: Sn.interpolate, variableAnchorOffsetCollection: wn.interpolate, array: pn };
  var nr = class e5 {
    constructor(e6, t5) {
      this.type = e6, this.args = t5;
    }
    static parse(t5, n5) {
      if (t5.length < 2) return n5.error(`Expected at least one argument.`);
      let r5 = null, i5 = n5.expectedType;
      i5 && i5.kind !== `value` && (r5 = i5);
      let a5 = [];
      for (let e6 of t5.slice(1)) {
        let t6 = n5.parse(e6, 1 + a5.length, r5, void 0, { typeAnnotation: `omit` });
        if (!t6) return null;
        r5 ||= t6.type, a5.push(t6);
      }
      if (!r5) throw Error(`No output type`);
      return i5 && a5.some((e6) => ft(i5, e6.type)) ? new e5(R, a5) : new e5(r5, a5);
    }
    evaluate(e6) {
      let t5 = null, n5 = 0, r5;
      for (let i5 of this.args) if (n5++, t5 = i5.evaluate(e6), t5 && t5 instanceof Tn && !t5.available && (r5 ||= t5.name, t5 = null, n5 === this.args.length && (t5 = r5)), t5 !== null) break;
      return t5;
    }
    eachChild(e6) {
      this.args.forEach(e6);
    }
    outputDefined() {
      return this.args.every((e6) => e6.outputDefined());
    }
  };
  function rr(e5, t5) {
    return e5 === `==` || e5 === `!=` ? t5.kind === `boolean` || t5.kind === `string` || t5.kind === `number` || t5.kind === `null` || t5.kind === `value` : t5.kind === `string` || t5.kind === `number` || t5.kind === `value`;
  }
  function ir(e5, t5, n5) {
    return t5 === n5;
  }
  function ar(e5, t5, n5) {
    return t5 !== n5;
  }
  function or(e5, t5, n5) {
    return t5 < n5;
  }
  function sr(e5, t5, n5) {
    return t5 > n5;
  }
  function cr(e5, t5, n5) {
    return t5 <= n5;
  }
  function lr(e5, t5, n5) {
    return t5 >= n5;
  }
  function ur(e5, t5, n5, r5) {
    return r5.compare(t5, n5) === 0;
  }
  function dr(e5, t5, n5, r5) {
    return !ur(e5, t5, n5, r5);
  }
  function fr(e5, t5, n5, r5) {
    return r5.compare(t5, n5) < 0;
  }
  function pr(e5, t5, n5, r5) {
    return r5.compare(t5, n5) > 0;
  }
  function mr(e5, t5, n5, r5) {
    return r5.compare(t5, n5) <= 0;
  }
  function hr(e5, t5, n5, r5) {
    return r5.compare(t5, n5) >= 0;
  }
  function gr(e5, t5, n5) {
    let r5 = e5 !== `==` && e5 !== `!=`;
    return class i5 {
      constructor(e6, t6, n6, r6) {
        this.lhs = e6, this.rhs = t6, this.key = n6, this.collator = r6, this.type = L, this.hasUntypedArgument = e6.type.kind === `value` || t6.type.kind === `value`;
      }
      static parse(e6, t6) {
        if (e6.length !== 3 && e6.length !== 4) return t6.error(`Expected two or three arguments.`);
        let n6 = e6[0], a5 = t6.parse(e6[1], 1, R);
        if (!a5) return null;
        if (!rr(n6, a5.type)) return t6.concat(1).error(`"${n6}" comparisons are not supported for type '${B(a5.type)}'.`);
        let o5 = t6.parse(e6[2], 2, R);
        if (!o5) return null;
        if (!rr(n6, o5.type)) return t6.concat(2).error(`"${n6}" comparisons are not supported for type '${B(o5.type)}'.`);
        if (a5.type.kind !== o5.type.kind && a5.type.kind !== `value` && o5.type.kind !== `value`) return t6.error(`Cannot compare types '${B(a5.type)}' and '${B(o5.type)}'.`);
        r5 && (a5.type.kind === `value` && o5.type.kind !== `value` ? a5 = new Nn(o5.type, [a5], t6.key) : a5.type.kind !== `value` && o5.type.kind === `value` && (o5 = new Nn(a5.type, [o5], t6.key)));
        let s5 = null;
        if (e6.length === 4) {
          if (a5.type.kind !== `string` && o5.type.kind !== `string` && a5.type.kind !== `value` && o5.type.kind !== `value`) return t6.error(`Cannot use collator to compare non-string types.`);
          if (s5 = t6.parse(e6[3], 3, it), !s5) return null;
        }
        return new i5(a5, o5, t6.key, s5);
      }
      evaluate(i6) {
        let a5 = this.lhs.evaluate(i6), o5 = this.rhs.evaluate(i6);
        if (r5 && this.hasUntypedArgument) {
          let t6 = kn(a5), n6 = kn(o5);
          if (t6.kind !== n6.kind || t6.kind !== `string` && t6.kind !== `number`) throw new V(`Expected arguments for "${e5}" to be (string, string) or (number, number), but found (${t6.kind}, ${n6.kind}) instead.`, this.key);
        }
        if (this.collator && !r5 && this.hasUntypedArgument) {
          let e6 = kn(a5), n6 = kn(o5);
          if (e6.kind !== `string` || n6.kind !== `string`) return t5(i6, a5, o5);
        }
        return this.collator ? n5(i6, a5, o5, this.collator.evaluate(i6)) : t5(i6, a5, o5);
      }
      eachChild(e6) {
        e6(this.lhs), e6(this.rhs), this.collator && e6(this.collator);
      }
      outputDefined() {
        return true;
      }
    };
  }
  const _r = gr(`==`, ir, ur), vr = gr(`!=`, ar, dr), yr = gr(`<`, or, fr), br = gr(`>`, sr, pr), xr = gr(`<=`, cr, mr), Sr = gr(`>=`, lr, hr);
  var Cr = class e5 {
    constructor(e6, t5, n5) {
      this.type = it, this.locale = n5, this.caseSensitive = e6, this.diacriticSensitive = t5;
    }
    static parse(t5, n5) {
      if (t5.length !== 2) return n5.error(`Expected one argument.`);
      let r5 = t5[1];
      if (typeof r5 != `object` || !r5 || Array.isArray(r5)) return n5.error(`Collator options argument must be an object.`);
      let i5 = n5.parse(r5[`case-sensitive`] !== void 0 && r5[`case-sensitive`], 1, L);
      if (!i5) return null;
      let a5 = n5.parse(r5[`diacritic-sensitive`] !== void 0 && r5[`diacritic-sensitive`], 1, L);
      if (!a5) return null;
      let o5 = null;
      return r5.locale && (o5 = n5.parse(r5.locale, 1, I), !o5) ? null : new e5(i5, a5, o5);
    }
    evaluate(e6) {
      return new gn(this.caseSensitive.evaluate(e6), this.diacriticSensitive.evaluate(e6), this.locale ? this.locale.evaluate(e6) : null);
    }
    eachChild(e6) {
      e6(this.caseSensitive), e6(this.diacriticSensitive), this.locale && e6(this.locale);
    }
    outputDefined() {
      return false;
    }
  }, wr = class e5 {
    constructor(e6, t5, n5, r5, i5, a5) {
      this.type = I, this.number = e6, this.locale = t5, this.currency = n5, this.unit = r5, this.minFractionDigits = i5, this.maxFractionDigits = a5;
    }
    static parse(t5, n5) {
      if (t5.length !== 3) return n5.error(`Expected two arguments.`);
      let r5 = n5.parse(t5[1], 1, F);
      if (!r5) return null;
      let i5 = t5[2];
      if (typeof i5 != `object` || !i5 || Array.isArray(i5)) return n5.error(`NumberFormat options argument must be an object.`);
      let a5 = null;
      if (i5.locale && (a5 = n5.parse(i5.locale, 1, I), !a5)) return null;
      let o5 = null;
      if (i5.currency && (o5 = n5.parse(i5.currency, 1, I), !o5)) return null;
      let s5 = null;
      if (i5.unit && (s5 = n5.parse(i5.unit, 1, I), !s5)) return null;
      if (o5 && s5) return n5.error("NumberFormat options `currency` and `unit` are mutually exclusive");
      let c5 = null;
      if (i5[`min-fraction-digits`] && (c5 = n5.parse(i5[`min-fraction-digits`], 1, F), !c5)) return null;
      let l5 = null;
      return i5[`max-fraction-digits`] && (l5 = n5.parse(i5[`max-fraction-digits`], 1, F), !l5) ? null : new e5(r5, a5, o5, s5, c5, l5);
    }
    evaluate(e6) {
      return new Intl.NumberFormat(this.locale ? this.locale.evaluate(e6) : [], { style: this.currency ? `currency` : this.unit ? `unit` : `decimal`, currency: this.currency ? this.currency.evaluate(e6) : void 0, unit: this.unit ? this.unit.evaluate(e6) : void 0, minimumFractionDigits: this.minFractionDigits ? this.minFractionDigits.evaluate(e6) : void 0, maximumFractionDigits: this.maxFractionDigits ? this.maxFractionDigits.evaluate(e6) : void 0 }).format(this.number.evaluate(e6));
    }
    eachChild(e6) {
      e6(this.number), this.locale && e6(this.locale), this.currency && e6(this.currency), this.unit && e6(this.unit), this.minFractionDigits && e6(this.minFractionDigits), this.maxFractionDigits && e6(this.maxFractionDigits);
    }
    outputDefined() {
      return false;
    }
  }, Tr = class e5 {
    constructor(e6) {
      this.type = at, this.sections = e6;
    }
    static parse(t5, n5) {
      if (t5.length < 2) return n5.error(`Expected at least one argument.`);
      let r5 = t5[1];
      if (!Array.isArray(r5) && typeof r5 == `object`) return n5.error(`First argument must be an image or text section.`);
      let i5 = [], a5 = false;
      for (let e6 = 1; e6 <= t5.length - 1; ++e6) {
        let r6 = t5[e6];
        if (a5 && typeof r6 == `object` && r6 && !Array.isArray(r6)) {
          a5 = false;
          let e7 = null;
          if (r6[`font-scale`] && (e7 = n5.parse(r6[`font-scale`], 1, F), !e7)) return null;
          let t6 = null;
          if (r6[`text-font`] && (t6 = n5.parse(r6[`text-font`], 1, z(I)), !t6)) return null;
          let o5 = null;
          if (r6[`text-color`] && (o5 = n5.parse(r6[`text-color`], 1, et), !o5)) return null;
          let s5 = null;
          if (r6[`vertical-align`]) {
            if (typeof r6[`vertical-align`] == `string` && !_n.includes(r6[`vertical-align`])) return n5.error(`'vertical-align' must be one of: 'bottom', 'center', 'top' but found '${r6[`vertical-align`]}' instead.`);
            if (s5 = n5.parse(r6[`vertical-align`], 1, I), !s5) return null;
          }
          let c5 = i5[i5.length - 1];
          c5.scale = e7, c5.font = t6, c5.textColor = o5, c5.verticalAlign = s5;
        } else {
          let r7 = n5.parse(t5[e6], 1, R);
          if (!r7) return null;
          let o5 = r7.type.kind;
          if (o5 !== `string` && o5 !== `value` && o5 !== `null` && o5 !== `resolvedImage`) return n5.error(`Formatted text type must be 'string', 'value', 'image' or 'null'.`);
          a5 = true, i5.push({ content: r7, scale: null, font: null, textColor: null, verticalAlign: null });
        }
      }
      return new e5(i5);
    }
    evaluate(e6) {
      return new yn(this.sections.map((t5) => {
        let n5 = t5.content.evaluate(e6);
        return kn(n5) === lt ? new vn(``, n5, null, null, null, t5.verticalAlign ? t5.verticalAlign.evaluate(e6) : null) : new vn(An(n5), null, t5.scale ? t5.scale.evaluate(e6) : null, t5.font ? t5.font.evaluate(e6).join(`,`) : null, t5.textColor ? t5.textColor.evaluate(e6) : null, t5.verticalAlign ? t5.verticalAlign.evaluate(e6) : null);
      }));
    }
    eachChild(e6) {
      for (let t5 of this.sections) e6(t5.content), t5.scale && e6(t5.scale), t5.font && e6(t5.font), t5.textColor && e6(t5.textColor), t5.verticalAlign && e6(t5.verticalAlign);
    }
    outputDefined() {
      return false;
    }
  }, Er = class e5 {
    constructor(e6) {
      this.type = lt, this.input = e6;
    }
    static parse(t5, n5) {
      if (t5.length !== 2) return n5.error(`Expected two arguments.`);
      let r5 = n5.parse(t5[1], 1, I);
      return r5 ? new e5(r5) : n5.error(`No image name provided.`);
    }
    evaluate(e6) {
      let t5 = this.input.evaluate(e6), n5 = Tn.fromString(t5);
      return n5 && e6.availableImages && (n5.available = e6.availableImages.indexOf(t5) > -1), n5;
    }
    eachChild(e6) {
      e6(this.input);
    }
    outputDefined() {
      return false;
    }
  }, Dr = class e5 {
    constructor(e6, t5) {
      this.input = e6, this.key = t5, this.type = F;
    }
    static parse(t5, n5) {
      if (t5.length !== 2) return n5.error(`Expected 1 argument, but found ${t5.length - 1} instead.`);
      let r5 = n5.parse(t5[1], 1);
      return r5 ? r5.type.kind !== `array` && r5.type.kind !== `string` && r5.type.kind !== `value` ? n5.error(`Expected argument of type string or array, but found ${B(r5.type)} instead.`) : new e5(r5, n5.key) : null;
    }
    evaluate(e6) {
      let t5 = this.input.evaluate(e6);
      if (typeof t5 == `string`) return [...t5].length;
      if (Array.isArray(t5)) return t5.length;
      throw new V(`Expected value to be of type string or array, but found ${B(kn(t5))} instead.`, this.key);
    }
    eachChild(e6) {
      e6(this.input);
    }
    outputDefined() {
      return false;
    }
  };
  const Or = { Point: 0, MultiPoint: 1, LineString: 1, MultiLineString: 2, Polygon: 2, MultiPolygon: 3 };
  function kr(e5, t5) {
    return Array.isArray(e5) ? t5 === 0 ? e5.length >= 2 && e5.every((e6) => typeof e6 == `number`) : e5.every((e6) => kr(e6, t5 - 1)) : false;
  }
  function Ar(e5) {
    if (typeof e5 != `object` || !e5) return false;
    let { type: t5, coordinates: n5 } = e5;
    return typeof t5 == `string` && Object.keys(Or).includes(t5) && kr(n5, Or[t5]);
  }
  function jr(e5) {
    if (typeof e5 != `object` || !e5) return null;
    let { type: t5, geometry: n5, features: r5 } = e5, i5;
    if (t5 === `FeatureCollection`) {
      if (!Array.isArray(r5)) return null;
      i5 = [];
      for (let e6 of r5) {
        if (typeof e6 != `object` || !e6) return null;
        e6.geometry !== null && i5.push(e6.geometry);
      }
    } else if (t5 === `Feature`) i5 = [n5];
    else return Ar(e5) ? [e5] : null;
    let a5 = [];
    for (let e6 of i5) if (Ar(e6)) a5.push(e6);
    else if (e6?.type !== `GeometryCollection`) return null;
    return a5;
  }
  const Mr = 8192;
  function Nr(e5, t5) {
    let n5 = Fr(e5[0]), r5 = Lr(e5[1]), i5 = 2 ** t5.z;
    return [Math.round(n5 * i5 * Mr), Math.round(r5 * i5 * Mr)];
  }
  function Pr(e5, t5) {
    let n5 = 2 ** t5.z, r5 = (e5[0] / Mr + t5.x) / n5, i5 = (e5[1] / Mr + t5.y) / n5;
    return [Ir(r5), Rr(i5)];
  }
  function Fr(e5) {
    return (180 + e5) / 360;
  }
  function Ir(e5) {
    return e5 * 360 - 180;
  }
  function Lr(e5) {
    return (180 - 180 / Math.PI * Math.log(Math.tan(Math.PI / 4 + e5 * Math.PI / 360))) / 360;
  }
  function Rr(e5) {
    return 360 / Math.PI * Math.atan(Math.exp((180 - e5 * 360) * Math.PI / 180)) - 90;
  }
  function zr(e5, t5) {
    e5[0] = Math.min(e5[0], t5[0]), e5[1] = Math.min(e5[1], t5[1]), e5[2] = Math.max(e5[2], t5[0]), e5[3] = Math.max(e5[3], t5[1]);
  }
  function Br(e5, t5) {
    return !(e5[0] <= t5[0] || e5[2] >= t5[2] || e5[1] <= t5[1] || e5[3] >= t5[3]);
  }
  function Vr(e5, t5, n5) {
    return t5[1] > e5[1] != n5[1] > e5[1] && e5[0] < (n5[0] - t5[0]) * (e5[1] - t5[1]) / (n5[1] - t5[1]) + t5[0];
  }
  function Hr(e5, t5, n5) {
    let r5 = e5[0] - t5[0], i5 = e5[1] - t5[1], a5 = e5[0] - n5[0], o5 = e5[1] - n5[1];
    return r5 * o5 - a5 * i5 === 0 && r5 * a5 <= 0 && i5 * o5 <= 0;
  }
  function Ur(e5, t5, n5, r5) {
    let i5 = [t5[0] - e5[0], t5[1] - e5[1]];
    return Yr([r5[0] - n5[0], r5[1] - n5[1]], i5) !== 0 && !!(Xr(e5, t5, n5, r5) && Xr(n5, r5, e5, t5));
  }
  function Wr(e5, t5, n5) {
    for (let r5 of n5) for (let n6 = 0; n6 < r5.length - 1; ++n6) if (Ur(e5, t5, r5[n6], r5[n6 + 1])) return true;
    return false;
  }
  function Gr(e5, t5, n5 = false) {
    let r5 = false;
    for (let i5 of t5) for (let t6 = 0; t6 < i5.length - 1; t6++) {
      if (Hr(e5, i5[t6], i5[t6 + 1])) return n5;
      Vr(e5, i5[t6], i5[t6 + 1]) && (r5 = !r5);
    }
    return r5;
  }
  function Kr(e5, t5) {
    for (let n5 of t5) if (Gr(e5, n5)) return true;
    return false;
  }
  function qr(e5, t5) {
    for (let n5 of e5) if (!Gr(n5, t5)) return false;
    for (let n5 = 0; n5 < e5.length - 1; ++n5) if (Wr(e5[n5], e5[n5 + 1], t5)) return false;
    return true;
  }
  function Jr(e5, t5) {
    for (let n5 of t5) if (qr(e5, n5)) return true;
    return false;
  }
  function Yr(e5, t5) {
    return e5[0] * t5[1] - e5[1] * t5[0];
  }
  function Xr(e5, t5, n5, r5) {
    let i5 = e5[0] - n5[0], a5 = e5[1] - n5[1], o5 = t5[0] - n5[0], s5 = t5[1] - n5[1], c5 = r5[0] - n5[0], l5 = r5[1] - n5[1], u = i5 * l5 - c5 * a5, d5 = o5 * l5 - c5 * s5;
    return u > 0 && d5 < 0 || u < 0 && d5 > 0;
  }
  function Zr(e5, t5, n5) {
    let r5 = [];
    for (let i5 = 0; i5 < e5.length; i5++) {
      let a5 = [];
      for (let r6 = 0; r6 < e5[i5].length; r6++) {
        let o5 = Nr(e5[i5][r6], n5);
        zr(t5, o5), a5.push(o5);
      }
      r5.push(a5);
    }
    return r5;
  }
  function Qr(e5, t5, n5) {
    let r5 = [];
    for (let i5 = 0; i5 < e5.length; i5++) {
      let a5 = Zr(e5[i5], t5, n5);
      r5.push(a5);
    }
    return r5;
  }
  function $r(e5, t5, n5, r5) {
    if (e5[0] < n5[0] || e5[0] > n5[2]) {
      let t6 = r5 * 0.5, i5 = e5[0] - n5[0] > t6 ? -r5 : n5[0] - e5[0] > t6 ? r5 : 0;
      i5 === 0 && (i5 = e5[0] - n5[2] > t6 ? -r5 : n5[2] - e5[0] > t6 ? r5 : 0), e5[0] += i5;
    }
    zr(t5, e5);
  }
  function ei(e5) {
    e5[0] = e5[1] = 1 / 0, e5[2] = e5[3] = -1 / 0;
  }
  function ti(e5, t5, n5, r5) {
    let i5 = 2 ** r5.z * Mr, a5 = [r5.x * Mr, r5.y * Mr], o5 = [];
    for (let r6 of e5) for (let e6 of r6) {
      let r7 = [e6.x + a5[0], e6.y + a5[1]];
      $r(r7, t5, n5, i5), o5.push(r7);
    }
    return o5;
  }
  function ni(e5, t5, n5, r5) {
    let i5 = 2 ** r5.z * Mr, a5 = [r5.x * Mr, r5.y * Mr], o5 = [];
    for (let n6 of e5) {
      let e6 = [];
      for (let r6 of n6) {
        let n7 = [r6.x + a5[0], r6.y + a5[1]];
        zr(t5, n7), e6.push(n7);
      }
      o5.push(e6);
    }
    if (t5[2] - t5[0] <= i5 / 2) {
      ei(t5);
      for (let e6 of o5) for (let r6 of e6) $r(r6, t5, n5, i5);
    }
    return o5;
  }
  function ri(e5, t5) {
    let n5 = [1 / 0, 1 / 0, -1 / 0, -1 / 0], r5 = [1 / 0, 1 / 0, -1 / 0, -1 / 0], i5 = e5.canonicalID();
    if (t5.type === `Polygon`) {
      let a5 = Zr(t5.coordinates, r5, i5), o5 = ti(e5.geometry(), n5, r5, i5);
      if (!Br(n5, r5)) return false;
      for (let e6 of o5) if (!Gr(e6, a5)) return false;
    }
    if (t5.type === `MultiPolygon`) {
      let a5 = Qr(t5.coordinates, r5, i5), o5 = ti(e5.geometry(), n5, r5, i5);
      if (!Br(n5, r5)) return false;
      for (let e6 of o5) if (!Kr(e6, a5)) return false;
    }
    return true;
  }
  function ii(e5, t5) {
    let n5 = [1 / 0, 1 / 0, -1 / 0, -1 / 0], r5 = [1 / 0, 1 / 0, -1 / 0, -1 / 0], i5 = e5.canonicalID();
    if (t5.type === `Polygon`) {
      let a5 = Zr(t5.coordinates, r5, i5), o5 = ni(e5.geometry(), n5, r5, i5);
      if (!Br(n5, r5)) return false;
      for (let e6 of o5) if (!qr(e6, a5)) return false;
    }
    if (t5.type === `MultiPolygon`) {
      let a5 = Qr(t5.coordinates, r5, i5), o5 = ni(e5.geometry(), n5, r5, i5);
      if (!Br(n5, r5)) return false;
      for (let e6 of o5) if (!Jr(e6, a5)) return false;
    }
    return true;
  }
  var ai = class e5 {
    constructor(e6, t5) {
      this.type = L, this.geojson = e6, this.geometries = t5;
    }
    static parse(t5, n5) {
      if (t5.length !== 2) return n5.error(`'within' expression requires exactly one argument, but found ${t5.length - 1} instead.`);
      let r5 = On(t5[1]) ? jr(t5[1]) : null;
      if (r5) {
        let n6 = t5[1];
        if (n6.type === `FeatureCollection`) {
          let t6 = [];
          for (let { type: e6, coordinates: n7 } of r5) e6 === `Polygon` && t6.push(n7), e6 === `MultiPolygon` && t6.push(...n7);
          if (t6.length) return new e5(n6, { type: `MultiPolygon`, coordinates: t6 });
        } else {
          let t6 = r5[0];
          if (t6?.type === `Polygon` || t6?.type === `MultiPolygon`) return new e5(n6, t6);
        }
      }
      return n5.error(`'within' expression requires valid geojson object that contains polygon geometry type.`);
    }
    evaluate(e6) {
      if (e6.geometry() != null && e6.canonicalID() != null) {
        if (e6.geometryType() === `Point`) return ri(e6, this.geometries);
        if (e6.geometryType() === `LineString`) return ii(e6, this.geometries);
      }
      return false;
    }
    eachChild() {
    }
    outputDefined() {
      return true;
    }
  }, oi = class {
    constructor(e5 = [], t5 = (e6, t6) => e6 < t6 ? -1 : +(e6 > t6)) {
      if (this.data = e5, this.length = this.data.length, this.compare = t5, this.length > 0) for (let e6 = (this.length >> 1) - 1; e6 >= 0; e6--) this._down(e6);
    }
    push(e5) {
      this.data.push(e5), this._up(this.length++);
    }
    pop() {
      if (this.length === 0) return;
      let e5 = this.data[0], t5 = this.data.pop();
      return --this.length > 0 && (this.data[0] = t5, this._down(0)), e5;
    }
    peek() {
      return this.data[0];
    }
    _up(e5) {
      let { data: t5, compare: n5 } = this, r5 = t5[e5];
      for (; e5 > 0; ) {
        let i5 = e5 - 1 >> 1, a5 = t5[i5];
        if (n5(r5, a5) >= 0) break;
        t5[e5] = a5, e5 = i5;
      }
      t5[e5] = r5;
    }
    _down(e5) {
      let { data: t5, compare: n5 } = this, r5 = this.length >> 1, i5 = t5[e5];
      for (; e5 < r5; ) {
        let r6 = (e5 << 1) + 1, a5 = r6 + 1;
        if (a5 < this.length && n5(t5[a5], t5[r6]) < 0 && (r6 = a5), n5(t5[r6], i5) >= 0) break;
        t5[e5] = t5[r6], e5 = r6;
      }
      t5[e5] = i5;
    }
  };
  function si(e5, t5, n5 = 0, r5 = e5.length - 1, i5 = li) {
    for (; r5 > n5; ) {
      if (r5 - n5 > 600) {
        let a6 = r5 - n5 + 1, o6 = t5 - n5 + 1, s6 = Math.log(a6), c5 = 0.5 * Math.exp(2 * s6 / 3), l5 = 0.5 * Math.sqrt(s6 * c5 * (a6 - c5) / a6) * (o6 - a6 / 2 < 0 ? -1 : 1);
        si(e5, t5, Math.max(n5, Math.floor(t5 - o6 * c5 / a6 + l5)), Math.min(r5, Math.floor(t5 + (a6 - o6) * c5 / a6 + l5)), i5);
      }
      let a5 = e5[t5], o5 = n5, s5 = r5;
      for (ci(e5, n5, t5), i5(e5[r5], a5) > 0 && ci(e5, n5, r5); o5 < s5; ) {
        for (ci(e5, o5, s5), o5++, s5--; i5(e5[o5], a5) < 0; ) o5++;
        for (; i5(e5[s5], a5) > 0; ) s5--;
      }
      i5(e5[n5], a5) === 0 ? ci(e5, n5, s5) : (s5++, ci(e5, s5, r5)), s5 <= t5 && (n5 = s5 + 1), t5 <= s5 && (r5 = s5 - 1);
    }
  }
  function ci(e5, t5, n5) {
    let r5 = e5[t5];
    e5[t5] = e5[n5], e5[n5] = r5;
  }
  function li(e5, t5) {
    return e5 < t5 ? -1 : +(e5 > t5);
  }
  function ui(e5, t5) {
    if (e5.length <= 1) return [e5];
    let n5 = [], r5, i5;
    for (let t6 of e5) {
      let e6 = fi(t6);
      e6 !== 0 && (t6.area = Math.abs(e6), i5 === void 0 && (i5 = e6 < 0), i5 === e6 < 0 ? (r5 && n5.push(r5), r5 = [t6]) : r5.push(t6));
    }
    if (r5 && n5.push(r5), t5 > 1) for (let e6 = 0; e6 < n5.length; e6++) n5[e6].length <= t5 || (si(n5[e6], t5, 1, n5[e6].length - 1, di), n5[e6] = n5[e6].slice(0, t5));
    return n5;
  }
  function di(e5, t5) {
    return t5.area - e5.area;
  }
  function fi(e5) {
    let t5 = 0;
    for (let n5 = 0, r5 = e5.length, i5 = r5 - 1, a5, o5; n5 < r5; i5 = n5++) a5 = e5[n5], o5 = e5[i5], t5 += (o5.x - a5.x) * (a5.y + o5.y);
    return t5;
  }
  const pi = Math.PI / 180;
  var mi = class {
    constructor(e5) {
      let t5 = pi * 6378.137 * 1e3, n5 = Math.cos(e5 * pi), r5 = 1 / (1 - 0.0066943799901413165 * (1 - n5 * n5)), i5 = Math.sqrt(r5);
      this.kx = t5 * i5 * n5, this.ky = t5 * i5 * r5 * 0.9933056200098587;
    }
    distance(e5, t5) {
      let n5 = this.wrap(e5[0] - t5[0]) * this.kx, r5 = (e5[1] - t5[1]) * this.ky;
      return Math.sqrt(n5 * n5 + r5 * r5);
    }
    pointOnLine(e5, t5) {
      let n5 = 1 / 0, r5, i5, a5, o5;
      for (let s5 = 0; s5 < e5.length - 1; s5++) {
        let c5 = e5[s5][0], l5 = e5[s5][1], u = this.wrap(e5[s5 + 1][0] - c5) * this.kx, d5 = (e5[s5 + 1][1] - l5) * this.ky, f5 = 0;
        (u !== 0 || d5 !== 0) && (f5 = (this.wrap(t5[0] - c5) * this.kx * u + (t5[1] - l5) * this.ky * d5) / (u * u + d5 * d5), f5 > 1 ? (c5 = e5[s5 + 1][0], l5 = e5[s5 + 1][1]) : f5 > 0 && (c5 += u / this.kx * f5, l5 += d5 / this.ky * f5)), u = this.wrap(t5[0] - c5) * this.kx, d5 = (t5[1] - l5) * this.ky;
        let p3 = u * u + d5 * d5;
        p3 < n5 && (n5 = p3, r5 = c5, i5 = l5, a5 = s5, o5 = f5);
      }
      return { point: [r5, i5], index: a5, t: Math.max(0, Math.min(1, o5)) };
    }
    wrap(e5) {
      for (; e5 < -180; ) e5 += 360;
      for (; e5 > 180; ) e5 -= 360;
      return e5;
    }
  };
  function hi(e5, t5) {
    return t5[0] - e5[0];
  }
  function gi(e5) {
    return e5[1] - e5[0] + 1;
  }
  function _i(e5, t5) {
    return e5[1] >= e5[0] && e5[1] < t5;
  }
  function vi(e5, t5) {
    if (e5[0] > e5[1]) return [null, null];
    let n5 = gi(e5);
    if (t5) {
      if (n5 === 2) return [e5, null];
      let t6 = Math.floor(n5 / 2);
      return [[e5[0], e5[0] + t6], [e5[0] + t6, e5[1]]];
    }
    if (n5 === 1) return [e5, null];
    let r5 = Math.floor(n5 / 2) - 1;
    return [[e5[0], e5[0] + r5], [e5[0] + r5 + 1, e5[1]]];
  }
  function yi(e5, t5) {
    if (!_i(t5, e5.length)) return [1 / 0, 1 / 0, -1 / 0, -1 / 0];
    let n5 = [1 / 0, 1 / 0, -1 / 0, -1 / 0];
    for (let r5 = t5[0]; r5 <= t5[1]; ++r5) zr(n5, e5[r5]);
    return n5;
  }
  function bi(e5) {
    let t5 = [1 / 0, 1 / 0, -1 / 0, -1 / 0];
    for (let n5 of e5) for (let e6 of n5) zr(t5, e6);
    return t5;
  }
  function xi(e5) {
    return e5[0] !== -1 / 0 && e5[1] !== -1 / 0 && e5[2] !== 1 / 0 && e5[3] !== 1 / 0;
  }
  function Si(e5, t5, n5) {
    if (!xi(e5) || !xi(t5)) return NaN;
    let r5 = 0, i5 = 0;
    return e5[2] < t5[0] && (r5 = t5[0] - e5[2]), e5[0] > t5[2] && (r5 = e5[0] - t5[2]), e5[1] > t5[3] && (i5 = e5[1] - t5[3]), e5[3] < t5[1] && (i5 = t5[1] - e5[3]), n5.distance([0, 0], [r5, i5]);
  }
  function Ci(e5, t5, n5) {
    let r5 = n5.pointOnLine(t5, e5);
    return n5.distance(e5, r5.point);
  }
  function wi(e5, t5, n5, r5, i5) {
    let a5 = Math.min(Ci(e5, [n5, r5], i5), Ci(t5, [n5, r5], i5)), o5 = Math.min(Ci(n5, [e5, t5], i5), Ci(r5, [e5, t5], i5));
    return Math.min(a5, o5);
  }
  function Ti(e5, t5, n5, r5, i5) {
    if (!(_i(t5, e5.length) && _i(r5, n5.length))) return 1 / 0;
    let a5 = 1 / 0;
    for (let o5 = t5[0]; o5 < t5[1]; ++o5) {
      let t6 = e5[o5], s5 = e5[o5 + 1];
      for (let e6 = r5[0]; e6 < r5[1]; ++e6) {
        let r6 = n5[e6], o6 = n5[e6 + 1];
        if (Ur(t6, s5, r6, o6)) return 0;
        a5 = Math.min(a5, wi(t6, s5, r6, o6, i5));
      }
    }
    return a5;
  }
  function Ei(e5, t5, n5, r5, i5) {
    if (!(_i(t5, e5.length) && _i(r5, n5.length))) return NaN;
    let a5 = 1 / 0;
    for (let o5 = t5[0]; o5 <= t5[1]; ++o5) for (let t6 = r5[0]; t6 <= r5[1]; ++t6) if (a5 = Math.min(a5, i5.distance(e5[o5], n5[t6])), a5 === 0) return a5;
    return a5;
  }
  function Di(e5, t5, n5) {
    if (Gr(e5, t5, true)) return 0;
    let r5 = 1 / 0;
    for (let i5 of t5) {
      let t6 = i5[0], a5 = i5[i5.length - 1];
      if (t6 !== a5 && (r5 = Math.min(r5, Ci(e5, [a5, t6], n5)), r5 === 0)) return r5;
      let o5 = n5.pointOnLine(i5, e5);
      if (r5 = Math.min(r5, n5.distance(e5, o5.point)), r5 === 0) return r5;
    }
    return r5;
  }
  function Oi(e5, t5, n5, r5) {
    if (!_i(t5, e5.length)) return NaN;
    for (let r6 = t5[0]; r6 <= t5[1]; ++r6) if (Gr(e5[r6], n5, true)) return 0;
    let i5 = 1 / 0;
    for (let a5 = t5[0]; a5 < t5[1]; ++a5) {
      let t6 = e5[a5], o5 = e5[a5 + 1];
      for (let e6 of n5) for (let n6 = 0, a6 = e6.length, s5 = a6 - 1; n6 < a6; s5 = n6++) {
        let a7 = e6[s5], c5 = e6[n6];
        if (Ur(t6, o5, a7, c5)) return 0;
        i5 = Math.min(i5, wi(t6, o5, a7, c5, r5));
      }
    }
    return i5;
  }
  function ki(e5, t5) {
    for (let n5 of e5) for (let e6 of n5) if (Gr(e6, t5, true)) return true;
    return false;
  }
  function Ai(e5, t5, n5, r5 = 1 / 0) {
    let i5 = bi(e5), a5 = bi(t5);
    if (r5 !== 1 / 0 && Si(i5, a5, n5) >= r5) return r5;
    if (Br(i5, a5)) {
      if (ki(e5, t5)) return 0;
    } else if (ki(t5, e5)) return 0;
    let o5 = 1 / 0;
    for (let r6 of e5) for (let e6 = 0, i6 = r6.length, a6 = i6 - 1; e6 < i6; a6 = e6++) {
      let i7 = r6[a6], s5 = r6[e6];
      for (let e7 of t5) for (let t6 = 0, r7 = e7.length, a7 = r7 - 1; t6 < r7; a7 = t6++) {
        let r8 = e7[a7], c5 = e7[t6];
        if (Ur(i7, s5, r8, c5)) return 0;
        o5 = Math.min(o5, wi(i7, s5, r8, c5, n5));
      }
    }
    return o5;
  }
  function ji(e5, t5, n5, r5, i5, a5) {
    if (!a5) return;
    let o5 = Si(yi(r5, a5), i5, n5);
    o5 < t5 && e5.push([o5, a5, [0, 0]]);
  }
  function Mi(e5, t5, n5, r5, i5, a5, o5) {
    if (!a5 || !o5) return;
    let s5 = Si(yi(r5, a5), yi(i5, o5), n5);
    s5 < t5 && e5.push([s5, a5, o5]);
  }
  function Ni(e5, t5, n5, r5, i5 = 1 / 0) {
    let a5 = Math.min(r5.distance(e5[0], n5[0][0]), i5);
    if (a5 === 0) return a5;
    let o5 = new oi([[0, [0, e5.length - 1], [0, 0]]], hi), s5 = bi(n5);
    for (; o5.length > 0; ) {
      let i6 = o5.pop();
      if (i6[0] >= a5) continue;
      let c5 = i6[1], l5 = t5 ? 50 : 100;
      if (gi(c5) <= l5) {
        if (!_i(c5, e5.length)) return NaN;
        if (t5) {
          let t6 = Oi(e5, c5, n5, r5);
          if (isNaN(t6) || t6 === 0) return t6;
          a5 = Math.min(a5, t6);
        } else for (let t6 = c5[0]; t6 <= c5[1]; ++t6) {
          let i7 = Di(e5[t6], n5, r5);
          if (a5 = Math.min(a5, i7), a5 === 0) return 0;
        }
      } else {
        let n6 = vi(c5, t5);
        ji(o5, a5, r5, e5, s5, n6[0]), ji(o5, a5, r5, e5, s5, n6[1]);
      }
    }
    return a5;
  }
  function Pi(e5, t5, n5, r5, i5, a5 = 1 / 0) {
    let o5 = Math.min(a5, i5.distance(e5[0], n5[0]));
    if (o5 === 0) return o5;
    let s5 = new oi([[0, [0, e5.length - 1], [0, n5.length - 1]]], hi);
    for (; s5.length > 0; ) {
      let a6 = s5.pop();
      if (a6[0] >= o5) continue;
      let c5 = a6[1], l5 = a6[2], u = t5 ? 50 : 100, d5 = r5 ? 50 : 100;
      if (gi(c5) <= u && gi(l5) <= d5) {
        if (!_i(c5, e5.length) && _i(l5, n5.length)) return NaN;
        let a7;
        if (t5 && r5) a7 = Ti(e5, c5, n5, l5, i5), o5 = Math.min(o5, a7);
        else if (t5 && !r5) {
          let t6 = e5.slice(c5[0], c5[1] + 1);
          for (let e6 = l5[0]; e6 <= l5[1]; ++e6) if (a7 = Ci(n5[e6], t6, i5), o5 = Math.min(o5, a7), o5 === 0) return o5;
        } else if (!t5 && r5) {
          let t6 = n5.slice(l5[0], l5[1] + 1);
          for (let n6 = c5[0]; n6 <= c5[1]; ++n6) if (a7 = Ci(e5[n6], t6, i5), o5 = Math.min(o5, a7), o5 === 0) return o5;
        } else a7 = Ei(e5, c5, n5, l5, i5), o5 = Math.min(o5, a7);
      } else {
        let a7 = vi(c5, t5), u5 = vi(l5, r5);
        Mi(s5, o5, i5, e5, n5, a7[0], u5[0]), Mi(s5, o5, i5, e5, n5, a7[0], u5[1]), Mi(s5, o5, i5, e5, n5, a7[1], u5[0]), Mi(s5, o5, i5, e5, n5, a7[1], u5[1]);
      }
    }
    return o5;
  }
  function Fi(e5, t5) {
    let n5 = e5.geometry(), r5 = n5.flat().map((t6) => Pr([t6.x, t6.y], e5.canonical));
    if (n5.length === 0) return NaN;
    let i5 = new mi(r5[0][1]), a5 = 1 / 0;
    for (let e6 of t5) {
      switch (e6.type) {
        case `Point`:
          a5 = Math.min(a5, Pi(r5, false, [e6.coordinates], false, i5, a5));
          break;
        case `LineString`:
          a5 = Math.min(a5, Pi(r5, false, e6.coordinates, true, i5, a5));
          break;
        case `Polygon`:
          a5 = Math.min(a5, Ni(r5, false, e6.coordinates, i5, a5));
      }
      if (a5 === 0) return a5;
    }
    return a5;
  }
  function Ii(e5, t5) {
    let n5 = e5.geometry(), r5 = n5.flat().map((t6) => Pr([t6.x, t6.y], e5.canonical));
    if (n5.length === 0) return NaN;
    let i5 = new mi(r5[0][1]), a5 = 1 / 0;
    for (let e6 of t5) {
      switch (e6.type) {
        case `Point`:
          a5 = Math.min(a5, Pi(r5, true, [e6.coordinates], false, i5, a5));
          break;
        case `LineString`:
          a5 = Math.min(a5, Pi(r5, true, e6.coordinates, true, i5, a5));
          break;
        case `Polygon`:
          a5 = Math.min(a5, Ni(r5, true, e6.coordinates, i5, a5));
      }
      if (a5 === 0) return a5;
    }
    return a5;
  }
  function Li(e5, t5) {
    let n5 = e5.geometry();
    if (n5.length === 0 || n5[0].length === 0) return NaN;
    let r5 = ui(n5, 0).map((t6) => t6.map((t7) => t7.map((t8) => Pr([t8.x, t8.y], e5.canonical)))), i5 = new mi(r5[0][0][0][1]), a5 = 1 / 0;
    for (let e6 of t5) for (let t6 of r5) {
      switch (e6.type) {
        case `Point`:
          a5 = Math.min(a5, Ni([e6.coordinates], false, t6, i5, a5));
          break;
        case `LineString`:
          a5 = Math.min(a5, Ni(e6.coordinates, true, t6, i5, a5));
          break;
        case `Polygon`:
          a5 = Math.min(a5, Ai(t6, e6.coordinates, i5, a5));
      }
      if (a5 === 0) return a5;
    }
    return a5;
  }
  function Ri(e5) {
    return e5.type === `MultiPolygon` ? e5.coordinates.map((e6) => ({ type: `Polygon`, coordinates: e6 })) : e5.type === `MultiLineString` ? e5.coordinates.map((e6) => ({ type: `LineString`, coordinates: e6 })) : e5.type === `MultiPoint` ? e5.coordinates.map((e6) => ({ type: `Point`, coordinates: e6 })) : [e5];
  }
  var zi = class e5 {
    constructor(e6, t5) {
      this.type = F, this.geojson = e6, this.geometries = t5;
    }
    static parse(t5, n5) {
      if (t5.length !== 2) return n5.error(`'distance' expression requires exactly one argument, but found ${t5.length - 1} instead.`);
      let r5 = On(t5[1]) ? jr(t5[1]) : null;
      return r5 ? new e5(t5[1], r5.flatMap((e6) => Ri(e6))) : n5.error(`'distance' expression requires valid geojson object that contains polygon geometry type.`);
    }
    evaluate(e6) {
      if (e6.geometry() != null && e6.canonicalID() != null) {
        if (e6.geometryType() === `Point`) return Fi(e6, this.geometries);
        if (e6.geometryType() === `LineString`) return Ii(e6, this.geometries);
        if (e6.geometryType() === `Polygon`) return Li(e6, this.geometries);
      }
      return NaN;
    }
    eachChild() {
    }
    outputDefined() {
      return true;
    }
  }, Bi = class e5 {
    constructor(e6) {
      let t5 = null;
      for (let n5 of e6) if (!t5) t5 = n5.type;
      else if (t5 === n5.type) continue;
      else {
        t5 = R;
        break;
      }
      this.type = z(t5 ?? R, e6.length), this.arr = e6;
    }
    static parse(t5, n5) {
      if (t5.length !== 2) return n5.error(`'semiliteral' expression requires exactly one argument, but found ${t5.length - 1} instead.`);
      if (!On(t5[1])) return n5.error(`invalid value of type "${typeof t5[1]}"`);
      let r5 = t5[1], i5 = kn(r5);
      if (i5.kind === `array`) {
        let t6 = r5, i6 = n5.concat(1), a5 = [];
        for (let e6 = 0; e6 < t6.length; e6++) {
          let n6 = i6.parse(t6[e6], e6, R);
          if (!n6) return null;
          a5.push(n6);
        }
        return new e5(a5);
      }
      return new jn(i5, r5);
    }
    evaluate(e6) {
      return this.arr.map((t5) => t5.evaluate(e6));
    }
    eachChild(e6) {
      this.arr.forEach(e6);
    }
    outputDefined() {
      return this.arr.every((e6) => e6.outputDefined());
    }
  }, Vi = class e5 {
    constructor(e6) {
      this.key = e6, this.type = R;
    }
    static parse(t5, n5) {
      if (t5.length !== 2) return n5.error(`Expected 1 argument, but found ${t5.length - 1} instead.`);
      let r5 = t5[1];
      return r5 == null ? n5.error(`Global state property must be defined.`) : typeof r5 == `string` ? new e5(r5) : n5.error(`Global state property must be string, but found ${typeof t5[1]} instead.`);
    }
    evaluate(e6) {
      let t5 = e6.globals?.globalState;
      return !t5 || Object.keys(t5).length === 0 ? null : Qt(t5, this.key) ?? null;
    }
    eachChild() {
    }
    outputDefined() {
      return false;
    }
  };
  const Hi = { "==": _r, "!=": vr, ">": br, "<": yr, ">=": Sr, "<=": xr, array: Nn, at: Vn, boolean: Nn, case: Gn, coalesce: nr, collator: Cr, format: Tr, image: Er, in: Hn, "index-of": Un, interpolate: $n, "interpolate-hcl": $n, "interpolate-lab": $n, "interpolate-oklch": $n, "interpolate-oklab": $n, length: Dr, let: zn, literal: jn, match: Wn, number: Nn, "number-format": wr, object: Nn, semiliteral: Bi, slice: Kn, step: Jn, string: Nn, "to-boolean": Fn, "to-color": Fn, "to-number": Fn, "to-string": Fn, var: Bn, within: ai, distance: zi, "global-state": Vi };
  var Ui = class e5 {
    constructor(e6, t5, n5, r5, i5) {
      this.name = e6, this.type = t5, this._evaluate = n5, this.args = r5, this.key = i5;
    }
    evaluate(e6) {
      return this._evaluate(e6, this.args, this.key);
    }
    eachChild(e6) {
      this.args.forEach(e6);
    }
    outputDefined() {
      return false;
    }
    static parse(t5, n5) {
      let r5 = t5[0], i5 = e5.definitions[r5];
      if (!i5) return n5.error(`Unknown expression "${r5}". If you wanted a literal array, use ["literal", [...]].`, 0);
      let a5 = Array.isArray(i5) ? i5[0] : i5.type, o5 = Array.isArray(i5) ? [[i5[1], i5[2]]] : i5.overloads, s5 = o5.filter(([e6]) => !Array.isArray(e6) || e6.length === t5.length - 1), c5 = null;
      for (let [i6, o6] of s5) {
        c5 = new Rn(n5.registry, Xi, n5.path, null, n5.scope);
        let s6 = [], l5 = false;
        for (let e6 = 1; e6 < t5.length; e6++) {
          let n6 = t5[e6], r6 = Array.isArray(i6) ? i6[e6 - 1] : i6.type, a6 = c5.parse(n6, 1 + s6.length, r6);
          if (!a6) {
            l5 = true;
            break;
          }
          s6.push(a6);
        }
        if (!l5) {
          if (Array.isArray(i6) && i6.length !== s6.length) c5.error(`Expected ${i6.length} arguments, but found ${s6.length} instead.`);
          else {
            for (let e6 = 0; e6 < s6.length; e6++) {
              let t6 = Array.isArray(i6) ? i6[e6] : i6.type, n6 = s6[e6];
              c5.concat(e6 + 1).checkSubtype(t6, n6.type);
            }
            if (c5.errors.length === 0) return new e5(r5, a5, o6, s6, n5.key);
          }
        }
      }
      if (s5.length === 1) n5.errors.push(...c5.errors);
      else {
        let e6 = (s5.length ? s5 : o5).map(([e7]) => Yi(e7)).join(` | `), r6 = [];
        for (let e7 = 1; e7 < t5.length; e7++) {
          let i6 = n5.parse(t5[e7], 1 + r6.length);
          if (!i6) return null;
          r6.push(B(i6.type));
        }
        n5.error(`Expected arguments of type ${e6}, but found (${r6.join(`, `)}) instead.`);
      }
      return null;
    }
    static register(t5, n5) {
      e5.definitions = n5;
      for (let r5 in n5) t5[r5] = e5;
    }
  };
  function Wi(e5, [t5, n5, r5, i5], a5) {
    t5 = t5.evaluate(e5), n5 = n5.evaluate(e5), r5 = r5.evaluate(e5);
    let o5 = i5 ? i5.evaluate(e5) : 1, s5 = Dn(t5, n5, r5, o5);
    if (s5) throw new V(s5, a5);
    return new hn(t5 / 255, n5 / 255, r5 / 255, o5, false);
  }
  function Gi(e5, t5) {
    return e5 in t5 && t5[e5] !== void 0;
  }
  function Ki(e5, t5) {
    let n5 = t5[e5];
    return n5 === void 0 ? null : n5;
  }
  function qi(e5, t5, n5, r5) {
    for (; n5 <= r5; ) {
      let i5 = n5 + r5 >> 1;
      if (t5[i5] === e5) return true;
      t5[i5] > e5 ? r5 = i5 - 1 : n5 = i5 + 1;
    }
    return false;
  }
  function Ji(e5) {
    return { type: e5 };
  }
  Ui.register(Hi, { error: [rt, [I], (e5, [t5], n5) => {
    throw new V(t5.evaluate(e5), n5);
  }], typeof: [I, [R], (e5, [t5]) => B(kn(t5.evaluate(e5)))], "to-rgba": [z(F, 4), [et], (e5, [t5]) => {
    let [n5, r5, i5, a5] = t5.evaluate(e5).rgb;
    return [n5 * 255, r5 * 255, i5 * 255, a5];
  }], rgb: [et, [F, F, F], Wi], rgba: [et, [F, F, F, F], Wi], has: { type: L, overloads: [[[I], (e5, [t5]) => Gi(t5.evaluate(e5), e5.properties())], [[I, nt], (e5, [t5, n5]) => Gi(t5.evaluate(e5), n5.evaluate(e5))]] }, get: { type: R, overloads: [[[I], (e5, [t5]) => Ki(t5.evaluate(e5), e5.properties())], [[I, nt], (e5, [t5, n5]) => Ki(t5.evaluate(e5), n5.evaluate(e5))]] }, "feature-state": [R, [I], (e5, [t5]) => Ki(t5.evaluate(e5), e5.featureState || {})], properties: [nt, [], (e5) => e5.properties()], "geometry-type": [I, [], (e5) => e5.geometryType()], id: [R, [], (e5) => e5.id()], zoom: [F, [], (e5) => e5.globals.zoom], pitch: [F, [], (e5) => e5.globals.pitch || 0], bearing: [F, [], (e5) => e5.globals.bearing || 0], "heatmap-density": [F, [], (e5) => e5.globals.heatmapDensity || 0], elevation: [F, [], (e5) => e5.globals.elevation || 0], "line-progress": [F, [], (e5) => e5.globals.lineProgress || 0], accumulated: [R, [], (e5) => e5.globals.accumulated === void 0 ? null : e5.globals.accumulated], "+": [F, Ji(F), (e5, t5) => {
    let n5 = 0;
    for (let r5 of t5) n5 += r5.evaluate(e5);
    return n5;
  }], "*": [F, Ji(F), (e5, t5) => {
    let n5 = 1;
    for (let r5 of t5) n5 *= r5.evaluate(e5);
    return n5;
  }], "-": { type: F, overloads: [[[F, F], (e5, [t5, n5]) => t5.evaluate(e5) - n5.evaluate(e5)], [[F], (e5, [t5]) => -t5.evaluate(e5)]] }, "/": [F, [F, F], (e5, [t5, n5]) => t5.evaluate(e5) / n5.evaluate(e5)], "%": [F, [F, F], (e5, [t5, n5]) => t5.evaluate(e5) % n5.evaluate(e5)], ln2: [F, [], () => Math.LN2], pi: [F, [], () => Math.PI], e: [F, [], () => Math.E], "^": [F, [F, F], (e5, [t5, n5]) => t5.evaluate(e5) ** +n5.evaluate(e5)], sqrt: [F, [F], (e5, [t5]) => Math.sqrt(t5.evaluate(e5))], log10: [F, [F], (e5, [t5]) => Math.log(t5.evaluate(e5)) / Math.LN10], ln: [F, [F], (e5, [t5]) => Math.log(t5.evaluate(e5))], log2: [F, [F], (e5, [t5]) => Math.log(t5.evaluate(e5)) / Math.LN2], sin: [F, [F], (e5, [t5]) => Math.sin(t5.evaluate(e5))], cos: [F, [F], (e5, [t5]) => Math.cos(t5.evaluate(e5))], tan: [F, [F], (e5, [t5]) => Math.tan(t5.evaluate(e5))], asin: [F, [F], (e5, [t5]) => Math.asin(t5.evaluate(e5))], acos: [F, [F], (e5, [t5]) => Math.acos(t5.evaluate(e5))], atan: [F, [F], (e5, [t5]) => Math.atan(t5.evaluate(e5))], min: [F, Ji(F), (e5, t5) => Math.min(...t5.map((t6) => t6.evaluate(e5)))], max: [F, Ji(F), (e5, t5) => Math.max(...t5.map((t6) => t6.evaluate(e5)))], abs: [F, [F], (e5, [t5]) => Math.abs(t5.evaluate(e5))], round: [F, [F], (e5, [t5]) => {
    let n5 = t5.evaluate(e5);
    return n5 < 0 ? -Math.round(-n5) : Math.round(n5);
  }], floor: [F, [F], (e5, [t5]) => Math.floor(t5.evaluate(e5))], ceil: [F, [F], (e5, [t5]) => Math.ceil(t5.evaluate(e5))], "filter-==": [L, [I, R], (e5, [t5, n5]) => e5.properties()[t5.value] === n5.value], "filter-id-==": [L, [R], (e5, [t5]) => e5.id() === t5.value], "filter-type-==": [L, [I], (e5, [t5]) => e5.geometryType() === t5.value], "filter-<": [L, [I, R], (e5, [t5, n5]) => {
    let r5 = e5.properties()[t5.value], i5 = n5.value;
    return typeof r5 == typeof i5 && r5 < i5;
  }], "filter-id-<": [L, [R], (e5, [t5]) => {
    let n5 = e5.id(), r5 = t5.value;
    return typeof n5 == typeof r5 && n5 < r5;
  }], "filter->": [L, [I, R], (e5, [t5, n5]) => {
    let r5 = e5.properties()[t5.value], i5 = n5.value;
    return typeof r5 == typeof i5 && r5 > i5;
  }], "filter-id->": [L, [R], (e5, [t5]) => {
    let n5 = e5.id(), r5 = t5.value;
    return typeof n5 == typeof r5 && n5 > r5;
  }], "filter-<=": [L, [I, R], (e5, [t5, n5]) => {
    let r5 = e5.properties()[t5.value], i5 = n5.value;
    return typeof r5 == typeof i5 && r5 <= i5;
  }], "filter-id-<=": [L, [R], (e5, [t5]) => {
    let n5 = e5.id(), r5 = t5.value;
    return typeof n5 == typeof r5 && n5 <= r5;
  }], "filter->=": [L, [I, R], (e5, [t5, n5]) => {
    let r5 = e5.properties()[t5.value], i5 = n5.value;
    return typeof r5 == typeof i5 && r5 >= i5;
  }], "filter-id->=": [L, [R], (e5, [t5]) => {
    let n5 = e5.id(), r5 = t5.value;
    return typeof n5 == typeof r5 && n5 >= r5;
  }], "filter-has": [L, [R], (e5, [t5]) => {
    let n5 = t5.value, r5 = e5.properties();
    return n5 in r5 && r5[n5] !== void 0;
  }], "filter-has-id": [L, [], (e5) => e5.id() !== null && e5.id() !== void 0], "filter-type-in": [L, [z(I)], (e5, [t5]) => t5.value.indexOf(e5.geometryType()) >= 0], "filter-id-in": [L, [z(R)], (e5, [t5]) => t5.value.indexOf(e5.id()) >= 0], "filter-in-small": [L, [I, z(R)], (e5, [t5, n5]) => n5.value.indexOf(e5.properties()[t5.value]) >= 0], "filter-in-large": [L, [I, z(R)], (e5, [t5, n5]) => qi(e5.properties()[t5.value], n5.value, 0, n5.value.length - 1)], all: { type: L, overloads: [[[L, L], (e5, [t5, n5]) => t5.evaluate(e5) && n5.evaluate(e5)], [Ji(L), (e5, t5) => {
    for (let n5 of t5) if (!n5.evaluate(e5)) return false;
    return true;
  }]] }, any: { type: L, overloads: [[[L, L], (e5, [t5, n5]) => t5.evaluate(e5) || n5.evaluate(e5)], [Ji(L), (e5, t5) => {
    for (let n5 of t5) if (n5.evaluate(e5)) return true;
    return false;
  }]] }, "!": [L, [L], (e5, [t5]) => !t5.evaluate(e5)], "is-supported-script": [L, [I], (e5, [t5]) => {
    let n5 = e5.globals && e5.globals.isSupportedScript;
    return !n5 || n5(t5.evaluate(e5));
  }], upcase: [I, [I], (e5, [t5]) => t5.evaluate(e5).toUpperCase()], downcase: [I, [I], (e5, [t5]) => t5.evaluate(e5).toLowerCase()], concat: [I, Ji(R), (e5, t5) => t5.map((t6) => An(t6.evaluate(e5))).join(``)], split: [z(I), [I, I], (e5, [t5, n5]) => t5.evaluate(e5).split(n5.evaluate(e5))], join: [I, [z(I), I], (e5, [t5, n5]) => t5.evaluate(e5).join(n5.evaluate(e5))], "resolved-locale": [I, [it], (e5, [t5]) => t5.evaluate(e5).resolvedLocale()] });
  function Yi(e5) {
    return Array.isArray(e5) ? `(${e5.map(B).join(`, `)})` : `(${B(e5.type)}...)`;
  }
  function Xi(e5) {
    if (e5 instanceof Bn) return Xi(e5.boundExpression);
    if (e5 instanceof Ui && e5.name === `error` || e5 instanceof Cr || e5 instanceof ai || e5 instanceof zi || e5 instanceof Vi) return false;
    let t5 = e5 instanceof Fn || e5 instanceof Nn, n5 = true;
    return e5.eachChild((e6) => {
      n5 &&= t5 ? Xi(e6) : e6 instanceof jn;
    }), n5 ? Zi(e5) && $i(e5, [`zoom`, `pitch`, `bearing`, `heatmap-density`, `elevation`, `line-progress`, `accumulated`, `is-supported-script`]) : false;
  }
  function Zi(e5) {
    if (e5 instanceof Ui && (e5.name === `get` && e5.args.length === 1 || e5.name === `feature-state` || e5.name === `has` && e5.args.length === 1 || e5.name === `properties` || e5.name === `geometry-type` || e5.name === `id` || /^filter-/.test(e5.name)) || e5 instanceof ai || e5 instanceof zi) return false;
    let t5 = true;
    return e5.eachChild((e6) => {
      t5 && !Zi(e6) && (t5 = false);
    }), t5;
  }
  function Qi(e5) {
    if (e5 instanceof Ui && e5.name === `feature-state`) return false;
    let t5 = true;
    return e5.eachChild((e6) => {
      t5 && !Qi(e6) && (t5 = false);
    }), t5;
  }
  function $i(e5, t5) {
    if (e5 instanceof Ui && t5.indexOf(e5.name) >= 0) return false;
    let n5 = true;
    return e5.eachChild((e6) => {
      n5 && !$i(e6, t5) && (n5 = false);
    }), n5;
  }
  function ea(e5) {
    return { result: `success`, value: e5 };
  }
  function ta(e5) {
    return { result: `error`, value: e5 };
  }
  function na(e5) {
    return e5[`property-type`] === `data-driven` || e5[`property-type`] === `cross-faded-data-driven`;
  }
  function ra(e5) {
    return !!e5.expression && e5.expression.parameters.indexOf(`zoom`) > -1;
  }
  function ia(e5) {
    return !!e5.expression && e5.expression.interpolated;
  }
  function aa(e5) {
    return Xn(e5, Number) ? `number` : Xn(e5, String) ? `string` : Xn(e5, Boolean) ? `boolean` : Array.isArray(e5) ? `array` : e5 === null ? `null` : typeof e5;
  }
  function oa(e5) {
    return typeof e5 == `object` && !!e5 && !Array.isArray(e5) && kn(e5) === nt;
  }
  function sa(e5) {
    return e5;
  }
  function ca(e5) {
    switch (e5.type) {
      case `color`:
        return hn.parse;
      case `padding`:
        return bn.parse;
      case `numberArray`:
        return xn.parse;
      case `colorArray`:
        return Sn.parse;
      default:
        return null;
    }
  }
  function la(e5) {
    switch (e5) {
      case `exponential`:
        return ma;
      case `interval`:
        return pa;
      case `categorical`:
        return fa;
      case `identity`:
        return ha;
      default:
        throw Error(`Unknown function type "${e5}"`);
    }
  }
  function ua(e5, t5) {
    let n5 = e5.stops && typeof e5.stops[0][0] == `object`, r5 = n5 || e5.property !== void 0, i5 = n5 || !r5, a5 = e5.type || (ia(t5) ? `exponential` : `interval`), o5 = ca(t5);
    if (o5 && (e5 = { ...e5 }, e5.stops && (e5.stops = e5.stops.map((e6) => [e6[0], o5(e6[1])])), e5.default ? e5.default = o5(e5.default) : e5.default = o5(t5.default)), e5.colorSpace && !mn(e5.colorSpace)) throw Error(`Unknown color space: "${e5.colorSpace}"`);
    let s5 = la(a5), c5, l5;
    if (a5 === `categorical`) {
      c5 = /* @__PURE__ */ Object.create(null);
      for (let t6 of e5.stops) c5[t6[0]] = t6[1];
      l5 = typeof e5.stops[0][0];
    }
    if (n5) {
      let n6 = {}, r6 = [];
      for (let t6 = 0; t6 < e5.stops.length; t6++) {
        let i7 = e5.stops[t6], a7 = i7[0].zoom;
        n6[a7] === void 0 && (n6[a7] = { zoom: a7, type: e5.type, property: e5.property, default: e5.default, colorSpace: e5.colorSpace, stops: [] }, r6.push(a7)), n6[a7].stops.push([i7[0].value, i7[1]]);
      }
      let i6 = [];
      for (let e6 of r6) i6.push([n6[e6].zoom, ua(n6[e6], t5)]);
      let a6 = { name: `linear` };
      return { kind: `composite`, interpolationType: a6, interpolationFactor: $n.interpolationFactor.bind(void 0, a6), zoomStops: i6.map((e6) => e6[0]), evaluate({ zoom: n7 }, r7) {
        return ma({ stops: i6, base: e5.base, colorSpace: e5.colorSpace }, t5, n7).evaluate(n7, r7);
      } };
    }
    if (i5) {
      let n6 = a5 === `exponential` ? { name: `exponential`, base: e5.base === void 0 ? 1 : e5.base } : null;
      return { kind: `camera`, interpolationType: n6, interpolationFactor: $n.interpolationFactor.bind(void 0, n6), zoomStops: e5.stops.map((e6) => e6[0]), evaluate: ({ zoom: n7 }) => s5(e5, t5, n7, c5, l5) };
    }
    return { kind: `source`, evaluate(n6, r6) {
      let i6 = r6 && r6.properties ? r6.properties[e5.property] : void 0;
      return i6 === void 0 ? da(e5.default, t5.default) : s5(e5, t5, i6, c5, l5);
    } };
  }
  function da(e5, t5, n5) {
    if (e5 !== void 0) return e5;
    if (t5 !== void 0) return t5;
    if (n5 !== void 0) return n5;
  }
  function fa(e5, t5, n5, r5, i5) {
    return da(typeof n5 === i5 ? r5[n5] : void 0, e5.default, t5.default);
  }
  function pa(e5, t5, n5) {
    if (aa(n5) !== `number`) return da(e5.default, t5.default);
    let r5 = e5.stops.length;
    if (r5 === 1 || n5 <= e5.stops[0][0]) return e5.stops[0][1];
    if (n5 >= e5.stops[r5 - 1][0]) return e5.stops[r5 - 1][1];
    let i5 = qn(e5.stops.map((e6) => e6[0]), n5, ``);
    return e5.stops[i5][1];
  }
  function ma(e5, t5, n5) {
    let r5 = e5.base === void 0 ? 1 : e5.base;
    if (aa(n5) !== `number`) return da(e5.default, t5.default);
    let i5 = e5.stops.length;
    if (i5 === 1 || n5 <= e5.stops[0][0]) return e5.stops[0][1];
    if (n5 >= e5.stops[i5 - 1][0]) return e5.stops[i5 - 1][1];
    let a5 = qn(e5.stops.map((e6) => e6[0]), n5, ``), o5 = ga(n5, r5, e5.stops[a5][0], e5.stops[a5 + 1][0]), s5 = e5.stops[a5][1], c5 = e5.stops[a5 + 1][1], l5 = tr[t5.type] || sa;
    return typeof s5.evaluate == `function` ? { evaluate(...t6) {
      let n6 = s5.evaluate.apply(void 0, t6), r6 = c5.evaluate.apply(void 0, t6);
      if (n6 !== void 0 && r6 !== void 0) return l5(n6, r6, o5, e5.colorSpace);
    } } : l5(s5, c5, o5, e5.colorSpace);
  }
  function ha(e5, t5, n5) {
    switch (t5.type) {
      case `color`:
        n5 = hn.parse(n5);
        break;
      case `formatted`:
        n5 = yn.fromString(n5.toString());
        break;
      case `resolvedImage`:
        n5 = Tn.fromString(n5.toString());
        break;
      case `padding`:
        n5 = bn.parse(n5);
        break;
      case `colorArray`:
        n5 = Sn.parse(n5);
        break;
      case `numberArray`:
        n5 = xn.parse(n5);
        break;
      default:
        aa(n5) === t5.type || t5.type === `enum` && t5.values[n5] || (n5 = void 0);
    }
    return da(n5, e5.default, t5.default);
  }
  function ga(e5, t5, n5, r5) {
    let i5 = r5 - n5, a5 = e5 - n5;
    return i5 === 0 ? 0 : t5 === 1 ? a5 / i5 : (t5 ** +a5 - 1) / (t5 ** +i5 - 1);
  }
  var _a = class {
    constructor(e5, t5, n5, r5) {
      this.expression = e5, this._warningHistory = {}, this._evaluator = new Ln(), this._defaultValue = n5 ? ja(n5) : null, this._enumValues = n5 && n5.type === `enum` ? n5.values : null, this._globalState = r5, this._rootKey = t5;
    }
    evaluateWithoutErrorHandling(e5, t5, n5, r5, i5, a5) {
      return this._globalState && (e5 = Ma(e5, this._globalState)), this._evaluator.globals = e5, this._evaluator.feature = t5, this._evaluator.featureState = n5, this._evaluator.canonical = r5, this._evaluator.availableImages = i5 || null, this._evaluator.formattedSection = a5, this.expression.evaluate(this._evaluator);
    }
    evaluate(e5, t5, n5, r5, i5, a5) {
      this._globalState && (e5 = Ma(e5, this._globalState)), this._evaluator.globals = e5, this._evaluator.feature = t5 || null, this._evaluator.featureState = n5 || null, this._evaluator.canonical = r5, this._evaluator.availableImages = i5 || null, this._evaluator.formattedSection = a5 || null;
      try {
        let e6 = this.expression.evaluate(this._evaluator);
        if (e6 == null || typeof e6 == `number` && e6 !== e6) return this._defaultValue;
        if (this._enumValues && !(e6 in this._enumValues)) throw new V(`Expected value to be one of ${Object.keys(this._enumValues).map((e7) => JSON.stringify(e7)).join(`, `)}, but found ${JSON.stringify(e6)} instead.`, ``);
        return e6;
      } catch (e6) {
        let t6 = e6 instanceof V ? e6.path : ``, n6 = `${t6}|${e6.message}`;
        return this._warningHistory[n6] || (this._warningHistory[n6] = true, typeof console < `u` && console.warn(va(this._rootKey, t6, e6.message, this._defaultValue))), this._defaultValue;
      }
    }
  };
  function va(e5, t5, n5, r5) {
    return `${e5}${t5}: ${n5}${r5 == null ? `` : ` Falling back to ${String(r5)}.`}`;
  }
  function ya(e5) {
    if (!e5) throw Error(`rootKey must identify the location of the expression in the style JSON, e.g. "layers[3].paint.line-width".`);
  }
  function ba(e5) {
    return Array.isArray(e5) && e5.length > 0 && typeof e5[0] == `string` && Qt(Hi, e5[0]) !== void 0;
  }
  function xa(e5, t5, n5, r5) {
    ya(t5);
    let i5 = new Rn(Hi, Xi, [], n5 ? Aa(n5) : void 0), a5 = i5.parse(e5, void 0, void 0, void 0, n5 && n5.type === `string` ? { typeAnnotation: `coerce` } : void 0);
    return a5 ? ea(new _a(a5, t5, n5, r5)) : ta(i5.errors);
  }
  var Sa = class {
    constructor(e5, t5, n5) {
      this.kind = e5, this._styleExpression = t5, this.isStateDependent = e5 !== `constant` && !Qi(t5.expression), this.globalStateRefs = ka(t5.expression), this._globalState = n5;
    }
    evaluateWithoutErrorHandling(e5, t5, n5, r5, i5, a5) {
      return this._globalState && (e5 = Ma(e5, this._globalState)), this._styleExpression.evaluateWithoutErrorHandling(e5, t5, n5, r5, i5, a5);
    }
    evaluate(e5, t5, n5, r5, i5, a5) {
      return this._globalState && (e5 = Ma(e5, this._globalState)), this._styleExpression.evaluate(e5, t5, n5, r5, i5, a5);
    }
  }, Ca = class {
    constructor(e5, t5, n5, r5, i5) {
      this.kind = e5, this.zoomStops = n5, this._styleExpression = t5, this.isStateDependent = e5 !== `camera` && !Qi(t5.expression), this.globalStateRefs = ka(t5.expression), this.interpolationType = r5, this._globalState = i5;
    }
    evaluateWithoutErrorHandling(e5, t5, n5, r5, i5, a5) {
      return this._globalState && (e5 = Ma(e5, this._globalState)), this._styleExpression.evaluateWithoutErrorHandling(e5, t5, n5, r5, i5, a5);
    }
    evaluate(e5, t5, n5, r5, i5, a5) {
      return this._globalState && (e5 = Ma(e5, this._globalState)), this._styleExpression.evaluate(e5, t5, n5, r5, i5, a5);
    }
    interpolationFactor(e5, t5, n5) {
      return this.interpolationType ? $n.interpolationFactor(this.interpolationType, e5, t5, n5) : 0;
    }
  };
  function wa(e5) {
    return e5._styleExpression !== void 0;
  }
  function Ta(e5, t5, n5, r5) {
    let i5 = xa(e5, t5, n5, r5);
    if (i5.result === `error`) return i5;
    let a5 = i5.value.expression, o5 = Zi(a5);
    if (!o5 && !na(n5)) return ta([new Ze(``, `data expressions not supported`)]);
    let s5 = $i(a5, [`zoom`]);
    if (!s5 && !ra(n5)) return ta([new Ze(``, `zoom expressions not supported`)]);
    if (!$i(a5, [`pitch`, `bearing`])) return ta([new Ze(``, `"pitch" and "bearing" expressions are only supported in symbol layer filters.`)]);
    let c5 = Oa(a5);
    if (!c5 && !s5) return ta([new Ze(``, `"zoom" expression may only be used as input to a top-level "step" or "interpolate" expression.`)]);
    if (c5 instanceof Ze) return ta([c5]);
    if (c5 instanceof $n && !ia(n5)) return ta([new Ze(``, `"interpolate" expressions cannot be used with this property`)]);
    if (!c5) return ea(o5 ? new Sa(`constant`, i5.value, r5) : new Sa(`source`, i5.value, r5));
    let l5 = c5 instanceof $n ? c5.interpolation : void 0;
    return ea(o5 ? new Ca(`camera`, i5.value, c5.labels, l5, r5) : new Ca(`composite`, i5.value, c5.labels, l5, r5));
  }
  var Ea = class e5 {
    constructor(e6, t5, n5) {
      this.isStateDependent = false, this.globalStateRefs = /* @__PURE__ */ new Set(), this._globalState = null, ya(t5), this._parameters = e6, this._specification = n5, this._rootKey = t5, this._defaultValue = ja(n5), this._warningHistory = {};
      let r5 = ua(this._parameters, this._specification);
      this.kind = r5.kind, this.interpolationFactor = r5.interpolationFactor, this.zoomStops = r5.zoomStops, this.interpolationType = r5.interpolationType, this._innerEvaluate = r5.evaluate;
    }
    evaluate(e6, t5) {
      try {
        return this._innerEvaluate(e6, t5);
      } catch (e7) {
        let t6 = e7 instanceof Error ? e7.message : String(e7), n5 = `|${t6}`;
        return this._warningHistory[n5] || (this._warningHistory[n5] = true, typeof console < `u` && console.warn(va(this._rootKey, ``, t6, this._defaultValue))), this._defaultValue;
      }
    }
    static deserialize(t5) {
      return new e5(t5._parameters, t5._rootKey, t5._specification);
    }
    static serialize(e6) {
      return { _parameters: e6._parameters, _specification: e6._specification, _rootKey: e6._rootKey };
    }
  };
  function Da(e5, t5, n5, r5) {
    if (oa(e5)) return new Ea(e5, t5, n5);
    if (ba(e5)) {
      let i5 = Ta(e5, t5, n5, r5);
      if (i5.result === `error`) throw Error(i5.value.map((e6) => `${e6.key}: ${e6.message}`).join(`, `));
      return i5.value;
    }
    {
      let t6 = e5;
      return n5.type === `color` && typeof e5 == `string` ? t6 = hn.parse(e5) : n5.type === `padding` && (typeof e5 == `number` || Array.isArray(e5)) ? t6 = bn.parse(e5) : n5.type === `numberArray` && (typeof e5 == `number` || Array.isArray(e5)) ? t6 = xn.parse(e5) : n5.type === `colorArray` && (typeof e5 == `string` || Array.isArray(e5)) ? t6 = Sn.parse(e5) : n5.type === `variableAnchorOffsetCollection` && Array.isArray(e5) ? t6 = wn.parse(e5) : n5.type === `projectionDefinition` && typeof e5 == `string` && (t6 = En.parse(e5)), { globalStateRefs: /* @__PURE__ */ new Set(), _globalState: null, kind: `constant`, evaluate: () => t6 };
    }
  }
  function Oa(e5, t5 = /* @__PURE__ */ new Map()) {
    if (t5.has(e5)) return t5.get(e5);
    let n5 = null;
    if (e5 instanceof zn) n5 = Oa(e5.result, t5);
    else if (e5 instanceof nr) {
      for (let r5 of e5.args) if (n5 = Oa(r5, t5), n5) break;
    } else (e5 instanceof Jn || e5 instanceof $n) && e5.input instanceof Ui && e5.input.name === `zoom` && (n5 = e5);
    return n5 instanceof Ze ? (t5.set(e5, n5), n5) : (e5.eachChild((e6) => {
      let r5 = Oa(e6, t5);
      r5 instanceof Ze ? n5 = r5 : !n5 && r5 ? n5 = new Ze(``, `"zoom" expression may only be used as input to a top-level "step" or "interpolate" expression.`) : n5 && r5 && n5 !== r5 && (n5 = new Ze(``, `Only one zoom-based "step" or "interpolate" subexpression may be used in an expression.`));
    }), t5.set(e5, n5), n5);
  }
  function ka(e5, t5 = /* @__PURE__ */ new Set()) {
    return e5 instanceof Vi && t5.add(e5.key), e5.eachChild((e6) => {
      ka(e6, t5);
    }), t5;
  }
  function Aa(e5) {
    let t5 = { color: et, string: I, number: F, enum: I, boolean: L, formatted: at, padding: ot, numberArray: ct, colorArray: st, projectionDefinition: tt, resolvedImage: lt, variableAnchorOffsetCollection: ut };
    return e5.type === `array` ? z(t5[e5.value] || R, e5.length) : t5[e5.type];
  }
  function ja(e5) {
    if (e5.type === `color` && oa(e5.default)) return new hn(0, 0, 0, 0);
    switch (e5.type) {
      case `color`:
        return hn.parse(e5.default) || null;
      case `padding`:
        return bn.parse(e5.default) || null;
      case `numberArray`:
        return xn.parse(e5.default) || null;
      case `colorArray`:
        return Sn.parse(e5.default) || null;
      case `variableAnchorOffsetCollection`:
        return wn.parse(e5.default) || null;
      case `projectionDefinition`:
        return En.parse(e5.default) || null;
      default:
        return e5.default === void 0 ? null : e5.default;
    }
  }
  function Ma(e5, t5) {
    let { zoom: n5, pitch: r5, bearing: i5, heatmapDensity: a5, elevation: o5, lineProgress: s5, isSupportedScript: c5, accumulated: l5 } = e5 ?? {};
    return { zoom: n5, pitch: r5, bearing: i5, heatmapDensity: a5, elevation: o5, lineProgress: s5, isSupportedScript: c5, accumulated: l5, globalState: t5 };
  }
  function Na(e5) {
    let t5 = false;
    for (let n5 of e5) {
      let e6 = Pa(n5);
      if (e6 === `expression`) return `expression`;
      e6 === `legacy` && (t5 = true);
    }
    return t5 ? `legacy` : `neutral`;
  }
  function Pa(e5) {
    if (typeof e5 == `boolean`) return `neutral`;
    if (!Array.isArray(e5) || e5.length === 0) return `legacy`;
    switch (e5[0]) {
      case `has`:
        return e5.length < 2 || e5[1] === `$id` || e5[1] === `$type` ? `legacy` : e5.length === 2 ? `neutral` : `expression`;
      case `in`:
        return e5.length >= 3 && (typeof e5[1] != `string` || Array.isArray(e5[2])) ? `expression` : `legacy`;
      case `!in`:
      case `!has`:
        return `legacy`;
      case `==`:
      case `!=`:
      case `>`:
      case `>=`:
      case `<`:
      case `<=`:
        return e5.length !== 3 || Array.isArray(e5[1]) || Array.isArray(e5[2]) ? `expression` : `legacy`;
      case `none`:
        return `legacy`;
      case `any`:
      case `all`:
        return Na(e5.slice(1));
      default:
        return `expression`;
    }
  }
  function Fa(e5) {
    return Pa(e5) !== `legacy`;
  }
  function Ia(e5) {
    return e5 === `$type` ? [`geometry-type`] : e5 === `$id` ? [`id`] : [`get`, e5];
  }
  function La(e5) {
    switch (e5[0]) {
      case `==`:
      case `!=`:
      case `<`:
      case `<=`:
      case `>`:
      case `>=`:
        return e5.length !== 3 || typeof e5[1] != `string` ? null : [e5[0], Ia(e5[1]), e5[2]];
      case `in`:
      case `!in`: {
        if (e5.length < 2 || typeof e5[1] != `string`) return null;
        let t5 = [`in`, Ia(e5[1]), [`literal`, e5.slice(2)]];
        return e5[0] === `!in` ? [`!`, t5] : t5;
      }
      case `has`:
      case `!has`: {
        if (e5.length !== 2 || typeof e5[1] != `string` || e5[1] === `$type` || e5[1] === `$id`) return null;
        let t5 = [`has`, e5[1]];
        return e5[0] === `!has` ? [`!`, t5] : t5;
      }
      default:
        return null;
    }
  }
  function Ra(e5) {
    if ((e5[0] === `<` || e5[0] === `<=` || e5[0] === `>` || e5[0] === `>=`) && e5[1] === `$type`) return `"$type" cannot be use with operator "${e5[0]}"`;
    let t5 = La(e5);
    return t5 ? `Mixing deprecated filter syntax with expression syntax is not supported. Replace ${JSON.stringify(e5)} with ${JSON.stringify(t5)}.` : `Mixing deprecated filter syntax with expression syntax is not supported. Convert ${JSON.stringify(e5)} to expression syntax.`;
  }
  function za(e5, t5, n5) {
    let r5 = n5[e5];
    return Array.isArray(r5) ? Fa(r5) ? Ba(r5, t5.concat(e5)) : { path: t5.concat(e5), legacyFilter: r5 } : null;
  }
  function Ba(e5, t5 = []) {
    if (!Array.isArray(e5) || e5.length < 1) return null;
    switch (e5[0]) {
      case `all`:
      case `any`:
      case `none`:
        for (let n5 = 1; n5 < e5.length; n5++) {
          let r5 = za(n5, t5, e5);
          if (r5) return r5;
        }
        break;
      case `!`: {
        let n5 = za(1, t5, e5);
        if (n5) return n5;
        break;
      }
      case `case`:
        for (let n5 = 1; n5 < e5.length - 1; n5 += 2) {
          let r5 = za(n5, t5, e5);
          if (r5) return r5;
        }
    }
    return null;
  }
  function Va(e5, t5) {
    let n5 = Ba(e5);
    if (!n5 || typeof console > `u`) return;
    let r5 = n5.path.map((e6) => `[${e6}]`).join(``);
    console.warn(`${t5}${r5}: ${Ra(n5.legacyFilter)}`);
  }
  const Ha = { type: `boolean`, default: false, transition: false, "property-type": `data-driven`, expression: { interpolated: false, parameters: [`zoom`, `feature`, `pitch`, `bearing`] } };
  function Ua(e5, t5, n5) {
    if (e5 == null) return { filter: () => true, needGeometry: false, needCamera: false, getGlobalStateRefs: () => /* @__PURE__ */ new Set() };
    Fa(e5) ? Va(e5, t5) : e5 = Ka(e5);
    let r5 = xa(e5, t5, Ha, n5);
    if (r5.result === `error`) throw Error(r5.value.map((e6) => `${e6.key}: ${e6.message}`).join(`, `));
    return { filter: (e6, t6, n6) => r5.value.evaluate(e6, t6, {}, n6), needGeometry: Ga(e5), needCamera: !$i(r5.value.expression, [`pitch`, `bearing`]), getGlobalStateRefs: () => ka(r5.value.expression) };
  }
  function Wa(e5, t5) {
    return e5 < t5 ? -1 : +(e5 > t5);
  }
  function Ga(e5) {
    if (!Array.isArray(e5)) return false;
    if (e5[0] === `within` || e5[0] === `distance`) return true;
    for (let t5 = 1; t5 < e5.length; t5++) if (Ga(e5[t5])) return true;
    return false;
  }
  function Ka(e5) {
    if (!e5) return true;
    let t5 = e5[0];
    return e5.length <= 1 ? t5 !== `any` : t5 === `==` ? qa(e5[1], e5[2], `==`) : t5 === `!=` ? Za(qa(e5[1], e5[2], `==`)) : t5 === `<` || t5 === `>` || t5 === `<=` || t5 === `>=` ? qa(e5[1], e5[2], t5) : t5 === `any` ? Ja(e5.slice(1)) : t5 === `all` ? [`all`].concat(e5.slice(1).map(Ka)) : t5 === `none` ? [`all`].concat(e5.slice(1).map(Ka).map(Za)) : t5 === `in` ? Ya(e5[1], e5.slice(2)) : t5 === `!in` ? Za(Ya(e5[1], e5.slice(2))) : t5 === `has` ? Xa(e5[1]) : t5 !== `!has` || Za(Xa(e5[1]));
  }
  function qa(e5, t5, n5) {
    switch (e5) {
      case `$type`:
        return [`filter-type-${n5}`, t5];
      case `$id`:
        return [`filter-id-${n5}`, t5];
      default:
        return [`filter-${n5}`, e5, t5];
    }
  }
  function Ja(e5) {
    return [`any`].concat(e5.map(Ka));
  }
  function Ya(e5, t5) {
    if (t5.length === 0) return false;
    switch (e5) {
      case `$type`:
        return [`filter-type-in`, [`literal`, t5]];
      case `$id`:
        return [`filter-id-in`, [`literal`, t5]];
      default:
        return t5.length > 200 && !t5.some((e6) => typeof e6 != typeof t5[0]) ? [`filter-in-large`, e5, [`literal`, t5.sort(Wa)]] : [`filter-in-small`, e5, [`literal`, t5]];
    }
  }
  function Xa(e5) {
    switch (e5) {
      case `$type`:
        return true;
      case `$id`:
        return [`filter-has-id`];
      default:
        return [`filter-has`, e5];
    }
  }
  function Za(e5) {
    return [`!`, e5];
  }
  function Qa(e5) {
    let t5 = typeof e5;
    if (t5 === `number` || t5 === `boolean` || t5 === `string` || e5 == null) return JSON.stringify(e5);
    if (Array.isArray(e5)) {
      let t6 = `[`;
      for (let n6 of e5) t6 += `${Qa(n6)},`;
      return `${t6}]`;
    }
    let n5 = Object.keys(e5).sort(), r5 = `{`;
    for (let t6 = 0; t6 < n5.length; t6++) r5 += `${JSON.stringify(n5[t6])}:${Qa(e5[n5[t6]])},`;
    return `${r5}}`;
  }
  function $a(e5) {
    let t5 = ``;
    for (let n5 of Xe) t5 += `/${Qa(e5[n5])}`;
    return t5;
  }
  function eo(e5, t5) {
    let n5 = {};
    for (let r6 = 0; r6 < e5.length; r6++) {
      let i5 = t5 && t5[e5[r6].id] || $a(e5[r6]);
      t5 && (t5[e5[r6].id] = i5);
      let a5 = n5[i5];
      a5 ||= n5[i5] = [], a5.push(e5[r6]);
    }
    let r5 = [];
    for (let e6 in n5) r5.push(n5[e6]);
    return r5;
  }
  const to = { type: `enum`, "property-type": `data-constant`, expression: { interpolated: false, parameters: [`global-state`] }, values: { visible: {}, none: {} }, transition: false, default: `visible` };
  var no = class {
    constructor(e5, t5, n5) {
      this._rootKey = t5, this._globalState = n5, this.setValue(e5);
    }
    evaluate() {
      return this._literalValue ?? this._compiledValue.evaluate({});
    }
    setValue(e5) {
      if (e5 == null || e5 === `visible` || e5 === `none`) {
        this._literalValue = e5 === `none` ? `none` : `visible`, this._compiledValue = void 0, this._globalStateRefs = /* @__PURE__ */ new Set();
        return;
      }
      let t5 = xa(e5, this._rootKey, to, this._globalState);
      if (t5.result === `error`) throw this._literalValue = `visible`, this._compiledValue = void 0, Error(t5.value.map((e6) => `${e6.key}: ${e6.message}`).join(`, `));
      this._literalValue = void 0, this._compiledValue = t5.value, this._globalStateRefs = ka(t5.value.expression);
    }
    getGlobalStateRefs() {
      return this._globalStateRefs;
    }
  };
  function ro(e5, t5, n5) {
    return new no(e5, t5, n5);
  }
  const io = { REGISTERED_PROTOCOLS: {} };
  function ao(e5) {
    return io.REGISTERED_PROTOCOLS[e5.substring(0, e5.indexOf(`://`))];
  }
  function oo(e5, t5) {
    io.REGISTERED_PROTOCOLS[e5] = t5;
  }
  function so(e5) {
    delete io.REGISTERED_PROTOCOLS[e5];
  }
  const co = `global-dispatcher`;
  var lo = class extends Error {
    constructor(e5, t5, n5, r5) {
      super(`AJAXError: ${t5} (${e5}): ${n5}`), this.status = e5, this.statusText = t5, this.url = n5, this.body = r5;
    }
  };
  function uo() {
    if (ke(self)) return self.worker?.referrer;
    if (window.location.protocol === `blob:`) try {
      return window.parent.location.href;
    } catch {
    }
    return window.location.href;
  }
  const fo = (e5) => e5.startsWith(`file:`) || uo()?.startsWith(`file:`) && !/^\w+:/.test(e5);
  async function po(e5, t5) {
    let n5 = new Request(e5.url, { method: e5.method || `GET`, body: e5.body, credentials: e5.credentials, headers: e5.headers, cache: e5.cache, referrer: uo(), referrerPolicy: e5.referrerPolicy, signal: t5.signal });
    e5.type === `json` && !n5.headers.has(`Accept`) && n5.headers.set(`Accept`, `application/json`);
    let r5;
    try {
      r5 = await fetch(n5);
    } catch (t6) {
      throw qe(t6) ? t6 : new lo(0, ce(t6).message, e5.url, new Blob());
    }
    if (!r5.ok) {
      let t6 = await r5.blob();
      throw new lo(r5.status, r5.statusText, e5.url, t6);
    }
    let i5;
    i5 = e5.type === `arrayBuffer` || e5.type === `image` ? r5.arrayBuffer() : e5.type === `json` ? r5.json() : r5.text();
    let a5 = await i5;
    return Je(t5.signal), { data: a5, cacheControl: r5.headers.get(`Cache-Control`), expires: r5.headers.get(`Expires`), etag: r5.headers.get(`ETag`) };
  }
  function mo(e5, t5) {
    return new Promise((n5, r5) => {
      let i5 = new XMLHttpRequest();
      i5.open(e5.method || `GET`, e5.url, true), (e5.type === `arrayBuffer` || e5.type === `image`) && (i5.responseType = `arraybuffer`);
      for (let t6 in e5.headers) i5.setRequestHeader(t6, e5.headers[t6]);
      e5.type === `json` && (i5.responseType = `text`, e5.headers?.Accept || i5.setRequestHeader(`Accept`, `application/json`)), i5.withCredentials = e5.credentials === `include`, i5.onerror = () => {
        r5(Error(i5.statusText));
      }, i5.onload = () => {
        if (!t5.signal.aborted) {
          if ((i5.status >= 200 && i5.status < 300 || i5.status === 0) && i5.response !== null) {
            let t6 = i5.response;
            if (e5.type === `json`) try {
              t6 = JSON.parse(i5.response);
            } catch (e6) {
              r5(e6);
              return;
            }
            n5({ data: t6, cacheControl: i5.getResponseHeader(`Cache-Control`), expires: i5.getResponseHeader(`Expires`), etag: i5.getResponseHeader(`ETag`) });
          } else {
            let t6 = new Blob([i5.response], { type: i5.getResponseHeader(`Content-Type`) });
            r5(new lo(i5.status, i5.statusText, e5.url, t6));
          }
        }
      }, t5.signal.addEventListener(`abort`, () => {
        i5.abort(), r5(new Ke(t5.signal.reason));
      }), i5.send(e5.body);
    });
  }
  const ho = async function(e5, t5) {
    if (e5.url.includes(`://`) && !/^https?:|^file:/.test(e5.url)) {
      let n5 = ao(e5.url);
      if (n5) {
        let r5 = await n5(e5, t5);
        return !r5.data && e5.type === `arrayBuffer` ? { ...r5, data: /* @__PURE__ */ new ArrayBuffer(0) } : r5;
      }
      if (ke(self) && self.worker?.actor) return self.worker.actor.sendAsync({ type: `GR`, data: e5, targetMapId: co }, t5);
    }
    if (!fo(e5.url)) {
      if (fetch && Request && AbortController && Object.hasOwn(Request.prototype, `signal`)) return po(e5, t5);
      if (ke(self) && self.worker?.actor) return self.worker.actor.sendAsync({ type: `GR`, data: e5, mustQueue: true, targetMapId: co }, t5);
    }
    return mo(e5, t5);
  }, go = (e5, t5) => ho({ ...e5, type: `json` }, t5), _o = (e5, t5) => ho({ ...e5, type: `arrayBuffer` }, t5), vo = {};
  function H(e5, t5, n5 = {}) {
    if (vo[e5]) throw Error(`${e5} is already registered.`);
    Object.defineProperty(t5, "_classRegistryKey", { value: e5, writeable: false }), vo[e5] = { klass: t5, omit: n5.omit || [], shallow: n5.shallow || [] };
  }
  H(`Object`, Object), H(`Set`, Set), H(`TransferableGridIndex`, Ye), H(`Color`, hn), H(`Error`, Error), H(`AJAXError`, lo), H(`ResolvedImage`, Tn), H(`StylePropertyFunction`, Ea), H(`StyleExpression`, _a, { omit: [`_evaluator`] }), H(`ZoomDependentExpression`, Ca), H(`ZoomConstantExpression`, Sa), H(`CompoundExpression`, Ui, { omit: [`_evaluate`] });
  for (let e5 in Hi) Hi[e5]._classRegistryKey || H(`Expression_${e5}`, Hi[e5]);
  function yo(e5) {
    return e5 && typeof ArrayBuffer < `u` && (e5 instanceof ArrayBuffer || e5.constructor?.name === `ArrayBuffer`);
  }
  function bo(e5) {
    let t5 = e5.constructor;
    return e5.$name || t5._classRegistryKey;
  }
  function xo(e5) {
    if (typeof e5 != `object` || !e5) return false;
    let t5 = bo(e5);
    return t5 && t5 !== `Object`;
  }
  function So(e5) {
    return !xo(e5) && (e5 == null || typeof e5 == `boolean` || typeof e5 == `number` || typeof e5 == `string` || e5 instanceof Boolean || e5 instanceof Number || e5 instanceof String || e5 instanceof Date || e5 instanceof RegExp || e5 instanceof Blob || e5 instanceof Error || yo(e5) || Ae(e5) || ArrayBuffer.isView(e5) || e5 instanceof ImageData);
  }
  function Co(e5, t5) {
    if (So(e5)) return (yo(e5) || Ae(e5)) && t5 && t5.push(e5), ArrayBuffer.isView(e5) && t5 && t5.push(e5.buffer), e5 instanceof ImageData && t5 && t5.push(e5.data.buffer), e5;
    if (Array.isArray(e5)) {
      let n6 = [];
      for (let r6 of e5) n6.push(Co(r6, t5));
      return n6;
    }
    if (typeof e5 != `object`) throw Error(`can't serialize object of type ${typeof e5}`);
    let n5 = bo(e5);
    if (!n5) throw Error(`can't serialize object of unregistered class ${e5.constructor.name}`);
    if (!vo[n5]) throw Error(`${n5} is not registered.`);
    let { klass: r5 } = vo[n5], i5 = r5.serialize ? r5.serialize(e5, t5) : {};
    if (!r5.serialize) {
      for (let r6 in e5) {
        if (!e5.hasOwnProperty(r6) || vo[n5].omit.includes(r6)) continue;
        let a5 = e5[r6];
        a5 !== void 0 && (i5[r6] = vo[n5].shallow.includes(r6) ? a5 : Co(a5, t5));
      }
      e5 instanceof Error && (i5.message = e5.message);
    } else if (i5 === t5?.[t5.length - 1]) throw Error(`statically serialized object won't survive transfer of $name property`);
    if (i5.$name) throw Error(`$name property is reserved for worker serialization logic.`);
    return n5 !== `Object` && (i5.$name = n5), i5;
  }
  function wo(e5) {
    if (So(e5)) return e5;
    if (Array.isArray(e5)) return e5.map(wo);
    if (typeof e5 != `object`) throw Error(`can't deserialize object of type ${typeof e5}`);
    let t5 = bo(e5) || `Object`;
    if (!vo[t5]) throw Error(`can't deserialize unregistered class ${t5}`);
    let { klass: n5 } = vo[t5];
    if (!n5) throw Error(`can't deserialize unregistered class ${t5}`);
    if (n5.deserialize) return n5.deserialize(e5);
    let r5 = Object.create(n5.prototype);
    for (let n6 of Object.keys(e5)) {
      if (n6 === `$name`) continue;
      let i5 = e5[n6];
      r5[n6] = vo[t5].shallow.includes(n6) ? i5 : wo(i5);
    }
    return r5;
  }
  var To = class {
    constructor(e5) {
      this._methodToThrottle = e5, this._triggered = false, this._channel = new MessageChannel(), this._channel.port2.onmessage = () => this._invoke();
    }
    trigger() {
      this._triggered || (this._triggered = true, this._channel?.port1.postMessage(true), setTimeout(() => this._invoke(), 0));
    }
    _invoke() {
      this._triggered && (this._triggered = false, this._methodToThrottle());
    }
    remove() {
      delete this._channel, this._methodToThrottle = () => {
      };
    }
  };
  const Eo = { once: true };
  var Do = class {
    constructor(e5, t5) {
      this.target = e5, this.mapId = t5, this.resolveRejects = {}, this.tasks = {}, this.taskQueue = [], this.abortControllers = {}, this.messageHandlers = {}, this.invoker = new To(() => this.process()), this.subscription = Le(this.target, `message`, (e6) => this.receive(e6), false), this.globalScope = ke(self) ? e5 : window;
    }
    registerMessageHandler(e5, t5) {
      this.messageHandlers[e5] = t5;
    }
    unregisterMessageHandler(e5) {
      delete this.messageHandlers[e5];
    }
    sendAsync(e5, t5) {
      return new Promise((n5, r5) => {
        let i5 = Math.round(Math.random() * 1e18).toString(36).substring(0, 10), a5 = t5 ? Le(t5.signal, `abort`, () => {
          a5?.unsubscribe(), delete this.resolveRejects[i5];
          let n6 = { id: i5, type: `<cancel>`, origin: location.origin, targetMapId: e5.targetMapId, sourceMapId: this.mapId };
          this.target.postMessage(n6), r5(new Ke(t5.signal.reason));
        }, Eo) : null;
        this.resolveRejects[i5] = { resolve: (e6) => {
          a5?.unsubscribe(), n5(e6);
        }, reject: (e6) => {
          a5?.unsubscribe(), r5(e6);
        } };
        let o5 = [], s5 = { ...e5, id: i5, sourceMapId: this.mapId, origin: location.origin, data: Co(e5.data, o5) };
        this.target.postMessage(s5, { transfer: o5 });
      });
    }
    receive(e5) {
      let t5 = e5.data, n5 = t5.id, r5 = [`file://`, `resource://android`, `null`], i5 = [t5.origin, location.origin], a5 = t5.origin === location.origin, o5 = i5.some((e6) => r5.includes(e6));
      if ((a5 || o5) && !(t5.targetMapId && this.mapId !== t5.targetMapId)) {
        if (t5.type === `<cancel>`) {
          delete this.tasks[n5];
          let e6 = this.abortControllers[n5];
          delete this.abortControllers[n5], e6 && e6.abort();
        } else ke(self) || t5.mustQueue ? (this.tasks[n5] = t5, this.taskQueue.push(n5), this.invoker.trigger()) : this.processTask(n5, t5);
      }
    }
    process() {
      if (this.taskQueue.length === 0) return;
      let e5 = this.taskQueue.shift(), t5 = this.tasks[e5];
      delete this.tasks[e5], this.taskQueue.length > 0 && this.invoker.trigger(), t5 && this.processTask(e5, t5);
    }
    async processTask(e5, t5) {
      if (t5.type === `<response>`) {
        let n6 = this.resolveRejects[e5];
        if (delete this.resolveRejects[e5], !n6) return;
        t5.error ? n6.reject(ce(wo(t5.error))) : n6.resolve(wo(t5.data));
        return;
      }
      if (!this.messageHandlers[t5.type]) {
        this.completeTask(e5, null, null);
        return;
      }
      let n5 = wo(t5.data), r5 = new AbortController();
      this.abortControllers[e5] = r5;
      try {
        let i5 = await this.messageHandlers[t5.type](t5.sourceMapId, n5, r5);
        this.completeTask(e5, null, i5);
      } catch (t6) {
        this.completeTask(e5, ce(t6));
      }
    }
    completeTask(e5, t5, n5) {
      let r5 = [];
      delete this.abortControllers[e5];
      let i5 = { id: e5, type: `<response>`, sourceMapId: this.mapId, origin: location.origin, error: t5 ? Co(t5) : null, data: Co(n5, r5) };
      this.target.postMessage(i5, { transfer: r5 });
    }
    remove() {
      this.invoker.remove(), this.subscription.unsubscribe();
    }
  }, Oo = class {
    constructor() {
      this.first = true;
    }
    update(e5, t5) {
      let n5 = Math.floor(e5);
      return this.first ? (this.first = false, this.lastIntegerZoom = n5, this.lastIntegerZoomTime = 0, this.lastZoom = e5, this.lastFloorZoom = n5, true) : (this.lastFloorZoom > n5 ? (this.lastIntegerZoom = n5 + 1, this.lastIntegerZoomTime = t5) : this.lastFloorZoom < n5 && (this.lastIntegerZoom = n5, this.lastIntegerZoomTime = t5), e5 !== this.lastZoom && (this.lastZoom = e5, this.lastFloorZoom = n5, true));
    }
  }, U = class {
    constructor(e5, t5) {
      this.zoom = e5, t5 ? (this.now = t5.now || 0, this.fadeDuration = t5.fadeDuration || 0, this.zoomHistory = t5.zoomHistory || new Oo(), this.transition = t5.transition || {}) : (this.now = 0, this.fadeDuration = 0, this.zoomHistory = new Oo(), this.transition = {});
    }
    crossFadingFactor() {
      return this.fadeDuration === 0 ? 1 : Math.min((this.now - this.zoomHistory.lastIntegerZoomTime) / this.fadeDuration, 1);
    }
    getCrossfadeParameters() {
      let e5 = this.zoom, t5 = e5 - Math.floor(e5), n5 = this.crossFadingFactor();
      return e5 > this.zoomHistory.lastIntegerZoom ? { fromScale: 2, toScale: 1, t: t5 + (1 - t5) * n5 } : { fromScale: 0.5, toScale: 1, t: 1 - (1 - n5) * t5 };
    }
  }, ko = class {
    constructor(e5, t5, n5, r5) {
      this.property = e5, this.value = t5, this.expression = Da(t5 === void 0 ? e5.specification.default : t5, n5, e5.specification, r5);
    }
    isDataDriven() {
      return this.expression.kind === `source` || this.expression.kind === `composite`;
    }
    getGlobalStateRefs() {
      return this.expression.globalStateRefs || /* @__PURE__ */ new Set();
    }
    readsGlobalState(e5) {
      let t5 = this.getGlobalStateRefs();
      return e5.some((e6) => t5.has(e6));
    }
    possiblyEvaluate(e5, t5, n5) {
      return this.property.possiblyEvaluate(this, e5, t5, n5);
    }
  }, Ao = class {
    constructor(e5, t5, n5) {
      this.property = e5, this.value = new ko(e5, void 0, t5, n5);
    }
    transitioned(e5, t5) {
      return t5.value === this.value ? t5 : new Mo(this.property, this.value, t5, { ...e5.transition, ...this.transition }, e5.now);
    }
    untransitioned() {
      return new Mo(this.property, this.value, null, {}, 0);
    }
  }, jo = class {
    constructor(e5, t5, n5) {
      this._properties = e5, this._values = Object.create(e5.defaultTransitionablePropertyValues), this._globalState = n5, this._rootKey = t5;
    }
    _propertyRootKey(e5) {
      return `${this._rootKey}.${String(e5)}`;
    }
    hasProperty(e5) {
      return e5 in this._properties.defaultTransitionablePropertyValues;
    }
    getValue(e5) {
      return Te(this._values[e5].value.value);
    }
    setValue(e5, t5) {
      Object.hasOwn(this._values, e5) || (this._values[e5] = new Ao(this._values[e5].property, this._propertyRootKey(e5), this._globalState)), this._values[e5].value = new ko(this._values[e5].property, t5 === null ? void 0 : Te(t5), this._propertyRootKey(e5), this._globalState);
    }
    setValues(e5) {
      for (let t5 in e5) {
        let n5 = e5[t5];
        t5.endsWith(`-transition`) ? this.setTransition(t5.slice(0, -11), n5) : we(this._values[t5].value.value, n5) || this.setValue(t5, n5);
      }
    }
    getTransition(e5) {
      return Te(this._values[e5].transition);
    }
    setTransition(e5, t5) {
      Object.hasOwn(this._values, e5) || (this._values[e5] = new Ao(this._values[e5].property, this._propertyRootKey(e5), this._globalState)), this._values[e5].transition = Te(t5) || void 0;
    }
    retainPriorGlobalState(e5, t5, n5) {
      for (let r5 of Object.keys(n5._values)) for (let i5 = n5._values[r5]; i5; i5 = i5.prior) {
        let { value: n6 } = i5;
        n6.property.specification.transition && !n6.isDataDriven() && n6.expression._globalState === this._globalState && n6.readsGlobalState(e5) && (i5.value = new ko(n6.property, n6.value, this._propertyRootKey(r5), t5));
      }
    }
    applyGlobalStateChange(e5, t5, n5, r5) {
      this.retainPriorGlobalState(e5, t5, n5);
      let i5 = false;
      for (let t6 of Object.keys(this._values)) {
        let { value: n6 } = this._values[t6];
        n6.readsGlobalState(e5) && (this.setValue(t6, n6.value), i5 = true);
      }
      return i5 ? this.transitioned(r5, n5) : n5;
    }
    serialize() {
      let e5 = {};
      for (let t5 of Object.keys(this._values)) {
        let n5 = this.getValue(t5);
        n5 !== void 0 && (e5[t5] = n5);
        let r5 = this.getTransition(t5);
        r5 !== void 0 && (e5[`${t5}-transition`] = r5);
      }
      return e5;
    }
    transitioned(e5, t5) {
      let n5 = new No(this._properties);
      for (let r5 of Object.keys(this._values)) n5._values[r5] = this._values[r5].transitioned(e5, t5._values[r5]);
      return n5;
    }
    untransitioned() {
      let e5 = new No(this._properties);
      for (let t5 of Object.keys(this._values)) e5._values[t5] = this._values[t5].untransitioned();
      return e5;
    }
  }, Mo = class {
    constructor(e5, t5, n5, r5, i5) {
      this.property = e5, this.value = t5, this.begin = i5 + r5.delay || 0, this.end = this.begin + r5.duration || 0, e5.specification.transition && (r5.delay || r5.duration) && (this.prior = n5);
    }
    possiblyEvaluate(e5, t5, n5) {
      let r5 = e5.now || 0, i5 = this.value.possiblyEvaluate(e5, t5, n5), a5 = this.prior;
      if (!a5) return i5;
      if (r5 > this.end || this.value.isDataDriven()) return this.prior = null, i5;
      if (r5 < this.begin) return a5.possiblyEvaluate(e5, t5, n5);
      {
        let o5 = (r5 - this.begin) / (this.end - this.begin);
        return this.property.interpolate(a5.possiblyEvaluate(e5, t5, n5), i5, ve(o5));
      }
    }
  }, No = class {
    constructor(e5) {
      this._properties = e5, this._values = Object.create(e5.defaultTransitioningPropertyValues);
    }
    possiblyEvaluate(e5, t5, n5) {
      let r5 = new Io(this._properties);
      for (let i5 of Object.keys(this._values)) r5._values[i5] = this._values[i5].possiblyEvaluate(e5, t5, n5);
      return r5;
    }
    hasTransition() {
      for (let e5 of Object.keys(this._values)) if (this._values[e5].prior) return true;
      return false;
    }
  }, Po = class {
    constructor(e5, t5, n5) {
      this._properties = e5, this._values = Object.create(e5.defaultPropertyValues), this._globalState = n5, this._rootKey = t5;
    }
    _propertyRootKey(e5) {
      return `${this._rootKey}.${String(e5)}`;
    }
    hasValue(e5) {
      return this._values[e5].value !== void 0;
    }
    hasProperty(e5) {
      return e5 in this._properties.defaultPropertyValues;
    }
    getValue(e5) {
      return Te(this._values[e5].value);
    }
    setValue(e5, t5) {
      this._values[e5] = new ko(this._values[e5].property, t5 === null ? void 0 : Te(t5), this._propertyRootKey(e5), this._globalState);
    }
    serialize() {
      let e5 = {};
      for (let t5 of Object.keys(this._values)) {
        let n5 = this.getValue(t5);
        n5 !== void 0 && (e5[t5] = n5);
      }
      return e5;
    }
    possiblyEvaluate(e5, t5, n5) {
      let r5 = new Io(this._properties);
      for (let i5 of Object.keys(this._values)) r5._values[i5] = this._values[i5].possiblyEvaluate(e5, t5, n5);
      return r5;
    }
  }, Fo = class {
    constructor(e5, t5, n5) {
      this.property = e5, this.value = t5, this.parameters = n5;
    }
    isConstant() {
      return this.value.kind === `constant`;
    }
    constantOr(e5) {
      return this.value.kind === `constant` ? this.value.value : e5;
    }
    evaluate(e5, t5, n5, r5) {
      return this.property.evaluate(this.value, this.parameters, e5, t5, n5, r5);
    }
  }, Io = class {
    constructor(e5) {
      this._properties = e5, this._values = Object.create(e5.defaultPossiblyEvaluatedValues);
    }
    get(e5) {
      return this._values[e5];
    }
  };
  function Lo(e5) {
    if (Array.isArray(e5)) return e5.length;
    let t5 = e5?.values;
    return Array.isArray(t5) ? t5.length : void 0;
  }
  function Ro(e5, t5) {
    let n5 = Lo(e5), r5 = Lo(t5);
    return n5 !== void 0 && r5 !== void 0 && n5 !== r5;
  }
  var W = class {
    constructor(e5, t5) {
      this.specification = e5, this.name = t5;
    }
    possiblyEvaluate(e5, t5) {
      if (e5.isDataDriven()) throw Error(`Value should not be data driven`);
      return e5.expression.evaluate(t5);
    }
    interpolate(e5, t5, n5) {
      if (Ro(e5, t5)) return De(`Property "${this.name}" is trying to interpolate arrays of different lengths. Rendering may 'jump'.`), t5;
      let r5 = this.specification.type, i5 = tr[r5];
      return i5 ? i5(e5, t5, n5) : e5;
    }
  }, G = class {
    constructor(e5, t5, n5) {
      this.specification = e5, this.name = t5, this.overrides = n5;
    }
    possiblyEvaluate(e5, t5, n5, r5) {
      return e5.expression.kind === `constant` || e5.expression.kind === `camera` ? new Fo(this, { kind: `constant`, value: e5.expression.evaluate(t5, null, {}, n5, r5) }, t5) : new Fo(this, e5.expression, t5);
    }
    interpolate(e5, t5, n5) {
      if (e5.value.kind !== `constant` || t5.value.kind !== `constant`) return e5;
      if (e5.value.value === void 0 || t5.value.value === void 0) return new Fo(this, { kind: `constant`, value: void 0 }, e5.parameters);
      if (Ro(e5.value.value, t5.value.value)) return De(`Property "${this.name}" is trying to interpolate arrays of different lengths. Rendering may 'jump'.`), t5;
      let r5 = this.specification.type, i5 = tr[r5];
      if (i5) {
        let r6 = i5(e5.value.value, t5.value.value, n5);
        return new Fo(this, { kind: `constant`, value: r6 }, e5.parameters);
      }
      return e5;
    }
    evaluate(e5, t5, n5, r5, i5, a5) {
      return e5.kind === `constant` ? e5.value : e5.evaluate(t5, n5, r5, i5, a5);
    }
  }, zo = class extends G {
    possiblyEvaluate(e5, t5, n5, r5) {
      if (e5.value === void 0) return new Fo(this, { kind: `constant`, value: void 0 }, t5);
      if (e5.expression.kind === `constant`) {
        let i5 = e5.expression.evaluate(t5, null, {}, n5, r5), a5 = e5.property.specification.type === `resolvedImage` && typeof i5 != `string` ? i5.name : i5, o5 = this._calculate(a5, a5, a5, t5);
        return new Fo(this, { kind: `constant`, value: o5 }, t5);
      }
      if (e5.expression.kind === `camera`) {
        let n6 = this._calculate(e5.expression.evaluate({ zoom: t5.zoom - 1 }), e5.expression.evaluate({ zoom: t5.zoom }), e5.expression.evaluate({ zoom: t5.zoom + 1 }), t5);
        return new Fo(this, { kind: `constant`, value: n6 }, t5);
      }
      return new Fo(this, e5.expression, t5);
    }
    evaluate(e5, t5, n5, r5, i5, a5) {
      if (e5.kind === `source`) {
        let o5 = e5.evaluate(t5, n5, r5, i5, a5);
        return this._calculate(o5, o5, o5, t5);
      }
      return e5.kind === `composite` ? this._calculate(e5.evaluate({ zoom: Math.floor(t5.zoom) - 1 }, n5, r5), e5.evaluate({ zoom: Math.floor(t5.zoom) }, n5, r5), e5.evaluate({ zoom: Math.floor(t5.zoom) + 1 }, n5, r5), t5) : e5.value;
    }
    _calculate(e5, t5, n5, r5) {
      return r5.zoom > r5.zoomHistory.lastIntegerZoom ? { from: e5, to: t5 } : { from: n5, to: t5 };
    }
    interpolate(e5) {
      return e5;
    }
  }, Bo = class {
    constructor(e5, t5) {
      this.specification = e5, this.name = t5;
    }
    possiblyEvaluate(e5, t5, n5, r5) {
      if (e5.value !== void 0) {
        if (e5.expression.kind === `constant`) {
          let i5 = e5.expression.evaluate(t5, null, {}, n5, r5);
          return this._calculate(i5, i5, i5, t5);
        }
        return this._calculate(e5.expression.evaluate(new U(Math.floor(t5.zoom - 1), t5)), e5.expression.evaluate(new U(Math.floor(t5.zoom), t5)), e5.expression.evaluate(new U(Math.floor(t5.zoom + 1), t5)), t5);
      }
    }
    _calculate(e5, t5, n5, r5) {
      return r5.zoom > r5.zoomHistory.lastIntegerZoom ? { from: e5, to: t5 } : { from: n5, to: t5 };
    }
    interpolate(e5) {
      return e5;
    }
  }, Vo = class {
    constructor(e5, t5) {
      this.specification = e5, this.name = t5;
    }
    possiblyEvaluate(e5, t5, n5, r5) {
      return !!e5.expression.evaluate(t5, null, {}, n5, r5);
    }
    interpolate() {
      return false;
    }
  }, Ho = class {
    constructor(e5) {
      this.properties = e5, this.defaultPropertyValues = {}, this.defaultTransitionablePropertyValues = {}, this.defaultTransitioningPropertyValues = {}, this.defaultPossiblyEvaluatedValues = {}, this.overridableProperties = [];
      for (let t5 in e5) {
        let n5 = e5[t5];
        n5.specification.overridable && this.overridableProperties.push(t5);
        let r5 = this.defaultPropertyValues[t5] = new ko(n5, void 0, n5.name, void 0), i5 = this.defaultTransitionablePropertyValues[t5] = new Ao(n5, n5.name, void 0);
        this.defaultTransitioningPropertyValues[t5] = i5.untransitioned(), this.defaultPossiblyEvaluatedValues[t5] = r5.possiblyEvaluate({});
      }
    }
  };
  H(`DataDrivenProperty`, G), H(`DataConstantProperty`, W), H(`CrossFadedDataDrivenProperty`, zo), H(`CrossFadedProperty`, Bo), H(`ColorRampProperty`, Vo);
  const Uo = ` is a PAINT property not a LAYOUT property. Use get/setPaintProperty instead?`, Wo = ` is a LAYOUT property not a PAINT property. Use get/setLayoutProperty instead?`;
  var Go = class extends We {
    constructor(e5, t5, n5) {
      if (super(), this.id = e5.id, this.type = e5.type, this._globalState = n5, this._featureFilter = { filter: () => true, needGeometry: false, needCamera: false, getGlobalStateRefs: () => /* @__PURE__ */ new Set() }, this._visibilityExpression = ro(this.visibility, `layers[${this.id}].layout.visibility`, n5), e5.type !== `custom` && (this.metadata = e5.metadata, this.minzoom = e5.minzoom, this.maxzoom = e5.maxzoom, e5.type !== `background` && (this.source = e5.source, this.sourceLayer = e5[`source-layer`], this.filter = e5.filter, this._featureFilter = Ua(e5.filter, `layers[${this.id}].filter`, n5)), t5.layout && (this._unevaluatedLayout = new Po(t5.layout, `layers[${this.id}].layout`, n5)), t5.paint)) {
        this._transitionablePaint = new jo(t5.paint, `layers[${this.id}].paint`, n5);
        for (let t6 in e5.paint) this.setPaintProperty(t6, e5.paint[t6]);
        for (let t6 in e5.layout) this.setLayoutProperty(t6, e5.layout[t6]);
        this._transitioningPaint = this._transitionablePaint.untransitioned(), this.paint = new Io(t5.paint);
      }
    }
    setFilter(e5) {
      this.filter = e5, this._featureFilter = Ua(e5, `layers[${this.id}].filter`, this._globalState);
    }
    getCrossfadeParameters() {
      return this._crossfadeParameters;
    }
    getLayoutProperty(e5) {
      if (e5 === `visibility`) return this.visibility;
      if (this._transitionablePaint?.hasProperty(e5)) throw Error(e5 + Uo);
      if (!this._unevaluatedLayout) throw Error(`Cannot get layout property "${e5}" on layer type "${this.type}" which has no layout properties.`);
      return this._unevaluatedLayout.getValue(e5);
    }
    getLayoutAffectingGlobalStateRefs() {
      let e5 = /* @__PURE__ */ new Set();
      for (let t5 of this._visibilityExpression.getGlobalStateRefs()) e5.add(t5);
      if (this._unevaluatedLayout) for (let t5 in this._unevaluatedLayout._values) {
        let n5 = this._unevaluatedLayout._values[t5];
        for (let t6 of n5.getGlobalStateRefs()) e5.add(t6);
      }
      for (let t5 of this._featureFilter.getGlobalStateRefs()) e5.add(t5);
      return e5;
    }
    getPaintAffectingGlobalStateRefs() {
      let e5 = new globalThis.Map();
      if (this._transitionablePaint) for (let t5 in this._transitionablePaint._values) {
        let n5 = this._transitionablePaint._values[t5].value;
        for (let r5 of n5.getGlobalStateRefs()) {
          let i5 = e5.get(r5) ?? [];
          i5.push({ name: t5, value: n5.value }), e5.set(r5, i5);
        }
      }
      return e5;
    }
    getVisibilityAffectingGlobalStateRefs() {
      return this._visibilityExpression.getGlobalStateRefs();
    }
    setLayoutProperty(e5, t5) {
      e5 === `visibility` ? (this.visibility = t5, this._visibilityExpression.setValue(t5), this.recalculateVisibility()) : this._transitionablePaint?.hasProperty(e5) ? this.fire(new Ue(/* @__PURE__ */ Error(e5 + Uo))) : this._unevaluatedLayout.setValue(e5, t5);
    }
    getPaintProperty(e5) {
      if (e5.endsWith(`-transition`)) {
        let t5 = e5.slice(0, -11);
        if (t5 === `visibility` || this._unevaluatedLayout?.hasProperty(t5)) throw Error(e5 + Wo);
        return this._transitionablePaint.getTransition(t5);
      }
      if (e5 === `visibility` || this._unevaluatedLayout?.hasProperty(e5)) throw Error(e5 + Wo);
      return this._transitionablePaint.getValue(e5);
    }
    setPaintProperty(e5, t5) {
      if (e5 === `visibility` || this._unevaluatedLayout?.hasProperty(e5)) return this.fire(new Ue(/* @__PURE__ */ Error(e5 + Wo))), false;
      if (e5.endsWith(`-transition`)) return this._transitionablePaint.setTransition(e5.slice(0, -11), t5 || void 0), false;
      {
        let n5 = this._transitionablePaint._values[e5], r5 = n5.property.specification[`property-type`] === `cross-faded-data-driven`, i5 = n5.value.isDataDriven(), a5 = n5.value;
        this._transitionablePaint.setValue(e5, t5), this._handleSpecialPaintPropertyUpdate(e5);
        let o5 = this._transitionablePaint._values[e5].value;
        return o5.isDataDriven() || i5 || r5 || this._paintPropertyRequiresRelayout(e5, a5, o5);
      }
    }
    _handleSpecialPaintPropertyUpdate(e5) {
    }
    _paintPropertyRequiresRelayout(e5, t5, n5) {
      return false;
    }
    isHidden(e5 = this.minzoom, t5 = false) {
      return this.minzoom && e5 < (t5 ? Math.floor(this.minzoom) : this.minzoom) || this.maxzoom && e5 >= this.maxzoom ? true : this._evaluatedVisibility === `none`;
    }
    updateTransitions(e5) {
      this._transitioningPaint = this._transitionablePaint.transitioned(e5, this._transitioningPaint);
    }
    retainPriorGlobalState(e5, t5) {
      this._transitionablePaint?.retainPriorGlobalState(e5, t5, this._transitioningPaint);
    }
    hasTransition() {
      return this._transitioningPaint.hasTransition();
    }
    recalculateVisibility() {
      this._evaluatedVisibility = this._visibilityExpression.evaluate();
    }
    recalculate(e5, t5) {
      e5.getCrossfadeParameters && (this._crossfadeParameters = e5.getCrossfadeParameters()), this._unevaluatedLayout && (this.layout = this._unevaluatedLayout.possiblyEvaluate(e5, void 0, t5)), this.paint = this._transitioningPaint.possiblyEvaluate(e5, void 0, t5);
    }
    serialize() {
      let e5 = { id: this.id, type: this.type, source: this.source, "source-layer": this.sourceLayer, metadata: this.metadata, minzoom: this.minzoom, maxzoom: this.maxzoom, filter: this.filter, layout: this._unevaluatedLayout?.serialize(), paint: this._transitionablePaint?.serialize() };
      return this.visibility && (e5.layout ||= {}, e5.layout.visibility = this.visibility), Ce(e5, (e6, t5) => e6 !== void 0 && !(t5 === `layout` && !Object.keys(e6).length) && !(t5 === `paint` && !Object.keys(e6).length));
    }
    is3D() {
      return false;
    }
    isTileClipped() {
      return false;
    }
    hasOffscreenPass() {
      return false;
    }
    resize() {
    }
    isStateDependent() {
      for (let e5 in this.paint._values) {
        let t5 = this.paint.get(e5);
        if (t5 instanceof Fo && na(t5.property.specification) && (t5.value.kind === `source` || t5.value.kind === `composite`) && t5.value.isStateDependent) return true;
      }
      return false;
    }
  };
  const Ko = { Int8: Int8Array, Uint8: Uint8Array, Int16: Int16Array, Uint16: Uint16Array, Int32: Int32Array, Uint32: Uint32Array, Float32: Float32Array };
  var qo = class {
    constructor(e5, t5) {
      this._structArray = e5, this._pos1 = t5 * this.size, this._pos2 = this._pos1 / 2, this._pos4 = this._pos1 / 4, this._pos8 = this._pos1 / 8;
    }
  }, K = class {
    constructor() {
      this.isTransferred = false, this.capacity = -1, this.resize(0);
    }
    static serialize(e5, t5) {
      return e5._trim(), t5 && (e5.isTransferred = true, t5.push(e5.arrayBuffer)), { length: e5.length, arrayBuffer: e5.arrayBuffer };
    }
    static deserialize(e5) {
      let t5 = Object.create(this.prototype);
      return t5.arrayBuffer = e5.arrayBuffer, t5.length = e5.length, t5.capacity = e5.arrayBuffer.byteLength / t5.bytesPerElement, t5._refreshViews(), t5;
    }
    _trim() {
      this.length !== this.capacity && (this.capacity = this.length, this.arrayBuffer = this.arrayBuffer.slice(0, this.length * this.bytesPerElement), this._refreshViews());
    }
    clear() {
      this.length = 0;
    }
    resize(e5) {
      this.reserve(e5), this.length = e5;
    }
    reserve(e5) {
      if (e5 > this.capacity) {
        this.capacity = Math.max(e5, Math.floor(this.capacity * 5), 128), this.arrayBuffer = new ArrayBuffer(this.capacity * this.bytesPerElement);
        let t5 = this.uint8;
        this._refreshViews(), t5 && this.uint8.set(t5);
      }
    }
    _refreshViews() {
      throw Error(`_refreshViews() must be implemented by each concrete StructArray layout`);
    }
    freeBufferAfterUpload() {
      this.arrayBuffer = /* @__PURE__ */ new ArrayBuffer(0), this._refreshViews();
    }
  };
  function Jo(e5, t5 = 1) {
    let n5 = 0, r5 = 0;
    return { members: e5.map((e6) => {
      let i5 = Yo(e6.type), a5 = n5 = Xo(n5, Math.max(t5, i5)), o5 = e6.components || 1;
      return r5 = Math.max(r5, i5), n5 += i5 * o5, { name: e6.name, type: e6.type, components: o5, offset: a5 };
    }), size: Xo(n5, Math.max(r5, t5)), alignment: t5 };
  }
  function Yo(e5) {
    return Ko[e5].BYTES_PER_ELEMENT;
  }
  function Xo(e5, t5) {
    return Math.ceil(e5 / t5) * t5;
  }
  var Zo = class extends K {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.int16 = new Int16Array(this.arrayBuffer);
    }
    emplaceBack(e5, t5) {
      let n5 = this.length;
      return this.resize(n5 + 1), this.emplace(n5, e5, t5);
    }
    emplace(e5, t5, n5) {
      let r5 = e5 * 2;
      return this.int16[r5 + 0] = t5, this.int16[r5 + 1] = n5, e5;
    }
  };
  Zo.prototype.bytesPerElement = 4, H(`StructArrayLayout2i4`, Zo);
  var Qo = class extends K {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.int16 = new Int16Array(this.arrayBuffer);
    }
    emplaceBack(e5, t5, n5) {
      let r5 = this.length;
      return this.resize(r5 + 1), this.emplace(r5, e5, t5, n5);
    }
    emplace(e5, t5, n5, r5) {
      let i5 = e5 * 3;
      return this.int16[i5 + 0] = t5, this.int16[i5 + 1] = n5, this.int16[i5 + 2] = r5, e5;
    }
  };
  Qo.prototype.bytesPerElement = 6, H(`StructArrayLayout3i6`, Qo);
  var $o = class extends K {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.int16 = new Int16Array(this.arrayBuffer);
    }
    emplaceBack(e5, t5, n5, r5) {
      let i5 = this.length;
      return this.resize(i5 + 1), this.emplace(i5, e5, t5, n5, r5);
    }
    emplace(e5, t5, n5, r5, i5) {
      let a5 = e5 * 4;
      return this.int16[a5 + 0] = t5, this.int16[a5 + 1] = n5, this.int16[a5 + 2] = r5, this.int16[a5 + 3] = i5, e5;
    }
  };
  $o.prototype.bytesPerElement = 8, H(`StructArrayLayout4i8`, $o);
  var es = class extends K {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.int16 = new Int16Array(this.arrayBuffer);
    }
    emplaceBack(e5, t5, n5, r5, i5, a5) {
      let o5 = this.length;
      return this.resize(o5 + 1), this.emplace(o5, e5, t5, n5, r5, i5, a5);
    }
    emplace(e5, t5, n5, r5, i5, a5, o5) {
      let s5 = e5 * 6;
      return this.int16[s5 + 0] = t5, this.int16[s5 + 1] = n5, this.int16[s5 + 2] = r5, this.int16[s5 + 3] = i5, this.int16[s5 + 4] = a5, this.int16[s5 + 5] = o5, e5;
    }
  };
  es.prototype.bytesPerElement = 12, H(`StructArrayLayout2i4i12`, es);
  var ts = class extends K {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.int16 = new Int16Array(this.arrayBuffer), this.int8 = new Int8Array(this.arrayBuffer);
    }
    emplaceBack(e5, t5, n5, r5, i5, a5, o5, s5) {
      let c5 = this.length;
      return this.resize(c5 + 1), this.emplace(c5, e5, t5, n5, r5, i5, a5, o5, s5);
    }
    emplace(e5, t5, n5, r5, i5, a5, o5, s5, c5) {
      let l5 = e5 * 5, u = e5 * 10;
      return this.int16[l5 + 0] = t5, this.int16[l5 + 1] = n5, this.uint8[u + 4] = r5, this.uint8[u + 5] = i5, this.uint8[u + 6] = a5, this.uint8[u + 7] = o5, this.int8[u + 8] = s5, this.int8[u + 9] = c5, e5;
    }
  };
  ts.prototype.bytesPerElement = 10, H(`StructArrayLayout2i4ub2b10`, ts);
  var ns = class extends K {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.float32 = new Float32Array(this.arrayBuffer);
    }
    emplaceBack(e5, t5) {
      let n5 = this.length;
      return this.resize(n5 + 1), this.emplace(n5, e5, t5);
    }
    emplace(e5, t5, n5) {
      let r5 = e5 * 2;
      return this.float32[r5 + 0] = t5, this.float32[r5 + 1] = n5, e5;
    }
  };
  ns.prototype.bytesPerElement = 8, H(`StructArrayLayout2f8`, ns);
  var rs = class extends K {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.float32 = new Float32Array(this.arrayBuffer);
    }
    emplaceBack(e5) {
      let t5 = this.length;
      return this.resize(t5 + 1), this.emplace(t5, e5);
    }
    emplace(e5, t5) {
      let n5 = +e5;
      return this.float32[n5 + 0] = t5, e5;
    }
  };
  rs.prototype.bytesPerElement = 4, H(`StructArrayLayout1f4`, rs);
  var is = class extends K {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.uint16 = new Uint16Array(this.arrayBuffer);
    }
    emplaceBack(e5, t5, n5, r5, i5, a5, o5, s5, c5, l5) {
      let u = this.length;
      return this.resize(u + 1), this.emplace(u, e5, t5, n5, r5, i5, a5, o5, s5, c5, l5);
    }
    emplace(e5, t5, n5, r5, i5, a5, o5, s5, c5, l5, u) {
      let d5 = e5 * 10;
      return this.uint16[d5 + 0] = t5, this.uint16[d5 + 1] = n5, this.uint16[d5 + 2] = r5, this.uint16[d5 + 3] = i5, this.uint16[d5 + 4] = a5, this.uint16[d5 + 5] = o5, this.uint16[d5 + 6] = s5, this.uint16[d5 + 7] = c5, this.uint16[d5 + 8] = l5, this.uint16[d5 + 9] = u, e5;
    }
  };
  is.prototype.bytesPerElement = 20, H(`StructArrayLayout10ui20`, is);
  var as = class extends K {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.uint16 = new Uint16Array(this.arrayBuffer);
    }
    emplaceBack(e5, t5, n5, r5, i5, a5, o5, s5) {
      let c5 = this.length;
      return this.resize(c5 + 1), this.emplace(c5, e5, t5, n5, r5, i5, a5, o5, s5);
    }
    emplace(e5, t5, n5, r5, i5, a5, o5, s5, c5) {
      let l5 = e5 * 8;
      return this.uint16[l5 + 0] = t5, this.uint16[l5 + 1] = n5, this.uint16[l5 + 2] = r5, this.uint16[l5 + 3] = i5, this.uint16[l5 + 4] = a5, this.uint16[l5 + 5] = o5, this.uint16[l5 + 6] = s5, this.uint16[l5 + 7] = c5, e5;
    }
  };
  as.prototype.bytesPerElement = 16, H(`StructArrayLayout8ui16`, as);
  var os = class extends K {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.int16 = new Int16Array(this.arrayBuffer), this.uint16 = new Uint16Array(this.arrayBuffer), this.float32 = new Float32Array(this.arrayBuffer);
    }
    emplaceBack(e5, t5, n5, r5, i5, a5, o5, s5, c5, l5, u, d5, f5) {
      let p3 = this.length;
      return this.resize(p3 + 1), this.emplace(p3, e5, t5, n5, r5, i5, a5, o5, s5, c5, l5, u, d5, f5);
    }
    emplace(e5, t5, n5, r5, i5, a5, o5, s5, c5, l5, u, d5, f5, p3) {
      let m3 = e5 * 14, h3 = e5 * 7;
      return this.int16[m3 + 0] = t5, this.int16[m3 + 1] = n5, this.int16[m3 + 2] = r5, this.int16[m3 + 3] = i5, this.uint16[m3 + 4] = a5, this.uint16[m3 + 5] = o5, this.uint16[m3 + 6] = s5, this.uint16[m3 + 7] = c5, this.int16[m3 + 8] = l5, this.int16[m3 + 9] = u, this.int16[m3 + 10] = d5, this.int16[m3 + 11] = f5, this.float32[h3 + 6] = p3, e5;
    }
  };
  os.prototype.bytesPerElement = 28, H(`StructArrayLayout4i4ui4i1f28`, os);
  var ss = class extends K {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.float32 = new Float32Array(this.arrayBuffer);
    }
    emplaceBack(e5, t5, n5) {
      let r5 = this.length;
      return this.resize(r5 + 1), this.emplace(r5, e5, t5, n5);
    }
    emplace(e5, t5, n5, r5) {
      let i5 = e5 * 3;
      return this.float32[i5 + 0] = t5, this.float32[i5 + 1] = n5, this.float32[i5 + 2] = r5, e5;
    }
  };
  ss.prototype.bytesPerElement = 12, H(`StructArrayLayout3f12`, ss);
  var cs = class extends K {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.uint32 = new Uint32Array(this.arrayBuffer);
    }
    emplaceBack(e5) {
      let t5 = this.length;
      return this.resize(t5 + 1), this.emplace(t5, e5);
    }
    emplace(e5, t5) {
      let n5 = +e5;
      return this.uint32[n5 + 0] = t5, e5;
    }
  };
  cs.prototype.bytesPerElement = 4, H(`StructArrayLayout1ul4`, cs);
  var ls = class extends K {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.int16 = new Int16Array(this.arrayBuffer), this.uint32 = new Uint32Array(this.arrayBuffer), this.uint16 = new Uint16Array(this.arrayBuffer);
    }
    emplaceBack(e5, t5, n5, r5, i5, a5, o5, s5, c5) {
      let l5 = this.length;
      return this.resize(l5 + 1), this.emplace(l5, e5, t5, n5, r5, i5, a5, o5, s5, c5);
    }
    emplace(e5, t5, n5, r5, i5, a5, o5, s5, c5, l5) {
      let u = e5 * 10, d5 = e5 * 5;
      return this.int16[u + 0] = t5, this.int16[u + 1] = n5, this.int16[u + 2] = r5, this.int16[u + 3] = i5, this.int16[u + 4] = a5, this.int16[u + 5] = o5, this.uint32[d5 + 3] = s5, this.uint16[u + 8] = c5, this.uint16[u + 9] = l5, e5;
    }
  };
  ls.prototype.bytesPerElement = 20, H(`StructArrayLayout6i1ul2ui20`, ls);
  var us = class extends K {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.int16 = new Int16Array(this.arrayBuffer);
    }
    emplaceBack(e5, t5, n5, r5, i5, a5) {
      let o5 = this.length;
      return this.resize(o5 + 1), this.emplace(o5, e5, t5, n5, r5, i5, a5);
    }
    emplace(e5, t5, n5, r5, i5, a5, o5) {
      let s5 = e5 * 6;
      return this.int16[s5 + 0] = t5, this.int16[s5 + 1] = n5, this.int16[s5 + 2] = r5, this.int16[s5 + 3] = i5, this.int16[s5 + 4] = a5, this.int16[s5 + 5] = o5, e5;
    }
  };
  us.prototype.bytesPerElement = 12, H(`StructArrayLayout2i2i2i12`, us);
  var ds = class extends K {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.float32 = new Float32Array(this.arrayBuffer), this.int16 = new Int16Array(this.arrayBuffer);
    }
    emplaceBack(e5, t5, n5, r5, i5) {
      let a5 = this.length;
      return this.resize(a5 + 1), this.emplace(a5, e5, t5, n5, r5, i5);
    }
    emplace(e5, t5, n5, r5, i5, a5) {
      let o5 = e5 * 4, s5 = e5 * 8;
      return this.float32[o5 + 0] = t5, this.float32[o5 + 1] = n5, this.float32[o5 + 2] = r5, this.int16[s5 + 6] = i5, this.int16[s5 + 7] = a5, e5;
    }
  };
  ds.prototype.bytesPerElement = 16, H(`StructArrayLayout2f1f2i16`, ds);
  var fs = class extends K {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.float32 = new Float32Array(this.arrayBuffer), this.int16 = new Int16Array(this.arrayBuffer);
    }
    emplaceBack(e5, t5, n5, r5, i5, a5) {
      let o5 = this.length;
      return this.resize(o5 + 1), this.emplace(o5, e5, t5, n5, r5, i5, a5);
    }
    emplace(e5, t5, n5, r5, i5, a5, o5) {
      let s5 = e5 * 16, c5 = e5 * 4, l5 = e5 * 8;
      return this.uint8[s5 + 0] = t5, this.uint8[s5 + 1] = n5, this.float32[c5 + 1] = r5, this.float32[c5 + 2] = i5, this.int16[l5 + 6] = a5, this.int16[l5 + 7] = o5, e5;
    }
  };
  fs.prototype.bytesPerElement = 16, H(`StructArrayLayout2ub2f2i16`, fs);
  var ps = class extends K {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.uint16 = new Uint16Array(this.arrayBuffer);
    }
    emplaceBack(e5, t5, n5) {
      let r5 = this.length;
      return this.resize(r5 + 1), this.emplace(r5, e5, t5, n5);
    }
    emplace(e5, t5, n5, r5) {
      let i5 = e5 * 3;
      return this.uint16[i5 + 0] = t5, this.uint16[i5 + 1] = n5, this.uint16[i5 + 2] = r5, e5;
    }
  };
  ps.prototype.bytesPerElement = 6, H(`StructArrayLayout3ui6`, ps);
  var ms = class extends K {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.int16 = new Int16Array(this.arrayBuffer), this.uint32 = new Uint32Array(this.arrayBuffer), this.uint16 = new Uint16Array(this.arrayBuffer), this.float32 = new Float32Array(this.arrayBuffer);
    }
    emplaceBack(e5, t5, n5, r5, i5, a5, o5, s5, c5, l5, u, d5, f5, p3, m3, h3, g3, _3) {
      let v3 = this.length;
      return this.resize(v3 + 1), this.emplace(v3, e5, t5, n5, r5, i5, a5, o5, s5, c5, l5, u, d5, f5, p3, m3, h3, g3, _3);
    }
    emplace(e5, t5, n5, r5, i5, a5, o5, s5, c5, l5, u, d5, f5, p3, m3, h3, g3, _3, v3) {
      let y3 = e5 * 28, b3 = e5 * 14, x3 = e5 * 56;
      return this.int16[y3 + 0] = t5, this.int16[y3 + 1] = n5, this.uint32[b3 + 1] = r5, this.uint16[y3 + 4] = i5, this.uint32[b3 + 3] = a5, this.uint32[b3 + 4] = o5, this.uint32[b3 + 5] = s5, this.uint16[y3 + 12] = c5, this.uint16[y3 + 13] = l5, this.uint16[y3 + 14] = u, this.float32[b3 + 8] = d5, this.float32[b3 + 9] = f5, this.uint8[x3 + 40] = p3, this.uint8[x3 + 41] = m3, this.uint8[x3 + 42] = h3, this.uint32[b3 + 11] = g3, this.int16[y3 + 24] = _3, this.float32[b3 + 13] = v3, e5;
    }
  };
  ms.prototype.bytesPerElement = 56, H(`StructArrayLayout2i1ul1ui3ul3ui2f3ub1ul1i1f56`, ms);
  var hs = class extends K {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.int16 = new Int16Array(this.arrayBuffer), this.uint16 = new Uint16Array(this.arrayBuffer), this.uint32 = new Uint32Array(this.arrayBuffer), this.float32 = new Float32Array(this.arrayBuffer);
    }
    emplaceBack(e5, t5, n5, r5, i5, a5, o5, s5, c5, l5, u, d5, f5, p3, m3, h3, g3, _3, v3, y3, b3, x3, S3, C3, w3, T3, E3, ee2, D3) {
      let O3 = this.length;
      return this.resize(O3 + 1), this.emplace(O3, e5, t5, n5, r5, i5, a5, o5, s5, c5, l5, u, d5, f5, p3, m3, h3, g3, _3, v3, y3, b3, x3, S3, C3, w3, T3, E3, ee2, D3);
    }
    emplace(e5, t5, n5, r5, i5, a5, o5, s5, c5, l5, u, d5, f5, p3, m3, h3, g3, _3, v3, y3, b3, x3, S3, C3, w3, T3, E3, ee2, D3, O3) {
      let k3 = e5 * 34, te2 = e5 * 17;
      return this.int16[k3 + 0] = t5, this.int16[k3 + 1] = n5, this.int16[k3 + 2] = r5, this.int16[k3 + 3] = i5, this.int16[k3 + 4] = a5, this.int16[k3 + 5] = o5, this.int16[k3 + 6] = s5, this.int16[k3 + 7] = c5, this.uint16[k3 + 8] = l5, this.uint16[k3 + 9] = u, this.uint16[k3 + 10] = d5, this.uint16[k3 + 11] = f5, this.uint16[k3 + 12] = p3, this.uint16[k3 + 13] = m3, this.uint16[k3 + 14] = h3, this.uint16[k3 + 15] = g3, this.uint16[k3 + 16] = _3, this.uint16[k3 + 17] = v3, this.uint16[k3 + 18] = y3, this.uint16[k3 + 19] = b3, this.uint16[k3 + 20] = x3, this.uint16[k3 + 21] = S3, this.uint16[k3 + 22] = C3, this.uint32[te2 + 12] = w3, this.float32[te2 + 13] = T3, this.float32[te2 + 14] = E3, this.uint16[k3 + 30] = ee2, this.uint16[k3 + 31] = D3, this.float32[te2 + 16] = O3, e5;
    }
  };
  hs.prototype.bytesPerElement = 68, H(`StructArrayLayout8i15ui1ul2f2ui1f68`, hs);
  var gs = class extends K {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.uint16 = new Uint16Array(this.arrayBuffer), this.float32 = new Float32Array(this.arrayBuffer);
    }
    emplaceBack(e5, t5, n5) {
      let r5 = this.length;
      return this.resize(r5 + 1), this.emplace(r5, e5, t5, n5);
    }
    emplace(e5, t5, n5, r5) {
      let i5 = e5 * 6, a5 = e5 * 3;
      return this.uint16[i5 + 0] = t5, this.float32[a5 + 1] = n5, this.float32[a5 + 2] = r5, e5;
    }
  };
  gs.prototype.bytesPerElement = 12, H(`StructArrayLayout1ui2f12`, gs);
  var _s = class extends K {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.uint32 = new Uint32Array(this.arrayBuffer), this.uint16 = new Uint16Array(this.arrayBuffer);
    }
    emplaceBack(e5, t5, n5) {
      let r5 = this.length;
      return this.resize(r5 + 1), this.emplace(r5, e5, t5, n5);
    }
    emplace(e5, t5, n5, r5) {
      let i5 = e5 * 2, a5 = e5 * 4;
      return this.uint32[i5 + 0] = t5, this.uint16[a5 + 2] = n5, this.uint16[a5 + 3] = r5, e5;
    }
  };
  _s.prototype.bytesPerElement = 8, H(`StructArrayLayout1ul2ui8`, _s);
  var vs = class extends K {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.uint16 = new Uint16Array(this.arrayBuffer);
    }
    emplaceBack(e5, t5) {
      let n5 = this.length;
      return this.resize(n5 + 1), this.emplace(n5, e5, t5);
    }
    emplace(e5, t5, n5) {
      let r5 = e5 * 2;
      return this.uint16[r5 + 0] = t5, this.uint16[r5 + 1] = n5, e5;
    }
  };
  vs.prototype.bytesPerElement = 4, H(`StructArrayLayout2ui4`, vs);
  var ys = class extends K {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.uint16 = new Uint16Array(this.arrayBuffer);
    }
    emplaceBack(e5) {
      let t5 = this.length;
      return this.resize(t5 + 1), this.emplace(t5, e5);
    }
    emplace(e5, t5) {
      let n5 = +e5;
      return this.uint16[n5 + 0] = t5, e5;
    }
  };
  ys.prototype.bytesPerElement = 2, H(`StructArrayLayout1ui2`, ys);
  var bs = class extends K {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.float32 = new Float32Array(this.arrayBuffer);
    }
    emplaceBack(e5, t5, n5, r5) {
      let i5 = this.length;
      return this.resize(i5 + 1), this.emplace(i5, e5, t5, n5, r5);
    }
    emplace(e5, t5, n5, r5, i5) {
      let a5 = e5 * 4;
      return this.float32[a5 + 0] = t5, this.float32[a5 + 1] = n5, this.float32[a5 + 2] = r5, this.float32[a5 + 3] = i5, e5;
    }
  };
  bs.prototype.bytesPerElement = 16, H(`StructArrayLayout4f16`, bs);
  var xs = class extends qo {
    get anchorPointX() {
      return this._structArray.int16[this._pos2 + 0];
    }
    get anchorPointY() {
      return this._structArray.int16[this._pos2 + 1];
    }
    get x1() {
      return this._structArray.int16[this._pos2 + 2];
    }
    get y1() {
      return this._structArray.int16[this._pos2 + 3];
    }
    get x2() {
      return this._structArray.int16[this._pos2 + 4];
    }
    get y2() {
      return this._structArray.int16[this._pos2 + 5];
    }
    get featureIndex() {
      return this._structArray.uint32[this._pos4 + 3];
    }
    get sourceLayerIndex() {
      return this._structArray.uint16[this._pos2 + 8];
    }
    get bucketIndex() {
      return this._structArray.uint16[this._pos2 + 9];
    }
    get anchorPoint() {
      return new l(this.anchorPointX, this.anchorPointY);
    }
  };
  xs.prototype.size = 20;
  var Ss = class extends ls {
    get(e5) {
      return new xs(this, e5);
    }
  };
  H(`CollisionBoxArray`, Ss);
  var Cs = class extends qo {
    get anchorX() {
      return this._structArray.int16[this._pos2 + 0];
    }
    get anchorY() {
      return this._structArray.int16[this._pos2 + 1];
    }
    get glyphStartIndex() {
      return this._structArray.uint32[this._pos4 + 1];
    }
    get numGlyphs() {
      return this._structArray.uint16[this._pos2 + 4];
    }
    get vertexStartIndex() {
      return this._structArray.uint32[this._pos4 + 3];
    }
    get lineStartIndex() {
      return this._structArray.uint32[this._pos4 + 4];
    }
    get lineLength() {
      return this._structArray.uint32[this._pos4 + 5];
    }
    get segment() {
      return this._structArray.uint16[this._pos2 + 12];
    }
    get lowerSize() {
      return this._structArray.uint16[this._pos2 + 13];
    }
    get upperSize() {
      return this._structArray.uint16[this._pos2 + 14];
    }
    get lineOffsetX() {
      return this._structArray.float32[this._pos4 + 8];
    }
    get lineOffsetY() {
      return this._structArray.float32[this._pos4 + 9];
    }
    get writingMode() {
      return this._structArray.uint8[this._pos1 + 40];
    }
    get placedOrientation() {
      return this._structArray.uint8[this._pos1 + 41];
    }
    set placedOrientation(e5) {
      this._structArray.uint8[this._pos1 + 41] = e5;
    }
    get hidden() {
      return this._structArray.uint8[this._pos1 + 42];
    }
    set hidden(e5) {
      this._structArray.uint8[this._pos1 + 42] = e5;
    }
    get crossTileID() {
      return this._structArray.uint32[this._pos4 + 11];
    }
    set crossTileID(e5) {
      this._structArray.uint32[this._pos4 + 11] = e5;
    }
    get associatedIconIndex() {
      return this._structArray.int16[this._pos2 + 24];
    }
    get heightOffset() {
      return this._structArray.float32[this._pos4 + 13];
    }
  };
  Cs.prototype.size = 56;
  var ws = class extends ms {
    get(e5) {
      return new Cs(this, e5);
    }
  };
  H(`PlacedSymbolArray`, ws);
  var Ts = class extends qo {
    get anchorX() {
      return this._structArray.int16[this._pos2 + 0];
    }
    get anchorY() {
      return this._structArray.int16[this._pos2 + 1];
    }
    get rightJustifiedTextSymbolIndex() {
      return this._structArray.int16[this._pos2 + 2];
    }
    get centerJustifiedTextSymbolIndex() {
      return this._structArray.int16[this._pos2 + 3];
    }
    get leftJustifiedTextSymbolIndex() {
      return this._structArray.int16[this._pos2 + 4];
    }
    get verticalPlacedTextSymbolIndex() {
      return this._structArray.int16[this._pos2 + 5];
    }
    get placedIconSymbolIndex() {
      return this._structArray.int16[this._pos2 + 6];
    }
    get verticalPlacedIconSymbolIndex() {
      return this._structArray.int16[this._pos2 + 7];
    }
    get key() {
      return this._structArray.uint16[this._pos2 + 8];
    }
    get textBoxStartIndex() {
      return this._structArray.uint16[this._pos2 + 9];
    }
    get textBoxEndIndex() {
      return this._structArray.uint16[this._pos2 + 10];
    }
    get verticalTextBoxStartIndex() {
      return this._structArray.uint16[this._pos2 + 11];
    }
    get verticalTextBoxEndIndex() {
      return this._structArray.uint16[this._pos2 + 12];
    }
    get iconBoxStartIndex() {
      return this._structArray.uint16[this._pos2 + 13];
    }
    get iconBoxEndIndex() {
      return this._structArray.uint16[this._pos2 + 14];
    }
    get verticalIconBoxStartIndex() {
      return this._structArray.uint16[this._pos2 + 15];
    }
    get verticalIconBoxEndIndex() {
      return this._structArray.uint16[this._pos2 + 16];
    }
    get featureIndex() {
      return this._structArray.uint16[this._pos2 + 17];
    }
    get numHorizontalGlyphVertices() {
      return this._structArray.uint16[this._pos2 + 18];
    }
    get numVerticalGlyphVertices() {
      return this._structArray.uint16[this._pos2 + 19];
    }
    get numIconVertices() {
      return this._structArray.uint16[this._pos2 + 20];
    }
    get numVerticalIconVertices() {
      return this._structArray.uint16[this._pos2 + 21];
    }
    get useRuntimeCollisionCircles() {
      return this._structArray.uint16[this._pos2 + 22];
    }
    get crossTileID() {
      return this._structArray.uint32[this._pos4 + 12];
    }
    set crossTileID(e5) {
      this._structArray.uint32[this._pos4 + 12] = e5;
    }
    get textBoxScale() {
      return this._structArray.float32[this._pos4 + 13];
    }
    get collisionCircleDiameter() {
      return this._structArray.float32[this._pos4 + 14];
    }
    get textAnchorOffsetStartIndex() {
      return this._structArray.uint16[this._pos2 + 30];
    }
    get textAnchorOffsetEndIndex() {
      return this._structArray.uint16[this._pos2 + 31];
    }
    get heightOffset() {
      return this._structArray.float32[this._pos4 + 16];
    }
  };
  Ts.prototype.size = 68;
  var Es = class extends hs {
    get(e5) {
      return new Ts(this, e5);
    }
  };
  H(`SymbolInstanceArray`, Es);
  var Ds = class extends rs {
    getoffsetX(e5) {
      return this.float32[+e5 + 0];
    }
  };
  H(`GlyphOffsetArray`, Ds);
  var Os = class extends Qo {
    getx(e5) {
      return this.int16[e5 * 3 + 0];
    }
    gety(e5) {
      return this.int16[e5 * 3 + 1];
    }
    gettileUnitDistanceFromAnchor(e5) {
      return this.int16[e5 * 3 + 2];
    }
  };
  H(`SymbolLineVertexArray`, Os);
  var ks = class extends qo {
    get textAnchor() {
      return this._structArray.uint16[this._pos2 + 0];
    }
    get textOffset0() {
      return this._structArray.float32[this._pos4 + 1];
    }
    get textOffset1() {
      return this._structArray.float32[this._pos4 + 2];
    }
  };
  ks.prototype.size = 12;
  var As = class extends gs {
    get(e5) {
      return new ks(this, e5);
    }
  };
  H(`TextAnchorOffsetArray`, As);
  var js = class extends qo {
    get featureIndex() {
      return this._structArray.uint32[this._pos4 + 0];
    }
    get sourceLayerIndex() {
      return this._structArray.uint16[this._pos2 + 2];
    }
    get bucketIndex() {
      return this._structArray.uint16[this._pos2 + 3];
    }
  };
  js.prototype.size = 8;
  var Ms = class extends _s {
    get(e5) {
      return new js(this, e5);
    }
  };
  H(`FeatureIndexArray`, Ms);
  var Ns = class extends Zo {
  }, Ps = class extends Zo {
  }, Fs = class extends Zo {
  }, Is = class extends es {
  }, Ls = class extends ts {
  }, Rs = class extends ns {
  }, zs = class extends rs {
  }, Bs = class extends is {
  }, Vs = class extends as {
  }, Hs = class extends os {
  }, Us = class extends ss {
  }, Ws = class extends cs {
  }, Gs = class extends us {
  }, Ks = class extends fs {
  }, qs = class extends ps {
  }, Js = class extends vs {
  };
  const Ys = Jo([{ name: `a_pos`, components: 2, type: `Int16` }], 4), Xs = Ys.members;
  var Zs = class e5 {
    constructor(e6 = []) {
      this._forceNewSegmentOnNextPrepare = false, this.segments = e6;
    }
    prepareSegment(t5, n5, r5, i5) {
      let a5 = this.segments[this.segments.length - 1];
      return t5 > e5.MAX_VERTEX_ARRAY_LENGTH && De(`Max vertices per segment is ${e5.MAX_VERTEX_ARRAY_LENGTH}: bucket requested ${t5}. Consider using the \`fillLargeMeshArrays\` function if you require meshes with more than ${e5.MAX_VERTEX_ARRAY_LENGTH} vertices.`), this._forceNewSegmentOnNextPrepare || !a5 || a5.vertexLength + t5 > e5.MAX_VERTEX_ARRAY_LENGTH || a5.sortKey !== i5 ? this.createNewSegment(n5, r5, i5) : a5;
    }
    createNewSegment(e6, t5, n5) {
      let r5 = { vertexOffset: e6.length, primitiveOffset: t5.length, vertexLength: 0, primitiveLength: 0, vaos: {} };
      return n5 !== void 0 && (r5.sortKey = n5), this._forceNewSegmentOnNextPrepare = false, this.segments.push(r5), r5;
    }
    getOrCreateLatestSegment(e6, t5, n5) {
      return this.prepareSegment(0, e6, t5, n5);
    }
    forceNewSegmentOnNextPrepare() {
      this._forceNewSegmentOnNextPrepare = true;
    }
    get() {
      return this.segments;
    }
    destroy() {
      for (let e6 of this.segments) for (let t5 in e6.vaos) e6.vaos[t5].destroy();
    }
    static simpleSegment(t5, n5, r5, i5) {
      return new e5([{ vertexOffset: t5, primitiveOffset: n5, vertexLength: r5, primitiveLength: i5, vaos: {}, sortKey: 0 }]);
    }
  };
  Zs.MAX_VERTEX_ARRAY_LENGTH = 2 ** 16 - 1, H(`SegmentVector`, Zs);
  function Qs(e5, t5) {
    return e5 = N(Math.floor(e5), 0, 255), t5 = N(Math.floor(t5), 0, 255), 256 * e5 + t5;
  }
  const $s = Jo([{ name: `a_pattern_from`, components: 4, type: `Uint16` }, { name: `a_pattern_to`, components: 4, type: `Uint16` }, { name: `a_pixel_ratio_from`, components: 1, type: `Uint16` }, { name: `a_pixel_ratio_to`, components: 1, type: `Uint16` }]), ec = Jo([{ name: `a_dasharray_from`, components: 4, type: `Uint16` }, { name: `a_dasharray_to`, components: 4, type: `Uint16` }]);
  var tc = /* @__PURE__ */ o(((e5, t5) => {
    function n5(e6, t6) {
      for (var n6 = e6.length & 3, r5 = e6.length - n6, i5 = t6, a5, o5 = 3432918353, s5 = 461845907, c5, l5 = 0; l5 < r5; ) c5 = e6.charCodeAt(l5) & 255 | (e6.charCodeAt(++l5) & 255) << 8 | (e6.charCodeAt(++l5) & 255) << 16 | (e6.charCodeAt(++l5) & 255) << 24, ++l5, c5 = (c5 & 65535) * o5 + (((c5 >>> 16) * o5 & 65535) << 16) | 0, c5 = c5 << 15 | c5 >>> 17, c5 = (c5 & 65535) * s5 + (((c5 >>> 16) * s5 & 65535) << 16) | 0, i5 ^= c5, i5 = i5 << 13 | i5 >>> 19, a5 = (i5 & 65535) * 5 + (((i5 >>> 16) * 5 & 65535) << 16) | 0, i5 = (a5 & 65535) + 27492 + (((a5 >>> 16) + 58964 & 65535) << 16);
      switch (c5 = 0, n6) {
        case 3:
          c5 ^= (e6.charCodeAt(l5 + 2) & 255) << 16;
        case 2:
          c5 ^= (e6.charCodeAt(l5 + 1) & 255) << 8;
        case 1:
          c5 ^= e6.charCodeAt(l5) & 255, c5 = (c5 & 65535) * o5 + (((c5 >>> 16) * o5 & 65535) << 16) | 0, c5 = c5 << 15 | c5 >>> 17, c5 = (c5 & 65535) * s5 + (((c5 >>> 16) * s5 & 65535) << 16) | 0, i5 ^= c5;
      }
      return i5 ^= e6.length, i5 ^= i5 >>> 16, i5 = (i5 & 65535) * 2246822507 + (((i5 >>> 16) * 2246822507 & 65535) << 16) | 0, i5 ^= i5 >>> 13, i5 = (i5 & 65535) * 3266489909 + (((i5 >>> 16) * 3266489909 & 65535) << 16) | 0, i5 ^= i5 >>> 16, i5 >>> 0;
    }
    t5 !== void 0 && (t5.exports = n5);
  })), nc = /* @__PURE__ */ o(((e5, t5) => {
    t5.exports = function(e6, t6) {
      for (var n5 = e6.length, r5 = t6 ^ n5, i5 = 0, a5; n5 >= 4; ) a5 = e6.charCodeAt(i5) & 255 | (e6.charCodeAt(++i5) & 255) << 8 | (e6.charCodeAt(++i5) & 255) << 16 | (e6.charCodeAt(++i5) & 255) << 24, a5 = (a5 & 65535) * 1540483477 + (((a5 >>> 16) * 1540483477 & 65535) << 16), a5 ^= a5 >>> 24, a5 = (a5 & 65535) * 1540483477 + (((a5 >>> 16) * 1540483477 & 65535) << 16), r5 = (r5 & 65535) * 1540483477 + (((r5 >>> 16) * 1540483477 & 65535) << 16) ^ a5, n5 -= 4, ++i5;
      switch (n5) {
        case 3:
          r5 ^= (e6.charCodeAt(i5 + 2) & 255) << 16;
        case 2:
          r5 ^= (e6.charCodeAt(i5 + 1) & 255) << 8;
        case 1:
          r5 ^= e6.charCodeAt(i5) & 255, r5 = (r5 & 65535) * 1540483477 + (((r5 >>> 16) * 1540483477 & 65535) << 16);
      }
      return r5 ^= r5 >>> 13, r5 = (r5 & 65535) * 1540483477 + (((r5 >>> 16) * 1540483477 & 65535) << 16), r5 ^= r5 >>> 15, r5 >>> 0;
    };
  })), rc = /* @__PURE__ */ c((/* @__PURE__ */ o(((e5, t5) => {
    var n5 = tc(), r5 = nc();
    t5.exports = n5, t5.exports.murmur3 = n5, t5.exports.murmur2 = r5;
  })))()), ic = class e5 {
    constructor() {
      this.ids = [], this.positions = [], this.indexed = false;
    }
    add(e6, t5, n5, r5) {
      this.ids.push(ac(e6)), this.positions.push(t5, n5, r5);
    }
    getPositions(e6) {
      if (!this.indexed) throw Error(`Trying to get index, but feature positions are not indexed`);
      let t5 = ac(e6), n5 = 0, r5 = this.ids.length - 1;
      for (; n5 < r5; ) {
        let e7 = n5 + r5 >> 1;
        this.ids[e7] >= t5 ? r5 = e7 : n5 = e7 + 1;
      }
      let i5 = [];
      for (; this.ids[n5] === t5; ) {
        let e7 = this.positions[3 * n5], t6 = this.positions[3 * n5 + 1], r6 = this.positions[3 * n5 + 2];
        i5.push({ index: e7, start: t6, end: r6 }), n5++;
      }
      return i5;
    }
    static serialize(e6, t5) {
      let n5 = new Float64Array(e6.ids), r5 = new Uint32Array(e6.positions);
      return oc(n5, r5, 0, n5.length - 1), t5 && t5.push(n5.buffer, r5.buffer), { ids: n5, positions: r5 };
    }
    static deserialize(t5) {
      let n5 = new e5();
      return n5.ids = t5.ids, n5.positions = t5.positions, n5.indexed = true, n5;
    }
  };
  function ac(e5) {
    let t5 = +e5;
    return !isNaN(t5) && t5 <= 2 ** 53 - 1 ? t5 : (0, rc.default)(String(e5));
  }
  function oc(e5, t5, n5, r5) {
    let i5 = false;
    for (; n5 < r5; ) {
      let a5 = e5[i5 ? n5 + Math.floor(Math.random() * (r5 - n5)) : n5 + r5 >> 1], o5 = n5 - 1, s5 = r5 + 1;
      for (; ; ) {
        do
          o5++;
        while (e5[o5] < a5);
        do
          s5--;
        while (e5[s5] > a5);
        if (o5 >= s5) break;
        sc(e5, o5, s5), sc(t5, 3 * o5, 3 * s5), sc(t5, 3 * o5 + 1, 3 * s5 + 1), sc(t5, 3 * o5 + 2, 3 * s5 + 2);
      }
      i5 = Math.min(s5 - n5, r5 - s5) < r5 - n5 >> 3, s5 - n5 < r5 - s5 ? (oc(e5, t5, n5, s5), n5 = s5 + 1) : (oc(e5, t5, s5 + 1, r5), r5 = s5);
    }
  }
  function sc(e5, t5, n5) {
    let r5 = e5[t5];
    e5[t5] = e5[n5], e5[n5] = r5;
  }
  H(`FeaturePositionMap`, ic);
  var cc = class {
    constructor(e5, t5) {
      this.gl = e5.gl, this.location = t5;
    }
  }, lc = class extends cc {
    constructor(e5, t5) {
      super(e5, t5), this.current = 0;
    }
    set(e5) {
      this.current !== e5 && (this.current = e5, this.gl.uniform1f(this.location, e5));
    }
  }, uc = class extends cc {
    constructor(e5, t5) {
      super(e5, t5), this.current = [0, 0, 0, 0];
    }
    set(e5) {
      (e5[0] !== this.current[0] || e5[1] !== this.current[1] || e5[2] !== this.current[2] || e5[3] !== this.current[3]) && (this.current = e5, this.gl.uniform4f(this.location, e5[0], e5[1], e5[2], e5[3]));
    }
  }, dc = class extends cc {
    constructor(e5, t5) {
      super(e5, t5), this.current = hn.transparent;
    }
    set(e5) {
      (e5.r !== this.current.r || e5.g !== this.current.g || e5.b !== this.current.b || e5.a !== this.current.a) && (this.current = e5, this.gl.uniform4f(this.location, e5.r, e5.g, e5.b, e5.a));
    }
  };
  function fc(e5) {
    return [Qs(255 * e5.r, 255 * e5.g), Qs(255 * e5.b, 255 * e5.a)];
  }
  var pc = class {
    constructor(e5, t5, n5) {
      this.value = e5, this.uniformNames = t5.map((e6) => `u_${e6}`), this.type = n5;
    }
    setUniform(e5, t5, n5) {
      e5.set(n5.constantOr(this.value));
    }
    getBinding(e5, t5, n5) {
      return this.type === `color` ? new dc(e5, t5) : new lc(e5, t5);
    }
  }, mc = class {
    constructor(e5, t5) {
      this.uniformNames = t5.map((e6) => `u_${e6}`), this.patternFrom = null, this.patternTo = null, this.dashFrom = null, this.dashTo = null, this.pixelRatioFrom = 1, this.pixelRatioTo = 1;
    }
    setConstantPatternPositions(e5, t5) {
      this.pixelRatioFrom = t5.pixelRatio, this.pixelRatioTo = e5.pixelRatio, this.patternFrom = t5.tlbr, this.patternTo = e5.tlbr;
    }
    setConstantDashPositions(e5, t5) {
      this.dashTo = [0, e5.y, e5.height, e5.width], this.dashFrom = [0, t5.y, t5.height, t5.width];
    }
    setUniform(e5, t5, n5, r5) {
      let i5 = null;
      r5 === `u_pattern_to` ? i5 = this.patternTo : r5 === `u_pattern_from` ? i5 = this.patternFrom : r5 === `u_dasharray_to` ? i5 = this.dashTo : r5 === `u_dasharray_from` ? i5 = this.dashFrom : r5 === `u_pixel_ratio_to` ? i5 = this.pixelRatioTo : r5 === `u_pixel_ratio_from` && (i5 = this.pixelRatioFrom), i5 !== null && e5.set(i5);
    }
    getBinding(e5, t5, n5) {
      return n5.startsWith(`u_pattern`) || n5.startsWith(`u_dasharray_`) ? new uc(e5, t5) : new lc(e5, t5);
    }
  }, hc = class {
    constructor(e5, t5, n5, r5) {
      this.expression = e5, this.type = n5, this.maxValue = 0, this.paintVertexAttributes = t5.map((e6) => ({ name: `a_${e6}`, type: `Float32`, components: n5 === `color` ? 2 : 1, offset: 0 })), this.paintVertexArray = new r5();
    }
    populatePaintArray(e5, t5, n5) {
      let r5 = this.paintVertexArray.length, i5 = this.expression.evaluate(new U(0, n5), t5, {}, n5.canonical, [], n5.formattedSection);
      this.paintVertexArray.resize(e5), this._setPaintValue(r5, e5, i5);
    }
    updatePaintArray(e5, t5, n5, r5, i5) {
      let a5 = this.expression.evaluate(new U(0, i5), n5, r5);
      this._setPaintValue(e5, t5, a5);
    }
    _setPaintValue(e5, t5, n5) {
      if (this.type === `color`) {
        let r5 = fc(n5);
        for (let n6 = e5; n6 < t5; n6++) this.paintVertexArray.emplace(n6, r5[0], r5[1]);
      } else {
        for (let r5 = e5; r5 < t5; r5++) this.paintVertexArray.emplace(r5, n5);
        this.maxValue = Math.max(this.maxValue, Math.abs(n5));
      }
    }
    upload(e5) {
      this.paintVertexArray?.arrayBuffer.byteLength && (this.paintVertexBuffer?.buffer ? this.paintVertexBuffer.updateData(this.paintVertexArray) : this.paintVertexBuffer = e5.createVertexBuffer(this.paintVertexArray, this.paintVertexAttributes, this.expression.isStateDependent));
    }
    destroy() {
      this.paintVertexBuffer && this.paintVertexBuffer.destroy();
    }
  }, gc = class {
    constructor(e5, t5, n5, r5, i5, a5) {
      this.expression = e5, this.uniformNames = t5.map((e6) => `u_${e6}_t`), this.type = n5, this.useIntegerZoom = r5, this.zoom = i5, this.maxValue = 0, this.paintVertexAttributes = t5.map((e6) => ({ name: `a_${e6}`, type: `Float32`, components: n5 === `color` ? 4 : 2, offset: 0 })), this.paintVertexArray = new a5();
    }
    populatePaintArray(e5, t5, n5) {
      let r5 = this.expression.evaluate(new U(this.zoom, n5), t5, {}, n5.canonical, [], n5.formattedSection), i5 = this.expression.evaluate(new U(this.zoom + 1, n5), t5, {}, n5.canonical, [], n5.formattedSection), a5 = this.paintVertexArray.length;
      this.paintVertexArray.resize(e5), this._setPaintValue(a5, e5, r5, i5);
    }
    updatePaintArray(e5, t5, n5, r5, i5) {
      let a5 = this.expression.evaluate(new U(this.zoom, i5), n5, r5), o5 = this.expression.evaluate(new U(this.zoom + 1, i5), n5, r5);
      this._setPaintValue(e5, t5, a5, o5);
    }
    _setPaintValue(e5, t5, n5, r5) {
      if (this.type === `color`) {
        let i5 = fc(n5), a5 = fc(r5);
        for (let n6 = e5; n6 < t5; n6++) this.paintVertexArray.emplace(n6, i5[0], i5[1], a5[0], a5[1]);
      } else {
        for (let i5 = e5; i5 < t5; i5++) this.paintVertexArray.emplace(i5, n5, r5);
        this.maxValue = Math.max(this.maxValue, Math.abs(n5), Math.abs(r5));
      }
    }
    upload(e5) {
      this.paintVertexArray?.arrayBuffer.byteLength && (this.paintVertexBuffer?.buffer ? this.paintVertexBuffer.updateData(this.paintVertexArray) : this.paintVertexBuffer = e5.createVertexBuffer(this.paintVertexArray, this.paintVertexAttributes, this.expression.isStateDependent));
    }
    destroy() {
      this.paintVertexBuffer && this.paintVertexBuffer.destroy();
    }
    setUniform(e5, t5) {
      let n5 = this.useIntegerZoom ? Math.floor(t5.zoom) : t5.zoom, r5 = N(this.expression.interpolationFactor(n5, this.zoom, this.zoom + 1), 0, 1);
      e5.set(r5);
    }
    getBinding(e5, t5, n5) {
      return new lc(e5, t5);
    }
  }, _c = class {
    constructor(e5, t5, n5, r5, i5, a5) {
      this.expression = e5, this.type = t5, this.useIntegerZoom = n5, this.zoom = r5, this.layerId = a5, this.zoomInPaintVertexArray = new i5(), this.zoomOutPaintVertexArray = new i5();
    }
    populatePaintArray(e5, t5, n5) {
      let r5 = this.zoomInPaintVertexArray.length;
      this.zoomInPaintVertexArray.resize(e5), this.zoomOutPaintVertexArray.resize(e5), this._setPaintValues(r5, e5, this.getPositionIds(t5), n5);
    }
    updatePaintArray(e5, t5, n5, r5, i5) {
      this._setPaintValues(e5, t5, this.getPositionIds(n5), i5);
    }
    _setPaintValues(e5, t5, n5, r5) {
      let i5 = this.getPositions(r5);
      if (!i5 || !n5) return;
      let a5 = i5[n5.min], o5 = i5[n5.mid], s5 = i5[n5.max];
      if (a5 && o5 && s5) for (let n6 = e5; n6 < t5; n6++) this.emplace(this.zoomInPaintVertexArray, n6, a5, o5), this.emplace(this.zoomOutPaintVertexArray, n6, s5, o5);
    }
    upload(e5) {
      if (this.zoomInPaintVertexArray?.arrayBuffer.byteLength && this.zoomOutPaintVertexArray?.arrayBuffer.byteLength) {
        let t5 = this.getVertexAttributes();
        this.zoomInPaintVertexBuffer = e5.createVertexBuffer(this.zoomInPaintVertexArray, t5, this.expression.isStateDependent), this.zoomOutPaintVertexBuffer = e5.createVertexBuffer(this.zoomOutPaintVertexArray, t5, this.expression.isStateDependent);
      }
    }
    destroy() {
      this.zoomOutPaintVertexBuffer && this.zoomOutPaintVertexBuffer.destroy(), this.zoomInPaintVertexBuffer && this.zoomInPaintVertexBuffer.destroy();
    }
  }, vc = class extends _c {
    getPositions(e5) {
      return e5.imagePositions;
    }
    getPositionIds(e5) {
      return e5.patterns?.[this.layerId];
    }
    getVertexAttributes() {
      return $s.members;
    }
    emplace(e5, t5, n5, r5) {
      e5.emplace(t5, n5.tlbr[0], n5.tlbr[1], n5.tlbr[2], n5.tlbr[3], r5.tlbr[0], r5.tlbr[1], r5.tlbr[2], r5.tlbr[3], n5.pixelRatio, r5.pixelRatio);
    }
  }, yc = class extends _c {
    getPositions(e5) {
      return e5.dashPositions;
    }
    getPositionIds(e5) {
      return e5.dashes?.[this.layerId];
    }
    getVertexAttributes() {
      return ec.members;
    }
    emplace(e5, t5, n5, r5) {
      e5.emplace(t5, 0, n5.y, n5.height, n5.width, 0, r5.y, r5.height, r5.width);
    }
  }, bc = class {
    constructor(e5, t5, n5) {
      this.binders = {}, this._buffers = [];
      let r5 = [];
      for (let i5 in e5.paint._values) {
        if (!n5(i5)) continue;
        let a5 = e5.paint.get(i5);
        if (!(a5 instanceof Fo) || !na(a5.property.specification)) continue;
        let o5 = Sc(i5, e5.type), s5 = a5.value, c5 = a5.property.specification.type, l5 = a5.property.useIntegerZoom, u = a5.property.specification[`property-type`], d5 = u === `cross-faded` || u === `cross-faded-data-driven`;
        if (s5.kind === `constant`) this.binders[i5] = d5 ? new mc(s5.value, o5) : new pc(s5.value, o5, c5), r5.push(`/u_${i5}`);
        else if (s5.kind === `source` || d5) {
          let n6 = wc(i5, c5, `source`);
          this.binders[i5] = d5 ? i5 === `line-dasharray` ? new yc(s5, c5, l5, t5, n6, e5.id) : new vc(s5, c5, l5, t5, n6, e5.id) : new hc(s5, o5, c5, n6), r5.push(`/a_${i5}`);
        } else {
          let e6 = wc(i5, c5, `composite`);
          this.binders[i5] = new gc(s5, o5, c5, l5, t5, e6), r5.push(`/z_${i5}`);
        }
      }
      this.cacheKey = r5.sort().join(``);
    }
    getMaxValue(e5) {
      let t5 = this.binders[e5];
      return t5 instanceof hc || t5 instanceof gc ? t5.maxValue : 0;
    }
    populatePaintArrays(e5, t5, n5) {
      for (let r5 in this.binders) {
        let i5 = this.binders[r5];
        (i5 instanceof hc || i5 instanceof gc || i5 instanceof _c) && i5.populatePaintArray(e5, t5, n5);
      }
    }
    setConstantPatternPositions(e5, t5) {
      for (let n5 in this.binders) {
        let r5 = this.binders[n5];
        r5 instanceof mc && r5.setConstantPatternPositions(e5, t5);
      }
    }
    setConstantDashPositions(e5, t5) {
      for (let n5 in this.binders) {
        let r5 = this.binders[n5];
        r5 instanceof mc && r5.setConstantDashPositions(e5, t5);
      }
    }
    updatePaintArrays(e5, t5, n5, r5, i5) {
      let a5 = false;
      for (let o5 of e5) {
        let e6 = t5.getPositions(o5.id);
        for (let t6 of e6) {
          let e7 = n5.feature(t6.index);
          for (let n6 in this.binders) {
            let s5 = this.binders[n6];
            (s5 instanceof hc || s5 instanceof gc || s5 instanceof _c) && s5.expression.isStateDependent === true && (s5.expression = r5.paint.get(n6).value, s5.updatePaintArray(t6.start, t6.end, e7, o5.state, i5), a5 = true);
          }
        }
      }
      return a5;
    }
    defines() {
      let e5 = [];
      for (let t5 in this.binders) {
        let n5 = this.binders[t5];
        (n5 instanceof pc || n5 instanceof mc) && e5.push(...n5.uniformNames.map((e6) => `#define HAS_UNIFORM_${e6}`));
      }
      return e5;
    }
    getBinderAttributes() {
      let e5 = [];
      for (let t5 in this.binders) {
        let n5 = this.binders[t5];
        if (n5 instanceof hc || n5 instanceof gc) for (let t6 of n5.paintVertexAttributes) e5.push(t6.name);
        else if (n5 instanceof _c) {
          let t6 = n5.getVertexAttributes();
          for (let n6 of t6) e5.push(n6.name);
        }
      }
      return e5;
    }
    getBinderUniforms() {
      let e5 = [];
      for (let t5 in this.binders) {
        let n5 = this.binders[t5];
        if (n5 instanceof pc || n5 instanceof mc || n5 instanceof gc) for (let t6 of n5.uniformNames) e5.push(t6);
      }
      return e5;
    }
    getPaintVertexBuffers() {
      return this._buffers;
    }
    getUniforms(e5, t5) {
      let n5 = [];
      for (let r5 in this.binders) {
        let i5 = this.binders[r5];
        if (i5 instanceof pc || i5 instanceof mc || i5 instanceof gc) {
          for (let a5 of i5.uniformNames) if (t5[a5]) {
            let o5 = i5.getBinding(e5, t5[a5], a5);
            n5.push({ name: a5, property: r5, binding: o5 });
          }
        }
      }
      return n5;
    }
    setUniforms(e5, t5, n5, r5) {
      for (let { name: e6, property: i5, binding: a5 } of t5) this.binders[i5].setUniform(a5, r5, n5.get(i5), e6);
    }
    updatePaintBuffers(e5) {
      this._buffers = [];
      for (let t5 in this.binders) {
        let n5 = this.binders[t5];
        if (e5 && n5 instanceof _c) {
          let t6 = e5.fromScale === 2 ? n5.zoomInPaintVertexBuffer : n5.zoomOutPaintVertexBuffer;
          t6 && this._buffers.push(t6);
        } else (n5 instanceof hc || n5 instanceof gc) && n5.paintVertexBuffer && this._buffers.push(n5.paintVertexBuffer);
      }
    }
    upload(e5) {
      for (let t5 in this.binders) {
        let n5 = this.binders[t5];
        (n5 instanceof hc || n5 instanceof gc || n5 instanceof _c) && n5.upload(e5);
      }
      this.updatePaintBuffers();
    }
    destroy() {
      for (let e5 in this.binders) {
        let t5 = this.binders[e5];
        (t5 instanceof hc || t5 instanceof gc || t5 instanceof _c) && t5.destroy();
      }
    }
  }, xc = class {
    constructor(e5, t5, n5 = () => true) {
      this.programConfigurations = {};
      for (let r5 of e5) this.programConfigurations[r5.id] = new bc(r5, t5, n5);
      this.needsUpload = false, this._featureMap = new ic(), this._bufferOffset = 0;
    }
    populatePaintArrays(e5, t5, n5, r5) {
      for (let n6 in this.programConfigurations) this.programConfigurations[n6].populatePaintArrays(e5, t5, r5);
      t5.id !== void 0 && this._featureMap.add(t5.id, n5, this._bufferOffset, e5), this._bufferOffset = e5, this.needsUpload = true;
    }
    updatePaintArrays(e5, t5, n5, r5) {
      for (let i5 of n5) this.needsUpload = this.programConfigurations[i5.id].updatePaintArrays(e5, this._featureMap, t5, i5, r5) || this.needsUpload;
    }
    get(e5) {
      return this.programConfigurations[e5];
    }
    upload(e5) {
      if (this.needsUpload) {
        for (let t5 in this.programConfigurations) this.programConfigurations[t5].upload(e5);
        this.needsUpload = false;
      }
    }
    destroy() {
      for (let e5 in this.programConfigurations) this.programConfigurations[e5].destroy();
    }
  };
  function Sc(e5, t5) {
    return { "text-opacity": [`opacity`], "icon-opacity": [`opacity`], "text-color": [`fill_color`], "icon-color": [`fill_color`], "text-halo-color": [`halo_color`], "icon-halo-color": [`halo_color`], "text-halo-blur": [`halo_blur`], "icon-halo-blur": [`halo_blur`], "text-halo-width": [`halo_width`], "icon-halo-width": [`halo_width`], "line-gap-width": [`gapwidth`], "line-dasharray": [`dasharray_to`, `dasharray_from`], "line-pattern": [`pattern_to`, `pattern_from`, `pixel_ratio_to`, `pixel_ratio_from`], "fill-pattern": [`pattern_to`, `pattern_from`, `pixel_ratio_to`, `pixel_ratio_from`], "fill-extrusion-pattern": [`pattern_to`, `pattern_from`, `pixel_ratio_to`, `pixel_ratio_from`] }[e5] || [e5.replace(`${t5}-`, ``).replace(/-/g, `_`)];
  }
  function Cc(e5) {
    return { "line-pattern": { source: Bs, composite: Bs }, "fill-pattern": { source: Bs, composite: Bs }, "fill-extrusion-pattern": { source: Bs, composite: Bs }, "line-dasharray": { source: Vs, composite: Vs } }[e5];
  }
  function wc(e5, t5, n5) {
    let r5 = { color: { source: ns, composite: bs }, number: { source: rs, composite: ns } };
    return Cc(e5)?.[n5] || r5[t5][n5];
  }
  H(`ConstantBinder`, pc), H(`CrossFadedConstantBinder`, mc), H(`SourceExpressionBinder`, hc), H(`CrossFadedPatternBinder`, vc), H(`CrossFadedDasharrayBinder`, yc), H(`CompositeExpressionBinder`, gc), H(`ProgramConfiguration`, bc, { omit: [`_buffers`] }), H(`ProgramConfigurationSet`, xc);
  const Tc = 2 ** 14 - 1, Ec = -Tc - 1;
  function Dc(e5) {
    let t5 = j / e5.extent, n5 = e5.loadGeometry();
    for (let e6 of n5) for (let n6 of e6) {
      let e7 = Math.round(n6.x * t5), r5 = Math.round(n6.y * t5);
      n6.x = N(e7, Ec, Tc), n6.y = N(r5, Ec, Tc), (e7 < n6.x || e7 > n6.x + 1 || r5 < n6.y || r5 > n6.y + 1) && De(`Geometry exceeds allowed extent, reduce your vector tile buffer size`);
    }
    return n5;
  }
  function Oc(e5, t5) {
    return { type: e5.type, id: e5.id, properties: e5.properties, geometry: t5 ? Dc(e5) : [] };
  }
  var kc = class e5 {
    constructor() {
      this.minX = 1 / 0, this.maxX = -1 / 0, this.minY = 1 / 0, this.maxY = -1 / 0;
    }
    extend(e6) {
      return this.minX = Math.min(this.minX, e6.x), this.minY = Math.min(this.minY, e6.y), this.maxX = Math.max(this.maxX, e6.x), this.maxY = Math.max(this.maxY, e6.y), this;
    }
    expandBy(e6) {
      return this.minX -= e6, this.minY -= e6, this.maxX += e6, this.maxY += e6, (this.minX > this.maxX || this.minY > this.maxY) && (this.minX = 1 / 0, this.maxX = -1 / 0, this.minY = 1 / 0, this.maxY = -1 / 0), this;
    }
    shrinkBy(e6) {
      return this.expandBy(-e6);
    }
    map(t5) {
      let n5 = new e5();
      return n5.extend(t5(new l(this.minX, this.minY))), n5.extend(t5(new l(this.maxX, this.minY))), n5.extend(t5(new l(this.minX, this.maxY))), n5.extend(t5(new l(this.maxX, this.maxY))), n5;
    }
    static fromPoints(t5) {
      let n5 = new e5();
      for (let e6 of t5) n5.extend(e6);
      return n5;
    }
    contains(e6) {
      return e6.x >= this.minX && e6.x <= this.maxX && e6.y >= this.minY && e6.y <= this.maxY;
    }
    empty() {
      return this.minX > this.maxX;
    }
    width() {
      return this.maxX - this.minX;
    }
    height() {
      return this.maxY - this.minY;
    }
    covers(e6) {
      return !this.empty() && !e6.empty() && e6.minX >= this.minX && e6.maxX <= this.maxX && e6.minY >= this.minY && e6.maxY <= this.maxY;
    }
    intersects(e6) {
      return !this.empty() && !e6.empty() && e6.minX <= this.maxX && e6.maxX >= this.minX && e6.minY <= this.maxY && e6.maxY >= this.minY;
    }
  };
  kc.fromPoints([new l(0, 0), new l(j, j)]);
  function Ac(e5, t5) {
    return e5.x === t5.x && (e5.x < 0 || e5.x > 8192) || e5.y === t5.y && (e5.y < 0 || e5.y > 8192);
  }
  function jc(e5) {
    return e5.every((e6) => e6.x < 0) || e5.every((e6) => e6.x > 8192) || e5.every((e6) => e6.y < 0) || e5.every((e6) => e6.y > 8192);
  }
  function Mc(e5) {
    return e5.x < 0 || e5.x >= 8192 || e5.y < 0 || e5.y >= 8192;
  }
  const Nc = -32768;
  function Pc(e5, t5, n5, r5, i5) {
    e5.emplaceBack(Nc + t5 * 8 + r5, Nc + n5 * 8 + i5);
  }
  var Fc = class {
    constructor(e5) {
      this.zoom = e5.zoom, this.overscaling = e5.overscaling, this.layers = e5.layers, this.layerIds = this.layers.map((e6) => e6.id), this.index = e5.index, this.hasDependencies = false, this.layoutVertexArray = new Ps(), this.indexArray = new qs(), this.segments = new Zs(), this.programConfigurations = new xc(e5.layers, e5.zoom), this.stateDependentLayerIds = this.layers.filter((e6) => e6.isStateDependent()).map((e6) => e6.id);
    }
    populate(e5, t5, n5) {
      let r5 = this.layers[0], i5 = [], a5 = null, o5 = false, s5 = r5.type === `heatmap`;
      if (r5.type === `circle`) {
        let e6 = r5;
        a5 = e6.layout.get(`circle-sort-key`), o5 = !a5.isConstant(), s5 ||= e6.paint.get(`circle-pitch-alignment`) === `map`;
      }
      let c5 = s5 ? t5.subdivisionGranularity.circle : 1, l5 = new U(this.zoom), u = this.layers[0]._featureFilter.needGeometry;
      for (let { feature: r6, id: s6, index: d5, sourceLayerIndex: f5 } of e5) {
        let e6 = Oc(r6, u);
        if (!this.layers[0]._featureFilter.filter(l5, e6, n5)) continue;
        let p3 = o5 ? a5.evaluate(e6, {}, n5) : void 0, m3 = { id: s6, properties: r6.properties, type: r6.type, sourceLayerIndex: f5, index: d5, geometry: u ? e6.geometry : Dc(r6), patterns: {}, sortKey: p3 };
        o5 ? i5.push(m3) : this.addBucketFeature(m3, r6, t5, n5, c5);
      }
      if (o5) {
        i5.sort((e6, t6) => e6.sortKey - t6.sortKey);
        for (let r6 of i5) this.addBucketFeature(r6, e5[r6.index].feature, t5, n5, c5);
      }
    }
    addBucketFeature(e5, t5, n5, r5, i5) {
      let { geometry: a5, index: o5, sourceLayerIndex: s5 } = e5;
      this.addFeature(e5, a5, o5, r5, i5), n5.featureIndex.insert(t5, a5, o5, s5, this.index);
    }
    update(e5, t5, n5) {
      this.stateDependentLayers.length && this.programConfigurations.updatePaintArrays(e5, t5, this.stateDependentLayers, { imagePositions: n5 });
    }
    addFeatures(e5) {
    }
    isEmpty() {
      return this.layoutVertexArray.length === 0;
    }
    uploadPending() {
      return !this.uploaded || this.programConfigurations.needsUpload;
    }
    upload(e5) {
      this.uploaded || (this.layoutVertexBuffer = e5.createVertexBuffer(this.layoutVertexArray, Xs), this.indexBuffer = e5.createIndexBuffer(this.indexArray)), this.programConfigurations.upload(e5), this.uploaded = true;
    }
    destroy() {
      this.layoutVertexBuffer && (this.layoutVertexBuffer.destroy(), this.indexBuffer.destroy(), this.programConfigurations.destroy(), this.segments.destroy());
    }
    addFeature(e5, t5, n5, r5, i5 = 1) {
      let a5;
      switch (i5) {
        case 1:
          a5 = [0, 7];
          break;
        case 3:
          a5 = [0, 2, 5, 7];
          break;
        case 5:
          a5 = [0, 1, 3, 4, 6, 7];
          break;
        case 7:
          a5 = [0, 1, 2, 3, 4, 5, 6, 7];
          break;
        default:
          throw Error(`Invalid circle bucket granularity: ${i5}; valid values are 1, 3, 5, 7.`);
      }
      let o5 = a5.length;
      for (let n6 of t5) for (let t6 of n6) {
        let n7 = t6.x, r6 = t6.y;
        if (Mc(t6)) continue;
        let i6 = this.segments.prepareSegment(o5 * o5, this.layoutVertexArray, this.indexArray, e5.sortKey), s5 = i6.vertexLength;
        for (let e6 = 0; e6 < o5; e6++) for (let t7 = 0; t7 < o5; t7++) Pc(this.layoutVertexArray, n7, r6, a5[t7], a5[e6]);
        for (let e6 = 0; e6 < o5 - 1; e6++) for (let t7 = 0; t7 < o5 - 1; t7++) {
          let n8 = s5 + e6 * o5 + t7, r7 = s5 + (e6 + 1) * o5 + t7;
          this.indexArray.emplaceBack(n8, r7 + 1, n8 + 1), this.indexArray.emplaceBack(n8, r7, r7 + 1);
        }
        i6.vertexLength += o5 * o5, i6.primitiveLength += (o5 - 1) * (o5 - 1) * 2;
      }
      this.programConfigurations.populatePaintArrays(this.layoutVertexArray.length, e5, n5, { imagePositions: {}, canonical: r5 });
    }
  };
  H(`CircleBucket`, Fc, { omit: [`layers`] });
  function Ic(e5, t5) {
    for (let n5 of e5) if (Kc(t5, n5)) return true;
    for (let n5 of t5) if (Kc(e5, n5)) return true;
    return Vc(e5, t5);
  }
  function Lc(e5, t5, n5) {
    return Kc(e5, t5) ? true : Uc(t5, e5, n5);
  }
  function Rc(e5, t5) {
    if (e5.length === 1) return Gc(t5, e5[0]);
    for (let n5 of t5) for (let t6 of n5) if (Kc(e5, t6)) return true;
    for (let n5 of e5) if (Gc(t5, n5)) return true;
    for (let n5 of t5) if (Vc(e5, n5)) return true;
    return false;
  }
  function zc(e5, t5, n5) {
    for (let r5 of t5) {
      if (e5.length >= 3) {
        for (let t6 of r5) if (Kc(e5, t6)) return true;
      }
      if (Bc(e5, r5, n5)) return true;
    }
    return false;
  }
  function Bc(e5, t5, n5) {
    if (e5.length > 1) {
      if (Vc(e5, t5)) return true;
      for (let r5 of t5) if (Uc(r5, e5, n5)) return true;
    }
    for (let r5 of e5) if (Uc(r5, t5, n5)) return true;
    return false;
  }
  function Vc(e5, t5) {
    if (e5.length === 0 || t5.length === 0) return false;
    for (let n5 = 0; n5 < e5.length - 1; n5++) {
      let r5 = e5[n5], i5 = e5[n5 + 1];
      for (let e6 = 0; e6 < t5.length - 1; e6++) if (Hc(r5, i5, t5[e6], t5[e6 + 1])) return true;
    }
    return false;
  }
  function Hc(e5, t5, n5, r5) {
    return Oe(e5, n5, r5) !== Oe(t5, n5, r5) && Oe(e5, t5, n5) !== Oe(e5, t5, r5);
  }
  function Uc(e5, t5, n5) {
    let r5 = n5 * n5;
    if (t5.length === 1) return e5.distSqr(t5[0]) < r5;
    for (let n6 = 1; n6 < t5.length; n6++) if (Wc(e5, t5[n6 - 1], t5[n6]) < r5) return true;
    return false;
  }
  function Wc(e5, t5, n5) {
    let r5 = t5.distSqr(n5);
    if (r5 === 0) return e5.distSqr(t5);
    let i5 = ((e5.x - t5.x) * (n5.x - t5.x) + (e5.y - t5.y) * (n5.y - t5.y)) / r5;
    return i5 < 0 ? e5.distSqr(t5) : i5 > 1 ? e5.distSqr(n5) : e5.distSqr(n5.sub(t5)._mult(i5)._add(t5));
  }
  function Gc(e5, t5) {
    let n5 = false, r5, i5, a5;
    for (let o5 of e5) {
      r5 = o5;
      for (let e6 = 0, o6 = r5.length - 1; e6 < r5.length; o6 = e6++) i5 = r5[e6], a5 = r5[o6], i5.y > t5.y != a5.y > t5.y && t5.x < (a5.x - i5.x) * (t5.y - i5.y) / (a5.y - i5.y) + i5.x && (n5 = !n5);
    }
    return n5;
  }
  function Kc(e5, t5) {
    let n5 = false;
    for (let r5 = 0, i5 = e5.length - 1; r5 < e5.length; i5 = r5++) {
      let a5 = e5[r5], o5 = e5[i5];
      a5.y > t5.y != o5.y > t5.y && t5.x < (o5.x - a5.x) * (t5.y - a5.y) / (o5.y - a5.y) + a5.x && (n5 = !n5);
    }
    return n5;
  }
  function qc(e5, t5, n5, r5, i5) {
    for (let a6 of e5) if (t5 <= a6.x && n5 <= a6.y && r5 >= a6.x && i5 >= a6.y) return true;
    let a5 = [new l(t5, n5), new l(t5, i5), new l(r5, i5), new l(r5, n5)];
    if (e5.length > 2) {
      for (let t6 of a5) if (Kc(e5, t6)) return true;
    }
    for (let t6 = 0; t6 < e5.length - 1; t6++) if (Jc(e5[t6], e5[t6 + 1], a5)) return true;
    return false;
  }
  function Jc(e5, t5, n5) {
    let r5 = n5[0], i5 = n5[2];
    if (e5.x < r5.x && t5.x < r5.x || e5.x > i5.x && t5.x > i5.x || e5.y < r5.y && t5.y < r5.y || e5.y > i5.y && t5.y > i5.y) return false;
    let a5 = Oe(e5, t5, n5[0]);
    return a5 !== Oe(e5, t5, n5[1]) || a5 !== Oe(e5, t5, n5[2]) || a5 !== Oe(e5, t5, n5[3]);
  }
  const Yc = 63710088e-1;
  var q = class e5 {
    constructor(e6, t5) {
      if (isNaN(e6) || isNaN(t5)) throw Error(`Invalid LngLat object: (${e6}, ${t5})`);
      if (this.lng = +e6, this.lat = +t5, this.lat > 90 || this.lat < -90) throw Error(`Invalid LngLat latitude value: must be between -90 and 90`);
    }
    wrap() {
      return new e5(be(this.lng, -180, 180), this.lat);
    }
    toArray() {
      return [this.lng, this.lat];
    }
    toString() {
      return `LngLat(${this.lng}, ${this.lat})`;
    }
    distanceTo(e6) {
      let t5 = Math.PI / 180, n5 = this.lat * t5, r5 = e6.lat * t5, i5 = Math.sin(n5) * Math.sin(r5) + Math.cos(n5) * Math.cos(r5) * Math.cos((e6.lng - this.lng) * t5);
      return Yc * Math.acos(Math.min(i5, 1));
    }
    static convert(t5) {
      if (t5 instanceof e5) return t5;
      if (Array.isArray(t5) && (t5.length === 2 || t5.length === 3)) return new e5(Number(t5[0]), Number(t5[1]));
      if (!Array.isArray(t5) && typeof t5 == `object` && t5) return new e5(Number(`lng` in t5 ? t5.lng : t5.lon), Number(t5.lat));
      throw Error("`LngLatLike` argument must be specified as a LngLat instance, an object {lng: <lng>, lat: <lat>}, an object {lon: <lng>, lat: <lat>}, or an array of [<lng>, <lat>]");
    }
  };
  const Xc = 6378137, Zc = { origin: [-Math.PI * Xc, Math.PI * Xc], extentAtZoom0: 2 * Math.PI * Xc }, Qc = 2 * Math.PI * Yc;
  function $c(e5) {
    return Qc * Math.cos(e5 * Math.PI / 180);
  }
  function el(e5) {
    return (180 + e5) / 360;
  }
  function tl(e5) {
    return (180 - 180 / Math.PI * Math.log(Math.tan(Math.PI / 4 + e5 * Math.PI / 360))) / 360;
  }
  function nl(e5, t5) {
    return e5 / $c(t5);
  }
  function rl(e5) {
    return e5 * 360 - 180;
  }
  function il(e5) {
    let t5 = 180 - e5 * 360;
    return 360 / Math.PI * Math.atan(Math.exp(t5 * Math.PI / 180)) - 90;
  }
  function al(e5, t5) {
    return e5 * $c(il(t5));
  }
  function ol(e5) {
    return 1 / Math.cos(e5 * Math.PI / 180);
  }
  var sl = class e5 {
    constructor(e6, t5, n5 = 0) {
      this.x = +e6, this.y = +t5, this.z = +n5;
    }
    static fromLngLat(t5, n5 = 0) {
      let r5 = q.convert(t5);
      return new e5(el(r5.lng), tl(r5.lat), nl(n5, r5.lat));
    }
    toLngLat() {
      return new q(rl(this.x), il(this.y));
    }
    toAltitude() {
      return al(this.z, this.y);
    }
    meterInMercatorCoordinateUnits() {
      return 1 / Qc * ol(il(this.y));
    }
  };
  const cl = new class {
    constructor() {
      this.name = `mercator`, this.wraps = true, this.tileMatrixSet = Zc;
    }
    worldFromLngLat(e5, t5, n5) {
      return new sl(el(e5), tl(t5), n5 === void 0 ? 0 : nl(n5, t5));
    }
    lngLatFromWorld(e5, t5) {
      return new q(rl(e5), il(t5));
    }
    hasLngLat(e5, t5) {
      return true;
    }
    metersPerWorldUnit(e5, t5) {
      return 1 / (1 / Qc * ol(il(t5)));
    }
    worldZFromAltitude(e5, t5) {
      return nl(e5, t5.lat);
    }
  }();
  function ll(e5, t5, n5) {
    return !(e5 < 0 || e5 > 25 || n5 < 0 || n5 >= 2 ** e5 || t5 < 0 || t5 >= 2 ** e5);
  }
  var ul = class {
    constructor(e5, t5, n5) {
      if (!ll(e5, t5, n5)) throw Error(`x=${t5}, y=${n5}, z=${e5} outside of bounds. 0<=x<${2 ** e5}, 0<=y<${2 ** e5} 0<=z<=25 `);
      this.z = e5, this.x = t5, this.y = n5, this.key = pl(0, e5, e5, t5, n5);
    }
    equals(e5) {
      return this.z === e5.z && this.x === e5.x && this.y === e5.y;
    }
    url(e5, t5, n5, r5 = Zc) {
      let i5 = hl(this.z, this.x, this.y);
      return e5[(this.x + this.y) % e5.length].replace(/{prefix}/g, (this.x % 16).toString(16) + (this.y % 16).toString(16)).replace(/{z}/g, String(this.z)).replace(/{x}/g, String(this.x)).replace(/{y}/g, String(n5 === `tms` ? 2 ** this.z - this.y - 1 : this.y)).replace(/{ratio}/g, t5 > 1 ? `@2x` : ``).replace(/{quadkey}/g, i5).replace(/{bbox-epsg-3857}/g, () => ml(this.x, this.y, this.z, Zc)).replace(/{bbox}/g, () => ml(this.x, this.y, this.z, r5));
    }
    isChildOf(e5) {
      let t5 = this.z - e5.z;
      return t5 > 0 && e5.x === this.x >> t5 && e5.y === this.y >> t5;
    }
    getTilePoint(e5) {
      let t5 = 2 ** this.z;
      return new l((e5.x * t5 - this.x) * j, (e5.y * t5 - this.y) * j);
    }
    toString() {
      return `${this.z}/${this.x}/${this.y}`;
    }
  }, dl = class {
    constructor(e5, t5) {
      this.wrap = e5, this.canonical = t5, this.key = pl(e5, t5.z, t5.z, t5.x, t5.y);
    }
  }, fl = class e5 {
    constructor(e6, t5, n5, r5, i5) {
      if (this.terrainRttPosMatrix32f = null, e6 < n5) throw Error(`overscaledZ should be >= z; overscaledZ = ${e6}; z = ${n5}`);
      this.overscaledZ = e6, this.wrap = t5, this.canonical = new ul(n5, +r5, +i5), this.key = pl(t5, e6, n5, r5, i5);
    }
    clone() {
      return new e5(this.overscaledZ, this.wrap, this.canonical.z, this.canonical.x, this.canonical.y);
    }
    equals(e6) {
      return this.overscaledZ === e6.overscaledZ && this.wrap === e6.wrap && this.canonical.equals(e6.canonical);
    }
    scaledTo(t5) {
      if (t5 > this.overscaledZ) throw Error(`targetZ > this.overscaledZ; targetZ = ${t5}; overscaledZ = ${this.overscaledZ}`);
      let n5 = this.canonical.z - t5;
      return t5 > this.canonical.z ? new e5(t5, this.wrap, this.canonical.z, this.canonical.x, this.canonical.y) : new e5(t5, this.wrap, t5, this.canonical.x >> n5, this.canonical.y >> n5);
    }
    isOverscaled() {
      return this.overscaledZ > this.canonical.z;
    }
    calculateScaledKey(e6, t5) {
      if (e6 > this.overscaledZ) throw Error(`targetZ > this.overscaledZ; targetZ = ${e6}; overscaledZ = ${this.overscaledZ}`);
      let n5 = this.canonical.z - e6;
      return e6 > this.canonical.z ? pl(this.wrap * +t5, e6, this.canonical.z, this.canonical.x, this.canonical.y) : pl(this.wrap * +t5, e6, e6, this.canonical.x >> n5, this.canonical.y >> n5);
    }
    isChildOf(e6) {
      if (e6.wrap !== this.wrap || this.overscaledZ - e6.overscaledZ <= 0) return false;
      if (e6.overscaledZ === 0) return this.overscaledZ > 0;
      let t5 = this.canonical.z - e6.canonical.z;
      return t5 < 0 ? false : e6.canonical.x === this.canonical.x >> t5 && e6.canonical.y === this.canonical.y >> t5;
    }
    children(t5) {
      if (this.overscaledZ >= t5) return [new e5(this.overscaledZ + 1, this.wrap, this.canonical.z, this.canonical.x, this.canonical.y)];
      let n5 = this.canonical.z + 1, r5 = this.canonical.x * 2, i5 = this.canonical.y * 2;
      return [new e5(n5, this.wrap, n5, r5, i5), new e5(n5, this.wrap, n5, r5 + 1, i5), new e5(n5, this.wrap, n5, r5, i5 + 1), new e5(n5, this.wrap, n5, r5 + 1, i5 + 1)];
    }
    isLessThan(e6) {
      return this.wrap < e6.wrap ? true : this.wrap > e6.wrap ? false : this.overscaledZ < e6.overscaledZ ? true : this.overscaledZ > e6.overscaledZ ? false : this.canonical.x < e6.canonical.x ? true : this.canonical.x > e6.canonical.x ? false : this.canonical.y < e6.canonical.y;
    }
    wrapped() {
      return new e5(this.overscaledZ, 0, this.canonical.z, this.canonical.x, this.canonical.y);
    }
    unwrapTo(t5) {
      return new e5(this.overscaledZ, t5, this.canonical.z, this.canonical.x, this.canonical.y);
    }
    overscaleFactor() {
      return 2 ** (this.overscaledZ - this.canonical.z);
    }
    toUnwrapped() {
      return new dl(this.wrap, this.canonical);
    }
    toString() {
      return `${this.overscaledZ}/${this.canonical.x}/${this.canonical.y}`;
    }
    getTilePoint(e6) {
      return this.canonical.getTilePoint(new sl(e6.x - this.wrap, e6.y));
    }
    normalizeCoordinates(t5, n5, r5 = j) {
      if (t5 >= 0 && t5 < r5 && n5 >= 0 && n5 < r5) return { tileID: this, x: t5, y: n5 };
      let i5 = Math.floor(t5 / r5), a5 = Math.floor(n5 / r5), o5 = t5 - i5 * r5, s5 = n5 - a5 * r5, c5 = this.canonical.z, l5 = 1 << c5, u = this.canonical.y + a5;
      if (u < 0 || u >= l5) return null;
      let d5 = this.canonical.x + i5, f5 = this.wrap;
      return d5 < 0 ? (f5 -= Math.ceil(-d5 / l5), d5 = (d5 % l5 + l5) % l5) : d5 >= l5 && (f5 += Math.floor(d5 / l5), d5 %= l5), { tileID: new e5(this.overscaledZ, f5, c5, d5, u), x: o5, y: s5 };
    }
  };
  function pl(e5, t5, n5, r5, i5) {
    e5 *= 2, e5 < 0 && (e5 = e5 * -1 - 1);
    let a5 = 1 << n5;
    return (a5 * a5 * e5 + a5 * i5 + r5).toString(36) + n5.toString(36) + t5.toString(36);
  }
  function ml(e5, t5, n5, r5) {
    let i5 = 2 ** n5, a5 = r5.extentAtZoom0 / i5, [o5, s5] = r5.origin, c5 = s5 - r5.extentAtZoom0, l5 = i5 - t5 - 1;
    return `${o5 + e5 * a5},${c5 + l5 * a5},${o5 + (e5 + 1) * a5},${c5 + (l5 + 1) * a5}`;
  }
  function hl(e5, t5, n5) {
    let r5 = ``;
    for (let i5 = e5; i5 > 0; i5--) {
      let e6 = 1 << i5 - 1;
      r5 += (t5 & e6 ? 1 : 0) + (n5 & e6 ? 2 : 0);
    }
    return r5;
  }
  H(`CanonicalTileID`, ul), H(`OverscaledTileID`, fl, { omit: [`terrainRttPosMatrix32f`] });
  var gl = class e5 {
    constructor(e6, t5) {
      e6 && (t5 ? this.setSouthWest(e6).setNorthEast(t5) : Array.isArray(e6) && (e6.length === 4 ? this.setSouthWest([e6[0], e6[1]]).setNorthEast([e6[2], e6[3]]) : this.setSouthWest(e6[0]).setNorthEast(e6[1])));
    }
    setNorthEast(e6) {
      return this._ne = e6 instanceof q ? new q(e6.lng, e6.lat) : q.convert(e6), this;
    }
    setSouthWest(e6) {
      return this._sw = e6 instanceof q ? new q(e6.lng, e6.lat) : q.convert(e6), this;
    }
    extend(t5) {
      let n5 = this._sw, r5 = this._ne, i5, a5;
      if (t5 instanceof q) i5 = t5, a5 = t5;
      else if (t5 instanceof e5) {
        if (i5 = t5._sw, a5 = t5._ne, !i5 || !a5) return this;
      } else {
        if (Array.isArray(t5)) {
          if (t5.length === 4 || t5.every(Array.isArray)) {
            let n6 = t5;
            return this.extend(e5.convert(n6));
          }
          {
            let e6 = t5;
            return this.extend(q.convert(e6));
          }
        }
        return t5 && (`lng` in t5 || `lon` in t5) && `lat` in t5 ? this.extend(q.convert(t5)) : this;
      }
      return !n5 && !r5 ? (this._sw = new q(i5.lng, i5.lat), this._ne = new q(a5.lng, a5.lat)) : (n5.lng = Math.min(i5.lng, n5.lng), n5.lat = Math.min(i5.lat, n5.lat), r5.lng = Math.max(a5.lng, r5.lng), r5.lat = Math.max(a5.lat, r5.lat)), this;
    }
    getCenter() {
      return new q((this._sw.lng + this._ne.lng) / 2, (this._sw.lat + this._ne.lat) / 2);
    }
    getSouthWest() {
      return this._sw;
    }
    getNorthEast() {
      return this._ne;
    }
    getNorthWest() {
      return new q(this.getWest(), this.getNorth());
    }
    getSouthEast() {
      return new q(this.getEast(), this.getSouth());
    }
    getWest() {
      return this._sw.lng;
    }
    getSouth() {
      return this._sw.lat;
    }
    getEast() {
      return this._ne.lng;
    }
    getNorth() {
      return this._ne.lat;
    }
    toArray() {
      return [this._sw.toArray(), this._ne.toArray()];
    }
    toString() {
      return `LngLatBounds(${this._sw.toString()}, ${this._ne.toString()})`;
    }
    isEmpty() {
      return !(this._sw && this._ne);
    }
    contains(e6) {
      let { lng: t5, lat: n5 } = q.convert(e6), r5 = this._sw.lat <= n5 && n5 <= this._ne.lat, i5 = this._sw.lng <= t5 && t5 <= this._ne.lng;
      return this._sw.lng > this._ne.lng && (i5 = this._sw.lng >= t5 && t5 >= this._ne.lng), r5 && i5;
    }
    intersects(t5) {
      if (t5 = e5.convert(t5), !(t5.getNorth() >= this.getSouth() && t5.getSouth() <= this.getNorth())) return false;
      let n5 = Math.abs(this.getEast() - this.getWest()), r5 = Math.abs(t5.getEast() - t5.getWest());
      if (n5 >= 360 || r5 >= 360) return true;
      let i5 = be(this.getWest(), -180, 180), a5 = be(this.getEast(), -180, 180), o5 = be(t5.getWest(), -180, 180), s5 = be(t5.getEast(), -180, 180), c5 = i5 > a5, l5 = o5 > s5;
      return c5 && l5 ? true : c5 ? s5 >= i5 || o5 <= a5 : l5 ? a5 >= o5 || i5 <= s5 : o5 <= a5 && s5 >= i5;
    }
    static convert(t5) {
      return t5 instanceof e5 || !t5 ? t5 : new e5(t5);
    }
    static fromLngLat(t5, n5 = 0) {
      let r5 = 360 * n5 / 40075017, i5 = r5 / Math.cos(Math.PI / 180 * t5.lat);
      return new e5(new q(t5.lng - i5, t5.lat - r5), new q(t5.lng + i5, t5.lat + r5));
    }
    adjustAntiMeridian() {
      let t5 = new q(this._sw.lng, this._sw.lat), n5 = new q(this._ne.lng, this._ne.lat);
      return t5.lng > n5.lng ? new e5(t5, new q(n5.lng + 360, n5.lat)) : new e5(t5, n5);
    }
  };
  function _l(e5, t5, n5) {
    let r5 = 1 / (1 << n5.z);
    return new sl(e5 / j * r5 + n5.x * r5, t5 / j * r5 + n5.y * r5);
  }
  function vl(e5) {
    if (!e5) return [0, 0, 1, 1];
    let t5 = e5.canonical.z >= 0 ? 1 << e5.canonical.z : 2 ** e5.canonical.z;
    return [e5.canonical.x / t5, e5.canonical.y / t5, 1 / t5 / j, 1 / t5 / j];
  }
  function yl(e5, t5, n5) {
    return _l(e5, t5, n5).toLngLat();
  }
  function bl(e5) {
    return e5.cameraToCenterDistance * Math.min(Math.tan(Re(90 - e5.pitch)) * 0.85, Math.tan(Re(89.25 - e5.pitch)));
  }
  function xl(e5, t5) {
    let n5 = e5.canonical, r5 = t5 / Se(n5.z), i5 = n5.x + 2 ** n5.z * e5.wrap, a5 = /* @__PURE__ */ new Float64Array(16);
    return _(a5), y(a5, a5, [i5 * r5, n5.y * r5, 0]), b(a5, a5, [r5 / j, r5 / j, 1]), a5;
  }
  function Sl(e5, t5, n5, r5) {
    let { x: i5, y: a5, z: o5 } = Cl(t5, n5), s5 = r5 * -i5, c5 = r5 * -a5, l5 = r5 * o5;
    return new sl(e5.x + s5, e5.y + c5, e5.z + l5);
  }
  function Cl(e5, t5) {
    let n5 = Re(e5), r5 = Re(t5), i5 = Math.cos(-n5), a5 = Math.sin(n5);
    return { x: a5 * Math.sin(r5), y: -a5 * Math.cos(r5), z: i5 };
  }
  function wl(e5, t5, n5) {
    let r5 = t5[0], i5 = t5[1];
    return e5[0] = n5[0] * r5 + n5[4] * i5 + n5[12], e5[1] = n5[1] * r5 + n5[5] * i5 + n5[13], e5[3] = n5[3] * r5 + n5[7] * i5 + n5[15], e5;
  }
  function Tl(e5) {
    return e5.projection === `globe` ? e5.globeness > 0 ? e5.verticalPerspective : e5.mercator : e5;
  }
  function El(e5) {
    return Tl(e5).projection === `vertical-perspective`;
  }
  function Dl(e5) {
    let t5 = Math.tan(e5.pitchInRadians) * (e5.cameraToCenterDistance || 1);
    return e5.centerPoint.add(new l(t5 * Math.sin(e5.rollInRadians), t5 * Math.cos(e5.rollInRadians)));
  }
  function Ol(e5, t5) {
    let n5 = Dl(e5);
    if (t5.length === 1) return [t5[0], n5];
    let { minX: r5, minY: i5, maxX: a5, maxY: o5 } = kc.fromPoints(t5).extend(n5);
    return [new l(r5, i5), new l(a5, i5), new l(a5, o5), new l(r5, o5), new l(r5, i5)];
  }
  function kl(e5, t5 = 1, n5 = 0, r5, i5) {
    let a5 = [[-1, 1, -1, 1], [1, 1, -1, 1], [1, -1, -1, 1], [-1, -1, -1, 1], [-1, 1, 1, 1], [1, 1, 1, 1], [1, -1, 1, 1], [-1, -1, 1, 1]], o5 = [[0, 1, 2], [6, 5, 4], [0, 3, 7], [2, 1, 5], [3, 2, 6], [0, 4, 5]], s5 = 2 ** n5, c5 = a5.map((n6) => Al(n6, e5, t5, s5));
    let l5 = o5.map((e6) => {
      let t6 = D([], k([], A([], c5[e6[0]], c5[e6[1]]), A([], c5[e6[2]], c5[e6[1]]))), n6 = -O(t6, c5[e6[1]]);
      return t6.concat(n6);
    }), u = [1 / 0, 1 / 0, 1 / 0], d5 = [-1 / 0, -1 / 0, -1 / 0];
    for (let e6 of c5) for (let t6 = 0; t6 < 3; t6++) u[t6] = Math.min(u[t6], e6[t6]), d5[t6] = Math.max(d5[t6], e6[t6]);
    return { points: c5, planes: l5, aabb: { min: u, max: d5 } };
  }
  function Al(e5, t5, n5, r5) {
    let i5 = oe([], e5, t5), a5 = 1 / i5[3] / n5 * r5;
    return se(i5, i5, [a5, a5, 1 / i5[3], a5]);
  }
  const Pl = j * (1 - 1e-12), Fl = { covered: false, demLoaded: false, elevation: 0 };
  function Il(e5, t5, n5, r5, i5) {
    if (r5 < 0 || r5 >= 1 || !i5 && (n5 < 0 || n5 >= 1)) return Fl;
    let a5 = i5 ? Math.floor(n5) : 0, o5 = n5 - a5;
    for (let n6 of e5.zooms) {
      let i6 = 1 << n6, s5 = o5 * i6, c5 = r5 * i6, l5 = Math.floor(s5), u = Math.floor(c5), d5 = `${a5}/${n6}/${l5}/${u}`;
      if (!e5.samplerPerTile.has(d5)) continue;
      let f5 = e5.samplerPerTile.get(d5);
      return f5 ? { covered: true, demLoaded: true, elevation: f5(Math.min((s5 - l5) * j, Pl), Math.min((c5 - u) * j, Pl), j) * t5 } : { covered: true, demLoaded: false, elevation: 0 };
    }
    return Fl;
  }
  function Ll(e5, t5) {
    return e5.covered && t5 <= e5.elevation + 1e-6;
  }
  function Rl(e5, t5, n5, r5, i5) {
    for (let a5 = 0; a5 < 40 && r5 - n5 > i5; a5++) {
      let i6 = (n5 + r5) / 2;
      t5(e5, i6) ? r5 = i6 : n5 = i6;
    }
    return { lo: n5, hi: r5 };
  }
  const zl = /* @__PURE__ */ new WeakMap();
  function Bl(e5) {
    let t5 = zl.get(e5);
    return t5 || (t5 = { posMatrices: /* @__PURE__ */ new Map(), alignedPosMatrices: /* @__PURE__ */ new Map(), fogMatrices: /* @__PURE__ */ new Map() }, zl.set(e5, t5)), t5;
  }
  function Vl(e5) {
    return bl(e5);
  }
  function Hl(e5, t5) {
    return t5 ? e5.lngLatFromWorld(t5.x, t5.y) : void 0;
  }
  function Ul(e5, t5, n5, r5, i5) {
    let a5 = i5.getCoverageIndex();
    if (!a5) return null;
    let o5 = e5.worldSize, s5 = r5[0] - n5[0], c5 = r5[1] - n5[1], l5 = r5[2] - n5[2], u = { index: a5, exaggeration: i5.exaggeration, near: n5, dx: s5, dy: c5, dz: l5, worldSize: o5, wraps: t5.wraps }, d5 = 0, f5 = 1;
    if (l5 === 0) {
      if (n5[2] > a5.maxElevation || n5[2] < a5.minElevation) return null;
    } else {
      let e6 = (a5.maxElevation - n5[2]) / l5, t6 = (a5.minElevation - n5[2]) / l5;
      if (d5 = Math.max(d5, Math.min(e6, t6)), f5 = Math.min(f5, Math.max(e6, t6)), d5 > f5) return null;
    }
    let p3 = Math.hypot(s5, c5), m3 = N(Math.ceil(p3 * (f5 - d5) / 4), 1, 512), h3 = 0, g3 = !Zl(u, 0);
    for (let e6 = 0; e6 <= m3; e6++) {
      let t6 = d5 + (f5 - d5) * e6 / m3;
      if (!g3) g3 = !Zl(u, t6);
      else if (Zl(u, t6)) {
        let { lo: e7, hi: r6 } = Rl(u, Zl, h3, t6, 1e-3 / p3), i6 = Xl(u, e7), a6 = Xl(u, r6), d6 = n5[2] + e7 * l5 - i6.elevation, f6 = n5[2] + r6 * l5 - a6.elevation, m5 = i6.covered && d6 > f6 ? N(e7 + d6 * (r6 - e7) / (d6 - f6), e7, r6) : r6;
        return new sl((n5[0] + m5 * s5) / o5, (n5[1] + m5 * c5) / o5, Xl(u, m5).elevation);
      }
      h3 = t6;
    }
    return null;
  }
  function Wl(e5, t5, n5 = 0) {
    let r5 = [t5.x, t5.y, n5, 1], i5 = [t5.x, t5.y, 1, 1];
    oe(r5, r5, e5.pixelMatrixInverse), oe(i5, i5, e5.pixelMatrixInverse);
    let a5 = r5[3], o5 = i5[3], s5 = e5.elevation;
    return { near: [r5[0] / a5, r5[1] / a5, r5[2] / a5 + s5], far: [i5[0] / o5, i5[1] / o5, i5[2] / o5 + s5] };
  }
  function Gl(e5, t5, n5) {
    let r5 = n5 || 0, { near: i5, far: a5 } = Wl(e5, t5), o5 = i5[2] === a5[2] ? 0 : (r5 + e5.elevation - i5[2]) / (a5[2] - i5[2]);
    return new sl(tr.number(i5[0], a5[0], o5) / e5.worldSize, tr.number(i5[1], a5[1], o5) / e5.worldSize, r5);
  }
  function Kl(e5, t5, n5 = 0, r5 = e5.pixelMatrix) {
    let i5 = ql(e5, t5, n5, r5), a5 = i5[3];
    return a5 > 0 ? new l(i5[0] / a5, i5[1] / a5) : Jl(e5, i5[0], i5[1], a5);
  }
  function ql(e5, t5, n5, r5) {
    let i5 = [t5.x * e5.worldSize, t5.y * e5.worldSize, n5, 1];
    return oe(i5, i5, r5);
  }
  function Jl(e5, t5, n5, r5) {
    let i5 = e5.width / 2, a5 = e5.height / 2, o5 = t5 - i5 * r5, s5 = n5 - a5 * r5;
    o5 === 0 && s5 === 0 && (s5 = 1);
    let c5 = i5 + e5.width, u = a5 + e5.height, d5 = Math.min(o5 === 0 ? 1 / 0 : c5 / Math.abs(o5), s5 === 0 ? 1 / 0 : u / Math.abs(s5));
    return new l(i5 + o5 * d5, a5 + s5 * d5);
  }
  function Yl(e5, t5, n5 = false, r5 = false) {
    let i5 = t5.key ?? pl(t5.wrap, t5.canonical.z, t5.canonical.z, t5.canonical.x, t5.canonical.y), a5 = n5 ? Bl(e5).alignedPosMatrices : Bl(e5).posMatrices;
    if (a5.has(i5)) {
      let e6 = a5.get(i5);
      return r5 ? e6.f32 : e6.f64;
    }
    let o5 = xl(t5, e5.worldSize);
    v(o5, n5 ? e5.alignedModelViewProjectionMatrix : e5.modelViewProjectionMatrix, o5);
    let s5 = { f64: o5, f32: new Float32Array(o5) };
    return a5.set(i5, s5), r5 ? s5.f32 : s5.f64;
  }
  function Xl(e5, t5) {
    return Il(e5.index, e5.exaggeration, (e5.near[0] + t5 * e5.dx) / e5.worldSize, (e5.near[1] + t5 * e5.dy) / e5.worldSize, e5.wraps);
  }
  function Zl(e5, t5) {
    return Ll(Xl(e5, t5), e5.near[2] + t5 * e5.dz);
  }
  function Ql({ near: e5, far: t5 }, n5, r5, i5) {
    let a5 = t5[0] - e5[0], o5 = t5[1] - e5[1], s5 = t5[2] - e5[2];
    return ((n5 - e5[0]) * a5 + (r5 - e5[1]) * o5 + (i5 - e5[2]) * s5) / (a5 * a5 + o5 * o5 + s5 * s5);
  }
  var $l = class {
    getVisibleUnwrappedCoordinates(e5, t5, n5) {
      let r5 = [new dl(0, n5)];
      if (e5.renderWorldCopies && t5.wraps) {
        let t6 = Gl(e5, new l(0, 0)), i5 = Gl(e5, new l(e5.width, 0)), a5 = Gl(e5, new l(e5.width, e5.height)), o5 = Gl(e5, new l(0, e5.height)), s5 = Math.floor(Math.min(t6.x, i5.x, a5.x, o5.x)), c5 = Math.floor(Math.max(t6.x, i5.x, a5.x, o5.x));
        for (let e6 = s5 - 1; e6 <= c5 + 1; e6++) e6 !== 0 && r5.push(new dl(e6, n5));
      }
      return r5;
    }
    getCameraFrustum(e5) {
      return kl(e5.inverseModelViewProjectionMatrix, e5.worldSize);
    }
    locationToScreenPoint(e5, t5, n5, r5) {
      let i5 = t5.worldFromLngLat(n5.lng, n5.lat);
      return r5 ? Kl(e5, i5, r5.getElevationForLngLat(n5, e5.tileZoom), e5.pixelMatrix3D) : Kl(e5, i5);
    }
    screenPointToLocation(e5, t5, n5, r5) {
      return Hl(t5, this.screenPointToMercatorCoordinate(e5, t5, n5, r5));
    }
    screenPointToLocationAtElevation(e5, t5, n5, r5) {
      return Hl(t5, Gl(e5, n5, r5 - e5.elevation));
    }
    screenPointToMercatorCoordinate(e5, t5, n5, r5) {
      if (r5) {
        let i5 = this.screenTerrainPointToMercatorCoordinate(e5, t5, n5, r5);
        if (i5 != null) return i5;
      }
      return Gl(e5, n5);
    }
    screenTerrainPointToMercatorCoordinate(e5, t5, n5, r5) {
      let { near: i5, far: a5 } = Wl(e5, n5, -1);
      return Ul(e5, t5, i5, a5, r5);
    }
    getBounds(e5, t5) {
      let n5 = Math.max(0, e5.height / 2 - Vl(e5));
      return new gl().extend(this.screenPointToLocation(e5, t5, new l(0, n5))).extend(this.screenPointToLocation(e5, t5, new l(e5.width, n5))).extend(this.screenPointToLocation(e5, t5, new l(e5.width, e5.height))).extend(this.screenPointToLocation(e5, t5, new l(0, e5.height)));
    }
    isPointOnMapSurface(e5, t5, n5, r5) {
      if (r5) return this.screenTerrainPointToMercatorCoordinate(e5, t5, n5, r5) != null;
      let i5 = n5.y > e5.centerPoint.y - Vl(e5);
      if (!i5 || t5.wraps) return i5;
      let a5 = Gl(e5, n5);
      return t5.hasLngLat(a5.x, a5.y);
    }
    calculateFogMatrix(e5, t5) {
      let n5 = t5.key, r5 = Bl(e5).fogMatrices;
      if (r5.has(n5)) return r5.get(n5);
      let i5 = xl(t5, e5.worldSize);
      return v(i5, e5.fogMatrix, i5), r5.set(n5, new Float32Array(i5)), r5.get(n5);
    }
    maxPitchScaleFactor(e5) {
      if (!e5.pixelMatrixInverse) return 1;
      let t5 = Gl(e5, new l(0, 0)), n5 = [t5.x * e5.worldSize, t5.y * e5.worldSize, 0, 1];
      return oe(n5, n5, e5.pixelMatrix)[3] / e5.cameraToCenterDistance;
    }
    getCameraAltitude(e5) {
      return Math.cos(e5.pitchInRadians) * e5.cameraToCenterDistance / e5.pixelsPerMeter + e5.elevation;
    }
    getCameraLngLat(e5, t5) {
      let n5 = e5.center, r5 = t5.worldZFromAltitude(1, n5), i5 = r5 * e5.worldSize, a5 = e5.cameraToCenterDistance / i5, o5 = Sl(t5.worldFromLngLat(n5.lng, n5.lat, e5.elevation), e5.pitch, e5.bearing, a5 * r5);
      return t5.lngLatFromWorld(o5.x, o5.y);
    }
    getProjectionData(e5, t5) {
      let { overscaledTileID: n5, aligned: r5, applyTerrainMatrix: i5 } = t5, a5 = vl(n5), o5 = n5 ? Yl(e5, n5, r5, true) : null, s5;
      return s5 = n5?.terrainRttPosMatrix32f && i5 ? n5.terrainRttPosMatrix32f : o5 || fe(), { mainMatrix: s5, tileMercatorCoords: a5, clippingPlane: [0, 0, 0, 0], tileOrigin: [0, 0, 0, 0], tileOriginPosition: [0, 0], projectionTransition: 0, fallbackMatrix: s5, clipAntimeridian: false };
    }
    isLocationOccluded(e5, t5, n5, r5, i5) {
      if (!r5?.getCoverageIndex()) return false;
      let a5 = t5.worldFromLngLat(n5.lng, n5.lat);
      i5 ??= r5.getElevationForLngLat(n5, e5.tileZoom);
      let o5 = ql(e5, a5, i5, e5.pixelMatrix3D), s5 = o5[3];
      if (s5 <= 0 || o5[2] > s5) return true;
      let c5 = new l(o5[0] / s5, o5[1] / s5), u = this.screenTerrainPointToMercatorCoordinate(e5, t5, c5, r5);
      if (u == null) return false;
      let d5 = Wl(e5, c5, -1), f5 = Ql(d5, a5.x * e5.worldSize, a5.y * e5.worldSize, i5);
      return Ql(d5, u.x * e5.worldSize, u.y * e5.worldSize, u.z) < f5 * 0.99;
    }
    getPixelScale(e5) {
      return 1;
    }
    getCircleRadiusCorrection(e5) {
      return 1;
    }
    getPitchedTextCorrection(e5, t5, n5, r5) {
      return 1;
    }
    transformLightDirection(e5, t5) {
      return S(t5);
    }
    projectTileCoordinates(e5, t5, n5, r5, i5) {
      let a5 = Yl(e5, r5), o5;
      i5 == null ? (o5 = [t5, n5, 0, 1], wl(o5, o5, a5)) : (o5 = [t5, n5, i5, 1], oe(o5, o5, a5));
      let s5 = o5[3];
      return { point: new l(o5[0] / s5, o5[1] / s5), signedDistanceFromCamera: s5, isOccluded: false };
    }
    getProjectionDataForCustomLayer(e5, t5 = true) {
      let n5 = new fl(0, 0, 0, 0, 0), r5 = this.getProjectionData(e5, { overscaledTileID: n5, applyGlobeMatrix: t5 }), i5 = xl(n5, e5.worldSize);
      v(i5, e5.modelViewProjectionMatrix, i5);
      let a5 = [j, j, e5.worldSize / e5.pixelsPerMeter], o5 = ue();
      return b(o5, i5, a5), { ...r5, tileMercatorCoords: [0, 0, 1, 1], fallbackMatrix: o5, mainMatrix: o5 };
    }
    getFastPathSimpleProjectionMatrix(e5, t5) {
      return Yl(e5, t5);
    }
    getClippingPlane(e5) {
      return null;
    }
    getRayDirectionFromPixel(e5, t5) {
      throw Error(`Not implemented.`);
    }
    getCameraQueryGeometry(e5, t5) {
      return Ol(e5, t5);
    }
  };
  function eu(e5, t5) {
    return [ge(e5 * Math.PI * 2 + Math.PI, Math.PI * 2), 2 * Math.atan(Math.exp(Math.PI - t5 * Math.PI * 2)) - Math.PI * 0.5];
  }
  function tu(e5, t5) {
    let n5 = Math.cos(t5), r5 = /* @__PURE__ */ new Float64Array(3);
    return r5[0] = Math.sin(e5) * n5, r5[1] = Math.sin(t5), r5[2] = Math.cos(e5) * n5, r5;
  }
  function nu(e5, t5, n5, r5, i5) {
    let a5 = 1 / (1 << i5), o5 = e5 / j * a5 + n5 * a5, s5 = t5 / j * a5 + r5 * a5, c5 = ge(o5 * Math.PI * 2 + Math.PI, Math.PI * 2), l5 = 2 * Math.atan(Math.exp(Math.PI - s5 * Math.PI * 2)) - Math.PI * 0.5, u = Math.cos(l5), d5 = /* @__PURE__ */ new Float64Array(3);
    return d5[0] = Math.sin(c5) * u, d5[1] = Math.sin(l5), d5[2] = Math.cos(c5) * u, d5;
  }
  function ru(e5) {
    return tu(e5.lng * Math.PI / 180, e5.lat * Math.PI / 180);
  }
  function iu(e5) {
    let t5 = Math.asin(e5[1]) / Math.PI * 180, n5 = Math.sqrt(e5[0] * e5[0] + e5[2] * e5[2]);
    if (n5 > 1e-6) {
      let r5 = e5[0] / n5, i5 = e5[2] / n5, a5 = Math.acos(i5);
      return new q(be((r5 > 0 ? a5 : -a5) / Math.PI * 180, -180, 180), t5);
    }
    return new q(0, t5);
  }
  function au(e5) {
    let t5 = M();
    return t5[0] = e5[0] * -e5[3], t5[1] = e5[1] * -e5[3], t5[2] = e5[2] * -e5[3], { center: t5, radius: Math.sqrt(1 - e5[3] * e5[3]) };
  }
  function ou(e5, t5, n5) {
    let r5 = M();
    A(r5, n5, e5);
    let i5 = M();
    return ee(i5, e5, r5, t5 / ne(r5)), i5;
  }
  function su(e5) {
    return Math.cos(Math.min(Math.abs(e5), 85.051129) * Math.PI / 180);
  }
  function cu(e5, t5, n5 = 1) {
    let r5 = O(e5, t5), i5 = n5 * n5, a5 = M(), o5 = M();
    E(o5, t5, r5), A(a5, e5, o5);
    let s5 = i5 - O(a5, a5);
    if (s5 < 0) return null;
    let c5 = O(e5, e5) - i5, l5 = -r5 + (r5 < 0 ? 1 : -1) * Math.sqrt(s5), u = c5 / l5, d5 = l5, f5 = Math.max(u, d5);
    return f5 < 0 ? null : { tMin: Math.min(u, d5), tMax: f5 };
  }
  const lu = /* @__PURE__ */ new WeakMap();
  function uu(e5, t5) {
    let n5 = lu.get(e5);
    n5 || (n5 = /* @__PURE__ */ new Map(), lu.set(e5, n5));
    let r5 = n5.get(t5.key);
    if (r5) return r5;
    let i5 = 1 << t5.z, a5 = be(el(e5.center.lng) * i5 - t5.x, 0.5 - i5 / 2, 0.5 + i5 / 2), o5 = tl(e5.center.lat) * i5 - t5.y, s5 = Math.round(N(a5, 0, 1) * j), c5 = Math.round(N(o5, 0, 1) * j), l5 = nu(s5, c5, t5.x, t5.y, t5.z), u = Math.hypot(l5[0], l5[2]), d5 = de();
    y(d5, e5.modelViewProjectionMatrix, l5);
    let f5 = e5.clippingPlane, p3 = 1 + f5[3], m3 = f5[3] + f5[0] * l5[0] + f5[1] * l5[1] + f5[2] * l5[2], h3 = { matrix: d5, clippingPlane: [f5[0] / p3, f5[1] / p3, f5[2] / p3, m3 / p3], tileOrigin: [l5[0] / u, l5[2] / u, (1 + l5[1]) / u, 1], tileOriginPosition: [s5, c5] };
    return n5.set(t5.key, h3), h3;
  }
  function du(e5, t5, n5) {
    return { mainMatrix: e5.modelViewProjectionMatrix32f, tileMercatorCoords: vl(t5), clippingPlane: e5.clippingPlane, tileOrigin: [0, 0, 0, 0], tileOriginPosition: [0, 0], projectionTransition: +!!n5, fallbackMatrix: e5.modelViewProjectionMatrix32f, clipAntimeridian: t5?.canonical.z === 0 };
  }
  function fu(e5, t5, n5, r5) {
    let i5 = e5.cameraPosition, a5 = t5 - i5[0], o5 = n5 - i5[1], s5 = r5 - i5[2], c5 = a5 * a5 + o5 * o5 + s5 * s5;
    if (c5 === 0) return false;
    let l5 = N(-(i5[0] * a5 + i5[1] * o5 + i5[2] * s5) / c5, 0, 1), u = i5[0] + l5 * a5, d5 = i5[1] + l5 * o5, f5 = i5[2] + l5 * s5;
    return u * u + d5 * d5 + f5 * f5 < 1;
  }
  function pu(e5, t5) {
    let n5 = le();
    return oe(n5, [...t5, 1], e5.modelViewProjectionMatrix), n5[0] /= n5[3], n5[1] /= n5[3], new l((n5[0] * 0.5 + 0.5) * e5.width, (-n5[1] * 0.5 + 0.5) * e5.height);
  }
  function mu(e5, t5) {
    return !!cu(e5.cameraPosition, hu(e5, t5));
  }
  function hu(e5, t5) {
    let n5 = le();
    n5[0] = t5.x / e5.width * 2 - 1, n5[1] = (t5.y / e5.height * 2 - 1) * -1, n5[2] = 1, n5[3] = 1, oe(n5, n5, e5.inverseModelViewProjectionMatrix), n5[0] /= n5[3], n5[1] /= n5[3], n5[2] /= n5[3];
    let r5 = M();
    r5[0] = n5[0] - e5.cameraPosition[0], r5[1] = n5[1] - e5.cameraPosition[1], r5[2] = n5[2] - e5.cameraPosition[2];
    let i5 = M();
    return D(i5, r5), i5;
  }
  function gu(e5, t5) {
    let n5 = e5.clippingPlane;
    return n5[0] * t5[0] + n5[1] * t5[1] + n5[2] * t5[2] + n5[3] >= 0;
  }
  function _u(e5, t5) {
    if (!gu(e5, t5)) return false;
    let n5 = le();
    return oe(n5, [...t5, 1], e5.modelViewProjectionMatrix), n5[0] /= n5[3], n5[1] /= n5[3], n5[2] /= n5[3], n5[0] > -1 && n5[0] < 1 && n5[1] > -1 && n5[1] < 1 && n5[2] > -1 && n5[2] < 1;
  }
  function vu(e5, t5) {
    let n5 = e5.cameraPosition, r5 = hu(e5, t5), i5 = cu(n5, r5);
    if (i5) {
      let e6 = M();
      w(e6, n5, [r5[0] * i5.tMin, r5[1] * i5.tMin, r5[2] * i5.tMin]);
      let t6 = M();
      return D(t6, e6), iu(t6);
    }
    let a5 = e5.clippingPlane, o5 = a5[0] * r5[0] + a5[1] * r5[1] + a5[2] * r5[2], s5 = -pe(a5, n5) / o5, c5 = M();
    if (s5 > 0) w(c5, n5, [r5[0] * s5, r5[1] * s5, r5[2] * s5]);
    else {
      let e6 = M();
      w(e6, n5, [r5[0] * 2, r5[1] * 2, r5[2] * 2]);
      let t6 = pe(a5, e6);
      A(c5, e6, [a5[0] * t6, a5[1] * t6, a5[2] * t6]);
    }
    let l5 = au(a5);
    return iu(ou(l5.center, l5.radius, c5));
  }
  function yu(e5, t5) {
    let n5 = M();
    ee(n5, e5.origin, e5.direction, t5);
    let r5 = C(n5), i5 = M();
    E(i5, n5, 1 / r5);
    let a5 = iu(i5), o5 = sl.fromLngLat(a5), s5 = new sl(o5.x, N(o5.y, 0, 0.999999999)), c5 = Il(e5.index, e5.exaggeration, s5.x, s5.y, false), l5 = Math.abs(a5.lat) > 85.051129 ? 0 : c5.elevation;
    return { sample: { ...c5, elevation: l5 }, radius: r5, mercator: s5 };
  }
  function bu(e5, t5) {
    let { sample: n5, radius: r5 } = yu(e5, t5);
    return Ll(n5, (r5 - 1) * Yc);
  }
  function xu(e5, t5) {
    let n5 = ru(e5);
    return E(n5, n5, 1 + t5 / Yc);
  }
  function Su(e5, t5, n5) {
    return O(T(M(), n5, e5), t5);
  }
  var Cu = class {
    getProjectionData(e5, t5) {
      let { overscaledTileID: n5, applyGlobeMatrix: r5, applyTerrainMatrix: i5 } = t5, a5 = du(e5, n5, r5);
      if (n5?.terrainRttPosMatrix32f && i5 && (a5.fallbackMatrix = n5.terrainRttPosMatrix32f), !(r5 && n5 != null && e5.zoom >= 10)) return a5;
      let o5 = uu(e5, n5.canonical);
      return a5.mainMatrix = o5.matrix, a5.clippingPlane = o5.clippingPlane, a5.tileOrigin = o5.tileOrigin, a5.tileOriginPosition = o5.tileOriginPosition, a5;
    }
    isLocationOccluded(e5, t5, n5, r5, i5) {
      let a5 = r5?.getCoverageIndex();
      i5 ??= a5 ? r5.getElevationForLngLat(n5, e5.tileZoom) : 0;
      let o5 = xu(n5, i5);
      if (!gu(e5, o5)) return true;
      if (!a5) return false;
      let s5 = pu(e5, o5), c5 = e5.cameraPosition, l5 = hu(e5, s5), u = Su(c5, l5, o5);
      if (u <= 0) return true;
      let d5 = this.screenTerrainPointToMercatorCoordinate(e5, t5, s5, r5);
      return d5 != null && Su(c5, l5, xu(d5.toLngLat(), d5.z)) < u * 0.99;
    }
    transformLightDirection(e5, t5) {
      let n5 = e5.center.lng * Math.PI / 180, r5 = e5.center.lat * Math.PI / 180, i5 = Math.cos(r5), a5 = [Math.sin(n5) * i5, Math.sin(r5), Math.cos(n5) * i5], o5 = [a5[2], 0, -a5[0]], s5 = [0, 0, 0];
      k(s5, o5, a5), D(o5, o5), D(s5, s5);
      let c5 = [o5[0] * t5[0] + s5[0] * t5[1] + a5[0] * t5[2], o5[1] * t5[0] + s5[1] * t5[1] + a5[1] * t5[2], o5[2] * t5[0] + s5[2] * t5[1] + a5[2] * t5[2]], l5 = [0, 0, 0];
      return D(l5, c5), l5;
    }
    getPixelScale(e5) {
      return 1 / su(e5.center.lat);
    }
    getCircleRadiusCorrection(e5) {
      return su(e5.center.lat);
    }
    getPitchedTextCorrection(e5, t5, n5, r5) {
      let i5 = _l(t5, n5, r5.canonical), a5 = eu(i5.x, i5.y);
      return this.getCircleRadiusCorrection(e5) / Math.cos(a5[1]);
    }
    projectTileCoordinates(e5, t5, n5, r5, i5) {
      let a5 = r5.canonical, o5 = nu(t5, n5, a5.x, a5.y, a5.z), s5 = 1 + (i5 ?? 0) / Yc, c5 = o5[0] * s5, u = o5[1] * s5, d5 = o5[2] * s5, f5 = [c5, u, d5, 1];
      oe(f5, f5, e5.modelViewProjectionMatrix);
      let p3;
      if (s5 <= 1) {
        let t6 = e5.clippingPlane;
        p3 = t6[0] * o5[0] + t6[1] * o5[1] + t6[2] * o5[2] + t6[3] < 0;
      } else p3 = fu(e5, c5, u, d5);
      return { point: new l(f5[0] / f5[3], f5[1] / f5[3]), signedDistanceFromCamera: f5[3], isOccluded: p3 };
    }
    calculateFogMatrix(e5, t5) {
      De(`calculateFogMatrix is not supported on globe projection.`);
      let n5 = ue();
      return _(n5), n5;
    }
    getVisibleUnwrappedCoordinates(e5, t5, n5) {
      return [new dl(0, n5)];
    }
    getCameraFrustum(e5) {
      return e5.frustum;
    }
    maxPitchScaleFactor(e5) {
      return 1;
    }
    getCameraAltitude(e5) {
      return (C(e5.cameraPosition) - 1) * Yc;
    }
    getCameraLngLat(e5, t5) {
      let n5 = M();
      return D(n5, e5.cameraPosition), iu(n5);
    }
    getBounds(e5, t5) {
      let n5 = e5.width * 0.5, r5 = e5.height * 0.5, i5 = [new l(0, 0), new l(n5, 0), new l(e5.width, 0), new l(e5.width, r5), new l(e5.width, e5.height), new l(n5, e5.height), new l(0, e5.height), new l(0, r5)], a5 = [];
      for (let t6 of i5) a5.push(vu(e5, t6));
      let o5 = 0, s5 = 0, c5 = 0, u = 0, d5 = e5.center;
      for (let e6 of a5) {
        let t6 = he(d5.lng, e6.lng), n6 = he(d5.lat, e6.lat);
        t6 < s5 && (s5 = t6), t6 > o5 && (o5 = t6), n6 < u && (u = n6), n6 > c5 && (c5 = n6);
      }
      let f5 = [d5.lng + s5, d5.lat + u, d5.lng + o5, d5.lat + c5];
      return _u(e5, [0, 1, 0]) && (f5[3] = 90, f5[0] = -180, f5[2] = 180), _u(e5, [0, -1, 0]) && (f5[1] = -90, f5[0] = -180, f5[2] = 180), new gl(f5);
    }
    locationToScreenPoint(e5, t5, n5, r5) {
      let i5 = ru(n5);
      return r5 && E(i5, i5, 1 + r5.getElevationForLngLat(n5, e5.tileZoom) / Yc), pu(e5, i5);
    }
    getCameraQueryGeometry(e5, t5) {
      if (t5.length !== 1 || !mu(e5, t5[0])) return Ol(e5, t5);
      let n5 = ru(vu(e5, t5[0])), r5 = D(M(), e5.cameraPosition), i5 = [t5[0]];
      for (let t6 = 1; t6 <= 8; t6++) {
        let a5 = te(M(), n5, r5, t6 / 8);
        i5.push(pu(e5, D(a5, a5)));
      }
      return i5;
    }
    screenPointToMercatorCoordinate(e5, t5, n5, r5) {
      if (r5) {
        let i5 = this.screenTerrainPointToMercatorCoordinate(e5, t5, n5, r5);
        if (i5) return i5;
      }
      return sl.fromLngLat(vu(e5, n5));
    }
    screenTerrainPointToMercatorCoordinate(e5, t5, n5, r5) {
      let i5 = r5.getCoverageIndex();
      if (!i5) return null;
      let a5 = e5.cameraPosition, o5 = hu(e5, n5), s5 = cu(a5, o5, 1 + i5.maxElevation / Yc);
      if (!s5) return null;
      let c5 = cu(a5, o5, 1 + i5.minElevation / Yc), l5 = Math.max(s5.tMin, 0), u = c5 ? c5.tMin : s5.tMax;
      if (u <= l5) return null;
      let d5 = { index: i5, exaggeration: r5.exaggeration, origin: a5, direction: o5 }, f5 = 0;
      for (let e6 = 0; e6 <= 256; e6++) {
        let t6 = l5 + (u - l5) * e6 / 256;
        if (bu(d5, t6)) {
          let { hi: e7 } = Rl(d5, bu, f5, t6, 1e-12), { sample: n6, mercator: r6 } = yu(d5, e7);
          return new sl(r6.x, r6.y, n6.elevation);
        }
        f5 = t6;
      }
      return null;
    }
    screenPointToLocation(e5, t5, n5, r5) {
      return this.screenPointToMercatorCoordinate(e5, t5, n5, r5)?.toLngLat();
    }
    screenPointToLocationAtElevation(e5, t5, n5, r5) {
      return this.screenPointToLocation(e5, t5, n5);
    }
    isPointOnMapSurface(e5, t5, n5, r5) {
      return mu(e5, n5);
    }
    getProjectionDataForCustomLayer(e5, t5 = true) {
      let n5 = du(e5, new fl(0, 0, 0, 0, 0), t5), r5 = ue();
      return g(r5, e5.modelViewProjectionMatrix), { ...n5, mainMatrix: r5, tileMercatorCoords: [0, 0, 1, 1] };
    }
    getFastPathSimpleProjectionMatrix(e5, t5) {
    }
    getClippingPlane(e5) {
      return e5.clippingPlane;
    }
    getRayDirectionFromPixel(e5, t5) {
      return hu(e5, t5);
    }
  }, wu = class {
    constructor(e5, t5) {
      this._mercator = e5, this._verticalPerspective = t5;
    }
    _renderedMath(e5) {
      return El(e5) ? this._verticalPerspective : this._mercator;
    }
    getProjectionData(e5, t5) {
      let n5 = this._mercator.getProjectionData(e5.mercator, t5), r5 = du(e5.verticalPerspective, t5.overscaledTileID, t5.applyGlobeMatrix);
      return { mainMatrix: El(e5) ? r5.mainMatrix : n5.mainMatrix, clippingPlane: r5.clippingPlane, tileMercatorCoords: r5.tileMercatorCoords, tileOrigin: r5.tileOrigin, tileOriginPosition: r5.tileOriginPosition, projectionTransition: t5.applyGlobeMatrix ? e5.globeness : 0, fallbackMatrix: n5.fallbackMatrix, clipAntimeridian: r5.clipAntimeridian };
    }
    getProjectionDataForCustomLayer(e5, t5 = true) {
      let n5 = this._mercator.getProjectionDataForCustomLayer(e5.mercator, t5);
      if (!El(e5)) return n5;
      let r5 = this._verticalPerspective.getProjectionDataForCustomLayer(e5.verticalPerspective, t5);
      return r5.fallbackMatrix = n5.mainMatrix, r5.projectionTransition = e5.globeness, r5;
    }
    getFastPathSimpleProjectionMatrix(e5, t5) {
      return this._renderedMath(e5).getFastPathSimpleProjectionMatrix(Tl(e5), t5);
    }
    projectTileCoordinates(e5, t5, n5, r5, i5) {
      return this._renderedMath(e5).projectTileCoordinates(Tl(e5), t5, n5, r5, i5);
    }
    getPitchedTextCorrection(e5, t5, n5, r5) {
      return _e(this._mercator.getPitchedTextCorrection(e5.mercator, t5, n5, r5), this._verticalPerspective.getPitchedTextCorrection(e5.verticalPerspective, t5, n5, r5), e5.globeness);
    }
    getCircleRadiusCorrection(e5) {
      return this._renderedMath(e5).getCircleRadiusCorrection(Tl(e5));
    }
    getPixelScale(e5) {
      return _e(this._mercator.getPixelScale(e5.mercator), this._verticalPerspective.getPixelScale(e5.verticalPerspective), e5.globeness);
    }
    transformLightDirection(e5, t5) {
      return this._renderedMath(e5).transformLightDirection(Tl(e5), t5);
    }
    calculateFogMatrix(e5, t5) {
      return this._renderedMath(e5).calculateFogMatrix(Tl(e5), t5);
    }
    getVisibleUnwrappedCoordinates(e5, t5, n5) {
      return this._renderedMath(e5).getVisibleUnwrappedCoordinates(Tl(e5), t5, n5);
    }
    getCameraFrustum(e5) {
      return this._renderedMath(e5).getCameraFrustum(Tl(e5));
    }
    getClippingPlane(e5) {
      return this._renderedMath(e5).getClippingPlane(Tl(e5));
    }
    maxPitchScaleFactor(e5) {
      return this._mercator.maxPitchScaleFactor(e5.mercator);
    }
    getCameraAltitude(e5) {
      return this._renderedMath(e5).getCameraAltitude(Tl(e5));
    }
    getCameraLngLat(e5, t5) {
      return this._renderedMath(e5).getCameraLngLat(Tl(e5), t5);
    }
    getBounds(e5, t5) {
      return this._renderedMath(e5).getBounds(Tl(e5), t5);
    }
    isLocationOccluded(e5, t5, n5, r5, i5) {
      return this._renderedMath(e5).isLocationOccluded(Tl(e5), t5, n5, r5, i5);
    }
    locationToScreenPoint(e5, t5, n5, r5) {
      return this._renderedMath(e5).locationToScreenPoint(Tl(e5), t5, n5, r5);
    }
    screenPointToLocation(e5, t5, n5, r5) {
      return this._renderedMath(e5).screenPointToLocation(Tl(e5), t5, n5, r5);
    }
    screenPointToLocationAtElevation(e5, t5, n5, r5) {
      return this._renderedMath(e5).screenPointToLocationAtElevation(Tl(e5), t5, n5, r5);
    }
    screenPointToMercatorCoordinate(e5, t5, n5, r5) {
      return this._renderedMath(e5).screenPointToMercatorCoordinate(Tl(e5), t5, n5, r5);
    }
    screenTerrainPointToMercatorCoordinate(e5, t5, n5, r5) {
      return this._renderedMath(e5).screenTerrainPointToMercatorCoordinate(Tl(e5), t5, n5, r5);
    }
    isPointOnMapSurface(e5, t5, n5, r5) {
      return this._renderedMath(e5).isPointOnMapSurface(Tl(e5), t5, n5, r5);
    }
    getRayDirectionFromPixel(e5, t5) {
      return this._verticalPerspective.getRayDirectionFromPixel(e5.verticalPerspective, t5);
    }
    getCameraQueryGeometry(e5, t5) {
      return this._renderedMath(e5).getCameraQueryGeometry(Tl(e5), t5);
    }
  };
  const Tu = new $l(), Eu = new Cu(), Du = new wu(Tu, Eu);
  function Ou(e5) {
    switch (e5.projection) {
      case `mercator`:
        return Tu;
      case `vertical-perspective`:
        return Eu;
      case `globe`:
        return Du;
    }
  }
  function ku(e5, t5, n5) {
    let r5 = t5.paint.get(e5).value;
    return r5.kind === `constant` ? r5.value : n5.programConfigurations.get(t5.id).getMaxValue(e5);
  }
  function Au(e5) {
    return Math.sqrt(e5[0] * e5[0] + e5[1] * e5[1]);
  }
  function ju(e5, t5, n5, r5, i5) {
    if (!t5[0] && !t5[1]) return e5;
    let a5 = l.convert(t5)._mult(i5);
    n5 === `viewport` && a5._rotate(-r5);
    let o5 = [];
    for (let t6 of e5) o5.push(t6.sub(a5));
    return o5;
  }
  function Mu(e5) {
    let t5 = [];
    for (let n5 = 0; n5 < e5.length; n5++) {
      let r5 = e5[n5], i5 = t5.at(-1);
      (n5 === 0 || i5 && !r5.equals(i5)) && t5.push(r5);
    }
    return t5;
  }
  function Nu(e5, t5) {
    let n5 = [];
    for (let r5 of e5) {
      let e6 = Mu(r5), i5 = [];
      for (let n6 = 0; n6 < e6.length; n6++) {
        let r6 = e6[n6], a5 = e6[n6 - 1], o5 = e6[n6 + 1], s5 = n6 === 0 ? new l(0, 0) : r6.sub(a5)._unit()._perp(), c5 = n6 === e6.length - 1 ? new l(0, 0) : o5.sub(r6)._unit()._perp(), u = s5._add(c5)._unit(), d5 = u.x * c5.x + u.y * c5.y;
        d5 !== 0 && u._mult(1 / d5), i5.push(u._mult(t5)._add(r6));
      }
      n5.push(i5);
    }
    return n5;
  }
  function Pu({ queryGeometry: e5, size: t5 }, n5) {
    return Lc(e5, n5, t5);
  }
  function Fu({ queryGeometry: e5, size: t5, projectedCamera: n5, unwrappedTileID: r5, getElevation: i5 }, a5) {
    return Lc(e5, a5, t5 * (Ou(n5).projectTileCoordinates(n5, a5.x, a5.y, r5, i5?.(a5.x, a5.y)).signedDistanceFromCamera / n5.cameraToCenterDistance));
  }
  function Iu({ queryGeometry: e5, size: t5, projectedCamera: n5, unwrappedTileID: r5, getElevation: i5 }, a5) {
    let o5 = Ou(n5).projectTileCoordinates(n5, a5.x, a5.y, r5, i5?.(a5.x, a5.y)).signedDistanceFromCamera, s5 = t5 * (n5.cameraToCenterDistance / o5);
    return Lc(e5, zu(a5, n5, r5, i5), s5);
  }
  function Lu({ queryGeometry: e5, size: t5, projectedCamera: n5, unwrappedTileID: r5, getElevation: i5 }, a5) {
    return Lc(e5, zu(a5, n5, r5, i5), t5);
  }
  function Ru({ queryGeometry: e5, size: t5, projectedCamera: n5, unwrappedTileID: r5, getElevation: i5, pitchAlignment: a5 = `map`, pitchScale: o5 = `map` }, s5) {
    let c5 = a5 === `map` ? o5 === `map` ? Pu : Fu : o5 === `map` ? Iu : Lu, l5 = { queryGeometry: e5, size: t5, projectedCamera: n5, unwrappedTileID: r5, getElevation: i5 };
    for (let e6 of s5) for (let t6 of e6) if (c5(l5, t6)) return true;
    return false;
  }
  function zu(e5, t5, n5, r5) {
    let i5 = Ou(t5).projectTileCoordinates(t5, e5.x, e5.y, n5, r5?.(e5.x, e5.y)).point;
    return new l((i5.x * 0.5 + 0.5) * t5.width, (-i5.y * 0.5 + 0.5) * t5.height);
  }
  function Bu(e5, t5, n5, r5) {
    return e5.map((e6) => zu(e6, t5, n5, r5));
  }
  let Vu;
  const Hu = () => Vu ||= new Ho({ "circle-sort-key": new G(P.layout_circle[`circle-sort-key`], `circle-sort-key`) });
  let Uu;
  const Wu = () => Uu ||= new Ho({ "circle-radius": new G(P.paint_circle[`circle-radius`], `circle-radius`), "circle-color": new G(P.paint_circle[`circle-color`], `circle-color`), "circle-blur": new G(P.paint_circle[`circle-blur`], `circle-blur`), "circle-opacity": new G(P.paint_circle[`circle-opacity`], `circle-opacity`), "circle-translate": new W(P.paint_circle[`circle-translate`], `circle-translate`), "circle-translate-anchor": new W(P.paint_circle[`circle-translate-anchor`], `circle-translate-anchor`), "circle-pitch-scale": new W(P.paint_circle[`circle-pitch-scale`], `circle-pitch-scale`), "circle-pitch-alignment": new W(P.paint_circle[`circle-pitch-alignment`], `circle-pitch-alignment`), "circle-stroke-width": new G(P.paint_circle[`circle-stroke-width`], `circle-stroke-width`), "circle-stroke-color": new G(P.paint_circle[`circle-stroke-color`], `circle-stroke-color`), "circle-stroke-opacity": new G(P.paint_circle[`circle-stroke-opacity`], `circle-stroke-opacity`) });
  var Gu = { get paint() {
    return Wu();
  }, get layout() {
    return Hu();
  } }, Ku = class extends Go {
    constructor(e5, t5) {
      super(e5, Gu, t5);
    }
    createBucket(e5) {
      return new Fc(e5);
    }
    queryRadius(e5) {
      let t5 = e5;
      return ku(`circle-radius`, this, t5) + ku(`circle-stroke-width`, this, t5) + Au(this.paint.get(`circle-translate`));
    }
    queryIntersectsFeature({ queryGeometry: e5, feature: t5, featureState: n5, geometry: r5, projectedCamera: i5, pixelsToTileUnits: a5, unwrappedTileID: o5, getElevation: s5 }) {
      let c5 = ju(e5, this.paint.get(`circle-translate`), this.paint.get(`circle-translate-anchor`), -i5.bearingInRadians, a5), l5 = this.paint.get(`circle-radius`).evaluate(t5, n5) + this.paint.get(`circle-stroke-width`).evaluate(t5, n5), u = this.paint.get(`circle-pitch-scale`), d5 = this.paint.get(`circle-pitch-alignment`), f5, p3;
      return d5 === `map` ? (f5 = c5, p3 = l5 * a5) : (f5 = Bu(c5, i5, o5, s5), p3 = l5), Ru({ queryGeometry: f5, size: p3, projectedCamera: i5, unwrappedTileID: o5, getElevation: s5, pitchAlignment: d5, pitchScale: u }, r5);
    }
  };
  const qu = Jo([{ name: `a_pos`, components: 2, type: `Int16` }], 4), Ju = qu.members;
  function Yu(e5, t5, n5) {
    let r5 = n5.patternDependencies, i5 = false;
    for (let n6 of t5) {
      let t6 = n6.paint.get(`${e5}-pattern`);
      t6.isConstant() || (i5 = true);
      let a5 = t6.constantOr(null);
      a5 && (i5 = true, r5[a5.to] = true, r5[a5.from] = true);
    }
    return i5;
  }
  function Xu(e5, t5, n5, r5, i5) {
    let { zoom: a5 } = r5, o5 = i5.patternDependencies;
    for (let r6 of t5) {
      let t6 = r6.paint.get(`${e5}-pattern`).value;
      if (t6.kind !== `constant`) {
        let e6 = t6.evaluate({ zoom: a5 - 1 }, n5, {}, i5.availableImages), s5 = t6.evaluate({ zoom: a5 }, n5, {}, i5.availableImages), c5 = t6.evaluate({ zoom: a5 + 1 }, n5, {}, i5.availableImages);
        e6 = e6?.name ? e6.name : e6, s5 = s5?.name ? s5.name : s5, c5 = c5?.name ? c5.name : c5, o5[e6] = true, o5[s5] = true, o5[c5] = true, n5.patterns[r6.id] = { min: e6, mid: s5, max: c5 };
      }
    }
    return n5;
  }
  const Zu = /* @__PURE__ */ new Set();
  let Qu = false;
  function $u(e5, t5, n5 = 2) {
    let r5 = t5 && t5.length, i5 = r5 ? t5[0] * n5 : e5.length;
    Zu.size && Zu.clear();
    let a5 = ed(e5, 0, i5, n5, true), o5 = [];
    if (!a5 || a5.next === a5.prev) return o5;
    let s5 = 0, c5 = 0, l5 = 0;
    if (r5 && (a5 = cd(e5, t5, a5, n5)), e5.length > 80 * n5) {
      s5 = e5[0], c5 = e5[1];
      let t6 = s5, r6 = c5;
      for (let a6 = n5; a6 < i5; a6 += n5) {
        let n6 = e5[a6], i6 = e5[a6 + 1];
        n6 < s5 && (s5 = n6), i6 < c5 && (c5 = i6), n6 > t6 && (t6 = n6), i6 > r6 && (r6 = i6);
      }
      l5 = Math.max(t6 - s5, r6 - c5), l5 = l5 === 0 ? 0 : 32767 / l5;
    }
    return nd(a5, o5, s5, c5, l5), o5;
  }
  function ed(e5, t5, n5, r5, i5) {
    let a5 = null;
    if (i5 === Gd(e5, t5, n5, r5) > 0) for (let i6 = t5; i6 < n5; i6 += r5) a5 = Hd(i6 / r5 | 0, e5[i6], e5[i6 + 1], a5);
    else for (let i6 = n5 - r5; i6 >= t5; i6 -= r5) a5 = Hd(i6 / r5 | 0, e5[i6], e5[i6 + 1], a5);
    return a5 && Fd(a5, a5.next) && (Ud(a5), a5 = a5.next), a5;
  }
  function td(e5, t5 = e5) {
    let n5 = t5 === e5, r5 = e5, i5;
    do
      i5 = false, r5 !== r5.next && (Zu.size === 0 || !Zu.has(r5)) && (Fd(r5, r5.next) || Pd(r5.prev, r5, r5.next) === 0) ? ((n5 || r5 === t5) && (t5 = r5.prev), Qu = true, Ud(r5), r5 = r5.prev, i5 = true) : (n5 || r5 !== t5) && (r5 = r5.next, i5 = !n5);
    while (i5 || r5 !== t5);
    return t5;
  }
  function nd(e5, t5, n5, r5, i5) {
    i5 && Dd(e5, n5, r5, i5);
    let a5 = e5, o5 = false;
    for (; e5.prev !== e5.next; ) {
      let s5 = e5.prev, c5 = e5.next;
      if (Pd(s5, e5, c5) < 0 && (i5 ? id(e5, n5, r5, i5) : rd(e5))) t5.push(s5.i, e5.i, c5.i), Ud(e5), e5 = c5, a5 = c5;
      else if (e5 = c5, e5 === a5) {
        if (Qu = false, e5 = td(e5), Qu) {
          a5 = e5;
          continue;
        }
        if (!o5) {
          e5 = ad(e5, t5), a5 = e5, o5 = true;
          continue;
        }
        od(e5, t5, n5, r5, i5);
        break;
      }
    }
  }
  function rd(e5) {
    let t5 = e5.prev, n5 = e5, r5 = e5.next, i5 = t5.x, a5 = n5.x, o5 = r5.x, s5 = t5.y, c5 = n5.y, l5 = r5.y, u = Math.min(i5, a5, o5), d5 = Math.min(s5, c5, l5), f5 = Math.max(i5, a5, o5), p3 = Math.max(s5, c5, l5), m3 = r5.next;
    for (; m3 !== t5; ) {
      if (m3.x >= u && m3.x <= f5 && m3.y >= d5 && m3.y <= p3 && (i5 !== m3.x || s5 !== m3.y) && Md(i5, s5, a5, c5, o5, l5, m3.x, m3.y) && Pd(m3.prev, m3, m3.next) >= 0) return false;
      m3 = m3.next;
    }
    return true;
  }
  function id(e5, t5, n5, r5) {
    let i5 = e5.prev, a5 = e5, o5 = e5.next, s5 = i5.x, c5 = a5.x, l5 = o5.x, u = i5.y, d5 = a5.y, f5 = o5.y, p3 = Math.min(s5, c5, l5), m3 = Math.min(u, d5, f5), h3 = Math.max(s5, c5, l5), g3 = Math.max(u, d5, f5), _3 = Ad(p3, m3, t5, n5, r5), v3 = Ad(h3, g3, t5, n5, r5), y3 = e5.prevZ;
    for (; y3 && y3.z >= _3; ) {
      if (y3.x >= p3 && y3.x <= h3 && y3.y >= m3 && y3.y <= g3 && y3 !== o5 && (s5 !== y3.x || u !== y3.y) && Md(s5, u, c5, d5, l5, f5, y3.x, y3.y) && Pd(y3.prev, y3, y3.next) >= 0) return false;
      y3 = y3.prevZ;
    }
    let b3 = e5.nextZ;
    for (; b3 && b3.z <= v3; ) {
      if (b3.x >= p3 && b3.x <= h3 && b3.y >= m3 && b3.y <= g3 && b3 !== o5 && (s5 !== b3.x || u !== b3.y) && Md(s5, u, c5, d5, l5, f5, b3.x, b3.y) && Pd(b3.prev, b3, b3.next) >= 0) return false;
      b3 = b3.nextZ;
    }
    return true;
  }
  function ad(e5, t5) {
    let n5 = e5, r5 = false;
    do {
      let i5 = n5.prev, a5 = n5.next.next;
      Id(i5, n5, n5.next, a5, false) && zd(i5, a5) && zd(a5, i5) && (t5.push(i5.i, n5.i, a5.i), Ud(n5), Ud(n5.next), n5 = e5 = a5, r5 = true), n5 = n5.next;
    } while (n5 !== e5);
    return r5 ? td(n5) : n5;
  }
  function od(e5, t5, n5, r5, i5) {
    let a5 = e5;
    do {
      let e6 = a5.next.next;
      for (; e6 !== a5.prev; ) {
        if (a5.i !== e6.i && Nd(a5, e6)) {
          let o5 = Vd(a5, e6);
          a5 = td(a5, a5.next), o5 = td(o5, o5.next), nd(a5, t5, n5, r5, i5), nd(o5, t5, n5, r5, i5);
          return;
        }
        e6 = e6.next;
      }
      a5 = a5.next;
    } while (a5 !== e5);
  }
  let sd = false;
  function cd(e5, t5, n5, r5) {
    let i5 = [];
    for (let n6 = 0, a5 = t5.length; n6 < a5; n6++) {
      let o5 = ed(e5, t5[n6] * r5, n6 < a5 - 1 ? t5[n6 + 1] * r5 : e5.length, r5, false);
      o5 === o5.next && Zu.add(o5), i5.push(jd(o5));
    }
    i5.sort(ld), hd(e5.length / r5, t5.length), gd(n5, n5), sd = true;
    for (let e6 = 0; e6 < i5.length; e6++) n5 = ud(i5[e6], n5);
    return sd = false, td(n5);
  }
  function ld(e5, t5) {
    return e5.x - t5.x || e5.y - t5.y || (e5.next.y - e5.y) / (e5.next.x - e5.x) - (t5.next.y - t5.y) / (t5.next.x - t5.x);
  }
  function ud(e5, t5) {
    let n5 = bd(e5, t5);
    if (!n5) return t5;
    let r5 = Vd(n5, e5);
    return gd(n5, r5.next.next), td(r5, r5.next), td(n5, n5.next);
  }
  let dd = /* @__PURE__ */ new Float64Array(), fd = 0;
  const pd = [], md = [];
  function hd(e5, t5) {
    let n5 = Math.ceil((e5 + 2 * t5) / 16) + t5 + 2;
    dd.length < n5 * 4 && (dd = new Float64Array(n5 * 4)), fd = 0;
  }
  function gd(e5, t5) {
    let n5 = e5;
    do {
      let e6 = fd++;
      pd[e6] = n5;
      let r5 = n5.x, i5 = n5.y, a5 = n5.x, o5 = n5.y, s5 = 0;
      do {
        let t6 = n5.next;
        n5.z = e6, t6.x < r5 && (r5 = t6.x), t6.x > a5 && (a5 = t6.x), t6.y < i5 && (i5 = t6.y), t6.y > o5 && (o5 = t6.y), n5 = t6;
      } while (++s5 < 16 && n5 !== t5);
      md[e6] = n5;
      let c5 = e6 * 4;
      dd[c5] = r5, dd[c5 + 1] = i5, dd[c5 + 2] = a5, dd[c5 + 3] = o5;
    } while (n5 !== t5);
  }
  function _d(e5, t5) {
    let n5 = e5.z * 4;
    t5.x < dd[n5] && (dd[n5] = t5.x), t5.y < dd[n5 + 1] && (dd[n5 + 1] = t5.y), t5.x > dd[n5 + 2] && (dd[n5 + 2] = t5.x), t5.y > dd[n5 + 3] && (dd[n5 + 3] = t5.y);
  }
  function vd(e5) {
    let t5 = md[e5];
    for (; t5.prev.next !== t5; ) t5 = t5.next;
    return md[e5] = t5, t5;
  }
  function yd(e5) {
    let t5 = pd[e5];
    for (; t5.prev.next !== t5; ) t5 = t5.next;
    return pd[e5] = t5, t5;
  }
  function bd(e5, t5) {
    let n5 = t5, r5 = e5.x, i5 = e5.y, a5 = -1 / 0, o5;
    if (Fd(e5, n5)) return n5;
    for (let t6 = 0, s6 = 0; t6 < fd; t6++, s6 += 4) {
      if (i5 < dd[s6 + 1] || i5 > dd[s6 + 3] || dd[s6] > r5 || dd[s6 + 2] <= a5) continue;
      let c6 = vd(t6);
      n5 = yd(t6);
      do {
        if (n5.prev.next === n5) {
          if (Fd(e5, n5.next)) return n5.next;
          if (i5 <= n5.y && i5 >= n5.next.y && n5.next.y !== n5.y) {
            let e6 = n5.x + (i5 - n5.y) * (n5.next.x - n5.x) / (n5.next.y - n5.y);
            if (e6 <= r5 && e6 > a5 && (a5 = e6, o5 = n5.x < n5.next.x ? n5 : n5.next, e6 === r5)) return o5;
          }
        }
        n5 = n5.next;
      } while (n5 !== c6);
    }
    if (!o5) return null;
    let s5 = o5.x, c5 = o5.y, l5 = Math.min(i5, c5), u = Math.max(i5, c5), d5 = 1 / 0;
    for (let t6 = 0, f5 = 0; t6 < fd; t6++, f5 += 4) {
      if (dd[f5 + 2] < s5 || dd[f5] > r5 || dd[f5 + 3] < l5 || dd[f5 + 1] > u) continue;
      let p3 = vd(t6);
      n5 = yd(t6);
      do {
        if (n5.prev.next === n5 && r5 >= n5.x && n5.x >= s5 && r5 !== n5.x && Md(i5 < c5 ? r5 : a5, i5, s5, c5, i5 < c5 ? a5 : r5, i5, n5.x, n5.y)) {
          let t7 = Math.abs(i5 - n5.y) / (r5 - n5.x);
          (zd(n5, e5) || n5.y === i5 && n5.next.y === i5 && n5.next.x > r5) && (t7 < d5 || t7 === d5 && (n5.x > o5.x || n5.x === o5.x && xd(o5, n5))) && (o5 = n5, d5 = t7);
        }
        n5 = n5.next;
      } while (n5 !== p3);
    }
    return o5;
  }
  function xd(e5, t5) {
    return Pd(e5.prev, e5, t5.prev) < 0 && Pd(t5.next, e5, e5.next) < 0;
  }
  const Sd = [];
  let Cd = [], wd = /* @__PURE__ */ new Uint32Array(), Td = /* @__PURE__ */ new Uint32Array();
  const Ed = /* @__PURE__ */ new Uint32Array(256);
  function Dd(e5, t5, n5, r5) {
    let i5 = e5, a5 = 0;
    do
      i5.z = Ad(i5.x, i5.y, t5, n5, r5), Sd[a5++] = i5, i5 = i5.next;
    while (i5 !== e5);
    Od(a5);
    let o5 = null;
    for (let e6 = 0; e6 < a5; e6++) {
      let t6 = Sd[e6];
      t6.prevZ = o5, o5 && (o5.nextZ = t6), o5 = t6;
    }
    o5.nextZ = null, Sd.fill(null, 0, a5), Cd.fill(null, 0, a5);
  }
  function Od(e5) {
    if (e5 <= 32) for (let t5 = 1; t5 < e5; t5++) {
      let e6 = Sd[t5], n5 = e6.z, r5 = t5 - 1;
      for (; r5 >= 0 && Sd[r5].z > n5; ) Sd[r5 + 1] = Sd[r5], r5--;
      Sd[r5 + 1] = e6;
    }
    else {
      wd.length < e5 && (wd = new Uint32Array(e5), Td = new Uint32Array(e5), Cd = Array(e5));
      for (let t5 = 0; t5 < e5; t5++) wd[t5] = Sd[t5].z;
      kd(e5, Sd, wd, Cd, Td, 0), kd(e5, Cd, Td, Sd, wd, 8), kd(e5, Sd, wd, Cd, Td, 16), kd(e5, Cd, Td, Sd, wd, 24);
    }
  }
  function kd(e5, t5, n5, r5, i5, a5) {
    Ed.fill(0);
    for (let t6 = 0; t6 < e5; t6++) Ed[n5[t6] >>> a5 & 255]++;
    let o5 = 0;
    for (let e6 = 0; e6 < 256; e6++) {
      let t6 = Ed[e6];
      Ed[e6] = o5, o5 += t6;
    }
    for (let o6 = 0; o6 < e5; o6++) {
      let e6 = n5[o6], s5 = Ed[e6 >>> a5 & 255]++;
      r5[s5] = t5[o6], i5[s5] = e6;
    }
  }
  function Ad(e5, t5, n5, r5, i5) {
    return e5 = (e5 - n5) * i5 | 0, t5 = (t5 - r5) * i5 | 0, e5 = (e5 | e5 << 8) & 16711935, e5 = (e5 | e5 << 4) & 252645135, e5 = (e5 | e5 << 2) & 858993459, e5 = (e5 | e5 << 1) & 1431655765, t5 = (t5 | t5 << 8) & 16711935, t5 = (t5 | t5 << 4) & 252645135, t5 = (t5 | t5 << 2) & 858993459, t5 = (t5 | t5 << 1) & 1431655765, e5 | t5 << 1;
  }
  function jd(e5) {
    let t5 = e5, n5 = e5;
    do
      (t5.x < n5.x || t5.x === n5.x && t5.y < n5.y) && (n5 = t5), t5 = t5.next;
    while (t5 !== e5);
    return n5;
  }
  function Md(e5, t5, n5, r5, i5, a5, o5, s5) {
    return (i5 - o5) * (t5 - s5) >= (e5 - o5) * (a5 - s5) && (e5 - o5) * (r5 - s5) >= (n5 - o5) * (t5 - s5) && (n5 - o5) * (a5 - s5) >= (i5 - o5) * (r5 - s5);
  }
  function Nd(e5, t5) {
    let n5 = Fd(e5, t5) && Pd(e5.prev, e5, e5.next) > 0 && Pd(t5.prev, t5, t5.next) > 0;
    return e5.next.i !== t5.i && (n5 || zd(e5, t5) && zd(t5, e5) && (Pd(e5.prev, e5, t5.prev) !== 0 || Pd(e5, t5.prev, t5) !== 0)) && !Rd(e5, t5) && (n5 || Bd(e5, t5));
  }
  function Pd(e5, t5, n5) {
    return (t5.y - e5.y) * (n5.x - t5.x) - (t5.x - e5.x) * (n5.y - t5.y);
  }
  function Fd(e5, t5) {
    return e5.x === t5.x && e5.y === t5.y;
  }
  function Id(e5, t5, n5, r5, i5 = true) {
    let a5 = Pd(e5, t5, n5), o5 = Pd(e5, t5, r5), s5 = Pd(n5, r5, e5), c5 = Pd(n5, r5, t5);
    return (a5 > 0 && o5 < 0 || a5 < 0 && o5 > 0) && (s5 > 0 && c5 < 0 || s5 < 0 && c5 > 0) ? true : i5 ? !!(a5 === 0 && Ld(e5, n5, t5) || o5 === 0 && Ld(e5, r5, t5) || s5 === 0 && Ld(n5, e5, r5) || c5 === 0 && Ld(n5, t5, r5)) : false;
  }
  function Ld(e5, t5, n5) {
    return t5.x <= Math.max(e5.x, n5.x) && t5.x >= Math.min(e5.x, n5.x) && t5.y <= Math.max(e5.y, n5.y) && t5.y >= Math.min(e5.y, n5.y);
  }
  function Rd(e5, t5) {
    let n5 = Math.min(e5.x, t5.x), r5 = Math.max(e5.x, t5.x), i5 = Math.min(e5.y, t5.y), a5 = Math.max(e5.y, t5.y), o5 = e5;
    do {
      let s5 = o5.next;
      if (o5.x > r5 && s5.x > r5 || o5.x < n5 && s5.x < n5 || o5.y > a5 && s5.y > a5 || o5.y < i5 && s5.y < i5) o5 = s5;
      else {
        if (o5.i !== e5.i && s5.i !== e5.i && o5.i !== t5.i && s5.i !== t5.i && Id(o5, s5, e5, t5)) return true;
        o5 = s5;
      }
    } while (o5 !== e5);
    return false;
  }
  function zd(e5, t5) {
    return Pd(e5.prev, e5, e5.next) < 0 ? Pd(e5, t5, e5.next) >= 0 && Pd(e5, e5.prev, t5) >= 0 : Pd(e5, t5, e5.prev) < 0 || Pd(e5, e5.next, t5) < 0;
  }
  function Bd(e5, t5) {
    let n5 = e5, r5 = false, i5 = (e5.x + t5.x) / 2, a5 = (e5.y + t5.y) / 2;
    do {
      let e6 = n5.next;
      n5.y > a5 != e6.y > a5 && i5 < (e6.x - n5.x) * (a5 - n5.y) / (e6.y - n5.y) + n5.x && (r5 = !r5), n5 = e6;
    } while (n5 !== e5);
    return r5;
  }
  function Vd(e5, t5) {
    let n5 = Wd(e5.i, e5.x, e5.y), r5 = Wd(t5.i, t5.x, t5.y), i5 = e5.next, a5 = t5.prev;
    return e5.next = t5, t5.prev = e5, n5.next = i5, i5.prev = n5, r5.next = n5, n5.prev = r5, a5.next = r5, r5.prev = a5, r5;
  }
  function Hd(e5, t5, n5, r5) {
    let i5 = Wd(e5, t5, n5);
    return r5 ? (i5.next = r5.next, i5.prev = r5, r5.next.prev = i5, r5.next = i5) : (i5.prev = i5, i5.next = i5), i5;
  }
  function Ud(e5) {
    e5.next.prev = e5.prev, e5.prev.next = e5.next, e5.prevZ && (e5.prevZ.nextZ = e5.nextZ), e5.nextZ && (e5.nextZ.prevZ = e5.prevZ), sd && _d(e5.prev, e5.next);
  }
  function Wd(e5, t5, n5) {
    return { i: e5, x: t5, y: n5, prev: null, next: null, z: 0, prevZ: null, nextZ: null };
  }
  function Gd(e5, t5, n5, r5) {
    let i5 = 0;
    for (let a5 = t5, o5 = n5 - r5; a5 < n5; a5 += r5) i5 += (e5[o5] - e5[a5]) * (e5[a5 + 1] + e5[o5 + 1]), o5 = a5;
    return i5;
  }
  var Kd = class {
    constructor(e5, t5) {
      if (t5 > e5) throw Error(`Min granularity must not be greater than base granularity.`);
      this._baseZoomGranularity = e5, this._minGranularity = t5;
    }
    getGranularityForZoomLevel(e5) {
      let t5 = 1 << e5;
      return Math.max(Math.floor(this._baseZoomGranularity / t5), this._minGranularity, 1);
    }
  }, qd = class e5 {
    constructor(e6) {
      this.fill = e6.fill, this.line = e6.line, this.tile = e6.tile, this.stencil = e6.stencil, this.circle = e6.circle;
    }
    static {
      this.noSubdivision = new e5({ fill: new Kd(0, 0), line: new Kd(0, 0), tile: new Kd(0, 0), stencil: new Kd(0, 0), circle: 1 });
    }
  };
  H(`SubdivisionGranularityExpression`, Kd), H(`SubdivisionGranularitySetting`, qd);
  const Jd = -32768, Yd = 32767;
  var Xd = class {
    constructor(e5, t5) {
      this._vertexBuffer = [], this._vertexDictionary = /* @__PURE__ */ new Map(), this._used = false, this._granularity = e5, this._granularityCellSize = j / e5, this._canonical = t5;
    }
    _getKey(e5, t5) {
      return e5 += 32768, t5 += 32768, e5 << 16 | t5;
    }
    _vertexToIndex(e5, t5) {
      if (e5 < -32768 || t5 < -32768 || e5 > 32767 || t5 > 32767) throw Error(`Vertex coordinates are out of signed 16 bit integer range.`);
      let n5 = Math.round(e5) | 0, r5 = Math.round(t5) | 0, i5 = this._getKey(n5, r5), a5 = this._vertexDictionary.get(i5);
      if (a5 !== void 0) return a5;
      let o5 = this._vertexBuffer.length / 2;
      return this._vertexDictionary.set(i5, o5), this._vertexBuffer.push(n5, r5), o5;
    }
    _subdivideTrianglesScanline(e5, t5) {
      if (this._granularity < 2) return nf(this._vertexBuffer, tf(e5, t5));
      let n5 = [], r5 = e5.length;
      for (let i5 = 0; i5 < r5; i5 += 3) {
        let r6 = [t5[e5[i5 + 0]], t5[e5[i5 + 1]], t5[e5[i5 + 2]]], a5 = [this._vertexBuffer[r6[0] * 2 + 0], this._vertexBuffer[r6[0] * 2 + 1], this._vertexBuffer[r6[1] * 2 + 0], this._vertexBuffer[r6[1] * 2 + 1], this._vertexBuffer[r6[2] * 2 + 0], this._vertexBuffer[r6[2] * 2 + 1]], o5 = 1 / 0, s5 = 1 / 0, c5 = -1 / 0, l5 = -1 / 0;
        for (let e6 = 0; e6 < 3; e6++) {
          let t6 = a5[e6 * 2], n6 = a5[e6 * 2 + 1];
          o5 = Math.min(o5, t6), c5 = Math.max(c5, t6), s5 = Math.min(s5, n6), l5 = Math.max(l5, n6);
        }
        if (o5 === c5 || s5 === l5) continue;
        let u = Math.floor(o5 / this._granularityCellSize), d5 = Math.ceil(c5 / this._granularityCellSize), f5 = Math.floor(s5 / this._granularityCellSize), p3 = Math.ceil(l5 / this._granularityCellSize);
        if (u === d5 && f5 === p3) n5.push(...r6);
        else for (let e6 = f5; e6 < p3; e6++) {
          let t6 = this._scanlineGenerateVertexRingForCellRow(e6, a5, r6);
          rf(this._vertexBuffer, t6, n5);
        }
      }
      return n5;
    }
    _scanlineGenerateVertexRingForCellRow(e5, t5, n5) {
      let r5 = e5 * this._granularityCellSize, i5 = r5 + this._granularityCellSize, a5 = [];
      for (let e6 = 0; e6 < 3; e6++) {
        let o5 = t5[e6 * 2], s5 = t5[e6 * 2 + 1], c5 = t5[(e6 + 1) * 2 % 6], l5 = t5[((e6 + 1) * 2 + 1) % 6], u = t5[(e6 + 2) * 2 % 6], d5 = t5[((e6 + 2) * 2 + 1) % 6], f5 = c5 - o5, p3 = l5 - s5, m3 = f5 === 0, h3 = p3 === 0, g3 = (r5 - s5) / p3, _3 = (i5 - s5) / p3, v3 = Math.min(g3, _3), y3 = Math.max(g3, _3);
        if (!h3 && (v3 >= 1 || y3 <= 0) || h3 && (s5 < r5 || s5 > i5)) {
          l5 >= r5 && l5 <= i5 && a5.push(n5[(e6 + 1) % 3]);
          continue;
        }
        if (!h3 && v3 > 0) {
          let e7 = o5 + f5 * v3, t6 = s5 + p3 * v3;
          a5.push(this._vertexToIndex(e7, t6));
        }
        let b3 = o5 + f5 * Math.max(v3, 0), x3 = o5 + f5 * Math.min(y3, 1);
        if (m3 || this._generateIntraEdgeVertices(a5, o5, s5, c5, l5, b3, x3), !h3 && y3 < 1) {
          let e7 = o5 + f5 * y3, t6 = s5 + p3 * y3;
          a5.push(this._vertexToIndex(e7, t6));
        }
        (h3 || l5 >= r5 && l5 <= i5) && a5.push(n5[(e6 + 1) % 3]), !h3 && (l5 <= r5 || l5 >= i5) && this._generateInterEdgeVertices(a5, o5, s5, c5, l5, u, d5, x3, r5, i5);
      }
      return a5;
    }
    _generateIntraEdgeVertices(e5, t5, n5, r5, i5, a5, o5) {
      let s5 = r5 - t5, c5 = i5 - n5, l5 = c5 === 0, u = l5 ? Math.min(t5, r5) : Math.min(a5, o5), d5 = l5 ? Math.max(t5, r5) : Math.max(a5, o5), f5 = Math.floor(u / this._granularityCellSize) + 1, p3 = Math.ceil(d5 / this._granularityCellSize) - 1;
      if (l5 ? t5 < r5 : a5 < o5) for (let r6 = f5; r6 <= p3; r6++) {
        let i6 = r6 * this._granularityCellSize, a6 = n5 + c5 * (i6 - t5) / s5;
        e5.push(this._vertexToIndex(i6, a6));
      }
      else for (let r6 = p3; r6 >= f5; r6--) {
        let i6 = r6 * this._granularityCellSize, a6 = n5 + c5 * (i6 - t5) / s5;
        e5.push(this._vertexToIndex(i6, a6));
      }
    }
    _generateInterEdgeVertices(e5, t5, n5, r5, i5, a5, o5, s5, c5, l5) {
      let u = i5 - n5, d5 = a5 - r5, f5 = o5 - i5, p3 = (c5 - i5) / f5, m3 = (l5 - i5) / f5, h3 = Math.min(p3, m3), g3 = Math.max(p3, m3), _3 = r5 + d5 * h3, v3 = Math.floor(Math.min(_3, s5) / this._granularityCellSize) + 1, y3 = Math.ceil(Math.max(_3, s5) / this._granularityCellSize) - 1, b3 = s5 < _3, x3 = f5 === 0;
      if (x3 && (o5 === c5 || o5 === l5)) return;
      if (x3 || h3 >= 1 || g3 <= 0) {
        let e6 = t5 - a5, r6 = n5 - o5, i6 = (c5 - o5) / r6, u5 = (l5 - o5) / r6, d6 = a5 + e6 * Math.min(i6, u5);
        v3 = Math.floor(Math.min(d6, s5) / this._granularityCellSize) + 1, y3 = Math.ceil(Math.max(d6, s5) / this._granularityCellSize) - 1, b3 = s5 < d6;
      }
      let S3 = u > 0 ? l5 : c5;
      if (b3) for (let t6 = v3; t6 <= y3; t6++) {
        let n6 = t6 * this._granularityCellSize;
        e5.push(this._vertexToIndex(n6, S3));
      }
      else for (let t6 = y3; t6 >= v3; t6--) {
        let n6 = t6 * this._granularityCellSize;
        e5.push(this._vertexToIndex(n6, S3));
      }
    }
    _generateOutline(e5, t5) {
      let n5 = [], r5 = 0;
      for (let i5 of e5) {
        let e6 = this._granularity < 2 ? this._ringPathIndices(i5, r5, t5) : this._pointArrayToIndices(Qd(i5, this._granularity, true));
        r5 += i5.length;
        let a5 = [];
        for (let t6 = 1; t6 < e6.length; t6++) a5.push(e6[t6 - 1]), a5.push(e6[t6]);
        n5.push(a5);
      }
      return n5;
    }
    _ringPathIndices(e5, t5, n5) {
      let r5 = n5.slice(t5, t5 + e5.length);
      return r5.length >= 2 && $d(e5) && r5.push(r5[0]), r5;
    }
    _handlePoles(e5) {
      let t5 = false, n5 = false;
      this._canonical && (this._canonical.y === 0 && (t5 = true), this._canonical.y === (1 << this._canonical.z) - 1 && (n5 = true)), (t5 || n5) && this._fillPoles(e5, t5, n5);
    }
    _ensureNoPoleVertices() {
      let e5 = this._vertexBuffer;
      for (let t5 = 0; t5 < e5.length; t5 += 2) {
        let n5 = e5[t5 + 1];
        n5 === -32768 && (e5[t5 + 1] = -32767), n5 === 32767 && (e5[t5 + 1] = 32766);
      }
    }
    _generatePoleQuad(e5, t5, n5, r5, i5, a5) {
      r5 > i5 == (a5 === -32768) ? (e5.push(n5), e5.push(t5), e5.push(this._vertexToIndex(r5, a5)), e5.push(this._vertexToIndex(i5, a5)), e5.push(n5), e5.push(this._vertexToIndex(r5, a5))) : (e5.push(t5), e5.push(n5), e5.push(this._vertexToIndex(r5, a5)), e5.push(n5), e5.push(this._vertexToIndex(i5, a5)), e5.push(this._vertexToIndex(r5, a5)));
    }
    _fillPoles(e5, t5, n5) {
      let r5 = this._vertexBuffer, i5 = j, a5 = e5.length;
      for (let o5 = 2; o5 < a5; o5 += 3) {
        let a6 = e5[o5 - 2], s5 = e5[o5 - 1], c5 = e5[o5], l5 = r5[a6 * 2], u = r5[a6 * 2 + 1], d5 = r5[s5 * 2], f5 = r5[s5 * 2 + 1], p3 = r5[c5 * 2], m3 = r5[c5 * 2 + 1];
        t5 && (u === 0 && f5 === 0 && this._generatePoleQuad(e5, a6, s5, l5, d5, Jd), f5 === 0 && m3 === 0 && this._generatePoleQuad(e5, s5, c5, d5, p3, Jd), m3 === 0 && u === 0 && this._generatePoleQuad(e5, c5, a6, p3, l5, Jd)), n5 && (u === i5 && f5 === i5 && this._generatePoleQuad(e5, a6, s5, l5, d5, Yd), f5 === i5 && m3 === i5 && this._generatePoleQuad(e5, s5, c5, d5, p3, Yd), m3 === i5 && u === i5 && this._generatePoleQuad(e5, c5, a6, p3, l5, Yd));
      }
    }
    _initializeVertices(e5) {
      let t5 = [];
      for (let n5 = 0; n5 < e5.length; n5 += 2) t5.push(this._vertexToIndex(e5[n5], e5[n5 + 1]));
      return t5;
    }
    subdividePolygonInternal(e5, t5) {
      if (this._used) throw Error(`Subdivision: multiple use not allowed.`);
      this._used = true;
      let { flattened: n5, holeIndices: r5 } = ef(e5), i5 = this._initializeVertices(n5), a5;
      try {
        let e6 = $u(n5, r5);
        a5 = this._subdivideTrianglesScanline(e6, i5);
      } catch (e6) {
        console.error(e6);
      }
      let o5 = [];
      return t5 && (o5 = this._generateOutline(e5, i5)), this._ensureNoPoleVertices(), this._handlePoles(a5), this._granularity >= 2 && this._canonical?.z === 0 && (a5 = this._removeTrianglesOutsideTileX(a5), o5 = o5.map((e6) => this._removeLinesOutsideTileX(e6))), { verticesFlattened: this._vertexBuffer, indicesTriangles: a5, indicesLineList: o5 };
    }
    _vertexOutsideTileX(e5) {
      let t5 = this._vertexBuffer[e5 * 2];
      return t5 < 0 || t5 > 8192;
    }
    _removeTrianglesOutsideTileX(e5) {
      let t5 = [];
      for (let n5 = 0; n5 < e5.length; n5 += 3) this._vertexOutsideTileX(e5[n5]) || this._vertexOutsideTileX(e5[n5 + 1]) || this._vertexOutsideTileX(e5[n5 + 2]) || t5.push(e5[n5], e5[n5 + 1], e5[n5 + 2]);
      return t5;
    }
    _removeLinesOutsideTileX(e5) {
      let t5 = [];
      for (let n5 = 0; n5 < e5.length; n5 += 2) this._vertexOutsideTileX(e5[n5]) || this._vertexOutsideTileX(e5[n5 + 1]) || t5.push(e5[n5], e5[n5 + 1]);
      return t5;
    }
    _pointArrayToIndices(e5) {
      let t5 = [];
      for (let n5 of e5) t5.push(this._vertexToIndex(n5.x, n5.y));
      return t5;
    }
  };
  function Zd(e5, t5, n5, r5 = true) {
    return new Xd(n5, t5).subdividePolygonInternal(e5, r5);
  }
  function Qd(e5, t5, n5 = false) {
    if (!e5 || e5.length < 1 || e5.length < 2) return [];
    let r5 = n5 && $d(e5);
    if (t5 < 2) return r5 ? [...e5, e5[0]] : [...e5];
    let i5 = Math.floor(j / t5), a5 = [];
    a5.push(new l(e5[0].x, e5[0].y));
    let o5 = e5.length, s5 = r5 ? o5 : o5 - 1;
    for (let t6 = 0; t6 < s5; t6++) {
      let n6 = e5[t6], r6 = t6 < o5 - 1 ? e5[t6 + 1] : e5[0], s6 = n6.x, c5 = n6.y, u = r6.x, d5 = r6.y, f5 = s6 !== u, p3 = c5 !== d5;
      if (!f5 && !p3) continue;
      let m3 = u - s6, h3 = d5 - c5, g3 = Math.abs(m3), _3 = Math.abs(h3), v3 = s6, y3 = c5;
      for (; ; ) {
        let e6 = m3 > 0 ? (Math.floor(v3 / i5) + 1) * i5 : (Math.ceil(v3 / i5) - 1) * i5, t7 = h3 > 0 ? (Math.floor(y3 / i5) + 1) * i5 : (Math.ceil(y3 / i5) - 1) * i5, n7 = Math.abs(v3 - e6), r7 = Math.abs(y3 - t7), o6 = Math.abs(v3 - u), s7 = Math.abs(y3 - d5), c6 = f5 ? n7 / g3 : 1 / 0, b5 = p3 ? r7 / _3 : 1 / 0;
        if ((o6 <= n7 || !f5) && (s7 <= r7 || !p3)) break;
        if (c6 < b5 && f5 || !p3) {
          v3 = e6, y3 += h3 * c6;
          let t8 = new l(v3, Math.round(y3));
          (a5[a5.length - 1].x !== t8.x || a5[a5.length - 1].y !== t8.y) && a5.push(t8);
        } else {
          v3 += m3 * b5, y3 = t7;
          let e7 = new l(Math.round(v3), y3);
          (a5[a5.length - 1].x !== e7.x || a5[a5.length - 1].y !== e7.y) && a5.push(e7);
        }
      }
      let b3 = new l(u, d5);
      (a5[a5.length - 1].x !== b3.x || a5[a5.length - 1].y !== b3.y) && a5.push(b3);
    }
    return a5;
  }
  function $d(e5) {
    return !e5[0].equals(e5[e5.length - 1]);
  }
  function ef(e5) {
    let t5 = [], n5 = [];
    for (let r5 of e5) if (r5.length !== 0) {
      r5 !== e5[0] && t5.push(n5.length / 2);
      for (let e6 of r5) n5.push(e6.x), n5.push(e6.y);
    }
    return { flattened: n5, holeIndices: t5 };
  }
  function tf(e5, t5) {
    let n5 = Array(e5.length);
    for (let r5 = 0; r5 < e5.length; r5++) n5[r5] = t5[e5[r5]];
    return n5;
  }
  function nf(e5, t5) {
    let n5 = [];
    for (let r5 = 0; r5 < t5.length; r5 += 3) {
      let i5 = t5[r5], a5 = t5[r5 + 1], o5 = t5[r5 + 2], s5 = e5[i5 * 2], c5 = e5[i5 * 2 + 1], l5 = e5[a5 * 2], u = e5[a5 * 2 + 1], d5 = e5[o5 * 2], f5 = e5[o5 * 2 + 1], p3 = l5 - s5, m3 = u - c5, h3 = d5 - s5;
      p3 * (f5 - c5) - m3 * h3 > 0 ? (n5.push(i5), n5.push(o5), n5.push(a5)) : (n5.push(i5), n5.push(a5), n5.push(o5));
    }
    return n5;
  }
  function rf(e5, t5, n5) {
    if (t5.length === 0) throw Error(`Subdivision vertex ring is empty.`);
    let r5 = 0, i5 = e5[t5[0] * 2];
    for (let n6 = 1; n6 < t5.length; n6++) {
      let a6 = e5[t5[n6] * 2];
      a6 < i5 && (i5 = a6, r5 = n6);
    }
    let a5 = t5.length, o5 = r5, s5 = (o5 + 1) % a5;
    for (; ; ) {
      let r6 = o5 - 1 >= 0 ? o5 - 1 : a5 - 1, i6 = (s5 + 1) % a5, c5 = e5[t5[r6] * 2], l5 = e5[t5[r6] * 2 + 1], u = e5[t5[i6] * 2], d5 = e5[t5[i6] * 2 + 1], f5 = e5[t5[o5] * 2], p3 = e5[t5[o5] * 2 + 1], m3 = e5[t5[s5] * 2], h3 = e5[t5[s5] * 2 + 1], g3 = false;
      if (c5 < u) g3 = true;
      else if (c5 > u) g3 = false;
      else {
        let e6 = h3 - p3, t6 = -(m3 - f5), n6 = p3 < h3 ? 1 : -1;
        ((c5 - f5) * e6 + (l5 - p3) * t6) * n6 > ((u - f5) * e6 + (d5 - p3) * t6) * n6 && (g3 = true);
      }
      if (g3) {
        let e6 = t5[r6], i7 = t5[o5], c6 = t5[s5];
        e6 !== i7 && e6 !== c6 && i7 !== c6 && n5.push(c6, i7, e6), o5--, o5 < 0 && (o5 = a5 - 1);
      } else {
        let e6 = t5[i6], r7 = t5[o5], c6 = t5[s5];
        e6 !== r7 && e6 !== c6 && r7 !== c6 && n5.push(c6, r7, e6), s5++, s5 >= a5 && (s5 = 0);
      }
      if (r6 === i6) break;
    }
  }
  function af(e5, t5, n5, r5, i5, a5, o5, s5, c5) {
    let l5 = i5.length / 2, u = o5 && s5 && c5;
    if (l5 < Zs.MAX_VERTEX_ARRAY_LENGTH) {
      let d5 = t5.prepareSegment(l5, n5, r5), f5 = d5.vertexLength;
      for (let e6 = 0; e6 < a5.length; e6 += 3) r5.emplaceBack(f5 + a5[e6], f5 + a5[e6 + 1], f5 + a5[e6 + 2]);
      d5.vertexLength += l5, d5.primitiveLength += a5.length / 3;
      let p3, m3;
      u && (m3 = o5.prepareSegment(l5, n5, s5), p3 = m3.vertexLength, m3.vertexLength += l5);
      for (let t6 = 0; t6 < i5.length; t6 += 2) e5(i5[t6], i5[t6 + 1]);
      if (u) for (let e6 of c5) {
        for (let t6 = 1; t6 < e6.length; t6 += 2) s5.emplaceBack(p3 + e6[t6 - 1], p3 + e6[t6]);
        m3.primitiveLength += e6.length / 2;
      }
    } else sf(t5, n5, r5, i5, a5, e5), u && cf(o5, n5, s5, i5, c5, e5), t5.forceNewSegmentOnNextPrepare(), o5?.forceNewSegmentOnNextPrepare();
  }
  function of(e5, t5, n5, r5, i5, a5, o5) {
    if (a5) {
      let a6 = r5.count;
      return n5(t5[i5 * 2], t5[i5 * 2 + 1]), e5[i5] = r5.count, r5.count++, o5.vertexLength++, a6;
    }
    return e5[i5];
  }
  function sf(e5, t5, n5, r5, i5, a5) {
    let o5 = [];
    for (let e6 = 0; e6 < r5.length / 2; e6++) o5.push(-1);
    let s5 = { count: 0 }, c5 = 0, l5 = e5.getOrCreateLatestSegment(t5, n5), u = l5.vertexLength;
    for (let d5 = 2; d5 < i5.length; d5 += 3) {
      let f5 = i5[d5 - 2], p3 = i5[d5 - 1], m3 = i5[d5], h3 = o5[f5] < c5, g3 = o5[p3] < c5, _3 = o5[m3] < c5, v3 = +!!h3 + +!!g3 + +!!_3;
      l5.vertexLength + v3 > Zs.MAX_VERTEX_ARRAY_LENGTH && (l5 = e5.createNewSegment(t5, n5), c5 = s5.count, h3 = true, g3 = true, _3 = true, u = 0);
      let y3 = of(o5, r5, a5, s5, f5, h3, l5), b3 = of(o5, r5, a5, s5, p3, g3, l5), x3 = of(o5, r5, a5, s5, m3, _3, l5);
      n5.emplaceBack(u + y3 - c5, u + b3 - c5, u + x3 - c5), l5.primitiveLength++;
    }
  }
  function cf(e5, t5, n5, r5, i5, a5) {
    let o5 = [];
    for (let e6 = 0; e6 < r5.length / 2; e6++) o5.push(-1);
    let s5 = { count: 0 }, c5 = 0, l5 = e5.getOrCreateLatestSegment(t5, n5), u = l5.vertexLength;
    for (let d5 of i5) for (let i6 = 1; i6 < d5.length; i6 += 2) {
      let f5 = d5[i6 - 1], p3 = d5[i6], m3 = o5[f5] < c5, h3 = o5[p3] < c5, g3 = +!!m3 + +!!h3;
      l5.vertexLength + g3 > Zs.MAX_VERTEX_ARRAY_LENGTH && (l5 = e5.createNewSegment(t5, n5), c5 = s5.count, m3 = true, h3 = true, u = 0);
      let _3 = of(o5, r5, a5, s5, f5, m3, l5), v3 = of(o5, r5, a5, s5, p3, h3, l5);
      n5.emplaceBack(u + _3 - c5, u + v3 - c5), l5.primitiveLength++;
    }
  }
  function lf(e5, t5) {
    return t5 <= 0 || !e5 || e5.length === 0 ? e5 : e5.map((e6) => mf(e6, t5));
  }
  function uf(e5, t5) {
    let n5 = yl(j / 2, j / 2, t5), r5 = sl.fromLngLat(n5).meterInMercatorCoordinateUnits(), i5 = (1 << t5.z) * j;
    return e5 * r5 * i5;
  }
  const df = Math.cos(35 * Math.PI / 180);
  function ff(e5) {
    let t5 = [null];
    for (let n6 = 1; n6 < e5.length; n6++) {
      let r6 = e5[n6].sub(e5[n6 - 1]), i6 = !Ac(e5[n6], e5[n6 - 1]) && r6.mag() > 0;
      t5.push(i6 ? r6._perp() : null);
    }
    let n5 = e5.length - 1, r5 = n5 > 1 && e5[0].equals(e5[n5]), i5 = [null];
    for (let e6 = 1; e6 <= n5; e6++) {
      let a5 = t5[e6];
      if (!a5) {
        i5.push(null);
        continue;
      }
      let o5 = r5 && e6 === 1 ? t5[n5] : t5[e6 - 1], s5 = r5 && e6 === n5 ? t5[1] : t5[e6 + 1];
      i5.push({ start: pf(a5, o5), end: pf(a5, s5) });
    }
    return i5;
  }
  function pf(e5, t5) {
    if (!t5) return e5.unit();
    let n5 = e5.mag(), r5 = t5.mag();
    return e5.x * t5.x + e5.y * t5.y < df * n5 * r5 || n5 >= 2 * r5 ? e5.unit() : r5 >= 2 * n5 ? t5.unit() : e5.add(t5)._unit();
  }
  function mf(e5, t5) {
    if (!e5 || e5.length < 3) return e5;
    let n5 = e5[0].x === e5[e5.length - 1].x && e5[0].y === e5[e5.length - 1].y, r5 = n5 ? e5.length - 1 : e5.length;
    if (r5 < 3) return e5;
    let i5 = [], a5 = Ac(e5[r5 - 1], e5[0]);
    for (let n6 = 0; n6 < r5; n6++) {
      let o6 = e5[(n6 - 1 + r5) % r5], s5 = e5[n6], c5 = e5[(n6 + 1) % r5], l5 = Ac(s5, c5);
      a5 || l5 ? i5.push(s5.clone()) : gf(i5, o6, s5, c5, t5), a5 = l5;
    }
    let o5 = hf(i5);
    return o5.length < 3 ? e5 : (n5 && o5.push(o5[0].clone()), o5);
  }
  function hf(e5) {
    let t5 = [];
    for (let n5 of e5) {
      let e6 = n5.round(), r5 = t5[t5.length - 1];
      (r5?.x !== e6.x || r5?.y !== e6.y) && t5.push(e6);
    }
    for (; t5.length > 1 && t5[0].x === t5[t5.length - 1].x && t5[0].y === t5[t5.length - 1].y; ) t5.pop();
    return t5;
  }
  function gf(e5, t5, n5, r5, i5) {
    let a5 = t5.sub(n5), o5 = r5.sub(n5), s5 = a5.mag(), c5 = o5.mag();
    if (s5 < 1e-6 || c5 < 1e-6) {
      e5.push(n5.clone());
      return;
    }
    a5._div(s5), o5._div(c5);
    let l5 = a5.x * o5.x + a5.y * o5.y;
    if (Math.abs(l5) > Math.cos(5 * Math.PI / 180)) {
      e5.push(n5.clone());
      return;
    }
    let u = 0.2, d5 = Math.min(i5, s5 * u, c5 * u), f5 = n5.add(a5.mult(d5)), p3 = n5.add(o5.mult(d5)), m3 = Math.sqrt((1 + l5) / 2), h3 = n5.add(a5.add(o5)._unit()._mult(d5 / m3)), g3 = f5.sub(h3).angleWith(p3.sub(h3)), _3 = Math.max(2, Math.ceil(Math.abs(g3) / (Math.PI / 6) - 1e-6));
    for (let t6 = 0; t6 <= _3; t6++) e5.push(f5.rotateAround(t6 / _3 * g3, h3));
  }
  var _f = class {
    constructor(e5) {
      this.zoom = e5.zoom, this.overscaling = e5.overscaling, this.layers = e5.layers, this.layerIds = this.layers.map((e6) => e6.id), this.index = e5.index, this.hasDependencies = false, this.sdfPatterns = {}, this.patternFeatures = [], this.layoutVertexArray = new Fs(), this.indexArray = new qs(), this.indexArray2 = new Js(), this.programConfigurations = new xc(e5.layers, e5.zoom), this.segments = new Zs(), this.segments2 = new Zs(), this.stateDependentLayerIds = this.layers.filter((e6) => e6.isStateDependent()).map((e6) => e6.id);
    }
    populate(e5, t5, n5) {
      this.hasDependencies = Yu(`fill`, this.layers, t5);
      let r5 = this.layers[0].layout.get(`fill-sort-key`), i5 = !r5.isConstant(), a5 = [], o5 = new U(this.zoom), s5 = this.layers[0]._featureFilter.needGeometry, c5 = this.layers[0].paint.get(`fill-rounded-corner-distance`), l5 = c5 > 0 ? uf(c5, n5) : 0;
      for (let { feature: c6, id: u, index: d5, sourceLayerIndex: f5 } of e5) {
        let e6 = Oc(c6, s5);
        if (!this.layers[0]._featureFilter.filter(o5, e6, n5)) continue;
        let p3 = i5 ? r5.evaluate(e6, {}, n5, t5.availableImages) : void 0, m3 = { id: u, properties: c6.properties, type: c6.type, sourceLayerIndex: f5, index: d5, geometry: lf(s5 ? e6.geometry : Dc(c6), l5), patterns: {}, sortKey: p3 };
        i5 ? a5.push(m3) : this.addBucketFeature(m3, c6, t5, n5);
      }
      if (i5) {
        a5.sort((e6, t6) => e6.sortKey - t6.sortKey);
        for (let r6 of a5) this.addBucketFeature(r6, e5[r6.index].feature, t5, n5);
      }
    }
    addBucketFeature(e5, t5, n5, r5) {
      let { geometry: i5, index: a5, sourceLayerIndex: o5 } = e5;
      if (this.hasDependencies) {
        let t6 = Xu(`fill`, this.layers, e5, { zoom: this.zoom }, n5);
        this.patternFeatures.push(t6);
      } else this.addFeature(e5, i5, a5, r5, {}, n5.subdivisionGranularity);
      n5.featureIndex.insert(t5, i5, a5, o5, this.index);
    }
    update(e5, t5, n5) {
      this.stateDependentLayers.length && this.programConfigurations.updatePaintArrays(e5, t5, this.stateDependentLayers, { imagePositions: n5 });
    }
    addFeatures({ options: e5, canonical: t5, patternPositions: n5, patternMap: r5 }) {
      this.detectSdfPatterns(r5);
      for (let r6 of this.patternFeatures) this.addFeature(r6, r6.geometry, r6.index, t5, n5, e5.subdivisionGranularity);
    }
    detectSdfPatterns(e5) {
      for (let t5 of this.patternFeatures) for (let n5 in t5.patterns) {
        let r5 = t5.patterns[n5];
        this.recordSdfPattern(n5, e5[r5.min]), this.recordSdfPattern(n5, e5[r5.mid]), this.recordSdfPattern(n5, e5[r5.max]);
      }
      for (let t5 of this.layers) {
        let n5 = t5.paint.get(`fill-pattern`).constantOr(null);
        n5 && (this.recordSdfPattern(t5.id, e5[n5.from.toString()]), this.recordSdfPattern(t5.id, e5[n5.to.toString()]));
      }
    }
    recordSdfPattern(e5, t5) {
      if (!t5) return;
      let n5 = t5.sdf === true, r5 = this.sdfPatterns[e5];
      r5 === void 0 ? this.sdfPatterns[e5] = n5 : r5 !== n5 && De(`Style sheet warning: Cannot mix SDF and non-SDF fill patterns in layer "${e5}"`);
    }
    isEmpty() {
      return this.layoutVertexArray.length === 0;
    }
    uploadPending() {
      return !this.uploaded || this.programConfigurations.needsUpload;
    }
    upload(e5) {
      this.uploaded || (this.layoutVertexBuffer = e5.createVertexBuffer(this.layoutVertexArray, Ju), this.indexBuffer = e5.createIndexBuffer(this.indexArray), this.indexBuffer2 = e5.createIndexBuffer(this.indexArray2)), this.programConfigurations.upload(e5), this.uploaded = true;
    }
    destroy() {
      this.layoutVertexBuffer && (this.layoutVertexBuffer.destroy(), this.indexBuffer.destroy(), this.indexBuffer2.destroy(), this.programConfigurations.destroy(), this.segments.destroy(), this.segments2.destroy());
    }
    addFeature(e5, t5, n5, r5, i5, a5) {
      for (let e6 of ui(t5, 500)) {
        let t6 = Zd(e6, r5, a5.fill.getGranularityForZoomLevel(r5.z)), n6 = this.layoutVertexArray;
        af((e7, t7) => {
          n6.emplaceBack(e7, t7);
        }, this.segments, this.layoutVertexArray, this.indexArray, t6.verticesFlattened, t6.indicesTriangles, this.segments2, this.indexArray2, t6.indicesLineList);
      }
      this.programConfigurations.populatePaintArrays(this.layoutVertexArray.length, e5, n5, { imagePositions: i5, canonical: r5 });
    }
  };
  H(`FillBucket`, _f, { omit: [`layers`, `patternFeatures`] });
  let vf;
  const yf = () => vf ||= new Ho({ "fill-sort-key": new G(P.layout_fill[`fill-sort-key`], `fill-sort-key`) });
  let bf;
  const xf = () => bf ||= new Ho({ "fill-antialias": new W(P.paint_fill[`fill-antialias`], `fill-antialias`), "fill-opacity": new G(P.paint_fill[`fill-opacity`], `fill-opacity`), "fill-layer-opacity": new W(P.paint_fill[`fill-layer-opacity`], `fill-layer-opacity`), "fill-layer-blend": new W(P.paint_fill[`fill-layer-blend`], `fill-layer-blend`), "fill-color": new G(P.paint_fill[`fill-color`], `fill-color`), "fill-outline-color": new G(P.paint_fill[`fill-outline-color`], `fill-outline-color`), "fill-translate": new W(P.paint_fill[`fill-translate`], `fill-translate`), "fill-translate-anchor": new W(P.paint_fill[`fill-translate-anchor`], `fill-translate-anchor`), "fill-pattern": new zo(P.paint_fill[`fill-pattern`], `fill-pattern`), "fill-rounded-corner-distance": new W(P.paint_fill[`fill-rounded-corner-distance`], `fill-rounded-corner-distance`) });
  var Sf = { get paint() {
    return xf();
  }, get layout() {
    return yf();
  } }, Cf = class extends Go {
    constructor(e5, t5) {
      super(e5, Sf, t5);
    }
    recalculate(e5, t5) {
      super.recalculate(e5, t5);
      let n5 = this.paint._values[`fill-outline-color`];
      n5.value.kind === `constant` && n5.value.value === void 0 && (this.paint._values[`fill-outline-color`] = this.paint._values[`fill-color`]);
    }
    _paintPropertyRequiresRelayout(e5) {
      return e5 === `fill-rounded-corner-distance`;
    }
    createBucket(e5) {
      return new _f(e5);
    }
    queryRadius() {
      return Au(this.paint.get(`fill-translate`));
    }
    queryIntersectsFeature({ queryGeometry: e5, geometry: t5, projectedCamera: n5, pixelsToTileUnits: r5 }) {
      return Rc(ju(e5, this.paint.get(`fill-translate`), this.paint.get(`fill-translate-anchor`), -n5.bearingInRadians, r5), t5);
    }
    isTileClipped() {
      return true;
    }
  };
  const wf = Jo([{ name: `a_pos`, components: 2, type: `Int16` }, { name: `a_normal_ed`, components: 4, type: `Int16` }], 4), Tf = Jo([{ name: `a_centroid`, components: 2, type: `Int16` }], 4), Ef = wf.members;
  var Df = class {
    constructor(e5, t5, n5, r5, i5) {
      for (this.properties = /* @__PURE__ */ Object.create(null), this.extent = n5, this.type = 0, this.id = void 0, this._pbf = e5, this._geometry = -1, this._keys = r5, this._values = i5; e5.pos < t5; ) {
        let t6 = e5.readVarint();
        if (t6 === 8) this.id = e5.readVarint();
        else if (t6 === 18) {
          let t7 = e5.readVarint() + e5.pos;
          for (; e5.pos < t7; ) {
            let t8 = r5[e5.readVarint()], n6 = i5[e5.readVarint()];
            this.properties[t8] = n6;
          }
        } else t6 === 24 ? this.type = e5.readVarint() : (t6 === 34 && (this._geometry = e5.pos), e5.skip(t6));
      }
    }
    loadGeometry() {
      if (this._geometry < 0) throw Error(`feature has no geometry`);
      let e5 = this._pbf;
      e5.pos = this._geometry;
      let t5 = e5.readVarint() + e5.pos, n5 = [], r5, i5 = 1, a5 = 0, o5 = 0, s5 = 0;
      for (; e5.pos < t5; ) {
        if (a5 <= 0) {
          let t6 = e5.readVarint();
          if (i5 = t6 & 7, a5 = t6 >> 3, a5 === 0) continue;
        }
        if (a5--, i5 === 1) o5 += e5.readSVarint(), s5 += e5.readSVarint(), r5 && n5.push(r5), r5 = [new l(o5, s5)];
        else if (i5 === 2) o5 += e5.readSVarint(), s5 += e5.readSVarint(), r5 && r5.push(new l(o5, s5));
        else if (i5 === 7) r5 && r5.push(r5[0].clone());
        else throw Error(`unknown command ${i5}`);
      }
      return r5 && n5.push(r5), n5;
    }
    bbox() {
      if (this._geometry < 0) throw Error(`feature has no geometry`);
      let e5 = this._pbf;
      e5.pos = this._geometry;
      let t5 = e5.readVarint() + e5.pos, n5 = 1, r5 = 0, i5 = 0, a5 = 0, o5 = 1 / 0, s5 = -1 / 0, c5 = 1 / 0, l5 = -1 / 0;
      for (; e5.pos < t5; ) {
        if (r5 <= 0) {
          let t6 = e5.readVarint();
          if (n5 = t6 & 7, r5 = t6 >> 3, r5 === 0) continue;
        }
        if (r5--, n5 === 1 || n5 === 2) i5 += e5.readSVarint(), a5 += e5.readSVarint(), i5 < o5 && (o5 = i5), i5 > s5 && (s5 = i5), a5 < c5 && (c5 = a5), a5 > l5 && (l5 = a5);
        else if (n5 !== 7) throw Error(`unknown command ${n5}`);
      }
      return [o5, c5, s5, l5];
    }
    toGeoJSON(e5, t5, n5) {
      let r5 = this.extent * 2 ** n5, i5 = this.extent * e5, a5 = this.extent * t5, o5 = this.loadGeometry();
      function s5(e6) {
        return [(e6.x + i5) * 360 / r5 - 180, 360 / Math.PI * Math.atan(Math.exp((1 - (e6.y + a5) * 2 / r5) * Math.PI)) - 90];
      }
      function c5(e6) {
        return e6.map(s5);
      }
      let l5;
      if (this.type === 1) {
        let e6 = [];
        for (let t7 of o5) e6.push(t7[0]);
        let t6 = c5(e6);
        l5 = e6.length === 1 ? { type: `Point`, coordinates: t6[0] } : { type: `MultiPoint`, coordinates: t6 };
      } else if (this.type === 2) {
        let e6 = o5.map(c5);
        l5 = e6.length === 1 ? { type: `LineString`, coordinates: e6[0] } : { type: `MultiLineString`, coordinates: e6 };
      } else if (this.type === 3) {
        let e6 = Of(o5), t6 = [];
        for (let n6 of e6) t6.push(n6.map(c5));
        l5 = t6.length === 1 ? { type: `Polygon`, coordinates: t6[0] } : { type: `MultiPolygon`, coordinates: t6 };
      } else throw Error(`unknown feature type`);
      let u = { type: `Feature`, geometry: l5, properties: this.properties };
      return this.id != null && (u.id = this.id), u;
    }
  };
  Df.types = [`Unknown`, `Point`, `LineString`, `Polygon`];
  function Of(e5) {
    let t5 = e5.length;
    if (t5 <= 1) return [e5];
    let n5 = [], r5, i5;
    for (let a5 = 0; a5 < t5; a5++) {
      let t6 = kf(e5[a5]);
      t6 !== 0 && (i5 === void 0 && (i5 = t6 < 0), i5 === t6 < 0 ? (r5 && n5.push(r5), r5 = [e5[a5]]) : r5 && r5.push(e5[a5]));
    }
    return r5 && n5.push(r5), n5;
  }
  function kf(e5) {
    let t5 = 0;
    for (let n5 = 0, r5 = e5.length, i5 = r5 - 1, a5, o5; n5 < r5; i5 = n5++) a5 = e5[n5], o5 = e5[i5], t5 += (o5.x - a5.x) * (a5.y + o5.y);
    return t5;
  }
  var Af = class {
    constructor(e5, t5) {
      for (this.version = 1, this.name = ``, this.extent = 4096, this.length = 0, this._pbf = e5, this._keys = [], this._values = [], this._features = [], t5 === void 0 && (t5 = e5.length); e5.pos < t5; ) {
        let t6 = e5.readVarint();
        t6 === 10 ? this.name = e5.readString() : t6 === 18 ? (this._features.push(e5.pos), e5.skip(t6)) : t6 === 26 ? this._keys.push(e5.readString()) : t6 === 34 ? this._values.push(jf(e5)) : t6 === 40 ? this.extent = e5.readVarint() : t6 === 120 ? this.version = e5.readVarint() : e5.skip(t6);
      }
      this.length = this._features.length;
    }
    feature(e5) {
      if (e5 < 0 || e5 >= this._features.length) throw Error(`feature index out of bounds`);
      this._pbf.pos = this._features[e5];
      let t5 = this._pbf.readVarint() + this._pbf.pos;
      return new Df(this._pbf, t5, this.extent, this._keys, this._values);
    }
  };
  function jf(e5) {
    let t5 = null, n5 = e5.readVarint() + e5.pos;
    for (; e5.pos < n5; ) {
      let n6 = e5.readVarint();
      t5 = n6 === 10 ? e5.readString() : n6 === 21 ? e5.readFloat() : n6 === 25 ? e5.readDouble() : n6 === 32 ? e5.readVarint(true) : n6 === 40 ? e5.readVarint() : n6 === 48 ? e5.readSVarint() : n6 === 56 ? e5.readBoolean() : (e5.skip(n6), null);
    }
    if (t5 == null) throw Error(`unknown feature value`);
    return t5;
  }
  var Mf = class {
    constructor(e5, t5 = e5.length) {
      let n5 = /* @__PURE__ */ Object.create(null);
      for (; e5.pos < t5; ) {
        let t6 = e5.readVarint();
        if (t6 === 26) {
          let t7 = new Af(e5, e5.readVarint() + e5.pos);
          t7.length && (n5[t7.name] = t7);
        } else e5.skip(t6);
      }
      this.layers = n5;
    }
  };
  const Nf = 8192;
  function Pf(e5, t5, n5, r5, i5, a5, o5, s5) {
    e5.emplaceBack(t5, n5, Math.floor(r5 * Nf) * 2 + o5, i5 * Nf * 2, a5 * Nf * 2, Math.round(s5));
  }
  var Ff = class {
    constructor(e5) {
      this.zoom = e5.zoom, this.overscaling = e5.overscaling, this.layers = e5.layers, this.layerIds = this.layers.map((e6) => e6.id), this.index = e5.index, this.hasDependencies = false, this.layoutVertexArray = new Is(), this.centroidVertexArray = new Ns(), this.indexArray = new qs(), this.programConfigurations = new xc(e5.layers, e5.zoom), this.segments = new Zs(), this.stateDependentLayerIds = this.layers.filter((e6) => e6.isStateDependent()).map((e6) => e6.id);
    }
    populate(e5, t5, n5) {
      this.features = [], this.hasDependencies = Yu(`fill-extrusion`, this.layers, t5);
      let r5 = new U(this.zoom), i5 = this.layers[0], a5 = i5.layout.get(`fill-extrusion-rounded-corner-distance`), o5 = a5 > 0 ? uf(a5, n5) : 0, s5 = i5._featureFilter.needGeometry;
      for (let { feature: a6, id: c5, index: l5, sourceLayerIndex: u } of e5) {
        let e6 = Oc(a6, s5);
        if (!i5._featureFilter.filter(r5, e6, n5)) continue;
        let d5 = { id: c5, sourceLayerIndex: u, index: l5, geometry: lf(s5 ? e6.geometry : Dc(a6), o5), properties: a6.properties, type: a6.type, patterns: {} };
        this.hasDependencies ? this.features.push(Xu(`fill-extrusion`, this.layers, d5, { zoom: this.zoom }, t5)) : this.addFeature(d5, d5.geometry, l5, n5, {}, t5.subdivisionGranularity), t5.featureIndex.insert(a6, d5.geometry, l5, u, this.index, true);
      }
    }
    addFeatures({ options: e5, canonical: t5, patternPositions: n5 }) {
      for (let r5 of this.features) {
        let { geometry: i5 } = r5;
        this.addFeature(r5, i5, r5.index, t5, n5, e5.subdivisionGranularity);
      }
    }
    update(e5, t5, n5) {
      this.stateDependentLayers.length && this.programConfigurations.updatePaintArrays(e5, t5, this.stateDependentLayers, { imagePositions: n5 });
    }
    isEmpty() {
      return this.layoutVertexArray.length === 0 && this.centroidVertexArray.length === 0;
    }
    uploadPending() {
      return !this.uploaded || this.programConfigurations.needsUpload;
    }
    upload(e5) {
      this.uploaded || (this.layoutVertexBuffer = e5.createVertexBuffer(this.layoutVertexArray, Ef), this.centroidVertexBuffer = e5.createVertexBuffer(this.centroidVertexArray, Tf.members, true), this.indexBuffer = e5.createIndexBuffer(this.indexArray)), this.programConfigurations.upload(e5), this.uploaded = true;
    }
    destroy() {
      this.layoutVertexBuffer && (this.layoutVertexBuffer.destroy(), this.indexBuffer.destroy(), this.programConfigurations.destroy(), this.segments.destroy(), this.centroidVertexBuffer.destroy());
    }
    addFeature(e5, t5, n5, r5, i5, a5) {
      for (let n6 of ui(t5, 500)) {
        let t6 = { x: 0, y: 0, sampleCount: 0 }, i6 = this.layoutVertexArray.length;
        this.processPolygon(t6, r5, e5, n6, a5);
        let o5 = this.layoutVertexArray.length - i6, s5 = Math.floor(t6.x / t6.sampleCount), c5 = Math.floor(t6.y / t6.sampleCount);
        for (let e6 = 0; e6 < o5; e6++) this.centroidVertexArray.emplaceBack(s5, c5);
      }
      this.programConfigurations.populatePaintArrays(this.layoutVertexArray.length, e5, n5, { imagePositions: i5, canonical: r5 });
    }
    processPolygon(e5, t5, n5, r5, i5) {
      if (r5.length < 1 || jc(r5[0])) return;
      for (let t6 of r5) t6.length !== 0 && If(e5, t6);
      let a5 = { segment: this.segments.prepareSegment(4, this.layoutVertexArray, this.indexArray) }, o5 = i5.fill.getGranularityForZoomLevel(t5.z), s5 = Df.types[n5.type] === `Polygon`;
      for (let e6 of r5) {
        if (e6.length === 0 || jc(e6)) continue;
        let t6 = Qd(e6, o5, s5);
        this._generateSideFaces(t6, a5);
      }
      if (!s5) return;
      let c5 = Zd(r5, t5, o5, false), l5 = this.layoutVertexArray;
      af((e6, t6) => {
        Pf(l5, e6, t6, 0, 0, 1, 1, 0);
      }, this.segments, this.layoutVertexArray, this.indexArray, c5.verticesFlattened, c5.indicesTriangles);
    }
    _generateSideFaces(e5, t5) {
      let n5 = 0, r5 = this.layers[0].layout.get(`fill-extrusion-rounded-corner-distance`) > 0 ? ff(e5) : null;
      for (let i5 = 1; i5 < e5.length; i5++) {
        let a5 = e5[i5], o5 = e5[i5 - 1];
        if (Ac(a5, o5) || r5 && !r5[i5]) continue;
        t5.segment.vertexLength + 4 > Zs.MAX_VERTEX_ARRAY_LENGTH && (t5.segment = this.segments.prepareSegment(4, this.layoutVertexArray, this.indexArray));
        let s5 = a5.sub(o5)._perp()._unit(), { start: c5, end: l5 } = r5 ? r5[i5] : { start: s5, end: s5 }, u = o5.dist(a5);
        n5 + u > 32768 && (n5 = 0), Pf(this.layoutVertexArray, a5.x, a5.y, l5.x, l5.y, 0, 0, n5), Pf(this.layoutVertexArray, a5.x, a5.y, l5.x, l5.y, 0, 1, n5), n5 += u, Pf(this.layoutVertexArray, o5.x, o5.y, c5.x, c5.y, 0, 0, n5), Pf(this.layoutVertexArray, o5.x, o5.y, c5.x, c5.y, 0, 1, n5);
        let d5 = t5.segment.vertexLength;
        this.indexArray.emplaceBack(d5, d5 + 2, d5 + 1), this.indexArray.emplaceBack(d5 + 1, d5 + 2, d5 + 3), t5.segment.vertexLength += 4, t5.segment.primitiveLength += 2;
      }
    }
  };
  function If(e5, t5) {
    for (let n5 = 0; n5 < t5.length; n5++) {
      let r5 = t5[n5];
      (n5 !== t5.length - 1 || t5[0].x !== r5.x || t5[0].y !== r5.y) && (e5.x += r5.x, e5.y += r5.y, e5.sampleCount++);
    }
  }
  H(`FillExtrusionBucket`, Ff, { omit: [`layers`, `features`] });
  let Lf;
  const Rf = () => Lf ||= new Ho({ "fill-extrusion-rounded-corner-distance": new W(P[`layout_fill-extrusion`][`fill-extrusion-rounded-corner-distance`], `fill-extrusion-rounded-corner-distance`) });
  let zf;
  const Bf = () => zf ||= new Ho({ "fill-extrusion-opacity": new G(P[`paint_fill-extrusion`][`fill-extrusion-opacity`], `fill-extrusion-opacity`), "fill-extrusion-color": new G(P[`paint_fill-extrusion`][`fill-extrusion-color`], `fill-extrusion-color`), "fill-extrusion-translate": new W(P[`paint_fill-extrusion`][`fill-extrusion-translate`], `fill-extrusion-translate`), "fill-extrusion-translate-anchor": new W(P[`paint_fill-extrusion`][`fill-extrusion-translate-anchor`], `fill-extrusion-translate-anchor`), "fill-extrusion-pattern": new zo(P[`paint_fill-extrusion`][`fill-extrusion-pattern`], `fill-extrusion-pattern`), "fill-extrusion-height": new G(P[`paint_fill-extrusion`][`fill-extrusion-height`], `fill-extrusion-height`), "fill-extrusion-base": new G(P[`paint_fill-extrusion`][`fill-extrusion-base`], `fill-extrusion-base`), "fill-extrusion-vertical-gradient": new W(P[`paint_fill-extrusion`][`fill-extrusion-vertical-gradient`], `fill-extrusion-vertical-gradient`) });
  var Vf = { get paint() {
    return Bf();
  }, get layout() {
    return Rf();
  } }, Hf = class extends Go {
    constructor(e5, t5) {
      super(e5, Vf, t5);
    }
    createBucket(e5) {
      return new Ff(e5);
    }
    queryRadius() {
      return Au(this.paint.get(`fill-extrusion-translate`));
    }
    is3D() {
      return true;
    }
    queryIntersectsFeature({ queryGeometry: e5, feature: t5, featureState: n5, geometry: r5, projectedCamera: i5, pixelsToTileUnits: a5, unwrappedTileID: o5 }) {
      let s5 = ju(e5, this.paint.get(`fill-extrusion-translate`), this.paint.get(`fill-extrusion-translate-anchor`), -i5.bearingInRadians, a5), c5 = this.paint.get(`fill-extrusion-height`).evaluate(t5, n5), l5 = this.paint.get(`fill-extrusion-base`).evaluate(t5, n5), u = s5.map((e6) => Uf(e6, 0, i5, o5));
      return Kf(r5.map((e6) => e6.map((e7) => Uf(e7, l5, i5, o5))), r5.map((e6) => e6.map((e7) => Uf(e7, c5, i5, o5))), u);
    }
  };
  function Uf(e5, t5, n5, r5) {
    let { point: i5, signedDistanceFromCamera: a5 } = Ou(n5).projectTileCoordinates(n5, e5.x, e5.y, r5, t5), o5 = i5;
    return o5.z = a5, o5;
  }
  function Wf(e5, t5) {
    return e5.x * t5.x + e5.y * t5.y;
  }
  function Gf(e5, t5) {
    if (e5.length === 1) {
      let n5 = 0, r5 = t5[n5++], i5;
      for (; !i5 || r5.equals(i5); ) if (i5 = t5[n5++], !i5) return 1 / 0;
      for (; n5 < t5.length; n5++) {
        let a5 = t5[n5], o5 = e5[0], s5 = i5.sub(r5), c5 = a5.sub(r5), l5 = o5.sub(r5), u = Wf(s5, s5), d5 = Wf(s5, c5), f5 = Wf(c5, c5), p3 = Wf(l5, s5), m3 = Wf(l5, c5), h3 = u * f5 - d5 * d5, g3 = (f5 * p3 - d5 * m3) / h3, _3 = (u * m3 - d5 * p3) / h3, v3 = 1 - g3 - _3, y3 = r5.z * v3 + i5.z * g3 + a5.z * _3;
        if (isFinite(y3)) return y3;
      }
      return 1 / 0;
    }
    {
      let e6 = 1 / 0;
      for (let n5 of t5) e6 = Math.min(e6, n5.z);
      return e6;
    }
  }
  function Kf(e5, t5, n5) {
    let r5 = 1 / 0;
    Rc(n5, t5) && (r5 = Gf(n5, t5[0]));
    for (let i5 = 0; i5 < t5.length; i5++) {
      let a5 = t5[i5], o5 = e5[i5];
      for (let e6 = 0; e6 < a5.length - 1; e6++) {
        let t6 = a5[e6], i6 = a5[e6 + 1], s5 = o5[e6], c5 = [t6, i6, o5[e6 + 1], s5, t6];
        Ic(n5, c5) && (r5 = Math.min(r5, Gf(n5, c5)));
      }
    }
    return r5 !== 1 / 0 && r5;
  }
  var qf = class extends Fc {
  };
  H(`HeatmapBucket`, qf, { omit: [`layers`] });
  let Jf;
  const Yf = () => Jf ||= new Ho({ "heatmap-radius": new G(P.paint_heatmap[`heatmap-radius`], `heatmap-radius`), "heatmap-weight": new G(P.paint_heatmap[`heatmap-weight`], `heatmap-weight`), "heatmap-intensity": new W(P.paint_heatmap[`heatmap-intensity`], `heatmap-intensity`), "heatmap-color": new Vo(P.paint_heatmap[`heatmap-color`], `heatmap-color`), "heatmap-opacity": new W(P.paint_heatmap[`heatmap-opacity`], `heatmap-opacity`) });
  var Xf = { get paint() {
    return Yf();
  } };
  function Zf(e5, { width: t5, height: n5 }, r5, i5) {
    if (!i5) i5 = new Uint8Array(t5 * n5 * r5);
    else if (i5 instanceof Uint8ClampedArray) i5 = new Uint8Array(i5.buffer);
    else if (i5.length !== t5 * n5 * r5) throw RangeError(`mismatched image size. expected: ${i5.length} but got: ${t5 * n5 * r5}`);
    return e5.width = t5, e5.height = n5, e5.data = i5, e5;
  }
  function Qf(e5, { width: t5, height: n5 }, r5) {
    if (t5 === e5.width && n5 === e5.height) return;
    let i5 = Zf({}, { width: t5, height: n5 }, r5);
    $f(e5, i5, { x: 0, y: 0 }, { x: 0, y: 0 }, { width: Math.min(e5.width, t5), height: Math.min(e5.height, n5) }, r5), e5.width = t5, e5.height = n5, e5.data = i5.data;
  }
  function $f(e5, t5, n5, r5, i5, a5) {
    if (i5.width === 0 || i5.height === 0) return t5;
    if (i5.width > e5.width || i5.height > e5.height || n5.x > e5.width - i5.width || n5.y > e5.height - i5.height) throw RangeError(`out of range source coordinates for image copy`);
    if (i5.width > t5.width || i5.height > t5.height || r5.x > t5.width - i5.width || r5.y > t5.height - i5.height) throw RangeError(`out of range destination coordinates for image copy`);
    let o5 = e5.data, s5 = t5.data;
    if (o5 === s5) throw Error(`srcData equals dstData, so image is already copied`);
    for (let c5 = 0; c5 < i5.height; c5++) {
      let l5 = ((n5.y + c5) * e5.width + n5.x) * a5, u = ((r5.y + c5) * t5.width + r5.x) * a5;
      for (let e6 = 0; e6 < i5.width * a5; e6++) s5[u + e6] = o5[l5 + e6];
    }
    return t5;
  }
  var ep = class e5 {
    constructor(e6, t5) {
      Zf(this, e6, 1, t5);
    }
    resize(e6) {
      Qf(this, e6, 1);
    }
    clone() {
      return new e5({ width: this.width, height: this.height }, new Uint8Array(this.data));
    }
    static copy(e6, t5, n5, r5, i5) {
      $f(e6, t5, n5, r5, i5, 1);
    }
  }, tp = class e5 {
    constructor(e6, t5) {
      Zf(this, e6, 4, t5);
    }
    resize(e6) {
      Qf(this, e6, 4);
    }
    replace(e6, t5) {
      t5 ? this.data.set(e6) : this.data = e6 instanceof Uint8ClampedArray ? new Uint8Array(e6.buffer) : e6;
    }
    clone() {
      return new e5({ width: this.width, height: this.height }, new Uint8Array(this.data));
    }
    static copy(e6, t5, n5, r5, i5) {
      $f(e6, t5, n5, r5, i5, 4);
    }
    setPixel(e6, t5, n5) {
      let r5 = (e6 * this.width + t5) * 4;
      this.data[r5 + 0] = Math.round(n5.r * 255 / n5.a), this.data[r5 + 1] = Math.round(n5.g * 255 / n5.a), this.data[r5 + 2] = Math.round(n5.b * 255 / n5.a), this.data[r5 + 3] = Math.round(n5.a * 255);
    }
  };
  H(`AlphaImage`, ep), H(`RGBAImage`, tp);
  function np(e5) {
    let t5 = {}, n5 = e5.resolution || 256, r5 = e5.clips ? e5.clips.length : 1, i5 = e5.image || new tp({ width: n5, height: r5 });
    if (!xe(n5)) throw Error(`width is not a power of 2 - ${n5}`);
    let a5 = (r6, a6, o5) => {
      t5[e5.evaluationKey] = o5;
      let s5 = e5.expression.evaluate(t5);
      i5.setPixel(r6 / 4 / n5, a6 / 4, s5);
    };
    if (e5.clips) for (let t6 = 0, i6 = 0; t6 < r5; ++t6, i6 += n5 * 4) for (let r6 = 0, o5 = 0; r6 < n5; r6++, o5 += 4) {
      let s5 = r6 / (n5 - 1), { start: c5, end: l5 } = e5.clips[t6], u = c5 * (1 - s5) + l5 * s5;
      a5(i6, o5, u);
    }
    else for (let e6 = 0, t6 = 0; e6 < n5; e6++, t6 += 4) {
      let r6 = e6 / (n5 - 1);
      a5(0, t6, r6);
    }
    return i5;
  }
  var rp = class extends Go {
    createBucket(e5) {
      return new qf(e5);
    }
    constructor(e5, t5) {
      super(e5, Xf, t5), this.heatmapFbos = /* @__PURE__ */ new Map(), this._updateColorRamp();
    }
    _handleSpecialPaintPropertyUpdate(e5) {
      e5 === `heatmap-color` && this._updateColorRamp();
    }
    _updateColorRamp() {
      let e5 = this._transitionablePaint._values[`heatmap-color`].value.expression;
      this.colorRamp = np({ expression: e5, evaluationKey: `heatmapDensity`, image: this.colorRamp }), this.colorRampTexture = null;
    }
    resize() {
      this.heatmapFbos.has(`big-fb`) && this.heatmapFbos.delete(`big-fb`);
    }
    queryRadius(e5) {
      return ku(`heatmap-radius`, this, e5);
    }
    queryIntersectsFeature({ queryGeometry: e5, feature: t5, featureState: n5, geometry: r5, projectedCamera: i5, pixelsToTileUnits: a5, unwrappedTileID: o5, getElevation: s5 }) {
      return Ru({ queryGeometry: e5, size: this.paint.get(`heatmap-radius`).evaluate(t5, n5) * a5, projectedCamera: i5, unwrappedTileID: o5, getElevation: s5 }, r5);
    }
    hasOffscreenPass() {
      return this.paint.get(`heatmap-opacity`) !== 0 && !this.isHidden();
    }
  };
  function ip(e5, t5, n5, r5) {
    let i5 = [t5, n5];
    for (; i5.length; ) n5 = i5.pop(), t5 = i5.pop(), ap(e5, t5, n5, r5, i5);
  }
  function ap(e5, t5, n5, r5, i5) {
    let a5 = r5, o5 = t5 + (n5 - t5 >> 1), s5 = n5 - t5, c5, l5 = e5[t5], u = e5[t5 + 1], d5 = e5[n5], f5 = e5[n5 + 1];
    for (let r6 = t5 + 3; r6 < n5; r6 += 3) {
      let t6 = op(e5[r6], e5[r6 + 1], l5, u, d5, f5);
      if (t6 > a5) c5 = r6, a5 = t6;
      else if (t6 === a5) {
        let e6 = Math.abs(r6 - o5);
        e6 < s5 && (c5 = r6, s5 = e6);
      }
    }
    a5 > r5 && (e5[c5 + 2] = a5, c5 - t5 > 3 && i5.push(t5, c5), n5 - c5 > 3 && i5.push(c5, n5));
  }
  function op(e5, t5, n5, r5, i5, a5) {
    let o5 = i5 - n5, s5 = a5 - r5;
    if (o5 !== 0 || s5 !== 0) {
      let c5 = ((e5 - n5) * o5 + (t5 - r5) * s5) / (o5 * o5 + s5 * s5);
      c5 > 1 ? (n5 = i5, r5 = a5) : c5 > 0 && (n5 += o5 * c5, r5 += s5 * c5);
    }
    return o5 = e5 - n5, s5 = t5 - r5, o5 * o5 + s5 * s5;
  }
  function sp(e5, t5, n5, r5) {
    let i5 = { id: e5 ?? null, type: t5, geometry: n5, tags: r5, minX: 1 / 0, minY: 1 / 0, maxX: -1 / 0, maxY: -1 / 0, worldOffset: 0 };
    if (t5 === `MultiPoint`) return mp(i5, n5, 0, n5.length), i5;
    let a5 = t5 === `Polygon` || t5 === `MultiPolygon`;
    for (let e6 = 0; e6 < n5.length; ) {
      let t6 = e6 + 2 + n5[e6] * 3;
      a5 && cp(n5[e6 + 1]) || mp(i5, n5, e6 + 2, t6), e6 = t6;
    }
    return i5;
  }
  function cp(e5) {
    return e5 < 0 || Object.is(e5, -0);
  }
  function lp(e5, t5, n5, r5) {
    return { id: e5 ?? null, type: `Point`, x: t5, y: n5, tags: r5 };
  }
  function up(e5) {
    return e5.type === `Point` ? e5.x : e5.minX;
  }
  function dp(e5) {
    return e5.type === `Point` ? e5.y : e5.minY;
  }
  function fp(e5) {
    return e5.type === `Point` ? e5.x : e5.maxX;
  }
  function pp(e5) {
    return e5.type === `Point` ? e5.y : e5.maxY;
  }
  function mp(e5, t5, n5, r5) {
    for (let i5 = n5; i5 < r5; i5 += 3) e5.minX = Math.min(e5.minX, t5[i5]), e5.minY = Math.min(e5.minY, t5[i5 + 1]), e5.maxX = Math.max(e5.maxX, t5[i5]), e5.maxY = Math.max(e5.maxY, t5[i5 + 1]);
  }
  var hp = class {
    projectX(e5) {
      return e5 / 360 + 0.5;
    }
    projectY(e5) {
      let t5 = Math.sin(e5 * Math.PI / 180), n5 = 0.5 - 0.25 * Math.log((1 + t5) / (1 - t5)) / Math.PI;
      return n5 < 0 ? 0 : n5 > 1 ? 1 : n5;
    }
    unprojectX(e5) {
      return (e5 - 0.5) * 360;
    }
    unprojectY(e5) {
      let t5 = (180 - e5 * 360) * Math.PI / 180;
      return 360 * Math.atan(Math.exp(t5)) / Math.PI - 90;
    }
  }, gp = class {
    projectX(e5) {
      return e5;
    }
    projectY(e5) {
      return e5;
    }
    unprojectX(e5) {
      return e5;
    }
    unprojectY(e5) {
      return e5;
    }
  };
  const _p = new hp(), vp = new gp();
  function yp(e5) {
    return e5 === `unitSquare` ? vp : _p;
  }
  function bp(e5, t5, n5) {
    let r5 = [];
    switch (e5.type) {
      case `FeatureCollection`:
        for (let i5 = 0; i5 < e5.features.length; i5++) xp(r5, e5.features[i5], t5, n5, i5);
        break;
      case `Feature`:
        xp(r5, e5, t5, n5);
        break;
      default:
        xp(r5, { type: `Feature`, geometry: e5, properties: void 0 }, t5, n5);
    }
    return r5;
  }
  function xp(e5, t5, n5, r5, i5) {
    let a5 = e5.length;
    if (Sp(e5, t5, n5, i5), !r5) return;
    let o5 = Cp(t5, n5, i5);
    o5 != null && (e5.length > a5 ? r5.delete(o5) : r5.set(o5, { ...t5, id: o5 }));
  }
  function Sp(e5, t5, n5, r5, i5 = 0) {
    if (!t5.geometry) return;
    if (i5 > 1024) throw Error(`GeometryCollection nesting exceeds supported depth: 1024`);
    if (t5.geometry.type === `GeometryCollection`) {
      wp(e5, t5, t5.geometry, n5, r5, i5 + 1);
      return;
    }
    if (!t5.geometry.coordinates?.length) return;
    let a5 = Cp(t5, n5, r5), o5 = (n5.tolerance / ((1 << n5.maxZoom) * n5.extent)) ** 2, s5 = yp(n5.coordinates);
    switch (t5.geometry.type) {
      case `Point`:
        e5.push(lp(a5, s5.projectX(t5.geometry.coordinates[0]), s5.projectY(t5.geometry.coordinates[1]), t5.properties));
        return;
      case `MultiPoint`:
        Tp(e5, a5, t5.geometry, s5, t5.properties);
        return;
      case `LineString`:
        Ep(e5, a5, t5.geometry.coordinates, o5, s5, n5, t5.properties);
        return;
      case `MultiLineString`:
        if (n5.lineMetrics) {
          for (let r6 of t5.geometry.coordinates) Ep(e5, a5, r6, o5, s5, n5, t5.properties);
          return;
        }
        Dp(e5, a5, `MultiLineString`, [t5.geometry.coordinates], o5, s5, t5.properties);
        return;
      case `Polygon`:
        Dp(e5, a5, `Polygon`, [t5.geometry.coordinates], o5, s5, t5.properties);
        return;
      case `MultiPolygon`:
        Dp(e5, a5, `MultiPolygon`, t5.geometry.coordinates, o5, s5, t5.properties);
        return;
      default:
        throw Error(`Input data is not a valid GeoJSON object.`);
    }
  }
  function Cp(e5, t5, n5) {
    return t5.promoteId ? e5.properties?.[t5.promoteId] : t5.generateId ? n5 || 0 : e5.id;
  }
  function wp(e5, t5, n5, r5, i5, a5 = 0) {
    for (let o5 of n5.geometries) Sp(e5, { id: t5.id, geometry: o5, properties: t5.properties }, r5, i5, a5);
  }
  function Tp(e5, t5, n5, r5, i5) {
    let a5 = new Float64Array(n5.coordinates.length * 3);
    for (let e6 = 0; e6 < n5.coordinates.length; e6++) a5[e6 * 3] = r5.projectX(n5.coordinates[e6][0]), a5[e6 * 3 + 1] = r5.projectY(n5.coordinates[e6][1]);
    e5.push(sp(t5, `MultiPoint`, a5, i5));
  }
  function Ep(e5, t5, n5, r5, i5, a5, o5) {
    if (!n5.length) return;
    let s5 = new Float64Array(2 + n5.length * 3);
    kp(n5, s5, 0, r5, false, false, i5);
    let c5 = sp(t5, `LineString`, s5, o5);
    a5.lineMetrics && (c5.start = 0, c5.end = c5.size = s5[1]), e5.push(c5);
  }
  function Dp(e5, t5, n5, r5, i5, a5, o5) {
    let s5 = 0;
    for (let e6 of r5) for (let t6 of e6) t6.length && (s5 += 2 + t6.length * 3);
    if (!s5) return;
    let c5 = n5 !== `MultiLineString`, l5 = new Float64Array(s5), u = 0;
    for (let e6 of r5) {
      let t6 = true;
      for (let n6 of e6) n6.length && (u = kp(n6, l5, u, i5, c5, t6, a5), t6 = false);
    }
    e5.push(sp(t5, n5, l5, o5));
  }
  function Op(e5) {
    let t5 = Math.abs(e5);
    return Number.isNaN(t5) ? -1 / 0 : -t5;
  }
  function kp(e5, t5, n5, r5, i5, a5, o5) {
    let s5 = n5 + 2, c5, l5, u = 0, d5 = s5;
    for (let n6 = 0; n6 < e5.length; n6++) {
      let r6 = o5.projectX(e5[n6][0]), a6 = o5.projectY(e5[n6][1]);
      t5[d5] = r6, t5[d5 + 1] = a6, d5 += 3, n6 > 0 && (u += i5 ? (c5 * a6 - r6 * l5) / 2 : Math.sqrt((r6 - c5) ** 2 + (a6 - l5) ** 2)), c5 = r6, l5 = a6;
    }
    let f5 = d5 - 3;
    return t5[s5 + 2] = 1, r5 > 0 && ip(t5, s5, f5, r5), t5[f5 + 2] = 1, t5[n5] = e5.length, t5[n5 + 1] = i5 && !a5 ? Op(u) : Math.abs(u), d5;
  }
  function Ap(e5, t5 = _p) {
    return { type: `FeatureCollection`, features: e5.map((e6) => jp(e6, t5)) };
  }
  function jp(e5, t5 = _p) {
    let n5 = { type: `Feature`, geometry: Mp(e5, t5), properties: e5.tags };
    return e5.id != null && (n5.id = e5.id), n5;
  }
  function Mp(e5, t5) {
    switch (e5.type) {
      case `Point`:
        return { type: e5.type, coordinates: [t5.unprojectX(e5.x), t5.unprojectY(e5.y)] };
      case `MultiPoint`:
        return { type: e5.type, coordinates: Fp(e5.geometry, e5.worldOffset, 0, e5.geometry.length, t5) };
      case `LineString`:
        return { type: e5.type, coordinates: Np(e5.geometry, e5.worldOffset, t5)[0] };
      case `MultiLineString`:
      case `Polygon`:
        return { type: e5.type, coordinates: Np(e5.geometry, e5.worldOffset, t5) };
      case `MultiPolygon`:
        return { type: e5.type, coordinates: Pp(e5.geometry, e5.worldOffset, t5) };
    }
  }
  function Np(e5, t5, n5) {
    let r5 = [];
    for (let i5 = 0; i5 < e5.length; ) {
      let a5 = i5 + 2 + e5[i5] * 3;
      r5.push(Fp(e5, t5, i5 + 2, a5, n5)), i5 = a5;
    }
    return r5;
  }
  function Pp(e5, t5, n5) {
    let r5 = [];
    for (let i5 = 0; i5 < e5.length; ) {
      let a5 = i5 + 2 + e5[i5] * 3, o5 = Fp(e5, t5, i5 + 2, a5, n5);
      !cp(e5[i5 + 1]) || !r5.length ? r5.push([o5]) : r5[r5.length - 1].push(o5), i5 = a5;
    }
    return r5;
  }
  function Fp(e5, t5, n5, r5, i5) {
    let a5 = [];
    for (let o5 = n5; o5 < r5; o5 += 3) a5.push([i5.unprojectX(e5[o5] + t5), i5.unprojectY(e5[o5 + 1])]);
    return a5;
  }
  function Ip(e5, t5, n5, r5, i5, a5, o5, s5) {
    if (n5 /= t5, r5 /= t5, a5 >= n5 && o5 < r5) return e5;
    if (o5 < n5 || a5 >= r5) return null;
    let c5 = [];
    for (let t6 of e5) {
      if (t6.type === `Point`) {
        let e7 = i5 === 0 ? t6.x : t6.y;
        e7 >= n5 && e7 < r5 && c5.push(t6);
        continue;
      }
      let e6 = i5 === 0 ? t6.minX : t6.minY, a6 = i5 === 0 ? t6.maxX : t6.maxY;
      e6 >= n5 && a6 < r5 ? c5.push(t6) : a6 < n5 || e6 >= r5 || (t6.type === `MultiPoint` ? Lp(t6, c5, n5, r5, i5) : Rp(t6, c5, n5, r5, i5, s5));
    }
    return c5.length ? c5 : null;
  }
  function Lp(e5, t5, n5, r5, i5) {
    let a5 = e5.geometry, o5 = e5.worldOffset, s5 = i5 === 0 ? o5 : 0, c5 = 0, l5 = 0;
    for (let e6 = 0; e6 < a5.length; e6 += 3) {
      let t6 = a5[e6 + i5] + s5;
      t6 >= n5 && t6 <= r5 && (c5++, l5 = e6);
    }
    if (!c5) return;
    if (c5 === 1) {
      t5.push(lp(e5.id, a5[l5] + o5, a5[l5 + 1], e5.tags));
      return;
    }
    let u = new Float64Array(c5 * 3), d5 = 0;
    for (let e6 = 0; e6 < a5.length; e6 += 3) {
      let t6 = a5[e6 + i5] + s5;
      t6 >= n5 && t6 <= r5 && (u[d5] = a5[e6] + o5, u[d5 + 1] = a5[e6 + 1], u[d5 + 2] = a5[e6 + 2], d5 += 3);
    }
    t5.push(sp(e5.id, `MultiPoint`, u, e5.tags));
  }
  function Rp(e5, t5, n5, r5, i5, a5) {
    let o5 = e5.geometry, s5 = e5.worldOffset, c5 = e5.type === `Polygon` || e5.type === `MultiPolygon`, l5 = 0;
    for (let e6 = 0; e6 < o5.length; ) {
      let t6 = e6 + 2 + o5[e6] * 3;
      l5 += zp(o5, s5, e6 + 2, t6, n5, r5, i5, c5), e6 = t6;
    }
    if (!l5) return;
    let u = a5.lineMetrics && e5.type === `LineString` ? e5 : null, d5 = [], f5 = new Float64Array(l5), p3 = 0, m3 = false;
    for (let e6 = 0; e6 < o5.length; ) {
      let t6 = e6 + 2 + o5[e6] * 3, a6 = o5[e6 + 1];
      c5 && (cp(a6) || (m3 = false), m3 || (a6 = Math.abs(a6)));
      let l6 = p3;
      p3 = Bp(o5, s5, e6 + 2, t6, a6, f5, p3, n5, r5, i5, c5, u, d5), p3 > l6 && (m3 = true), e6 = t6;
    }
    if (p3 < l5 && (f5 = f5.subarray(0, p3)), u) {
      for (let n6 = 0, r6 = 0; n6 < f5.length; r6 += 2) {
        let i6 = n6 + 2 + f5[n6] * 3, a6 = sp(e5.id, `LineString`, n6 === 0 && i6 === f5.length ? f5 : f5.slice(n6, i6), e5.tags);
        a6.start = d5[r6], a6.end = d5[r6 + 1], a6.size = u.size, t5.push(a6), n6 = i6;
      }
      return;
    }
    if (c5) {
      t5.push(sp(e5.id, e5.type, f5, e5.tags));
      return;
    }
    let h3 = 2 + f5[0] * 3 === f5.length;
    t5.push(sp(e5.id, h3 ? `LineString` : `MultiLineString`, f5, e5.tags));
  }
  function zp(e5, t5, n5, r5, i5, a5, o5, s5) {
    let c5 = o5 === 0 ? t5 : 0, l5 = 0, u = 0, d5 = 0;
    for (let t6 = n5; t6 < r5 - 3; t6 += 3) {
      let n6 = e5[t6 + o5] + c5, r6 = e5[t6 + 3 + o5] + c5, f6 = false;
      n6 < i5 ? r6 >= i5 && d5++ : n6 > a5 ? r6 <= a5 && d5++ : d5++, r6 < i5 && n6 >= i5 && (d5++, f6 = true), r6 > a5 && n6 <= a5 && (d5++, f6 = true), !s5 && f6 && (u += d5, l5++, d5 = 0);
    }
    let f5 = e5[r5 - 3 + o5] + c5;
    return f5 >= i5 && f5 <= a5 && d5++, s5 && d5 >= 2 && d5++, d5 > 0 && (u += d5, l5++), u * 3 + l5 * 2;
  }
  function Bp(e5, t5, n5, r5, i5, a5, o5, s5, c5, l5, u, d5, f5) {
    let p3 = o5;
    a5[o5 + 1] = i5, o5 += 2;
    let m3 = o5, h3 = d5 ? d5.start : 0, g3 = h3, _3, v3;
    for (let y5 = n5; y5 < r5 - 3; y5 += 3) {
      let n6 = e5[y5] + t5, r6 = e5[y5 + 1], b5 = e5[y5 + 2], x5 = e5[y5 + 3] + t5, S5 = e5[y5 + 4], C3 = l5 === 0 ? n6 : r6, w3 = l5 === 0 ? x5 : S5, T3 = false;
      d5 && (_3 = Math.sqrt((n6 - x5) ** 2 + (r6 - S5) ** 2)), C3 < s5 ? w3 >= s5 && (v3 = Vp(a5, o5, n6, r6, x5, S5, s5, l5), o5 += 3, d5 && (g3 = h3 + _3 * v3)) : C3 > c5 ? w3 <= c5 && (v3 = Vp(a5, o5, n6, r6, x5, S5, c5, l5), o5 += 3, d5 && (g3 = h3 + _3 * v3)) : (a5[o5] = n6, a5[o5 + 1] = r6, a5[o5 + 2] = b5, o5 += 3), w3 < s5 && C3 >= s5 && (v3 = Vp(a5, o5, n6, r6, x5, S5, s5, l5), o5 += 3, T3 = true), w3 > c5 && C3 <= c5 && (v3 = Vp(a5, o5, n6, r6, x5, S5, c5, l5), o5 += 3, T3 = true), !u && T3 && (a5[p3] = (o5 - m3) / 3, d5 && (f5.push(g3, h3 + _3 * v3), g3 = d5.start), p3 = o5, a5[o5 + 1] = i5, o5 += 2, m3 = o5), d5 && (h3 += _3);
    }
    let y3 = r5 - 3, b3 = e5[y3] + t5, x3 = e5[y3 + 1], S3 = l5 === 0 ? b3 : x3;
    return S3 >= s5 && S3 <= c5 && (a5[o5] = b3, a5[o5 + 1] = x3, a5[o5 + 2] = e5[y3 + 2], o5 += 3), u && o5 - m3 >= 6 && (a5[o5 - 3] !== a5[m3] || a5[o5 - 2] !== a5[m3 + 1]) && (a5[o5] = a5[m3], a5[o5 + 1] = a5[m3 + 1], a5[o5 + 2] = a5[m3 + 2], o5 += 3), o5 === m3 ? p3 : (a5[p3] = (o5 - m3) / 3, d5 && f5.push(g3, d5.end), o5);
  }
  function Vp(e5, t5, n5, r5, i5, a5, o5, s5) {
    let c5;
    return s5 === 0 ? (c5 = (o5 - n5) / (i5 - n5), e5[t5] = o5, e5[t5 + 1] = r5 + (a5 - r5) * c5) : (c5 = (o5 - r5) / (a5 - r5), e5[t5] = n5 + (i5 - n5) * c5, e5[t5 + 1] = o5), e5[t5 + 2] = 1, c5;
  }
  function Hp(e5, t5) {
    if (!t5.wrap) return e5;
    let n5 = t5.buffer / t5.extent, r5 = e5, i5 = Ip(e5, 1, -1 - n5, n5, 0, -1, 2, t5), a5 = Ip(e5, 1, 1 - n5, 2 + n5, 0, -1, 2, t5);
    return !i5 && !a5 || (r5 = Ip(e5, 1, -n5, 1 + n5, 0, -1, 2, t5) || [], i5 && (r5 = Up(i5, 1).concat(r5)), a5 && (r5 = r5.concat(Up(a5, -1)))), r5;
  }
  function Up(e5, t5) {
    let n5 = [];
    for (let r5 of e5) r5.type === `Point` ? n5.push(lp(r5.id, r5.x + t5, r5.y, r5.tags)) : n5.push({ ...r5, minX: r5.minX + t5, maxX: r5.maxX + t5, worldOffset: r5.worldOffset + t5 });
    return n5;
  }
  function Wp(e5, t5, n5, r5) {
    let i5 = Xp(t5, n5), a5 = [];
    if (i5.removeAll && (a5 = e5, e5 = [], r5?.clear()), i5.remove.size || i5.add.size) {
      for (let e6 of i5.remove) r5?.delete(e6);
      let t6 = [];
      for (let n6 of e5) (i5.remove.has(n6.id) || i5.add.has(n6.id)) && t6.push(n6);
      if (t6.length) {
        a5 = a5.concat(t6);
        let n6 = new Set(t6.map((e6) => e6.id));
        e5 = e5.filter((e6) => !n6.has(e6.id));
      }
      if (i5.add.size) {
        let t7 = bp({ type: `FeatureCollection`, features: Array.from(i5.add.values()) }, { ...n5, generateId: false }, r5);
        t7 = Hp(t7, n5), a5 = a5.concat(t7), e5 = e5.concat(t7);
      }
    }
    if (i5.update.size) {
      let t6 = /* @__PURE__ */ new Map(), o5 = [];
      for (let n6 of e5) i5.update.has(n6.id) ? t6.set(n6.id, [...t6.get(n6.id) || [], n6]) : o5.push(n6);
      for (let [e6, s5] of i5.update) {
        let i6 = t6.get(e6);
        if (!i6 || i6.length === 0) {
          if (!r5?.has(e6)) continue;
          let t7 = Kp(e6, s5, n5, r5);
          a5 = a5.concat(t7), o5 = o5.concat(t7);
          continue;
        }
        let c5 = Gp(i6, s5, n5, r5);
        a5 = a5.concat(i6, c5), o5 = o5.concat(c5);
      }
      e5 = o5;
    }
    return { affected: a5, source: e5 };
  }
  function Gp(e5, t5, n5, r5) {
    let i5 = !!t5.newGeometry, a5 = Jp(t5);
    if (i5) {
      let i6 = e5[0], o5 = a5 ? Yp(i6.tags, t5) : i6.tags;
      return qp(i6.id, t5.newGeometry, o5, n5, r5);
    }
    if (a5) {
      let n6 = [];
      for (let r6 of e5) {
        let e6 = { ...r6 };
        e6.tags = Yp(e6.tags, t5), n6.push(e6);
      }
      return n6;
    }
    return e5;
  }
  function Kp(e5, t5, n5, r5) {
    let i5 = r5.get(e5), a5 = Jp(t5) ? Yp(i5.properties, t5) : i5.properties;
    return t5.newGeometry ? qp(e5, t5.newGeometry, a5, n5, r5) : (r5.set(e5, { ...i5, properties: a5 }), []);
  }
  function qp(e5, t5, n5, r5, i5) {
    return Hp(bp({ type: `FeatureCollection`, features: [{ type: `Feature`, id: e5, geometry: t5, properties: n5 }] }, { ...r5, promoteId: void 0, generateId: false }, i5), r5);
  }
  function Jp(e5) {
    return e5.removeAllProperties || e5.removeProperties?.length > 0 || e5.addOrUpdateProperties?.length > 0;
  }
  function Yp(e5, t5) {
    if (t5.removeAllProperties) return {};
    let n5 = { ...e5 || {} };
    if (t5.removeProperties) for (let e6 of t5.removeProperties) delete n5[e6];
    if (t5.addOrUpdateProperties) for (let { key: e6, value: r5 } of t5.addOrUpdateProperties) n5[e6] = r5;
    return n5;
  }
  function Xp(e5, t5) {
    return e5 ? { removeAll: e5.removeAll, remove: new Set(e5.remove || []), add: new Map(e5.add?.map((e6) => [t5.promoteId ? e6.properties?.[t5.promoteId] : e6.id, e6])), update: new Map(e5.update?.map((e6) => [e6.id, e6])) } : { remove: /* @__PURE__ */ new Set(), add: /* @__PURE__ */ new Map(), update: /* @__PURE__ */ new Map() };
  }
  const Zp = [Int8Array, Uint8Array, Uint8ClampedArray, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array], J = /* @__PURE__ */ new Uint32Array(96);
  var Qp = class e5 {
    static from(t5) {
      if (!t5 || t5.byteLength === void 0 || t5.buffer) throw Error(`Data must be an instance of ArrayBuffer or SharedArrayBuffer.`);
      let [n5, r5] = new Uint8Array(t5, 0, 2);
      if (n5 !== 219) throw Error(`Data does not appear to be in a KDBush format.`);
      let i5 = r5 >> 4;
      if (i5 !== 1) throw Error(`Got v${i5} data when expected v1.`);
      let a5 = Zp[r5 & 15];
      if (!a5) throw Error(`Unrecognized array type.`);
      let [o5] = new Uint16Array(t5, 2, 1), [s5] = new Uint32Array(t5, 4, 1);
      return new e5(s5, o5, a5, void 0, t5);
    }
    constructor(e6, t5 = 64, n5 = Float64Array, r5 = ArrayBuffer, i5) {
      if (isNaN(e6) || e6 < 0) throw Error(`Unexpected numItems value: ${e6}.`);
      this.numItems = +e6, this.nodeSize = Math.min(Math.max(+t5, 2), 65535), this.ArrayType = n5, this.IndexArrayType = e6 < 65536 ? Uint16Array : Uint32Array;
      let a5 = Zp.indexOf(this.ArrayType), o5 = e6 * 2 * this.ArrayType.BYTES_PER_ELEMENT, s5 = e6 * this.IndexArrayType.BYTES_PER_ELEMENT, c5 = (8 - s5 % 8) % 8;
      if (a5 < 0) throw Error(`Unexpected typed array class: ${n5}.`);
      if (i5) this.data = i5, this.ids = new this.IndexArrayType(i5, 8, e6), this.coords = new n5(i5, 8 + s5 + c5, e6 * 2), this._pos = e6 * 2, this._finished = true;
      else {
        let i6 = this.data = new r5(8 + o5 + s5 + c5);
        this.ids = new this.IndexArrayType(i6, 8, e6), this.coords = new n5(i6, 8 + s5 + c5, e6 * 2), this._pos = 0, this._finished = false, new Uint8Array(i6, 0, 2).set([219, 16 + a5]), new Uint16Array(i6, 2, 1)[0] = t5, new Uint32Array(i6, 4, 1)[0] = e6;
      }
    }
    add(e6, t5) {
      let n5 = this._pos >> 1;
      return this.ids[n5] = n5, this.coords[this._pos++] = e6, this.coords[this._pos++] = t5, n5;
    }
    finish() {
      let e6 = this._pos >> 1;
      if (e6 !== this.numItems) throw Error(`Added ${e6} items when expected ${this.numItems}.`);
      return $p(this.ids, this.coords, this.nodeSize, 0, this.numItems - 1, 0), this._finished = true, this;
    }
    range(e6, t5, n5, r5) {
      if (!this._finished) throw Error(`Data not yet indexed - call index.finish().`);
      let { ids: i5, coords: a5, nodeSize: o5 } = this;
      J[0] = 0, J[1] = i5.length - 1, J[2] = 0;
      let s5 = 3, c5 = [];
      for (; s5 > 0; ) {
        let l5 = J[--s5], u = J[--s5], d5 = J[--s5];
        if (u - d5 <= o5) {
          for (let o6 = d5; o6 <= u; o6++) {
            let s6 = a5[2 * o6], l6 = a5[2 * o6 + 1];
            s6 >= e6 && s6 <= n5 && l6 >= t5 && l6 <= r5 && c5.push(i5[o6]);
          }
          continue;
        }
        let f5 = d5 + u >> 1, p3 = a5[2 * f5], m3 = a5[2 * f5 + 1];
        p3 >= e6 && p3 <= n5 && m3 >= t5 && m3 <= r5 && c5.push(i5[f5]), (l5 === 0 ? e6 <= p3 : t5 <= m3) && (J[s5++] = d5, J[s5++] = f5 - 1, J[s5++] = 1 - l5), (l5 === 0 ? n5 >= p3 : r5 >= m3) && (J[s5++] = f5 + 1, J[s5++] = u, J[s5++] = 1 - l5);
      }
      return c5;
    }
    within(e6, t5, n5) {
      let r5 = [];
      return this.withinInto(e6, t5, n5, r5), r5;
    }
    withinInto(e6, t5, n5, r5) {
      if (!this._finished) throw Error(`Data not yet indexed - call index.finish().`);
      let { ids: i5, coords: a5, nodeSize: o5 } = this;
      J[0] = 0, J[1] = i5.length - 1, J[2] = 0;
      let s5 = 3, c5 = 0, l5 = n5 * n5;
      for (; s5 > 0; ) {
        let u = J[--s5], d5 = J[--s5], f5 = J[--s5];
        if (d5 - f5 <= o5) {
          for (let n6 = f5; n6 <= d5; n6++) rm(a5[2 * n6], a5[2 * n6 + 1], e6, t5) <= l5 && (r5[c5++] = i5[n6]);
          continue;
        }
        let p3 = f5 + d5 >> 1, m3 = a5[2 * p3], h3 = a5[2 * p3 + 1];
        rm(m3, h3, e6, t5) <= l5 && (r5[c5++] = i5[p3]), (u === 0 ? e6 - n5 <= m3 : t5 - n5 <= h3) && (J[s5++] = f5, J[s5++] = p3 - 1, J[s5++] = 1 - u), (u === 0 ? e6 + n5 >= m3 : t5 + n5 >= h3) && (J[s5++] = p3 + 1, J[s5++] = d5, J[s5++] = 1 - u);
      }
      return c5;
    }
  };
  function $p(e5, t5, n5, r5, i5, a5) {
    if (i5 - r5 <= n5) return;
    let o5 = r5 + i5 >> 1;
    em(e5, t5, o5, r5, i5, a5), $p(e5, t5, n5, r5, o5 - 1, 1 - a5), $p(e5, t5, n5, o5 + 1, i5, 1 - a5);
  }
  function em(e5, t5, n5, r5, i5, a5) {
    for (; i5 > r5; ) {
      if (i5 - r5 > 600) {
        let o6 = i5 - r5 + 1, s6 = n5 - r5 + 1, c6 = Math.log(o6), l5 = 0.5 * Math.exp(2 * c6 / 3), u = 0.5 * Math.sqrt(c6 * l5 * (o6 - l5) / o6) * (s6 - o6 / 2 < 0 ? -1 : 1);
        em(e5, t5, n5, Math.max(r5, Math.floor(n5 - s6 * l5 / o6 + u)), Math.min(i5, Math.floor(n5 + (o6 - s6) * l5 / o6 + u)), a5);
      }
      let o5 = t5[2 * n5 + a5], s5 = r5, c5 = i5;
      for (tm(e5, t5, r5, n5), t5[2 * i5 + a5] > o5 && tm(e5, t5, r5, i5); s5 < c5; ) {
        for (tm(e5, t5, s5, c5), s5++, c5--; t5[2 * s5 + a5] < o5; ) s5++;
        for (; t5[2 * c5 + a5] > o5; ) c5--;
      }
      t5[2 * r5 + a5] === o5 ? tm(e5, t5, r5, c5) : (c5++, tm(e5, t5, c5, i5)), c5 <= n5 && (r5 = c5 + 1), n5 <= c5 && (i5 = c5 - 1);
    }
  }
  function tm(e5, t5, n5, r5) {
    nm(e5, n5, r5), nm(t5, 2 * n5, 2 * r5), nm(t5, 2 * n5 + 1, 2 * r5 + 1);
  }
  function nm(e5, t5, n5) {
    let r5 = e5[t5];
    e5[t5] = e5[n5], e5[n5] = r5;
  }
  function rm(e5, t5, n5, r5) {
    let i5 = e5 - n5, a5 = t5 - r5;
    return i5 * i5 + a5 * a5;
  }
  const im = { minZoom: 0, maxZoom: 16, minPoints: 2, radius: 40, extent: 512, nodeSize: 64, log: false, generateId: false, reduce: null, map: (e5) => e5, coordinates: `lngLat`, wrap: true }, am = 1073741824;
  function om(e5) {
    return (e5 - 0.5) * am;
  }
  function sm(e5) {
    return e5 / am + 0.5;
  }
  function cm(e5) {
    return Math.abs(om(e5)) < 2147483647;
  }
  var lm = class {
    constructor(e5) {
      this.options = um(e5), this.worldCoordinateHelper = yp(this.options.coordinates), this.trees = Array(this.options.maxZoom + 1), this.stride = this.options.reduce ? 5 : 4, this.clusterProps = [], this.points = [];
    }
    load(e5) {
      let t5 = [];
      for (let n5 of e5) {
        if (!n5.geometry) continue;
        let e6 = n5.geometry.type === `MultiPoint` ? n5.geometry.coordinates : [n5.geometry.coordinates];
        for (let [r5, i5] of e6) {
          let [e7, a5] = [this.worldCoordinateHelper.projectX(r5), this.worldCoordinateHelper.projectY(i5)];
          if (!this.options.wrap && !mm(e7, a5)) continue;
          let o5 = { id: n5.id, type: `Point`, x: e7, y: a5, tags: n5.properties };
          t5.push(o5);
        }
      }
      this.createIndex(t5);
    }
    initialize(e5) {
      let t5 = [];
      for (let n5 of e5) if (n5.type === `Point`) {
        if (!this.isClustered(n5.x, n5.y)) continue;
        t5.push(n5);
      } else if (n5.type === `MultiPoint`) for (let e6 = 0; e6 < n5.geometry.length; e6 += 3) {
        let r5 = n5.geometry[e6] + n5.worldOffset, i5 = n5.geometry[e6 + 1];
        this.isClustered(r5, i5) && t5.push({ id: n5.id, type: `Point`, x: r5, y: i5, tags: n5.tags });
      }
      this.createIndex(t5);
    }
    isClustered(e5, t5) {
      return this.options.wrap ? e5 >= 0 && e5 < 1 : mm(e5, t5);
    }
    updateIndex(e5, t5, n5) {
      this.options = um({ ...n5.clusterOptions, coordinates: this.options.coordinates, wrap: this.options.wrap }), this.initialize(e5);
    }
    createIndex(e5) {
      let { log: t5, minZoom: n5, maxZoom: r5 } = this.options;
      this.trees = Array(r5 + 1), this.stride = this.options.reduce ? 5 : 4, this.clusterProps = [], t5 && console.time(`total time`);
      let i5 = `prepare ${e5.length} points`;
      t5 && console.time(i5), this.points = e5;
      let a5 = this.stride, o5 = r5 + 1, s5 = new Int32Array(e5.length * 2), c5 = new Int32Array(e5.length * a5), l5 = 0;
      for (let t6 = 0; t6 < e5.length; t6++) {
        let n6 = e5[t6];
        if (!cm(n6.x) || !cm(n6.y)) continue;
        s5[l5 * 2] = Math.round(om(n6.x)), s5[l5 * 2 + 1] = Math.round(om(n6.y));
        let r6 = l5 * a5;
        c5[r6 + 0] = o5, c5[r6 + 1] = t6, c5[r6 + 2] = -1, c5[r6 + 3] = 1, l5++;
      }
      let u = this.trees[r5 + 1] = this.createTree(s5, c5, l5);
      t5 && console.timeEnd(i5);
      let d5 = new Int32Array(l5 * 2), f5 = new Int32Array(l5 * a5);
      for (let e6 = r5; e6 >= n5; e6--) {
        let n6 = Date.now(), r6 = this.cluster(u, e6, d5, f5);
        this.isSameAsTree(u, f5, r6) || (u = this.createTree(d5.slice(0, r6 * 2), f5.slice(0, r6 * a5), r6)), this.trees[e6] = u, t5 && console.log(`z%d: %d clusters in %dms`, e6, u.numItems, Date.now() - n6);
      }
      t5 && console.timeEnd(`total time`);
    }
    getClusters(e5, t5) {
      return (this.options.wrap ? this.options.coordinates === `unitSquare` ? this.getClustersAcrossEdge(e5, t5) : this.getClustersInternal(e5, t5) : this.getClustersInWorld(e5, t5)).map((e6) => jp(e6, this.worldCoordinateHelper));
    }
    getClustersInWorld(e5, t5) {
      let n5 = this.options.coordinates !== `unitSquare`, r5 = this.worldCoordinateHelper.projectY(n5 ? Math.max(-90, Math.min(90, e5[1])) : e5[1]), i5 = this.worldCoordinateHelper.projectY(n5 ? Math.max(-90, Math.min(90, e5[3])) : e5[3]), a5 = Math.max(0, this.worldCoordinateHelper.projectX(e5[0])), o5 = Math.min(1, this.worldCoordinateHelper.projectX(e5[2]));
      return a5 > o5 ? [] : this.getClustersInRange([a5, Math.min(r5, i5), o5, Math.max(r5, i5)], t5);
    }
    getClustersAcrossEdge([e5, t5, n5, r5], i5) {
      if (n5 < e5 && (n5 += 1), n5 - e5 >= 1) return this.getClustersInRange([0, t5, 1, r5], i5);
      let a5 = Math.floor(e5), o5 = e5 - a5, s5 = n5 - a5;
      return s5 <= 1 ? this.getClustersInRange([o5, t5, s5, r5], i5) : this.getClustersInRange([o5, t5, 1, r5], i5).concat(this.getClustersInRange([0, t5, s5 - 1, r5], i5));
    }
    getClustersInternal(e5, t5) {
      let n5 = ((e5[0] + 180) % 360 + 360) % 360 - 180, r5 = Math.max(-90, Math.min(90, e5[1])), i5 = e5[2] === 180 ? 180 : ((e5[2] + 180) % 360 + 360) % 360 - 180, a5 = Math.max(-90, Math.min(90, e5[3]));
      if (e5[2] - e5[0] >= 360) n5 = -180, i5 = 180;
      else if (n5 > i5) {
        let e6 = this.getClustersInternal([n5, r5, 180, a5], t5), o5 = this.getClustersInternal([-180, r5, i5, a5], t5);
        return e6.concat(o5);
      }
      return this.getClustersInRange([this.worldCoordinateHelper.projectX(n5), this.worldCoordinateHelper.projectY(a5), this.worldCoordinateHelper.projectX(i5), this.worldCoordinateHelper.projectY(r5)], t5);
    }
    getClustersInRange([e5, t5, n5, r5], i5) {
      let a5 = this.trees[this.limitZoom(i5)], o5 = a5.range(om(e5), om(t5), om(n5), om(r5)), s5 = a5.flatCoords, c5 = a5.flatData, l5 = [];
      for (let e6 of o5) {
        let t6 = this.stride * e6;
        l5.push(c5[t6 + 3] > 1 ? dm(s5, e6, c5, t6, this.clusterProps) : this.points[c5[t6 + 1]]);
      }
      return l5;
    }
    getChildren(e5) {
      let t5 = this.getOriginId(e5), n5 = this.getOriginZoom(e5), r5 = /* @__PURE__ */ Error(`No cluster with the specified id: ` + e5), i5 = this.trees[n5];
      if (!i5) throw r5;
      let a5 = i5.flatCoords, o5 = i5.flatData;
      if (t5 >= i5.numItems) throw r5;
      let s5 = this.options.radius / (this.options.extent * 2 ** (n5 - 1)) * am, c5 = a5[t5 * 2], l5 = a5[t5 * 2 + 1], u = i5.within(c5, l5, s5), d5 = [];
      for (let t6 of u) {
        let n6 = t6 * this.stride;
        o5[n6 + 2] === e5 && d5.push(o5[n6 + 3] > 1 ? fm(a5, t6, o5, n6, this.clusterProps, this.worldCoordinateHelper) : jp(this.points[o5[n6 + 1]], this.worldCoordinateHelper));
      }
      if (d5.length === 0) throw r5;
      return d5;
    }
    getLeaves(e5, t5, n5) {
      t5 ||= 10, n5 ||= 0;
      let r5 = [];
      return this.appendLeaves(r5, e5, t5, n5, 0), r5;
    }
    getTile(e5, t5, n5) {
      let r5 = this.trees[this.limitZoom(e5)];
      if (!r5) return null;
      let i5 = 2 ** e5;
      if (!this.options.wrap && (t5 < 0 || t5 >= i5 || n5 < 0 || n5 >= i5)) return null;
      let { extent: a5, radius: o5 } = this.options, s5 = o5 / a5, c5 = om((n5 - s5) / i5), l5 = om((n5 + 1 + s5) / i5), u = { features: [] };
      return this.addTileFeatures(r5.range(om((t5 - s5) / i5), c5, om((t5 + 1 + s5) / i5), l5), r5, t5, n5, i5, u), this.options.wrap && t5 === 0 && this.addTileFeatures(r5.range(om(1 - s5 / i5), c5, om(1), l5), r5, i5, n5, i5, u), this.options.wrap && t5 === i5 - 1 && this.addTileFeatures(r5.range(om(0), c5, om(s5 / i5), l5), r5, -1, n5, i5, u), u;
    }
    getClusterExpansionZoom(e5) {
      return this.getOriginZoom(e5);
    }
    appendLeaves(e5, t5, n5, r5, i5) {
      let a5 = this.getChildren(t5);
      for (let t6 of a5) {
        let a6 = t6.properties;
        if (a6?.cluster ? i5 + a6.point_count <= r5 ? i5 += a6.point_count : i5 = this.appendLeaves(e5, a6.cluster_id, n5, r5, i5) : i5 < r5 ? i5++ : e5.push(t6), e5.length === n5) break;
      }
      return i5;
    }
    createTree(e5, t5, n5) {
      let r5 = new Qp(n5, this.options.nodeSize, Int32Array);
      for (let t6 = 0; t6 < n5; t6++) r5.add(e5[t6 * 2], e5[t6 * 2 + 1]);
      return r5.finish(), r5.flatCoords = e5, r5.flatData = t5, r5.data = null, r5;
    }
    isSameAsTree(e5, t5, n5) {
      if (n5 !== e5.numItems) return false;
      let r5 = e5.flatData;
      for (let e6 = 1; e6 < n5 * this.stride; e6 += this.stride) if (t5[e6] !== r5[e6]) return false;
      return true;
    }
    addTileFeatures(e5, t5, n5, r5, i5, a5) {
      let o5 = t5.flatCoords, s5 = t5.flatData;
      for (let t6 of e5) {
        let e6 = t6 * this.stride, c5 = s5[e6 + 3] > 1, l5, u, d5;
        if (c5) l5 = pm(s5, e6, this.clusterProps), u = sm(o5[t6 * 2]), d5 = sm(o5[t6 * 2 + 1]);
        else {
          let t7 = this.points[s5[e6 + 1]];
          l5 = t7.tags, u = t7.x, d5 = t7.y;
        }
        let f5 = { type: 1, geometry: [[Math.round(this.options.extent * (u * i5 - n5)), Math.round(this.options.extent * (d5 * i5 - r5))]], tags: l5 }, p3;
        p3 = c5 || this.options.generateId ? s5[e6 + 1] : this.points[s5[e6 + 1]].id, p3 !== void 0 && (f5.id = p3), a5.features.push(f5);
      }
    }
    limitZoom(e5) {
      return Math.max(this.options.minZoom, Math.min(Math.floor(+e5), this.options.maxZoom + 1));
    }
    cluster(e5, t5, n5, r5) {
      let { radius: i5, extent: a5, reduce: o5, minPoints: s5, maxZoom: c5 } = this.options, l5 = i5 / (a5 * 2 ** t5) * am, u = c5 + 1, d5 = e5.flatCoords, f5 = e5.flatData, p3 = this.stride, m3 = new Uint32Array(e5.numItems), h3 = 0;
      for (let i6 = 0; i6 < e5.numItems; i6++) {
        let a6 = i6 * p3;
        if (f5[a6 + 0] <= t5) continue;
        f5[a6 + 0] = t5;
        let c6 = d5[i6 * 2], g3 = d5[i6 * 2 + 1], _3 = e5.withinInto(c6, g3, l5, m3), v3 = f5[a6 + 3], y3 = v3;
        for (let e6 = 0; e6 < _3; e6++) {
          let n6 = m3[e6] * p3;
          f5[n6 + 0] > t5 && (y3 += f5[n6 + 3]);
        }
        if (y3 > v3 && y3 >= s5) {
          let e6 = c6 * v3, s6 = g3 * v3, l6, b3 = -1, x3 = (i6 << 5) + (t5 + 1) + this.points.length;
          for (let n6 = 0; n6 < _3; n6++) {
            let r6 = m3[n6], i7 = r6 * p3;
            if (f5[i7 + 0] <= t5) continue;
            f5[i7 + 0] = t5;
            let c7 = f5[i7 + 3];
            e6 += d5[r6 * 2] * c7, s6 += d5[r6 * 2 + 1] * c7, f5[i7 + 2] = x3, o5 && (l6 || (l6 = this.map(f5, a6, true), b3 = this.clusterProps.length, this.clusterProps.push(l6)), o5(l6, this.map(f5, i7)));
          }
          f5[a6 + 2] = x3, n5[h3 * 2] = Math.round(e6 / y3), n5[h3 * 2 + 1] = Math.round(s6 / y3);
          let S3 = h3 * p3;
          r5[S3 + 0] = u, r5[S3 + 1] = x3, r5[S3 + 2] = -1, r5[S3 + 3] = y3, o5 && (r5[S3 + 4] = b3), h3++;
        } else {
          n5[h3 * 2] = c6, n5[h3 * 2 + 1] = g3;
          for (let e6 = 0; e6 < p3; e6++) r5[h3 * p3 + e6] = f5[a6 + e6];
          if (h3++, y3 > 1) for (let e6 = 0; e6 < _3; e6++) {
            let i7 = m3[e6], a7 = i7 * p3;
            if (!(f5[a7 + 0] <= t5)) {
              f5[a7 + 0] = t5, n5[h3 * 2] = d5[i7 * 2], n5[h3 * 2 + 1] = d5[i7 * 2 + 1];
              for (let e7 = 0; e7 < p3; e7++) r5[h3 * p3 + e7] = f5[a7 + e7];
              h3++;
            }
          }
        }
      }
      return h3;
    }
    getOriginId(e5) {
      return e5 - this.points.length >> 5;
    }
    getOriginZoom(e5) {
      return (e5 - this.points.length) % 32;
    }
    map(e5, t5, n5) {
      if (e5[t5 + 3] > 1) {
        let r6 = this.clusterProps[e5[t5 + 4]];
        return n5 ? Object.assign({}, r6) : r6;
      }
      let r5 = this.points[e5[t5 + 1]].tags, i5 = this.options.map(r5);
      return n5 && i5 === r5 ? Object.assign({}, i5) : i5;
    }
  };
  function um(e5) {
    let t5 = Object.assign(Object.create(im), e5);
    return t5.minZoom = Math.min(t5.minZoom, 30), t5.maxZoom = Math.min(t5.maxZoom, 30), t5;
  }
  function dm(e5, t5, n5, r5, i5) {
    return { id: n5[r5 + 1], type: `Point`, tags: pm(n5, r5, i5), x: sm(e5[t5 * 2]), y: sm(e5[t5 * 2 + 1]) };
  }
  function fm(e5, t5, n5, r5, i5, a5) {
    return { type: `Feature`, id: n5[r5 + 1], properties: pm(n5, r5, i5), geometry: { type: `Point`, coordinates: [a5.unprojectX(sm(e5[t5 * 2])), a5.unprojectY(sm(e5[t5 * 2 + 1]))] } };
  }
  function pm(e5, t5, n5) {
    let r5 = e5[t5 + 3], i5 = r5 >= 1e4 ? `${Math.round(r5 / 1e3)}k` : r5 >= 1e3 ? `${Math.round(r5 / 100) / 10}k` : r5, a5 = e5[t5 + 4], o5 = a5 === -1 ? {} : Object.assign({}, n5[a5]);
    return Object.assign(o5, { cluster: true, cluster_id: e5[t5 + 1], point_count: r5, point_count_abbreviated: i5 });
  }
  function mm(e5, t5) {
    return e5 >= 0 && e5 <= 1 && t5 >= 0 && t5 <= 1;
  }
  const hm = `geojsonvt_clip_start`, gm = `geojsonvt_clip_end`;
  function _m(e5) {
    return e5.extent + e5.buffer <= 32767 ? Int16Array : Int32Array;
  }
  function vm(e5, t5, n5, r5, i5, a5 = _m(i5)) {
    let o5 = t5 === i5.maxZoom ? 0 : i5.tolerance / ((1 << t5) * i5.extent), s5 = { features: [], source: null, x: n5, y: r5, z: t5, minX: 2, minY: 1, maxX: -1, maxY: 0, numPoints: 0, numSimplified: 0, numFeatures: e5.length }, c5 = { z2: 1 << t5, tx: n5, ty: r5, extent: i5.extent, CoordArray: a5 };
    for (let t6 of e5) ym(s5, t6, o5, i5, c5);
    return s5;
  }
  function ym(e5, t5, n5, r5, i5) {
    t5.type === `Point` ? bm(e5, t5, i5) : (e5.minX = Math.min(e5.minX, t5.minX), e5.minY = Math.min(e5.minY, t5.minY), e5.maxX = Math.max(e5.maxX, t5.maxX), e5.maxY = Math.max(e5.maxY, t5.maxY), t5.type === `MultiPoint` ? xm(e5, t5, i5) : Sm(e5, t5, n5, r5, i5));
  }
  function bm(e5, t5, n5) {
    e5.minX = Math.min(e5.minX, t5.x), e5.minY = Math.min(e5.minY, t5.y), e5.maxX = Math.max(e5.maxX, t5.x), e5.maxY = Math.max(e5.maxY, t5.y), e5.numPoints++, e5.numSimplified++;
    let r5 = { type: 4, tags: t5.tags || null, x: Dm(t5.x, n5.tx, n5), y: Dm(t5.y, n5.ty, n5) };
    t5.id !== null && (r5.id = t5.id), e5.features.push(r5);
  }
  function xm(e5, t5, n5) {
    let r5 = t5.geometry.length / 3;
    if (!r5) return;
    let i5 = Om(t5.geometry, t5.worldOffset, n5);
    e5.numPoints += r5, e5.numSimplified += r5;
    let a5 = { type: 1, tags: t5.tags || null, geometry: i5 };
    t5.id !== null && (a5.id = t5.id), e5.features.push(a5);
  }
  function Sm(e5, t5, n5, r5, i5) {
    let a5 = t5.type === `Polygon` || t5.type === `MultiPolygon`, o5 = t5.geometry, s5 = [];
    for (let r6 = 0; r6 < o5.length; ) {
      let c6 = r6 + 2 + o5[r6] * 3;
      Cm(s5, o5, t5.worldOffset, r6 + 2, c6, o5[r6 + 1], e5, n5, a5, i5), r6 = c6;
    }
    if (!s5.length) return;
    let c5 = t5.tags || null;
    if (t5.type === `LineString` && r5.lineMetrics) {
      c5 = {};
      for (let e6 in t5.tags) c5[e6] = t5.tags[e6];
      c5[hm] = t5.start / t5.size, c5[gm] = t5.end / t5.size;
    }
    let l5 = { type: a5 ? 3 : 2, tags: c5, geometry: s5 };
    t5.id !== null && (l5.id = t5.id), e5.features.push(l5);
  }
  function Cm(e5, t5, n5, r5, i5, a5, o5, s5, c5, l5) {
    let u = s5 * s5, d5 = (i5 - r5) / 3;
    if (o5.numPoints += d5, s5 > 0 && Math.abs(a5) < (c5 ? u : s5)) return;
    let f5 = i5 - 3;
    for (; f5 > r5 && s5 > 0 && t5[f5 + 2] <= u; ) f5 -= 3;
    let p3 = t5[f5] + n5, m3 = t5[f5 + 1], h3 = 0, g3 = 0;
    for (let e6 = r5; e6 < i5; e6 += 3) (s5 === 0 || t5[e6 + 2] > u) && (h3 += (t5[e6] + n5 - p3) * (t5[e6 + 1] + m3), p3 = t5[e6] + n5, m3 = t5[e6 + 1], g3++);
    o5.numSimplified += g3;
    let _3 = c5 && h3 > 0 == !cp(a5), v3 = wm(t5, n5, r5, i5, s5, g3, _3, l5);
    c5 && Tm(t5, n5, r5, i5, s5, _3, v3) && Em(v3), e5.push(v3);
  }
  function wm(e5, t5, n5, r5, i5, a5, o5, s5, c5 = s5.CoordArray) {
    let l5 = i5 * i5, u = c5 === Int16Array ? 32767 : 2147483647, d5 = new c5(a5 * 2), f5 = o5 ? d5.length - 2 : 0;
    for (let p3 = n5; p3 < r5; p3 += 3) if (i5 === 0 || e5[p3 + 2] > l5) {
      let l6 = Dm(e5[p3] + t5, s5.tx, s5), m3 = Dm(e5[p3 + 1], s5.ty, s5);
      if (c5 !== Float64Array && !(Math.abs(l6) <= u && Math.abs(m3) <= u)) return wm(e5, t5, n5, r5, i5, a5, o5, s5, Float64Array);
      d5[f5] = l6, d5[f5 + 1] = m3, f5 += o5 ? -2 : 2;
    }
    return d5;
  }
  function Tm(e5, t5, n5, r5, i5, a5, o5) {
    let s5 = i5 * i5, c5 = a5 ? -3 : 3, l5 = 0, u = 0, d5 = 0, f5 = 0, p3 = 0, m3 = 0, h3 = 0, g3 = 0, _3 = 0;
    for (let v3 = a5 ? r5 - 3 : n5; v3 >= n5 && v3 < r5; v3 += c5) if (!(i5 > 0 && !(e5[v3 + 2] > s5))) {
      if (_3 === 0) l5 = e5[v3] + t5, u = e5[v3 + 1];
      else {
        let n6 = e5[v3] + t5 - l5, r6 = e5[v3 + 1] - u, i6 = o5[_3] - o5[0], a6 = o5[_3 + 1] - o5[1];
        h3 += d5 * r6 - n6 * f5, g3 += p3 * a6 - i6 * m3, d5 = n6, f5 = r6, p3 = i6, m3 = a6;
      }
      _3 += 2;
    }
    return h3 * g3 < 0;
  }
  function Em(e5) {
    for (let t5 = 0, n5 = e5.length - 2; t5 < n5; t5 += 2, n5 -= 2) {
      let r5 = e5[t5], i5 = e5[t5 + 1];
      e5[t5] = e5[n5], e5[t5 + 1] = e5[n5 + 1], e5[n5] = r5, e5[n5 + 1] = i5;
    }
  }
  function Dm(e5, t5, n5) {
    return Math.round(n5.extent * (e5 * n5.z2 - t5));
  }
  function Om(e5, t5, n5, r5 = n5.CoordArray) {
    let i5 = r5 === Int16Array ? 32767 : 2147483647, a5 = new r5(e5.length / 3 * 2);
    for (let o5 = 0, s5 = 0; o5 < e5.length; o5 += 3, s5 += 2) {
      let c5 = Dm(e5[o5] + t5, n5.tx, n5), l5 = Dm(e5[o5 + 1], n5.ty, n5);
      if (r5 !== Float64Array && !(Math.abs(c5) <= i5 && Math.abs(l5) <= i5)) return Om(e5, t5, n5, Float64Array);
      a5[s5] = c5, a5[s5 + 1] = l5;
    }
    return a5;
  }
  function km(e5) {
    let t5 = [];
    for (let n5 of e5.features) t5.push(Am(n5));
    return { features: t5 };
  }
  function Am(e5) {
    let t5;
    return t5 = e5.type === 4 ? { type: 1, tags: e5.tags, geometry: [[e5.x, e5.y]] } : e5.type === 1 ? { type: 1, tags: e5.tags, geometry: jm(e5.geometry) } : { type: e5.type, tags: e5.tags, geometry: e5.geometry.map(jm) }, e5.id !== void 0 && (t5.id = e5.id), t5;
  }
  function jm(e5) {
    let t5 = [];
    for (let n5 = 0; n5 < e5.length; n5 += 2) t5.push([e5[n5], e5[n5 + 1]]);
    return t5;
  }
  var Mm = class {
    constructor(e5) {
      this.options = e5, this.total = 0, this.stats = {}, this.tiles = {}, this.tileCoords = [], this.stats = {}, this.total = 0;
    }
    initialize(e5) {
      this.splitTile(this.clipToWorld(e5), 0, 0, 0), this.options.debug && (e5.length && console.log(`features: %d, points: %d`, this.tiles[0].numFeatures, this.tiles[0].numPoints), console.timeEnd(`generate tiles`), console.log(`tiles generated:`, this.total, JSON.stringify(this.stats)));
    }
    updateIndex(e5, t5, n5) {
      n5.debug > 1 && (console.log(`invalidating tiles`), console.time(`invalidating`)), this.invalidateTiles(t5), n5.debug > 1 && console.timeEnd(`invalidating`);
      let [r5, i5, a5] = [0, 0, 0], o5 = this.clipToWorld(e5), s5 = vm(o5, r5, i5, a5, n5);
      s5.source = o5;
      let c5 = Nm(r5, i5, a5);
      if (this.tiles[c5] = s5, this.tileCoords.push({ z: r5, x: i5, y: a5, id: c5 }), n5.debug) {
        let e6 = `z${r5}`;
        this.stats[e6] = (this.stats[e6] || 0) + 1, this.total++;
      }
    }
    getClusterExpansionZoom(e5) {
      return null;
    }
    getChildren(e5) {
      return null;
    }
    getLeaves(e5, t5, n5) {
      return null;
    }
    getTile(e5, t5, n5) {
      let { debug: r5 } = this.options, i5 = 1 << e5;
      if (!this.options.wrap && (t5 < 0 || t5 >= i5)) return null;
      t5 = t5 + i5 & i5 - 1;
      let a5 = Nm(e5, t5, n5);
      if (this.tiles[a5]) return km(this.tiles[a5]);
      r5 > 1 && console.log(`drilling down to z%d-%d-%d`, e5, t5, n5);
      let o5 = e5, s5 = t5, c5 = n5, l5;
      for (; !l5 && o5 > 0; ) o5--, s5 >>= 1, c5 >>= 1, l5 = this.tiles[Nm(o5, s5, c5)];
      return !l5?.source || (r5 > 1 && (console.log(`found parent tile z%d-%d-%d`, o5, s5, c5), console.time(`drilling down`)), this.splitTile(l5.source, o5, s5, c5, e5, t5, n5), r5 > 1 && console.timeEnd(`drilling down`), !this.tiles[a5]) ? null : km(this.tiles[a5]);
    }
    clipToWorld(e5) {
      let { wrap: t5, coordinates: n5 } = this.options;
      if (t5 && n5 !== `unitSquare`) return e5;
      let r5 = this.options.buffer / this.options.extent;
      return Ip(t5 ? e5 : Ip(e5, 1, -r5, 1 + r5, 0, -1 / 0, 1 / 0, this.options) || [], 1, -r5, 1 + r5, 1, -1 / 0, 1 / 0, this.options) || [];
    }
    splitTile(e5, t5, n5, r5, i5, a5, o5) {
      let s5 = [e5, t5, n5, r5], c5 = this.options, l5 = c5.debug;
      for (; s5.length; ) {
        r5 = s5.pop(), n5 = s5.pop(), t5 = s5.pop(), e5 = s5.pop();
        let u = 1 << t5, d5 = Nm(t5, n5, r5), f5 = this.tiles[d5];
        if (!f5 && (l5 > 1 && console.time(`creation`), f5 = this.tiles[d5] = vm(e5, t5, n5, r5, c5), this.tileCoords.push({ z: t5, x: n5, y: r5, id: d5 }), l5)) {
          l5 > 1 && (console.log(`tile z%d-%d-%d (features: %d, points: %d, simplified: %d)`, t5, n5, r5, f5.numFeatures, f5.numPoints, f5.numSimplified), console.timeEnd(`creation`));
          let e6 = `z${t5}`;
          this.stats[e6] = (this.stats[e6] || 0) + 1, this.total++;
        }
        if (f5.source = e5, i5 == null) {
          if (t5 === c5.indexMaxZoom || f5.numPoints <= c5.indexMaxPoints) continue;
        } else if (t5 === c5.maxZoom || t5 === i5) continue;
        else if (i5 != null) {
          let e6 = i5 - t5;
          if (n5 !== a5 >> e6 || r5 !== o5 >> e6) continue;
        }
        if (f5.source = null, !e5.length) continue;
        l5 > 1 && console.time(`clipping`);
        let p3 = 0.5 * c5.buffer / c5.extent, m3 = 0.5 - p3, h3 = 0.5 + p3, g3 = 1 + p3, _3 = null, v3 = null, y3 = null, b3 = null, x3 = Ip(e5, u, n5 - p3, n5 + h3, 0, f5.minX, f5.maxX, c5), S3 = Ip(e5, u, n5 + m3, n5 + g3, 0, f5.minX, f5.maxX, c5);
        x3 && (_3 = Ip(x3, u, r5 - p3, r5 + h3, 1, f5.minY, f5.maxY, c5), v3 = Ip(x3, u, r5 + m3, r5 + g3, 1, f5.minY, f5.maxY, c5)), S3 && (y3 = Ip(S3, u, r5 - p3, r5 + h3, 1, f5.minY, f5.maxY, c5), b3 = Ip(S3, u, r5 + m3, r5 + g3, 1, f5.minY, f5.maxY, c5)), l5 > 1 && console.timeEnd(`clipping`), s5.push(_3 || [], t5 + 1, n5 * 2, r5 * 2), s5.push(v3 || [], t5 + 1, n5 * 2, r5 * 2 + 1), s5.push(y3 || [], t5 + 1, n5 * 2 + 1, r5 * 2), s5.push(b3 || [], t5 + 1, n5 * 2 + 1, r5 * 2 + 1);
      }
    }
    invalidateTiles(e5) {
      if (!e5.length) return;
      let t5 = this.options, { debug: n5 } = t5, r5 = 1 / 0, i5 = -1 / 0, a5 = 1 / 0, o5 = -1 / 0;
      for (let t6 of e5) r5 = Math.min(r5, up(t6)), i5 = Math.max(i5, fp(t6)), a5 = Math.min(a5, dp(t6)), o5 = Math.max(o5, pp(t6));
      let s5 = t5.buffer / t5.extent, c5 = /* @__PURE__ */ new Set();
      for (let t6 in this.tiles) {
        let l5 = this.tiles[t6], u = 1 << l5.z, d5 = (l5.x - s5) / u, f5 = (l5.x + 1 + s5) / u, p3 = (l5.y - s5) / u, m3 = (l5.y + 1 + s5) / u;
        if (i5 < d5 || r5 >= f5 || o5 < p3 || a5 >= m3) continue;
        let h3 = false;
        for (let t7 of e5) if (fp(t7) >= d5 && up(t7) < f5 && pp(t7) >= p3 && dp(t7) < m3) {
          h3 = true;
          break;
        }
        if (h3) {
          if (n5) {
            n5 > 1 && console.log(`invalidate tile z%d-%d-%d (features: %d, points: %d, simplified: %d)`, l5.z, l5.x, l5.y, l5.numFeatures, l5.numPoints, l5.numSimplified);
            let e6 = `z${l5.z}`;
            this.stats[e6] = (this.stats[e6] || 0) - 1, this.total--;
          }
          delete this.tiles[t6], c5.add(t6);
        }
      }
      c5.size && (this.tileCoords = this.tileCoords.filter((e6) => !c5.has(e6.id)));
    }
  };
  function Nm(e5, t5, n5) {
    return ((1 << e5) * n5 + t5) * 32 + e5;
  }
  const Pm = { maxZoom: 14, indexMaxZoom: 5, indexMaxPoints: 1e5, tolerance: 3, extent: 4096, buffer: 64, lineMetrics: false, promoteId: null, generateId: false, updateable: false, cluster: false, clusterOptions: im, debug: 0, coordinates: `lngLat`, wrap: true };
  var Fm = class {
    constructor(e5, t5) {
      t5 = this.options = Object.assign({}, Pm, t5), this.worldCoordinateHelper = yp(t5.coordinates);
      let n5 = t5.debug;
      if (n5 && console.time(`preprocess data`), t5.maxZoom < 0 || t5.maxZoom > 24) throw Error(`maxZoom should be in the 0-24 range`);
      if (t5.promoteId && t5.generateId) throw Error(`promoteId and generateId cannot be used together.`);
      t5.updateable && (this.unlocated = /* @__PURE__ */ new Map()), this.nextId = e5.type === `FeatureCollection` ? e5.features.length : 1;
      let r5 = bp(e5, t5, this.unlocated);
      n5 && (console.timeEnd(`preprocess data`), console.log(`index: maxZoom: %d, maxPoints: %d`, t5.indexMaxZoom, t5.indexMaxPoints), console.time(`generate tiles`)), r5 = Hp(r5, t5), t5.updateable && (this.source = r5), this.initializeIndex(r5, t5);
    }
    initializeIndex(e5, t5) {
      this.tileIndex = t5.cluster ? new lm({ ...t5.clusterOptions, coordinates: t5.coordinates, wrap: t5.wrap }) : new Mm(t5), e5.length && this.tileIndex.initialize(e5);
    }
    getTile(e5, t5, n5) {
      return e5 = +e5, t5 = +t5, n5 = +n5, e5 < 0 || e5 > 24 ? null : this.tileIndex.getTile(e5, t5, n5);
    }
    updateData(e5, t5) {
      let n5 = this.options;
      if (!n5.updateable) throw Error("to update tile geojson `updateable` option must be set to true");
      n5.generateId && e5.add && (e5 = { ...e5, add: e5.add.map((e6) => ({ ...e6, id: this.nextId++ })) });
      let { affected: r5, source: i5 } = Wp(this.source, e5, n5, this.unlocated);
      t5 && ({ affected: r5, source: i5 } = this.filterUpdate(i5, r5, t5)), r5.length && (this.source = i5, this.tileIndex.updateIndex(i5, r5, n5));
    }
    filterUpdate(e5, t5, n5) {
      let r5 = /* @__PURE__ */ new Set();
      for (let i5 of e5) i5.id != null && (n5(jp(i5, this.worldCoordinateHelper)) || (t5.push(i5), r5.add(i5.id)));
      e5 = e5.filter((e6) => !r5.has(e6.id));
      for (let [e6, t6] of this.unlocated ?? []) t6.geometry && !n5(t6) && this.unlocated.delete(e6);
      return { affected: t5, source: e5 };
    }
    getData() {
      if (!this.options.updateable) throw Error("to retrieve data the `updateable` option must be set to true");
      return Ap(this.source, this.worldCoordinateHelper);
    }
    updateClusterOptions(e5, t5) {
      if (!this.options.updateable) throw Error("to update cluster options the `updateable` option must be set to true");
      let n5 = this.options.cluster;
      this.options.cluster = e5, this.options.clusterOptions = t5, n5 == e5 ? this.tileIndex.updateIndex(this.source, [], this.options) : this.initializeIndex(this.source, this.options);
    }
    getClusterExpansionZoom(e5) {
      return this.tileIndex.getClusterExpansionZoom(e5);
    }
    getClusterChildren(e5) {
      return this.tileIndex.getChildren(e5);
    }
    getClusterLeaves(e5, t5, n5) {
      return this.tileIndex.getLeaves(e5, t5, n5);
    }
  };
  const Im = Jo([{ name: `a_pos_normal`, components: 2, type: `Int16` }, { name: `a_data`, components: 4, type: `Uint8` }, { name: `a_offset_normal`, components: 2, type: `Int8` }], 2), Lm = Im.members;
  const Rm = Jo([{ name: `a_uv_x`, components: 1, type: `Float32` }, { name: `a_split_index`, components: 1, type: `Float32` }]), zm = Rm.members;
  const Bm = Jo([{ name: `a_offset_distance`, components: 1, type: `Float32` }]), Vm = Bm.members;
  const Hm = Math.cos(Math.PI / 180 * 37.5), Um = [1];
  function Wm(e5, t5) {
    let n5 = t5.x * e5.x + t5.y * e5.y, r5 = t5.sub(e5.mult(n5)), i5 = Math.sqrt(3), a5 = r5.mag();
    return a5 > i5 && r5._mult(i5 / a5), r5._add(e5);
  }
  function Gm(e5) {
    return !!e5.paint.get(`line-dasharray`).constantOr(1) && e5.paint.get(`line-offset`).constantOr(1) !== 0;
  }
  const Km = 0.5, qm = 2 ** 14 / Km;
  var Jm = class {
    constructor(e5) {
      this.zoom = e5.zoom, this.overscaling = e5.overscaling, this.layers = e5.layers, this.layerIds = this.layers.map((e6) => e6.id), this.index = e5.index, this.hasDependencies = false, this.patternFeatures = [], this.lineClipsArray = [], this.gradients = {};
      for (let e6 of this.layers) this.gradients[e6.id] = {};
      this.layoutVertexArray = new Ls(), this.layoutVertexArray2 = new Rs(), this.offsetDistanceArray = this.layers.some(Gm) ? new zs() : void 0, this.offsetDistanceBuffer = void 0, this.indexArray = new qs(), this.programConfigurations = new xc(e5.layers, e5.zoom), this.segments = new Zs(), this.maxLineLength = 0, this.stateDependentLayerIds = this.layers.filter((e6) => e6.isStateDependent()).map((e6) => e6.id);
    }
    populate(e5, t5, n5) {
      this.hasDependencies = Yu(`line`, this.layers, t5) || this.hasLineDasharray(this.layers);
      let r5 = this.layers[0].layout.get(`line-sort-key`), i5 = !r5.isConstant(), a5 = [], o5 = new U(this.zoom), s5 = this.layers[0]._featureFilter.needGeometry;
      for (let { feature: c5, id: l5, index: u, sourceLayerIndex: d5 } of e5) {
        let e6 = Oc(c5, s5);
        if (!this.layers[0]._featureFilter.filter(o5, e6, n5)) continue;
        let f5 = i5 ? r5.evaluate(e6, {}, n5) : void 0, p3 = { id: l5, properties: c5.properties, type: c5.type, sourceLayerIndex: d5, index: u, geometry: s5 ? e6.geometry : Dc(c5), patterns: {}, dashes: {}, sortKey: f5 };
        i5 ? a5.push(p3) : this.addBucketFeature(p3, c5, t5, n5);
      }
      if (i5) {
        a5.sort((e6, t6) => e6.sortKey - t6.sortKey);
        for (let r6 of a5) this.addBucketFeature(r6, e5[r6.index].feature, t5, n5);
      }
    }
    addBucketFeature(e5, t5, n5, r5) {
      let { geometry: i5, index: a5, sourceLayerIndex: o5 } = e5;
      this.hasDependencies ? (Yu(`line`, this.layers, n5) ? Xu(`line`, this.layers, e5, { zoom: this.zoom }, n5) : this.hasLineDasharray(this.layers) && this.addLineDashDependencies(this.layers, e5, this.zoom, n5), this.patternFeatures.push(e5)) : this.addFeature(e5, i5, a5, r5, {}, {}, n5.subdivisionGranularity), n5.featureIndex.insert(t5, i5, a5, o5, this.index);
    }
    update(e5, t5, n5, r5) {
      this.stateDependentLayers.length && this.programConfigurations.updatePaintArrays(e5, t5, this.stateDependentLayers, { imagePositions: n5, dashPositions: r5 });
    }
    addFeatures({ options: e5, canonical: t5, patternPositions: n5, dashPositions: r5 }) {
      for (let i5 of this.patternFeatures) this.addFeature(i5, i5.geometry, i5.index, t5, n5, r5, e5.subdivisionGranularity);
    }
    isEmpty() {
      return this.layoutVertexArray.length === 0;
    }
    uploadPending() {
      return !this.uploaded || this.programConfigurations.needsUpload;
    }
    upload(e5) {
      this.uploaded || (this.layoutVertexArray2.length !== 0 && (this.layoutVertexBuffer2 = e5.createVertexBuffer(this.layoutVertexArray2, zm)), this.offsetDistanceArray?.length && (this.offsetDistanceBuffer = e5.createVertexBuffer(this.offsetDistanceArray, Vm)), this.layoutVertexBuffer = e5.createVertexBuffer(this.layoutVertexArray, Lm), this.indexBuffer = e5.createIndexBuffer(this.indexArray)), this.programConfigurations.upload(e5), this.uploaded = true;
    }
    destroy() {
      this.layoutVertexBuffer && (this.layoutVertexBuffer.destroy(), this.offsetDistanceBuffer?.destroy(), this.indexBuffer.destroy(), this.programConfigurations.destroy(), this.segments.destroy());
    }
    lineFeatureClips(e5) {
      if (e5.properties && Object.hasOwn(e5.properties, `geojsonvt_clip_start`) && Object.hasOwn(e5.properties, `geojsonvt_clip_end`)) return { start: +e5.properties[hm], end: +e5.properties[gm] };
    }
    addFeature(e5, t5, n5, r5, i5, a5, o5) {
      let s5 = this.layers[0].layout, c5 = s5.get(`line-join`).evaluate(e5, {}), l5 = s5.get(`line-cap`).evaluate(e5, {}), u = s5.get(`line-miter-limit`).evaluate(e5, {}), d5 = s5.get(`line-round-limit`).evaluate(e5, {});
      this.lineClips = this.lineFeatureClips(e5);
      for (let n6 of t5) {
        let t6 = this.layoutVertexArray.length;
        this.addLine(n6, e5, c5, l5, u, d5, r5, o5), this.offsetDistanceArray && this.addOffsetDistances(t6);
      }
      this.programConfigurations.populatePaintArrays(this.layoutVertexArray.length, e5, n5, { imagePositions: i5, dashPositions: a5, canonical: r5 });
    }
    addLine(e5, t5, n5, r5, i5, a5, o5, s5) {
      this.distance = 0, this.scaledDistance = 0, this.totalDistance = 0;
      let c5 = o5 ? s5.line.getGranularityForZoomLevel(o5.z) : 1;
      if (e5 = Qd(e5, c5), this.lineClips) {
        this.lineClipsArray.push(this.lineClips);
        for (let t6 = 0; t6 < e5.length - 1; t6++) this.totalDistance += e5[t6].dist(e5[t6 + 1]);
        this.updateScaledDistance(), this.maxLineLength = Math.max(this.maxLineLength, this.totalDistance);
      }
      let l5 = Df.types[t5.type] === `Polygon`, u = e5.length;
      for (; u >= 2 && e5[u - 1].equals(e5[u - 2]); ) u--;
      let d5 = 0;
      for (; d5 < u - 1 && e5[d5].equals(e5[d5 + 1]); ) d5++;
      if (u - d5 < (l5 ? 3 : 2)) return;
      n5 === `bevel` && (i5 = 1.05);
      let f5 = this.overscaling <= 16 ? 15 * j / (512 * this.overscaling) : 0, p3 = this.segments.prepareSegment(u * 10, this.layoutVertexArray, this.indexArray), m3, h3, g3, _3, v3;
      this.e1 = this.e2 = -1, l5 && (m3 = e5[u - 2], v3 = e5[d5].sub(m3)._unit()._perp());
      for (let t6 = d5; t6 < u; t6++) {
        if (g3 = t6 === u - 1 ? l5 ? e5[d5 + 1] : void 0 : e5[t6 + 1], g3 && e5[t6].equals(g3)) continue;
        v3 && (_3 = v3), m3 && (h3 = m3), m3 = e5[t6], v3 = g3 ? g3.sub(m3)._unit()._perp() : _3, _3 ||= v3;
        let o6 = _3.add(v3);
        (o6.x !== 0 || o6.y !== 0) && o6._unit();
        let s6 = _3.x * v3.x + _3.y * v3.y, c6 = o6.x * v3.x + o6.y * v3.y, y3 = c6 === 0 ? 1 / 0 : 1 / c6, b3 = 2 * Math.sqrt(2 - 2 * c6), x3 = c6 < Hm && h3 && g3, S3 = _3.x * v3.y - _3.y * v3.x > 0, C3 = o6.mult(Math.min(y3, 2)), w3 = N((y3 - 3) / 5, 0, 1);
        if (x3 && t6 > d5) {
          let e6 = m3.dist(h3);
          if (e6 > 2 * f5) {
            let t7 = m3.sub(m3.sub(h3)._mult(f5 / e6)._round());
            this.updateDistance(h3, t7), this.addCurrentVertex(t7, _3, 0, 0, p3, false, Wm(_3, C3), w3), h3 = t7;
          }
        }
        let T3 = h3 && g3, E3 = T3 ? n5 : l5 ? `butt` : r5;
        if (T3 && E3 === `round` && (y3 < a5 ? E3 = `miter` : y3 <= 2 && (E3 = `fakeround`)), E3 === `miter` && y3 > i5 && (E3 = `bevel`), E3 === `bevel` && (y3 > 2 && (E3 = `flipbevel`), y3 < i5 && (E3 = `miter`)), h3 && this.updateDistance(h3, m3), E3 === `miter`) o6._mult(y3), this.addCurrentVertex(m3, o6, 0, 0, p3, false, C3);
        else if (E3 === `flipbevel`) {
          if (y3 > 100) o6 = v3.mult(-1);
          else {
            let e6 = y3 * _3.add(v3).mag() / _3.sub(v3).mag();
            o6._perp()._mult(e6 * (S3 ? -1 : 1));
          }
          this.addCurrentVertex(m3, o6, 0, 0, p3, false, C3, w3), this.addCurrentVertex(m3, o6.mult(-1), 0, 0, p3, false, C3, w3);
        } else if (E3 === `bevel` || E3 === `fakeround`) {
          let e6 = -Math.sqrt(y3 * y3 - 1), t7 = S3 ? e6 : 0, n6 = S3 ? 0 : e6;
          if (h3 && this.addCurrentVertex(m3, _3, t7, n6, p3, false, C3), E3 === `fakeround`) {
            let e7 = Math.round(b3 * 180 / Math.PI / 20);
            for (let t8 = 1; t8 < e7; t8++) {
              let n7 = t8 / e7;
              if (n7 !== 0.5) {
                let e8 = n7 - 0.5, t9 = 1.0904 + s6 * (-3.2452 + s6 * (3.55645 - s6 * 1.43519)), r7 = 0.848013 + s6 * (-1.06021 + s6 * 0.215638);
                n7 += n7 * e8 * (n7 - 1) * (t9 * e8 * e8 + r7);
              }
              let r6 = v3.sub(_3)._mult(n7)._add(_3)._unit()._mult(S3 ? -1 : 1);
              this.addHalfVertex(m3, r6.x, r6.y, S3 ? -C3.x : C3.x, S3 ? -C3.y : C3.y, false, S3, p3);
            }
          }
          g3 && this.addCurrentVertex(m3, v3, -t7, -n6, p3, false, C3);
        } else if (E3 === `butt`) this.addCurrentVertex(m3, o6, 0, 0, p3, false, C3);
        else if (E3 === `square`) {
          let e6 = h3 ? 1 : -1;
          this.addCurrentVertex(m3, o6, e6, e6, p3, false, C3);
        } else E3 === `round` && (h3 && (this.addCurrentVertex(m3, _3, 0, 0, p3, false, C3, w3), this.addCurrentVertex(m3, _3, 1, 1, p3, true, C3, w3)), g3 && (this.addCurrentVertex(m3, v3, -1, -1, p3, true, C3, w3), this.addCurrentVertex(m3, v3, 0, 0, p3, false, C3, w3)));
        if (x3 && t6 < u - 1) {
          let e6 = m3.dist(g3);
          if (e6 > 2 * f5) {
            let t7 = m3.add(g3.sub(m3)._mult(f5 / e6)._round());
            this.updateDistance(m3, t7), this.addCurrentVertex(t7, v3, 0, 0, p3, false, Wm(v3, C3), w3), m3 = t7;
          }
        }
      }
    }
    addCurrentVertex(e5, t5, n5, r5, i5, a5 = false, o5 = t5, s5 = 0) {
      let c5 = t5.x + t5.y * n5, l5 = t5.y - t5.x * n5, u = -t5.x + t5.y * r5, d5 = -t5.y - t5.x * r5, f5 = o5.x + (t5.x - o5.x) * s5, p3 = o5.y + (t5.y - o5.y) * s5;
      this.addHalfVertex(e5, c5, l5, f5, p3, a5, false, i5), this.addHalfVertex(e5, u, d5, -f5, -p3, a5, true, i5), this.distance > qm / 2 && this.totalDistance === 0 && (this.distance = 0, this.updateScaledDistance(), this.addCurrentVertex(e5, t5, n5, r5, i5, a5, o5, s5));
    }
    addHalfVertex({ x: e5, y: t5 }, n5, r5, i5, a5, o5, s5, c5) {
      let l5 = (this.lineClips ? this.scaledDistance * (qm - 1) : this.scaledDistance) * Km;
      if (this.layoutVertexArray.emplaceBack((e5 << 1) + +!!o5, (t5 << 1) + +!!s5, Math.round(63 * n5) + 128, Math.round(63 * r5) + 128, (l5 & 63) << 2, l5 >> 6, Math.round(63 * i5), Math.round(63 * a5)), this.lineClips) {
        let e6 = (this.scaledDistance - this.lineClips.start) / (this.lineClips.end - this.lineClips.start);
        this.layoutVertexArray2.emplaceBack(e6, this.lineClipsArray.length);
      }
      let u = c5.vertexLength++;
      this.e1 >= 0 && this.e2 >= 0 && (this.indexArray.emplaceBack(this.e1, u, this.e2), c5.primitiveLength++), s5 ? this.e2 = u : this.e1 = u;
    }
    updateScaledDistance() {
      this.scaledDistance = this.lineClips ? this.lineClips.start + (this.lineClips.end - this.lineClips.start) * this.distance / this.totalDistance : this.distance;
    }
    updateDistance(e5, t5) {
      this.distance += e5.dist(t5), this.updateScaledDistance();
    }
    addOffsetDistances(e5) {
      let { int16: t5, int8: n5 } = this.layoutVertexArray, r5 = this.lineClips ? (this.lineClips.end - this.lineClips.start) * (qm - 1) / this.totalDistance : 1, i5 = 0, a5 = 0, o5 = 0, s5 = 0, c5 = 0;
      for (let l5 = e5; l5 < this.layoutVertexArray.length; l5++) {
        let u = t5[l5 * 5] >> 1, d5 = t5[l5 * 5 + 1] >> 1, f5 = t5[l5 * 5 + 1] & 1 ? -1 : 1, p3 = f5 * n5[l5 * 10 + 8] / 63, m3 = f5 * n5[l5 * 10 + 9] / 63, h3 = u - a5, g3 = d5 - o5;
        l5 > e5 && (h3 !== 0 || g3 !== 0) && (i5 += ((p3 - s5) * h3 + (m3 - c5) * g3) / Math.hypot(h3, g3)), this.offsetDistanceArray.emplaceBack(i5 * r5), a5 = u, o5 = d5, s5 = p3, c5 = m3;
      }
    }
    hasLineDasharray(e5) {
      for (let t5 of e5) {
        let e6 = t5.paint.get(`line-dasharray`);
        if (e6 && !e6.isConstant()) return true;
      }
      return false;
    }
    addLineDashDependencies(e5, t5, n5, r5) {
      for (let i5 of e5) {
        let e6 = i5.paint.get(`line-dasharray`);
        if (!e6 || e6.value.kind === `constant`) continue;
        let a5 = i5.layout.get(`line-cap`).evaluate(t5, {}) === `round`, o5 = { dasharray: e6.value.evaluate({ zoom: n5 - 1 }, t5, {}) ?? Um, round: a5 }, s5 = { dasharray: e6.value.evaluate({ zoom: n5 }, t5, {}) ?? Um, round: a5 }, c5 = { dasharray: e6.value.evaluate({ zoom: n5 + 1 }, t5, {}) ?? Um, round: a5 }, l5 = `${o5.dasharray.join(`,`)},${o5.round}`, u = `${s5.dasharray.join(`,`)},${s5.round}`, d5 = `${c5.dasharray.join(`,`)},${c5.round}`;
        r5.dashDependencies[l5] = o5, r5.dashDependencies[u] = s5, r5.dashDependencies[d5] = c5, t5.dashes[i5.id] = { min: l5, mid: u, max: d5 };
      }
    }
  };
  H(`LineBucket`, Jm, { omit: [`layers`, `patternFeatures`] });
  let Ym;
  const Xm = () => Ym ||= new Ho({ "line-cap": new G(P.layout_line[`line-cap`], `line-cap`), "line-join": new G(P.layout_line[`line-join`], `line-join`), "line-miter-limit": new G(P.layout_line[`line-miter-limit`], `line-miter-limit`), "line-round-limit": new G(P.layout_line[`line-round-limit`], `line-round-limit`), "line-sort-key": new G(P.layout_line[`line-sort-key`], `line-sort-key`) });
  let Zm;
  const Qm = () => Zm ||= new Ho({ "line-opacity": new G(P.paint_line[`line-opacity`], `line-opacity`), "line-layer-opacity": new W(P.paint_line[`line-layer-opacity`], `line-layer-opacity`), "line-layer-blend": new W(P.paint_line[`line-layer-blend`], `line-layer-blend`), "line-color": new G(P.paint_line[`line-color`], `line-color`), "line-translate": new W(P.paint_line[`line-translate`], `line-translate`), "line-translate-anchor": new W(P.paint_line[`line-translate-anchor`], `line-translate-anchor`), "line-width": new G(P.paint_line[`line-width`], `line-width`), "line-gap-width": new G(P.paint_line[`line-gap-width`], `line-gap-width`), "line-offset": new G(P.paint_line[`line-offset`], `line-offset`), "line-blur": new G(P.paint_line[`line-blur`], `line-blur`), "line-dasharray": new zo(P.paint_line[`line-dasharray`], `line-dasharray`), "line-pattern": new zo(P.paint_line[`line-pattern`], `line-pattern`), "line-gradient": new Vo(P.paint_line[`line-gradient`], `line-gradient`) });
  var $m = { get paint() {
    return Qm();
  }, get layout() {
    return Xm();
  } }, eh = class extends G {
    possiblyEvaluate(e5, t5) {
      return t5 = new U(Math.floor(t5.zoom), { now: t5.now, fadeDuration: t5.fadeDuration, zoomHistory: t5.zoomHistory, transition: t5.transition }), super.possiblyEvaluate(e5, t5);
    }
    evaluate(e5, t5, n5, r5) {
      return t5 = new U(Math.floor(t5.zoom), t5), super.evaluate(e5, t5, n5, r5);
    }
  };
  let th;
  var nh = class extends Go {
    constructor(e5, t5) {
      super(e5, $m, t5), this.gradientVersion = 0, th || (th = new eh($m.paint.properties[`line-width`].specification, `line-floorwidth`), th.useIntegerZoom = true);
    }
    _handleSpecialPaintPropertyUpdate(e5) {
      if (e5 === `line-gradient`) {
        let e6 = this.gradientExpression();
        this.stepInterpolant = wa(e6) ? e6._styleExpression.expression instanceof Jn : false, this.gradientVersion = (this.gradientVersion + 1) % (2 ** 53 - 1);
      }
    }
    gradientExpression() {
      return this._transitionablePaint._values[`line-gradient`].value.expression;
    }
    recalculate(e5, t5) {
      super.recalculate(e5, t5), this.paint._values[`line-floorwidth`] = th.possiblyEvaluate(this._transitioningPaint._values[`line-width`].value, e5);
    }
    createBucket(e5) {
      return new Jm(e5);
    }
    queryRadius(e5) {
      let t5 = e5, n5 = rh(ku(`line-width`, this, t5), ku(`line-gap-width`, this, t5)), r5 = ku(`line-offset`, this, t5);
      return n5 / 2 + Math.abs(r5) + Au(this.paint.get(`line-translate`));
    }
    queryIntersectsFeature({ queryGeometry: e5, feature: t5, featureState: n5, geometry: r5, projectedCamera: i5, pixelsToTileUnits: a5 }) {
      let o5 = ju(e5, this.paint.get(`line-translate`), this.paint.get(`line-translate-anchor`), -i5.bearingInRadians, a5), s5 = a5 / 2 * rh(this.paint.get(`line-width`).evaluate(t5, n5), this.paint.get(`line-gap-width`).evaluate(t5, n5)), c5 = this.paint.get(`line-offset`).evaluate(t5, n5);
      return c5 && (r5 = Nu(r5, c5 * a5)), zc(o5, r5, s5);
    }
    isTileClipped() {
      return true;
    }
  };
  function rh(e5, t5) {
    return t5 > 0 ? t5 + 2 * e5 : e5;
  }
  const ih = Jo([{ name: `a_pos_offset`, components: 4, type: `Int16` }, { name: `a_data`, components: 4, type: `Uint16` }, { name: `a_pixeloffset`, components: 4, type: `Int16` }, { name: `a_height_offset`, components: 1, type: `Float32` }], 4), ah = Jo([{ name: `a_projected_pos`, components: 3, type: `Float32` }], 4);
  Jo([{ name: `a_fade_opacity`, components: 1, type: `Uint32` }], 4);
  const oh = Jo([{ name: `a_placed`, components: 2, type: `Uint8` }, { name: `a_shift`, components: 2, type: `Float32` }, { name: `a_box_real`, components: 2, type: `Int16` }]);
  Jo([{ type: `Int16`, name: `anchorPointX` }, { type: `Int16`, name: `anchorPointY` }, { type: `Int16`, name: `x1` }, { type: `Int16`, name: `y1` }, { type: `Int16`, name: `x2` }, { type: `Int16`, name: `y2` }, { type: `Uint32`, name: `featureIndex` }, { type: `Uint16`, name: `sourceLayerIndex` }, { type: `Uint16`, name: `bucketIndex` }]);
  const sh = Jo([{ name: `a_pos`, components: 2, type: `Int16` }, { name: `a_anchor_pos`, components: 2, type: `Int16` }, { name: `a_extrude`, components: 2, type: `Int16` }], 4);
  Jo([{ name: `a_pos`, components: 2, type: `Float32` }, { name: `a_radius`, components: 1, type: `Float32` }, { name: `a_flags`, components: 2, type: `Int16` }], 4), Jo([{ name: `triangle`, components: 3, type: `Uint16` }]), Jo([{ type: `Int16`, name: `anchorX` }, { type: `Int16`, name: `anchorY` }, { type: `Uint32`, name: `glyphStartIndex` }, { type: `Uint16`, name: `numGlyphs` }, { type: `Uint32`, name: `vertexStartIndex` }, { type: `Uint32`, name: `lineStartIndex` }, { type: `Uint32`, name: `lineLength` }, { type: `Uint16`, name: `segment` }, { type: `Uint16`, name: `lowerSize` }, { type: `Uint16`, name: `upperSize` }, { type: `Float32`, name: `lineOffsetX` }, { type: `Float32`, name: `lineOffsetY` }, { type: `Uint8`, name: `writingMode` }, { type: `Uint8`, name: `placedOrientation` }, { type: `Uint8`, name: `hidden` }, { type: `Uint32`, name: `crossTileID` }, { type: `Int16`, name: `associatedIconIndex` }, { type: `Float32`, name: `heightOffset` }]), Jo([{ type: `Int16`, name: `anchorX` }, { type: `Int16`, name: `anchorY` }, { type: `Int16`, name: `rightJustifiedTextSymbolIndex` }, { type: `Int16`, name: `centerJustifiedTextSymbolIndex` }, { type: `Int16`, name: `leftJustifiedTextSymbolIndex` }, { type: `Int16`, name: `verticalPlacedTextSymbolIndex` }, { type: `Int16`, name: `placedIconSymbolIndex` }, { type: `Int16`, name: `verticalPlacedIconSymbolIndex` }, { type: `Uint16`, name: `key` }, { type: `Uint16`, name: `textBoxStartIndex` }, { type: `Uint16`, name: `textBoxEndIndex` }, { type: `Uint16`, name: `verticalTextBoxStartIndex` }, { type: `Uint16`, name: `verticalTextBoxEndIndex` }, { type: `Uint16`, name: `iconBoxStartIndex` }, { type: `Uint16`, name: `iconBoxEndIndex` }, { type: `Uint16`, name: `verticalIconBoxStartIndex` }, { type: `Uint16`, name: `verticalIconBoxEndIndex` }, { type: `Uint16`, name: `featureIndex` }, { type: `Uint16`, name: `numHorizontalGlyphVertices` }, { type: `Uint16`, name: `numVerticalGlyphVertices` }, { type: `Uint16`, name: `numIconVertices` }, { type: `Uint16`, name: `numVerticalIconVertices` }, { type: `Uint16`, name: `useRuntimeCollisionCircles` }, { type: `Uint32`, name: `crossTileID` }, { type: `Float32`, name: `textBoxScale` }, { type: `Float32`, name: `collisionCircleDiameter` }, { type: `Uint16`, name: `textAnchorOffsetStartIndex` }, { type: `Uint16`, name: `textAnchorOffsetEndIndex` }, { type: `Float32`, name: `heightOffset` }]), Jo([{ type: `Float32`, name: `offsetX` }]), Jo([{ type: `Int16`, name: `x` }, { type: `Int16`, name: `y` }, { type: `Int16`, name: `tileUnitDistanceFromAnchor` }]), Jo([{ type: `Uint16`, name: `textAnchor` }, { type: `Float32`, components: 2, name: `textOffset` }]);
  const ch = new class {
    constructor() {
      this.TIMEOUT = 5e3, this.applyArabicShaping = null, this.processBidirectionalText = null, this.processStyledBidirectionalText = null, this.pluginStatus = `unavailable`, this.pluginURL = null, this.loadScriptResolve = () => {
      };
    }
    setState(e5) {
      this.pluginStatus = e5.pluginStatus, this.pluginURL = e5.pluginURL;
    }
    getState() {
      return { pluginStatus: this.pluginStatus, pluginURL: this.pluginURL };
    }
    setMethods(e5) {
      if (ch.isParsed()) throw Error(`RTL text plugin already registered.`);
      this.applyArabicShaping = e5.applyArabicShaping, this.processBidirectionalText = e5.processBidirectionalText, this.processStyledBidirectionalText = e5.processStyledBidirectionalText, this.loadScriptResolve();
    }
    isParsed() {
      return this.applyArabicShaping != null && this.processBidirectionalText != null && this.processStyledBidirectionalText != null;
    }
    getRTLTextPluginStatus() {
      return this.pluginStatus;
    }
    async syncState(e5, t5) {
      if (this.isParsed()) return this.getState();
      if (e5.pluginStatus !== `loading`) return this.setState(e5), e5;
      let n5 = e5.pluginURL, r5 = new Promise((e6) => {
        this.loadScriptResolve = e6;
      }), i5 = new Promise((e6) => setTimeout(() => e6(), this.TIMEOUT));
      if (await t5(n5), await Promise.race([r5, i5]), this.isParsed()) {
        let e6 = { pluginStatus: `loaded`, pluginURL: n5 };
        return this.setState(e6), e6;
      }
      throw this.setState({ pluginStatus: `error`, pluginURL: `` }), Error(`RTL Text Plugin failed to import scripts from ${n5}`);
    }
  }();
  function lh(e5) {
    return /[\u0600-\u0604\u0606-\u060B\u060D-\u061A\u061C-\u061E\u0620-\u063F\u0641-\u064A\u0656-\u066F\u0671-\u06DC\u06DE-\u070D\u070F-\u074A\u074D-\u077F\u07C0-\u07FA\u07FD-\u07FF\u0840-\u085B\u085E\u0860-\u086A\u0870-\u0891\u0897-\u08E1\u08E3-\u08FF\u1800\u1801\u1804\u1806-\u1819\u1820-\u1878\u1880-\u18AA\uA840-\uA877\uFB50-\uFD3D\uFD40-\uFDCF\uFDF0-\uFDFF\uFE70-\uFE74\uFE76-\uFEFC]|\uD802[\uDEC0-\uDEE6\uDEEB-\uDEF6\uDF80-\uDF91\uDF99-\uDF9C\uDFA9-\uDFAF]|\uD803[\uDD00-\uDD27\uDD30-\uDD39\uDE60-\uDE7E\uDEC2-\uDEC7\uDED0-\uDED8\uDEFA-\uDEFF\uDF30-\uDF59\uDF70-\uDF89\uDFB0-\uDFCB]|\uD805[\uDE60-\uDE6C]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99\uDC9C-\uDC9F]|\uD83A[\uDD00-\uDD4B\uDD50-\uDD59\uDD5E\uDD5F]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB\uDEF0\uDEF1]/gim.test(String.fromCodePoint(e5));
  }
  function uh(e5) {
    return /[\u0591-\u05C7\u05D0-\u05EA\u05EF-\u05F4\u0600-\u0604\u0606-\u060B\u060D-\u061A\u061C-\u061E\u0620-\u063F\u0641-\u064A\u0656-\u066F\u0671-\u06DC\u06DE-\u070D\u070F-\u074A\u074D-\u07B1\u07C0-\u07FA\u07FD-\u082D\u0830-\u083E\u0840-\u085B\u085E\u0860-\u086A\u0870-\u0891\u0897-\u08E1\u08E3-\u08FF\uFB1D-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFD3D\uFD40-\uFDCF\uFDF0-\uFDFF\uFE70-\uFE74\uFE76-\uFEFC]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC57-\uDC9E\uDCA7-\uDCAF\uDCE0-\uDCF2\uDCF4\uDCF5\uDCFB-\uDD1B\uDD1F-\uDD39\uDD3F-\uDD59\uDD80-\uDDB7\uDDBC-\uDDCF\uDDD2-\uDE03\uDE05\uDE06\uDE0C-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE38-\uDE3A\uDE3F-\uDE48\uDE50-\uDE58\uDE60-\uDE9F\uDEC0-\uDEE6\uDEEB-\uDEF6\uDF00-\uDF35\uDF39-\uDF55\uDF58-\uDF72\uDF78-\uDF91\uDF99-\uDF9C\uDFA9-\uDFAF]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDCFA-\uDD27\uDD30-\uDD39\uDD40-\uDD65\uDD69-\uDD85\uDD8E\uDD8F\uDE60-\uDE7E\uDE80-\uDEA9\uDEAB-\uDEAD\uDEB0\uDEB1\uDEC2-\uDEC7\uDED0-\uDED8\uDEFA-\uDF27\uDF30-\uDF59\uDF70-\uDF89\uDFB0-\uDFCB\uDFE0-\uDFF6]|\uD83A[\uDC00-\uDCC4\uDCC7-\uDCD6\uDD00-\uDD4B\uDD50-\uDD59\uDD5E\uDD5F]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB\uDEF0\uDEF1]/gim.test(String.fromCodePoint(e5));
  }
  function dh(e5) {
    return /[\u02EA\u02EB\u2E80-\u2FDF\u2FF0-\u303F\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FD-\u30FF\u3105-\u312F\u31A0-\u4DBF\u4E00-\uA48C\uA490-\uA4C6\uF900-\uFA6D\uFA70-\uFAD9\uFE10-\uFE1F\uFE30-\uFE4F\uFF00-\uFFEF]|\uD81B[\uDFE0-\uDFFF]|[\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C][\uDC00-\uDFFF]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD1E\uDD80-\uDDF2]|\uD82B[\uDFF0-\uDFFF]|\uD82C[\uDC00-\uDEFB]|\uD83C[\uDE00-\uDEFF]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]/gim.test(String.fromCodePoint(e5));
  }
  function fh(e5) {
    return /[\u02EA\u02EB\u1100-\u11FF\u1401-\u167F\u18B0-\u18FF\u2065\u20DD-\u20E0\u20E2-\u20E4\u2B97\u2BF0-\u2BFF\u2E50\u2E51\u2E80-\u3007\u3012\u3013\u3020-\u302F\u3031-\u30FB\u30FD-\uA4CF\uA960-\uA97F\uAC00-\uD7FF\uF900-\uFAFF\uFE10-\uFE1F\uFE30-\uFE48\uFE50-\uFE57\uFE5F-\uFE62\uFE67-\uFE6F\uFF00-\uFF07\uFF0A-\uFF0C\uFF0E-\uFF19\uFF1F-\uFF3A\uFF3C\uFF3E\uFF40-\uFF5A\uFFE0-\uFFE2\uFFE4-\uFFE7\uFFF0-\uFFF8]|\uD802[\uDD80-\uDD9F]|\uD805[\uDD80-\uDDFF]|\uD806[\uDE00-\uDEBF]|[\uD80C-\uD810\uD81C-\uD822\uD83C\uD83D\uD840-\uD87E\uD880-\uD8BE][\uDC00-\uDFFF]|\uD811[\uDC00-\uDE7F]|\uD81B[\uDFE0-\uDFFF]|\uD823[\uDC00-\uDDFF]|\uD82B[\uDFF0-\uDFFF]|\uD82C[\uDC00-\uDEFF]|\uD833[\uDEC0-\uDFCF]|\uD834[\uDC00-\uDDFF\uDEE0-\uDF7F]|\uD836[\uDC00-\uDEAF]|\uD83E[\uDD00-\uDEFF]|[\uD87F\uD8BF][\uDC00-\uDFFD]/gim.test(String.fromCodePoint(e5));
  }
  function ph(e5) {
    return /[\xA7\xA9\xAE\xB1\xBC-\xBE\xD7\xF7\u2016\u2020\u2021\u2030\u2031\u203B\u203C\u2042\u2047-\u2049\u2051\u2100-\u218F\u221E\u2234\u2235\u2300-\u2307\u230C-\u231F\u2324-\u2328\u232B\u237D-\u239A\u23BE-\u23CD\u23CF\u23D1-\u23DB\u23E2-\u2422\u2424-\u24FF\u25A0-\u2619\u2620-\u2767\u2776-\u2793\u2B12-\u2B2F\u2B50-\u2B59\u2BB8-\u2BEB\u3000-\u303F\u30A0-\u30FF\uE000-\uF8FF\uFE30-\uFE6F\uFF00-\uFFEF\uFFFC\uFFFD]|[\uDB80-\uDBFF][\uDC00-\uDFFF]/gim.test(String.fromCodePoint(e5));
  }
  function mh(e5) {
    return /[\r\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0600-\u0605\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DD\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u070F\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u0890\u0891\u0897-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CD\u09D7\u09E2\u09E3\u09FE\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B55-\u0B57\u0B62\u0B63\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0C00-\u0C04\u0C3C\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0CF3\u0D00-\u0D03\u0D3B\u0D3C\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4E\u0D57\u0D62\u0D63\u0D81-\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DF2\u0DF3\u0E31\u0E33-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB3-\u0EBC\u0EC8-\u0ECE\u0F18\u0F19\u0F35\u0F37\u0F39\u0F3E\u0F3F\u0F71-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102D-\u1037\u1039-\u103E\u1056-\u1059\u105E-\u1060\u1071-\u1074\u1082\u1084-\u1086\u108D\u109D\u1100-\u11FF\u135D-\u135F\u1712-\u1715\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4-\u17D3\u17DD\u180B-\u180D\u180F\u1885\u1886\u18A9\u1920-\u192B\u1930-\u193B\u1A17-\u1A1B\u1A55-\u1A5E\u1A60\u1A62\u1A65-\u1A7C\u1A7F\u1AB0-\u1ADD\u1AE0-\u1AEB\u1B00-\u1B04\u1B34-\u1B44\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BF3\u1C24-\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1DC0-\u1DFF\u200C\u200D\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA82C\uA880\uA881\uA8B4-\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA953\uA960-\uA97C\uA980-\uA983\uA9B3-\uA9C0\uA9E5\uAA29-\uAA36\uAA43\uAA4C\uAA4D\uAA7C\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5\uAAF6\uABE3-\uABEA\uABEC\uABED\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F\uFF9E\uFF9F]|\uD800[\uDDFD\uDEE0\uDF76-\uDF7A]|\uD802[\uDE01-\uDE03\uDE05\uDE06\uDE0C-\uDE0F\uDE38-\uDE3A\uDE3F\uDEE5\uDEE6]|\uD803[\uDD24-\uDD27\uDD69-\uDD6D\uDEAB\uDEAC\uDEFA-\uDEFF\uDF46-\uDF50\uDF82-\uDF85]|\uD804[\uDC00-\uDC02\uDC38-\uDC46\uDC70\uDC73\uDC74\uDC7F-\uDC82\uDCB0-\uDCBA\uDCBD\uDCC2\uDCCD\uDD00-\uDD02\uDD27-\uDD34\uDD45\uDD46\uDD73\uDD80-\uDD82\uDDB3-\uDDC0\uDDC2\uDDC3\uDDC9-\uDDCC\uDDCE\uDDCF\uDE2C-\uDE37\uDE3E\uDE41\uDEDF-\uDEEA\uDF00-\uDF03\uDF3B\uDF3C\uDF3E-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF57\uDF62\uDF63\uDF66-\uDF6C\uDF70-\uDF74\uDFB8-\uDFC0\uDFC2\uDFC5\uDFC7-\uDFCA\uDFCC-\uDFD2\uDFE1\uDFE2]|\uD805[\uDC35-\uDC46\uDC5E\uDCB0-\uDCC3\uDDAF-\uDDB5\uDDB8-\uDDC0\uDDDC\uDDDD\uDE30-\uDE40\uDEAB-\uDEB7\uDF1D-\uDF1F\uDF22-\uDF2B]|\uD806[\uDC2C-\uDC3A\uDD30-\uDD35\uDD37\uDD38\uDD3B-\uDD43\uDDD1-\uDDD7\uDDDA-\uDDE0\uDDE4\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE3E\uDE47\uDE51-\uDE5B\uDE84-\uDE99\uDF60-\uDF67]|\uD807[\uDC2F-\uDC36\uDC38-\uDC3F\uDC92-\uDCA7\uDCA9-\uDCB6\uDD31-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD47\uDD8A-\uDD8E\uDD90\uDD91\uDD93-\uDD97\uDEF3-\uDEF6\uDF00-\uDF03\uDF34-\uDF3A\uDF3E-\uDF42\uDF5A]|\uD80D[\uDC40\uDC47-\uDC55]|\uD818[\uDD1E-\uDD2F]|\uD81A[\uDEF0-\uDEF4\uDF30-\uDF36]|\uD81B[\uDD63\uDD67-\uDD6A\uDF4F\uDF51-\uDF87\uDF8F-\uDF92\uDFE4\uDFF0\uDFF1]|\uD82F[\uDC9D\uDC9E]|\uD833[\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC8F\uDD30-\uDD36\uDEAE\uDEEC-\uDEEF]|\uD839[\uDCEC-\uDCEF\uDDEE\uDDEF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5]|\uD83A[\uDCD0-\uDCD6\uDD44-\uDD4A]|\uD83C[\uDDE6-\uDDFF\uDFFB-\uDFFF]|\uDB40[\uDC20-\uDC7F\uDD00-\uDDEF]/.test(e5);
  }
  function hh(e5) {
    return /[\u0E01-\u0E3A\u0E40-\u0E4E\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECE\u0EDC-\u0EDF\u0F00-\u0F47\u0F49-\u0F6C\u0F71-\u0F97\u0F99-\u0FBC\u0FBE-\u0FCC\u0FCE-\u0FD4\u0FD9\u0FDA\u1000-\u103F\u1050-\u108F\u109A-\u109F\u1780-\u17D3\u17D7\u17DC\u17DD\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19DE\u19DF\u1A20-\u1A5E\u1A60-\u1A7C\u1AA0-\u1AAD\u1B00-\u1B4C\u1B4E-\u1B7F\uA980-\uA9CD\uA9D0-\uA9D9\uA9DE-\uA9EF\uA9FA-\uA9FE\uAA60-\uAAC2\uAADB-\uAADF]|\uD805[\uDF00-\uDF1A\uDF1D-\uDF2B\uDF3A\uDF3B\uDF3F-\uDF46]/gim.test(String.fromCodePoint(e5));
  }
  function gh(e5, t5) {
    return /(?:[\u1039\u17D2\u1A60\u1BAB\u200D\uAAF6]|\uD802\uDE3F|\uD804[\uDD33\uDFD0]|\uD806[\uDD3E\uDE47\uDE99]|\uD807[\uDD45\uDD97\uDF42])$/.test(e5) || new RegExp("^\\p{gc=Mc}", "u").test(t5);
  }
  const _h = { C: `18g,1;g2,3;4nb,1`, D: `17k,1;5,1;1,1;1,5;4,d;1,7;1,2;z,2;8,g;i,12;1,2;9,1;1,1;1,2;14,3;2,1;28,9;3,f;2,4;1,1;2,3;2,6;7a,1;2,5;1,1;g,a;5,2;2,6;1,f`, R: `17m,4;1,1;1,1;5,4;l,1;14,3;1,3;g,i;12,1;2,9;1,1;1,1;2,2;1,1;o,2;2x,3;f,2;4,1;1,2;3,2;6u,j;b,1;r,3;1,1;2,2;6,1`, T: `174,b;1,1;1a,l;g,1;2t,7;2,6;2,2;1,4;bt,9;16,o;1,t;1clb,1` }, vh = { 1569: [65152, 0, 0, 0], 1570: [65153, 65154, 0, 0], 1571: [65155, 65156, 0, 0], 1572: [65157, 65158, 0, 0], 1573: [65159, 65160, 0, 0], 1574: [65161, 65162, 65163, 65164], 1575: [65165, 65166, 0, 0], 1576: [65167, 65168, 65169, 65170], 1577: [65171, 65172, 0, 0], 1578: [65173, 65174, 65175, 65176], 1579: [65177, 65178, 65179, 65180], 1580: [65181, 65182, 65183, 65184], 1581: [65185, 65186, 65187, 65188], 1582: [65189, 65190, 65191, 65192], 1583: [65193, 65194, 0, 0], 1584: [65195, 65196, 0, 0], 1585: [65197, 65198, 0, 0], 1586: [65199, 65200, 0, 0], 1587: [65201, 65202, 65203, 65204], 1588: [65205, 65206, 65207, 65208], 1589: [65209, 65210, 65211, 65212], 1590: [65213, 65214, 65215, 65216], 1591: [65217, 65218, 65219, 65220], 1592: [65221, 65222, 65223, 65224], 1593: [65225, 65226, 65227, 65228], 1594: [65229, 65230, 65231, 65232], 1601: [65233, 65234, 65235, 65236], 1602: [65237, 65238, 65239, 65240], 1603: [65241, 65242, 65243, 65244], 1604: [65245, 65246, 65247, 65248], 1605: [65249, 65250, 65251, 65252], 1606: [65253, 65254, 65255, 65256], 1607: [65257, 65258, 65259, 65260], 1608: [65261, 65262, 0, 0], 1609: [65263, 65264, 64488, 64489], 1610: [65265, 65266, 65267, 65268], 1611: [65136, 0, 0, 65137], 1612: [65138, 0, 0, 0], 1613: [65140, 0, 0, 0], 1614: [65142, 0, 0, 65143], 1615: [65144, 0, 0, 65145], 1616: [65146, 0, 0, 65147], 1617: [65148, 0, 0, 65149], 1618: [65150, 0, 0, 65151], 1649: [64336, 64337, 0, 0], 1655: [64477, 0, 0, 0], 1657: [64358, 64359, 64360, 64361], 1658: [64350, 64351, 64352, 64353], 1659: [64338, 64339, 64340, 64341], 1662: [64342, 64343, 64344, 64345], 1663: [64354, 64355, 64356, 64357], 1664: [64346, 64347, 64348, 64349], 1667: [64374, 64375, 64376, 64377], 1668: [64370, 64371, 64372, 64373], 1670: [64378, 64379, 64380, 64381], 1671: [64382, 64383, 64384, 64385], 1672: [64392, 64393, 0, 0], 1676: [64388, 64389, 0, 0], 1677: [64386, 64387, 0, 0], 1678: [64390, 64391, 0, 0], 1681: [64396, 64397, 0, 0], 1688: [64394, 64395, 0, 0], 1700: [64362, 64363, 64364, 64365], 1702: [64366, 64367, 64368, 64369], 1705: [64398, 64399, 64400, 64401], 1709: [64467, 64468, 64469, 64470], 1711: [64402, 64403, 64404, 64405], 1713: [64410, 64411, 64412, 64413], 1715: [64406, 64407, 64408, 64409], 1722: [64414, 64415, 0, 0], 1723: [64416, 64417, 64418, 64419], 1726: [64426, 64427, 64428, 64429], 1728: [64420, 64421, 0, 0], 1729: [64422, 64423, 64424, 64425], 1733: [64480, 64481, 0, 0], 1734: [64473, 64474, 0, 0], 1735: [64471, 64472, 0, 0], 1736: [64475, 64476, 0, 0], 1737: [64482, 64483, 0, 0], 1739: [64478, 64479, 0, 0], 1740: [64508, 64509, 64510, 64511], 1744: [64484, 64485, 64486, 64487], 1746: [64430, 64431, 0, 0], 1747: [64432, 64433, 0, 0] }, yh = { لآ: [65269, 65270], لأ: [65271, 65272], لإ: [65273, 65274], لا: [65275, 65276] }, bh = 1604, xh = /[\u0600-\u06ff\u0750-\u077f\u0870-\u089f\u08a0-\u08ff\ufb50-\ufdff\ufe70-\ufeff]/;
  function Sh(e5, t5, n5) {
    let r5 = 0;
    for (let i5 of e5.split(`;`)) {
      let [e6, a5] = i5.split(`,`).map((e7) => parseInt(e7, 36)), o5 = r5 + e6;
      for (let e7 = o5; e7 < o5 + a5; e7++) n5.set(e7, t5);
      r5 = o5 + a5;
    }
  }
  const Ch = /* @__PURE__ */ new Map();
  for (let [e5, t5] of Object.entries(_h)) Sh(t5, e5, Ch);
  function wh(e5) {
    return Ch.get(e5) ?? `U`;
  }
  function Th(e5) {
    return e5 === `D` || e5 === `L` || e5 === `C`;
  }
  function Eh(e5) {
    return e5 === `D` || e5 === `R` || e5 === `C`;
  }
  function Dh(e5, t5, n5) {
    return e5 === `D` ? t5 && n5 ? 3 : t5 ? 1 : n5 ? 2 : 0 : e5 === `R` ? +!!t5 : e5 === `L` ? n5 ? 2 : 0 : null;
  }
  function Oh(e5) {
    return [...e5].map((e6) => {
      let t5 = e6.codePointAt(0);
      return { codePoint: t5, type: wh(t5), form: null };
    });
  }
  function kh(e5) {
    let t5 = e5.filter((e6) => e6.type !== `T`);
    for (let e6 = 0; e6 < t5.length; e6++) {
      let n5 = t5[e6], r5 = e6 > 0 && Th(t5[e6 - 1].type), i5 = e6 + 1 < t5.length && Eh(t5[e6 + 1].type);
      n5.form = Dh(n5.type, r5, i5);
    }
  }
  function Ah(e5) {
    let t5 = false;
    for (let n5 of e5) n5.type === `T` ? n5.form = t5 ? 3 : 0 : t5 = n5.form === 2 || n5.form === 3;
  }
  function jh(e5) {
    let t5 = [];
    for (let n5 = 0; n5 < e5.length; n5++) {
      let r5 = e5[n5];
      if (r5.codePoint !== bh) {
        t5.push(r5);
        continue;
      }
      let i5 = n5 + 1;
      for (; i5 < e5.length && e5[i5].type === `T`; ) i5++;
      let a5 = e5[i5], o5 = a5 && yh[String.fromCodePoint(bh, a5.codePoint)];
      if (!o5) {
        t5.push(r5);
        continue;
      }
      let s5 = r5.form === 3 || r5.form === 1;
      t5.push({ codePoint: o5[+!!s5], type: `R`, form: 0 }), t5.push(...e5.slice(n5 + 1, i5)), n5 = i5;
    }
    return t5;
  }
  function Mh(e5) {
    if (e5.form === null) return e5.codePoint;
    let t5 = vh[e5.codePoint];
    return t5 && (t5[e5.form] || t5[0]) || e5.codePoint;
  }
  function Nh(e5) {
    if (!xh.test(e5)) return e5;
    let t5 = Oh(e5);
    return kh(t5), Ah(t5), jh(t5).map((e6) => String.fromCodePoint(Mh(e6))).join(``);
  }
  function Ph(e5, t5, n5) {
    let r5 = t5.layout.get(`text-transform`).evaluate(n5, {});
    return r5 === `uppercase` ? e5 = e5.toLocaleUpperCase() : r5 === `lowercase` && (e5 = e5.toLocaleLowerCase()), (ch.applyArabicShaping ?? Nh)(e5);
  }
  function Fh(e5, t5, n5) {
    for (let r5 of e5.sections) r5.text = Ph(r5.text, t5, n5);
    return e5;
  }
  function Ih(e5, t5, n5) {
    let r5 = n5 ? t5.last.points : t5.first.points, i5 = n5 ? r5[r5.length - 1] : r5[0];
    return `${e5}:${i5.x}:${i5.y}`;
  }
  function Lh(e5) {
    let t5 = e5.first.points, n5 = t5.length;
    for (let t6 = e5.first.next; t6; t6 = t6.next) n5 += t6.points.length - 1;
    let r5 = Array(n5);
    for (let e6 = 0; e6 < t5.length; e6++) r5[e6] = t5[e6];
    let i5 = t5.length;
    for (let t6 = e5.first.next; t6; t6 = t6.next) {
      let e6 = t6.points;
      for (let t7 = 1; t7 < e6.length; t7++) r5[i5++] = e6[t7];
    }
    return r5;
  }
  function Rh(e5, t5) {
    let n5 = e5.get(t5.feature);
    n5.delete(t5), n5.size || e5.delete(t5.feature);
  }
  function zh(e5, t5, n5, r5, i5) {
    let a5 = t5[n5];
    return delete t5[n5], t5[r5] = a5, a5.last.next = i5.first, a5.last = i5.last, Rh(e5, i5), a5;
  }
  function Bh(e5, t5, n5, r5, i5) {
    let a5 = t5[r5];
    return delete t5[r5], t5[n5] = a5, i5.last.next = a5.first, a5.first = i5.first, Rh(e5, i5), a5;
  }
  function Vh(e5) {
    let t5 = {}, n5 = {}, r5 = /* @__PURE__ */ new Map();
    for (let i6 of e5) {
      let e6 = i6.text ? i6.text.toString() : null, a5 = /* @__PURE__ */ new Set();
      for (let e7 of i6.geometry) {
        let t6 = { points: e7, next: null };
        a5.add({ feature: i6, first: t6, last: t6 });
      }
      if (r5.set(i6, a5), e6) for (let i7 of a5) {
        let a6 = Ih(e6, i7), o5 = Ih(e6, i7, true);
        if (a6 in n5 && o5 in t5 && n5[a6] !== t5[o5]) {
          let s5 = zh(r5, n5, a6, o5, Bh(r5, t5, a6, o5, i7));
          delete t5[a6], delete n5[o5], n5[Ih(e6, s5, true)] = s5;
        } else a6 in n5 ? zh(r5, n5, a6, o5, i7) : o5 in t5 ? Bh(r5, t5, a6, o5, i7) : (t5[a6] = i7, n5[o5] = i7);
      }
    }
    let i5 = [];
    for (let [e6, t6] of r5) {
      let n6 = [];
      for (let e7 of t6) n6.push(e7.first.next ? Lh(e7) : e7.first.points);
      e6.geometry = n6, i5.push(e6);
    }
    return i5;
  }
  const Hh = typeof Intl < `u` && `Segmenter` in Intl;
  let Uh, Wh;
  function Gh(e5) {
    if (!Hh || !mh(e5)) return [...e5];
    Uh ??= new Intl.Segmenter(void 0, { granularity: `grapheme` });
    let t5 = [];
    for (let { segment: n5 } of Uh.segment(e5)) {
      let e6 = t5.length - 1;
      e6 >= 0 && gh(t5[e6], n5) ? t5[e6] += n5 : t5.push(n5);
    }
    return t5;
  }
  function Kh(e5) {
    let t5 = /* @__PURE__ */ new Set();
    if (Hh) {
      Wh ??= new Intl.Segmenter(void 0, { granularity: `word` });
      for (let { index: n6 } of Wh.segment(e5)) t5.add(n6);
      return t5;
    }
    let n5 = 0;
    for (let r5 of e5.split(new RegExp("\\b|(?=\\p{Ideo})", "u"))) t5.add(n5), n5 += r5.length;
    return t5;
  }
  function qh(e5) {
    let t5 = e5.codePointAt(0);
    return e5.length > (t5 > 65535 ? 2 : 1);
  }
  function Jh(e5) {
    return /\s/u.test(String.fromCodePoint(e5));
  }
  function Yh(e5) {
    return /[\p{P}\p{S}]/u.test(String.fromCodePoint(e5));
  }
  function Xh(e5) {
    for (let t5 of e5) if (fh(t5.codePointAt(0))) return true;
    return false;
  }
  function Zh(e5) {
    for (let t5 of e5) if (!Qh(t5.codePointAt(0))) return false;
    return true;
  }
  function Qh(e5) {
    return !lh(e5);
  }
  function $h(e5) {
    return !(fh(e5) || ph(e5));
  }
  function eg(e5) {
    return new RegExp("\\p{sc=Arab}", "u").test(String.fromCodePoint(e5));
  }
  function tg(e5) {
    return uh(e5);
  }
  function ng(e5) {
    for (let t5 of e5) if (tg(t5.codePointAt(0))) return true;
    return false;
  }
  const rg = { "!": `︕`, "#": `＃`, $: `＄`, "%": `％`, "&": `＆`, "(": `︵`, ")": `︶`, "*": `＊`, "+": `＋`, ",": `︐`, "-": `︲`, ".": `・`, "/": `／`, ":": `︓`, ";": `︔`, "<": `︿`, "=": `＝`, ">": `﹀`, "?": `︖`, "@": `＠`, "[": `﹇`, "\\": `＼`, "]": `﹈`, "^": `＾`, _: `︳`, "`": `｀`, "{": `︷`, "|": `―`, "}": `︸`, "~": `～`, "¢": `￠`, "£": `￡`, "¥": `￥`, "¦": `￤`, "¬": `￢`, "¯": `￣`, "–": `︲`, "—": `︱`, "‘": `﹃`, "’": `﹄`, "“": `﹁`, "”": `﹂`, "…": `︙`, "⋯": `︙`, "‧": `・`, "₩": `￦`, "、": `︑`, "。": `︒`, "〈": `︿`, "〉": `﹀`, "《": `︽`, "》": `︾`, "「": `﹁`, "」": `﹂`, "『": `﹃`, "』": `﹄`, "【": `︻`, "】": `︼`, "〔": `︹`, "〕": `︺`, "〖": `︗`, "〗": `︘`, "！": `︕`, "（": `︵`, "）": `︶`, "，": `︐`, "－": `︲`, "．": `・`, "：": `︓`, "；": `︔`, "＜": `︿`, "＞": `﹀`, "？": `︖`, "［": `﹇`, "］": `﹈`, "＿": `︳`, "｛": `︷`, "｜": `―`, "｝": `︸`, "｟": `︵`, "｠": `︶`, "｡": `︒`, "｢": `﹁`, "｣": `﹂` };
  function ig(e5) {
    let t5 = ``, n5 = { premature: true, value: void 0 }, r5 = e5[Symbol.iterator](), i5 = r5.next(), a5 = e5[Symbol.iterator]();
    a5.next();
    let o5 = a5.next();
    for (; !i5.done; ) (o5.done || !$h(o5.value.codePointAt(0)) || rg[o5.value]) && (n5.premature || !$h(n5.value.codePointAt(0)) || rg[n5.value]) && rg[i5.value] ? t5 += rg[i5.value] : t5 += i5.value, n5 = { value: i5.value, premature: false }, i5 = r5.next(), o5 = a5.next();
    return t5;
  }
  const ag = { 10: true, 13: true, 32: true, 38: true, 41: true, 43: true, 45: true, 47: true, 173: true, 183: true, 8203: true, 8208: true, 8211: true, 8231: true }, og = { 40: true };
  function sg(e5, t5, n5, r5, i5, a5) {
    if (`fontStack` in t5) {
      let r6 = n5[t5.fontStack]?.default, a6 = r6?.[e5];
      if (a6) return a6.metrics.advance * t5.scale + i5;
      let o5 = 0;
      for (let n6 of e5) {
        let e6 = r6?.[n6];
        e6 && (o5 += e6.metrics.advance * t5.scale + i5);
      }
      return o5;
    }
    {
      let e6 = r5[t5.imageName];
      return e6 ? e6.displaySize[0] * t5.scale * 24 / a5 + i5 : 0;
    }
  }
  function cg(e5, t5, n5, r5) {
    let i5 = (e5 - t5) ** 2;
    return r5 ? e5 < t5 ? i5 / 2 : i5 * 2 : i5 + Math.abs(n5) * n5;
  }
  function lg(e5) {
    return /^\s+$/u.test(e5);
  }
  function ug(e5, t5, n5) {
    let r5 = 0;
    return (e5 === 10 || e5 === 13) && (r5 -= 1e4), n5 && (r5 += 150), (e5 === 40 || e5 === 65288) && (r5 += 50), (t5 === 41 || t5 === 65289) && (r5 += 50), r5;
  }
  function dg(e5, t5, n5, r5, i5, a5) {
    let o5 = null, s5 = cg(t5, n5, i5, a5);
    for (let e6 of r5) {
      let r6 = cg(t5 - e6.x, n5, i5, a5) + e6.badness;
      r6 <= s5 && (o5 = e6, s5 = r6);
    }
    return { index: e5, x: t5, priorBreak: o5, badness: s5 };
  }
  function fg(e5) {
    return e5 ? fg(e5.priorBreak).concat(e5.index) : [];
  }
  var pg = class e5 {
    constructor(e6 = ``, t5 = [], n5 = []) {
      this.text = e6, this.sections = t5, this.sectionIndex = n5, this.imageSectionID = null, this.cachedGraphemes = null;
    }
    graphemes() {
      return this.cachedGraphemes ??= Gh(this.text), this.cachedGraphemes;
    }
    static fromFeature(t5, n5, r5, i5) {
      let a5 = new e5();
      for (let e6 of t5.sections) e6.image ? a5.addImageSection(e6) : a5.addTextSection(e6, n5);
      return r5 && a5.verticalizePunctuation(i5), a5;
    }
    length() {
      return this.graphemes().length;
    }
    getSection(e6) {
      return this.sections[this.sectionIndex[e6]];
    }
    getSectionIndex(e6) {
      return this.sectionIndex[e6];
    }
    verticalizePunctuation(e6 = {}, t5) {
      let n5 = ig(this.text), r5 = 0;
      this.cachedGraphemes = this.graphemes().map((i5, a5) => {
        let o5 = n5.slice(r5, r5 + i5.length);
        r5 += i5.length;
        let s5 = this.getSection(a5);
        return t5?.[a5] !== false && `fontStack` in s5 && e6[s5.fontStack]?.vertical?.[i5] ? i5 : o5;
      }), this.text = this.cachedGraphemes.join(``);
    }
    hasZeroWidthSpaces() {
      return this.text.includes(`​`);
    }
    trim() {
      let e6 = this.graphemes(), t5 = 0;
      for (; t5 < e6.length && lg(e6[t5]); ) t5++;
      let n5 = e6.length;
      for (; n5 > t5 && lg(e6[n5 - 1]); ) n5--;
      this.text = e6.slice(t5, n5).join(``), this.sectionIndex = this.sectionIndex.slice(t5, n5), this.cachedGraphemes = null;
    }
    substring(t5, n5) {
      let r5 = this.graphemes().slice(t5, n5).join(``), i5 = this.sectionIndex.slice(t5, n5);
      return new e5(r5, this.sections, i5);
    }
    toCodeUnitIndex(e6) {
      return this.graphemes().slice(0, e6).join(``).length;
    }
    toString() {
      return this.text;
    }
    getMaxScale() {
      return this.sectionIndex.reduce((e6, t5) => Math.max(e6, this.sections[t5].scale), 0);
    }
    getMaxImageSize(e6) {
      let t5 = 0, n5 = 0;
      for (let r5 = 0; r5 < this.length(); r5++) {
        let i5 = this.getSection(r5);
        if (`imageName` in i5) {
          let r6 = e6[i5.imageName];
          if (!r6) continue;
          let a5 = r6.displaySize;
          t5 = Math.max(t5, a5[0]), n5 = Math.max(n5, a5[1]);
        }
      }
      return { maxImageWidth: t5, maxImageHeight: n5 };
    }
    _appendSection(e6, t5) {
      let n5 = this.graphemes(), r5 = n5.length > 0 ? n5[n5.length - 1] : ``, i5 = Gh(r5 + e6);
      this.text += e6, this.cachedGraphemes = n5.slice(0, r5 ? -1 : void 0).concat(i5);
      let a5 = i5.length - +!!r5;
      for (let e7 = 0; e7 < a5; e7++) this.sectionIndex.push(t5);
    }
    addTextSection(e6, t5) {
      this.sections.push({ scale: e6.scale || 1, verticalAlign: e6.verticalAlign || `bottom`, fontStack: e6.fontStack || t5 }), this._appendSection(e6.text, this.sections.length - 1);
    }
    addImageSection(e6) {
      let t5 = e6.image ? e6.image.name : ``;
      if (t5.length === 0) {
        De(`Can't add FormattedSection with an empty image.`);
        return;
      }
      let n5 = this.getNextImageSectionCharCode();
      n5 ? (this.sections.push({ scale: 1, verticalAlign: e6.verticalAlign || `bottom`, imageName: t5 }), this._appendSection(String.fromCharCode(n5), this.sections.length - 1)) : De(`Reached maximum number of images 6401`);
    }
    getNextImageSectionCharCode() {
      return this.imageSectionID ? this.imageSectionID >= 63743 ? null : ++this.imageSectionID : (this.imageSectionID = 57344, this.imageSectionID);
    }
    determineLineBreaks(e6, t5, n5, r5, i5) {
      let a5 = this.determineTotalWidth(e6, n5, r5, i5);
      if (e6 >= 0 && a5 > 0 && a5 <= t5 && !/[\n\r]/.test(this.text)) return [this.length()];
      let o5 = [], s5 = a5 / Math.max(1, Math.ceil(a5 / t5)), c5 = this.hasZeroWidthSpaces(), l5 = this.graphemes(), u = null, d5 = 0, f5 = 0;
      for (let t6 = 0; t6 < l5.length; t6++) {
        let a6 = l5[t6];
        if (t6 > 0) {
          let e7 = l5[t6 - 1].codePointAt(0), n6 = a6.codePointAt(0), r6 = dh(e7), i6 = hh(e7) && hh(n6);
          (ag[e7] || r6 || `imageName` in this.getSection(t6 - 1) || l5[t6 + 1] !== void 0 && og[n6] || i6 && (u ??= Kh(this.text)).has(f5)) && o5.push(dg(t6, d5, s5, o5, ug(e7, n6, r6 && c5), false));
        }
        Jh(a6.codePointAt(0)) || (d5 += sg(a6, this.getSection(t6), n5, r5, e6, i5)), f5 += a6.length;
      }
      return fg(dg(this.length(), d5, s5, o5, 0, true));
    }
    determineTotalWidth(e6, t5, n5, r5) {
      let i5 = 0, a5 = 0;
      for (let o5 of this.graphemes()) {
        let s5 = this.getSection(a5);
        i5 += sg(o5, s5, t5, n5, e6, r5), a5++;
      }
      return i5;
    }
  };
  function mg() {
    return (function(e5) {
      var t5 = { R: `13k,1a,2,3,3,2+1j,ch+16,a+1,5+2,2+n,5,a,4,6+16,4+3,h+1b,4mo,179q,2+9,2+11,2i9+7y,2+68,4,3+4,5+13,4+3,2+4k,3+29,8+cf,1t+7z,w+17,3+3m,1t+3z,16o1+5r,8+30,8+mc,29+1r,29+4v,75+73`, EN: `1c+9,3d+1,6,187+9,513,4+5,7+9,sf+j,175h+9,qw+q,161f+1d,4xt+a,25i+9`, ES: `17,2,6dp+1,f+1,av,16vr,mx+1,4o,2`, ET: `z+2,3h+3,b+1,ym,3e+1,2o,p4+1,8,6u,7c,g6,1wc,1n9+4,30+1b,2n,6d,qhx+1,h0m,a+1,49+2,63+1,4+1,6bb+3,12jj`, AN: `16o+5,2j+9,2+1,35,ed,1ff2+9,87+u`, CS: `18,2+1,b,2u,12k,55v,l,17v0,2,3,53,2+1,b`, B: `a,3,f+2,2v,690`, S: `9,2,k`, WS: `c,k,4f4,1vk+a,u,1j,335`, ON: `x+1,4+4,h+5,r+5,r+3,z,5+3,2+1,2+1,5,2+2,3+4,o,w,ci+1,8+d,3+d,6+8,2+g,39+1,9,6+1,2,33,b8,3+1,3c+1,7+1,5r,b,7h+3,sa+5,2,3i+6,jg+3,ur+9,2v,ij+1,9g+9,7+a,8m,4+1,49+x,14u,2+2,c+2,e+2,e+2,e+1,i+n,e+e,2+p,u+2,e+2,36+1,2+3,2+1,b,2+2,6+5,2,2,2,h+1,5+4,6+3,3+f,16+2,5+3l,3+81,1y+p,2+40,q+a,m+13,2r+ch,2+9e,75+hf,3+v,2+2w,6e+5,f+6,75+2a,1a+p,2+2g,d+5x,r+b,6+3,4+o,g,6+1,6+2,2k+1,4,2j,5h+z,1m+1,1e+f,t+2,1f+e,d+3,4o+3,2s+1,w,535+1r,h3l+1i,93+2,2s,b+1,3l+x,2v,4g+3,21+3,kz+1,g5v+1,5a,j+9,n+v,2,3,2+8,2+1,3+2,2,3,46+1,4+4,h+5,r+5,r+a,3h+2,4+6,b+4,78,1r+24,4+c,4,1hb,ey+6,103+j,16j+c,1ux+7,5+g,fsh,jdq+1t,4,57+2e,p1,1m,1m,1m,1m,4kt+1,7j+17,5+2r,d+e,3+e,2+e,2+10,m+4,w,1n+5,1q,4z+5,4b+rb,9+c,4+c,4+37,d+2g,8+b,l+b,5+1j,9+9,7+13,9+t,3+1,27+3c,2+29,2+3q,d+d,3+4,4+2,6+6,a+o,8+6,a+2,e+6,16+42,2+1i`, BN: `0+8,6+d,2s+5,2+p,e,4m9,1kt+2,2b+5,5+5,17q9+v,7k,6p+8,6+1,119d+3,440+7,96s+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+75,6p+2rz,1ben+1,1ekf+1,1ekf+1`, NSM: `lc+33,7o+6,7c+18,2,2+1,2+1,2,21+a,1d+k,h,2u+6,3+5,3+1,2+3,10,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,g+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+g,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,k1+w,2db+2,3y,2p+v,ff+3,30+1,n9x+3,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,r2,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+5,3+1,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2d+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,f0c+4,1o+6,t5,1s+3,2a,f5l+1,43t+2,i+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,gzhy+6n`, AL: `16w,3,2,e+1b,z+2,2+2s,g+1,8+1,b+m,2+t,s+2i,c+e,4h+f,1d+1e,1bwe+dp,3+3z,x+c,2+1,35+3y,2rm+z,5+7,b+5,dt+l,c+u,17nl+27,1t+27,4x+6n,3+d`, LRO: `6ct`, RLO: `6cu`, LRE: `6cq`, RLE: `6cr`, PDF: `6cs`, LRI: `6ee`, RLI: `6ef`, FSI: `6eg`, PDI: `6eh` }, n5 = {}, r5 = {};
      n5.L = 1, r5[1] = `L`, Object.keys(t5).forEach(function(e6, t6) {
        n5[e6] = 1 << t6 + 1, r5[n5[e6]] = e6;
      }), Object.freeze(n5);
      var i5 = n5.LRI | n5.RLI | n5.FSI, a5 = n5.L | n5.R | n5.AL, o5 = n5.B | n5.S | n5.WS | n5.ON | n5.FSI | n5.LRI | n5.RLI | n5.PDI, s5 = n5.BN | n5.RLE | n5.LRE | n5.RLO | n5.LRO | n5.PDF, c5 = n5.S | n5.WS | n5.B | i5 | n5.PDI | s5, l5 = null;
      function u() {
        if (!l5) {
          l5 = /* @__PURE__ */ new Map();
          var e6 = 0;
          for (var r6 in t5) if (t5.hasOwnProperty(r6)) for (var i6 = t5[r6], a6 = ``, o6 = void 0, s6 = false, c6 = 0, u5 = 0; u5 <= i6.length + 1; u5 += 1) {
            var d6 = i6[u5];
            if (d6 !== `,` && u5 !== i6.length) d6 === `+` ? (s6 = true, c6 = e6 = c6 + parseInt(a6, 36), a6 = ``) : a6 += d6;
            else {
              s6 ? o6 = e6 + parseInt(a6, 36) : (c6 = e6 = c6 + parseInt(a6, 36), o6 = e6), s6 = false, a6 = ``, c6 = o6;
              for (var f6 = e6; f6 < o6 + 1; f6 += 1) l5.set(f6, n5[r6]);
            }
          }
        }
      }
      function d5(e6) {
        return u(), l5.get(e6.codePointAt(0)) || n5.L;
      }
      var f5 = { pairs: `14>1,1e>2,u>2,2wt>1,1>1,1ge>1,1wp>1,1j>1,f>1,hm>1,1>1,u>1,u6>1,1>1,+5,28>1,w>1,1>1,+3,b8>1,1>1,+3,1>3,-1>-1,3>1,1>1,+2,1s>1,1>1,x>1,th>1,1>1,+2,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,4q>1,1e>2,u>2,2>1,+1`, canonical: `6f1>-6dx,6dy>-6dx,6ec>-6ed,6ee>-6ed,6ww>2jj,-2ji>2jj,14r4>-1e7l,1e7m>-1e7l,1e7m>-1e5c,1e5d>-1e5b,1e5c>-14qx,14qy>-14qx,14vn>-1ecg,1ech>-1ecg,1edu>-1ecg,1eci>-1ecg,1eda>-1ecg,1eci>-1ecg,1eci>-168q,168r>-168q,168s>-14ye,14yf>-14ye` };
      function p3(e6, t6) {
        var n6 = 0, r6 = /* @__PURE__ */ new Map(), i6 = t6 && /* @__PURE__ */ new Map(), a6;
        return e6.split(`,`).forEach(function e7(o6) {
          if (o6.indexOf(`+`) !== -1) for (var s6 = +o6; s6--; ) e7(a6);
          else {
            a6 = o6;
            var c6 = o6.split(`>`), l6 = c6[0], u5 = c6[1];
            l6 = String.fromCodePoint(n6 += parseInt(l6, 36)), u5 = String.fromCodePoint(n6 += parseInt(u5, 36)), r6.set(l6, u5), t6 && i6.set(u5, l6);
          }
        }), { map: r6, reverseMap: i6 };
      }
      var m3, h3, g3;
      function _3() {
        if (!m3) {
          var e6 = p3(f5.pairs, true), t6 = e6.map, n6 = e6.reverseMap;
          m3 = t6, h3 = n6, g3 = p3(f5.canonical, false).map;
        }
      }
      function v3(e6) {
        return _3(), m3.get(e6) || null;
      }
      function y3(e6) {
        return _3(), h3.get(e6) || null;
      }
      function b3(e6) {
        return _3(), g3.get(e6) || null;
      }
      var x3 = n5.L, S3 = n5.R, C3 = n5.EN, w3 = n5.ES, T3 = n5.ET, E3 = n5.AN, ee2 = n5.CS, D3 = n5.B, O3 = n5.S, k3 = n5.ON, te2 = n5.BN, A3 = n5.NSM, ne2 = n5.AL, re2 = n5.LRO, ie2 = n5.RLO, ae = n5.LRE, oe2 = n5.RLE, se2 = n5.PDF, j3 = n5.LRI, ce2 = n5.RLI, le2 = n5.FSI, M3 = n5.PDI, ue2 = `14>1,j>2,t>2,u>2,1a>g,2v3>1,1>1,1ge>1,1wd>1,b>1,1j>1,f>1,ai>3,-2>3,+1,8>1k0,-1jq>1y7,-1y6>1hf,-1he>1h6,-1h5>1ha,-1h8>1qi,-1pu>1,6>3u,-3s>7,6>1,1>1,f>1,1>1,+2,3>1,1>1,+13,4>1,1>1,6>1eo,-1ee>1,3>1mg,-1me>1mk,-1mj>1mi,-1mg>1mi,-1md>1,1>1,+2,1>10k,-103>1,1>1,4>1,5>1,1>1,+10,3>1,1>8,-7>8,+1,-6>7,+1,a>1,1>1,u>1,u6>1,1>1,+5,26>1,1>1,2>1,2>2,8>1,7>1,4>1,1>1,+5,b8>1,1>1,+3,1>3,-2>1,2>1,1>1,+2,c>1,3>1,1>1,+2,h>1,3>1,a>1,1>1,2>1,3>1,1>1,d>1,f>1,3>1,1a>1,1>1,6>1,7>1,13>1,k>1,1>1,+19,4>1,1>1,+2,2>1,1>1,+18,m>1,a>1,1>1,lk>1,1>1,4>1,2>1,f>1,3>1,1>1,+3,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,6>1,4j>1,j>2,t>2,u>2,2>1,+1`, de2;
      function fe2() {
        if (!de2) {
          var e6 = p3(ue2, true), t6 = e6.map;
          e6.reverseMap.forEach(function(e7, n6) {
            t6.set(n6, e7);
          }), de2 = t6;
        }
      }
      function pe2(e6) {
        return fe2(), de2.get(e6) || null;
      }
      function me(e6, t6, n6, r6) {
        var i6 = e6.length;
        n6 = Math.max(0, n6 == null ? 0 : +n6), r6 = Math.min(i6 - 1, r6 == null ? i6 - 1 : +r6);
        var a6 = [];
        return t6.paragraphs.forEach(function(i7) {
          var o6 = Math.max(n6, i7.start), s6 = Math.min(r6, i7.end);
          if (o6 < s6) {
            for (var l6 = t6.levels.slice(o6, s6 + 1), u5 = s6; u5 >= o6 && d5(e6[u5]) & c5; u5--) l6[u5] = i7.level;
            for (var f6 = i7.level, p5 = 1 / 0, m5 = 0; m5 < l6.length; m5++) {
              var h5 = l6[m5];
              h5 > f6 && (f6 = h5), h5 < p5 && (p5 = h5 | 1);
            }
            for (var g5 = f6; g5 >= p5; g5--) for (var _5 = 0; _5 < l6.length; _5++) if (l6[_5] >= g5) {
              for (var v5 = _5; _5 + 1 < l6.length && l6[_5 + 1] >= g5; ) _5++;
              _5 > v5 && a6.push([v5 + o6, _5 + o6]);
            }
          }
        }), a6;
      }
      function he2(e6, t6, n6, r6) {
        for (var i6 = me(e6, t6, n6, r6), a6 = [], o6 = 0; o6 < e6.length; o6++) a6[o6] = o6;
        return i6.forEach(function(e7) {
          for (var t7 = e7[0], n7 = e7[1], r7 = a6.slice(t7, n7 + 1), i7 = r7.length; i7--; ) a6[n7 - i7] = r7[i7];
        }), a6;
      }
      return e5.closingToOpeningBracket = y3, e5.getBidiCharType = d5, e5.getBidiCharTypeName = function(e6) {
        return r5[d5(e6)];
      }, e5.getCanonicalBracket = b3, e5.getEmbeddingLevels = function(e6, t6) {
        for (var n6 = 125, r6 = new Uint32Array(e6.length), l6 = 0; l6 < e6.length; l6++) r6[l6] = d5(e6[l6]);
        var u5 = /* @__PURE__ */ new Map();
        function f6(e7, t7) {
          var n7 = r6[e7];
          r6[e7] = t7, u5.set(n7, u5.get(n7) - 1), n7 & o5 && u5.set(o5, u5.get(o5) - 1), u5.set(t7, (u5.get(t7) || 0) + 1), t7 & o5 && u5.set(o5, (u5.get(o5) || 0) + 1);
        }
        for (var p5 = new Uint8Array(e6.length), m5 = /* @__PURE__ */ new Map(), h5 = [], g5 = null, _5 = 0; _5 < e6.length; _5++) g5 || h5.push(g5 = { start: _5, end: e6.length - 1, level: t6 === `rtl` ? 1 : t6 === `ltr` ? 0 : en2(_5, false) }), r6[_5] & D3 && (g5.end = _5, g5 = null);
        for (var ue3 = oe2 | ae | ie2 | re2 | i5 | M3 | se2 | D3, de3 = function(e7) {
          return e7 + (e7 & 1 ? 1 : 2);
        }, fe3 = function(e7) {
          return e7 + (e7 & 1 ? 2 : 1);
        }, pe3 = 0; pe3 < h5.length; pe3++) {
          g5 = h5[pe3];
          var me2 = [{ _level: g5.level, _override: 0, _isolate: 0 }], he3 = void 0, ge2 = 0, _e2 = 0, ve2 = 0;
          u5.clear();
          for (var ye = g5.start; ye <= g5.end; ye++) {
            var N3 = r6[ye];
            if (he3 = me2[me2.length - 1], u5.set(N3, (u5.get(N3) || 0) + 1), N3 & o5 && u5.set(o5, (u5.get(o5) || 0) + 1), N3 & ue3) {
              if (N3 & (oe2 | ae)) {
                p5[ye] = he3._level;
                var be2 = (N3 === oe2 ? fe3 : de3)(he3._level);
                be2 <= n6 && !ge2 && !_e2 ? me2.push({ _level: be2, _override: 0, _isolate: 0 }) : ge2 || _e2++;
              } else if (N3 & (ie2 | re2)) {
                p5[ye] = he3._level;
                var xe2 = (N3 === ie2 ? fe3 : de3)(he3._level);
                xe2 <= n6 && !ge2 && !_e2 ? me2.push({ _level: xe2, _override: N3 & ie2 ? S3 : x3, _isolate: 0 }) : ge2 || _e2++;
              } else if (N3 & i5) {
                N3 & le2 && (N3 = en2(ye + 1, true) === 1 ? ce2 : j3), p5[ye] = he3._level, he3._override && f6(ye, he3._override);
                var Se2 = (N3 === ce2 ? fe3 : de3)(he3._level);
                Se2 <= n6 && ge2 === 0 && _e2 === 0 ? (ve2++, me2.push({ _level: Se2, _override: 0, _isolate: 1, _isolInitIndex: ye })) : ge2++;
              } else if (N3 & M3) {
                if (ge2 > 0) ge2--;
                else if (ve2 > 0) {
                  for (_e2 = 0; !me2[me2.length - 1]._isolate; ) me2.pop();
                  var Ce2 = me2[me2.length - 1]._isolInitIndex;
                  Ce2 != null && (m5.set(Ce2, ye), m5.set(ye, Ce2)), me2.pop(), ve2--;
                }
                he3 = me2[me2.length - 1], p5[ye] = he3._level, he3._override && f6(ye, he3._override);
              } else N3 & se2 ? (ge2 === 0 && (_e2 > 0 ? _e2-- : !he3._isolate && me2.length > 1 && (me2.pop(), he3 = me2[me2.length - 1])), p5[ye] = he3._level) : N3 & D3 && (p5[ye] = g5.level);
            } else p5[ye] = he3._level, he3._override && N3 !== te2 && f6(ye, he3._override);
          }
          for (var we2 = [], Te2 = null, Ee2 = g5.start; Ee2 <= g5.end; Ee2++) {
            var De2 = r6[Ee2];
            if (!(De2 & s5)) {
              var Oe2 = p5[Ee2], ke2 = De2 & i5, Ae2 = De2 === M3;
              Te2 && Oe2 === Te2._level ? (Te2._end = Ee2, Te2._endsWithIsolInit = ke2) : we2.push(Te2 = { _start: Ee2, _end: Ee2, _level: Oe2, _startsWithPDI: Ae2, _endsWithIsolInit: ke2 });
            }
          }
          for (var je2 = [], Me2 = 0; Me2 < we2.length; Me2++) {
            var Ne2 = we2[Me2];
            if (!Ne2._startsWithPDI || Ne2._startsWithPDI && !m5.has(Ne2._start)) {
              for (var Pe2 = [Te2 = Ne2], Fe2 = void 0; Te2 && Te2._endsWithIsolInit && (Fe2 = m5.get(Te2._end)) != null; ) for (var Ie2 = Me2 + 1; Ie2 < we2.length; Ie2++) if (we2[Ie2]._start === Fe2) {
                Pe2.push(Te2 = we2[Ie2]);
                break;
              }
              for (var Le2 = [], Re2 = 0; Re2 < Pe2.length; Re2++) for (var ze2 = Pe2[Re2], Be2 = ze2._start; Be2 <= ze2._end; Be2++) Le2.push(Be2);
              for (var Ve2 = p5[Le2[0]], He2 = g5.level, Ue2 = Le2[0] - 1; Ue2 >= 0; Ue2--) if (!(r6[Ue2] & s5)) {
                He2 = p5[Ue2];
                break;
              }
              var We2 = Le2[Le2.length - 1], Ge2 = p5[We2], Ke2 = g5.level;
              if (!(r6[We2] & i5)) {
                for (var qe2 = We2 + 1; qe2 <= g5.end; qe2++) if (!(r6[qe2] & s5)) {
                  Ke2 = p5[qe2];
                  break;
                }
              }
              je2.push({ _seqIndices: Le2, _sosType: Math.max(He2, Ve2) % 2 ? S3 : x3, _eosType: Math.max(Ke2, Ge2) % 2 ? S3 : x3 });
            }
          }
          for (var Je2 = 0; Je2 < je2.length; Je2++) {
            var Ye2 = je2[Je2], P3 = Ye2._seqIndices, Xe2 = Ye2._sosType, Ze2 = Ye2._eosType, Qe2 = p5[P3[0]] & 1 ? S3 : x3;
            if (u5.get(A3)) for (var $e2 = 0; $e2 < P3.length; $e2++) {
              var F3 = P3[$e2];
              if (r6[F3] & A3) {
                for (var I3 = Xe2, L3 = $e2 - 1; L3 >= 0; L3--) if (!(r6[P3[L3]] & s5)) {
                  I3 = r6[P3[L3]];
                  break;
                }
                f6(F3, I3 & (i5 | M3) ? k3 : I3);
              }
            }
            if (u5.get(C3)) for (var et2 = 0; et2 < P3.length; et2++) {
              var tt2 = P3[et2];
              if (r6[tt2] & C3) for (var nt2 = et2 - 1; nt2 >= -1; nt2--) {
                var R3 = nt2 === -1 ? Xe2 : r6[P3[nt2]];
                if (R3 & a5) {
                  R3 === ne2 && f6(tt2, E3);
                  break;
                }
              }
            }
            if (u5.get(ne2)) for (var rt2 = 0; rt2 < P3.length; rt2++) {
              var it2 = P3[rt2];
              r6[it2] & ne2 && f6(it2, S3);
            }
            if (u5.get(w3) || u5.get(ee2)) for (var at2 = 1; at2 < P3.length - 1; at2++) {
              var ot2 = P3[at2];
              if (r6[ot2] & (w3 | ee2)) {
                for (var st2 = 0, ct2 = 0, lt2 = at2 - 1; lt2 >= 0 && (st2 = r6[P3[lt2]], st2 & s5); lt2--) ;
                for (var ut2 = at2 + 1; ut2 < P3.length && (ct2 = r6[P3[ut2]], ct2 & s5); ut2++) ;
                st2 === ct2 && (r6[ot2] === w3 ? st2 === C3 : st2 & (C3 | E3)) && f6(ot2, st2);
              }
            }
            if (u5.get(C3)) {
              for (var z3 = 0; z3 < P3.length; z3++) if (r6[P3[z3]] & C3) {
                for (var B3 = z3 - 1; B3 >= 0 && r6[P3[B3]] & (T3 | s5); B3--) f6(P3[B3], C3);
                for (z3++; z3 < P3.length && r6[P3[z3]] & (T3 | s5 | C3); z3++) r6[P3[z3]] !== C3 && f6(P3[z3], C3);
              }
            }
            if (u5.get(T3) || u5.get(w3) || u5.get(ee2)) for (var dt2 = 0; dt2 < P3.length; dt2++) {
              var ft2 = P3[dt2];
              if (r6[ft2] & (T3 | w3 | ee2)) {
                f6(ft2, k3);
                for (var pt2 = dt2 - 1; pt2 >= 0 && r6[P3[pt2]] & s5; pt2--) f6(P3[pt2], k3);
                for (var mt2 = dt2 + 1; mt2 < P3.length && r6[P3[mt2]] & s5; mt2++) f6(P3[mt2], k3);
              }
            }
            if (u5.get(C3)) for (var ht2 = 0, gt2 = Xe2; ht2 < P3.length; ht2++) {
              var _t2 = P3[ht2], vt2 = r6[_t2];
              vt2 & C3 ? gt2 === x3 && f6(_t2, x3) : vt2 & a5 && (gt2 = vt2);
            }
            if (u5.get(o5)) {
              for (var yt2 = S3 | C3 | E3, bt2 = yt2 | x3, xt2 = [], St2 = [], Ct2 = 0; Ct2 < P3.length; Ct2++) if (r6[P3[Ct2]] & o5) {
                var wt2 = e6[P3[Ct2]], Tt2 = void 0;
                if (v3(wt2) !== null) {
                  if (St2.length < 63) St2.push({ char: wt2, seqIndex: Ct2 });
                  else break;
                } else if ((Tt2 = y3(wt2)) !== null) for (var Et2 = St2.length - 1; Et2 >= 0; Et2--) {
                  var Dt2 = St2[Et2].char;
                  if (Dt2 === Tt2 || Dt2 === y3(b3(wt2)) || v3(b3(Dt2)) === wt2) {
                    xt2.push([St2[Et2].seqIndex, Ct2]), St2.length = Et2;
                    break;
                  }
                }
              }
              xt2.sort(function(e7, t7) {
                return e7[0] - t7[0];
              });
              for (var Ot2 = 0; Ot2 < xt2.length; Ot2++) {
                for (var kt2 = xt2[Ot2], At2 = kt2[0], jt2 = kt2[1], Mt2 = false, Nt2 = 0, Pt2 = At2 + 1; Pt2 < jt2; Pt2++) {
                  var Ft2 = P3[Pt2];
                  if (r6[Ft2] & bt2) {
                    Mt2 = true;
                    var It2 = r6[Ft2] & yt2 ? S3 : x3;
                    if (It2 === Qe2) {
                      Nt2 = It2;
                      break;
                    }
                  }
                }
                if (Mt2 && !Nt2) {
                  Nt2 = Xe2;
                  for (var Lt2 = At2 - 1; Lt2 >= 0; Lt2--) {
                    var Rt2 = P3[Lt2];
                    if (r6[Rt2] & bt2) {
                      var zt2 = r6[Rt2] & yt2 ? S3 : x3;
                      Nt2 = zt2 === Qe2 ? Qe2 : zt2;
                      break;
                    }
                  }
                }
                if (Nt2) {
                  if (r6[P3[At2]] = r6[P3[jt2]] = Nt2, Nt2 !== Qe2) {
                    for (var Bt2 = At2 + 1; Bt2 < P3.length; Bt2++) if (!(r6[P3[Bt2]] & s5)) {
                      d5(e6[P3[Bt2]]) & A3 && (r6[P3[Bt2]] = Nt2);
                      break;
                    }
                  }
                  if (Nt2 !== Qe2) {
                    for (var Vt2 = jt2 + 1; Vt2 < P3.length; Vt2++) if (!(r6[P3[Vt2]] & s5)) {
                      d5(e6[P3[Vt2]]) & A3 && (r6[P3[Vt2]] = Nt2);
                      break;
                    }
                  }
                }
              }
              for (var Ht2 = 0; Ht2 < P3.length; Ht2++) if (r6[P3[Ht2]] & o5) {
                for (var Ut2 = Ht2, Wt2 = Ht2, Gt2 = Xe2, Kt2 = Ht2 - 1; Kt2 >= 0; Kt2--) if (r6[P3[Kt2]] & s5) Ut2 = Kt2;
                else {
                  Gt2 = r6[P3[Kt2]] & yt2 ? S3 : x3;
                  break;
                }
                for (var qt2 = Ze2, Jt2 = Ht2 + 1; Jt2 < P3.length; Jt2++) if (r6[P3[Jt2]] & (o5 | s5)) Wt2 = Jt2;
                else {
                  qt2 = r6[P3[Jt2]] & yt2 ? S3 : x3;
                  break;
                }
                for (var Yt2 = Ut2; Yt2 <= Wt2; Yt2++) r6[P3[Yt2]] = Gt2 === qt2 ? Gt2 : Qe2;
                Ht2 = Wt2;
              }
            }
          }
          for (var Xt2 = g5.start; Xt2 <= g5.end; Xt2++) {
            var Zt2 = p5[Xt2], Qt2 = r6[Xt2];
            if (Zt2 & 1 ? Qt2 & (x3 | C3 | E3) && p5[Xt2]++ : Qt2 & S3 ? p5[Xt2]++ : Qt2 & (E3 | C3) && (p5[Xt2] += 2), Qt2 & s5 && (p5[Xt2] = Xt2 === 0 ? g5.level : p5[Xt2 - 1]), Xt2 === g5.end || d5(e6[Xt2]) & (O3 | D3)) for (var $t2 = Xt2; $t2 >= 0 && d5(e6[$t2]) & c5; $t2--) p5[$t2] = g5.level;
          }
        }
        return { levels: p5, paragraphs: h5 };
        function en2(t7, n7) {
          for (var a6 = t7; a6 < e6.length; a6++) {
            var o6 = r6[a6];
            if (o6 & (S3 | ne2)) return 1;
            if (o6 & (D3 | x3) || n7 && o6 === M3) return 0;
            if (o6 & i5) {
              var s6 = tn2(a6);
              a6 = s6 === -1 ? e6.length : s6;
            }
          }
          return 0;
        }
        function tn2(t7) {
          for (var n7 = 1, a6 = t7 + 1; a6 < e6.length; a6++) {
            var o6 = r6[a6];
            if (o6 & D3) break;
            if (o6 & M3) {
              if (--n7 === 0) return a6;
            } else o6 & i5 && n7++;
          }
          return -1;
        }
      }, e5.getMirroredCharacter = pe2, e5.getMirroredCharactersMap = function(e6, t6, n6, r6) {
        var i6 = e6.length;
        n6 = Math.max(0, n6 == null ? 0 : +n6), r6 = Math.min(i6 - 1, r6 == null ? i6 - 1 : +r6);
        for (var a6 = /* @__PURE__ */ new Map(), o6 = n6; o6 <= r6; o6++) if (t6[o6] & 1) {
          var s6 = pe2(e6[o6]);
          s6 !== null && a6.set(o6, s6);
        }
        return a6;
      }, e5.getReorderSegments = me, e5.getReorderedIndices = he2, e5.getReorderedString = function(e6, t6, n6, r6) {
        var i6 = he2(e6, t6, n6, r6), a6 = [].concat(e6);
        return i6.forEach(function(n7, r7) {
          a6[r7] = (t6.levels[n7] & 1 ? pe2(e6[n7]) : null) || e6[n7];
        }), a6.join(``);
      }, e5.openingToClosingBracket = v3, Object.defineProperty(e5, "__esModule", { value: true }), e5;
    })({});
  }
  const hg = mg(), gg = /[\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/, _g = /* @__PURE__ */ new Set([`WS`, `FSI`, `LRI`, `RLI`, `PDI`]), vg = /* @__PURE__ */ new Set([`S`, `B`]);
  function yg(e5, t5, n5, r5) {
    let i5 = [], a5 = n5;
    for (let o5 of Gh(e5.slice(n5, r5))) i5.push({ index: a5, text: o5, level: t5[a5] }), a5 += o5.length;
    return i5;
  }
  function bg(e5, t5) {
    let n5 = true;
    for (let r5 = e5.length - 1; r5 >= 0; r5--) {
      let i5 = hg.getBidiCharTypeName(e5[r5].text[0]);
      vg.has(i5) ? (e5[r5].level = t5, n5 = true) : n5 && _g.has(i5) ? e5[r5].level = t5 : n5 = false;
    }
  }
  function xg(e5, t5) {
    let n5 = t5, r5 = 1 / 0;
    for (let { level: t6 } of e5) t6 > n5 && (n5 = t6), (t6 | 1) < r5 && (r5 = t6 | 1);
    let i5 = e5.slice();
    for (let e6 = n5; e6 >= r5; e6--) for (let t6 = 0; t6 < i5.length; t6++) {
      if (i5[t6].level < e6) continue;
      let n6 = t6;
      for (; n6 + 1 < i5.length && i5[n6 + 1].level >= e6; ) n6++;
      for (let e7 = t6, r6 = n6; e7 < r6; e7++, r6--) [i5[e7], i5[r6]] = [i5[r6], i5[e7]];
      t6 = n6;
    }
    return i5;
  }
  function Sg(e5) {
    return e5.level % 2 == 0 ? e5.text : hg.getMirroredCharacter(e5.text) ?? e5.text;
  }
  function Cg(e5, t5) {
    return e5.find((e6) => t5 >= e6.start && t5 <= e6.end)?.level ?? 0;
  }
  function wg(e5, t5, n5, r5, i5) {
    let a5 = yg(e5, t5, r5, i5);
    bg(a5, n5);
    let o5 = ``, s5 = [];
    for (let e6 of xg(a5, n5)) {
      if (gg.test(e6.text)) continue;
      let t6 = Sg(e6);
      o5 += t6, s5.push(...Array(t6.length).fill(e6.index));
    }
    return { text: o5, sourceIndices: s5 };
  }
  function Tg(e5, t5) {
    let n5 = t5.filter((t6) => t6 > 0 && t6 < e5.length), r5 = [.../* @__PURE__ */ new Set([0, ...n5, e5.length])].sort((e6, t6) => e6 - t6), i5 = [];
    for (let e6 = 0; e6 + 1 < r5.length; e6++) i5.push([r5[e6], r5[e6 + 1]]);
    return i5;
  }
  function Eg(e5, t5) {
    let { levels: n5, paragraphs: r5 } = hg.getEmbeddingLevels(e5);
    return Tg(e5, t5.concat(r5.map((e6) => e6.start))).map(([t6, i5]) => wg(e5, n5, Cg(r5, t6), t6, i5));
  }
  function Dg(e5, t5) {
    return Eg(e5, t5).map((e6) => e6.text);
  }
  function Og(e5, t5, n5) {
    return Eg(e5, n5).map((e6) => [e6.text, e6.sourceIndices.map((e7) => t5[e7] ?? 0)]);
  }
  const kg = 4294967296, Ag = 1 / kg, jg = new TextDecoder();
  var Mg = class {
    constructor(e5) {
      this.buf = ArrayBuffer.isView(e5) ? e5 : new Uint8Array(e5), this.dataView = new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.pos = 0, this.type = 0, this._valueStart = -1, this.length = this.buf.length;
    }
    readFields(e5, t5, n5 = this.length) {
      let r5;
      for (; r5 = this.nextField(n5); ) e5(r5, t5, this);
      return t5;
    }
    readMessage(e5, t5) {
      return this.readFields(e5, t5, this.readVarint() + this.pos);
    }
    readFixed32() {
      let e5 = this.dataView.getUint32(this.pos, true);
      return this.pos += 4, e5;
    }
    readSFixed32() {
      let e5 = this.dataView.getInt32(this.pos, true);
      return this.pos += 4, e5;
    }
    readFixed64() {
      let e5 = this.dataView.getUint32(this.pos, true) + this.dataView.getUint32(this.pos + 4, true) * kg;
      return this.pos += 8, e5;
    }
    readSFixed64() {
      let e5 = this.dataView.getUint32(this.pos, true) + this.dataView.getInt32(this.pos + 4, true) * kg;
      return this.pos += 8, e5;
    }
    readFloat() {
      let e5 = this.dataView.getFloat32(this.pos, true);
      return this.pos += 4, e5;
    }
    readDouble() {
      let e5 = this.dataView.getFloat64(this.pos, true);
      return this.pos += 8, e5;
    }
    readVarint(e5) {
      let t5 = this.buf, n5 = t5[this.pos++];
      if (n5 < 128) return n5;
      let r5 = n5 & 127, i5;
      return i5 = t5[this.pos++], r5 |= (i5 & 127) << 7, i5 < 128 || (i5 = t5[this.pos++], r5 |= (i5 & 127) << 14, i5 < 128) || (i5 = t5[this.pos++], r5 |= (i5 & 127) << 21, i5 < 128) ? r5 : (i5 = t5[this.pos], r5 |= (i5 & 15) << 28, Pg(r5, e5, this));
    }
    readSVarint() {
      let e5 = this.readVarint();
      return e5 < 4294967296 ? e5 >>> 1 ^ -(e5 & 1) : e5 % 2 == 1 ? (e5 + 1) / -2 : e5 / 2;
    }
    readBoolean() {
      return !!this.readVarint();
    }
    readString() {
      let e5 = this.readVarint() + this.pos, t5 = this.pos;
      return this.pos = e5, e5 - t5 >= (this.buf[t5] < 128 ? 12 : 32) ? jg.decode(this.buf.subarray(t5, e5)) : Yg(this.buf, t5, e5);
    }
    readBytes() {
      let e5 = this.readVarint() + this.pos, t5 = this.buf.subarray(this.pos, e5);
      return this.pos = e5, t5;
    }
    readPackedVarint(e5 = [], t5) {
      let n5 = this.readPackedEnd(), r5 = this.buf, i5 = this.pos;
      for (; i5 < n5; ) {
        let n6 = r5[i5];
        if (n6 < 128) {
          e5.push(n6), i5++;
          continue;
        }
        let a5 = r5[i5 + 1];
        a5 < 128 ? (e5.push(n6 & 127 | a5 << 7), i5 += 2) : (this.pos = i5, e5.push(this.readVarint(t5)), i5 = this.pos);
      }
      return this.pos = i5, e5;
    }
    readPackedSVarint(e5 = []) {
      let t5 = this.readPackedEnd();
      for (; this.pos < t5; ) e5.push(this.readSVarint());
      return e5;
    }
    readPackedBoolean(e5 = []) {
      let t5 = this.readPackedEnd();
      for (; this.pos < t5; ) e5.push(this.readBoolean());
      return e5;
    }
    readPackedFloat(e5 = []) {
      let t5 = this.readPackedEnd();
      for (; this.pos < t5; ) e5.push(this.readFloat());
      return e5;
    }
    readPackedDouble(e5 = []) {
      let t5 = this.readPackedEnd();
      for (; this.pos < t5; ) e5.push(this.readDouble());
      return e5;
    }
    readPackedFixed32(e5 = []) {
      let t5 = this.readPackedEnd();
      for (; this.pos < t5; ) e5.push(this.readFixed32());
      return e5;
    }
    readPackedSFixed32(e5 = []) {
      let t5 = this.readPackedEnd();
      for (; this.pos < t5; ) e5.push(this.readSFixed32());
      return e5;
    }
    readPackedFixed64(e5 = []) {
      let t5 = this.readPackedEnd();
      for (; this.pos < t5; ) e5.push(this.readFixed64());
      return e5;
    }
    readPackedSFixed64(e5 = []) {
      let t5 = this.readPackedEnd();
      for (; this.pos < t5; ) e5.push(this.readSFixed64());
      return e5;
    }
    readPackedEnd() {
      return this.type === 2 ? this.readVarint() + this.pos : this.pos + 1;
    }
    nextField(e5 = this.length) {
      if (this.pos === this._valueStart && this.skip(this.type), this.pos >= e5) return 0;
      let t5 = this.readVarint();
      return this.type = t5 & 7, this._valueStart = this.pos, t5 >>> 3;
    }
    skip(e5) {
      let t5 = e5 & 7;
      if (t5 === 0) for (; this.buf[this.pos++] > 127; ) ;
      else if (t5 === 2) this.pos = this.readVarint() + this.pos;
      else if (t5 === 5) this.pos += 4;
      else if (t5 === 1) this.pos += 8;
      else throw Error(`Unimplemented type: ${t5}`);
    }
  }, Ng = class {
    constructor(e5 = /* @__PURE__ */ new Uint8Array(16)) {
      this.buf = ArrayBuffer.isView(e5) ? e5 : new Uint8Array(e5), this.dataView = new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.pos = 0, this.length = this.buf.length;
    }
    writeTag(e5, t5) {
      this.writeVarint(e5 << 3 | t5);
    }
    realloc(e5) {
      let t5 = this.length || 16;
      for (; t5 < this.pos + e5; ) t5 *= 2;
      if (t5 !== this.length) {
        let e6 = new Uint8Array(t5);
        e6.set(this.buf), this.buf = e6, this.dataView = new DataView(e6.buffer), this.length = t5;
      }
    }
    finish() {
      return this.length = this.pos, this.pos = 0, this.buf.subarray(0, this.length);
    }
    writeFixed32(e5) {
      this.realloc(4), this.dataView.setInt32(this.pos, e5, true), this.pos += 4;
    }
    writeSFixed32(e5) {
      this.realloc(4), this.dataView.setInt32(this.pos, e5, true), this.pos += 4;
    }
    writeFixed64(e5) {
      this.realloc(8), this.dataView.setInt32(this.pos, e5 & -1, true), this.dataView.setInt32(this.pos + 4, Math.floor(e5 * Ag), true), this.pos += 8;
    }
    writeSFixed64(e5) {
      this.realloc(8), this.dataView.setInt32(this.pos, e5 & -1, true), this.dataView.setInt32(this.pos + 4, Math.floor(e5 * Ag), true), this.pos += 8;
    }
    writeVarint(e5) {
      if (e5 = +e5 || 0, e5 >= 0 && e5 < 128) this.pos >= this.length && this.realloc(1), this.buf[this.pos++] = e5;
      else if (e5 > 268435455 || e5 < 0) Ig(e5, this);
      else {
        for (this.realloc(4); e5 > 127; ) this.buf[this.pos++] = e5 & 127 | 128, e5 >>>= 7;
        this.buf[this.pos++] = e5;
      }
    }
    writeSVarint(e5) {
      this.writeVarint(e5 < 0 ? -e5 * 2 - 1 : e5 * 2);
    }
    writeBoolean(e5) {
      this.writeVarint(+e5);
    }
    writeString(e5) {
      e5 = String(e5), this.realloc(e5.length * 4), this.pos++;
      let t5 = this.pos;
      this.pos = Xg(this.buf, e5, this.pos);
      let n5 = this.pos - t5;
      n5 >= 128 && zg(t5, n5, this), this.pos = t5 - 1, this.writeVarint(n5), this.pos += n5;
    }
    writeFloat(e5) {
      this.realloc(4), this.dataView.setFloat32(this.pos, e5, true), this.pos += 4;
    }
    writeDouble(e5) {
      this.realloc(8), this.dataView.setFloat64(this.pos, e5, true), this.pos += 8;
    }
    writeBytes(e5) {
      let t5 = e5.length;
      this.writeVarint(t5), this.realloc(t5), this.buf.set(e5, this.pos), this.pos += t5;
    }
    writeRawMessage(e5, t5) {
      this.pos++;
      let n5 = this.pos;
      e5(t5, this);
      let r5 = this.pos - n5;
      r5 >= 128 && zg(n5, r5, this), this.pos = n5 - 1, this.writeVarint(r5), this.pos += r5;
    }
    writeMessage(e5, t5, n5) {
      this.writeTag(e5, 2), this.writeRawMessage(t5, n5);
    }
    writePackedVarint(e5, t5) {
      t5.length && this.writeMessage(e5, Bg, t5);
    }
    writePackedSVarint(e5, t5) {
      t5.length && this.writeMessage(e5, Vg, t5);
    }
    writePackedBoolean(e5, t5) {
      t5.length && this.writeMessage(e5, Wg, t5);
    }
    writePackedFloat(e5, t5) {
      t5.length && this.writeMessage(e5, Hg, t5);
    }
    writePackedDouble(e5, t5) {
      t5.length && this.writeMessage(e5, Ug, t5);
    }
    writePackedFixed32(e5, t5) {
      t5.length && this.writeMessage(e5, Gg, t5);
    }
    writePackedSFixed32(e5, t5) {
      t5.length && this.writeMessage(e5, Kg, t5);
    }
    writePackedFixed64(e5, t5) {
      t5.length && this.writeMessage(e5, qg, t5);
    }
    writePackedSFixed64(e5, t5) {
      t5.length && this.writeMessage(e5, Jg, t5);
    }
    writeBytesField(e5, t5) {
      this.writeTag(e5, 2), this.writeBytes(t5);
    }
    writeFixed32Field(e5, t5) {
      this.writeTag(e5, 5), this.writeFixed32(t5);
    }
    writeSFixed32Field(e5, t5) {
      this.writeTag(e5, 5), this.writeSFixed32(t5);
    }
    writeFixed64Field(e5, t5) {
      this.writeTag(e5, 1), this.writeFixed64(t5);
    }
    writeSFixed64Field(e5, t5) {
      this.writeTag(e5, 1), this.writeSFixed64(t5);
    }
    writeVarintField(e5, t5) {
      this.writeTag(e5, 0), this.writeVarint(t5);
    }
    writeSVarintField(e5, t5) {
      this.writeTag(e5, 0), this.writeSVarint(t5);
    }
    writeStringField(e5, t5) {
      this.writeTag(e5, 2), this.writeString(t5);
    }
    writeFloatField(e5, t5) {
      this.writeTag(e5, 5), this.writeFloat(t5);
    }
    writeDoubleField(e5, t5) {
      this.writeTag(e5, 1), this.writeDouble(t5);
    }
    writeBooleanField(e5, t5) {
      this.writeVarintField(e5, +t5);
    }
  };
  function Pg(e5, t5, n5) {
    let r5 = n5.buf, i5, a5;
    if (a5 = r5[n5.pos++], i5 = (a5 & 112) >> 4, a5 < 128 || (a5 = r5[n5.pos++], i5 |= (a5 & 127) << 3, a5 < 128) || (a5 = r5[n5.pos++], i5 |= (a5 & 127) << 10, a5 < 128) || (a5 = r5[n5.pos++], i5 |= (a5 & 127) << 17, a5 < 128) || (a5 = r5[n5.pos++], i5 |= (a5 & 127) << 24, a5 < 128) || (a5 = r5[n5.pos++], i5 |= (a5 & 1) << 31, a5 < 128)) return Fg(e5, i5, t5);
    throw Error(`Expected varint not more than 10 bytes`);
  }
  function Fg(e5, t5, n5) {
    return n5 ? t5 * 4294967296 + (e5 >>> 0) : (t5 >>> 0) * 4294967296 + (e5 >>> 0);
  }
  function Ig(e5, t5) {
    let n5, r5;
    if (e5 >= 0 ? (n5 = e5 % 4294967296 | 0, r5 = e5 / 4294967296 | 0) : (n5 = ~(-e5 % 4294967296), r5 = ~(-e5 / 4294967296), n5 ^ 4294967295 ? n5 = n5 + 1 | 0 : (n5 = 0, r5 = r5 + 1 | 0)), e5 >= 18446744073709552e3 || e5 < -18446744073709552e3) throw Error(`Given varint doesn't fit into 10 bytes`);
    t5.realloc(10), Lg(n5, r5, t5), Rg(r5, t5);
  }
  function Lg(e5, t5, n5) {
    n5.buf[n5.pos++] = e5 & 127 | 128, e5 >>>= 7, n5.buf[n5.pos++] = e5 & 127 | 128, e5 >>>= 7, n5.buf[n5.pos++] = e5 & 127 | 128, e5 >>>= 7, n5.buf[n5.pos++] = e5 & 127 | 128, e5 >>>= 7, n5.buf[n5.pos] = e5 & 127;
  }
  function Rg(e5, t5) {
    let n5 = (e5 & 7) << 4;
    t5.buf[t5.pos++] |= n5 | ((e5 >>>= 3) ? 128 : 0), e5 && (t5.buf[t5.pos++] = e5 & 127 | ((e5 >>>= 7) ? 128 : 0), e5 && (t5.buf[t5.pos++] = e5 & 127 | ((e5 >>>= 7) ? 128 : 0), e5 && (t5.buf[t5.pos++] = e5 & 127 | ((e5 >>>= 7) ? 128 : 0), e5 && (t5.buf[t5.pos++] = e5 & 127 | ((e5 >>>= 7) ? 128 : 0), e5 && (t5.buf[t5.pos++] = e5 & 127)))));
  }
  function zg(e5, t5, n5) {
    let r5 = t5 <= 16383 ? 1 : t5 <= 2097151 ? 2 : t5 <= 268435455 ? 3 : 4;
    n5.realloc(r5), n5.buf.copyWithin(e5 + r5, e5, n5.pos);
  }
  function Bg(e5, t5) {
    let n5 = e5.length, r5 = t5.buf, i5 = t5.pos, a5 = t5.length;
    for (let o5 = 0; o5 < n5; o5++) {
      let n6 = e5[o5];
      if (n6 < 0 || i5 + 10 > a5) t5.pos = i5, t5.writeVarint(n6), r5 = t5.buf, i5 = t5.pos, a5 = t5.length;
      else {
        for (; n6 > 127; ) r5[i5++] = n6 % 128 | 128, n6 = Math.floor(n6 / 128);
        r5[i5++] = n6;
      }
    }
    t5.pos = i5;
  }
  function Vg(e5, t5) {
    for (let n5 = 0; n5 < e5.length; n5++) t5.writeSVarint(e5[n5]);
  }
  function Hg(e5, t5) {
    for (let n5 = 0; n5 < e5.length; n5++) t5.writeFloat(e5[n5]);
  }
  function Ug(e5, t5) {
    for (let n5 = 0; n5 < e5.length; n5++) t5.writeDouble(e5[n5]);
  }
  function Wg(e5, t5) {
    for (let n5 = 0; n5 < e5.length; n5++) t5.writeBoolean(e5[n5]);
  }
  function Gg(e5, t5) {
    for (let n5 = 0; n5 < e5.length; n5++) t5.writeFixed32(e5[n5]);
  }
  function Kg(e5, t5) {
    for (let n5 = 0; n5 < e5.length; n5++) t5.writeSFixed32(e5[n5]);
  }
  function qg(e5, t5) {
    for (let n5 = 0; n5 < e5.length; n5++) t5.writeFixed64(e5[n5]);
  }
  function Jg(e5, t5) {
    for (let n5 = 0; n5 < e5.length; n5++) t5.writeSFixed64(e5[n5]);
  }
  function Yg(e5, t5, n5) {
    let r5 = ``;
    for (let i5 = t5; i5 < n5; i5++) {
      let a5 = e5[i5];
      if (a5 > 127) {
        let r6 = e5[i5 + 1] ^ 128, o5 = e5[i5 + 2] ^ 128;
        if (a5 >= 194 && a5 < 224 && r6 < 64 && i5 + 1 < n5) a5 = (a5 & 31) << 6 | r6, i5++;
        else if ((a5 & 240) == 224 && r6 < 64 && o5 < 64 && i5 + 2 < n5 && (a5 = (a5 & 15) << 12 | r6 << 6 | o5) >= 2048 && (a5 < 55296 || a5 > 57343)) i5 += 2;
        else return jg.decode(e5.subarray(t5, n5));
      }
      r5 += String.fromCharCode(a5);
    }
    return r5;
  }
  function Xg(e5, t5, n5) {
    for (let r5 = 0; r5 < t5.length; r5++) {
      let i5 = t5.charCodeAt(r5);
      if (i5 >= 128) return Zg(e5, t5, n5, r5);
      e5[n5++] = i5;
    }
    return n5;
  }
  function Zg(e5, t5, n5, r5) {
    let i5;
    for (let a5; r5 < t5.length; r5++) {
      if (a5 = t5.charCodeAt(r5), a5 > 55295 && a5 < 57344) {
        if (i5) {
          if (a5 < 56320) {
            e5[n5++] = 239, e5[n5++] = 191, e5[n5++] = 189, i5 = a5;
            continue;
          }
          a5 = (i5 - 55296 << 10 | a5 - 56320) + 65536, i5 = null;
        } else {
          a5 > 56319 ? (e5[n5++] = 239, e5[n5++] = 191, e5[n5++] = 189) : i5 = a5;
          continue;
        }
      } else i5 &&= (e5[n5++] = 239, e5[n5++] = 191, e5[n5++] = 189, null);
      a5 < 128 ? e5[n5++] = a5 : (a5 < 2048 ? e5[n5++] = a5 >> 6 | 192 : (a5 < 65536 ? e5[n5++] = a5 >> 12 | 224 : (e5[n5++] = a5 >> 18 | 240, e5[n5++] = a5 >> 12 & 63 | 128), e5[n5++] = a5 >> 6 & 63 | 128), e5[n5++] = a5 & 63 | 128);
    }
    return i5 && (e5[n5++] = 239, e5[n5++] = 191, e5[n5++] = 189), n5;
  }
  function Qg(e5) {
    return typeof e5?.renderWithWebGL == `function`;
  }
  function $g(e5) {
    let t5 = 0, n5 = 0;
    for (let r6 of e5) t5 += r6.w * r6.h, n5 = Math.max(n5, r6.w);
    e5.sort((e6, t6) => t6.h - e6.h);
    let r5 = [{ x: 0, y: 0, w: Math.max(Math.ceil(Math.sqrt(t5 / 0.95)), n5), h: 1 / 0 }], i5 = 0, a5 = 0;
    for (let t6 of e5) for (let e6 = r5.length - 1; e6 >= 0; e6--) {
      let n6 = r5[e6];
      if (!(t6.w > n6.w || t6.h > n6.h)) {
        if (t6.x = n6.x, t6.y = n6.y, a5 = Math.max(a5, t6.y + t6.h), i5 = Math.max(i5, t6.x + t6.w), t6.w === n6.w && t6.h === n6.h) {
          let t7 = r5.pop();
          t7 && e6 < r5.length && (r5[e6] = t7);
        } else t6.h === n6.h ? (n6.x += t6.w, n6.w -= t6.w) : t6.w === n6.w ? (n6.y += t6.h, n6.h -= t6.h) : (r5.push({ x: n6.x + t6.w, y: n6.y, w: n6.w - t6.w, h: t6.h }), n6.y += t6.h, n6.h -= t6.h);
        break;
      }
    }
    return { w: i5, h: a5, fill: t5 / (i5 * a5) || 0 };
  }
  var e_ = class {
    constructor(e5, { pixelRatio: t5, version: n5, isWebGLImage: r5 = false, stretchX: i5, stretchY: a5, content: o5, textFitWidth: s5, textFitHeight: c5 }) {
      this.paddedRect = e5, this.pixelRatio = t5, this.stretchX = i5, this.stretchY = a5, this.content = o5, this.version = n5, this.needsFirstWebGLRender = r5, this.textFitWidth = s5, this.textFitHeight = c5;
    }
    get tl() {
      return [this.paddedRect.x + 1, this.paddedRect.y + 1];
    }
    get br() {
      return [this.paddedRect.x + this.paddedRect.w - 1, this.paddedRect.y + this.paddedRect.h - 1];
    }
    get tlbr() {
      return this.tl.concat(this.br);
    }
    get displaySize() {
      return [(this.paddedRect.w - 2) / this.pixelRatio, (this.paddedRect.h - 2) / this.pixelRatio];
    }
  }, t_ = class {
    constructor(e5, t5) {
      let n5 = {}, r5 = {};
      this.haveRenderCallbacks = [], this.patchedUpdateVersion = -1;
      let i5 = [];
      this.addImages(e5, n5, i5), this.addImages(t5, r5, i5);
      let { w: a5, h: o5 } = $g(i5), s5 = new tp({ width: a5 || 1, height: o5 || 1 });
      for (let t6 in e5) {
        let r6 = e5[t6];
        if (r6.isWebGLImage) continue;
        let i6 = n5[t6].paddedRect;
        tp.copy(r6.data, s5, { x: 0, y: 0 }, { x: i6.x + 1, y: i6.y + 1 }, r6.data);
      }
      for (let e6 in t5) {
        let n6 = t5[e6], i6 = r5[e6].paddedRect, a6 = i6.x + 1, o6 = i6.y + 1, c5 = n6.data.width, l5 = n6.data.height;
        tp.copy(n6.data, s5, { x: 0, y: 0 }, { x: a6, y: o6 }, n6.data), tp.copy(n6.data, s5, { x: 0, y: l5 - 1 }, { x: a6, y: o6 - 1 }, { width: c5, height: 1 }), tp.copy(n6.data, s5, { x: 0, y: 0 }, { x: a6, y: o6 + l5 }, { width: c5, height: 1 }), tp.copy(n6.data, s5, { x: c5 - 1, y: 0 }, { x: a6 - 1, y: o6 }, { width: 1, height: l5 }), tp.copy(n6.data, s5, { x: 0, y: 0 }, { x: a6 + c5, y: o6 }, { width: 1, height: l5 });
      }
      this.image = s5, this.iconPositions = n5, this.patternPositions = r5;
    }
    addImages(e5, t5, n5) {
      for (let r5 in e5) {
        let i5 = e5[r5], a5 = { x: 0, y: 0, w: i5.data.width + 2, h: i5.data.height + 2 };
        n5.push(a5), t5[r5] = new e_(a5, i5), i5.hasRenderCallback && this.haveRenderCallbacks.push(r5);
      }
    }
    patchUpdatedImages(e5, t5) {
      if (e5.dispatchRenderCallbacks(this.haveRenderCallbacks), this.patchedUpdateVersion !== e5.updateVersion) {
        this.patchedUpdateVersion = e5.updateVersion;
        for (let n5 in this.iconPositions) this.patchUpdatedImage(this.iconPositions[n5], e5.getImage(n5), t5);
        for (let n5 in this.patternPositions) this.patchUpdatedImage(this.patternPositions[n5], e5.getImage(n5), t5);
      }
    }
    patchUpdatedImage(e5, t5, n5) {
      if (!e5 || !t5 || !e5.needsFirstWebGLRender && e5.version === t5.version) return;
      e5.needsFirstWebGLRender = false, e5.version = t5.version;
      let [r5, i5] = e5.tl, a5 = t5.userImage?.data;
      if (!Qg(a5)) {
        n5.update(t5.data, void 0, { x: r5, y: i5 });
        return;
      }
      let { width: o5, height: s5 } = t5.data;
      n5.context.setCustomLayerDefaults(), a5.renderWithWebGL({ gl: n5.context.gl, texture: n5.texture, x: r5, y: i5, width: o5, height: s5 }), n5.context.setDirty();
    }
  };
  H(`ImagePosition`, e_), H(`ImageAtlas`, t_);
  var n_ = /* @__PURE__ */ (function(e5) {
    return e5[e5.none = 0] = `none`, e5[e5.horizontal = 1] = `horizontal`, e5[e5.vertical = 2] = `vertical`, e5[e5.horizontalOnly = 3] = `horizontalOnly`, e5;
  })(n_ || {});
  function r_(e5) {
    for (let t5 of e5) if (t5.positionedGlyphs.length !== 0) return false;
    return true;
  }
  function i_(e5, t5) {
    let n5 = [], r5 = 0;
    for (let i5 of t5) n5.push(e5.substring(r5, i5)), r5 = i5;
    return r5 < e5.length() && n5.push(e5.substring(r5, e5.length())), n5;
  }
  const a_ = new RegExp("^\\p{gc=M}$", "u");
  function o_(e5) {
    let t5 = [], n5 = 0;
    for (; n5 < e5.length; ) {
      if (!a_.test(e5[n5])) {
        t5.push(n5), n5++;
        continue;
      }
      let r5 = n5;
      for (; r5 < e5.length && a_.test(e5[r5]); ) r5++;
      let i5 = e5[r5];
      if (i5 !== void 0 && tg(i5.codePointAt(0))) {
        t5.push(r5);
        for (let e6 = r5 - 1; e6 >= n5; e6--) t5.push(e6);
        n5 = r5 + 1;
      } else {
        for (let e6 = n5; e6 < r5; e6++) t5.push(e6);
        n5 = r5;
      }
    }
    return t5;
  }
  function s_(e5) {
    let t5 = [], n5 = 0;
    for (let r5 of e5.graphemes()) t5.push(...Array(r5.length).fill(e5.sectionIndex[n5])), n5++;
    return t5;
  }
  function c_(e5, t5) {
    let n5 = t5.map((t6) => e5.toCodeUnitIndex(t6)), r5 = ch.isParsed() ? ch : null;
    if (e5.sections.length === 1) return r5 ? r5.processBidirectionalText(e5.toString(), n5).map((t6) => d_(t6, e5.sections, [...t6].map(() => 0))) : Dg(e5.toString(), n5).map((t6) => l_([...t6], e5.sections, [...t6].map(() => 0)));
    let i5 = s_(e5);
    return r5 ? r5.processStyledBidirectionalText(e5.text, i5, n5).map(([t6, n6]) => d_(t6, e5.sections, n6)) : Og(e5.text, i5, n5).map(([t6, n6]) => {
      let r6 = [...t6];
      return l_(r6, e5.sections, u_(r6).map((e6) => n6[e6] ?? 0));
    });
  }
  function l_(e5, t5, n5) {
    let r5 = new pg(e5.join(``), t5, []), i5 = 0;
    for (let e6 of r5.graphemes()) r5.sectionIndex.push(n5[i5] ?? 0), i5 += [...e6].length;
    return r5;
  }
  function u_(e5) {
    let t5 = [], n5 = 0;
    for (let r5 of e5) t5.push(n5), n5 += r5.length;
    return t5;
  }
  function d_(e5, t5, n5) {
    let r5 = [...e5], i5 = u_(r5), a5 = o_(r5);
    return l_(a5.map((e6) => r5[e6]), t5, a5.map((e6) => n5[i5[e6]] ?? 0));
  }
  function f_(e5, t5, n5, r5, i5, a5, o5, s5, c5, l5, u, d5, f5, p3, m3) {
    let h3 = pg.fromFeature(e5, i5, d5 === 2, t5), g3 = h3.determineLineBreaks(l5, a5, t5, r5, p3), _3 = ng(h3.text) ? c_(h3, g3) : i_(h3, g3), v3 = [], y3 = { positionedLines: v3, text: h3.toString(), top: u[1], bottom: u[1], left: u[0], right: u[0], writingMode: d5, iconsInText: false, verticalizable: false };
    return E_(y3, t5, n5, r5, _3, o5, s5, c5, d5, l5, f5, m3), !r_(v3) && y3;
  }
  function p_(e5) {
    let t5 = 0.5, n5 = 0.5;
    switch (e5) {
      case `right`:
      case `top-right`:
      case `bottom-right`:
        t5 = 1;
        break;
      case `left`:
      case `top-left`:
      case `bottom-left`:
        t5 = 0;
    }
    switch (e5) {
      case `bottom`:
      case `bottom-right`:
      case `bottom-left`:
        n5 = 1;
        break;
      case `top`:
      case `top-right`:
      case `top-left`:
        n5 = 0;
    }
    return { horizontalAlign: t5, verticalAlign: n5 };
  }
  function m_(e5, t5, n5) {
    let r5 = t5.getMaxScale() * 24, { maxImageWidth: i5, maxImageHeight: a5 } = t5.getMaxImageSize(e5), o5 = Math.max(r5, a5 * n5);
    return { verticalLineContentWidth: Math.max(r5, i5 * n5), horizontalLineContentHeight: o5 };
  }
  function h_(e5) {
    switch (e5) {
      case `top`:
        return 0;
      case `center`:
        return 0.5;
      default:
        return 1;
    }
  }
  function g_(e5, t5) {
    return e5?.rect ? e5 : t5 ? { rect: null, metrics: t5.metrics } : null;
  }
  function __(e5, t5, n5) {
    return !(e5 === 1 || !t5 && !fh(n5) || t5 && (Jh(n5) || eg(n5)));
  }
  function v_(e5) {
    return new RegExp("\\p{Nd}", "u").test(String.fromCodePoint(e5));
  }
  function y_(e5) {
    return new RegExp("\\p{Lu}", "u").test(String.fromCodePoint(e5));
  }
  function b_(e5) {
    let t5 = e5.some(v_) && e5.every((e6) => v_(e6) || Yh(e6)), n5 = e5.length <= 3 && e5.every((e6) => y_(e6) || v_(e6));
    return t5 || n5;
  }
  function x_(e5) {
    return (v_(e5) || y_(e5)) && !eg(e5);
  }
  function S_(e5, t5) {
    return t5 ? __(2, true, e5) : !$h(e5) || x_(e5) || Yh(e5);
  }
  function C_(e5, t5, n5) {
    let r5 = false;
    for (let i5 = 0; i5 < e5.length; i5++) {
      if (t5[i5]) continue;
      let a5 = rg[e5[i5]];
      if (a5 && (i5 === 0 || t5[i5 - 1]) && (i5 === e5.length - 1 || t5[i5 + 1])) {
        if (t5[i5] = true, n5[i5]) continue;
        e5[i5] = a5, r5 = true;
      }
    }
    return r5;
  }
  function w_(e5, t5, n5) {
    for (; t5 >= 0 && t5 < e5.length && Jh(e5[t5]); ) t5 += n5;
    let r5 = [];
    for (; t5 >= 0 && t5 < e5.length && !fh(e5[t5]) && !Jh(e5[t5]); ) r5.push(e5[t5]), t5 += n5;
    return !b_(r5) && !r5.every(Yh) && r5.some($h);
  }
  function T_(e5, t5) {
    let n5 = e5.graphemes().slice(), r5 = n5.map((e6) => e6.codePointAt(0)), i5 = n5.map((n6, r6) => {
      let i6 = e5.getSection(r6);
      return `fontStack` in i6 && !!t5[i6.fontStack]?.vertical?.[n6];
    }), a5 = r5.map(fh), o5 = (t6) => !a5[t6] && !Jh(r5[t6]) && !(`imageName` in e5.getSection(t6));
    for (let e6 = 0; e6 < r5.length; e6++) {
      if (!o5(e6)) continue;
      let t6 = e6;
      for (; t6 + 1 < r5.length && o5(t6 + 1); ) t6++;
      let n6 = r5.slice(e6, t6 + 1), s5 = b_(n6), c5 = n6.every(Yh), l5 = c5 && (w_(r5, e6 - 1, -1) || w_(r5, t6 + 1, 1)), u = !s5 && n6.some($h);
      for (let n7 = e6; n7 <= t6; n7++) a5[n7] = s5 && x_(r5[n7]) || i5[n7] && !l5 && (c5 || !u && !$h(r5[n7]));
      e6 = t6;
    }
    if (i5.some((e6, t6) => e6 && !a5[t6])) {
      let n6 = e5.text;
      if (e5.verticalizePunctuation(t5, a5), e5.text !== n6) return T_(e5, t5);
    }
    return C_(n5, a5, i5) && (e5.text = n5.join(``), e5.cachedGraphemes = n5), a5;
  }
  function E_(e5, t5, n5, r5, i5, a5, o5, s5, c5, l5, u, d5) {
    let f5 = 0, p3 = 0, m3 = 0, h3 = 0, g3 = s5 === `right` ? 1 : s5 === `left` ? 0 : 0.5, _3 = 24 / d5, v3 = 0;
    for (let o6 of i5) {
      o6.trim();
      let i6 = o6.getMaxScale(), s6 = { positionedGlyphs: [], lineOffset: 0 };
      e5.positionedLines[v3] = s6;
      let d6 = s6.positionedGlyphs, y5 = 0;
      if (!o6.length()) {
        p3 += a5, ++v3;
        continue;
      }
      let b5 = m_(r5, o6, _3), x3 = c5 === 2 && !u ? T_(o6, t5) : null, S3 = o6.graphemes();
      for (let a6 = 0; a6 < S3.length; a6++) {
        let s7 = o6.getSection(a6), m5 = S3[a6], h5 = m5.codePointAt(0), g5 = x3 ? x3[a6] : __(c5, u, h5), v5 = `fontStack` in s7 && qh(m5) && !t5[s7.fontStack]?.default?.[m5] ? [...m5] : [m5];
        for (let c6 of v5) {
          let u5 = { glyph: c6.codePointAt(0), grapheme: c6, imageName: null, x: f5, y: p3 + -17, vertical: g5, scale: 1, fontStack: ``, sectionIndex: o6.getSectionIndex(a6), metrics: null, rect: null }, m6;
          if (`fontStack` in s7) {
            if (m6 = D_(s7, c6, g5, b5, t5, n5), !m6) continue;
            u5.fontStack = s7.fontStack;
          } else {
            if (e5.iconsInText = true, s7.scale *= _3, m6 = O_(s7, g5, i6, b5, r5), !m6) continue;
            y5 = Math.max(y5, m6.imageOffset), u5.imageName = s7.imageName;
          }
          let { rect: h6, metrics: v6, baselineOffset: x5 } = m6;
          if (u5.y += x5, u5.scale = s7.scale, u5.metrics = v6, u5.rect = h6, d6.push(u5), !g5) f5 += v6.advance * s7.scale + l5;
          else {
            e5.verticalizable = true;
            let t6 = `imageName` in s7 ? v6.advance : 24;
            f5 += t6 * s7.scale + l5;
          }
        }
      }
      if (d6.length !== 0) {
        let e6 = f5 - l5;
        m3 = Math.max(e6, m3), k_(d6, 0, d6.length - 1, g3);
      }
      f5 = 0;
      let C3 = (i6 - 1) * 24;
      s6.lineOffset = Math.max(y5, C3);
      let w3 = a5 * i6 + y5;
      p3 += w3, h3 = Math.max(w3, h3), ++v3;
    }
    let { horizontalAlign: y3, verticalAlign: b3 } = p_(o5);
    A_(e5.positionedLines, g3, y3, b3, m3, h3, a5, p3, i5.length), e5.top += -b3 * p3, e5.bottom = e5.top + p3, e5.left += -y3 * m3, e5.right = e5.left + m3;
  }
  function D_(e5, t5, n5, r5, i5, a5) {
    let o5 = n5 && i5[e5.fontStack]?.vertical?.[t5] ? `vertical` : `default`, s5 = g_(a5[e5.fontStack]?.[o5]?.[t5], i5[e5.fontStack]?.[o5]?.[t5]);
    if (s5 === null) return null;
    let c5;
    if (n5) c5 = r5.verticalLineContentWidth - e5.scale * 24;
    else {
      let t6 = h_(e5.verticalAlign);
      c5 = (r5.horizontalLineContentHeight - e5.scale * 24) * t6;
    }
    return { rect: s5.rect, metrics: s5.metrics, baselineOffset: c5 };
  }
  function O_(e5, t5, n5, r5, i5) {
    let a5 = i5[e5.imageName];
    if (!a5) return null;
    let o5 = a5.paddedRect, s5 = a5.displaySize, c5 = { width: s5[0], height: s5[1], left: 1, top: -3, advance: t5 ? s5[1] : s5[0] }, l5;
    if (t5) l5 = r5.verticalLineContentWidth - s5[1] * e5.scale;
    else {
      let t6 = h_(e5.verticalAlign);
      l5 = (r5.horizontalLineContentHeight - s5[1] * e5.scale) * t6;
    }
    let u = (t5 ? s5[0] : s5[1]) * e5.scale - 24 * n5;
    return { rect: o5, metrics: c5, baselineOffset: l5, imageOffset: u };
  }
  function k_(e5, t5, n5, r5) {
    if (r5 === 0) return;
    let i5 = e5[n5], a5 = i5.metrics.advance * i5.scale, o5 = (e5[n5].x + a5) * r5;
    for (let r6 = t5; r6 <= n5; r6++) e5[r6].x -= o5;
  }
  function A_(e5, t5, n5, r5, i5, a5, o5, s5, c5) {
    let l5 = (t5 - n5) * i5, u = 0;
    u = a5 === o5 ? -r5 * c5 * o5 + 0.5 * o5 : -s5 * r5 - -17;
    for (let t6 of e5) for (let e6 of t6.positionedGlyphs) e6.x += l5, e6.y += u;
  }
  function j_(e5, t5, n5) {
    let { horizontalAlign: r5, verticalAlign: i5 } = p_(n5), a5 = t5[0], o5 = t5[1], s5 = a5 - e5.displaySize[0] * r5, c5 = s5 + e5.displaySize[0], l5 = o5 - e5.displaySize[1] * i5;
    return { image: e5, top: l5, bottom: l5 + e5.displaySize[1], left: s5, right: c5 };
  }
  function M_(e5) {
    let t5 = e5.left, n5 = e5.top, r5 = e5.right - t5, i5 = e5.bottom - n5, a5 = e5.image.content[2] - e5.image.content[0], o5 = e5.image.content[3] - e5.image.content[1], s5 = e5.image.textFitWidth ?? `stretchOrShrink`, c5 = e5.image.textFitHeight ?? `stretchOrShrink`, l5 = a5 / o5;
    if (c5 === `proportional`) {
      if (s5 === `stretchOnly` && r5 / i5 < l5 || s5 === `proportional`) {
        let e6 = Math.ceil(i5 * l5);
        t5 *= e6 / r5, r5 = e6;
      }
    } else if (s5 === `proportional` && c5 === `stretchOnly` && l5 !== 0 && r5 / i5 > l5) {
      let e6 = Math.ceil(r5 / l5);
      n5 *= e6 / i5, i5 = e6;
    }
    return { x1: t5, y1: n5, x2: t5 + r5, y2: n5 + i5 };
  }
  function N_(e5, t5, n5, r5, i5, a5, o5 = 1) {
    let s5 = e5.image, c5;
    if (s5.content) {
      let e6 = s5.content, t6 = s5.pixelRatio || 1;
      c5 = [e6[0] / t6, e6[1] / t6, s5.displaySize[0] - e6[2] / t6, s5.displaySize[1] - e6[3] / t6];
    }
    let l5 = o5 > 0 ? a5 / o5 : a5, u = o5 > 0 ? 1 / o5 : 1, d5 = t5.left * l5, f5 = t5.right * l5, p3, m3, h3, g3;
    n5 === `width` || n5 === `both` ? (g3 = i5[0] + d5 - r5[3] * u, m3 = i5[0] + f5 + r5[1] * u) : (g3 = i5[0] + (d5 + f5 - s5.displaySize[0]) / 2, m3 = g3 + s5.displaySize[0]);
    let _3 = t5.top * l5, v3 = t5.bottom * l5;
    return n5 === `height` || n5 === `both` ? (p3 = i5[1] + _3 - r5[0] * u, h3 = i5[1] + v3 + r5[2] * u) : (p3 = i5[1] + (_3 + v3 - s5.displaySize[1]) / 2, h3 = p3 + s5.displaySize[1]), { image: s5, top: p3, right: m3, bottom: h3, left: g3, collisionPadding: c5 };
  }
  const P_ = 32640;
  function F_(e5, t5) {
    let { expression: n5 } = t5;
    if (n5.kind === `constant`) return { kind: `constant`, layoutSize: n5.evaluate(new U(e5 + 1)) };
    if (n5.kind === `source`) return { kind: `source` };
    if (n5.kind === `composite`) {
      let { minZoom: t6, maxZoom: r5 } = I_(n5.zoomStops, e5);
      return { kind: `composite`, minZoom: t6, maxZoom: r5, interpolationType: n5.interpolationType };
    }
    {
      let t6 = L_(n5), r5 = n5.evaluate(new U(e5 + 1));
      return { kind: `camera`, zoomStops: n5.zoomStops, sizes: t6, layoutSize: r5, interpolationType: n5.interpolationType };
    }
  }
  function I_(e5, t5) {
    let n5 = 0;
    for (; n5 < e5.length && e5[n5] <= t5; ) n5++;
    n5 = Math.max(0, n5 - 1);
    let r5 = n5;
    for (; r5 < e5.length && e5[r5] < t5 + 1; ) r5++;
    return r5 = Math.min(e5.length - 1, r5), { minZoom: e5[n5], maxZoom: e5[r5] };
  }
  function L_(e5) {
    return e5.zoomStops.map((t5) => e5.evaluate(new U(t5 === -1 / 0 ? e5.zoomStops[1] - 1 : t5)));
  }
  var R_ = class e5 extends l {
    constructor(e6, t5, n5, r5) {
      super(e6, t5), this.angle = n5, r5 !== void 0 && (this.segment = r5);
    }
    clone() {
      return new e5(this.x, this.y, this.angle, this.segment);
    }
  };
  H(`Anchor`, R_);
  function z_(e5, t5, n5, r5, i5) {
    if (t5.segment === void 0 || n5 === 0) return true;
    let a5 = t5, o5 = t5.segment + 1, s5 = 0;
    for (; s5 > -n5 / 2; ) {
      if (o5--, o5 < 0) return false;
      s5 -= e5[o5].dist(a5), a5 = e5[o5];
    }
    s5 += e5[o5].dist(e5[o5 + 1]), o5++;
    let c5 = [], l5 = 0;
    for (; s5 < n5 / 2; ) {
      let t6 = e5[o5 - 1], n6 = e5[o5], a6 = e5[o5 + 1];
      if (!a6) return false;
      let u = t6.angleTo(n6) - n6.angleTo(a6);
      for (u = Math.abs((u + 3 * Math.PI) % (Math.PI * 2) - Math.PI), c5.push({ distance: s5, angleDelta: u }), l5 += u; s5 - c5[0].distance > r5; ) l5 -= c5.shift().angleDelta;
      if (l5 > i5) return false;
      o5++, s5 += n6.dist(a6);
    }
    return true;
  }
  function B_(e5) {
    let t5 = 0;
    for (let n5 = 0; n5 < e5.length - 1; n5++) t5 += e5[n5].dist(e5[n5 + 1]);
    return t5;
  }
  function V_(e5, t5, n5) {
    return e5 ? 0.6 * t5 * n5 : 0;
  }
  function H_(e5, t5) {
    return Math.max(e5 ? e5.right - e5.left : 0, t5 ? t5.right - t5.left : 0);
  }
  function U_(e5, t5, n5, r5, i5, a5) {
    let o5 = V_(n5, i5, a5), s5 = H_(n5, r5) * a5, c5 = 0, l5 = B_(e5) / 2;
    for (let n6 = 0; n6 < e5.length - 1; n6++) {
      let r6 = e5[n6], i6 = e5[n6 + 1], a6 = r6.dist(i6);
      if (c5 + a6 > l5) {
        let u = (l5 - c5) / a6, d5 = new R_(tr.number(r6.x, i6.x, u), tr.number(r6.y, i6.y, u), i6.angleTo(r6), n6);
        return d5._round(), !o5 || z_(e5, d5, s5, o5, t5) ? d5 : void 0;
      }
      c5 += a6;
    }
  }
  function W_(e5, t5, n5, r5, i5, a5, o5, s5, c5) {
    let l5 = V_(r5, a5, o5), u = H_(r5, i5), d5 = u * o5, f5 = e5[0].x === 0 || e5[0].x === c5 || e5[0].y === 0 || e5[0].y === c5;
    t5 - d5 < t5 / 4 && (t5 = d5 + t5 / 4);
    let p3 = a5 * 2;
    return G_(e5, f5 ? t5 / 2 * s5 % t5 : (u / 2 + p3) * o5 * s5 % t5, t5, l5, n5, d5, f5, false, c5);
  }
  function G_(e5, t5, n5, r5, i5, a5, o5, s5, c5) {
    let l5 = a5 / 2, u = B_(e5), d5 = 0, f5 = t5 - n5, p3 = [];
    for (let t6 = 0; t6 < e5.length - 1; t6++) {
      let o6 = e5[t6], s6 = e5[t6 + 1], m3 = o6.dist(s6), h3 = s6.angleTo(o6);
      for (; f5 + n5 < d5 + m3; ) {
        f5 += n5;
        let g3 = (f5 - d5) / m3, _3 = tr.number(o6.x, s6.x, g3), v3 = tr.number(o6.y, s6.y, g3);
        if (_3 >= 0 && _3 < c5 && v3 >= 0 && v3 < c5 && f5 - l5 >= 0 && f5 + l5 <= u) {
          let n6 = new R_(_3, v3, h3, t6);
          n6._round(), (!r5 || z_(e5, n6, a5, r5, i5)) && p3.push(n6);
        }
      }
      d5 += m3;
    }
    return s5 || p3.length || o5 || (p3 = G_(e5, d5 / 2, n5, r5, i5, a5, o5, true, c5)), p3;
  }
  function K_(e5, t5, n5, r5, i5) {
    let a5 = [];
    for (let o5 of e5) {
      let e6;
      for (let s5 = 0; s5 < o5.length - 1; s5++) {
        let c5 = o5[s5], u = o5[s5 + 1];
        c5.x < t5 && u.x < t5 || (c5.x < t5 ? c5 = new l(t5, c5.y + (u.y - c5.y) * ((t5 - c5.x) / (u.x - c5.x)))._round() : u.x < t5 && (u = new l(t5, c5.y + (u.y - c5.y) * ((t5 - c5.x) / (u.x - c5.x)))._round()), c5.y < n5 && u.y < n5 || (c5.y < n5 ? c5 = new l(c5.x + (u.x - c5.x) * ((n5 - c5.y) / (u.y - c5.y)), n5)._round() : u.y < n5 && (u = new l(c5.x + (u.x - c5.x) * ((n5 - c5.y) / (u.y - c5.y)), n5)._round()), c5.x >= r5 && u.x >= r5 || (c5.x >= r5 ? c5 = new l(r5, c5.y + (u.y - c5.y) * ((r5 - c5.x) / (u.x - c5.x)))._round() : u.x >= r5 && (u = new l(r5, c5.y + (u.y - c5.y) * ((r5 - c5.x) / (u.x - c5.x)))._round()), c5.y >= i5 && u.y >= i5 || (c5.y >= i5 ? c5 = new l(c5.x + (u.x - c5.x) * ((i5 - c5.y) / (u.y - c5.y)), i5)._round() : u.y >= i5 && (u = new l(c5.x + (u.x - c5.x) * ((i5 - c5.y) / (u.y - c5.y)), i5)._round()), e6 && c5.equals(e6[e6.length - 1]) || (e6 = [c5], a5.push(e6)), e6.push(u)))));
      }
    }
    return a5;
  }
  function q_(e5, t5, n5, r5, i5, a5) {
    let o5 = J_(e5, t5, n5, i5, 0);
    return o5 = J_(o5, t5, r5, a5, 1), o5;
  }
  function J_(e5, t5, n5, r5, i5) {
    switch (t5) {
      case 1:
        return Y_(e5, n5, r5, i5);
      case 2:
        return Z_(e5, n5, r5, i5, false);
      case 3:
        return Z_(e5, n5, r5, i5, true);
    }
    return [];
  }
  function Y_(e5, t5, n5, r5) {
    let i5 = [];
    for (let a5 of e5) for (let e6 of a5) {
      let a6 = r5 === 0 ? e6.x : e6.y;
      a6 >= t5 && a6 <= n5 && i5.push([e6]);
    }
    return i5;
  }
  function X_(e5, t5, n5, r5, i5) {
    let a5 = r5 === 0 ? Q_ : $_, o5 = [], s5 = [];
    for (let c6 = 0; c6 < e5.length - 1; c6++) {
      let l5 = e5[c6], u5 = e5[c6 + 1], d5 = r5 === 0 ? l5.x : l5.y, f5 = r5 === 0 ? u5.x : u5.y, p3 = false;
      d5 < t5 ? f5 >= t5 && o5.push(a5(l5, u5, t5)) : d5 > n5 ? f5 <= n5 && o5.push(a5(l5, u5, n5)) : o5.push(l5), f5 < t5 && d5 >= t5 && (o5.push(a5(l5, u5, t5)), p3 = true), f5 > n5 && d5 <= n5 && (o5.push(a5(l5, u5, n5)), p3 = true), !i5 && p3 && (s5.push(o5), o5 = []);
    }
    let c5 = e5.length - 1, u = r5 === 0 ? e5[c5].x : e5[c5].y;
    return u >= t5 && u <= n5 && o5.push(e5[c5]), i5 && o5.length > 0 && !o5[0].equals(o5[o5.length - 1]) && o5.push(new l(o5[0].x, o5[0].y)), o5.length > 0 && s5.push(o5), s5;
  }
  function Z_(e5, t5, n5, r5, i5) {
    let a5 = [];
    for (let o5 of e5) {
      let e6 = X_(o5, t5, n5, r5, i5);
      e6.length > 0 && a5.push(...e6);
    }
    return a5;
  }
  function Q_(e5, t5, n5) {
    let r5 = (n5 - e5.x) / (t5.x - e5.x);
    return new l(n5, e5.y + (t5.y - e5.y) * r5);
  }
  function $_(e5, t5, n5) {
    let r5 = (n5 - e5.y) / (t5.y - e5.y);
    return new l(e5.x + (t5.x - e5.x) * r5, n5);
  }
  function e1(e5, t5, n5, r5, i5 = 1) {
    let a5 = [], o5 = e5.image, s5 = o5.pixelRatio, c5 = o5.paddedRect.w - 2, u = o5.paddedRect.h - 2, d5 = { x1: e5.left, y1: e5.top, x2: e5.right, y2: e5.bottom }, f5 = o5.stretchX || [[0, c5]], p3 = o5.stretchY || [[0, u]], m3 = (e6, t6) => e6 + t6[1] - t6[0], h3 = f5.reduce(m3, 0), g3 = p3.reduce(m3, 0), _3 = c5 - h3, v3 = u - g3, y3 = 0, b3 = h3, x3 = 0, S3 = g3, C3 = 0, w3 = _3, T3 = 0, E3 = v3;
    if (o5.content && r5) {
      let t6 = o5.content, n6 = t6[2] - t6[0], r6 = t6[3] - t6[1];
      (o5.textFitWidth || o5.textFitHeight) && (d5 = M_(e5)), y3 = t1(f5, 0, t6[0]), x3 = t1(p3, 0, t6[1]), b3 = t1(f5, t6[0], t6[2]), S3 = t1(p3, t6[1], t6[3]), C3 = t6[0] - y3, T3 = t6[1] - x3, w3 = n6 - b3, E3 = r6 - S3;
    }
    let ee2 = d5.x1, D3 = d5.y1, O3 = d5.x2 - ee2, k3 = d5.y2 - D3, te2 = (e6, r6, a6, c6) => {
      let u5 = r1(e6.stretch - y3, b3, O3, ee2), d6 = i1(e6.fixed - C3, w3, e6.stretch, h3), f6 = r1(r6.stretch - x3, S3, k3, D3), p5 = i1(r6.fixed - T3, E3, r6.stretch, g3), m5 = r1(a6.stretch - y3, b3, O3, ee2), _5 = i1(a6.fixed - C3, w3, a6.stretch, h3), v5 = r1(c6.stretch - x3, S3, k3, D3), te3 = i1(c6.fixed - T3, E3, c6.stretch, g3), A3 = new l(u5, f6), ne2 = new l(m5, f6), re2 = new l(m5, v5), ie2 = new l(u5, v5), ae = i5 / s5, oe2 = new l(d6 * ae, p5 * ae), se2 = new l(_5 * ae, te3 * ae), j3 = t5 * Math.PI / 180;
      if (j3) {
        let e7 = Math.sin(j3), t6 = Math.cos(j3), n6 = [t6, -e7, e7, t6];
        A3._matMult(n6), ne2._matMult(n6), ie2._matMult(n6), re2._matMult(n6);
      }
      let ce2 = e6.stretch + e6.fixed, le2 = a6.stretch + a6.fixed, M3 = r6.stretch + r6.fixed, ue2 = c6.stretch + c6.fixed;
      return { tl: A3, tr: ne2, bl: ie2, br: re2, tex: { x: o5.paddedRect.x + 1 + ce2, y: o5.paddedRect.y + 1 + M3, w: le2 - ce2, h: ue2 - M3 }, writingMode: void 0, glyphOffset: [0, 0], sectionIndex: 0, pixelOffsetTL: oe2, pixelOffsetBR: se2, minFontScaleX: w3 * ae / O3, minFontScaleY: E3 * ae / k3, isSDF: n5 };
    };
    if (!r5 || !o5.stretchX && !o5.stretchY) a5.push(te2({ fixed: 0, stretch: -1 }, { fixed: 0, stretch: -1 }, { fixed: 0, stretch: c5 + 1 }, { fixed: 0, stretch: u + 1 }));
    else {
      let e6 = n1(f5, _3, h3), t6 = n1(p3, v3, g3);
      for (let n6 = 0; n6 < e6.length - 1; n6++) {
        let r6 = e6[n6], i6 = e6[n6 + 1];
        for (let e7 = 0; e7 < t6.length - 1; e7++) {
          let n7 = t6[e7], o6 = t6[e7 + 1];
          a5.push(te2(r6, n7, i6, o6));
        }
      }
    }
    return a5;
  }
  function t1(e5, t5, n5) {
    let r5 = 0;
    for (let i5 of e5) r5 += Math.max(t5, Math.min(n5, i5[1])) - Math.max(t5, Math.min(n5, i5[0]));
    return r5;
  }
  function n1(e5, t5, n5) {
    let r5 = [{ fixed: -1, stretch: 0 }];
    for (let [t6, n6] of e5) {
      let e6 = r5[r5.length - 1];
      r5.push({ fixed: t6 - e6.stretch, stretch: e6.stretch }), r5.push({ fixed: t6 - e6.stretch, stretch: e6.stretch + (n6 - t6) });
    }
    return r5.push({ fixed: t5 + 1, stretch: n5 }), r5;
  }
  function r1(e5, t5, n5, r5) {
    return e5 / t5 * n5 + r5;
  }
  function i1(e5, t5, n5, r5) {
    return e5 - t5 * n5 / r5;
  }
  function a1(e5, t5, n5, r5, i5, a5, o5, s5) {
    let c5 = r5.layout.get(`text-rotate`).evaluate(a5, {}) * Math.PI / 180, u = [];
    for (let e6 of t5.positionedLines) for (let r6 of e6.positionedGlyphs) {
      if (!r6.rect) continue;
      let a6 = r6.rect || {}, d5 = 4, f5 = true, p3 = 1, m3 = 0, h3 = (i5 || s5) && r6.vertical, g3 = r6.metrics.advance * r6.scale / 2;
      if (s5 && t5.verticalizable) {
        let t6 = (r6.scale - 1) * 24, n6 = (24 - r6.metrics.width * r6.scale) / 2;
        m3 = e6.lineOffset / 2 - (r6.imageName ? -n6 : t6);
      }
      if (r6.imageName) {
        let e7 = o5[r6.imageName];
        f5 = e7.sdf, p3 = e7.pixelRatio, d5 = 1 / p3;
      }
      let _3 = i5 ? [r6.x + g3, r6.y] : [0, 0], v3 = i5 ? [0, 0] : [r6.x + g3 + n5[0], r6.y + n5[1] - m3], y3 = [0, 0];
      h3 && (y3 = v3, v3 = [0, 0]);
      let b3 = r6.metrics.isDoubleResolution ? 2 : 1, x3 = (r6.metrics.left - d5) * r6.scale - g3 + v3[0], S3 = (-r6.metrics.top - d5) * r6.scale + v3[1], C3 = x3 + a6.w / b3 * r6.scale / p3, w3 = S3 + a6.h / b3 * r6.scale / p3, T3 = new l(x3, S3), E3 = new l(C3, S3), ee2 = new l(x3, w3), D3 = new l(C3, w3);
      if (h3) {
        let e7 = new l(-g3, g3 - -17), t6 = -Math.PI / 2, n6 = 12 - g3, i6 = r6.imageName ? n6 : 0, a7 = new l(22 - n6, -i6), o6 = new l(...y3);
        T3._rotateAround(t6, e7)._add(a7)._add(o6), E3._rotateAround(t6, e7)._add(a7)._add(o6), ee2._rotateAround(t6, e7)._add(a7)._add(o6), D3._rotateAround(t6, e7)._add(a7)._add(o6);
      }
      if (c5) {
        let e7 = Math.sin(c5), t6 = Math.cos(c5), n6 = [t6, -e7, e7, t6];
        T3._matMult(n6), E3._matMult(n6), ee2._matMult(n6), D3._matMult(n6);
      }
      let O3 = new l(0, 0), k3 = new l(0, 0);
      u.push({ tl: T3, tr: E3, bl: ee2, br: D3, tex: a6, writingMode: t5.writingMode, glyphOffset: _3, sectionIndex: r6.sectionIndex, isSDF: f5, pixelOffsetTL: O3, pixelOffsetBR: k3, minFontScaleX: 0, minFontScaleY: 0 });
    }
    return u;
  }
  var o1 = class {
    constructor(e5, t5, n5, r5, i5, a5, o5, s5, c5, u) {
      if (this.boxStartIndex = e5.length, c5) {
        let e6 = a5.top, t6 = a5.bottom, n6 = a5.collisionPadding;
        n6 && (e6 -= n6[1], t6 += n6[3]);
        let r6 = t6 - e6;
        r6 > 0 && (r6 = Math.max(10, r6), this.circleDiameter = r6);
      } else {
        let c6 = a5.image?.content && (a5.image.textFitWidth || a5.image.textFitHeight) ? M_(a5) : { x1: a5.left, y1: a5.top, x2: a5.right, y2: a5.bottom };
        c6.y1 = c6.y1 * o5 - s5[0], c6.y2 = c6.y2 * o5 + s5[2], c6.x1 = c6.x1 * o5 - s5[3], c6.x2 = c6.x2 * o5 + s5[1];
        let d5 = a5.collisionPadding;
        if (d5 && (c6.x1 -= d5[0] * o5, c6.y1 -= d5[1] * o5, c6.x2 += d5[2] * o5, c6.y2 += d5[3] * o5), u) {
          let e6 = new l(c6.x1, c6.y1), t6 = new l(c6.x2, c6.y1), n6 = new l(c6.x1, c6.y2), r6 = new l(c6.x2, c6.y2), i6 = u * Math.PI / 180;
          e6._rotate(i6), t6._rotate(i6), n6._rotate(i6), r6._rotate(i6), c6.x1 = Math.min(e6.x, t6.x, n6.x, r6.x), c6.x2 = Math.max(e6.x, t6.x, n6.x, r6.x), c6.y1 = Math.min(e6.y, t6.y, n6.y, r6.y), c6.y2 = Math.max(e6.y, t6.y, n6.y, r6.y);
        }
        e5.emplaceBack(t5.x, t5.y, c6.x1, c6.y1, c6.x2, c6.y2, n5, r5, i5);
      }
      this.boxEndIndex = e5.length;
    }
  }, s1 = class {
    constructor(e5 = [], t5 = (e6, t6) => e6 < t6 ? -1 : +(e6 > t6)) {
      if (this.data = e5, this.length = this.data.length, this.compare = t5, this.length > 0) for (let e6 = (this.length >> 1) - 1; e6 >= 0; e6--) this._down(e6);
    }
    push(e5) {
      this.data.push(e5), this._up(this.length++);
    }
    pop() {
      if (this.length === 0) return;
      let e5 = this.data[0], t5 = this.data.pop();
      return --this.length > 0 && (this.data[0] = t5, this._down(0)), e5;
    }
    peek() {
      return this.data[0];
    }
    _up(e5) {
      let { data: t5, compare: n5 } = this, r5 = t5[e5];
      for (; e5 > 0; ) {
        let i5 = e5 - 1 >> 1, a5 = t5[i5];
        if (n5(r5, a5) >= 0) break;
        t5[e5] = a5, e5 = i5;
      }
      t5[e5] = r5;
    }
    _down(e5) {
      let { data: t5, compare: n5 } = this, r5 = this.length >> 1, i5 = t5[e5];
      for (; e5 < r5; ) {
        let r6 = (e5 << 1) + 1, a5 = r6 + 1;
        if (a5 < this.length && n5(t5[a5], t5[r6]) < 0 && (r6 = a5), n5(t5[r6], i5) >= 0) break;
        t5[e5] = t5[r6], e5 = r6;
      }
      t5[e5] = i5;
    }
  };
  function c1(e5, t5 = 1) {
    let n5 = kc.fromPoints(e5[0]), r5 = Math.min(n5.width(), n5.height()), i5 = r5 / 2, a5 = new s1([], l1), { minX: o5, minY: s5, maxX: c5, maxY: u } = n5;
    if (r5 === 0) return new l(o5, s5);
    for (let t6 = o5; t6 < c5; t6 += r5) for (let n6 = s5; n6 < u; n6 += r5) a5.push(new u1(t6 + i5, n6 + i5, i5, e5));
    let d5 = f1(e5), f5 = d5;
    for (; a5.length; ) {
      let n6 = a5.pop();
      (n6.d > f5.d || !f5.d) && (f5 = n6), n6.max - f5.d <= t5 || (i5 = n6.h / 2, a5.push(new u1(n6.p.x - i5, n6.p.y - i5, i5, e5)), a5.push(new u1(n6.p.x + i5, n6.p.y - i5, i5, e5)), a5.push(new u1(n6.p.x - i5, n6.p.y + i5, i5, e5)), a5.push(new u1(n6.p.x + i5, n6.p.y + i5, i5, e5)));
    }
    return d5.d > 0 && f5.d - d5.d <= t5 ? d5.p : f5.p;
  }
  function l1(e5, t5) {
    return t5.max - e5.max;
  }
  var u1 = class {
    constructor(e5, t5, n5, r5) {
      this.p = new l(e5, t5), this.h = n5, this.d = d1(this.p, r5), this.max = this.d + this.h * Math.SQRT2;
    }
  };
  function d1(e5, t5) {
    let n5 = false, r5 = 1 / 0;
    for (let i5 of t5) for (let t6 = 0, a5 = i5.length, o5 = a5 - 1; t6 < a5; o5 = t6++) {
      let a6 = i5[t6], s5 = i5[o5];
      a6.y > e5.y != s5.y > e5.y && e5.x < (s5.x - a6.x) * (e5.y - a6.y) / (s5.y - a6.y) + a6.x && (n5 = !n5), r5 = Math.min(r5, Wc(e5, a6, s5));
    }
    return (n5 ? 1 : -1) * Math.sqrt(r5);
  }
  function f1(e5) {
    let t5 = 0, n5 = 0, r5 = 0, i5 = e5[0];
    for (let e6 = 0, a5 = i5.length, o5 = a5 - 1; e6 < a5; o5 = e6++) {
      let a6 = i5[e6], s5 = i5[o5], c5 = a6.x * s5.y - s5.x * a6.y;
      n5 += (a6.x + s5.x) * c5, r5 += (a6.y + s5.y) * c5, t5 += c5 * 3;
    }
    return new u1(n5 / t5, r5 / t5, 0, e5);
  }
  let p1 = /* @__PURE__ */ (function(e5) {
    return e5[e5.center = 1] = `center`, e5[e5.left = 2] = `left`, e5[e5.right = 3] = `right`, e5[e5.top = 4] = `top`, e5[e5.bottom = 5] = `bottom`, e5[e5[`top-left`] = 6] = `top-left`, e5[e5[`top-right`] = 7] = `top-right`, e5[e5[`bottom-left`] = 8] = `bottom-left`, e5[e5[`bottom-right`] = 9] = `bottom-right`, e5;
  })({});
  const m1 = 1 / 0;
  function h1(e5, t5) {
    function n5(e6, t6) {
      let n6 = 0, r6 = 0;
      t6 < 0 && (t6 = 0);
      let i5 = t6 / Math.SQRT2;
      switch (e6) {
        case `top-right`:
        case `top-left`:
          r6 = i5 - 7;
          break;
        case `bottom-right`:
        case `bottom-left`:
          r6 = -i5 + 7;
          break;
        case `bottom`:
          r6 = -t6 + 7;
          break;
        case `top`:
          r6 = t6 - 7;
      }
      switch (e6) {
        case `top-right`:
        case `bottom-right`:
          n6 = -i5;
          break;
        case `top-left`:
        case `bottom-left`:
          n6 = i5;
          break;
        case `left`:
          n6 = t6;
          break;
        case `right`:
          n6 = -t6;
      }
      return [n6, r6];
    }
    function r5(e6, t6, n6) {
      let r6 = 0, i5 = 0;
      switch (t6 = Math.abs(t6), n6 = Math.abs(n6), e6) {
        case `top-right`:
        case `top-left`:
        case `top`:
          i5 = n6 - 7;
          break;
        case `bottom-right`:
        case `bottom-left`:
        case `bottom`:
          i5 = -n6 + 7;
      }
      switch (e6) {
        case `top-right`:
        case `bottom-right`:
        case `right`:
          r6 = -t6;
          break;
        case `top-left`:
        case `bottom-left`:
        case `left`:
          r6 = t6;
      }
      return [r6, i5];
    }
    return t5[1] === m1 ? n5(e5, t5[0]) : r5(e5, t5[0], t5[1]);
  }
  function g1(e5, t5, n5) {
    let r5 = e5.layout, i5 = r5.get(`text-variable-anchor-offset`)?.evaluate(t5, {}, n5);
    if (i5) {
      let e6 = i5.values, t6 = [];
      for (let n6 = 0; n6 < e6.length; n6 += 2) {
        let r6 = t6[n6] = e6[n6], i6 = e6[n6 + 1].map((e7) => e7 * 24);
        r6.startsWith(`top`) ? i6[1] -= 7 : r6.startsWith(`bottom`) && (i6[1] += 7), t6[n6 + 1] = i6;
      }
      return new wn(t6);
    }
    let a5 = r5.get(`text-variable-anchor`);
    if (a5) {
      let i6;
      i6 = e5._unevaluatedLayout.getValue(`text-radial-offset`) === void 0 ? r5.get(`text-offset`).evaluate(t5, {}, n5).map((e6) => e6 * 24) : [r5.get(`text-radial-offset`).evaluate(t5, {}, n5) * 24, m1];
      let o5 = [];
      for (let e6 of a5) o5.push(e6, h1(e6, i6));
      return new wn(o5);
    }
    return null;
  }
  function _1(e5) {
    e5.bucket.createArrays();
    let t5 = 512 * e5.bucket.overscaling;
    e5.bucket.tilePixelRatio = j / t5, e5.bucket.compareText = {}, e5.bucket.iconsNeedLinear = false;
    let n5 = e5.bucket.layers[0], r5 = n5.layout, i5 = n5._unevaluatedLayout._values, a5 = { layoutIconSize: i5[`icon-size`].possiblyEvaluate(new U(e5.bucket.zoom + 1), e5.canonical), layoutTextSize: i5[`text-size`].possiblyEvaluate(new U(e5.bucket.zoom + 1), e5.canonical), textMaxSize: i5[`text-size`].possiblyEvaluate(new U(18)) };
    if (e5.bucket.textSizeData.kind === `composite`) {
      let { minZoom: t6, maxZoom: n6 } = e5.bucket.textSizeData;
      a5.compositeTextSizes = [i5[`text-size`].possiblyEvaluate(new U(t6), e5.canonical), i5[`text-size`].possiblyEvaluate(new U(n6), e5.canonical)];
    }
    if (e5.bucket.iconSizeData.kind === `composite`) {
      let { minZoom: t6, maxZoom: n6 } = e5.bucket.iconSizeData;
      a5.compositeIconSizes = [i5[`icon-size`].possiblyEvaluate(new U(t6), e5.canonical), i5[`icon-size`].possiblyEvaluate(new U(n6), e5.canonical)];
    }
    let o5 = r5.get(`text-line-height`) * 24, s5 = r5.get(`text-rotation-alignment`) !== `viewport` && r5.get(`symbol-placement`) !== `point`, c5 = r5.get(`text-keep-upright`), l5 = r5.get(`text-size`);
    for (let t6 of e5.bucket.features) {
      let i6 = r5.get(`text-font`).evaluate(t6, {}, e5.canonical).join(`,`), u = l5.evaluate(t6, {}, e5.canonical), d5 = a5.layoutTextSize.evaluate(t6, {}, e5.canonical), f5 = a5.layoutIconSize.evaluate(t6, {}, e5.canonical), p3 = { horizontal: {}, vertical: void 0 }, m3 = t6.text, h3 = [0, 0];
      if (m3) {
        let a6 = m3.toString(), l6 = r5.get(`text-letter-spacing`).evaluate(t6, {}, e5.canonical) * 24, f6 = Zh(a6) ? l6 : 0, g5 = r5.get(`text-anchor`).evaluate(t6, {}, e5.canonical), _5 = g1(n5, t6, e5.canonical);
        if (!_5) {
          let n6 = r5.get(`text-radial-offset`).evaluate(t6, {}, e5.canonical);
          h3 = n6 ? h1(g5, [n6 * 24, m1]) : r5.get(`text-offset`).evaluate(t6, {}, e5.canonical).map((e6) => e6 * 24);
        }
        let v5 = s5 ? `center` : r5.get(`text-justify`).evaluate(t6, {}, e5.canonical), y3 = r5.get(`symbol-placement`) === `point` ? r5.get(`text-max-width`).evaluate(t6, {}, e5.canonical) * 24 : 1 / 0, b3 = () => {
          e5.bucket.allowVerticalPlacement && Xh(a6) && (p3.vertical = f_(m3, e5.glyphMap, e5.glyphPositions, e5.imagePositions, i6, y3, o5, g5, `left`, f6, h3, 2, true, d5, u));
        };
        if (!s5 && _5) {
          let t7 = /* @__PURE__ */ new Set();
          if (v5 === `auto`) for (let e6 = 0; e6 < _5.values.length; e6 += 2) t7.add(v1(_5.values[e6]));
          else t7.add(v5);
          let n6 = false;
          for (let r6 of t7) if (!p3.horizontal[r6]) {
            if (n6) p3.horizontal[r6] = p3.horizontal[0];
            else {
              let t8 = f_(m3, e5.glyphMap, e5.glyphPositions, e5.imagePositions, i6, y3, o5, `center`, r6, f6, h3, 1, false, d5, u);
              t8 && (p3.horizontal[r6] = t8, n6 = t8.positionedLines.length === 1);
            }
          }
          b3();
        } else {
          v5 === `auto` && (v5 = v1(g5));
          let t7 = f_(m3, e5.glyphMap, e5.glyphPositions, e5.imagePositions, i6, y3, o5, g5, v5, f6, h3, 1, false, d5, u);
          t7 && (p3.horizontal[v5] = t7), b3(), Xh(a6) && s5 && c5 && (p3.vertical = f_(m3, e5.glyphMap, e5.glyphPositions, e5.imagePositions, i6, y3, o5, g5, v5, f6, h3, 2, false, d5, u));
        }
      }
      let g3, _3 = false;
      if (t6.icon?.name) {
        let n6 = e5.imageMap[t6.icon.name];
        n6 && (g3 = j_(e5.imagePositions[t6.icon.name], r5.get(`icon-offset`).evaluate(t6, {}, e5.canonical), r5.get(`icon-anchor`).evaluate(t6, {}, e5.canonical)), _3 = !!n6.sdf, e5.bucket.sdfIcons === void 0 ? e5.bucket.sdfIcons = _3 : e5.bucket.sdfIcons !== _3 && De(`Style sheet warning: Cannot mix SDF and non-SDF icons in one buffer`), n6.pixelRatio === e5.bucket.pixelRatio ? r5.get(`icon-rotate`).constantOr(1) !== 0 && (e5.bucket.iconsNeedLinear = true) : e5.bucket.iconsNeedLinear = true);
      }
      let v3 = S1(p3.horizontal) || p3.vertical;
      e5.bucket.iconsInText ||= v3 ? v3.iconsInText : false, (v3 || g3) && y1(e5.bucket, t6, p3, g3, e5.imageMap, a5, d5, f5, h3, _3, e5.canonical, e5.subdivisionGranularity, e5.hasPromoteId);
    }
    e5.showCollisionBoxes && e5.bucket.generateCollisionDebugBuffers();
  }
  function v1(e5) {
    switch (e5) {
      case `right`:
      case `top-right`:
      case `bottom-right`:
        return `right`;
      case `left`:
      case `top-left`:
      case `bottom-left`:
        return `left`;
    }
    return `center`;
  }
  function y1(e5, t5, n5, r5, i5, a5, o5, s5, c5, l5, u, d5, f5) {
    let p3 = a5.textMaxSize.evaluate(t5, {});
    p3 === void 0 && (p3 = o5);
    let m3 = e5.layers[0].layout, h3 = m3.get(`icon-offset`).evaluate(t5, {}, u), g3 = S1(n5.horizontal), _3 = o5 / 24, v3 = e5.tilePixelRatio * _3, y3 = e5.tilePixelRatio * p3 / 24, b3 = e5.tilePixelRatio * s5, x3 = e5.tilePixelRatio * m3.get(`symbol-spacing`), S3 = m3.get(`text-padding`) * e5.tilePixelRatio, C3 = W1(m3, t5, u, e5.tilePixelRatio), w3 = m3.get(`text-max-angle`) / 180 * Math.PI, T3 = m3.get(`text-rotation-alignment`) !== `viewport` && m3.get(`symbol-placement`) !== `point`, E3 = m3.get(`icon-rotation-alignment`).constantOr(`viewport`) === `map` && m3.get(`symbol-placement`) !== `point`, ee2 = m3.get(`symbol-placement`), D3 = x3 / 2, O3 = m3.get(`icon-text-fit`), k3;
    r5 && O3 !== `none` && (e5.allowVerticalPlacement && n5.vertical && (k3 = N_(r5, n5.vertical, O3, m3.get(`icon-text-fit-padding`), h3, _3, s5)), g3 && (r5 = N_(r5, g3, O3, m3.get(`icon-text-fit-padding`), h3, _3, s5)));
    let te2 = u ? d5.line.getGranularityForZoomLevel(u.z) : 1, A3 = (d6, p5) => {
      Mc(p5) || C1(e5, p5, d6, n5, r5, i5, k3, e5.layers[0], e5.collisionBoxArray, t5.index, t5.sourceLayerIndex, e5.index, v3, [S3, S3, S3, S3], T3, c5, b3, C3, E3, h3, t5, a5, l5, u, o5, s5, f5);
    };
    if (ee2 === `line`) for (let i6 of K_(t5.geometry, 0, 0, j, j)) {
      let t6 = Qd(i6, te2), a6 = W_(t6, x3, w3, n5.vertical || g3, r5, 24, y3, e5.overscaling, j);
      for (let n6 of a6) {
        let r6 = g3;
        r6 && w1(e5, r6.text, D3, n6) || A3(t6, n6);
      }
    }
    else if (ee2 === `line-center`) {
      for (let e6 of t5.geometry) if (e6.length > 1) {
        let t6 = Qd(e6, te2), i6 = U_(t6, w3, n5.vertical || g3, r5, 24, y3);
        i6 && A3(t6, i6);
      }
    } else if (t5.type === `Polygon`) for (let e6 of ui(t5.geometry, 0)) {
      let t6 = c1(e6, 16);
      A3(Qd(e6[0], te2, true), new R_(t6.x, t6.y, 0));
    }
    else if (t5.type === `LineString`) for (let e6 of t5.geometry) {
      let t6 = Qd(e6, te2);
      A3(t6, new R_(t6[0].x, t6[0].y, 0));
    }
    else if (t5.type === `Point`) for (let e6 of t5.geometry) for (let t6 of e6) A3([t6], new R_(t6.x, t6.y, 0));
  }
  function b1(e5, t5) {
    let n5 = e5.length, r5 = t5?.values;
    if (r5?.length > 0) for (let t6 = 0; t6 < r5.length; t6 += 2) {
      let n6 = p1[r5[t6]], i5 = r5[t6 + 1];
      e5.emplaceBack(n6, i5[0], i5[1]);
    }
    return [n5, e5.length];
  }
  function x1(e5, t5, n5, r5, i5, a5, o5, s5, c5, l5, u, d5, f5, p3, m3, h3) {
    let g3 = a1(t5, n5, s5, i5, a5, o5, r5, e5.allowVerticalPlacement), _3 = e5.textSizeData, v3 = null;
    _3.kind === `source` ? (v3 = [128 * i5.layout.get(`text-size`).evaluate(o5, {})], v3[0] > 32640 && De(`${e5.layerIds[0]}: Value for "text-size" is >= 255. Reduce your "text-size".`)) : _3.kind === `composite` && (v3 = [128 * m3.compositeTextSizes[0].evaluate(o5, {}, h3), 128 * m3.compositeTextSizes[1].evaluate(o5, {}, h3)], (v3[0] > 32640 || v3[1] > 32640) && De(`${e5.layerIds[0]}: Value for "text-size" is >= 255. Reduce your "text-size".`)), e5.addSymbols(e5.text, g3, v3, s5, a5, o5, u, t5, l5.lineStartIndex, l5.lineLength, p3, h3, c5);
    for (let t6 of d5) f5[t6] = e5.text.placedSymbolArray.length - 1;
    return g3.length * 4;
  }
  function S1(e5) {
    for (let t5 in e5) return e5[t5];
    return null;
  }
  function C1(e5, t5, n5, r5, i5, a5, o5, s5, c5, l5, u, d5, f5, p3, m3, h3, g3, _3, v3, y3, b3, x3, S3, C3, w3, T3, E3) {
    let ee2 = e5.addToLineVertexArray(t5, n5), D3 = s5.layout.get(`symbol-height-offset`).evaluate(b3, {}, C3);
    D3 > e5.maxHeightOffset && (e5.maxHeightOffset = D3);
    let O3, k3, te2, A3, ne2 = 0, re2 = 0, ie2 = 0, ae = 0, oe2 = -1, se2 = -1, j3 = {}, ce2 = (0, rc.default)(``);
    if (e5.allowVerticalPlacement && r5.vertical) {
      let e6 = s5.layout.get(`text-rotate`).evaluate(b3, {}, C3) + 90;
      te2 = new o1(c5, t5, l5, u, d5, r5.vertical, f5, p3, m3, e6), o5 && (A3 = new o1(c5, t5, l5, u, d5, o5, g3, _3, m3, e6));
    }
    if (i5) {
      let n6 = s5.layout.get(`icon-rotate`).evaluate(b3, {}), r6 = s5.layout.get(`icon-text-fit`) !== `none`, a6 = e1(i5, n6, S3, r6, T3), f6 = o5 ? e1(o5, n6, S3, r6, T3) : void 0;
      k3 = new o1(c5, t5, l5, u, d5, i5, g3, _3, false, n6), ne2 = a6.length * 4;
      let p5 = e5.iconSizeData, m5 = null;
      p5.kind === `source` ? (m5 = [128 * s5.layout.get(`icon-size`).evaluate(b3, {})], m5[0] > 32640 && De(`${e5.layerIds[0]}: Value for "icon-size" is >= 255. Reduce your "icon-size".`)) : p5.kind === `composite` && (m5 = [128 * x3.compositeIconSizes[0].evaluate(b3, {}, C3), 128 * x3.compositeIconSizes[1].evaluate(b3, {}, C3)], (m5[0] > 32640 || m5[1] > 32640) && De(`${e5.layerIds[0]}: Value for "icon-size" is >= 255. Reduce your "icon-size".`)), e5.addSymbols(e5.icon, a6, m5, y3, v3, b3, 0, t5, ee2.lineStartIndex, ee2.lineLength, -1, C3, D3), oe2 = e5.icon.placedSymbolArray.length - 1, f6 && (re2 = f6.length * 4, e5.addSymbols(e5.icon, f6, m5, y3, v3, b3, 2, t5, ee2.lineStartIndex, ee2.lineLength, -1, C3, D3), se2 = e5.icon.placedSymbolArray.length - 1);
    }
    let le2 = Object.keys(r5.horizontal);
    for (let n6 of le2) {
      let i6 = r5.horizontal[n6];
      O3 ||= (ce2 = (0, rc.default)(i6.text), new o1(c5, t5, l5, u, d5, i6, f5, p3, m3, s5.layout.get(`text-rotate`).evaluate(b3, {}, C3)));
      let o6 = i6.positionedLines.length === 1;
      if (ie2 += x1(e5, t5, i6, a5, s5, m3, b3, h3, D3, ee2, r5.vertical ? 1 : 3, o6 ? le2 : [n6], j3, oe2, x3, C3), o6) break;
    }
    r5.vertical && (ae += x1(e5, t5, r5.vertical, a5, s5, m3, b3, h3, D3, ee2, 2, [`vertical`], j3, se2, x3, C3));
    let M3 = O3 ? O3.boxStartIndex : e5.collisionBoxArray.length, ue2 = O3 ? O3.boxEndIndex : e5.collisionBoxArray.length, de2 = te2 ? te2.boxStartIndex : e5.collisionBoxArray.length, fe2 = te2 ? te2.boxEndIndex : e5.collisionBoxArray.length, pe2 = k3 ? k3.boxStartIndex : e5.collisionBoxArray.length, me = k3 ? k3.boxEndIndex : e5.collisionBoxArray.length, he2 = A3 ? A3.boxStartIndex : e5.collisionBoxArray.length, ge2 = A3 ? A3.boxEndIndex : e5.collisionBoxArray.length, _e2 = -1, ve2 = (e6, t6) => e6?.circleDiameter ? Math.max(e6.circleDiameter, t6) : t6;
    _e2 = ve2(O3, _e2), _e2 = ve2(te2, _e2), _e2 = ve2(k3, _e2), _e2 = ve2(A3, _e2);
    let ye = +(_e2 > -1);
    ye && (_e2 *= w3 / 24), e5.glyphOffsetArray.length >= e5.maxGlyphs && De(`Too many glyphs being rendered in a tile. See https://github.com/mapbox/mapbox-gl-js/issues/2907`), b3.sortKey !== void 0 && e5.addToSortKeyRanges(e5.symbolInstances.length, b3.sortKey);
    let N3 = g1(s5, b3, C3), [be2, xe2] = b1(e5.textAnchorOffsets, N3);
    E3 && (ce2 = T1(ce2, b3)), e5.symbolInstances.emplaceBack(t5.x, t5.y, j3.right >= 0 ? j3.right : -1, j3.center >= 0 ? j3.center : -1, j3.left >= 0 ? j3.left : -1, j3.vertical || -1, oe2, se2, ce2, M3, ue2, de2, fe2, pe2, me, he2, ge2, l5, ie2, ae, ne2, re2, ye, 0, f5, _e2, be2, xe2, D3);
  }
  function w1(e5, t5, n5, r5) {
    let i5 = e5.compareText;
    if (!(t5 in i5)) i5[t5] = [];
    else {
      let e6 = i5[t5];
      for (let t6 = e6.length - 1; t6 >= 0; t6--) if (r5.dist(e6[t6]) < n5) return true;
    }
    return i5[t5].push(r5), false;
  }
  function T1(e5, t5) {
    return t5.id == null || t5.properties?.cluster ? e5 : (0, rc.default)(String(t5.id), e5);
  }
  function E1(e5, t5, n5) {
    let r5 = `never`, i5 = e5.get(t5);
    return i5 ? r5 = i5 : e5.get(n5) && (r5 = `always`), r5;
  }
  const D1 = [{ name: `a_fade_opacity`, components: 1, type: `Uint8`, offset: 0 }];
  function O1(e5, t5, n5, r5, i5, a5, o5, s5, c5, l5, u, d5, f5, p3) {
    let m3 = s5 ? Math.min(P_, Math.round(s5[0])) : 0, h3 = s5 ? Math.min(P_, Math.round(s5[1])) : 0;
    e5.emplaceBack(t5, n5, Math.round(r5 * 32), Math.round(i5 * 32), a5, o5, (m3 << 1) + +!!c5, h3, l5 * 16, u * 16, d5 * 256, f5 * 256, p3);
  }
  function k1(e5, t5, n5) {
    e5.emplaceBack(t5.x, t5.y, n5), e5.emplaceBack(t5.x, t5.y, n5), e5.emplaceBack(t5.x, t5.y, n5), e5.emplaceBack(t5.x, t5.y, n5);
  }
  function A1(e5) {
    for (let t5 of e5.sections) if (ng(t5.text)) return true;
    return false;
  }
  function j1(e5) {
    return e5.sections.some((e6) => !Zh(e6.text));
  }
  var M1 = class {
    constructor(e5) {
      this.layoutVertexArray = new Hs(), this.indexArray = new qs(), this.programConfigurations = e5, this.segments = new Zs(), this.dynamicLayoutVertexArray = new Us(), this.opacityVertexArray = new Ws(), this.hasVisibleVertices = false, this.placedSymbolArray = new ws();
    }
    isEmpty() {
      return this.layoutVertexArray.length === 0 && this.indexArray.length === 0 && this.dynamicLayoutVertexArray.length === 0 && this.opacityVertexArray.length === 0;
    }
    upload(e5, t5, n5, r5) {
      this.isEmpty() || (n5 && (this.layoutVertexBuffer = e5.createVertexBuffer(this.layoutVertexArray, ih.members), this.indexBuffer = e5.createIndexBuffer(this.indexArray, t5), this.dynamicLayoutVertexBuffer = e5.createVertexBuffer(this.dynamicLayoutVertexArray, ah.members, true), this.opacityVertexBuffer = e5.createVertexBuffer(this.opacityVertexArray, D1, true), this.opacityVertexBuffer.itemSize = 1), (n5 || r5) && this.programConfigurations.upload(e5));
    }
    destroy() {
      this.layoutVertexBuffer && (this.layoutVertexBuffer.destroy(), this.indexBuffer.destroy(), this.programConfigurations.destroy(), this.segments.destroy(), this.dynamicLayoutVertexBuffer.destroy(), this.opacityVertexBuffer.destroy());
    }
  };
  H(`SymbolBuffers`, M1);
  var N1 = class {
    constructor(e5, t5, n5) {
      this.layoutVertexArray = new e5(), this.layoutAttributes = t5, this.indexArray = new n5(), this.segments = new Zs(), this.collisionVertexArray = new Ks();
    }
    upload(e5) {
      this.layoutVertexBuffer = e5.createVertexBuffer(this.layoutVertexArray, this.layoutAttributes), this.indexBuffer = e5.createIndexBuffer(this.indexArray), this.collisionVertexBuffer = e5.createVertexBuffer(this.collisionVertexArray, oh.members, true);
    }
    destroy() {
      this.layoutVertexBuffer && (this.layoutVertexBuffer.destroy(), this.indexBuffer.destroy(), this.segments.destroy(), this.collisionVertexBuffer.destroy());
    }
  };
  H(`CollisionBuffers`, N1);
  var P1 = class {
    constructor(e5) {
      this.collisionBoxArray = e5.collisionBoxArray, this.zoom = e5.zoom, this.overscaling = e5.overscaling, this.layers = e5.layers, this.layerIds = this.layers.map((e6) => e6.id), this.index = e5.index, this.pixelRatio = e5.pixelRatio, this.sourceLayerIndex = e5.sourceLayerIndex, this.hasDependencies = true, this.hasRTLText = false, this.hasCursiveText = false, this.maxHeightOffset = 0, this.sortKeyRanges = [], this.collisionCircleArray = [], this.maxGlyphs = 65535;
      let t5 = this.layers[0]._unevaluatedLayout._values;
      this.textSizeData = F_(this.zoom, t5[`text-size`]), this.iconSizeData = F_(this.zoom, t5[`icon-size`]);
      let n5 = this.layers[0].layout, r5 = n5.get(`symbol-sort-key`), i5 = n5.get(`symbol-z-order`);
      this.canOverlap = E1(n5, `text-overlap`, `text-allow-overlap`) !== `never` || E1(n5, `icon-overlap`, `icon-allow-overlap`) !== `never` || n5.get(`text-ignore-placement`) || n5.get(`icon-ignore-placement`), this.sortFeaturesByKey = i5 !== `viewport-y` && !r5.isConstant();
      let a5 = i5 === `viewport-y` || i5 === `auto` && !this.sortFeaturesByKey;
      this.sortFeaturesByY = a5 && this.canOverlap, n5.get(`symbol-placement`) === `point` && (this.writingModes = n5.get(`text-writing-mode`).map((e6) => n_[e6])), this.stateDependentLayerIds = this.layers.filter((e6) => e6.isStateDependent()).map((e6) => e6.id), this.sourceID = e5.sourceID;
    }
    createArrays() {
      this.text = new M1(new xc(this.layers, this.zoom, (e5) => e5.startsWith(`text`))), this.icon = new M1(new xc(this.layers, this.zoom, (e5) => e5.startsWith(`icon`))), this.glyphOffsetArray = new Ds(), this.lineVertexArray = new Os(), this.symbolInstances = new Es(), this.textAnchorOffsets = new As();
    }
    calculateGlyphDependencies(e5, t5, n5, r5) {
      let i5 = pg.fromFeature(e5, n5, false), a5 = i5.graphemes();
      for (let e6 = 0; e6 < a5.length; e6++) {
        let n6 = i5.getSection(e6);
        if (`imageName` in n6) continue;
        t5[n6.fontStack] ||= { default: {}, vertical: {} };
        let o5 = t5[n6.fontStack], s5 = a5[e6], c5 = r5 && S_(s5.codePointAt(0), this.allowVerticalPlacement);
        qh(s5) && (o5.default[s5] = true), c5 && (o5.vertical[s5] = true);
        for (let e7 of s5) {
          if (o5.default[e7] = true, !r5) continue;
          c5 && qh(s5) && (o5.vertical[e7] = true);
          let t6 = rg[e7];
          t6 && (o5.default[t6] = true);
        }
      }
    }
    populate(e5, t5, n5) {
      let r5 = this.layers[0], i5 = r5.layout, a5 = i5.get(`text-font`), o5 = i5.get(`text-field`), s5 = i5.get(`icon-image`), c5 = (o5.value.kind !== `constant` || o5.value.value instanceof yn && !o5.value.value.isEmpty() || o5.value.value.toString().length > 0) && (a5.value.kind !== `constant` || a5.value.value.length > 0), l5 = s5.value.kind !== `constant` || !!s5.value.value || Object.keys(s5.parameters).length > 0, u = i5.get(`symbol-sort-key`), d5 = i5.get(`symbol-placement`) === `point`;
      if (this.features = [], !c5 && !l5) return;
      let f5 = t5.iconDependencies, p3 = t5.glyphDependencies, m3 = t5.availableImages, h3 = new U(this.zoom), g3 = i5.get(`text-keep-upright`);
      for (let { feature: t6, id: o6, index: s6, sourceLayerIndex: _3 } of e5) {
        let { needGeometry: e6, needCamera: v3 } = r5._featureFilter, y3 = Oc(t6, e6);
        if (!v3 && !r5._featureFilter.filter(h3, y3, n5) || (e6 || (y3.geometry = Dc(t6)), d5 && t6.type === 1 && F1(y3.geometry))) continue;
        let b3;
        if (c5) {
          let e7 = r5.getValueAndResolveTokens(`text-field`, y3, n5, m3), t7 = yn.factory(e7);
          this.hasRTLText ||= A1(t7), this.hasCursiveText ||= j1(t7), b3 = Fh(t7, r5, y3);
        }
        let x3;
        if (l5) {
          let e7 = r5.getValueAndResolveTokens(`icon-image`, y3, n5, m3);
          x3 = e7 instanceof Tn ? e7 : Tn.fromString(e7);
        }
        if (!b3 && !x3) continue;
        let S3 = this.sortFeaturesByKey ? u.evaluate(y3, {}, n5) : void 0, C3 = { id: o6, text: b3, icon: x3, index: s6, sourceLayerIndex: _3, geometry: y3.geometry, properties: t6.properties, type: Df.types[t6.type], sortKey: S3 };
        if (this.features.push(C3), x3 && (f5[x3.name] = true), b3) {
          let e7 = a5.evaluate(y3, {}, n5).join(`,`), t7 = i5.get(`text-rotation-alignment`) !== `viewport` && i5.get(`symbol-placement`) !== `point`;
          this.allowVerticalPlacement = this.writingModes?.includes(2);
          let r6 = (t7 && g3 || this.allowVerticalPlacement) && Xh(b3.toString());
          this.calculateGlyphDependencies(b3, p3, e7, r6);
          for (let e8 of b3.sections) e8.image && (f5[e8.image.name] = true);
        }
      }
      i5.get(`symbol-placement`) === `line` && (this.features = Vh(this.features)), this.sortFeaturesByKey && this.features.sort((e6, t6) => e6.sortKey - t6.sortKey);
    }
    update(e5, t5, n5) {
      this.stateDependentLayers.length && (this.text.programConfigurations.updatePaintArrays(e5, t5, this.layers, { imagePositions: n5 }), this.icon.programConfigurations.updatePaintArrays(e5, t5, this.layers, { imagePositions: n5 }));
    }
    addFeatures({ options: e5, canonical: t5, glyphMap: n5, glyphPositions: r5, iconMap: i5, iconPositions: a5, showCollisionBoxes: o5 }) {
      _1({ bucket: this, glyphMap: n5, glyphPositions: r5, imageMap: i5, imagePositions: a5, showCollisionBoxes: o5, canonical: t5, subdivisionGranularity: e5.subdivisionGranularity, hasPromoteId: e5.featureIndex.promoteId != null });
    }
    isEmpty() {
      return this.symbolInstances.length === 0;
    }
    uploadPending() {
      return !this.uploaded || this.text.programConfigurations.needsUpload || this.icon.programConfigurations.needsUpload;
    }
    upload(e5) {
      !this.uploaded && this.hasDebugData() && (this.textCollisionBox.upload(e5), this.iconCollisionBox.upload(e5)), this.text.upload(e5, this.sortFeaturesByY, !this.uploaded, this.text.programConfigurations.needsUpload), this.icon.upload(e5, this.sortFeaturesByY, !this.uploaded, this.icon.programConfigurations.needsUpload), this.uploaded = true;
    }
    destroyDebugData() {
      this.textCollisionBox.destroy(), this.iconCollisionBox.destroy();
    }
    destroy() {
      this.text.destroy(), this.icon.destroy(), this.hasDebugData() && this.destroyDebugData();
    }
    addToLineVertexArray(e5, t5) {
      let n5 = this.lineVertexArray.length;
      if (e5.segment !== void 0) {
        let n6 = e5.dist(t5[e5.segment + 1]), r5 = e5.dist(t5[e5.segment]), i5 = {};
        for (let r6 = e5.segment + 1; r6 < t5.length; r6++) i5[r6] = { x: t5[r6].x, y: t5[r6].y, tileUnitDistanceFromAnchor: n6 }, r6 < t5.length - 1 && (n6 += t5[r6 + 1].dist(t5[r6]));
        for (let n7 = e5.segment || 0; n7 >= 0; n7--) i5[n7] = { x: t5[n7].x, y: t5[n7].y, tileUnitDistanceFromAnchor: r5 }, n7 > 0 && (r5 += t5[n7 - 1].dist(t5[n7]));
        for (let e6 = 0; e6 < t5.length; e6++) {
          let t6 = i5[e6];
          this.lineVertexArray.emplaceBack(t6.x, t6.y, t6.tileUnitDistanceFromAnchor);
        }
      }
      return { lineStartIndex: n5, lineLength: this.lineVertexArray.length - n5 };
    }
    addSymbols(e5, t5, n5, r5, i5, a5, o5, s5, c5, l5, u, d5, f5) {
      let p3 = e5.indexArray, m3 = e5.layoutVertexArray, h3 = e5.segments.prepareSegment(4 * t5.length, m3, p3, this.canOverlap ? a5.sortKey : void 0), g3 = this.glyphOffsetArray.length, _3 = h3.vertexLength, v3 = this.allowVerticalPlacement && o5 === 2 ? Math.PI / 2 : 0, y3 = a5.text && a5.text.sections;
      for (let r6 = 0; r6 < t5.length; r6++) {
        let { tl: i6, tr: o6, bl: c6, br: l6, tex: u5, pixelOffsetTL: g5, pixelOffsetBR: _5, minFontScaleX: b3, minFontScaleY: x3, glyphOffset: S3, isSDF: C3, sectionIndex: w3 } = t5[r6], T3 = h3.vertexLength, E3 = S3[1];
        O1(m3, s5.x, s5.y, i6.x, E3 + i6.y, u5.x, u5.y, n5, C3, g5.x, g5.y, b3, x3, f5), O1(m3, s5.x, s5.y, o6.x, E3 + o6.y, u5.x + u5.w, u5.y, n5, C3, _5.x, g5.y, b3, x3, f5), O1(m3, s5.x, s5.y, c6.x, E3 + c6.y, u5.x, u5.y + u5.h, n5, C3, g5.x, _5.y, b3, x3, f5), O1(m3, s5.x, s5.y, l6.x, E3 + l6.y, u5.x + u5.w, u5.y + u5.h, n5, C3, _5.x, _5.y, b3, x3, f5), k1(e5.dynamicLayoutVertexArray, s5, v3), p3.emplaceBack(T3, T3 + 2, T3 + 1), p3.emplaceBack(T3 + 1, T3 + 2, T3 + 3), h3.vertexLength += 4, h3.primitiveLength += 2, this.glyphOffsetArray.emplaceBack(S3[0]), (r6 === t5.length - 1 || w3 !== t5[r6 + 1].sectionIndex) && e5.programConfigurations.populatePaintArrays(m3.length, a5, a5.index, { imagePositions: {}, canonical: d5, formattedSection: y3?.[w3] });
      }
      e5.placedSymbolArray.emplaceBack(s5.x, s5.y, g3, this.glyphOffsetArray.length - g3, _3, c5, l5, s5.segment, n5 ? n5[0] : 0, n5 ? n5[1] : 0, r5[0], r5[1], o5, 0, false, 0, u, f5);
    }
    _addCollisionDebugVertex(e5, t5, n5, r5, i5, a5) {
      return t5.emplaceBack(0, 0), e5.emplaceBack(n5.x, n5.y, r5, i5, Math.round(a5.x), Math.round(a5.y));
    }
    addCollisionDebugVertices(e5, t5, n5, r5, i5, a5, o5) {
      let s5 = i5.segments.prepareSegment(4, i5.layoutVertexArray, i5.indexArray), c5 = s5.vertexLength, u = i5.layoutVertexArray, d5 = i5.collisionVertexArray, f5 = o5.anchorX, p3 = o5.anchorY;
      this._addCollisionDebugVertex(u, d5, a5, f5, p3, new l(e5, t5)), this._addCollisionDebugVertex(u, d5, a5, f5, p3, new l(n5, t5)), this._addCollisionDebugVertex(u, d5, a5, f5, p3, new l(n5, r5)), this._addCollisionDebugVertex(u, d5, a5, f5, p3, new l(e5, r5)), s5.vertexLength += 4;
      let m3 = i5.indexArray;
      m3.emplaceBack(c5, c5 + 1), m3.emplaceBack(c5 + 1, c5 + 2), m3.emplaceBack(c5 + 2, c5 + 3), m3.emplaceBack(c5 + 3, c5), s5.primitiveLength += 4;
    }
    addDebugCollisionBoxes(e5, t5, n5, r5) {
      for (let i5 = e5; i5 < t5; i5++) {
        let e6 = this.collisionBoxArray.get(i5), t6 = e6.x1, a5 = e6.y1, o5 = e6.x2, s5 = e6.y2;
        this.addCollisionDebugVertices(t6, a5, o5, s5, r5 ? this.textCollisionBox : this.iconCollisionBox, e6.anchorPoint, n5);
      }
    }
    generateCollisionDebugBuffers() {
      this.hasDebugData() && this.destroyDebugData(), this.textCollisionBox = new N1(Gs, sh.members, Js), this.iconCollisionBox = new N1(Gs, sh.members, Js);
      for (let e5 = 0; e5 < this.symbolInstances.length; e5++) {
        let t5 = this.symbolInstances.get(e5);
        this.addDebugCollisionBoxes(t5.textBoxStartIndex, t5.textBoxEndIndex, t5, true), this.addDebugCollisionBoxes(t5.verticalTextBoxStartIndex, t5.verticalTextBoxEndIndex, t5, true), this.addDebugCollisionBoxes(t5.iconBoxStartIndex, t5.iconBoxEndIndex, t5, false), this.addDebugCollisionBoxes(t5.verticalIconBoxStartIndex, t5.verticalIconBoxEndIndex, t5, false);
      }
    }
    _deserializeCollisionBoxesForSymbol(e5, t5, n5, r5, i5, a5, o5, s5, c5) {
      let l5 = {};
      for (let r6 = t5; r6 < n5; r6++) {
        let t6 = e5.get(r6);
        l5.textBox = { x1: t6.x1, y1: t6.y1, x2: t6.x2, y2: t6.y2, anchorPointX: t6.anchorPointX, anchorPointY: t6.anchorPointY }, l5.textFeatureIndex = t6.featureIndex;
        break;
      }
      for (let t6 = r5; t6 < i5; t6++) {
        let n6 = e5.get(t6);
        l5.verticalTextBox = { x1: n6.x1, y1: n6.y1, x2: n6.x2, y2: n6.y2, anchorPointX: n6.anchorPointX, anchorPointY: n6.anchorPointY }, l5.verticalTextFeatureIndex = n6.featureIndex;
        break;
      }
      for (let t6 = a5; t6 < o5; t6++) {
        let n6 = e5.get(t6);
        l5.iconBox = { x1: n6.x1, y1: n6.y1, x2: n6.x2, y2: n6.y2, anchorPointX: n6.anchorPointX, anchorPointY: n6.anchorPointY }, l5.iconFeatureIndex = n6.featureIndex;
        break;
      }
      for (let t6 = s5; t6 < c5; t6++) {
        let n6 = e5.get(t6);
        l5.verticalIconBox = { x1: n6.x1, y1: n6.y1, x2: n6.x2, y2: n6.y2, anchorPointX: n6.anchorPointX, anchorPointY: n6.anchorPointY }, l5.verticalIconFeatureIndex = n6.featureIndex;
        break;
      }
      return l5;
    }
    deserializeCollisionBoxes(e5) {
      this.collisionArrays = [];
      for (let t5 = 0; t5 < this.symbolInstances.length; t5++) {
        let n5 = this.symbolInstances.get(t5);
        this.collisionArrays.push(this._deserializeCollisionBoxesForSymbol(e5, n5.textBoxStartIndex, n5.textBoxEndIndex, n5.verticalTextBoxStartIndex, n5.verticalTextBoxEndIndex, n5.iconBoxStartIndex, n5.iconBoxEndIndex, n5.verticalIconBoxStartIndex, n5.verticalIconBoxEndIndex));
      }
    }
    hasTextData() {
      return this.text.segments.get().length > 0;
    }
    hasIconData() {
      return this.icon.segments.get().length > 0;
    }
    hasDebugData() {
      return this.textCollisionBox && this.iconCollisionBox;
    }
    hasTextCollisionBoxData() {
      return this.hasDebugData() && this.textCollisionBox.segments.get().length > 0;
    }
    hasIconCollisionBoxData() {
      return this.hasDebugData() && this.iconCollisionBox.segments.get().length > 0;
    }
    addIndicesForPlacedSymbol(e5, t5) {
      let n5 = e5.placedSymbolArray.get(t5), r5 = n5.vertexStartIndex + n5.numGlyphs * 4;
      for (let t6 = n5.vertexStartIndex; t6 < r5; t6 += 4) e5.indexArray.emplaceBack(t6, t6 + 2, t6 + 1), e5.indexArray.emplaceBack(t6 + 1, t6 + 2, t6 + 3);
    }
    getSortedSymbolIndexes(e5) {
      if (this.sortedAngle === e5 && this.symbolInstanceIndexes !== void 0) return this.symbolInstanceIndexes;
      let t5 = Math.sin(e5), n5 = Math.cos(e5), r5 = [], i5 = [], a5 = [];
      for (let e6 = 0; e6 < this.symbolInstances.length; ++e6) {
        a5.push(e6);
        let o5 = this.symbolInstances.get(e6);
        r5.push(Math.round(t5 * o5.anchorX + n5 * o5.anchorY) | 0), i5.push(o5.featureIndex);
      }
      return a5.sort((e6, t6) => r5[e6] - r5[t6] || i5[t6] - i5[e6]), a5;
    }
    addToSortKeyRanges(e5, t5) {
      let n5 = this.sortKeyRanges[this.sortKeyRanges.length - 1];
      n5?.sortKey === t5 ? n5.symbolInstanceEnd = e5 + 1 : this.sortKeyRanges.push({ sortKey: t5, symbolInstanceStart: e5, symbolInstanceEnd: e5 + 1 });
    }
    sortFeatures(e5) {
      if (this.sortFeaturesByY && this.sortedAngle !== e5 && !(this.text.segments.get().length > 1 || this.icon.segments.get().length > 1)) {
        this.symbolInstanceIndexes = this.getSortedSymbolIndexes(e5), this.sortedAngle = e5, this.text.indexArray.clear(), this.icon.indexArray.clear(), this.featureSortOrder = [];
        for (let e6 of this.symbolInstanceIndexes) {
          let t5 = this.symbolInstances.get(e6);
          this.featureSortOrder.push(t5.featureIndex);
          let n5 = [t5.rightJustifiedTextSymbolIndex, t5.centerJustifiedTextSymbolIndex, t5.leftJustifiedTextSymbolIndex];
          for (let e7 = 0; e7 < n5.length; e7++) {
            let t6 = n5[e7];
            t6 >= 0 && n5.indexOf(t6) === e7 && this.addIndicesForPlacedSymbol(this.text, t6);
          }
          t5.verticalPlacedTextSymbolIndex >= 0 && this.addIndicesForPlacedSymbol(this.text, t5.verticalPlacedTextSymbolIndex), t5.placedIconSymbolIndex >= 0 && this.addIndicesForPlacedSymbol(this.icon, t5.placedIconSymbolIndex), t5.verticalPlacedIconSymbolIndex >= 0 && this.addIndicesForPlacedSymbol(this.icon, t5.verticalPlacedIconSymbolIndex);
        }
        this.text.indexBuffer && this.text.indexBuffer.updateData(this.text.indexArray), this.icon.indexBuffer && this.icon.indexBuffer.updateData(this.icon.indexArray);
      }
    }
  };
  function F1(e5) {
    return e5.every((e6) => e6.every(Mc));
  }
  H(`SymbolBucket`, P1, { omit: [`layers`, `collisionBoxArray`, `features`, `compareText`] });
  function I1(e5, t5) {
    return t5.replace(/{([^{}]+)}/g, (t6, n5) => e5 && n5 in e5 ? String(e5[n5]) : ``);
  }
  let L1;
  const R1 = () => L1 ||= new Ho({ "symbol-placement": new W(P.layout_symbol[`symbol-placement`], `symbol-placement`), "symbol-spacing": new W(P.layout_symbol[`symbol-spacing`], `symbol-spacing`), "symbol-avoid-edges": new W(P.layout_symbol[`symbol-avoid-edges`], `symbol-avoid-edges`), "symbol-sort-key": new G(P.layout_symbol[`symbol-sort-key`], `symbol-sort-key`), "symbol-z-order": new W(P.layout_symbol[`symbol-z-order`], `symbol-z-order`), "icon-allow-overlap": new W(P.layout_symbol[`icon-allow-overlap`], `icon-allow-overlap`), "icon-overlap": new W(P.layout_symbol[`icon-overlap`], `icon-overlap`), "icon-ignore-placement": new W(P.layout_symbol[`icon-ignore-placement`], `icon-ignore-placement`), "icon-optional": new W(P.layout_symbol[`icon-optional`], `icon-optional`), "icon-rotation-alignment": new G(P.layout_symbol[`icon-rotation-alignment`], `icon-rotation-alignment`), "icon-size": new G(P.layout_symbol[`icon-size`], `icon-size`), "icon-text-fit": new W(P.layout_symbol[`icon-text-fit`], `icon-text-fit`), "icon-text-fit-padding": new W(P.layout_symbol[`icon-text-fit-padding`], `icon-text-fit-padding`), "icon-image": new G(P.layout_symbol[`icon-image`], `icon-image`), "icon-rotate": new G(P.layout_symbol[`icon-rotate`], `icon-rotate`), "icon-padding": new G(P.layout_symbol[`icon-padding`], `icon-padding`), "icon-keep-upright": new W(P.layout_symbol[`icon-keep-upright`], `icon-keep-upright`), "icon-offset": new G(P.layout_symbol[`icon-offset`], `icon-offset`), "icon-anchor": new G(P.layout_symbol[`icon-anchor`], `icon-anchor`), "icon-pitch-alignment": new W(P.layout_symbol[`icon-pitch-alignment`], `icon-pitch-alignment`), "text-pitch-alignment": new W(P.layout_symbol[`text-pitch-alignment`], `text-pitch-alignment`), "text-rotation-alignment": new W(P.layout_symbol[`text-rotation-alignment`], `text-rotation-alignment`), "text-field": new G(P.layout_symbol[`text-field`], `text-field`), "text-font": new G(P.layout_symbol[`text-font`], `text-font`), "text-size": new G(P.layout_symbol[`text-size`], `text-size`), "text-max-width": new G(P.layout_symbol[`text-max-width`], `text-max-width`), "text-line-height": new W(P.layout_symbol[`text-line-height`], `text-line-height`), "text-letter-spacing": new G(P.layout_symbol[`text-letter-spacing`], `text-letter-spacing`), "text-justify": new G(P.layout_symbol[`text-justify`], `text-justify`), "text-radial-offset": new G(P.layout_symbol[`text-radial-offset`], `text-radial-offset`), "text-variable-anchor": new W(P.layout_symbol[`text-variable-anchor`], `text-variable-anchor`), "text-variable-anchor-offset": new G(P.layout_symbol[`text-variable-anchor-offset`], `text-variable-anchor-offset`), "text-anchor": new G(P.layout_symbol[`text-anchor`], `text-anchor`), "text-max-angle": new W(P.layout_symbol[`text-max-angle`], `text-max-angle`), "text-writing-mode": new W(P.layout_symbol[`text-writing-mode`], `text-writing-mode`), "text-rotate": new G(P.layout_symbol[`text-rotate`], `text-rotate`), "text-padding": new W(P.layout_symbol[`text-padding`], `text-padding`), "text-keep-upright": new W(P.layout_symbol[`text-keep-upright`], `text-keep-upright`), "text-transform": new G(P.layout_symbol[`text-transform`], `text-transform`), "text-offset": new G(P.layout_symbol[`text-offset`], `text-offset`), "text-allow-overlap": new W(P.layout_symbol[`text-allow-overlap`], `text-allow-overlap`), "text-overlap": new W(P.layout_symbol[`text-overlap`], `text-overlap`), "text-ignore-placement": new W(P.layout_symbol[`text-ignore-placement`], `text-ignore-placement`), "text-optional": new W(P.layout_symbol[`text-optional`], `text-optional`), "symbol-height-offset": new G(P.layout_symbol[`symbol-height-offset`], `symbol-height-offset`), "symbol-height-anchor": new W(P.layout_symbol[`symbol-height-anchor`], `symbol-height-anchor`) });
  let z1;
  const B1 = () => z1 ||= new Ho({ "icon-opacity": new G(P.paint_symbol[`icon-opacity`], `icon-opacity`), "icon-color": new G(P.paint_symbol[`icon-color`], `icon-color`), "icon-halo-color": new G(P.paint_symbol[`icon-halo-color`], `icon-halo-color`), "icon-halo-width": new G(P.paint_symbol[`icon-halo-width`], `icon-halo-width`), "icon-halo-blur": new G(P.paint_symbol[`icon-halo-blur`], `icon-halo-blur`), "icon-translate": new W(P.paint_symbol[`icon-translate`], `icon-translate`), "icon-translate-anchor": new W(P.paint_symbol[`icon-translate-anchor`], `icon-translate-anchor`), "text-opacity": new G(P.paint_symbol[`text-opacity`], `text-opacity`), "text-color": new G(P.paint_symbol[`text-color`], `text-color`, { runtimeType: et, getOverride: (e5) => e5.textColor, hasOverride: (e5) => !!e5.textColor }), "text-halo-color": new G(P.paint_symbol[`text-halo-color`], `text-halo-color`), "text-halo-width": new G(P.paint_symbol[`text-halo-width`], `text-halo-width`), "text-halo-blur": new G(P.paint_symbol[`text-halo-blur`], `text-halo-blur`), "text-translate": new W(P.paint_symbol[`text-translate`], `text-translate`), "text-translate-anchor": new W(P.paint_symbol[`text-translate-anchor`], `text-translate-anchor`) });
  var V1 = { get paint() {
    return B1();
  }, get layout() {
    return R1();
  } }, H1 = class {
    constructor(e5) {
      if (e5.property.overrides === void 0) throw Error(`overrides must be provided to instantiate FormatSectionOverride class`);
      this.type = e5.property.overrides ? e5.property.overrides.runtimeType : $e, this.defaultValue = e5;
    }
    evaluate(e5) {
      if (e5.formattedSection) {
        let t5 = this.defaultValue.property.overrides;
        if (t5?.hasOverride(e5.formattedSection)) return t5.getOverride(e5.formattedSection);
      }
      return e5.feature && e5.featureState ? this.defaultValue.evaluate(e5.feature, e5.featureState) : this.defaultValue.property.specification.default;
    }
    eachChild(e5) {
      this.defaultValue.isConstant() || e5(this.defaultValue.value._styleExpression.expression);
    }
    outputDefined() {
      return false;
    }
    serialize() {
      return null;
    }
  };
  H(`FormatSectionOverride`, H1, { omit: [`defaultValue`] });
  var U1 = class e5 extends Go {
    constructor(e6, t5) {
      super(e6, V1, t5);
    }
    recalculate(e6, t5) {
      super.recalculate(e6, t5);
      let n5 = this.layout.get(`icon-rotation-alignment`);
      if ((n5.value.kind !== `constant` || n5.value.value === `auto`) && (this.layout._values[`icon-rotation-alignment`] = new Fo(n5.property, { kind: `constant`, value: this.layout.get(`symbol-placement`) === `point` ? `viewport` : `map` }, n5.parameters)), this.layout.get(`text-rotation-alignment`) === `auto` && (this.layout.get(`symbol-placement`) === `point` ? this.layout._values[`text-rotation-alignment`] = `viewport` : this.layout._values[`text-rotation-alignment`] = `map`), this.layout.get(`text-pitch-alignment`) === `auto` && (this.layout._values[`text-pitch-alignment`] = this.layout.get(`text-rotation-alignment`) === `map` ? `map` : `viewport`), this.layout.get(`icon-pitch-alignment`) === `auto` && (this.layout._values[`icon-pitch-alignment`] = this.layout.get(`icon-rotation-alignment`).constantOr(`viewport`)), this.layout.get(`symbol-placement`) === `point`) {
        let e7 = this.layout.get(`text-writing-mode`);
        if (e7) {
          let t6 = [];
          for (let n6 of e7) t6.includes(n6) || t6.push(n6);
          this.layout._values[`text-writing-mode`] = t6;
        } else this.layout._values[`text-writing-mode`] = [`horizontal`];
      }
      this._setPaintOverrides();
    }
    getValueAndResolveTokens(e6, t5, n5, r5) {
      let i5 = this.layout.get(e6).evaluate(t5, {}, n5, r5), a5 = this._unevaluatedLayout._values[e6];
      return !a5.isDataDriven() && !ba(a5.value) && i5 ? I1(t5.properties, i5) : i5;
    }
    createBucket(e6) {
      return new P1(e6);
    }
    queryRadius() {
      return 0;
    }
    queryIntersectsFeature() {
      throw Error(`Should take a different path in FeatureIndex`);
    }
    _setPaintOverrides() {
      for (let t5 of V1.paint.overridableProperties) {
        if (!e5.hasPaintOverride(this.layout, t5)) continue;
        let n5 = this.paint.get(t5), r5 = new _a(new H1(n5), `layers[${this.id}].paint.${n5.property.name}`, n5.property.specification), i5 = null;
        i5 = n5.value.kind === `constant` || n5.value.kind === `source` ? new Sa(`source`, r5) : new Ca(`composite`, r5, n5.value.zoomStops), this.paint._values[t5] = new Fo(n5.property, i5, n5.parameters);
      }
    }
    _paintPropertyRequiresRelayout(t5, n5, r5) {
      return !this.layout || n5.isDataDriven() || r5.isDataDriven() ? false : e5.hasPaintOverride(this.layout, t5);
    }
    static hasPaintOverride(e6, t5) {
      let n5 = e6.get(`text-field`), r5 = V1.paint.properties[t5], i5 = false, a5 = (e7) => {
        for (let t6 of e7) if (r5.overrides?.hasOverride(t6)) {
          i5 = true;
          return;
        }
      };
      if (n5.value.kind === `constant` && n5.value.value instanceof yn) a5(n5.value.value.sections);
      else if (n5.value.kind === `source` || n5.value.kind === `composite`) {
        let e7 = (t7) => {
          if (!i5) {
            if (t7 instanceof jn && kn(t7.value) === at) {
              let e8 = t7.value;
              a5(e8.sections);
            } else t7 instanceof Tr ? a5(t7.sections) : t7.eachChild(e7);
          }
        }, t6 = n5.value;
        t6._styleExpression && e7(t6._styleExpression.expression);
      }
      return i5;
    }
  };
  function W1(e5, t5, n5, r5 = 1) {
    let i5 = e5.get(`icon-padding`).evaluate(t5, {}, n5)?.values;
    return [i5[0] * r5, i5[1] * r5, i5[2] * r5, i5[3] * r5];
  }
  function G1(e5, t5) {
    switch (e5.type) {
      case `circle`:
        return new Ku(e5, t5);
      case `fill`:
        return new Cf(e5, t5);
      case `fill-extrusion`:
        return new Hf(e5, t5);
      case `heatmap`:
        return new rp(e5, t5);
      case `line`:
        return new nh(e5, t5);
      case `symbol`:
        return new U1(e5, t5);
      default:
        return null;
    }
  }
  var K1 = class {
    constructor(e5, t5) {
      this.feature = e5, this.type = e5.type, this.properties = e5.tags ? e5.tags : {}, this.extent = t5, `id` in e5 && (typeof e5.id == `string` ? this.id = parseInt(e5.id, 10) : typeof e5.id == `number` && !isNaN(e5.id) && (this.id = e5.id));
    }
    loadGeometry() {
      let e5 = [], t5 = this.feature.type === 1 ? [this.feature.geometry] : this.feature.geometry;
      for (let n5 of t5) {
        let t6 = [];
        for (let e6 of n5) t6.push(new l(e6[0], e6[1]));
        e5.push(t6);
      }
      return e5;
    }
  };
  const q1 = `_geojsonTileLayer`;
  var J1 = class {
    constructor(e5, t5) {
      this.layers = { [q1]: this }, this.name = q1, this.version = t5 ? t5.version : 1, this.extent = t5 ? t5.extent : 4096, this.length = e5.length, this.features = e5;
    }
    feature(e5) {
      return new K1(this.features[e5], this.extent);
    }
  };
  function Y1(e5, t5 = ``) {
    let n5 = new Ng();
    return X1(e5, n5, t5), n5.finish();
  }
  function X1(e5, t5, n5 = ``) {
    for (let r5 in e5.layers) t5.writeMessage(3, (e6, t6) => Z1(e6, t6, n5), e5.layers[r5]);
  }
  function Z1(e5, t5, n5 = ``) {
    t5.writeVarintField(15, e5.version || 1), t5.writeStringField(1, e5.name || ``), t5.writeVarintField(5, e5.extent || 4096);
    let r5 = { jsonPrefix: n5, keys: [], values: [], keycache: {}, valuecache: {} };
    for (let n6 = 0; n6 < e5.length; n6++) r5.feature = e5.feature(n6), t5.writeMessage(2, Q1, r5);
    let i5 = r5.keys;
    for (let e6 of i5) t5.writeStringField(3, e6);
    let a5 = r5.values;
    for (let e6 of a5) t5.writeMessage(4, r0, e6);
  }
  function Q1(e5, t5) {
    if (!e5.feature) return;
    let n5 = e5.feature;
    n5.id !== void 0 && t5.writeVarintField(1, n5.id), t5.writeMessage(2, $1, e5), t5.writeVarintField(3, n5.type), t5.writeMessage(4, n0, n5);
  }
  function $1(e5, t5) {
    for (let n5 in e5.feature?.properties) {
      let r5 = e5.feature.properties[n5], i5 = e5.keycache[n5];
      if (r5 == null) continue;
      i5 === void 0 && (e5.keys.push(n5), i5 = e5.keys.length - 1, e5.keycache[n5] = i5), t5.writeVarint(i5), typeof r5 != `string` && typeof r5 != `boolean` && typeof r5 != `number` && (r5 = e5.jsonPrefix + JSON.stringify(r5));
      let a5 = typeof r5 + `:` + r5, o5 = e5.valuecache[a5];
      o5 === void 0 && (e5.values.push(r5), o5 = e5.values.length - 1, e5.valuecache[a5] = o5), t5.writeVarint(o5);
    }
  }
  function e0(e5, t5) {
    return (t5 << 3) + (e5 & 7);
  }
  function t0(e5) {
    return e5 << 1 ^ e5 >> 31;
  }
  function n0(e5, t5) {
    let n5 = e5.loadGeometry(), r5 = e5.type, i5 = 0, a5 = 0;
    for (let o5 of n5) {
      let n6 = 1;
      r5 === 1 && (n6 = o5.length), t5.writeVarint(e0(1, n6));
      let s5 = o5[o5.length - 1], c5 = r5 === 3 && o5.length > 1 && s5.x === o5[0].x && s5.y === o5[0].y ? o5.length - 1 : o5.length;
      for (let e6 = 0; e6 < c5; e6++) {
        e6 === 1 && r5 !== 1 && t5.writeVarint(e0(2, c5 - 1));
        let n7 = o5[e6].x - i5, s6 = o5[e6].y - a5;
        t5.writeVarint(t0(n7)), t5.writeVarint(t0(s6)), i5 += n7, a5 += s6;
      }
      e5.type === 3 && t5.writeVarint(e0(7, 1));
    }
  }
  function r0(e5, t5) {
    let n5 = typeof e5;
    n5 === `string` ? t5.writeStringField(1, e5) : n5 === `boolean` ? t5.writeBooleanField(7, e5) : n5 === `number` && (e5 % 1 == 0 ? e5 < 0 ? t5.writeSVarintField(6, e5) : t5.writeVarintField(5, e5) : t5.writeDoubleField(3, e5));
  }
  var i0 = class {
    constructor(e5) {
      this._stringToNumber = {}, this._numberToString = [];
      for (let t5 = 0; t5 < e5.length; t5++) {
        let n5 = e5[t5];
        this._stringToNumber[n5] = t5, this._numberToString[t5] = n5;
      }
    }
    encode(e5) {
      return this._stringToNumber[e5];
    }
    decode(e5) {
      if (e5 >= this._numberToString.length) throw Error(`Out of bounds. Index requested n=${e5} can't be >= this._numberToString.length ${this._numberToString.length}`);
      return this._numberToString[e5];
    }
  }, a0 = class e5 {
    static {
      this.worldCoordinateHelpers = /* @__PURE__ */ new WeakMap();
    }
    constructor(t5, n5, r5, i5, a5, o5) {
      this.type = `Feature`, this._vectorTileFeature = t5, this._x = r5, this._y = i5, this._z = n5, o5 !== cl && e5.worldCoordinateHelpers.set(this, o5);
      for (let e6 in t5.properties) typeof t5.properties[e6] == `string` && t5.properties[e6].startsWith(`__$json__:`) && (t5.properties[e6] = JSON.parse(t5.properties[e6].slice(10)));
      this.properties = t5.properties, this.id = a5;
    }
    projectPoint(e6, t5, n5, r5, i5) {
      if (i5) {
        let a5 = i5.lngLatFromWorld((e6.x + t5) / r5, (e6.y + n5) / r5);
        return [a5.lng, a5.lat];
      }
      return [(e6.x + t5) * 360 / r5 - 180, 360 / Math.PI * Math.atan(Math.exp((1 - (e6.y + n5) * 2 / r5) * Math.PI)) - 90];
    }
    projectLine(e6, t5, n5, r5, i5) {
      return e6.map((e7) => this.projectPoint(e7, t5, n5, r5, i5));
    }
    get geometry() {
      if (this._geometry) return this._geometry;
      let t5 = this._vectorTileFeature, n5 = e5.worldCoordinateHelpers.get(this), r5 = t5.extent * 2 ** this._z, i5 = t5.extent * this._x, a5 = t5.extent * this._y, o5 = t5.loadGeometry();
      switch (t5.type) {
        case 1: {
          let e6 = [];
          for (let t7 of o5) e6.push(t7[0]);
          let t6 = this.projectLine(e6, i5, a5, r5, n5);
          this._geometry = e6.length === 1 ? { type: `Point`, coordinates: t6[0] } : { type: `MultiPoint`, coordinates: t6 };
          break;
        }
        case 2: {
          let e6 = o5.map((e7) => this.projectLine(e7, i5, a5, r5, n5));
          this._geometry = e6.length === 1 ? { type: `LineString`, coordinates: e6[0] } : { type: `MultiLineString`, coordinates: e6 };
          break;
        }
        case 3: {
          let e6 = Of(o5), t6 = [];
          for (let o6 of e6) t6.push(o6.map((e7) => this.projectLine(e7, i5, a5, r5, n5)));
          this._geometry = t6.length === 1 ? { type: `Polygon`, coordinates: t6[0] } : { type: `MultiPolygon`, coordinates: t6 };
          break;
        }
        default:
          throw Error(`unknown feature type: ${t5.type}`);
      }
      return this._geometry;
    }
    set geometry(e6) {
      this._geometry = e6;
    }
    toJSON() {
      let e6 = { geometry: this.geometry };
      for (let t5 in this) t5 !== `_geometry` && t5 !== `_vectorTileFeature` && t5 !== `_x` && t5 !== `_y` && t5 !== `_z` && (e6[t5] = this[t5]);
      return e6;
    }
  }, o0 = class {
    constructor(e5, t5, n5) {
      this._name = e5, this.dataBuffer = t5, typeof n5 == `number` ? this._size = n5 : (this.nullabilityBuffer = n5, this._size = n5.size());
    }
    getValue(e5) {
      return this.nullabilityBuffer && !this.nullabilityBuffer.get(e5) ? null : this.getValueFromBuffer(e5);
    }
    has(e5) {
      return this.nullabilityBuffer?.get(e5) || !this.nullabilityBuffer;
    }
    get name() {
      return this._name;
    }
    get size() {
      return this._size;
    }
  }, s0 = class extends o0 {
  }, c0 = class extends s0 {
    getValueFromBuffer(e5) {
      return this.dataBuffer[e5];
    }
  }, l0 = class extends s0 {
    getValueFromBuffer(e5) {
      return this.dataBuffer[e5];
    }
  }, u0 = class extends o0 {
    constructor(e5, t5, n5, r5) {
      super(e5, t5, r5), this.delta = n5;
    }
  }, d0 = class extends u0 {
    constructor(e5, t5, n5, r5, i5) {
      super(e5, i5 ? Int32Array.of(t5) : Uint32Array.of(t5), n5, r5);
    }
    getValueFromBuffer(e5) {
      return this.dataBuffer[0] + e5 * this.delta;
    }
  }, f0 = class extends o0 {
    constructor(e5, t5, n5, r5) {
      super(e5, r5 ? Int32Array.of(t5) : Uint32Array.of(t5), n5);
    }
    getValueFromBuffer(e5) {
      return this.dataBuffer[0];
    }
  }, p0 = class {
    constructor(e5, t5, n5, r5, i5 = 4096) {
      if (this._name = e5, this._geometryVector = t5, this._idVector = n5, this._propertyVectors = r5, this._extent = i5, e5.length === 0) throw Error(`Missing layer name`);
    }
    get name() {
      return this._name;
    }
    get idVector() {
      return this._idVector;
    }
    get geometryVector() {
      return this._geometryVector;
    }
    get propertyVectors() {
      return this._propertyVectors ?? [];
    }
    getPropertyVector(e5) {
      return this.propertyVectorsMap ||= new Map(this.propertyVectors.map((e6) => [e6.name, e6])), this.propertyVectorsMap.get(e5);
    }
    get numFeatures() {
      return this.geometryVector.numGeometries;
    }
    get extent() {
      return this._extent;
    }
    getFeatures() {
      let e5 = [], t5 = this.geometryVector.getGeometries();
      for (let n5 = 0; n5 < this.numFeatures; n5++) {
        let r5;
        if (this.idVector) {
          let e6 = this.idVector.getValue(n5);
          e6 !== null && (r5 = this.containsMaxSafeIntegerValues(this.idVector) ? Number(e6) : e6);
        }
        let i5 = { coordinates: t5[n5], type: this.geometryVector.geometryType(n5) }, a5 = {};
        for (let e6 of this.propertyVectors) {
          if (!e6) continue;
          let t6 = e6.name, r6 = e6.getValue(n5);
          r6 !== null && (a5[t6] = r6);
        }
        e5.push({ id: r5, geometry: i5, properties: a5 });
      }
      return e5;
    }
    containsMaxSafeIntegerValues(e5) {
      return e5 instanceof c0 || e5 instanceof f0 || e5 instanceof d0 || e5 instanceof l0;
    }
  };
  const m0 = { FEATURE: 0 }, Y = { BOOLEAN: 0, INT_8: 1, UINT_8: 2, INT_32: 3, UINT_32: 4, INT_64: 5, UINT_64: 6, FLOAT: 7, DOUBLE: 8, STRING: 9 }, h0 = { GEOMETRY: 0, STRUCT: 1, MAP: 2 }, g0 = { ID: 0 };
  var _0 = class {
    constructor(e5) {
      this.value = e5;
    }
    get() {
      return this.value;
    }
    set(e5) {
      this.value = e5;
    }
    increment() {
      return this.value++;
    }
    add(e5) {
      this.value += e5;
    }
  }, X;
  (function(e5) {
    e5.NONE = `NONE`, e5.DELTA = `DELTA`, e5.COMPONENTWISE_DELTA = `COMPONENTWISE_DELTA`, e5.RLE = `RLE`, e5.MORTON = `MORTON`;
  })(X ||= {});
  var v0;
  (function(e5) {
    e5.NONE = `NONE`, e5.FAST_PFOR = `FAST_PFOR`, e5.VARINT = `VARINT`;
  })(v0 ||= {});
  const y0 = /* @__PURE__ */ new Uint32Array(33);
  y0[0] = 0;
  for (let e5 = 1; e5 <= 32; e5++) y0[e5] = e5 === 32 ? 4294967295 : 4294967295 >>> 32 - e5;
  const b0 = y0, x0 = 65536;
  function S0(e5, t5) {
    return e5 - e5 % t5;
  }
  function C0(e5) {
    return S0(e5 + 31, 32);
  }
  function w0(e5) {
    if (!Number.isFinite(e5) || e5 <= 0) return x0;
    let t5 = S0(Math.floor(e5), 256);
    return t5 === 0 ? 256 : t5;
  }
  function T0(e5) {
    let t5 = e5 >>> 0;
    return ((t5 & 255) << 24 | (t5 & 65280) << 8 | t5 >>> 8 & 65280 | t5 >>> 24 & 255) >>> 0;
  }
  function E0(e5, t5, n5, r5) {
    let i5 = r5, a5 = e5[t5] >>> 0, o5 = e5[t5 + 1] >>> 0;
    n5[i5++] = a5 >>> 0 & 3, n5[i5++] = a5 >>> 2 & 3, n5[i5++] = a5 >>> 4 & 3, n5[i5++] = a5 >>> 6 & 3, n5[i5++] = a5 >>> 8 & 3, n5[i5++] = a5 >>> 10 & 3, n5[i5++] = a5 >>> 12 & 3, n5[i5++] = a5 >>> 14 & 3, n5[i5++] = a5 >>> 16 & 3, n5[i5++] = a5 >>> 18 & 3, n5[i5++] = a5 >>> 20 & 3, n5[i5++] = a5 >>> 22 & 3, n5[i5++] = a5 >>> 24 & 3, n5[i5++] = a5 >>> 26 & 3, n5[i5++] = a5 >>> 28 & 3, n5[i5++] = a5 >>> 30 & 3, n5[i5++] = o5 >>> 0 & 3, n5[i5++] = o5 >>> 2 & 3, n5[i5++] = o5 >>> 4 & 3, n5[i5++] = o5 >>> 6 & 3, n5[i5++] = o5 >>> 8 & 3, n5[i5++] = o5 >>> 10 & 3, n5[i5++] = o5 >>> 12 & 3, n5[i5++] = o5 >>> 14 & 3, n5[i5++] = o5 >>> 16 & 3, n5[i5++] = o5 >>> 18 & 3, n5[i5++] = o5 >>> 20 & 3, n5[i5++] = o5 >>> 22 & 3, n5[i5++] = o5 >>> 24 & 3, n5[i5++] = o5 >>> 26 & 3, n5[i5++] = o5 >>> 28 & 3, n5[i5] = o5 >>> 30 & 3;
  }
  function D0(e5, t5, n5, r5) {
    let i5 = r5, a5 = e5[t5] >>> 0, o5 = e5[t5 + 1] >>> 0, s5 = e5[t5 + 2] >>> 0;
    n5[i5++] = a5 >>> 0 & 7, n5[i5++] = a5 >>> 3 & 7, n5[i5++] = a5 >>> 6 & 7, n5[i5++] = a5 >>> 9 & 7, n5[i5++] = a5 >>> 12 & 7, n5[i5++] = a5 >>> 15 & 7, n5[i5++] = a5 >>> 18 & 7, n5[i5++] = a5 >>> 21 & 7, n5[i5++] = a5 >>> 24 & 7, n5[i5++] = a5 >>> 27 & 7, n5[i5++] = (a5 >>> 30 | (o5 & 1) << 2) & 7, n5[i5++] = o5 >>> 1 & 7, n5[i5++] = o5 >>> 4 & 7, n5[i5++] = o5 >>> 7 & 7, n5[i5++] = o5 >>> 10 & 7, n5[i5++] = o5 >>> 13 & 7, n5[i5++] = o5 >>> 16 & 7, n5[i5++] = o5 >>> 19 & 7, n5[i5++] = o5 >>> 22 & 7, n5[i5++] = o5 >>> 25 & 7, n5[i5++] = o5 >>> 28 & 7, n5[i5++] = (o5 >>> 31 | (s5 & 3) << 1) & 7, n5[i5++] = s5 >>> 2 & 7, n5[i5++] = s5 >>> 5 & 7, n5[i5++] = s5 >>> 8 & 7, n5[i5++] = s5 >>> 11 & 7, n5[i5++] = s5 >>> 14 & 7, n5[i5++] = s5 >>> 17 & 7, n5[i5++] = s5 >>> 20 & 7, n5[i5++] = s5 >>> 23 & 7, n5[i5++] = s5 >>> 26 & 7, n5[i5] = s5 >>> 29 & 7;
  }
  function O0(e5, t5, n5, r5) {
    let i5 = r5, a5 = e5[t5] >>> 0, o5 = e5[t5 + 1] >>> 0, s5 = e5[t5 + 2] >>> 0, c5 = e5[t5 + 3] >>> 0;
    n5[i5++] = a5 >>> 0 & 15, n5[i5++] = a5 >>> 4 & 15, n5[i5++] = a5 >>> 8 & 15, n5[i5++] = a5 >>> 12 & 15, n5[i5++] = a5 >>> 16 & 15, n5[i5++] = a5 >>> 20 & 15, n5[i5++] = a5 >>> 24 & 15, n5[i5++] = a5 >>> 28 & 15, n5[i5++] = o5 >>> 0 & 15, n5[i5++] = o5 >>> 4 & 15, n5[i5++] = o5 >>> 8 & 15, n5[i5++] = o5 >>> 12 & 15, n5[i5++] = o5 >>> 16 & 15, n5[i5++] = o5 >>> 20 & 15, n5[i5++] = o5 >>> 24 & 15, n5[i5++] = o5 >>> 28 & 15, n5[i5++] = s5 >>> 0 & 15, n5[i5++] = s5 >>> 4 & 15, n5[i5++] = s5 >>> 8 & 15, n5[i5++] = s5 >>> 12 & 15, n5[i5++] = s5 >>> 16 & 15, n5[i5++] = s5 >>> 20 & 15, n5[i5++] = s5 >>> 24 & 15, n5[i5++] = s5 >>> 28 & 15, n5[i5++] = c5 >>> 0 & 15, n5[i5++] = c5 >>> 4 & 15, n5[i5++] = c5 >>> 8 & 15, n5[i5++] = c5 >>> 12 & 15, n5[i5++] = c5 >>> 16 & 15, n5[i5++] = c5 >>> 20 & 15, n5[i5++] = c5 >>> 24 & 15, n5[i5] = c5 >>> 28 & 15;
  }
  function k0(e5, t5, n5, r5) {
    let i5 = r5, a5 = e5[t5] >>> 0, o5 = e5[t5 + 1] >>> 0, s5 = e5[t5 + 2] >>> 0, c5 = e5[t5 + 3] >>> 0, l5 = e5[t5 + 4] >>> 0;
    n5[i5++] = a5 >>> 0 & 31, n5[i5++] = a5 >>> 5 & 31, n5[i5++] = a5 >>> 10 & 31, n5[i5++] = a5 >>> 15 & 31, n5[i5++] = a5 >>> 20 & 31, n5[i5++] = a5 >>> 25 & 31, n5[i5++] = (a5 >>> 30 | (o5 & 7) << 2) & 31, n5[i5++] = o5 >>> 3 & 31, n5[i5++] = o5 >>> 8 & 31, n5[i5++] = o5 >>> 13 & 31, n5[i5++] = o5 >>> 18 & 31, n5[i5++] = o5 >>> 23 & 31, n5[i5++] = (o5 >>> 28 | (s5 & 1) << 4) & 31, n5[i5++] = s5 >>> 1 & 31, n5[i5++] = s5 >>> 6 & 31, n5[i5++] = s5 >>> 11 & 31, n5[i5++] = s5 >>> 16 & 31, n5[i5++] = s5 >>> 21 & 31, n5[i5++] = s5 >>> 26 & 31, n5[i5++] = (s5 >>> 31 | (c5 & 15) << 1) & 31, n5[i5++] = c5 >>> 4 & 31, n5[i5++] = c5 >>> 9 & 31, n5[i5++] = c5 >>> 14 & 31, n5[i5++] = c5 >>> 19 & 31, n5[i5++] = c5 >>> 24 & 31, n5[i5++] = (c5 >>> 29 | (l5 & 3) << 3) & 31, n5[i5++] = l5 >>> 2 & 31, n5[i5++] = l5 >>> 7 & 31, n5[i5++] = l5 >>> 12 & 31, n5[i5++] = l5 >>> 17 & 31, n5[i5++] = l5 >>> 22 & 31, n5[i5] = l5 >>> 27 & 31;
  }
  function A0(e5, t5, n5, r5) {
    let i5 = r5, a5 = e5[t5] >>> 0, o5 = e5[t5 + 1] >>> 0, s5 = e5[t5 + 2] >>> 0, c5 = e5[t5 + 3] >>> 0, l5 = e5[t5 + 4] >>> 0, u = e5[t5 + 5] >>> 0;
    n5[i5++] = a5 >>> 0 & 63, n5[i5++] = a5 >>> 6 & 63, n5[i5++] = a5 >>> 12 & 63, n5[i5++] = a5 >>> 18 & 63, n5[i5++] = a5 >>> 24 & 63, n5[i5++] = (a5 >>> 30 | (o5 & 15) << 2) & 63, n5[i5++] = o5 >>> 4 & 63, n5[i5++] = o5 >>> 10 & 63, n5[i5++] = o5 >>> 16 & 63, n5[i5++] = o5 >>> 22 & 63, n5[i5++] = (o5 >>> 28 | (s5 & 3) << 4) & 63, n5[i5++] = s5 >>> 2 & 63, n5[i5++] = s5 >>> 8 & 63, n5[i5++] = s5 >>> 14 & 63, n5[i5++] = s5 >>> 20 & 63, n5[i5++] = s5 >>> 26 & 63, n5[i5++] = c5 >>> 0 & 63, n5[i5++] = c5 >>> 6 & 63, n5[i5++] = c5 >>> 12 & 63, n5[i5++] = c5 >>> 18 & 63, n5[i5++] = c5 >>> 24 & 63, n5[i5++] = (c5 >>> 30 | (l5 & 15) << 2) & 63, n5[i5++] = l5 >>> 4 & 63, n5[i5++] = l5 >>> 10 & 63, n5[i5++] = l5 >>> 16 & 63, n5[i5++] = l5 >>> 22 & 63, n5[i5++] = (l5 >>> 28 | (u & 3) << 4) & 63, n5[i5++] = u >>> 2 & 63, n5[i5++] = u >>> 8 & 63, n5[i5++] = u >>> 14 & 63, n5[i5++] = u >>> 20 & 63, n5[i5] = u >>> 26 & 63;
  }
  function j0(e5, t5, n5, r5) {
    let i5 = r5, a5 = e5[t5] >>> 0, o5 = e5[t5 + 1] >>> 0, s5 = e5[t5 + 2] >>> 0, c5 = e5[t5 + 3] >>> 0, l5 = e5[t5 + 4] >>> 0, u = e5[t5 + 5] >>> 0, d5 = e5[t5 + 6] >>> 0;
    n5[i5++] = a5 >>> 0 & 127, n5[i5++] = a5 >>> 7 & 127, n5[i5++] = a5 >>> 14 & 127, n5[i5++] = a5 >>> 21 & 127, n5[i5++] = (a5 >>> 28 | (o5 & 7) << 4) & 127, n5[i5++] = o5 >>> 3 & 127, n5[i5++] = o5 >>> 10 & 127, n5[i5++] = o5 >>> 17 & 127, n5[i5++] = o5 >>> 24 & 127, n5[i5++] = (o5 >>> 31 | (s5 & 63) << 1) & 127, n5[i5++] = s5 >>> 6 & 127, n5[i5++] = s5 >>> 13 & 127, n5[i5++] = s5 >>> 20 & 127, n5[i5++] = (s5 >>> 27 | (c5 & 3) << 5) & 127, n5[i5++] = c5 >>> 2 & 127, n5[i5++] = c5 >>> 9 & 127, n5[i5++] = c5 >>> 16 & 127, n5[i5++] = c5 >>> 23 & 127, n5[i5++] = (c5 >>> 30 | (l5 & 31) << 2) & 127, n5[i5++] = l5 >>> 5 & 127, n5[i5++] = l5 >>> 12 & 127, n5[i5++] = l5 >>> 19 & 127, n5[i5++] = (l5 >>> 26 | (u & 1) << 6) & 127, n5[i5++] = u >>> 1 & 127, n5[i5++] = u >>> 8 & 127, n5[i5++] = u >>> 15 & 127, n5[i5++] = u >>> 22 & 127, n5[i5++] = (u >>> 29 | (d5 & 15) << 3) & 127, n5[i5++] = d5 >>> 4 & 127, n5[i5++] = d5 >>> 11 & 127, n5[i5++] = d5 >>> 18 & 127, n5[i5] = d5 >>> 25 & 127;
  }
  function M0(e5, t5, n5, r5) {
    let i5 = r5, a5 = e5[t5] >>> 0, o5 = e5[t5 + 1] >>> 0, s5 = e5[t5 + 2] >>> 0, c5 = e5[t5 + 3] >>> 0, l5 = e5[t5 + 4] >>> 0, u = e5[t5 + 5] >>> 0, d5 = e5[t5 + 6] >>> 0, f5 = e5[t5 + 7] >>> 0;
    n5[i5++] = a5 >>> 0 & 255, n5[i5++] = a5 >>> 8 & 255, n5[i5++] = a5 >>> 16 & 255, n5[i5++] = a5 >>> 24 & 255, n5[i5++] = o5 >>> 0 & 255, n5[i5++] = o5 >>> 8 & 255, n5[i5++] = o5 >>> 16 & 255, n5[i5++] = o5 >>> 24 & 255, n5[i5++] = s5 >>> 0 & 255, n5[i5++] = s5 >>> 8 & 255, n5[i5++] = s5 >>> 16 & 255, n5[i5++] = s5 >>> 24 & 255, n5[i5++] = c5 >>> 0 & 255, n5[i5++] = c5 >>> 8 & 255, n5[i5++] = c5 >>> 16 & 255, n5[i5++] = c5 >>> 24 & 255, n5[i5++] = l5 >>> 0 & 255, n5[i5++] = l5 >>> 8 & 255, n5[i5++] = l5 >>> 16 & 255, n5[i5++] = l5 >>> 24 & 255, n5[i5++] = u >>> 0 & 255, n5[i5++] = u >>> 8 & 255, n5[i5++] = u >>> 16 & 255, n5[i5++] = u >>> 24 & 255, n5[i5++] = d5 >>> 0 & 255, n5[i5++] = d5 >>> 8 & 255, n5[i5++] = d5 >>> 16 & 255, n5[i5++] = d5 >>> 24 & 255, n5[i5++] = f5 >>> 0 & 255, n5[i5++] = f5 >>> 8 & 255, n5[i5++] = f5 >>> 16 & 255, n5[i5] = f5 >>> 24 & 255;
  }
  function N0(e5, t5, n5, r5) {
    let i5 = r5, a5 = e5[t5] >>> 0, o5 = e5[t5 + 1] >>> 0, s5 = e5[t5 + 2] >>> 0, c5 = e5[t5 + 3] >>> 0, l5 = e5[t5 + 4] >>> 0, u = e5[t5 + 5] >>> 0, d5 = e5[t5 + 6] >>> 0, f5 = e5[t5 + 7] >>> 0, p3 = e5[t5 + 8] >>> 0;
    n5[i5++] = a5 >>> 0 & 511, n5[i5++] = a5 >>> 9 & 511, n5[i5++] = a5 >>> 18 & 511, n5[i5++] = (a5 >>> 27 | (o5 & 15) << 5) & 511, n5[i5++] = o5 >>> 4 & 511, n5[i5++] = o5 >>> 13 & 511, n5[i5++] = o5 >>> 22 & 511, n5[i5++] = (o5 >>> 31 | (s5 & 255) << 1) & 511, n5[i5++] = s5 >>> 8 & 511, n5[i5++] = s5 >>> 17 & 511, n5[i5++] = (s5 >>> 26 | (c5 & 7) << 6) & 511, n5[i5++] = c5 >>> 3 & 511, n5[i5++] = c5 >>> 12 & 511, n5[i5++] = c5 >>> 21 & 511, n5[i5++] = (c5 >>> 30 | (l5 & 127) << 2) & 511, n5[i5++] = l5 >>> 7 & 511, n5[i5++] = l5 >>> 16 & 511, n5[i5++] = (l5 >>> 25 | (u & 3) << 7) & 511, n5[i5++] = u >>> 2 & 511, n5[i5++] = u >>> 11 & 511, n5[i5++] = u >>> 20 & 511, n5[i5++] = (u >>> 29 | (d5 & 63) << 3) & 511, n5[i5++] = d5 >>> 6 & 511, n5[i5++] = d5 >>> 15 & 511, n5[i5++] = (d5 >>> 24 | (f5 & 1) << 8) & 511, n5[i5++] = f5 >>> 1 & 511, n5[i5++] = f5 >>> 10 & 511, n5[i5++] = f5 >>> 19 & 511, n5[i5++] = (f5 >>> 28 | (p3 & 31) << 4) & 511, n5[i5++] = p3 >>> 5 & 511, n5[i5++] = p3 >>> 14 & 511, n5[i5] = p3 >>> 23 & 511;
  }
  function P0(e5, t5, n5, r5) {
    let i5 = r5, a5 = e5[t5] >>> 0, o5 = e5[t5 + 1] >>> 0, s5 = e5[t5 + 2] >>> 0, c5 = e5[t5 + 3] >>> 0, l5 = e5[t5 + 4] >>> 0, u = e5[t5 + 5] >>> 0, d5 = e5[t5 + 6] >>> 0, f5 = e5[t5 + 7] >>> 0, p3 = e5[t5 + 8] >>> 0, m3 = e5[t5 + 9] >>> 0;
    n5[i5++] = a5 >>> 0 & 1023, n5[i5++] = a5 >>> 10 & 1023, n5[i5++] = a5 >>> 20 & 1023, n5[i5++] = (a5 >>> 30 | (o5 & 255) << 2) & 1023, n5[i5++] = o5 >>> 8 & 1023, n5[i5++] = o5 >>> 18 & 1023, n5[i5++] = (o5 >>> 28 | (s5 & 63) << 4) & 1023, n5[i5++] = s5 >>> 6 & 1023, n5[i5++] = s5 >>> 16 & 1023, n5[i5++] = (s5 >>> 26 | (c5 & 15) << 6) & 1023, n5[i5++] = c5 >>> 4 & 1023, n5[i5++] = c5 >>> 14 & 1023, n5[i5++] = (c5 >>> 24 | (l5 & 3) << 8) & 1023, n5[i5++] = l5 >>> 2 & 1023, n5[i5++] = l5 >>> 12 & 1023, n5[i5++] = l5 >>> 22 & 1023, n5[i5++] = u >>> 0 & 1023, n5[i5++] = u >>> 10 & 1023, n5[i5++] = u >>> 20 & 1023, n5[i5++] = (u >>> 30 | (d5 & 255) << 2) & 1023, n5[i5++] = d5 >>> 8 & 1023, n5[i5++] = d5 >>> 18 & 1023, n5[i5++] = (d5 >>> 28 | (f5 & 63) << 4) & 1023, n5[i5++] = f5 >>> 6 & 1023, n5[i5++] = f5 >>> 16 & 1023, n5[i5++] = (f5 >>> 26 | (p3 & 15) << 6) & 1023, n5[i5++] = p3 >>> 4 & 1023, n5[i5++] = p3 >>> 14 & 1023, n5[i5++] = (p3 >>> 24 | (m3 & 3) << 8) & 1023, n5[i5++] = m3 >>> 2 & 1023, n5[i5++] = m3 >>> 12 & 1023, n5[i5] = m3 >>> 22 & 1023;
  }
  function F0(e5, t5, n5, r5) {
    let i5 = r5, a5 = e5[t5] >>> 0, o5 = e5[t5 + 1] >>> 0, s5 = e5[t5 + 2] >>> 0, c5 = e5[t5 + 3] >>> 0, l5 = e5[t5 + 4] >>> 0, u = e5[t5 + 5] >>> 0, d5 = e5[t5 + 6] >>> 0, f5 = e5[t5 + 7] >>> 0, p3 = e5[t5 + 8] >>> 0, m3 = e5[t5 + 9] >>> 0, h3 = e5[t5 + 10] >>> 0;
    n5[i5++] = a5 >>> 0 & 2047, n5[i5++] = a5 >>> 11 & 2047, n5[i5++] = (a5 >>> 22 | (o5 & 1) << 10) & 2047, n5[i5++] = o5 >>> 1 & 2047, n5[i5++] = o5 >>> 12 & 2047, n5[i5++] = (o5 >>> 23 | (s5 & 3) << 9) & 2047, n5[i5++] = s5 >>> 2 & 2047, n5[i5++] = s5 >>> 13 & 2047, n5[i5++] = (s5 >>> 24 | (c5 & 7) << 8) & 2047, n5[i5++] = c5 >>> 3 & 2047, n5[i5++] = c5 >>> 14 & 2047, n5[i5++] = (c5 >>> 25 | (l5 & 15) << 7) & 2047, n5[i5++] = l5 >>> 4 & 2047, n5[i5++] = l5 >>> 15 & 2047, n5[i5++] = (l5 >>> 26 | (u & 31) << 6) & 2047, n5[i5++] = u >>> 5 & 2047, n5[i5++] = u >>> 16 & 2047, n5[i5++] = (u >>> 27 | (d5 & 63) << 5) & 2047, n5[i5++] = d5 >>> 6 & 2047, n5[i5++] = d5 >>> 17 & 2047, n5[i5++] = (d5 >>> 28 | (f5 & 127) << 4) & 2047, n5[i5++] = f5 >>> 7 & 2047, n5[i5++] = f5 >>> 18 & 2047, n5[i5++] = (f5 >>> 29 | (p3 & 255) << 3) & 2047, n5[i5++] = p3 >>> 8 & 2047, n5[i5++] = p3 >>> 19 & 2047, n5[i5++] = (p3 >>> 30 | (m3 & 511) << 2) & 2047, n5[i5++] = m3 >>> 9 & 2047, n5[i5++] = m3 >>> 20 & 2047, n5[i5++] = (m3 >>> 31 | (h3 & 1023) << 1) & 2047, n5[i5++] = h3 >>> 10 & 2047, n5[i5] = h3 >>> 21 & 2047;
  }
  function I0(e5, t5, n5, r5) {
    let i5 = r5, a5 = e5[t5] >>> 0, o5 = e5[t5 + 1] >>> 0, s5 = e5[t5 + 2] >>> 0, c5 = e5[t5 + 3] >>> 0, l5 = e5[t5 + 4] >>> 0, u = e5[t5 + 5] >>> 0, d5 = e5[t5 + 6] >>> 0, f5 = e5[t5 + 7] >>> 0, p3 = e5[t5 + 8] >>> 0, m3 = e5[t5 + 9] >>> 0, h3 = e5[t5 + 10] >>> 0, g3 = e5[t5 + 11] >>> 0;
    n5[i5++] = a5 >>> 0 & 4095, n5[i5++] = a5 >>> 12 & 4095, n5[i5++] = (a5 >>> 24 | (o5 & 15) << 8) & 4095, n5[i5++] = o5 >>> 4 & 4095, n5[i5++] = o5 >>> 16 & 4095, n5[i5++] = (o5 >>> 28 | (s5 & 255) << 4) & 4095, n5[i5++] = s5 >>> 8 & 4095, n5[i5++] = s5 >>> 20 & 4095, n5[i5++] = c5 >>> 0 & 4095, n5[i5++] = c5 >>> 12 & 4095, n5[i5++] = (c5 >>> 24 | (l5 & 15) << 8) & 4095, n5[i5++] = l5 >>> 4 & 4095, n5[i5++] = l5 >>> 16 & 4095, n5[i5++] = (l5 >>> 28 | (u & 255) << 4) & 4095, n5[i5++] = u >>> 8 & 4095, n5[i5++] = u >>> 20 & 4095, n5[i5++] = d5 >>> 0 & 4095, n5[i5++] = d5 >>> 12 & 4095, n5[i5++] = (d5 >>> 24 | (f5 & 15) << 8) & 4095, n5[i5++] = f5 >>> 4 & 4095, n5[i5++] = f5 >>> 16 & 4095, n5[i5++] = (f5 >>> 28 | (p3 & 255) << 4) & 4095, n5[i5++] = p3 >>> 8 & 4095, n5[i5++] = p3 >>> 20 & 4095, n5[i5++] = m3 >>> 0 & 4095, n5[i5++] = m3 >>> 12 & 4095, n5[i5++] = (m3 >>> 24 | (h3 & 15) << 8) & 4095, n5[i5++] = h3 >>> 4 & 4095, n5[i5++] = h3 >>> 16 & 4095, n5[i5++] = (h3 >>> 28 | (g3 & 255) << 4) & 4095, n5[i5++] = g3 >>> 8 & 4095, n5[i5] = g3 >>> 20 & 4095;
  }
  function L0(e5, t5, n5, r5) {
    let i5 = r5, a5 = e5[t5] >>> 0, o5 = e5[t5 + 1] >>> 0, s5 = e5[t5 + 2] >>> 0, c5 = e5[t5 + 3] >>> 0, l5 = e5[t5 + 4] >>> 0, u = e5[t5 + 5] >>> 0, d5 = e5[t5 + 6] >>> 0, f5 = e5[t5 + 7] >>> 0, p3 = e5[t5 + 8] >>> 0, m3 = e5[t5 + 9] >>> 0, h3 = e5[t5 + 10] >>> 0, g3 = e5[t5 + 11] >>> 0, _3 = e5[t5 + 12] >>> 0, v3 = e5[t5 + 13] >>> 0, y3 = e5[t5 + 14] >>> 0, b3 = e5[t5 + 15] >>> 0;
    n5[i5++] = a5 >>> 0 & 65535, n5[i5++] = a5 >>> 16 & 65535, n5[i5++] = o5 >>> 0 & 65535, n5[i5++] = o5 >>> 16 & 65535, n5[i5++] = s5 >>> 0 & 65535, n5[i5++] = s5 >>> 16 & 65535, n5[i5++] = c5 >>> 0 & 65535, n5[i5++] = c5 >>> 16 & 65535, n5[i5++] = l5 >>> 0 & 65535, n5[i5++] = l5 >>> 16 & 65535, n5[i5++] = u >>> 0 & 65535, n5[i5++] = u >>> 16 & 65535, n5[i5++] = d5 >>> 0 & 65535, n5[i5++] = d5 >>> 16 & 65535, n5[i5++] = f5 >>> 0 & 65535, n5[i5++] = f5 >>> 16 & 65535, n5[i5++] = p3 >>> 0 & 65535, n5[i5++] = p3 >>> 16 & 65535, n5[i5++] = m3 >>> 0 & 65535, n5[i5++] = m3 >>> 16 & 65535, n5[i5++] = h3 >>> 0 & 65535, n5[i5++] = h3 >>> 16 & 65535, n5[i5++] = g3 >>> 0 & 65535, n5[i5++] = g3 >>> 16 & 65535, n5[i5++] = _3 >>> 0 & 65535, n5[i5++] = _3 >>> 16 & 65535, n5[i5++] = v3 >>> 0 & 65535, n5[i5++] = v3 >>> 16 & 65535, n5[i5++] = y3 >>> 0 & 65535, n5[i5++] = y3 >>> 16 & 65535, n5[i5++] = b3 >>> 0 & 65535, n5[i5] = b3 >>> 16 & 65535;
  }
  function R0(e5, t5, n5, r5) {
    let i5 = r5, a5 = t5;
    for (let t6 = 0; t6 < 8; t6++) {
      let t7 = e5[a5++] >>> 0;
      n5[i5++] = t7 >>> 0 & 1, n5[i5++] = t7 >>> 1 & 1, n5[i5++] = t7 >>> 2 & 1, n5[i5++] = t7 >>> 3 & 1, n5[i5++] = t7 >>> 4 & 1, n5[i5++] = t7 >>> 5 & 1, n5[i5++] = t7 >>> 6 & 1, n5[i5++] = t7 >>> 7 & 1, n5[i5++] = t7 >>> 8 & 1, n5[i5++] = t7 >>> 9 & 1, n5[i5++] = t7 >>> 10 & 1, n5[i5++] = t7 >>> 11 & 1, n5[i5++] = t7 >>> 12 & 1, n5[i5++] = t7 >>> 13 & 1, n5[i5++] = t7 >>> 14 & 1, n5[i5++] = t7 >>> 15 & 1, n5[i5++] = t7 >>> 16 & 1, n5[i5++] = t7 >>> 17 & 1, n5[i5++] = t7 >>> 18 & 1, n5[i5++] = t7 >>> 19 & 1, n5[i5++] = t7 >>> 20 & 1, n5[i5++] = t7 >>> 21 & 1, n5[i5++] = t7 >>> 22 & 1, n5[i5++] = t7 >>> 23 & 1, n5[i5++] = t7 >>> 24 & 1, n5[i5++] = t7 >>> 25 & 1, n5[i5++] = t7 >>> 26 & 1, n5[i5++] = t7 >>> 27 & 1, n5[i5++] = t7 >>> 28 & 1, n5[i5++] = t7 >>> 29 & 1, n5[i5++] = t7 >>> 30 & 1, n5[i5++] = t7 >>> 31 & 1;
    }
  }
  function z0(e5, t5, n5, r5) {
    let i5 = r5, a5 = t5;
    for (let t6 = 0; t6 < 8; t6++) {
      let t7 = e5[a5++] >>> 0, r6 = e5[a5++] >>> 0;
      n5[i5++] = t7 >>> 0 & 3, n5[i5++] = t7 >>> 2 & 3, n5[i5++] = t7 >>> 4 & 3, n5[i5++] = t7 >>> 6 & 3, n5[i5++] = t7 >>> 8 & 3, n5[i5++] = t7 >>> 10 & 3, n5[i5++] = t7 >>> 12 & 3, n5[i5++] = t7 >>> 14 & 3, n5[i5++] = t7 >>> 16 & 3, n5[i5++] = t7 >>> 18 & 3, n5[i5++] = t7 >>> 20 & 3, n5[i5++] = t7 >>> 22 & 3, n5[i5++] = t7 >>> 24 & 3, n5[i5++] = t7 >>> 26 & 3, n5[i5++] = t7 >>> 28 & 3, n5[i5++] = t7 >>> 30 & 3, n5[i5++] = r6 >>> 0 & 3, n5[i5++] = r6 >>> 2 & 3, n5[i5++] = r6 >>> 4 & 3, n5[i5++] = r6 >>> 6 & 3, n5[i5++] = r6 >>> 8 & 3, n5[i5++] = r6 >>> 10 & 3, n5[i5++] = r6 >>> 12 & 3, n5[i5++] = r6 >>> 14 & 3, n5[i5++] = r6 >>> 16 & 3, n5[i5++] = r6 >>> 18 & 3, n5[i5++] = r6 >>> 20 & 3, n5[i5++] = r6 >>> 22 & 3, n5[i5++] = r6 >>> 24 & 3, n5[i5++] = r6 >>> 26 & 3, n5[i5++] = r6 >>> 28 & 3, n5[i5++] = r6 >>> 30 & 3;
    }
  }
  function B0(e5, t5, n5, r5) {
    let i5 = r5, a5 = t5;
    for (let t6 = 0; t6 < 8; t6++) {
      let t7 = e5[a5++] >>> 0, r6 = e5[a5++] >>> 0, o5 = e5[a5++] >>> 0;
      n5[i5++] = t7 >>> 0 & 7, n5[i5++] = t7 >>> 3 & 7, n5[i5++] = t7 >>> 6 & 7, n5[i5++] = t7 >>> 9 & 7, n5[i5++] = t7 >>> 12 & 7, n5[i5++] = t7 >>> 15 & 7, n5[i5++] = t7 >>> 18 & 7, n5[i5++] = t7 >>> 21 & 7, n5[i5++] = t7 >>> 24 & 7, n5[i5++] = t7 >>> 27 & 7, n5[i5++] = (t7 >>> 30 | (r6 & 1) << 2) & 7, n5[i5++] = r6 >>> 1 & 7, n5[i5++] = r6 >>> 4 & 7, n5[i5++] = r6 >>> 7 & 7, n5[i5++] = r6 >>> 10 & 7, n5[i5++] = r6 >>> 13 & 7, n5[i5++] = r6 >>> 16 & 7, n5[i5++] = r6 >>> 19 & 7, n5[i5++] = r6 >>> 22 & 7, n5[i5++] = r6 >>> 25 & 7, n5[i5++] = r6 >>> 28 & 7, n5[i5++] = (r6 >>> 31 | (o5 & 3) << 1) & 7, n5[i5++] = o5 >>> 2 & 7, n5[i5++] = o5 >>> 5 & 7, n5[i5++] = o5 >>> 8 & 7, n5[i5++] = o5 >>> 11 & 7, n5[i5++] = o5 >>> 14 & 7, n5[i5++] = o5 >>> 17 & 7, n5[i5++] = o5 >>> 20 & 7, n5[i5++] = o5 >>> 23 & 7, n5[i5++] = o5 >>> 26 & 7, n5[i5++] = o5 >>> 29 & 7;
    }
  }
  function V0(e5, t5, n5, r5) {
    let i5 = r5, a5 = t5;
    for (let t6 = 0; t6 < 8; t6++) {
      let t7 = e5[a5++] >>> 0, r6 = e5[a5++] >>> 0, o5 = e5[a5++] >>> 0, s5 = e5[a5++] >>> 0;
      n5[i5++] = t7 >>> 0 & 15, n5[i5++] = t7 >>> 4 & 15, n5[i5++] = t7 >>> 8 & 15, n5[i5++] = t7 >>> 12 & 15, n5[i5++] = t7 >>> 16 & 15, n5[i5++] = t7 >>> 20 & 15, n5[i5++] = t7 >>> 24 & 15, n5[i5++] = t7 >>> 28 & 15, n5[i5++] = r6 >>> 0 & 15, n5[i5++] = r6 >>> 4 & 15, n5[i5++] = r6 >>> 8 & 15, n5[i5++] = r6 >>> 12 & 15, n5[i5++] = r6 >>> 16 & 15, n5[i5++] = r6 >>> 20 & 15, n5[i5++] = r6 >>> 24 & 15, n5[i5++] = r6 >>> 28 & 15, n5[i5++] = o5 >>> 0 & 15, n5[i5++] = o5 >>> 4 & 15, n5[i5++] = o5 >>> 8 & 15, n5[i5++] = o5 >>> 12 & 15, n5[i5++] = o5 >>> 16 & 15, n5[i5++] = o5 >>> 20 & 15, n5[i5++] = o5 >>> 24 & 15, n5[i5++] = o5 >>> 28 & 15, n5[i5++] = s5 >>> 0 & 15, n5[i5++] = s5 >>> 4 & 15, n5[i5++] = s5 >>> 8 & 15, n5[i5++] = s5 >>> 12 & 15, n5[i5++] = s5 >>> 16 & 15, n5[i5++] = s5 >>> 20 & 15, n5[i5++] = s5 >>> 24 & 15, n5[i5++] = s5 >>> 28 & 15;
    }
  }
  function H0(e5, t5, n5, r5) {
    let i5 = r5, a5 = t5;
    for (let t6 = 0; t6 < 8; t6++) {
      let t7 = e5[a5++] >>> 0, r6 = e5[a5++] >>> 0, o5 = e5[a5++] >>> 0, s5 = e5[a5++] >>> 0, c5 = e5[a5++] >>> 0;
      n5[i5++] = t7 >>> 0 & 31, n5[i5++] = t7 >>> 5 & 31, n5[i5++] = t7 >>> 10 & 31, n5[i5++] = t7 >>> 15 & 31, n5[i5++] = t7 >>> 20 & 31, n5[i5++] = t7 >>> 25 & 31, n5[i5++] = (t7 >>> 30 | (r6 & 7) << 2) & 31, n5[i5++] = r6 >>> 3 & 31, n5[i5++] = r6 >>> 8 & 31, n5[i5++] = r6 >>> 13 & 31, n5[i5++] = r6 >>> 18 & 31, n5[i5++] = r6 >>> 23 & 31, n5[i5++] = (r6 >>> 28 | (o5 & 1) << 4) & 31, n5[i5++] = o5 >>> 1 & 31, n5[i5++] = o5 >>> 6 & 31, n5[i5++] = o5 >>> 11 & 31, n5[i5++] = o5 >>> 16 & 31, n5[i5++] = o5 >>> 21 & 31, n5[i5++] = o5 >>> 26 & 31, n5[i5++] = (o5 >>> 31 | (s5 & 15) << 1) & 31, n5[i5++] = s5 >>> 4 & 31, n5[i5++] = s5 >>> 9 & 31, n5[i5++] = s5 >>> 14 & 31, n5[i5++] = s5 >>> 19 & 31, n5[i5++] = s5 >>> 24 & 31, n5[i5++] = (s5 >>> 29 | (c5 & 3) << 3) & 31, n5[i5++] = c5 >>> 2 & 31, n5[i5++] = c5 >>> 7 & 31, n5[i5++] = c5 >>> 12 & 31, n5[i5++] = c5 >>> 17 & 31, n5[i5++] = c5 >>> 22 & 31, n5[i5++] = c5 >>> 27 & 31;
    }
  }
  function U0(e5, t5, n5, r5) {
    let i5 = r5, a5 = t5;
    for (let t6 = 0; t6 < 8; t6++) {
      let t7 = e5[a5++] >>> 0, r6 = e5[a5++] >>> 0, o5 = e5[a5++] >>> 0, s5 = e5[a5++] >>> 0, c5 = e5[a5++] >>> 0, l5 = e5[a5++] >>> 0;
      n5[i5++] = t7 >>> 0 & 63, n5[i5++] = t7 >>> 6 & 63, n5[i5++] = t7 >>> 12 & 63, n5[i5++] = t7 >>> 18 & 63, n5[i5++] = t7 >>> 24 & 63, n5[i5++] = (t7 >>> 30 | (r6 & 15) << 2) & 63, n5[i5++] = r6 >>> 4 & 63, n5[i5++] = r6 >>> 10 & 63, n5[i5++] = r6 >>> 16 & 63, n5[i5++] = r6 >>> 22 & 63, n5[i5++] = (r6 >>> 28 | (o5 & 3) << 4) & 63, n5[i5++] = o5 >>> 2 & 63, n5[i5++] = o5 >>> 8 & 63, n5[i5++] = o5 >>> 14 & 63, n5[i5++] = o5 >>> 20 & 63, n5[i5++] = o5 >>> 26 & 63, n5[i5++] = s5 >>> 0 & 63, n5[i5++] = s5 >>> 6 & 63, n5[i5++] = s5 >>> 12 & 63, n5[i5++] = s5 >>> 18 & 63, n5[i5++] = s5 >>> 24 & 63, n5[i5++] = (s5 >>> 30 | (c5 & 15) << 2) & 63, n5[i5++] = c5 >>> 4 & 63, n5[i5++] = c5 >>> 10 & 63, n5[i5++] = c5 >>> 16 & 63, n5[i5++] = c5 >>> 22 & 63, n5[i5++] = (c5 >>> 28 | (l5 & 3) << 4) & 63, n5[i5++] = l5 >>> 2 & 63, n5[i5++] = l5 >>> 8 & 63, n5[i5++] = l5 >>> 14 & 63, n5[i5++] = l5 >>> 20 & 63, n5[i5++] = l5 >>> 26 & 63;
    }
  }
  function W0(e5, t5, n5, r5) {
    let i5 = r5, a5 = t5;
    for (let t6 = 0; t6 < 8; t6++) {
      let t7 = e5[a5++] >>> 0, r6 = e5[a5++] >>> 0, o5 = e5[a5++] >>> 0, s5 = e5[a5++] >>> 0, c5 = e5[a5++] >>> 0, l5 = e5[a5++] >>> 0, u = e5[a5++] >>> 0;
      n5[i5++] = t7 >>> 0 & 127, n5[i5++] = t7 >>> 7 & 127, n5[i5++] = t7 >>> 14 & 127, n5[i5++] = t7 >>> 21 & 127, n5[i5++] = (t7 >>> 28 | (r6 & 7) << 4) & 127, n5[i5++] = r6 >>> 3 & 127, n5[i5++] = r6 >>> 10 & 127, n5[i5++] = r6 >>> 17 & 127, n5[i5++] = r6 >>> 24 & 127, n5[i5++] = (r6 >>> 31 | (o5 & 63) << 1) & 127, n5[i5++] = o5 >>> 6 & 127, n5[i5++] = o5 >>> 13 & 127, n5[i5++] = o5 >>> 20 & 127, n5[i5++] = (o5 >>> 27 | (s5 & 3) << 5) & 127, n5[i5++] = s5 >>> 2 & 127, n5[i5++] = s5 >>> 9 & 127, n5[i5++] = s5 >>> 16 & 127, n5[i5++] = s5 >>> 23 & 127, n5[i5++] = (s5 >>> 30 | (c5 & 31) << 2) & 127, n5[i5++] = c5 >>> 5 & 127, n5[i5++] = c5 >>> 12 & 127, n5[i5++] = c5 >>> 19 & 127, n5[i5++] = (c5 >>> 26 | (l5 & 1) << 6) & 127, n5[i5++] = l5 >>> 1 & 127, n5[i5++] = l5 >>> 8 & 127, n5[i5++] = l5 >>> 15 & 127, n5[i5++] = l5 >>> 22 & 127, n5[i5++] = (l5 >>> 29 | (u & 15) << 3) & 127, n5[i5++] = u >>> 4 & 127, n5[i5++] = u >>> 11 & 127, n5[i5++] = u >>> 18 & 127, n5[i5++] = u >>> 25 & 127;
    }
  }
  function G0(e5, t5, n5, r5) {
    let i5 = r5, a5 = t5;
    for (let t6 = 0; t6 < 8; t6++) {
      let t7 = e5[a5++] >>> 0, r6 = e5[a5++] >>> 0, o5 = e5[a5++] >>> 0, s5 = e5[a5++] >>> 0, c5 = e5[a5++] >>> 0, l5 = e5[a5++] >>> 0, u = e5[a5++] >>> 0, d5 = e5[a5++] >>> 0;
      n5[i5++] = t7 >>> 0 & 255, n5[i5++] = t7 >>> 8 & 255, n5[i5++] = t7 >>> 16 & 255, n5[i5++] = t7 >>> 24 & 255, n5[i5++] = r6 >>> 0 & 255, n5[i5++] = r6 >>> 8 & 255, n5[i5++] = r6 >>> 16 & 255, n5[i5++] = r6 >>> 24 & 255, n5[i5++] = o5 >>> 0 & 255, n5[i5++] = o5 >>> 8 & 255, n5[i5++] = o5 >>> 16 & 255, n5[i5++] = o5 >>> 24 & 255, n5[i5++] = s5 >>> 0 & 255, n5[i5++] = s5 >>> 8 & 255, n5[i5++] = s5 >>> 16 & 255, n5[i5++] = s5 >>> 24 & 255, n5[i5++] = c5 >>> 0 & 255, n5[i5++] = c5 >>> 8 & 255, n5[i5++] = c5 >>> 16 & 255, n5[i5++] = c5 >>> 24 & 255, n5[i5++] = l5 >>> 0 & 255, n5[i5++] = l5 >>> 8 & 255, n5[i5++] = l5 >>> 16 & 255, n5[i5++] = l5 >>> 24 & 255, n5[i5++] = u >>> 0 & 255, n5[i5++] = u >>> 8 & 255, n5[i5++] = u >>> 16 & 255, n5[i5++] = u >>> 24 & 255, n5[i5++] = d5 >>> 0 & 255, n5[i5++] = d5 >>> 8 & 255, n5[i5++] = d5 >>> 16 & 255, n5[i5++] = d5 >>> 24 & 255;
    }
  }
  function K0(e5, t5, n5, r5) {
    let i5 = r5, a5 = t5;
    for (let t6 = 0; t6 < 128; t6++) {
      let t7 = e5[a5++] >>> 0;
      n5[i5++] = t7 & 65535, n5[i5++] = t7 >>> 16 & 65535;
    }
  }
  function q0(e5, t5, n5, r5, i5) {
    let a5 = b0[i5] >>> 0, o5 = t5, s5 = 0, c5 = e5[o5] >>> 0, l5 = r5;
    for (let t6 = 0; t6 < 8; t6++) {
      for (let t7 = 0; t7 < 32; t7++) if (s5 + i5 <= 32) {
        let r6 = c5 >>> s5 & a5;
        n5[l5 + t7] = r6 | 0, s5 += i5, s5 === 32 && (s5 = 0, o5++, t7 !== 31 && (c5 = e5[o5] >>> 0));
      } else {
        let r6 = 32 - s5, u = c5 >>> s5;
        o5++, c5 = e5[o5] >>> 0;
        let d5 = i5 - r6, f5 = -1 >>> 32 - d5 >>> 0, p3 = (u | (c5 & f5) << r6) & a5;
        n5[l5 + t7] = p3 | 0, s5 = d5;
      }
      l5 += 32, s5 = 0, t6 < 7 && (c5 = e5[o5] >>> 0);
    }
  }
  const J0 = w0(x0), Y0 = 3 * J0 / 256 + J0 | 0;
  function X0() {
    let e5 = new Uint8Array(Y0);
    return { dataToBePacked: Array(33), dataPointers: /* @__PURE__ */ new Int32Array(33), byteContainer: e5, byteContainerI32: new Int32Array(e5.buffer, e5.byteOffset, e5.byteLength >>> 2), exceptionSizes: /* @__PURE__ */ new Int32Array(33) };
  }
  function Z0(e5 = 16) {
    if (e5 < 0) throw RangeError(`initialEncodedWordCapacity must be >= 0, got ${e5}`);
    let t5 = Math.max(16, e5 | 0);
    return { encodedWords: new Uint32Array(t5), decoderWorkspace: X0() };
  }
  function Q0(e5, t5) {
    if (t5 <= e5.encodedWords.length) return e5.encodedWords;
    let n5 = new Uint32Array(Math.max(16, t5 * 2));
    return e5.encodedWords = n5, n5;
  }
  function $0(e5, t5, n5, r5) {
    r5.byteContainer.length < n5 && (r5.byteContainer = new Uint8Array(n5 * 2), r5.byteContainerI32 = void 0);
    let i5 = r5.byteContainer, a5 = n5 >>> 2;
    if (i5.byteOffset & 3) for (let n6 = 0; n6 < a5; n6 = n6 + 1 | 0) {
      let r6 = e5[t5 + n6 | 0] | 0, a6 = n6 << 2;
      i5[a6] = r6 & 255, i5[a6 + 1 | 0] = r6 >>> 8 & 255, i5[a6 + 2 | 0] = r6 >>> 16 & 255, i5[a6 + 3 | 0] = r6 >>> 24 & 255;
    }
    else {
      let n6 = r5.byteContainerI32;
      (!n6 || n6.buffer !== i5.buffer || n6.byteOffset !== i5.byteOffset || n6.length < a5) && (n6 = r5.byteContainerI32 = new Int32Array(i5.buffer, i5.byteOffset, i5.byteLength >>> 2)), n6.set(e5.subarray(t5, t5 + a5));
    }
    let o5 = n5 & 3;
    if (o5 > 0) {
      let n6 = e5[t5 + a5 | 0] | 0, r6 = a5 << 2;
      for (let e6 = 0; e6 < o5; e6 = e6 + 1 | 0) i5[r6 + e6 | 0] = n6 >>> (e6 << 3) & 255;
    }
    return i5;
  }
  function ev(e5, t5, n5) {
    let r5 = e5[t5++] | 0, i5 = n5.dataToBePacked;
    for (let a5 = 2; a5 <= 32; a5 = a5 + 1 | 0) {
      if (!(r5 >>> a5 - 1 & 1)) continue;
      if (t5 >= e5.length) throw Error(`FastPFOR decode: truncated exception stream header (bitWidth=${a5}, streamWordIndex=${t5}, needWords=1, availableWords=${e5.length - t5}, encodedWords=${e5.length})`);
      let o5 = e5[t5++] >>> 0, s5 = C0(o5), c5 = o5 * a5 + 31 >>> 5;
      if (t5 + c5 > e5.length) throw Error(`FastPFOR decode: truncated exception stream (bitWidth=${a5}, size=${o5}, streamWordIndex=${t5}, needWords=${c5}, availableWords=${e5.length - t5}, encodedWords=${e5.length})`);
      let l5 = i5[a5];
      (!l5 || l5.length < s5) && (l5 = i5[a5] = new Uint32Array(s5));
      let u = 0;
      for (; u < o5; u = u + 32 | 0) uv(e5, t5, l5, u, a5), t5 = t5 + a5 | 0;
      let d5 = u - o5 | 0;
      t5 = t5 - (d5 * a5 >>> 5) | 0, n5.exceptionSizes[a5] = o5;
    }
    return t5;
  }
  function tv(e5, t5, n5, r5, i5) {
    switch (i5) {
      case 1:
        R0(e5, t5, n5, r5);
        break;
      case 2:
        z0(e5, t5, n5, r5);
        break;
      case 3:
        B0(e5, t5, n5, r5);
        break;
      case 4:
        V0(e5, t5, n5, r5);
        break;
      case 5:
        H0(e5, t5, n5, r5);
        break;
      case 6:
        U0(e5, t5, n5, r5);
        break;
      case 7:
        W0(e5, t5, n5, r5);
        break;
      case 8:
        G0(e5, t5, n5, r5);
        break;
      case 16:
        K0(e5, t5, n5, r5);
        break;
      default:
        q0(e5, t5, n5, r5, i5);
    }
    return t5 + (i5 << 3) | 0;
  }
  function nv(e5, t5, n5, r5) {
    if (n5 + 2 > t5) throw Error(`FastPFOR decode: byteContainer underflow at block=${r5} (need 2 bytes for [bitWidth, exceptionCount], bytePos=${n5}, byteSize=${t5})`);
    let i5 = e5[n5++], a5 = e5[n5++];
    if (i5 > 32) throw Error(`FastPFOR decode: invalid bitWidth=${i5} at block=${r5} (expected 0..32). This likely indicates corrupted or truncated input.`);
    return { bitWidth: i5, exceptionCount: a5, bytePosIn: n5 };
  }
  function rv(e5, t5, n5, r5, i5, a5) {
    if (n5 + 1 > t5) throw Error(`FastPFOR decode: exception header underflow at block=${a5} (need 1 byte for maxBits, bytePos=${n5}, byteSize=${t5})`);
    let o5 = e5[n5++];
    if (o5 < r5 || o5 > 32) throw Error(`FastPFOR decode: invalid maxBits=${o5} at block=${a5} (bitWidth=${r5}, expected ${r5}..32)`);
    let s5 = o5 - r5 | 0;
    if (s5 < 1 || s5 > 32) throw Error(`FastPFOR decode: invalid exceptionBitWidth=${s5} at block=${a5} (bitWidth=${r5}, maxBits=${o5})`);
    if (n5 + i5 > t5) throw Error(`FastPFOR decode: exception positions underflow at block=${a5} (need=${i5}, have=${t5 - n5})`);
    return { maxBits: o5, exceptionBitWidth: s5, bytePosIn: n5 };
  }
  function iv(e5, t5, n5, r5, i5, a5, o5, s5, c5) {
    let { maxBits: l5, exceptionBitWidth: u, bytePosIn: d5 } = rv(i5, a5, o5, n5, r5, c5);
    if (o5 = d5, u === 1) {
      let a6 = 1 << n5;
      for (let n6 = 0; n6 < r5; n6 = n6 + 1 | 0) {
        let n7 = i5[o5++];
        e5[n7 + t5 | 0] |= a6;
      }
      return o5;
    }
    let f5 = s5.dataToBePacked[u];
    if (!f5) throw Error(`FastPFOR decode: missing exception stream for exceptionBitWidth=${u} (bitWidth=${n5}, maxBits=${l5}) at block ${c5}`);
    let p3 = s5.dataPointers, m3 = p3[u] | 0, h3 = s5.exceptionSizes[u] | 0;
    if (m3 + r5 > h3) throw Error(`FastPFOR decode: exception stream overflow for exceptionBitWidth=${u} (ptr=${m3}, need ${r5}, size=${h3}) at block ${c5}`);
    for (let a6 = 0; a6 < r5; a6 = a6 + 1 | 0) {
      let r6 = i5[o5++], a7 = f5[m3++] | 0;
      e5[r6 + t5 | 0] |= a7 << n5;
    }
    return p3[u] = m3, o5;
  }
  function av(e5, t5, n5, r5, i5, a5, o5, s5, c5, l5) {
    let u = n5 | 0, d5 = 0;
    for (let t6 = 0; t6 < o5; t6 = t6 + 1 | 0) {
      let n6 = nv(s5, c5, d5, t6);
      d5 = n6.bytePosIn;
      let r6 = n6.bitWidth, o6 = n6.exceptionCount, f5 = a5 + t6 * 256 | 0;
      switch (r6) {
        case 0:
          i5.fill(0, f5, f5 + 256);
          break;
        case 32:
          for (let t7 = 0; t7 < 256; t7 = t7 + 1 | 0) i5[f5 + t7 | 0] = e5[u + t7 | 0] | 0;
          u = u + 256 | 0;
          break;
        default:
          u = tv(e5, u, i5, f5, r6);
      }
      o6 > 0 && (d5 = iv(i5, f5, r6, o6, s5, c5, d5, l5, t6));
    }
    if (u !== r5) throw Error(`FastPFOR decode: packed region mismatch (pageStart=${t5}, packedStart=${n5}, consumedPackedEnd=${u}, expectedPackedEnd=${r5}, packedWords=${r5 - n5}, encoded.length=${e5.length})`);
  }
  function ov(e5, t5, n5, r5, i5, a5) {
    let o5 = n5 | 0, s5 = e5[o5] | 0;
    if (s5 <= 0 || o5 + s5 > e5.length - 1) throw Error(`FastPFOR decode: invalid whereMeta=${s5} at pageStart=${o5} (expected > 0 and pageStart+whereMeta < encoded.length=${e5.length})`);
    let c5 = o5 + 1 | 0, l5 = o5 + s5 | 0, u = e5[l5] >>> 0, d5 = u + 3 >>> 2, f5 = l5 + 1, p3 = f5 + d5;
    if (p3 >= e5.length) throw Error(`FastPFOR decode: invalid byteSize=${u} (metaInts=${d5}, pageStart=${o5}, packedEnd=${l5}, byteContainerStart=${f5}) causes bitmapPos=${p3} out of bounds (encoded.length=${e5.length})`);
    let m3 = $0(e5, f5, u, a5), h3 = u, g3 = ev(e5, p3, a5);
    return a5.dataPointers.fill(0), av(e5, o5, c5, l5, t5, r5 | 0, i5 / 256 | 0, m3, h3, a5), g3;
  }
  function sv(e5, t5, n5, r5, i5, a5) {
    let o5 = r5 + S0(i5, 256), s5 = r5, c5 = n5;
    for (; s5 !== o5; ) {
      let n6 = Math.min(J0, o5 - s5);
      c5 = ov(e5, t5, c5, s5, n6, a5), s5 = s5 + n6 | 0;
    }
    return c5;
  }
  function cv(e5, t5, n5, r5, i5, a5) {
    if (a5 === 0) return t5;
    let o5 = 0, s5 = t5, c5 = t5 + n5, l5 = i5, u = i5, d5 = i5 + a5, f5 = 0, p3 = 0;
    for (; s5 < c5 && u < d5; ) {
      let t6 = e5[s5] >>> o5 & 255;
      if (o5 += 8, s5 += o5 >>> 5, o5 &= 31, f5 |= (t6 & 127) << p3, t6 & 128) r5[u++] = f5 | 0, f5 = 0, p3 = 0;
      else if (p3 += 7, p3 > 28) throw Error(`FastPFOR VByte: unterminated value (expected MSB=1 terminator within 5 bytes; shift=${p3}, partial=${f5}, decoded=${u - l5}/${a5}, inPos=${s5}, inEnd=${c5})`);
    }
    if (u !== d5) throw Error(`FastPFOR VByte: truncated stream (decoded=${u - l5}, expected=${a5}, consumedWords=${s5 - t5}/${n5}, vbyteStart=${t5}, vbyteEnd=${c5})`);
    return s5;
  }
  function lv(e5, t5, n5) {
    let r5 = 0, i5 = 0, a5 = new Uint32Array(t5), o5 = n5 ?? X0();
    if (e5.length > 0) {
      let t6 = e5[r5] | 0;
      if (r5 = r5 + 1 | 0, t6 & 255) throw Error(`FastPFOR decode: invalid alignedLength=${t6} (expected multiple of 256)`);
      if (i5 + t6 > a5.length) throw Error(`FastPFOR decode: output buffer too small (outPos=${i5}, alignedLength=${t6}, out.length=${a5.length})`);
      r5 = sv(e5, a5, r5, i5, t6, o5), i5 = i5 + t6 | 0;
    }
    let s5 = e5.length - r5 | 0, c5 = t5 - i5 | 0;
    return cv(e5, r5, s5, a5, i5, c5), a5;
  }
  function uv(e5, t5, n5, r5, i5) {
    switch (i5) {
      case 2:
        E0(e5, t5, n5, r5);
        return;
      case 3:
        D0(e5, t5, n5, r5);
        return;
      case 4:
        O0(e5, t5, n5, r5);
        return;
      case 5:
        k0(e5, t5, n5, r5);
        return;
      case 6:
        A0(e5, t5, n5, r5);
        return;
      case 7:
        j0(e5, t5, n5, r5);
        return;
      case 8:
        M0(e5, t5, n5, r5);
        return;
      case 9:
        N0(e5, t5, n5, r5);
        return;
      case 10:
        P0(e5, t5, n5, r5);
        return;
      case 11:
        F0(e5, t5, n5, r5);
        return;
      case 12:
        I0(e5, t5, n5, r5);
        return;
      case 16:
        L0(e5, t5, n5, r5);
        return;
      case 32:
        for (let i6 = 0; i6 < 32; i6 = i6 + 1 | 0) n5[r5 + i6 | 0] = e5[t5 + i6 | 0] | 0;
        return;
    }
    let a5 = b0[i5] >>> 0, o5 = t5, s5 = 0, c5 = e5[o5] >>> 0;
    for (let t6 = 0; t6 < 32; t6++) if (s5 + i5 <= 32) {
      let l5 = c5 >>> s5 & a5;
      n5[r5 + t6] = l5 | 0, s5 += i5, s5 === 32 && (s5 = 0, o5++, t6 !== 31 && (c5 = e5[o5] >>> 0));
    } else {
      let l5 = 32 - s5, u = c5 >>> s5;
      o5++, c5 = e5[o5] >>> 0;
      let d5 = b0[i5 - l5] >>> 0, f5 = (u | (c5 & d5) << l5) & a5;
      n5[r5 + t6] = f5 | 0, s5 = i5 - l5;
    }
  }
  function dv(e5, t5, n5, r5) {
    if (t5 < 0 || n5 < 0 || t5 + n5 > e5.length) throw RangeError(`decodeBigEndianInt32sInto: out of bounds (offset=${t5}, byteLength=${n5}, bytes.length=${e5.length})`);
    let i5 = Math.floor(n5 / 4), a5 = n5 % 4 != 0, o5 = a5 ? i5 + 1 : i5;
    if (r5.length < o5) throw RangeError(`decodeBigEndianInt32sInto: out.length=${r5.length} < ${o5}`);
    if (i5 > 0) {
      let n6 = e5.byteOffset + t5;
      if (n6 & 3) for (let n7 = 0; n7 < i5; n7++) {
        let i6 = t5 + n7 * 4;
        r5[n7] = e5[i6] << 24 | e5[i6 + 1] << 16 | e5[i6 + 2] << 8 | e5[i6 + 3];
      }
      else {
        let t6 = new Uint32Array(e5.buffer, n6, i5);
        for (let e6 = 0; e6 < i5; e6++) r5[e6] = T0(t6[e6]) | 0;
      }
    }
    if (a5) {
      let a6 = t5 + i5 * 4, o6 = n5 - i5 * 4, s5 = 0;
      for (let t6 = 0; t6 < o6; t6++) s5 |= e5[a6 + t6] << 24 - t6 * 8;
      r5[i5] = s5 | 0;
    }
    return o5;
  }
  function fv(e5, t5, n5) {
    let r5 = new Uint32Array(n5), i5 = 0, a5 = t5.get();
    for (let t6 = 0; t6 < r5.length; t6++) {
      let t7 = e5[a5++], n6 = t7 & 127;
      t7 < 128 || (t7 = e5[a5++], n6 |= (t7 & 127) << 7, t7 < 128 || (t7 = e5[a5++], n6 |= (t7 & 127) << 14, t7 < 128 || (t7 = e5[a5++], n6 |= (t7 & 127) << 21, t7 < 128 || (t7 = e5[a5++], n6 |= (t7 & 15) << 28)))), r5[i5++] = n6;
    }
    return t5.set(a5), r5;
  }
  function pv(e5, t5, n5) {
    let r5 = new BigUint64Array(n5);
    for (let n6 = 0; n6 < r5.length; n6++) r5[n6] = mv(e5, t5);
    return r5;
  }
  function mv(e5, t5) {
    let n5 = 0n, r5 = 0, i5 = t5.get();
    for (; i5 < e5.length; ) {
      let t6 = e5[i5++];
      if (n5 |= BigInt(t6 & 127) << BigInt(r5), !(t6 & 128)) break;
      if (r5 += 7, r5 >= 64) throw Error(`Varint too long`);
    }
    return t5.set(i5), n5;
  }
  function hv(e5, t5, n5) {
    let r5 = t5.get();
    if (n5 > e5.length - r5) throw gv(e5, n5);
    let i5 = new Float64Array(n5);
    for (let t6 = 0; t6 < n5; t6++) {
      let n6 = e5[r5++], a5 = n6 & 127;
      if (n6 < 128 || (n6 = e5[r5++], a5 |= (n6 & 127) << 7, n6 < 128) || (n6 = e5[r5++], a5 |= (n6 & 127) << 14, n6 < 128) || (n6 = e5[r5++], a5 |= (n6 & 127) << 21, n6 < 128)) {
        i5[t6] = a5;
        continue;
      }
      n6 = e5[r5++], a5 |= (n6 & 15) << 28;
      let o5 = (n6 & 112) >> 4;
      for (let t7 = 3; n6 >= 128; t7 += 7) {
        if (t7 > 31) throw Error(`Expected varint not more than 10 bytes`);
        n6 = e5[r5++], o5 |= (n6 & 127) << t7;
      }
      i5[t6] = (o5 >>> 0) * 4294967296 + (a5 >>> 0);
    }
    if (r5 > e5.length) throw gv(e5, n5);
    return t5.set(r5), i5;
  }
  function gv(e5, t5) {
    return /* @__PURE__ */ Error(`Unexpected end of buffer while decoding varints (expected ${t5} values, buffer length ${e5.length})`);
  }
  function _v(e5, t5, n5, r5) {
    return vv(e5, t5, n5, r5, Z0(n5 >>> 2));
  }
  function vv(e5, t5, n5, r5, i5) {
    let a5 = r5.get();
    if (n5 & 3) throw Error(`FastPFOR: invalid encodedByteLength=${n5} at offset=${a5} (encodedBytes.length=${e5.length}; expected a multiple of 4 bytes for an int32 big-endian word stream)`);
    let o5 = n5 >>> 2, s5 = Q0(i5, o5);
    dv(e5, a5, n5, s5);
    let c5 = lv(s5.subarray(0, o5), t5, i5.decoderWorkspace);
    return r5.add(n5), c5;
  }
  function Z(e5) {
    return e5 >>> 1 ^ -(e5 & 1);
  }
  function yv(e5) {
    return e5 >> 1n ^ -(e5 & 1n);
  }
  function bv(e5) {
    return e5 % 2 == 1 ? (e5 + 1) / -2 : e5 / 2;
  }
  function xv(e5) {
    let t5 = new Int32Array(e5.length);
    for (let n5 = 0; n5 < e5.length; n5++) t5[n5] = Z(e5[n5]);
    return t5;
  }
  function Sv(e5) {
    let t5 = new BigInt64Array(e5.length);
    for (let n5 = 0; n5 < e5.length; n5++) t5[n5] = yv(e5[n5]);
    return t5;
  }
  function wv(e5, t5, n5) {
    if (n5 === void 0) {
      n5 = 0;
      for (let r6 = 0; r6 < t5; r6++) n5 += e5[r6];
    }
    let r5 = new Uint32Array(n5), i5 = 0;
    for (let n6 = 0; n6 < t5; n6++) {
      let a5 = e5[n6], o5 = e5[n6 + t5];
      r5.fill(o5, i5, i5 + a5), i5 += a5;
    }
    return r5;
  }
  function Tv(e5, t5, n5) {
    if (n5 === void 0) {
      n5 = 0;
      for (let r6 = 0; r6 < t5; r6++) n5 += Number(e5[r6]);
    }
    let r5 = new BigUint64Array(n5), i5 = 0;
    for (let n6 = 0; n6 < t5; n6++) {
      let a5 = Number(e5[n6]), o5 = e5[n6 + t5];
      r5.fill(o5, i5, i5 + a5), i5 += a5;
    }
    return r5;
  }
  function Ev(e5, t5, n5) {
    let r5 = new Float64Array(n5), i5 = 0;
    for (let n6 = 0; n6 < t5; n6++) {
      let a5 = e5[n6], o5 = e5[n6 + t5];
      r5.fill(o5, i5, i5 + a5), i5 += a5;
    }
    return r5;
  }
  function Dv(e5) {
    let t5 = new Int32Array(e5.length);
    t5[0] = Z(e5[0]);
    let n5 = e5.length / 4 * 4, r5 = 1;
    if (n5 >= 4) for (; r5 < n5 - 4; r5 += 4) {
      let n6 = e5[r5], i5 = e5[r5 + 1], a5 = e5[r5 + 2], o5 = e5[r5 + 3];
      t5[r5] = Z(n6) + t5[r5 - 1], t5[r5 + 1] = Z(i5) + t5[r5], t5[r5 + 2] = Z(a5) + t5[r5 + 1], t5[r5 + 3] = Z(o5) + t5[r5 + 2];
    }
    for (; r5 !== e5.length; ++r5) t5[r5] = Z(e5[r5]) + t5[r5 - 1];
    return t5;
  }
  function Ov(e5) {
    let t5 = new BigInt64Array(e5.length);
    t5[0] = yv(e5[0]);
    let n5 = e5.length / 4 * 4, r5 = 1;
    if (n5 >= 4) for (; r5 < n5 - 4; r5 += 4) {
      let n6 = e5[r5], i5 = e5[r5 + 1], a5 = e5[r5 + 2], o5 = e5[r5 + 3];
      t5[r5] = yv(n6) + t5[r5 - 1], t5[r5 + 1] = yv(i5) + t5[r5], t5[r5 + 2] = yv(a5) + t5[r5 + 1], t5[r5 + 3] = yv(o5) + t5[r5 + 2];
    }
    for (; r5 !== t5.length; ++r5) t5[r5] = yv(e5[r5]) + t5[r5 - 1];
    return t5;
  }
  function kv(e5) {
    e5[0] = bv(e5[0]);
    let t5 = e5.length / 4 * 4, n5 = 1;
    if (t5 >= 4) for (; n5 < t5 - 4; n5 += 4) {
      let t6 = e5[n5], r5 = e5[n5 + 1], i5 = e5[n5 + 2], a5 = e5[n5 + 3];
      e5[n5] = bv(t6) + e5[n5 - 1], e5[n5 + 1] = bv(r5) + e5[n5], e5[n5 + 2] = bv(i5) + e5[n5 + 1], e5[n5 + 3] = bv(a5) + e5[n5 + 2];
    }
    for (; n5 !== e5.length; ++n5) e5[n5] = bv(e5[n5]) + e5[n5 - 1];
  }
  function Av(e5, t5, n5) {
    if (n5 === void 0) {
      n5 = 0;
      for (let r6 = 0; r6 < t5; r6++) n5 += e5[r6];
    }
    let r5 = new Int32Array(n5), i5 = 0;
    for (let n6 = 0; n6 < t5; n6++) {
      let a5 = e5[n6], o5 = e5[n6 + t5];
      o5 = Z(o5), r5.fill(o5, i5, i5 + a5), i5 += a5;
    }
    return r5;
  }
  function jv(e5, t5, n5) {
    if (n5 === void 0) {
      n5 = 0;
      for (let r6 = 0; r6 < t5; r6++) n5 += Number(e5[r6]);
    }
    let r5 = new BigInt64Array(n5), i5 = 0;
    for (let n6 = 0; n6 < t5; n6++) {
      let a5 = Number(e5[n6]), o5 = e5[n6 + t5];
      o5 = yv(o5), r5.fill(o5, i5, i5 + a5), i5 += a5;
    }
    return r5;
  }
  function Mv(e5, t5, n5) {
    let r5 = new Float64Array(n5), i5 = 0;
    for (let n6 = 0; n6 < t5; n6++) {
      let a5 = e5[n6], o5 = e5[n6 + t5];
      o5 = bv(o5), r5.fill(o5, i5, i5 + a5), i5 += a5;
    }
    return r5;
  }
  function Nv(e5) {
    let t5 = e5.length / 4 * 4, n5 = 1;
    if (t5 >= 4) for (let r5 = e5[0]; n5 < t5 - 4; n5 += 4) r5 = e5[n5] += r5, r5 = e5[n5 + 1] += r5, r5 = e5[n5 + 2] += r5, r5 = e5[n5 + 3] += r5;
    for (; n5 !== e5.length; ) e5[n5] += e5[n5 - 1], ++n5;
  }
  function Pv(e5) {
    let t5 = 0;
    for (let n5 = 0; n5 < e5.length; n5++) e5[n5] += t5, t5 = e5[n5];
  }
  function Fv(e5) {
    if (e5.length < 2) return new Int32Array(e5);
    let t5 = new Int32Array(e5.length);
    t5[0] = Z(e5[0]), t5[1] = Z(e5[1]);
    let n5 = e5.length / 4 * 4, r5 = 2;
    if (n5 >= 4) for (; r5 < n5 - 4; r5 += 4) {
      let n6 = e5[r5], i5 = e5[r5 + 1], a5 = e5[r5 + 2], o5 = e5[r5 + 3];
      t5[r5] = Z(n6) + t5[r5 - 2], t5[r5 + 1] = Z(i5) + t5[r5 - 1], t5[r5 + 2] = Z(a5) + t5[r5], t5[r5 + 3] = Z(o5) + t5[r5 + 1];
    }
    for (; r5 !== e5.length; r5 += 2) t5[r5] = Z(e5[r5]) + t5[r5 - 2], t5[r5 + 1] = Z(e5[r5 + 1]) + t5[r5 - 1];
    return t5;
  }
  function Rv(e5) {
    let t5 = new Int32Array(e5.length + 1);
    t5[0] = 0, t5[1] = Z(e5[0]);
    let n5 = t5[1];
    for (let r5 = 2; r5 !== t5.length; ++r5) {
      let i5 = Z(e5[r5 - 1]);
      n5 += i5, t5[r5] = t5[r5 - 1] + n5;
    }
    return new Uint32Array(t5);
  }
  function zv(e5, t5, n5) {
    let r5 = new Int32Array(n5 + 1);
    r5[0] = 0;
    let i5 = 1, a5 = r5[0];
    for (let n6 = 0; n6 < t5; n6++) {
      let o5 = e5[n6], s5 = e5[n6 + t5];
      s5 = Z(s5);
      for (let e6 = i5; e6 < i5 + o5; e6++) r5[e6] = s5 + a5, a5 = r5[e6];
      i5 += o5;
    }
    return r5;
  }
  function Bv(e5, t5, n5) {
    let r5 = new Uint32Array(n5 + 1);
    r5[0] = 0;
    let i5 = 1, a5 = r5[0];
    for (let n6 = 0; n6 < t5; n6++) {
      let o5 = e5[n6], s5 = e5[n6 + t5];
      for (let e6 = i5; e6 < i5 + o5; e6++) r5[e6] = s5 + a5, a5 = r5[e6];
      i5 += o5;
    }
    return r5;
  }
  function Vv(e5, t5, n5) {
    let r5 = new Int32Array(n5), i5 = 0, a5 = 0;
    for (let n6 = 0; n6 < t5; n6++) {
      let o5 = e5[n6], s5 = Z(e5[n6 + t5]);
      for (let e6 = 0; e6 < o5; e6++) a5 += s5, r5[i5++] = a5;
    }
    return r5;
  }
  function Hv(e5, t5, n5) {
    let r5 = new BigInt64Array(n5), i5 = 0, a5 = 0n;
    for (let n6 = 0; n6 < t5; n6++) {
      let o5 = Number(e5[n6]), s5 = yv(e5[n6 + t5]);
      for (let e6 = 0; e6 < o5; e6++) a5 += s5, r5[i5++] = a5;
    }
    return r5;
  }
  function Uv(e5) {
    let t5 = new Uint32Array(e5.length);
    t5[0] = Z(e5[0]) >>> 0;
    for (let n5 = 1; n5 < e5.length; n5++) t5[n5] = t5[n5 - 1] + Z(e5[n5]) >>> 0;
    return t5;
  }
  function Wv(e5) {
    let t5 = new BigUint64Array(e5.length);
    t5[0] = BigInt.asUintN(64, yv(e5[0]));
    for (let n5 = 1; n5 < e5.length; n5++) t5[n5] = BigInt.asUintN(64, t5[n5 - 1] + yv(e5[n5]));
    return t5;
  }
  function Gv(e5) {
    if (e5.length < 2) return new Uint32Array(e5);
    let t5 = new Uint32Array(e5.length);
    t5[0] = Z(e5[0]) >>> 0, t5[1] = Z(e5[1]) >>> 0;
    for (let n5 = 2; n5 < e5.length; n5 += 2) t5[n5] = t5[n5 - 2] + Z(e5[n5]) >>> 0, t5[n5 + 1] = t5[n5 - 1] + Z(e5[n5 + 1]) >>> 0;
    return t5;
  }
  function qv(e5) {
    return e5[1];
  }
  function Jv(e5) {
    return Z(e5[1]);
  }
  function Yv(e5) {
    if (e5.length === 2) {
      let t5 = Z(e5[1]);
      return [t5, t5];
    }
    return [Z(e5[2]), Z(e5[3])];
  }
  function Xv(e5) {
    return e5[1];
  }
  function Zv(e5) {
    return yv(e5[1]);
  }
  function Qv(e5) {
    if (e5.length === 2) {
      let t5 = yv(e5[1]);
      return [t5, t5];
    }
    return [yv(e5[2]), yv(e5[3])];
  }
  var $v;
  (function(e5) {
    e5.PRESENT = `PRESENT`, e5.DATA = `DATA`, e5.OFFSET = `OFFSET`, e5.LENGTH = `LENGTH`;
  })($v ||= {});
  var ey;
  (function(e5) {
    e5.NONE = `NONE`, e5.SINGLE = `SINGLE`, e5.SHARED = `SHARED`, e5.VERTEX = `VERTEX`, e5.MORTON = `MORTON`, e5.FSST = `FSST`;
  })(ey ||= {});
  var ty;
  (function(e5) {
    e5.VERTEX = `VERTEX`, e5.INDEX = `INDEX`, e5.STRING = `STRING`, e5.KEY = `KEY`;
  })(ty ||= {});
  var ny;
  (function(e5) {
    e5.VAR_BINARY = `VAR_BINARY`, e5.GEOMETRIES = `GEOMETRIES`, e5.PARTS = `PARTS`, e5.RINGS = `RINGS`, e5.TRIANGLES = `TRIANGLES`, e5.SYMBOL = `SYMBOL`, e5.DICTIONARY = `DICTIONARY`;
  })(ny ||= {});
  const ry = [$v.PRESENT, $v.DATA, $v.OFFSET, $v.LENGTH], iy = [X.NONE, X.DELTA, X.COMPONENTWISE_DELTA, X.RLE, X.MORTON], ay = [v0.NONE, v0.FAST_PFOR, v0.VARINT], oy = [ey.NONE, ey.SINGLE, ey.SHARED, ey.VERTEX, ey.MORTON, ey.FSST], sy = [ty.VERTEX, ty.INDEX, ty.STRING, ty.KEY], cy = [ny.VAR_BINARY, ny.GEOMETRIES, ny.PARTS, ny.RINGS, ny.TRIANGLES, ny.SYMBOL, ny.DICTIONARY];
  function Q(e5, t5) {
    let n5 = dy(e5, t5);
    return n5.logicalLevelTechnique1 === X.MORTON ? ly(n5, e5, t5) : (X.RLE === n5.logicalLevelTechnique1 || X.RLE === n5.logicalLevelTechnique2) && v0.NONE !== n5.physicalLevelTechnique ? uy(n5, e5, t5) : n5;
  }
  function ly(e5, t5, n5) {
    let r5 = fv(t5, n5, 2);
    return { physicalStreamType: e5.physicalStreamType, logicalStreamType: e5.logicalStreamType, logicalLevelTechnique1: e5.logicalLevelTechnique1, logicalLevelTechnique2: e5.logicalLevelTechnique2, physicalLevelTechnique: e5.physicalLevelTechnique, numValues: e5.numValues, byteLength: e5.byteLength, decompressedCount: e5.decompressedCount, numBits: r5[0], coordinateShift: r5[1] };
  }
  function uy(e5, t5, n5) {
    let r5 = fv(t5, n5, 2);
    return { physicalStreamType: e5.physicalStreamType, logicalStreamType: e5.logicalStreamType, logicalLevelTechnique1: e5.logicalLevelTechnique1, logicalLevelTechnique2: e5.logicalLevelTechnique2, physicalLevelTechnique: e5.physicalLevelTechnique, numValues: e5.numValues, byteLength: e5.byteLength, decompressedCount: r5[1], runs: r5[0], numRleValues: r5[1] };
  }
  function dy(e5, t5) {
    let n5 = e5[t5.get()], r5 = ry[n5 >> 4], i5 = {};
    switch (r5) {
      case $v.DATA:
        i5 = { dictionaryType: oy[n5 & 15] };
        break;
      case $v.OFFSET:
        i5 = { offsetType: sy[n5 & 15] };
        break;
      case $v.LENGTH:
        i5 = { lengthType: cy[n5 & 15] };
    }
    t5.increment();
    let a5 = e5[t5.get()], o5 = iy[a5 >> 5], s5 = iy[a5 >> 2 & 7], c5 = ay[a5 & 3];
    t5.increment();
    let l5 = fv(e5, t5, 2), u = l5[0], d5 = l5[1];
    return { physicalStreamType: r5, logicalStreamType: i5, logicalLevelTechnique1: o5, logicalLevelTechnique2: s5, physicalLevelTechnique: c5, numValues: u, byteLength: d5, decompressedCount: u };
  }
  var $;
  (function(e5) {
    e5[e5.FLAT = 0] = `FLAT`, e5[e5.CONST = 1] = `CONST`, e5[e5.SEQUENCE = 2] = `SEQUENCE`, e5[e5.DICTIONARY = 3] = `DICTIONARY`, e5[e5.FSST_DICTIONARY = 4] = `FSST_DICTIONARY`;
  })($ ||= {});
  var fy = class {
    constructor(e5, t5) {
      this.values = e5, this._size = t5;
    }
    get(e5) {
      let t5 = Math.floor(e5 / 8), n5 = e5 % 8;
      return (this.values[t5] >> n5 & 1) == 1;
    }
    set(e5, t5) {
      let n5 = Math.floor(e5 / 8), r5 = e5 % 8;
      this.values[n5] = this.values[n5] | +!!t5 << r5;
    }
    getInt(e5) {
      let t5 = Math.floor(e5 / 8), n5 = e5 % 8;
      return this.values[t5] >> n5 & 1;
    }
    size() {
      return this._size;
    }
    getBuffer() {
      return this.values;
    }
  };
  function py(e5, t5, n5) {
    if (!t5) return e5;
    let r5 = t5.size(), i5 = new e5.constructor(r5);
    n5 !== 0 && n5 !== 0n && i5.fill(n5);
    let a5 = t5.getBuffer(), o5 = r5 + 7 >> 3, s5 = 255 >> (o5 << 3) - r5, c5 = 0;
    for (let t6 = 0; t6 < o5; t6++) {
      let n6 = t6 << 3, r6 = a5[t6] & (t6 === o5 - 1 ? s5 : 255);
      for (; r6 !== 0; ) {
        let t7 = 31 - Math.clz32(r6 & -r6);
        i5[n6 + t7] = e5[c5++], r6 &= r6 - 1;
      }
    }
    return i5;
  }
  function my(e5, t5, n5) {
    if (!n5) return e5;
    let r5 = n5.size(), i5 = new fy(e5, t5), a5 = new fy(new Uint8Array(Math.ceil(r5 / 8)), r5), o5 = 0;
    for (let e6 = 0; e6 < r5; e6++) {
      let t6 = n5.get(e6) ? i5.get(o5++) : false;
      a5.set(e6, t6);
    }
    return a5.getBuffer();
  }
  function gy(e5, t5, n5, r5, i5) {
    let a5 = _y(e5, Math.ceil(t5 / 8), n5, r5);
    return i5 ? my(a5, t5, i5) : a5;
  }
  function _y(e5, t5, n5, r5) {
    let i5 = new Uint8Array(t5), a5 = 0, o5 = r5.get() + n5;
    for (; a5 < t5 && !(r5.get() >= o5); ) {
      let n6 = e5[r5.increment()];
      if (n6 <= 127) {
        let o6 = n6 + 3, s5 = e5[r5.increment()], c5 = Math.min(a5 + o6, t5);
        i5.fill(s5, a5, c5), a5 = c5;
      } else {
        let o6 = 256 - n6;
        for (let n7 = 0; n7 < o6 && a5 < t5; n7++) i5[a5++] = e5[r5.increment()];
      }
    }
    return r5.set(o5), i5;
  }
  function vy(e5, t5, n5, r5) {
    let i5 = t5.get(), a5 = i5 + n5 * Float32Array.BYTES_PER_ELEMENT, o5 = new Uint8Array(e5.subarray(i5, a5)).buffer, s5 = new Float32Array(o5);
    return t5.set(a5), r5 ? py(s5, r5, 0) : s5;
  }
  function yy(e5, t5, n5, r5) {
    let i5 = t5.get(), a5 = i5 + n5 * Float64Array.BYTES_PER_ELEMENT, o5 = new Uint8Array(e5.subarray(i5, a5)).buffer, s5 = new Float64Array(o5);
    return t5.set(a5), r5 ? py(s5, r5, 0) : s5;
  }
  function by(e5, t5, n5) {
    let r5 = t5.get(), i5 = n5 * Uint32Array.BYTES_PER_ELEMENT, a5 = new DataView(e5.buffer, e5.byteOffset, e5.byteLength), o5 = new Uint32Array(n5);
    for (let e6 = 0; e6 < n5; e6++) o5[e6] = a5.getUint32(r5 + e6 * Uint32Array.BYTES_PER_ELEMENT, true);
    return t5.add(i5), o5;
  }
  function xy(e5, t5, n5) {
    let r5 = t5.get(), i5 = n5 * BigUint64Array.BYTES_PER_ELEMENT, a5 = new DataView(e5.buffer, e5.byteOffset, e5.byteLength), o5 = new BigUint64Array(n5);
    for (let e6 = 0; e6 < n5; e6++) o5[e6] = a5.getBigUint64(r5 + e6 * BigUint64Array.BYTES_PER_ELEMENT, true);
    return t5.add(i5), o5;
  }
  const Sy = new TextDecoder(`utf-8`, { ignoreBOM: true });
  function Cy(e5, t5, n5) {
    return n5 - t5 >= 12 ? Sy.decode(e5.subarray(t5, n5)) : wy(e5, t5, n5);
  }
  function wy(e5, t5, n5) {
    let r5 = ``, i5 = t5;
    for (; i5 < n5; ) {
      let t6 = e5[i5], a5 = null, o5 = t6 > 239 ? 4 : t6 > 223 ? 3 : t6 > 191 ? 2 : 1;
      if (i5 + o5 > n5) break;
      let s5, c5, l5;
      o5 === 1 ? t6 < 128 && (a5 = t6) : o5 === 2 ? (s5 = e5[i5 + 1], (s5 & 192) == 128 && (a5 = (t6 & 31) << 6 | s5 & 63, a5 <= 127 && (a5 = null))) : o5 === 3 ? (s5 = e5[i5 + 1], c5 = e5[i5 + 2], (s5 & 192) == 128 && (c5 & 192) == 128 && (a5 = (t6 & 15) << 12 | (s5 & 63) << 6 | c5 & 63, (a5 <= 2047 || a5 >= 55296 && a5 <= 57343) && (a5 = null))) : o5 === 4 && (s5 = e5[i5 + 1], c5 = e5[i5 + 2], l5 = e5[i5 + 3], (s5 & 192) == 128 && (c5 & 192) == 128 && (l5 & 192) == 128 && (a5 = (t6 & 15) << 18 | (s5 & 63) << 12 | (c5 & 63) << 6 | l5 & 63, (a5 <= 65535 || a5 >= 1114112) && (a5 = null))), a5 === null ? (a5 = 65533, o5 = 1) : a5 > 65535 && (a5 -= 65536, r5 += String.fromCharCode(a5 >>> 10 & 1023 | 55296), a5 = 56320 | a5 & 1023), r5 += String.fromCharCode(a5), i5 += o5;
    }
    return r5;
  }
  function Ty(e5, t5, n5, r5, i5) {
    return By(Oy(e5, t5, n5), n5, r5, i5);
  }
  function Ey(e5, t5, n5, r5, i5) {
    return Vy(Oy(e5, t5, n5), n5, r5, i5);
  }
  function Dy(e5, t5, n5) {
    return Gy(Oy(e5, t5, n5), n5);
  }
  function Oy(e5, t5, n5) {
    let r5 = n5.physicalLevelTechnique;
    switch (r5) {
      case v0.FAST_PFOR:
        return _v(e5, n5.numValues, n5.byteLength, t5);
      case v0.VARINT:
        return fv(e5, t5, n5.numValues);
      case v0.NONE:
        return by(e5, t5, n5.numValues);
      default:
        throw Error(`Specified physicalLevelTechnique ${r5} is not supported (yet).`);
    }
  }
  function ky(e5, t5, n5) {
    let r5 = n5.physicalLevelTechnique;
    switch (r5) {
      case v0.VARINT:
        return pv(e5, t5, n5.numValues);
      case v0.NONE:
        return xy(e5, t5, n5.numValues);
      default:
        throw Error(`Specified physicalLevelTechnique ${r5} is not supported (yet).`);
    }
  }
  function Ay(e5, t5, n5) {
    let r5 = Oy(e5, t5, n5);
    return r5.length === 1 ? Z(r5[0]) : Jv(r5);
  }
  function jy(e5, t5, n5) {
    let r5 = Oy(e5, t5, n5);
    return r5.length === 1 ? n5.logicalLevelTechnique1 === X.DELTA ? Z(r5[0]) : r5[0] : qv(r5);
  }
  function My(e5, t5, n5) {
    return Yv(Oy(e5, t5, n5));
  }
  function Ny(e5, t5, n5) {
    return Qv(pv(e5, t5, n5.numValues));
  }
  function Py(e5, t5, n5, r5) {
    return Hy(ky(e5, t5, n5), n5, r5);
  }
  function Fy(e5, t5, n5, r5) {
    return Uy(ky(e5, t5, n5), n5, r5);
  }
  function Iy(e5, t5, n5, r5) {
    let i5 = Ly(e5, t5, n5, false);
    return r5 ? py(i5, r5, 0) : i5;
  }
  function Ly(e5, t5, n5, r5) {
    if (n5.physicalLevelTechnique === v0.VARINT) return Wy(hv(e5, t5, n5.numValues), n5, r5);
    let i5 = ky(e5, t5, n5), a5 = Uy(i5, n5);
    return Float64Array.from(a5, Number);
  }
  function Ry(e5, t5, n5) {
    let r5 = ky(e5, t5, n5);
    return r5.length === 1 ? yv(r5[0]) : Zv(r5);
  }
  function zy(e5, t5, n5) {
    let r5 = ky(e5, t5, n5);
    return r5.length === 1 ? n5.logicalLevelTechnique1 === X.DELTA ? yv(r5[0]) : r5[0] : Xv(r5);
  }
  function By(e5, t5, n5, r5) {
    let i5;
    switch (t5.logicalLevelTechnique1) {
      case X.DELTA:
        if (t5.logicalLevelTechnique2 === X.RLE) {
          let n6 = t5;
          if (!r5) return Vv(e5, n6.runs, n6.numRleValues);
          e5 = wv(e5, n6.runs, n6.numRleValues), i5 = Dv(e5);
        } else i5 = Dv(e5);
        break;
      case X.RLE:
        i5 = Av(e5, t5.runs, t5.numRleValues);
        break;
      case X.MORTON:
        Nv(e5), i5 = new Int32Array(e5);
        break;
      case X.COMPONENTWISE_DELTA:
        i5 = Fv(e5);
        break;
      case X.NONE:
        i5 = xv(e5);
        break;
      default:
        throw Error(`The specified Logical level technique is not supported: ${t5.logicalLevelTechnique1}`);
    }
    return r5 ? py(i5, r5, 0) : i5;
  }
  function Vy(e5, t5, n5, r5) {
    let i5;
    switch (t5.logicalLevelTechnique1) {
      case X.DELTA:
        if (t5.logicalLevelTechnique2 === X.RLE) {
          let n6 = t5;
          i5 = Uv(wv(e5, n6.runs, n6.numRleValues));
        } else i5 = Uv(e5);
        break;
      case X.RLE:
        i5 = wv(e5, t5.runs, t5.numRleValues);
        break;
      case X.MORTON:
        Nv(e5), i5 = e5;
        break;
      case X.COMPONENTWISE_DELTA:
        i5 = Gv(e5);
        break;
      case X.NONE:
        i5 = e5;
        break;
      default:
        throw Error(`The specified Logical level technique is not supported: ${t5.logicalLevelTechnique1}`);
    }
    return r5 ? py(i5, r5, 0) : i5;
  }
  function Hy(e5, t5, n5) {
    let r5;
    switch (t5.logicalLevelTechnique1) {
      case X.DELTA:
        if (t5.logicalLevelTechnique2 === X.RLE) {
          let i5 = t5;
          if (!n5) return Hv(e5, i5.runs, i5.numRleValues);
          e5 = Tv(e5, i5.runs, i5.numRleValues), r5 = Ov(e5);
        } else r5 = Ov(e5);
        break;
      case X.RLE:
        r5 = jv(e5, t5.runs, t5.numRleValues);
        break;
      case X.NONE:
        r5 = Sv(e5);
        break;
      default:
        throw Error(`The specified Logical level technique is not supported: ${t5.logicalLevelTechnique1}`);
    }
    return n5 ? py(r5, n5, 0n) : r5;
  }
  function Uy(e5, t5, n5) {
    let r5;
    switch (t5.logicalLevelTechnique1) {
      case X.DELTA:
        if (t5.logicalLevelTechnique2 === X.RLE) {
          let n6 = t5;
          r5 = Wv(Tv(e5, n6.runs, n6.numRleValues));
        } else r5 = Wv(e5);
        break;
      case X.RLE:
        r5 = Tv(e5, t5.runs, t5.numRleValues);
        break;
      case X.NONE:
        r5 = e5;
        break;
      default:
        throw Error(`The specified Logical level technique is not supported: ${t5.logicalLevelTechnique1}`);
    }
    return n5 ? py(r5, n5, 0n) : r5;
  }
  function Wy(e5, t5, n5) {
    switch (t5.logicalLevelTechnique1) {
      case X.DELTA:
        if (t5.logicalLevelTechnique2 === X.RLE) {
          let n6 = t5;
          e5 = Ev(e5, n6.runs, n6.numRleValues);
        }
        return kv(e5), e5;
      case X.RLE:
        return Jy(e5, t5, n5);
      case X.NONE:
        return e5;
      default:
        throw Error(`The specified Logical level technique is not supported: ${t5.logicalLevelTechnique1}`);
    }
  }
  function Gy(e5, t5) {
    if (t5.logicalLevelTechnique1 === X.DELTA && t5.logicalLevelTechnique2 === X.NONE) return Rv(e5);
    if (t5.logicalLevelTechnique1 === X.RLE && t5.logicalLevelTechnique2 === X.NONE) {
      let n5 = t5;
      return Bv(e5, n5.runs, n5.numRleValues);
    }
    if (t5.logicalLevelTechnique1 === X.NONE && t5.logicalLevelTechnique2 === X.NONE) {
      Pv(e5);
      let n5 = new Uint32Array(t5.numValues + 1);
      return n5[0] = 0, n5.set(e5, 1), n5;
    }
    if (t5.logicalLevelTechnique1 === X.DELTA && t5.logicalLevelTechnique2 === X.RLE) {
      let n5 = t5, r5 = zv(e5, n5.runs, n5.numRleValues);
      return Nv(r5), new Uint32Array(r5);
    }
    throw Error(`Only delta encoding is supported for transforming length to offset streams yet.`);
  }
  function Ky(e5, t5, n5, r5, i5 = `int32`) {
    let a5 = e5.logicalLevelTechnique1;
    if (a5 === X.RLE) return e5.runs === 1 ? $.CONST : $.FLAT;
    if (a5 !== X.DELTA || e5.logicalLevelTechnique2 !== X.RLE) return e5.numValues === 1 ? $.CONST : $.FLAT;
    let o5 = t5 instanceof fy ? t5.size() : t5, s5 = e5;
    if (s5.numRleValues !== o5) return $.FLAT;
    if (s5.runs === 1) return $.SEQUENCE;
    if (s5.runs !== 2) return e5.numValues === 1 ? $.CONST : $.FLAT;
    let c5 = r5.get();
    if (e5.physicalLevelTechnique === v0.VARINT) return qy(n5, r5, i5) ? $.SEQUENCE : e5.numValues === 1 ? $.CONST : $.FLAT;
    let l5 = Oy(n5, r5, e5);
    return r5.set(c5), l5[2] === 2 && l5[3] === 2 ? $.SEQUENCE : e5.numValues === 1 ? $.CONST : $.FLAT;
  }
  function qy(e5, t5, n5) {
    let r5 = new _0(t5.get());
    if (n5 === `int64`) {
      let t6 = pv(e5, r5, 4);
      return t6[2] === 2n && t6[3] === 2n;
    }
    let i5 = fv(e5, r5, 4);
    return i5[2] === 2 && i5[3] === 2;
  }
  function Jy(e5, t5, n5) {
    return n5 ? Mv(e5, t5.runs, t5.numRleValues) : Ev(e5, t5.runs, t5.numRleValues);
  }
  var Yy = class extends s0 {
    getValueFromBuffer(e5) {
      return this.dataBuffer[e5];
    }
  }, Xy = class extends u0 {
    constructor(e5, t5, n5, r5, i5) {
      super(e5, i5 ? BigInt64Array.of(t5) : BigUint64Array.of(t5), n5, r5);
    }
    getValueFromBuffer(e5) {
      return this.dataBuffer[0] + BigInt(e5) * this.delta;
    }
  };
  function Zy(e5, t5, n5) {
    return { x: Qy(e5, t5) - n5, y: Qy(e5 >> 1, t5) - n5 };
  }
  function Qy(e5, t5) {
    let n5 = 0;
    for (let r5 = 0; r5 < t5; r5++) n5 |= (e5 & 1 << 2 * r5) >> r5;
    return n5;
  }
  var $y;
  (function(e5) {
    e5[e5.POINT = 0] = `POINT`, e5[e5.LINESTRING = 1] = `LINESTRING`, e5[e5.POLYGON = 2] = `POLYGON`, e5[e5.MULTIPOINT = 3] = `MULTIPOINT`, e5[e5.MULTILINESTRING = 4] = `MULTILINESTRING`, e5[e5.MULTIPOLYGON = 5] = `MULTIPOLYGON`;
  })($y ||= {});
  var e2;
  (function(e5) {
    e5[e5.POINT = 0] = `POINT`, e5[e5.LINESTRING = 1] = `LINESTRING`, e5[e5.POLYGON = 2] = `POLYGON`;
  })(e2 ||= {});
  var t2;
  (function(e5) {
    e5[e5.MORTON = 0] = `MORTON`, e5[e5.VEC_2 = 1] = `VEC_2`, e5[e5.VEC_3 = 2] = `VEC_3`;
  })(t2 ||= {});
  function n2(e5) {
    let t5 = Array(e5.numGeometries), n5 = 1, r5 = 1, i5 = 1, a5 = 0, o5 = 0, s5 = 0, c5 = e5.mortonSettings, u = e5.topologyVector, d5 = u.geometryOffsets, f5 = u.partOffsets, p3 = u.ringOffsets, m3 = e5.vertexOffsets, h3 = !m3 || m3.length === 0, g3 = e5.containsPolygonGeometry(), _3 = e5.vertexBuffer;
    for (let u5 = 0; u5 < e5.numGeometries; u5++) {
      let v3 = e5.geometryType(u5);
      switch (v3) {
        case $y.POINT:
          {
            let u6, g5;
            if (h3) u6 = _3[o5++], g5 = _3[o5++];
            else if (e5.vertexBufferType === t2.MORTON) {
              let e6 = Zy(_3[m3[s5++]], c5.numBits, c5.coordinateShift);
              u6 = e6.x, g5 = e6.y;
            } else {
              let e6 = m3[s5++] * 2;
              u6 = _3[e6], g5 = _3[e6 + 1];
            }
            t5[a5++] = [[new l(u6, g5)]], d5 && i5++, f5 && n5++, p3 && r5++;
          }
          break;
        case $y.MULTIPOINT:
          {
            let u6 = d5[i5] - d5[i5 - 1];
            i5++;
            let f6;
            if (h3) {
              f6 = Array(u6);
              for (let e6 = 0; e6 < u6; e6++) {
                let t6 = _3[o5++], n6 = _3[o5++];
                f6[e6] = new l(t6, n6);
              }
            } else f6 = r2(e5.vertexBufferType, _3, m3, s5, u6, false, c5), s5 += u6;
            t5[a5++] = f6.map((e6) => [e6]), n5 += u6, r5 += u6;
          }
          break;
        case $y.LINESTRING:
          {
            let l5;
            g3 ? (l5 = p3[r5] - p3[r5 - 1], r5++) : l5 = f5[n5] - f5[n5 - 1], n5++;
            let u6;
            h3 ? (u6 = i2(_3, o5, l5, false), o5 += l5 * 2) : (u6 = r2(e5.vertexBufferType, _3, m3, s5, l5, false, c5), s5 += l5), t5[a5++] = [u6], d5 && i5++;
          }
          break;
        case $y.POLYGON:
          {
            let l5 = f5[n5] - f5[n5 - 1];
            n5++;
            let u6 = Array(l5 - 1), g5, v5 = p3[r5] - p3[r5 - 1];
            if (r5++, h3) {
              g5 = i2(_3, o5, v5, true), o5 += v5 * 2;
              for (let e6 = 0; e6 < u6.length; e6++) v5 = p3[r5] - p3[r5 - 1], r5++, u6[e6] = i2(_3, o5, v5, true), o5 += v5 * 2;
            } else {
              g5 = r2(e5.vertexBufferType, _3, m3, s5, v5, true, c5), s5 += v5;
              for (let t6 = 0; t6 < u6.length; t6++) v5 = p3[r5] - p3[r5 - 1], r5++, u6[t6] = r2(e5.vertexBufferType, _3, m3, s5, v5, true, c5), s5 += v5;
            }
            t5[a5++] = [g5].concat(u6), d5 && i5++;
          }
          break;
        case $y.MULTILINESTRING:
          {
            let l5 = d5[i5] - d5[i5 - 1];
            i5++;
            let u6 = Array(l5);
            for (let t6 = 0; t6 < l5; t6++) {
              let i6;
              if (g3 ? (i6 = p3[r5] - p3[r5 - 1], r5++) : i6 = f5[n5] - f5[n5 - 1], n5++, h3) u6[t6] = i2(_3, o5, i6, false), o5 += i6 * 2;
              else {
                let n6 = r2(e5.vertexBufferType, _3, m3, s5, i6, false, c5);
                u6[t6] = n6, s5 += i6;
              }
            }
            t5[a5++] = u6;
          }
          break;
        case $y.MULTIPOLYGON:
          {
            let l5 = d5[i5] - d5[i5 - 1];
            i5++;
            let u6 = Array(l5);
            for (let t6 = 0; t6 < l5; t6++) {
              let i6 = f5[n5] - f5[n5 - 1];
              n5++;
              let a6, l6 = Array(i6 - 1), d6 = p3[r5] - p3[r5 - 1];
              r5++, h3 ? (a6 = i2(_3, o5, d6, true), o5 += d6 * 2) : (a6 = r2(e5.vertexBufferType, _3, m3, s5, d6, true, c5), s5 += d6);
              for (let t7 = 0; t7 < l6.length; t7++) {
                let n6 = p3[r5] - p3[r5 - 1];
                r5++, h3 ? (l6[t7] = i2(_3, o5, n6, true), o5 += n6 * 2) : (l6[t7] = r2(e5.vertexBufferType, _3, m3, s5, n6, true, c5), s5 += n6);
              }
              u6[t6] = [a6].concat(l6);
            }
            t5[a5++] = u6.flat();
          }
          break;
        default:
          throw Error(`The specified geometry type (${v3}) is currently not supported.`);
      }
    }
    return t5;
  }
  function r2(e5, t5, n5, r5, i5, a5, o5) {
    return e5 === t2.MORTON ? o2(t5, n5, r5, i5, a5, o5) : a2(t5, n5, r5, i5, a5);
  }
  function i2(e5, t5, n5, r5) {
    let i5 = Array(r5 ? n5 + 1 : n5);
    for (let r6 = 0; r6 < n5 * 2; r6 += 2) {
      let n6 = e5[t5 + r6], a5 = e5[t5 + r6 + 1];
      i5[r6 / 2] = new l(n6, a5);
    }
    return r5 && (i5[i5.length - 1] = i5[0]), i5;
  }
  function a2(e5, t5, n5, r5, i5) {
    let a5 = Array(i5 ? r5 + 1 : r5);
    for (let i6 = 0; i6 < r5 * 2; i6 += 2) {
      let r6 = t5[n5 + i6 / 2] * 2, o5 = e5[r6], s5 = e5[r6 + 1];
      a5[i6 / 2] = new l(o5, s5);
    }
    return i5 && (a5[a5.length - 1] = a5[0]), a5;
  }
  function o2(e5, t5, n5, r5, i5, a5) {
    let o5 = Array(i5 ? r5 + 1 : r5);
    for (let i6 = 0; i6 < r5; i6++) {
      let r6 = Zy(e5[t5[n5 + i6]], a5.numBits, a5.coordinateShift);
      o5[i6] = new l(r6.x, r6.y);
    }
    return i5 && (o5[o5.length - 1] = o5[0]), o5;
  }
  var s2 = class {
    constructor(e5, t5, n5, r5, i5) {
      this._vertexBufferType = e5, this._topologyVector = t5, this._vertexOffsets = n5, this._vertexBuffer = r5, this._mortonSettings = i5;
    }
    get vertexBufferType() {
      return this._vertexBufferType;
    }
    get topologyVector() {
      return this._topologyVector;
    }
    get vertexOffsets() {
      return this._vertexOffsets;
    }
    get vertexBuffer() {
      return this._vertexBuffer;
    }
    getSimpleEncodedVertex(e5) {
      let t5 = this.vertexOffsets ? this.vertexOffsets[e5] * 2 : e5 * 2;
      return [this.vertexBuffer[t5], this.vertexBuffer[t5 + 1]];
    }
    getVertex(e5) {
      if (this.vertexOffsets && this.mortonSettings) {
        let t6 = this.vertexOffsets[e5], n5 = Zy(this.vertexBuffer[t6], this.mortonSettings.numBits, this.mortonSettings.coordinateShift);
        return [n5.x, n5.y];
      }
      let t5 = this.vertexOffsets ? this.vertexOffsets[e5] * 2 : e5 * 2;
      return [this.vertexBuffer[t5], this.vertexBuffer[t5 + 1]];
    }
    getGeometries() {
      return n2(this);
    }
    get mortonSettings() {
      return this._mortonSettings;
    }
  };
  function c2(e5, t5, n5, r5, i5) {
    return new u2(e5, t5, t2.VEC_2, n5, r5, i5);
  }
  function l2(e5, t5, n5, r5, i5, a5) {
    return new u2(e5, t5, t2.MORTON, n5, r5, i5, a5);
  }
  var u2 = class extends s2 {
    constructor(e5, t5, n5, r5, i5, a5, o5) {
      super(n5, r5, i5, a5, o5), this._numGeometries = e5, this._geometryType = t5;
    }
    geometryType(e5) {
      return this._geometryType;
    }
    get numGeometries() {
      return this._numGeometries;
    }
    containsPolygonGeometry() {
      return this._geometryType === $y.POLYGON || this._geometryType === $y.MULTIPOLYGON;
    }
    containsSingleGeometryType() {
      return true;
    }
  };
  function d2(e5, t5, n5, r5) {
    return new p2(t2.VEC_2, e5, t5, n5, r5);
  }
  function f2(e5, t5, n5, r5, i5) {
    return new p2(t2.MORTON, e5, t5, n5, r5, i5);
  }
  var p2 = class extends s2 {
    constructor(e5, t5, n5, r5, i5, a5) {
      super(e5, n5, r5, i5, a5), this._geometryTypes = t5;
    }
    geometryType(e5) {
      return this._geometryTypes[e5];
    }
    get numGeometries() {
      return this._geometryTypes.length;
    }
    containsPolygonGeometry() {
      for (let e5 = 0; e5 < this.numGeometries; e5++) if (this.geometryType(e5) === $y.POLYGON || this.geometryType(e5) === $y.MULTIPOLYGON) return true;
      return false;
    }
    containsSingleGeometryType() {
      return false;
    }
  }, m2 = class {
    constructor(e5, t5, n5, r5) {
      this._triangleOffsets = e5, this._indexBuffer = t5, this._vertexBuffer = n5, this._topologyVector = r5;
    }
    get triangleOffsets() {
      return this._triangleOffsets;
    }
    get indexBuffer() {
      return this._indexBuffer;
    }
    get vertexBuffer() {
      return this._vertexBuffer;
    }
    get topologyVector() {
      return this._topologyVector;
    }
    getGeometries() {
      if (!this._topologyVector) throw Error(`Cannot convert GpuVector to coordinates without topology information`);
      let e5 = new Uint32Array(this.numGeometries);
      for (let t5 = 0; t5 < this.numGeometries; t5++) e5[t5] = this.geometryType(t5);
      return d2(e5, this._topologyVector, void 0, this._vertexBuffer).getGeometries();
    }
    [Symbol.iterator]() {
      return null;
    }
  };
  function h2(e5, t5, n5, r5, i5, a5) {
    return new g2(e5, t5, n5, r5, i5, a5);
  }
  var g2 = class extends m2 {
    constructor(e5, t5, n5, r5, i5, a5) {
      super(n5, r5, i5, a5), this._numGeometries = e5, this._geometryType = t5;
    }
    geometryType(e5) {
      return this._geometryType;
    }
    get numGeometries() {
      return this._numGeometries;
    }
    containsSingleGeometryType() {
      return true;
    }
  };
  function _2(e5, t5, n5, r5, i5) {
    return new v2(e5, t5, n5, r5, i5);
  }
  var v2 = class extends m2 {
    constructor(e5, t5, n5, r5, i5) {
      super(t5, n5, r5, i5), this._geometryTypes = e5;
    }
    geometryType(e5) {
      return this._geometryTypes[e5];
    }
    get numGeometries() {
      return this._geometryTypes.length;
    }
    containsSingleGeometryType() {
      return false;
    }
  };
  function y2(e5, t5, n5, r5, i5) {
    let a5 = Q(e5, n5), o5 = Ky(a5, r5, e5, n5), s5, c5, l5, u;
    if (o5 === $.CONST) {
      let o6 = jy(e5, n5, a5), d6, f6, p5, m5;
      for (let r6 = 0; r6 < t5 - 1; r6++) {
        let t6 = Q(e5, n5);
        switch (t6.physicalStreamType) {
          case $v.LENGTH:
            switch (t6.logicalStreamType.lengthType) {
              case ny.GEOMETRIES:
                d6 = Dy(e5, n5, t6);
                break;
              case ny.PARTS:
                f6 = Dy(e5, n5, t6);
                break;
              case ny.RINGS:
                p5 = Dy(e5, n5, t6);
                break;
              case ny.TRIANGLES:
                m5 = Dy(e5, n5, t6);
            }
            break;
          case $v.OFFSET:
            switch (t6.logicalStreamType.offsetType) {
              case ty.VERTEX:
                s5 = Ey(e5, n5, t6);
                break;
              case ty.INDEX:
                u = Ey(e5, n5, t6);
            }
            break;
          case $v.DATA:
            if (ey.VERTEX === t6.logicalStreamType.dictionaryType) c5 = Ty(e5, n5, t6, i5);
            else {
              let r7 = t6;
              l5 = { numBits: r7.numBits, coordinateShift: r7.coordinateShift }, c5 = Ey(e5, n5, t6, i5);
            }
        }
      }
      return u ? d6 !== void 0 || f6 !== void 0 ? h2(r5, o6, m5, u, c5, { geometryOffsets: d6, partOffsets: f6, ringOffsets: p5 }) : h2(r5, o6, m5, u, c5) : l5 === void 0 ? c2(r5, o6, { geometryOffsets: d6, partOffsets: f6, ringOffsets: p5 }, s5, c5) : l2(r5, o6, { geometryOffsets: d6, partOffsets: f6, ringOffsets: p5 }, s5, c5, l5);
    }
    let d5 = Ey(e5, n5, a5), f5, p3, m3, h3;
    for (let r6 = 0; r6 < t5 - 1; r6++) {
      let t6 = Q(e5, n5);
      switch (t6.physicalStreamType) {
        case $v.LENGTH:
          switch (t6.logicalStreamType.lengthType) {
            case ny.GEOMETRIES:
              f5 = Ey(e5, n5, t6);
              break;
            case ny.PARTS:
              p3 = Ey(e5, n5, t6);
              break;
            case ny.RINGS:
              m3 = Ey(e5, n5, t6);
              break;
            case ny.TRIANGLES:
              h3 = Dy(e5, n5, t6);
          }
          break;
        case $v.OFFSET:
          switch (t6.logicalStreamType.offsetType) {
            case ty.VERTEX:
              s5 = Ey(e5, n5, t6);
              break;
            case ty.INDEX:
              u = Ey(e5, n5, t6);
          }
          break;
        case $v.DATA:
          if (ey.VERTEX === t6.logicalStreamType.dictionaryType) c5 = Ty(e5, n5, t6, i5);
          else {
            let r7 = t6;
            l5 = { numBits: r7.numBits, coordinateShift: r7.coordinateShift }, c5 = Ey(e5, n5, t6, i5);
          }
      }
    }
    let g3, _3, v3;
    return f5 ? (g3 = b2(d5, f5, 2), p3 && m3 ? (_3 = x2(d5, g3, p3, false), v3 = C2(d5, g3, _3, m3)) : p3 && (_3 = S2(d5, g3, p3))) : p3 && m3 ? (_3 = b2(d5, p3, 1), v3 = x2(d5, _3, m3, true)) : p3 && (_3 = b2(d5, p3, 0)), u && !_3 ? _2(d5, h3, u, c5) : u ? _2(d5, h3, u, c5, { geometryOffsets: g3, partOffsets: _3, ringOffsets: v3 }) : l5 === void 0 ? d2(d5, { geometryOffsets: g3, partOffsets: _3, ringOffsets: v3 }, s5, c5) : f2(d5, { geometryOffsets: g3, partOffsets: _3, ringOffsets: v3 }, s5, c5, l5);
  }
  function b2(e5, t5, n5) {
    let r5 = new Uint32Array(e5.length + 1), i5 = 0;
    r5[0] = i5;
    let a5 = 0;
    for (let o5 = 0; o5 < e5.length; o5++) i5 = r5[o5 + 1] = i5 + (e5[o5] > n5 ? t5[a5++] : 1);
    return r5;
  }
  function x2(e5, t5, n5, r5) {
    let i5 = new Uint32Array(t5[t5.length - 1] + 1), a5 = 0;
    i5[0] = a5;
    let o5 = 1, s5 = 0;
    for (let c5 = 0; c5 < e5.length; c5++) {
      let l5 = e5[c5], u = t5[c5 + 1] - t5[c5];
      if (l5 === 5 || l5 === 2 || r5 && (l5 === 4 || l5 === 1)) for (let e6 = 0; e6 < u; e6++) a5 = i5[o5++] = a5 + n5[s5++];
      else for (let e6 = 0; e6 < u; e6++) i5[o5++] = ++a5;
    }
    return i5;
  }
  function S2(e5, t5, n5) {
    let r5 = new Uint32Array(t5[t5.length - 1] + 1), i5 = 0;
    r5[0] = i5;
    let a5 = 1, o5 = 0;
    for (let s5 = 0; s5 < e5.length; s5++) {
      let c5 = e5[s5], l5 = t5[s5 + 1] - t5[s5];
      if (c5 === 4 || c5 === 1) for (let e6 = 0; e6 < l5; e6++) i5 = r5[a5++] = i5 + n5[o5++];
      else for (let e6 = 0; e6 < l5; e6++) r5[a5++] = ++i5;
    }
    return r5;
  }
  function C2(e5, t5, n5, r5) {
    let i5 = new Uint32Array(n5[n5.length - 1] + 1), a5 = 0;
    i5[0] = a5;
    let o5 = 1, s5 = 1, c5 = 0;
    for (let l5 = 0; l5 < e5.length; l5++) {
      let u = e5[l5], d5 = t5[l5 + 1] - t5[l5];
      if (u !== 0 && u !== 3) for (let e6 = 0; e6 < d5; e6++) {
        let e7 = n5[o5] - n5[o5 - 1];
        o5++;
        for (let t6 = 0; t6 < e7; t6++) a5 = i5[s5++] = a5 + r5[c5++];
      }
      else for (let e6 = 0; e6 < d5; e6++) i5[s5++] = ++a5, o5++;
    }
    return i5;
  }
  var w2 = class extends o0 {
    constructor(e5, t5, n5) {
      super(e5, t5.getBuffer(), n5), this.dataVector = t5;
    }
    getValueFromBuffer(e5) {
      return this.dataVector.get(e5);
    }
  }, T2 = class extends s0 {
    getValueFromBuffer(e5) {
      return this.dataBuffer[e5];
    }
  }, E2 = class extends o0 {
    constructor(e5, t5, n5, r5) {
      super(e5, r5 ? BigInt64Array.of(t5) : BigUint64Array.of(t5), n5);
    }
    getValueFromBuffer(e5) {
      return this.dataBuffer[0];
    }
  }, D2 = class extends o0 {
    constructor(e5, t5, n5, r5) {
      super(e5, n5, r5), this.offsetBuffer = t5;
    }
  }, O2 = class extends D2 {
    constructor(e5, t5, n5, r5) {
      super(e5, t5, n5, r5 ?? t5.length - 1);
    }
    getValueFromBuffer(e5) {
      let t5 = this.offsetBuffer[e5], n5 = this.offsetBuffer[e5 + 1];
      return Cy(this.dataBuffer, t5, n5);
    }
  }, k2 = class extends D2 {
    constructor(e5, t5, n5, r5, i5) {
      super(e5, n5, r5, i5 ?? t5.length), this.indexBuffer = t5, this.indexBuffer = t5;
    }
    getValueFromBuffer(e5) {
      let t5 = this.indexBuffer[e5], n5 = this.offsetBuffer[t5], r5 = this.offsetBuffer[t5 + 1];
      return Cy(this.dataBuffer, n5, r5);
    }
  };
  function A2(e5, t5) {
    let n5 = 0;
    for (let r5 = 0; r5 < t5.length; r5++) {
      let i5 = t5[r5];
      i5 === 255 ? (n5++, r5++) : n5 += e5[i5];
    }
    return n5;
  }
  function j2(e5, t5, n5) {
    let r5 = new Uint32Array(t5.length);
    for (let e6 = 1; e6 < t5.length; e6++) r5[e6] = r5[e6 - 1] + t5[e6 - 1];
    let i5 = new Uint8Array(A2(t5, n5)), a5 = 0;
    for (let o5 = 0; o5 < n5.length; o5++) {
      let s5 = n5[o5];
      if (s5 === 255) o5++, i5[a5++] = n5[o5];
      else {
        let n6 = t5[s5], o6 = r5[s5];
        for (; n6-- > 0; ) i5[a5++] = e5[o6++];
      }
    }
    return i5;
  }
  var M2 = class extends D2 {
    constructor(e5, t5, n5, r5, i5, a5, o5, s5) {
      super(e5, n5, r5, o5 ?? t5.length), this.indexBuffer = t5, this.symbolOffsetBuffer = i5, this.symbolTableBuffer = a5, this.sharedDictionaryCache = s5;
    }
    getValueFromBuffer(e5) {
      this.decodedDictionary ?? (this.decodedDictionary = this.sharedDictionaryCache?.decodedDictionary, this.decodedDictionary ?? (this.decodedDictionary = this.decodeDictionary(), this.sharedDictionaryCache && (this.sharedDictionaryCache.decodedDictionary = this.decodedDictionary)));
      let t5 = this.indexBuffer[e5], n5 = this.offsetBuffer[t5], r5 = this.offsetBuffer[t5 + 1];
      return Cy(this.decodedDictionary, n5, r5);
    }
    decodeDictionary() {
      return this.symbolLengthBuffer ??= this.offsetToLengthBuffer(this.symbolOffsetBuffer), j2(this.symbolTableBuffer, this.symbolLengthBuffer, this.dataBuffer);
    }
    offsetToLengthBuffer(e5) {
      let t5 = new Uint32Array(e5.length - 1), n5 = e5[0];
      for (let r5 = 1; r5 < e5.length; r5++) {
        let i5 = e5[r5];
        t5[r5 - 1] = i5 - n5, n5 = i5;
      }
      return t5;
    }
  };
  function N2(e5, t5, n5, r5, i5) {
    let a5, o5, s5, c5, l5, u = i5, d5, f5;
    for (let e6 = 0; e6 < r5; e6++) {
      let e7 = Q(t5, n5);
      switch (e7.physicalStreamType) {
        case $v.PRESENT: {
          let r6 = new fy(gy(t5, e7.numValues, e7.byteLength, n5), e7.numValues);
          u = i5 ?? r6;
          break;
        }
        case $v.OFFSET:
          o5 = Ey(t5, n5, e7, void 0, u);
          break;
        case $v.LENGTH: {
          let r6 = Dy(t5, n5, e7);
          ny.DICTIONARY === e7.logicalStreamType.lengthType ? a5 = r6 : ny.SYMBOL === e7.logicalStreamType.lengthType ? c5 = r6 : d5 = r6;
          break;
        }
        case $v.DATA: {
          let r6 = t5.subarray(n5.get(), n5.get() + e7.byteLength);
          n5.add(e7.byteLength);
          let i6 = e7.logicalStreamType.dictionaryType;
          ey.FSST === i6 ? l5 = r6 : ey.SINGLE === i6 || ey.SHARED === i6 ? s5 = r6 : ey.NONE === i6 && (f5 = r6);
          break;
        }
      }
    }
    return P2(e5, l5, o5, a5, s5, c5, u) ?? F2(e5, s5, o5, a5, u) ?? I2(e5, d5, f5, o5, u);
  }
  function P2(e5, t5, n5, r5, i5, a5, o5) {
    if (t5) {
      if (!n5 || !r5 || !i5 || !a5) throw Error(`Incomplete FSST dictionary string column "${e5}"`);
      return new M2(e5, n5, r5, i5, a5, t5, o5);
    }
  }
  function F2(e5, t5, n5, r5, i5) {
    if (t5) {
      if (!n5 || !r5) throw Error(`Incomplete dictionary string column "${e5}"`);
      return i5 ? new k2(e5, n5, r5, t5, i5) : new k2(e5, n5, r5, t5);
    }
  }
  function I2(e5, t5, n5, r5, i5) {
    if (t5 && n5) {
      if (r5) return i5 ? new k2(e5, r5, t5, n5, i5) : new k2(e5, r5, t5, n5);
      if (i5 && i5.size() !== t5.length - 1) {
        let r6 = new Uint32Array(i5.size()), a5 = 0;
        for (let e6 = 0; e6 < i5.size(); e6++) i5.get(e6) ? r6[e6] = a5++ : r6[e6] = 0;
        return new k2(e5, r6, t5, n5, i5);
      }
      return i5 ? new O2(e5, t5, n5, i5) : new O2(e5, t5, n5);
    }
  }
  function L2(e5, t5, n5, r5) {
    let i5, a5, o5, s5, c5 = false;
    for (; !c5; ) {
      let n6 = Q(e5, t5);
      switch (n6.physicalStreamType) {
        case $v.LENGTH:
          ny.DICTIONARY === n6.logicalStreamType.lengthType ? i5 = Dy(e5, t5, n6) : o5 = Dy(e5, t5, n6);
          break;
        case $v.DATA:
          ey.SINGLE === n6.logicalStreamType.dictionaryType || ey.SHARED === n6.logicalStreamType.dictionaryType ? (a5 = e5.subarray(t5.get(), t5.get() + n6.byteLength), c5 = true) : s5 = e5.subarray(t5.get(), t5.get() + n6.byteLength), t5.add(n6.byteLength);
      }
    }
    if (n5.type !== `complexType`) throw Error(`Shared dictionary column ${n5.name} must be a complex (struct) column.`);
    if (!i5 || !a5) throw Error(`Incomplete shared dictionary for column "${n5.name}"`);
    let l5 = n5.complexType.children, u = [], d5 = s5 ? {} : void 0, f5 = 0;
    for (let c6 of l5) {
      let l6 = fv(e5, t5, 1)[0];
      if (l6 === 0) continue;
      let p3 = c6.name ? `${n5.name}${c6.name}` : n5.name;
      if (c6.type !== `scalarField` || c6.scalarField.physicalType !== Y.STRING) throw Error(`Currently only scalar string fields are implemented for a struct.`);
      if (l6 > 1 && !c6.nullable || l6 === 1 && c6.nullable) throw Error(`The number of streams for the child field ${c6.name} does not match its nullability. nullibilty: ${c6.nullable}, numStreams: ${l6}`);
      let m3;
      if (c6.nullable) {
        let n6 = Q(e5, t5);
        m3 = new fy(gy(e5, n6.numValues, n6.byteLength, t5), n6.numValues);
      }
      let h3 = Ey(e5, t5, Q(e5, t5), void 0, m3);
      if (s5) {
        if (!o5) throw Error(`Incomplete shared FSST dictionary for column "${p3}"`);
        u[f5++] = new M2(p3, h3, i5, a5, o5, s5, m3, d5);
      } else u[f5++] = new k2(p3, h3, i5, a5, m3);
    }
    return u;
  }
  var R2 = class extends o0 {
    constructor(e5, t5, n5) {
      super(e5, /* @__PURE__ */ new Uint8Array(), n5 ?? t5.length), this.values = t5;
    }
    getValueFromBuffer(e5) {
      return this.values[e5];
    }
  }, z2;
  (function(e5) {
    e5[e5.STRING = 1] = `STRING`, e5[e5.INT32 = 2] = `INT32`, e5[e5.UINT32 = 4] = `UINT32`, e5[e5.INT64 = 8] = `INT64`, e5[e5.UINT64 = 16] = `UINT64`, e5[e5.FLOAT = 32] = `FLOAT`, e5[e5.DOUBLE = 64] = `DOUBLE`, e5[e5.PRESENCE = 128] = `PRESENCE`;
  })(z2 ||= {});
  var B2;
  (function(e5) {
    e5[e5.FALSE = 0] = `FALSE`, e5[e5.TRUE = 1] = `TRUE`, e5[e5.START_MAP = 2] = `START_MAP`, e5[e5.START_LIST = 3] = `START_LIST`, e5[e5.COUNT = 4] = `COUNT`;
  })(B2 ||= {});
  function V2(e5, t5, n5, r5) {
    let i5 = H2(n5);
    if (r5 === 0) return i5.map((e6) => new R2(e6, []));
    let a5 = U2(e5, t5, r5), o5 = (a5.presentStream ? a5.presentCount : a5.lengthStream.length) / i5.length, s5 = [], c5 = 0, l5 = 0;
    for (let e6 = 0; e6 < i5.length; e6++) {
      let t6 = J2(a5, e6, o5, c5, l5);
      s5.push(new R2(i5[e6], t6.value, t6.nullabilityBuffer)), c5 = t6.countsEnd, l5 = t6.valuesEnd;
    }
    return s5;
  }
  function H2(e5) {
    let t5 = e5.type === `complexType` ? e5.complexType.children : void 0;
    return !t5 || t5.length === 0 ? [e5.name] : t5.map((t6) => e5.name + (t6.name ?? ``));
  }
  function U2(e5, t5, n5) {
    let r5 = e5[t5.get()];
    t5.add(1);
    let i5 = Ey(e5, t5, Q(e5, t5)), a5 = n5 - 1, o5 = [];
    r5 & z2.STRING && (a5 -= W2(e5, t5, o5)), a5 -= G2(e5, t5, r5, o5), a5 -= K2(e5, t5, r5, o5);
    let s5, c5 = 0;
    if (r5 & z2.PRESENCE) {
      let n6 = q2(e5, t5);
      s5 = n6.value, c5 = n6.count, a5--;
    }
    let l5 = /* @__PURE__ */ new Uint32Array();
    if (a5 > 0 && (l5 = Ey(e5, t5, Q(e5, t5)), a5--), a5 !== 0) throw Error(`Unexpected number of remaining streams while decoding map column: ${a5}`);
    return { lengthStream: i5, dictionary: o5, presentStream: s5, presentCount: c5, flattenedValues: l5 };
  }
  function W2(e5, t5, n5) {
    let r5 = e5[t5.get()];
    t5.add(1);
    let i5 = N2(``, e5, t5, r5);
    if (i5) for (let e6 = 0; e6 < i5.size; e6++) n5.push(i5.getValue(e6));
    return r5;
  }
  function G2(e5, t5, n5, r5) {
    let i5 = 0;
    return n5 & z2.INT32 ? (e4(r5, Ty(e5, t5, Q(e5, t5))), i5++) : n5 & z2.INT64 && (e4(r5, Py(e5, t5, Q(e5, t5))), i5++), n5 & z2.UINT32 ? (e4(r5, Ey(e5, t5, Q(e5, t5))), i5++) : n5 & z2.UINT64 && (e4(r5, Fy(e5, t5, Q(e5, t5))), i5++), i5;
  }
  function K2(e5, t5, n5, r5) {
    let i5 = 0;
    return n5 & z2.FLOAT && (e4(r5, vy(e5, t5, Q(e5, t5).numValues)), i5++), n5 & z2.DOUBLE && (e4(r5, yy(e5, t5, Q(e5, t5).numValues)), i5++), i5;
  }
  function q2(e5, t5) {
    let n5 = Q(e5, t5);
    if (n5.physicalStreamType !== $v.PRESENT) throw Error(`Expected PRESENT stream for map column but found: ${n5.physicalStreamType}`);
    let r5 = n5.numValues, i5 = t5.get(), a5 = new fy(gy(e5, r5, n5.byteLength, t5), r5);
    return t5.set(i5 + n5.byteLength), { value: a5, count: r5 };
  }
  function J2(e5, t5, n5, r5, i5) {
    let { lengthStream: a5, flattenedValues: o5, presentStream: s5, dictionary: c5 } = e5, l5 = t5 * n5, u = n5, d5;
    if (s5) {
      d5 = new fy(new Uint8Array(Math.ceil(n5 / 8)), n5), u = 0;
      for (let e6 = 0; e6 < n5; e6++) s5.get(l5 + e6) && (d5.set(e6, true), u++);
    }
    let f5 = r5 + u;
    if (f5 > a5.length) throw Error(`Merged map counts underflow while decoding child streams`);
    let p3 = Array(n5), m3 = r5, h3 = i5;
    for (let e6 = 0; e6 < n5; e6++) {
      if (s5 && !s5.get(l5 + e6)) {
        p3[e6] = null;
        continue;
      }
      let t6 = h3 + a5[m3++];
      if (t6 > o5.length) throw Error(`Map value stream underflow while decoding feature payload`);
      let n6 = Y2(o5, h3, t6, c5);
      p3[e6] = n6.value, h3 = n6.nextIndex;
    }
    let g3 = 0;
    for (let e6 = r5; e6 < f5; e6++) g3 += a5[e6];
    let _3 = i5 + g3;
    if (h3 !== _3) throw Error(`Unused flattened map values remain after decode`);
    return { value: p3, nullabilityBuffer: d5, countsEnd: f5, valuesEnd: _3 };
  }
  function Y2(e5, t5, n5, r5) {
    return n5 - t5 === 1 || e5[t5] === B2.START_LIST ? Z2(e5, t5, n5, r5) : X2(e5, t5, n5, r5);
  }
  function X2(e5, t5, n5, r5) {
    let i5 = /* @__PURE__ */ Object.create(null), a5 = t5;
    for (; a5 < n5; ) {
      let t6 = $2(e5[a5++], r5);
      if (typeof t6 != `string`) throw Error(`Map key dictionary index does not resolve to a string: ${t6}`);
      let o5 = Z2(e5, a5, n5, r5);
      i5[t6] = o5.value, a5 = o5.nextIndex;
    }
    return { value: i5, nextIndex: a5 };
  }
  function Z2(e5, t5, n5, r5) {
    if (t5 >= n5) throw Error(`Unexpected end of map value stream`);
    let i5 = e5[t5];
    if (i5 === B2.FALSE) return { value: false, nextIndex: t5 + 1 };
    if (i5 === B2.TRUE) return { value: true, nextIndex: t5 + 1 };
    if (i5 === B2.START_MAP) {
      let i6 = Q2(e5, t5, n5);
      return { value: X2(e5, t5 + 2, i6, r5).value, nextIndex: i6 };
    }
    if (i5 === B2.START_LIST) {
      let i6 = Q2(e5, t5, n5), a5 = [], o5 = t5 + 2;
      for (; o5 < i6; ) {
        let t6 = Z2(e5, o5, i6, r5);
        a5.push(t6.value), o5 = t6.nextIndex;
      }
      return { value: a5, nextIndex: i6 };
    }
    return { value: $2(i5, r5), nextIndex: t5 + 1 };
  }
  function Q2(e5, t5, n5) {
    if (t5 + 1 >= n5) throw Error(`Missing length for nested map/list payload`);
    let r5 = e5[t5 + 1];
    if (r5 < 2) throw Error(`Invalid nested payload length: ${r5}`);
    let i5 = t5 + r5;
    if (i5 > n5) throw Error(`Nested payload exceeds containing payload bounds`);
    return i5;
  }
  function $2(e5, t5) {
    let n5 = e5 - B2.COUNT;
    if (n5 < 0 || n5 >= t5.length) throw Error(`Scalar dictionary index out of range: ${e5}`);
    return t5[n5];
  }
  function e4(e5, t5) {
    for (let n5 of t5) e5.push(n5);
  }
  function t4(e5, t5, n5, r5, i5, a5) {
    return n5.type === `scalarType` ? n4(r5, e5, t5, i5, n5.scalarType, n5) : n5.complexType?.physicalType === h0.MAP ? V2(e5, t5, n5, r5) : r5 === 0 ? null : L2(e5, t5, n5);
  }
  function n4(e5, t5, n5, r5, i5, a5) {
    let o5;
    if (e5 === 0) return null;
    if (a5.nullable) {
      let e6 = Q(t5, n5), r6 = e6.numValues, i6 = n5.get(), a6 = gy(t5, r6, e6.byteLength, n5);
      n5.set(i6 + e6.byteLength), o5 = new fy(a6, e6.numValues);
    }
    let s5 = o5 ?? r5;
    switch (i5.physicalType) {
      case Y.UINT_32:
      case Y.INT_32:
        return s4(t5, n5, a5, i5, s5);
      case Y.STRING: {
        let r6 = a5.nullable ? e5 - 1 : e5;
        return N2(a5.name, t5, n5, r6, o5) ?? null;
      }
      case Y.BOOLEAN:
        return r4(t5, n5, a5, r5, s5);
      case Y.UINT_64:
      case Y.INT_64:
        return o4(t5, n5, a5, s5, i5);
      case Y.FLOAT:
        return i4(t5, n5, a5, s5);
      case Y.DOUBLE:
        return a4(t5, n5, a5, s5);
      default:
        throw Error(`The specified data type for the field is currently not supported: ${i5}`);
    }
  }
  function r4(e5, t5, n5, r5, i5) {
    let a5 = Q(e5, t5), o5 = a5.numValues, s5 = t5.get(), c5 = c4(i5) ? i5 : void 0, l5 = gy(e5, o5, a5.byteLength, t5, c5);
    t5.set(s5 + a5.byteLength);
    let u = new fy(l5, o5);
    return new w2(n5.name, u, i5);
  }
  function i4(e5, t5, n5, r5) {
    let i5 = Q(e5, t5), a5 = c4(r5) ? r5 : void 0, o5 = vy(e5, t5, i5.numValues, a5);
    return new T2(n5.name, o5, r5);
  }
  function a4(e5, t5, n5, r5) {
    let i5 = Q(e5, t5), a5 = c4(r5) ? r5 : void 0, o5 = yy(e5, t5, i5.numValues, a5);
    return new l0(n5.name, o5, r5);
  }
  function o4(e5, t5, n5, r5, i5) {
    let a5 = Q(e5, t5), o5 = Ky(a5, r5, e5, t5, `int64`), s5 = i5.physicalType === Y.INT_64;
    if (o5 === $.FLAT) {
      let i6 = c4(r5) ? r5 : void 0, o6 = s5 ? Py(e5, t5, a5, i6) : Fy(e5, t5, a5, i6);
      return new Yy(n5.name, o6, r5);
    }
    if (o5 === $.SEQUENCE) {
      let r6 = Ny(e5, t5, a5);
      return new Xy(n5.name, r6[0], r6[1], a5.numRleValues, s5);
    }
    let c5 = s5 ? Ry(e5, t5, a5) : zy(e5, t5, a5);
    return new E2(n5.name, c5, r5, s5);
  }
  function s4(e5, t5, n5, r5, i5) {
    let a5 = Q(e5, t5), o5 = Ky(a5, i5, e5, t5), s5 = r5.physicalType === Y.INT_32;
    if (o5 === $.FLAT) {
      let r6 = c4(i5) ? i5 : void 0, o6 = s5 ? Ty(e5, t5, a5, void 0, r6) : Ey(e5, t5, a5, void 0, r6);
      return new c0(n5.name, o6, i5);
    }
    if (o5 === $.SEQUENCE) {
      let r6 = My(e5, t5, a5);
      return new d0(n5.name, r6[0], r6[1], a5.numRleValues, s5);
    }
    let c5 = s5 ? Ay(e5, t5, a5) : jy(e5, t5, a5);
    return new f0(n5.name, c5, i5, s5);
  }
  function c4(e5) {
    return e5 instanceof fy;
  }
  const l4 = { ID: 0, ID_NULLABLE: 1, ID_LONG: 2, GEOMETRY: 4, SCALAR_BASE: 10, STRUCT: 30, MAP: 31 };
  function u4(e5) {
    switch (e5) {
      case l4.ID:
      case l4.ID | l4.ID_NULLABLE:
      case l4.ID | l4.ID_LONG:
      case l4.ID | l4.ID_LONG | l4.ID_NULLABLE:
        return { nullable: (e5 & l4.ID_NULLABLE) !== 0, columnScope: m0.FEATURE, type: `scalarType`, scalarType: { longID: (e5 & l4.ID_LONG) !== 0, type: `logicalType`, logicalType: g0.ID } };
      case l4.GEOMETRY:
        return { nullable: false, columnScope: m0.FEATURE, type: `complexType`, complexType: { type: `physicalType`, physicalType: h0.GEOMETRY, children: [] } };
      case l4.STRUCT:
        return { nullable: false, columnScope: m0.FEATURE, type: `complexType`, complexType: { type: `physicalType`, physicalType: h0.STRUCT, children: [] } };
      case l4.MAP:
        return { nullable: true, columnScope: m0.FEATURE, type: `complexType`, complexType: { type: `physicalType`, physicalType: h0.MAP, children: [] } };
      default:
        return g4(e5);
    }
  }
  function d4(e5) {
    return e5 >= l4.SCALAR_BASE;
  }
  function f4(e5) {
    return e5 === l4.STRUCT || e5 === l4.MAP;
  }
  function p4(e5) {
    if (e5.type === `scalarType`) {
      let t5 = e5.scalarType;
      if (t5.type === `physicalType`) switch (t5.physicalType) {
        case Y.BOOLEAN:
        case Y.INT_8:
        case Y.UINT_8:
        case Y.INT_32:
        case Y.UINT_32:
        case Y.INT_64:
        case Y.UINT_64:
        case Y.FLOAT:
        case Y.DOUBLE:
          return false;
        case Y.STRING:
          return true;
        default:
          return false;
      }
      if (t5.type === `logicalType`) return false;
    } else if (e5.type === `complexType`) {
      let t5 = e5.complexType;
      if (t5.type === `physicalType`) switch (t5.physicalType) {
        case h0.GEOMETRY:
        case h0.STRUCT:
        case h0.MAP:
          return true;
        default:
          return false;
      }
    }
    return console.warn(`Unexpected column type in hasStreamCount`, e5), false;
  }
  function m4(e5) {
    return e5.type === `scalarType` && e5.scalarType?.type === `logicalType` && e5.scalarType.logicalType === g0.ID;
  }
  function h4(e5) {
    return e5.type === `complexType` && e5.complexType?.type === `physicalType` && e5.complexType.physicalType === h0.GEOMETRY;
  }
  function g4(e5) {
    let t5;
    switch (e5) {
      case 10:
      case 11:
        t5 = Y.BOOLEAN;
        break;
      case 12:
      case 13:
        t5 = Y.INT_8;
        break;
      case 14:
      case 15:
        t5 = Y.UINT_8;
        break;
      case 16:
      case 17:
        t5 = Y.INT_32;
        break;
      case 18:
      case 19:
        t5 = Y.UINT_32;
        break;
      case 20:
      case 21:
        t5 = Y.INT_64;
        break;
      case 22:
      case 23:
        t5 = Y.UINT_64;
        break;
      case 24:
      case 25:
        t5 = Y.FLOAT;
        break;
      case 26:
      case 27:
        t5 = Y.DOUBLE;
        break;
      case 28:
      case 29:
        t5 = Y.STRING;
        break;
      default:
        return null;
    }
    return { nullable: !!(e5 & 1), columnScope: m0.FEATURE, type: `scalarType`, scalarType: { longID: false, type: `physicalType`, physicalType: t5 } };
  }
  const _4 = new TextDecoder(`utf-8`, { ignoreBOM: true }), v4 = `0-3(ID), 4(GEOMETRY), 10-29(scalars), 30(STRUCT), 31(MAP)`;
  function y4(e5, t5) {
    let n5 = fv(e5, t5, 1)[0];
    if (n5 === 0) return ``;
    let r5 = t5.get(), i5 = r5 + n5, a5 = e5.subarray(r5, i5);
    return t5.add(n5), _4.decode(a5);
  }
  function b4(e5) {
    let t5 = e5.name, n5 = e5.nullable;
    return e5.type === `scalarType` ? { type: `scalarField`, scalarField: e5.scalarType, name: t5, nullable: n5 } : { type: `complexField`, complexField: e5.complexType, name: t5, nullable: n5 };
  }
  function x4(e5, t5) {
    let n5 = fv(e5, t5, 1)[0] >>> 0, r5 = n5 >= l4.SCALAR_BASE ? u4(n5) : null;
    if (!r5) throw Error(`Unsupported field type code ${n5}. Supported: 10-29(scalars), 30(STRUCT), 31(MAP)`);
    let i5 = { ...r5, name: y4(e5, t5) };
    if (i5.type === `complexType` && f4(n5)) {
      let n6 = i5.complexType, r6 = fv(e5, t5, 1)[0] >>> 0;
      n6.children = Array(r6);
      for (let i6 = 0; i6 < r6; i6++) n6.children[i6] = x4(e5, t5);
    }
    return b4(i5);
  }
  function S4(e5, t5) {
    let n5 = fv(e5, t5, 1)[0] >>> 0, r5 = u4(n5);
    if (!r5) throw Error(`Unsupported column type code ${n5}. Supported: ${v4}`);
    let i5;
    if (d4(n5)) i5 = y4(e5, t5);
    else if (n5 < l4.GEOMETRY) i5 = `id`;
    else if (n5 === l4.GEOMETRY) i5 = `geometry`;
    else throw Error(`Unsupported column type code ${n5}. Supported: ${v4}`);
    let a5 = { ...r5, name: i5 };
    if (a5.type === `complexType` && f4(n5)) {
      let n6 = fv(e5, t5, 1)[0] >>> 0, r6 = a5.complexType;
      r6.children = Array(n6);
      for (let i6 = 0; i6 < n6; i6++) r6.children[i6] = x4(e5, t5);
    }
    return a5;
  }
  function C4(e5, t5) {
    let n5 = {};
    n5.featureTables = [];
    let r5 = {};
    if (r5.name = y4(e5, t5), r5.name.length === 0) throw Error(`Missing layer name`);
    let i5 = fv(e5, t5, 1)[0] >>> 0, a5 = fv(e5, t5, 1)[0] >>> 0;
    r5.columns = Array(a5);
    for (let n6 = 0; n6 < a5; n6++) r5.columns[n6] = S4(e5, t5);
    return n5.featureTables.push(r5), [n5, i5];
  }
  function w4(e5, t5, n5 = true) {
    let r5 = new _0(0), i5 = [];
    for (; r5.get() < e5.length; ) {
      let a5 = fv(e5, r5, 1)[0] >>> 0, o5 = r5.get() + a5;
      if (o5 > e5.length) throw Error(`Block overruns tile: ${o5} > ${e5.length}`);
      let s5 = fv(e5, r5, 1)[0] >>> 0;
      if (s5 !== 1 && s5 !== 2) {
        r5.set(o5);
        continue;
      }
      let [c5, l5] = C4(e5, r5), u = c5.featureTables[0], d5 = null, f5 = null, p3 = [], m3 = 0;
      for (let i6 of u.columns) {
        let a6 = i6.name;
        if (m4(i6)) {
          let t6 = null;
          if (i6.nullable) {
            let n6 = Q(e5, r5), i7 = r5.get(), a7 = gy(e5, n6.numValues, n6.byteLength, r5);
            r5.set(i7 + n6.byteLength), t6 = new fy(a7, n6.numValues);
          }
          let o6 = Q(e5, r5);
          m3 = t6 ? t6.size() : o6.decompressedCount, d5 = T4(e5, i6, r5, a6, o6, t6 ?? m3, n5);
        } else if (h4(i6)) {
          let n6 = fv(e5, r5, 1)[0];
          if (m3 === 0) {
            let t6 = r5.get();
            m3 = Q(e5, r5).decompressedCount, r5.set(t6);
          }
          f5 = y2(e5, n6, r5, m3, t5);
        } else {
          let t6 = p4(i6) ? fv(e5, r5, 1)[0] : 1;
          if (t6 === 0) continue;
          let n6 = t4(e5, r5, i6, t6, m3);
          if (n6) {
            if (Array.isArray(n6)) for (let e6 of n6) p3.push(e6);
            else p3.push(n6);
          }
        }
      }
      let h3 = new p0(u.name, f5, d5, p3, l5);
      i5.push(h3), r5.set(o5);
    }
    return i5;
  }
  function T4(e5, t5, n5, r5, i5, a5, o5 = false) {
    let s5 = t5.scalarType?.longID ? Y.UINT_64 : Y.UINT_32, c5 = typeof a5 == `number` ? void 0 : a5, l5 = Ky(i5, a5, e5, n5, s5 === Y.UINT_64 ? `int64` : `int32`);
    if (s5 === Y.UINT_32) switch (l5) {
      case $.FLAT:
        return new c0(r5, Ey(e5, n5, i5, void 0, c5), a5);
      case $.SEQUENCE: {
        let t6 = My(e5, n5, i5);
        return new d0(r5, t6[0], t6[1], i5.numRleValues, false);
      }
      case $.CONST:
        return new f0(r5, jy(e5, n5, i5), a5, false);
    }
    switch (l5) {
      case $.FLAT:
        return o5 ? new l0(r5, Iy(e5, n5, i5, c5), a5) : new Yy(r5, Fy(e5, n5, i5, c5), a5);
      case $.SEQUENCE: {
        let t6 = Ny(e5, n5, i5);
        return new Xy(r5, t6[0], t6[1], i5.numRleValues, false);
      }
      case $.CONST:
        return new E2(r5, zy(e5, n5, i5), a5, false);
    }
    throw Error(`Vector type not supported for id column.`);
  }
  new TextEncoder();
  BigInt(2 ** 53 - 1);
  function D4(e5) {
    let t5 = {};
    for (let n5 in e5) {
      let r5 = e5[n5];
      t5[n5] = typeof r5 == `bigint` ? Number(r5) : r5;
    }
    return t5;
  }
  var O4 = class {
    constructor(e5, t5) {
      switch (this._featureData = e5, this.properties = D4(this._featureData.properties), this._featureData.geometry?.type) {
        case $y.POINT:
        case $y.MULTIPOINT:
          this.type = 1;
          break;
        case $y.LINESTRING:
        case $y.MULTILINESTRING:
          this.type = 2;
          break;
        case $y.POLYGON:
        case $y.MULTIPOLYGON:
          this.type = 3;
          break;
        default:
          this.type = 0;
      }
      this.extent = t5, this.id = Number(this._featureData.id);
    }
    loadGeometry() {
      let e5 = [];
      for (let t5 of this._featureData.geometry.coordinates) {
        let n5 = [];
        for (let e6 of t5) n5.push(new l(e6.x, e6.y));
        e5.push(n5);
      }
      return e5;
    }
  }, k4 = class {
    constructor(e5) {
      this.features = [], this.featureTable = e5, this.name = e5.name, this.extent = e5.extent, this.version = 2, this.features = e5.getFeatures(), this.length = this.features.length;
    }
    feature(e5) {
      return new O4(this.features[e5], this.extent);
    }
  }, A4 = class {
    constructor(e5) {
      this.layers = {};
      let t5 = w4(new Uint8Array(e5));
      this.layers = t5.reduce((e6, t6) => ({ ...e6, [t6.name]: new k4(t6) }), {});
    }
  }, j4 = class {
    constructor(e5, t5) {
      this.tileID = e5, this.x = e5.canonical.x, this.y = e5.canonical.y, this.z = e5.canonical.z, this.grid = new Ye(j, 16, 0), this.grid3D = new Ye(j, 16, 0), this.featureIndexArray = new Ms(), this.promoteId = t5;
    }
    insert(e5, t5, n5, r5, i5, a5) {
      let o5 = this.featureIndexArray.length;
      this.featureIndexArray.emplaceBack(n5, r5, i5);
      let s5 = a5 ? this.grid3D : this.grid;
      for (let e6 of t5) {
        let t6 = [1 / 0, 1 / 0, -1 / 0, -1 / 0];
        for (let n6 of e6) t6[0] = Math.min(t6[0], n6.x), t6[1] = Math.min(t6[1], n6.y), t6[2] = Math.max(t6[2], n6.x), t6[3] = Math.max(t6[3], n6.y);
        t6[0] < 8192 && t6[1] < 8192 && t6[2] >= 0 && t6[3] >= 0 && s5.insert(o5, t6[0], t6[1], t6[2], t6[3]);
      }
    }
    loadVTLayers() {
      return this.vtLayers || (this.vtLayers = this.encoding === `mlt` ? new A4(this.rawTileData).layers : new Mf(new Mg(this.rawTileData)).layers, this.sourceLayerCoder = new i0(this.vtLayers ? Object.keys(this.vtLayers).sort() : [q1])), this.vtLayers;
    }
    query(e5, t5, n5, r5) {
      this.loadVTLayers();
      let i5 = e5.params, a5 = j / e5.tileSize / e5.scale, o5 = Ua(i5.filter, `queryRenderedFeatures filter`, i5.globalState), s5 = e5.queryGeometry, c5 = e5.queryPadding * a5, l5 = kc.fromPoints(s5), u = this.grid.query(l5.minX - c5, l5.minY - c5, l5.maxX + c5, l5.maxY + c5), d5 = kc.fromPoints(e5.cameraQueryGeometry).expandBy(c5), f5 = this.grid3D.query(d5.minX, d5.minY, d5.maxX, d5.maxY, (t6, n6, r6, i6) => qc(e5.cameraQueryGeometry, t6 - c5, n6 - c5, r6 + c5, i6 + c5));
      for (let e6 of f5) u.push(e6);
      u.sort(F4);
      let p3 = {}, m3;
      for (let c6 of u) {
        if (c6 === m3) continue;
        m3 = c6;
        let l6 = this.featureIndexArray.get(c6), u5 = null;
        this.loadMatchingFeature(p3, l6.bucketIndex, l6.sourceLayerIndex, l6.featureIndex, o5, i5.layers, i5.availableImages, t5, n5, e5.worldCoordinateHelper, r5, (t6, n6, r6) => (u5 ||= Dc(t6), n6.queryIntersectsFeature({ queryGeometry: s5, feature: t6, featureState: r6, geometry: u5, zoom: this.z, projectedCamera: e5.projectedCamera, pixelsToTileUnits: a5, unwrappedTileID: this.tileID.toUnwrapped(), getElevation: e5.getElevation })));
      }
      return p3;
    }
    loadMatchingFeature(e5, t5, n5, r5, i5, a5, o5, s5, c5, l5, u, d5) {
      let f5 = this.bucketLayerIDs[t5];
      if (a5 && !f5.some((e6) => a5.has(e6))) return;
      let p3 = this.sourceLayerCoder.decode(n5), m3 = this.vtLayers[p3].feature(r5), h3 = this.getId(m3, p3);
      this.setPromotedId(m3, p3, h3);
      let g3 = this.tileID.canonical, _3 = i5.needGeometry ? M4(m3) : void 0;
      if (!i5.filter(new U(this.tileID.overscaledZ), _3 ?? m3, g3)) return;
      let v3 = _3 ?? M4(m3);
      for (let t6 of f5) {
        if (a5 && !a5.has(t6)) continue;
        let n6 = s5[t6];
        if (!n6) continue;
        let i6 = {};
        h3 && u && (i6 = u.getState(n6.sourceLayer || `_geojsonTileLayer`, h3));
        let f6 = { ...c5[t6] };
        f6.paint = P4(f6.paint, n6.paint, v3, i6, g3, o5), f6.layout = P4(f6.layout, n6.layout, v3, i6, g3, o5);
        let p5 = !d5 || d5(m3, n6, i6);
        if (!p5) continue;
        let _5 = new a0(m3, this.z, this.x, this.y, h3, l5);
        _5.layer = f6;
        let y3 = e5[t6];
        y3 === void 0 && (y3 = e5[t6] = []), y3.push({ featureIndex: r5, feature: _5, intersectionZ: p5 });
      }
    }
    lookupSymbolFeatures(e5, t5, n5, r5, i5, a5, o5, s5) {
      let c5 = {};
      this.loadVTLayers();
      let l5 = Ua(i5.filterSpec, `queryRenderedFeatures symbol filter`, i5.globalState);
      for (let u of e5) this.loadMatchingFeature(c5, n5, r5, u, l5, a5, o5, s5, t5, i5.worldCoordinateHelper);
      return c5;
    }
    hasLayer(e5) {
      for (let t5 of this.bucketLayerIDs) for (let n5 of t5) if (e5 === n5) return true;
      return false;
    }
    getId(e5, t5) {
      let n5 = e5.id;
      if (this.promoteId) {
        let r5 = typeof this.promoteId == `string` ? this.promoteId : this.promoteId[t5];
        n5 = e5.properties[r5], typeof n5 == `boolean` && (n5 = Number(n5)), n5 === void 0 && e5.properties?.cluster && this.promoteId && (n5 = Number(e5.properties.cluster_id));
      }
      return n5;
    }
    setPromotedId(e5, t5, n5) {
      this.promoteId && t5 === `_geojsonTileLayer` && n5 !== void 0 && (e5.id = n5);
    }
  };
  H(`FeatureIndex`, j4, { omit: [`rawTileData`, `sourceLayerCoder`] });
  function M4(e5) {
    let t5 = Oc(e5, true);
    return t5.geometry.some((e6) => e6.length > 0) ? t5 : e5;
  }
  function N4(e5) {
    return typeof e5 == `object` && !!e5 && `evaluate` in e5;
  }
  function P4(e5, t5, n5, r5, i5, a5) {
    return Object.fromEntries(Object.keys(e5 ?? {}).map((e6) => {
      let o5 = t5 instanceof Io ? t5.get(e6) : null;
      return [e6, N4(o5) ? o5.evaluate(n5, r5, i5, a5) : o5];
    }));
  }
  function F4(e5, t5) {
    return t5 - e5;
  }
  var I4 = class {
    constructor(e5, t5) {
      this.keyCache = {}, e5 && this.replace(e5, t5);
    }
    replace(e5, t5) {
      this._layerConfigs = {}, this._layers = {}, this.update(e5, [], t5);
    }
    update(e5, t5, n5) {
      for (let t6 of e5) {
        let e6 = G1(t6, n5);
        e6 ? (this._layerConfigs[t6.id] = t6, this._layers[t6.id] = e6, e6._featureFilter = Ua(e6.filter, `layers[${t6.id}].filter`, n5), this.keyCache[t6.id] && delete this.keyCache[t6.id]) : this._remove(t6.id);
      }
      for (let e6 of t5) this._remove(e6);
      this.familiesBySource = /* @__PURE__ */ Object.create(null);
      let r5 = eo(Object.values(this._layerConfigs), this.keyCache);
      for (let e6 of r5) {
        let t6 = e6.map((e7) => this._layers[e7.id]), n6 = t6[0];
        if (n6.isHidden()) continue;
        let r6 = n6.source || ``, i5 = this.familiesBySource[r6];
        i5 ||= this.familiesBySource[r6] = /* @__PURE__ */ Object.create(null);
        let a5 = n6.sourceLayer || `_geojsonTileLayer`, o5 = i5[a5];
        o5 ||= i5[a5] = [], o5.push(t6);
      }
    }
    _remove(e5) {
      delete this.keyCache[e5], delete this._layerConfigs[e5], delete this._layers[e5];
    }
  }, L4 = class {
    constructor(e5) {
      let t5 = {}, n5 = [];
      for (let r6 in e5) {
        let i6 = t5[r6] = {};
        for (let t6 in e5[r6]) {
          let a6 = e5[r6][t6];
          i6[t6] = {};
          for (let e6 in a6) {
            let r7 = a6[e6];
            if (!r7 || r7.bitmap.width === 0 || r7.bitmap.height === 0) continue;
            let o5 = { x: 0, y: 0, w: r7.bitmap.width + 2, h: r7.bitmap.height + 2 };
            n5.push(o5), i6[t6][e6] = { rect: o5, metrics: r7.metrics };
          }
        }
      }
      let { w: r5, h: i5 } = $g(n5), a5 = new ep({ width: r5 || 1, height: i5 || 1 });
      for (let n6 in e5) for (let r6 in e5[n6]) {
        let i6 = e5[n6][r6];
        for (let e6 in i6) {
          let o5 = i6[e6];
          if (!o5 || o5.bitmap.width === 0 || o5.bitmap.height === 0) continue;
          let s5 = t5[n6][r6][e6].rect;
          ep.copy(o5.bitmap, a5, { x: 0, y: 0 }, { x: s5.x + 1, y: s5.y + 1 }, o5.bitmap);
        }
      }
      this.image = a5, this.positions = t5;
    }
  };
  H(`GlyphAtlas`, L4);
  var R4 = class {
    constructor(e5) {
      this.tileID = new fl(e5.tileID.overscaledZ, e5.tileID.wrap, e5.tileID.canonical.z, e5.tileID.canonical.x, e5.tileID.canonical.y), this.uid = e5.uid, this.zoom = e5.zoom, this.pixelRatio = e5.pixelRatio, this.tileSize = e5.tileSize, this.source = e5.source, this.overscaling = this.tileID.overscaleFactor(), this.showCollisionBoxes = e5.showCollisionBoxes, this.collectResourceTiming = !!e5.collectResourceTiming, this.returnDependencies = !!e5.returnDependencies, this.promoteId = e5.promoteId, this.inFlightDependencies = [];
    }
    async parse(e5, t5, n5, r5, i5) {
      this.data = e5, this.collisionBoxArray = new Ss();
      let a5 = new i0(Object.keys(e5.layers).sort()), o5 = new j4(this.tileID, this.promoteId);
      o5.bucketLayerIDs = [];
      let s5 = {}, c5 = { featureIndex: o5, iconDependencies: {}, patternDependencies: {}, glyphDependencies: {}, dashDependencies: {}, availableImages: n5, subdivisionGranularity: i5 }, l5 = t5.familiesBySource[this.source];
      for (let t6 in l5) {
        let r6 = e5.layers[t6];
        if (!r6) continue;
        r6.version === 1 && De(`Vector tile source "${this.source}" layer "${t6}" does not use vector tile spec v2 and therefore may have some rendering errors.`);
        let i6 = a5.encode(t6), u5 = [];
        for (let e6 = 0; e6 < r6.length; e6++) {
          let n6 = r6.feature(e6), a6 = o5.getId(n6, t6);
          o5.setPromotedId(n6, t6, a6), u5.push({ feature: n6, id: a6, index: e6, sourceLayerIndex: i6 });
        }
        for (let e6 of l5[t6]) {
          let t7 = e6[0];
          t7.source !== this.source && De(`layer.source = ${t7.source} does not equal this.source = ${this.source}`), t7.isHidden(this.zoom, true) || (z4(e6, this.zoom, n5), (s5[t7.id] = t7.createBucket({ index: o5.bucketLayerIDs.length, layers: e6, zoom: this.zoom, pixelRatio: this.pixelRatio, overscaling: this.overscaling, collisionBoxArray: this.collisionBoxArray, sourceLayerIndex: i6, sourceID: this.source })).populate(u5, c5, this.tileID.canonical), o5.bucketLayerIDs.push(e6.map((e7) => e7.id)));
        }
      }
      let u = Object.fromEntries(Object.entries(c5.glyphDependencies).map(([e6, t6]) => [e6, Object.fromEntries(Object.entries(t6).map(([e7, t7]) => [e7, Object.keys(t7)]))]));
      for (let e6 of this.inFlightDependencies) e6?.abort();
      this.inFlightDependencies = [];
      let d5 = Promise.resolve({});
      if (Object.keys(u).length) {
        let e6 = new AbortController();
        this.inFlightDependencies.push(e6), d5 = r5.sendAsync({ type: `GG`, data: { stacks: u, source: this.source, tileID: this.tileID, type: `glyphs` } }, e6);
      }
      let f5 = Object.keys(c5.iconDependencies), p3 = Promise.resolve({});
      if (f5.length) {
        let e6 = new AbortController();
        this.inFlightDependencies.push(e6), p3 = r5.sendAsync({ type: `GI`, data: { icons: f5, source: this.source, tileID: this.tileID, type: `icons` } }, e6);
      }
      let m3 = Object.keys(c5.patternDependencies), h3 = Promise.resolve({});
      if (m3.length) {
        let e6 = new AbortController();
        this.inFlightDependencies.push(e6), h3 = r5.sendAsync({ type: `GI`, data: { icons: m3, source: this.source, tileID: this.tileID, type: `patterns` } }, e6);
      }
      let g3 = c5.dashDependencies, _3 = Promise.resolve({});
      if (Object.keys(g3).length) {
        let e6 = new AbortController();
        this.inFlightDependencies.push(e6), _3 = r5.sendAsync({ type: `GDA`, data: { dashes: g3 } }, e6);
      }
      let [v3, y3, b3, x3] = await Promise.all([d5, p3, h3, _3]), S3 = new L4(v3), C3 = new t_(y3, b3);
      for (let e6 in s5) {
        let t6 = s5[e6];
        t6.hasDependencies && (z4(t6.layers, this.zoom, n5), t6.addFeatures({ options: c5, canonical: this.tileID.canonical, glyphMap: v3, glyphPositions: S3.positions, iconMap: y3, iconPositions: C3.iconPositions, patternMap: b3, patternPositions: C3.patternPositions, dashPositions: x3, showCollisionBoxes: this.showCollisionBoxes }));
      }
      return { buckets: Object.values(s5).filter((e6) => !e6.isEmpty()), featureIndex: o5, collisionBoxArray: this.collisionBoxArray, glyphAtlasImage: S3.image, imageAtlas: C3, dashPositions: x3, glyphMap: this.returnDependencies ? v3 : null, iconMap: this.returnDependencies ? y3 : null, glyphPositions: this.returnDependencies ? S3.positions : null };
    }
  };
  function z4(e5, t5, n5) {
    let r5 = new U(t5);
    for (let t6 of e5) t6.recalculate(r5, n5);
  }
  var B4 = class {
    constructor() {
      this.loading = {}, this.loaded = {}, this.parsing = {};
    }
    startLoading(e5, t5) {
      this.loading[e5] = t5;
    }
    finishLoading(e5) {
      delete this.loading[e5];
    }
    abort(e5) {
      let t5 = this.loading[e5];
      t5?.abort && (t5.abort.abort(), delete this.loading[e5]);
    }
    getParsing(e5) {
      return this.parsing[e5];
    }
    setParsing(e5, t5) {
      this.parsing[e5] = t5;
    }
    removeParsing(e5) {
      delete this.parsing[e5];
    }
    markLoaded(e5, t5) {
      this.loaded[e5] = t5;
    }
    getLoaded(e5) {
      let t5 = this.loaded[e5];
      if (t5) return t5;
    }
    removeLoaded(e5) {
      delete this.loaded[e5];
    }
    clearLoaded() {
      this.loaded = {};
    }
  }, V4 = class {
    constructor(e5) {
      this.maxEntries = e5, this.map = /* @__PURE__ */ new Map();
    }
    get(e5) {
      let t5 = this.map.get(e5);
      return t5 !== void 0 && (this.map.delete(e5), this.map.set(e5, t5)), t5;
    }
    set(e5, t5) {
      if (this.map.has(e5)) this.map.delete(e5);
      else if (this.map.size >= this.maxEntries) {
        let e6 = this.map.keys().next().value;
        this.map.delete(e6);
      }
      this.map.set(e5, t5);
    }
    clear() {
      this.map.clear();
    }
  }, H4 = class {
    constructor(e5) {
      this.start = `${e5}#start`, this.end = `${e5}#end`, this.measure = e5, performance.mark(this.start);
    }
    finish() {
      performance.mark(this.end);
      let e5 = performance.getEntriesByName(this.measure);
      return e5.length === 0 && (performance.measure(this.measure, this.start, this.end), e5 = performance.getEntriesByName(this.measure), performance.clearMarks(this.start), performance.clearMarks(this.end), performance.clearMeasures(this.measure)), e5;
    }
  }, U4 = class {
    constructor(e5, t5, n5, r5, i5) {
      this.type = e5, this.properties = n5 || {}, this.extent = i5, this.pointsArray = t5, this.id = r5;
    }
    loadGeometry() {
      return this.pointsArray.map((e5) => e5.map((e6) => new l(e6.x, e6.y)));
    }
  }, W4 = class {
    constructor(e5, t5, n5) {
      this.version = 2, this._myFeatures = e5, this.name = t5, this.length = e5.length, this.extent = n5;
    }
    feature(e5) {
      return this._myFeatures[e5];
    }
  }, G4 = class {
    constructor() {
      this.layers = {};
    }
    addLayer(e5) {
      this.layers[e5.name] = e5;
    }
  };
  function K4(e5, t5, n5) {
    let { extent: r5 } = e5, i5 = 2 ** (n5.z - t5.z), a5 = (n5.x - t5.x * i5) * r5, o5 = (n5.y - t5.y * i5) * r5, s5 = [];
    for (let t6 = 0; t6 < e5.length; t6++) {
      let n6 = e5.feature(t6), c5 = n6.loadGeometry();
      for (let e6 of c5) for (let t7 of e6) t7.x = t7.x * i5 - a5, t7.y = t7.y * i5 - o5;
      let l5 = Math.max(128, Math.round(128 * r5 / 4096));
      c5 = q_(c5, n6.type, -l5, -l5, r5 + l5, r5 + l5), c5.length !== 0 && s5.push(new U4(n6.type, c5, n6.properties, n6.id, r5));
    }
    return new W4(s5, e5.name, r5);
  }
  var q4 = class {
    constructor(e5, t5, n5) {
      this.actor = e5, this.layerIndex = t5, this.availableImages = n5, this.tileState = new B4(), this.overzoomedTileResultCache = new V4(1e3);
    }
    loadVectorTile(e5, t5) {
      try {
        return { vectorTile: e5.encoding === `mlt` ? new A4(t5) : new Mf(new Mg(t5)), rawData: t5 };
      } catch (n5) {
        let r5 = new Uint8Array(t5), i5 = r5[0] === 31 && r5[1] === 139, a5 = `Unable to parse the tile at ${e5.request.url}, `;
        throw a5 += i5 ? `please make sure the data is not gzipped and that you have configured the relevant header in the server` : `got error: ${ce(n5).message}`, Error(a5);
      }
    }
    async loadTile(e5) {
      let { uid: t5, overzoomParameters: n5 } = e5;
      n5 && (e5.request = n5.overzoomRequest);
      let r5 = this._startRequestTiming(e5), i5 = new R4(e5);
      this.tileState.startLoading(t5, i5);
      let a5 = new AbortController();
      i5.abort = a5;
      try {
        let o5 = await _o(e5.request, a5), s5 = this.tileState.getLoaded(t5);
        if (e5.etag && e5.etag === o5.etag && s5?.etag === o5.etag) return this.tileState.finishLoading(t5), this._getEtagUnmodifiedResult(o5, r5);
        let c5 = this.loadVectorTile(e5, o5.data);
        if (this.tileState.finishLoading(t5), !c5) return null;
        let { vectorTile: l5, rawData: u } = c5;
        n5 && ({ vectorTile: l5, rawData: u } = this._getOverzoomTile(e5, l5));
        let d5 = this._getExpiryData(o5), f5 = this._finishRequestTiming(r5);
        i5.vectorTile = l5, i5.etag = o5.etag, this.tileState.markLoaded(t5, i5);
        let p3 = { rawData: u, cacheControl: d5, resourceTiming: f5 };
        return this.tileState.setParsing(t5, p3), await this._parseWorkerTile(i5, e5);
      } catch (e6) {
        throw this.tileState.finishLoading(t5), this.tileState.markLoaded(t5, i5), e6;
      }
    }
    _getEtagUnmodifiedResult(e5, t5) {
      let n5 = this._getExpiryData(e5), r5 = this._finishRequestTiming(t5);
      return { etagUnmodified: true, ...n5, ...r5 };
    }
    async _parseWorkerTile(e5, t5) {
      let n5 = this.tileState.getParsing(e5.uid), r5 = await e5.parse(e5.vectorTile, this.layerIndex, this.availableImages, this.actor, t5.subdivisionGranularity);
      if (n5) {
        let { rawData: i5, cacheControl: a5, resourceTiming: o5 } = n5, s5 = t5.overzoomParameters ? `mvt` : t5.encoding;
        r5 = { rawTileData: i5.slice(0), encoding: s5, ...r5, ...a5, ...o5 }, this.tileState.removeParsing(e5.uid);
      } else e5.etag && (r5 = { ...r5, etag: e5.etag });
      return r5;
    }
    _getExpiryData({ expires: e5, cacheControl: t5, etag: n5 }) {
      let r5 = {};
      return e5 && (r5.expires = e5), t5 && (r5.cacheControl = t5), n5 && (r5.etag = n5), r5;
    }
    _startRequestTiming(e5) {
      if (e5.request?.collectResourceTiming) return new H4(e5.request.url);
    }
    _finishRequestTiming(e5) {
      let t5 = e5?.finish();
      return t5 ? { resourceTiming: JSON.parse(JSON.stringify(t5)) } : {};
    }
    _getOverzoomTile(e5, t5) {
      let { tileID: n5, overzoomParameters: r5 } = e5, { maxZoomTileID: i5 } = r5, a5 = `${i5.key}_${n5.key}_${e5.request?.url}`, o5 = this.overzoomedTileResultCache.get(a5);
      if (o5) return o5;
      let s5 = new G4();
      for (let e6 of Object.values(t5.layers)) {
        let t6 = K4(e6, i5, n5.canonical);
        t6.length > 0 && s5.addLayer(t6);
      }
      let c5 = { vectorTile: s5, rawData: Y1(s5).buffer };
      return this.overzoomedTileResultCache.set(a5, c5), c5;
    }
    async reloadTile(e5) {
      let t5 = e5.uid, n5 = this.tileState.getLoaded(t5);
      if (!n5) throw Error(`Should not be trying to reload a tile that was never loaded or has been removed`);
      if (n5.vectorTile) return n5.showCollisionBoxes = e5.showCollisionBoxes, n5.tileID = n5.tileID.unwrapTo(e5.tileID.wrap), await this._parseWorkerTile(n5, e5);
    }
    async abortTile(e5) {
      this.tileState.abort(e5.uid);
    }
    async removeTile(e5) {
      this.tileState.removeLoaded(e5.uid);
    }
  }, J4 = class e5 {
    static {
      this.byteViewCache = /* @__PURE__ */ new WeakMap();
    }
    constructor(t5, n5, r5, i5 = 1, a5 = 1, o5 = 1, s5 = 0) {
      if (this.uid = t5, n5.height !== n5.width) throw RangeError(`DEM tiles must be square`);
      if (r5 && ![`mapbox`, `terrarium`, `custom`].includes(r5)) {
        De(`"${r5}" is not a valid encoding type. Valid types include "mapbox", "terrarium" and "custom".`);
        return;
      }
      this.stride = n5.height;
      let c5 = this.dim = n5.height - 4;
      switch (this.data = new Uint32Array(n5.data.buffer), e5.byteViewCache.set(this, new Uint8Array(this.data.buffer)), r5) {
        case `terrarium`:
          this.redFactor = 256, this.greenFactor = 1, this.blueFactor = 1 / 256, this.baseShift = 32768;
          break;
        case `custom`:
          this.redFactor = i5, this.greenFactor = a5, this.blueFactor = o5, this.baseShift = s5;
          break;
        default:
          this.redFactor = 6553.6, this.greenFactor = 25.6, this.blueFactor = 0.1, this.baseShift = 1e4;
      }
      for (let e6 = -2; e6 < c5 + 2; e6++) {
        let t6 = this._idx(0, Math.max(0, Math.min(c5 - 1, e6)));
        (e6 < 0 || e6 >= c5) && this.data.copyWithin(this._idx(0, e6), t6, t6 + c5), this.data.fill(this.data[t6], this._idx(-2, e6), this._idx(0, e6)), this.data.fill(this.data[t6 + c5 - 1], this._idx(c5, e6), this._idx(c5 + 1, e6) + 1);
      }
      let l5 = this._getByteView();
      this.min = 2 ** 53 - 1, this.max = -9007199254740991;
      for (let e6 = 0; e6 < c5; e6++) for (let t6 = 0; t6 < c5; t6++) {
        let n6 = this._idx(e6, t6) * 4, r6 = this._unpackAtIndex(l5, n6);
        r6 > this.max && (this.max = r6), r6 < this.min && (this.min = r6);
      }
    }
    get(e6, t5) {
      let n5 = this._getByteView(), r5 = this._idx(e6, t5) * 4;
      return this._unpackAtIndex(n5, r5);
    }
    sampleBilinear(e6, t5) {
      let n5 = Math.floor(e6), r5 = Math.floor(t5);
      if (n5 < -1 || n5 >= this.dim || r5 < -1 || r5 >= this.dim) throw RangeError(`Out of range source coordinates for DEM data. x: ${e6}, y: ${t5}, dim: ${this.dim}`);
      let i5 = this._getByteView(), a5 = ((r5 + 2) * this.stride + n5 + 2) * 4, o5 = this.stride * 4, s5 = e6 - n5, c5 = t5 - r5, l5 = this._unpackAtIndex(i5, a5), u = this._unpackAtIndex(i5, a5 + 4), d5 = this._unpackAtIndex(i5, a5 + o5), f5 = this._unpackAtIndex(i5, a5 + o5 + 4);
      return l5 * (1 - s5) * (1 - c5) + u * s5 * (1 - c5) + d5 * (1 - s5) * c5 + f5 * s5 * c5;
    }
    getUnpackVector() {
      return [this.redFactor, this.greenFactor, this.blueFactor, this.baseShift];
    }
    _idx(e6, t5) {
      if (e6 < -2 || e6 >= this.dim + 2 || t5 < -2 || t5 >= this.dim + 2) throw RangeError(`Out of range source coordinates for DEM data. x: ${e6}, y: ${t5}, dim: ${this.dim}`);
      return (t5 + 2) * this.stride + (e6 + 2);
    }
    unpack(e6, t5, n5) {
      return e6 * this.redFactor + t5 * this.greenFactor + n5 * this.blueFactor - this.baseShift;
    }
    pack(e6) {
      return Y4(e6, this.getUnpackVector());
    }
    getPixels() {
      return new tp({ width: this.stride, height: this.stride }, this._getByteView());
    }
    backfillBorder(e6, t5, n5) {
      if (this.dim !== e6.dim) throw Error(`dem dimension mismatch`);
      let r5 = t5 * this.dim, i5 = t5 * this.dim + this.dim, a5 = n5 * this.dim, o5 = n5 * this.dim + this.dim;
      switch (t5) {
        case -1:
          r5 = i5 - 2;
          break;
        case 1:
          i5 = r5 + 2;
      }
      switch (n5) {
        case -1:
          a5 = o5 - 2;
          break;
        case 1:
          o5 = a5 + 2;
      }
      let s5 = -t5 * this.dim, c5 = -n5 * this.dim;
      for (let t6 = a5; t6 < o5; t6++) for (let n6 = r5; n6 < i5; n6++) this.data[this._idx(n6, t6)] = e6.data[this._idx(n6 + s5, t6 + c5)];
    }
    _getByteView() {
      let t5 = e5.byteViewCache.get(this);
      return t5?.buffer !== this.data.buffer && (t5 = new Uint8Array(this.data.buffer), e5.byteViewCache.set(this, t5)), t5;
    }
    _unpackAtIndex(e6, t5) {
      return this.unpack(e6[t5], e6[t5 + 1], e6[t5 + 2]);
    }
  };
  function Y4(e5, t5) {
    let n5 = t5[0], r5 = t5[1], i5 = t5[2], a5 = t5[3], o5 = [n5, r5, i5].filter((e6) => e6 !== 0);
    if (o5.length === 0) return { r: 0, g: 0, b: 0 };
    let s5 = Math.min(...o5), c5 = Math.round((e5 + a5) / s5), l5 = (e6) => e6 === 0 ? 0 : Math.floor(c5 * s5 / e6) % 256;
    return { r: l5(n5), g: l5(r5), b: l5(i5) };
  }
  H(`DEMData`, J4);
  var X4 = class {
    constructor() {
      this.loaded = {};
    }
    async loadTile(e5) {
      let { uid: t5, encoding: n5, rawImageData: r5, redFactor: i5, greenFactor: a5, blueFactor: o5, baseShift: s5 } = e5, c5 = r5.width + 4, l5 = r5.height + 4, u = new J4(t5, Ae(r5) ? new tp({ width: c5, height: l5 }, await Ie(r5, -2, -2, c5, l5)) : r5, n5, i5, a5, o5, s5);
      return this.loaded ||= {}, this.loaded[t5] = u, u;
    }
    removeTile(e5) {
      let t5 = this.loaded, n5 = e5.uid;
      t5?.[n5] && delete t5[n5];
    }
  }, Z4 = class {
    constructor(e5) {
      this.wraps = false, this._crs = e5, this._originX = e5.tileMatrixSet.origin[0], this._originY = e5.tileMatrixSet.origin[1], this._extent = e5.tileMatrixSet.extentAtZoom0;
    }
    get name() {
      return this._crs.name;
    }
    get tileMatrixSet() {
      return this._crs.tileMatrixSet;
    }
    worldFromLngLat(e5, t5, n5) {
      let [r5, i5] = this._crs.projection.forward([e5, t5]);
      return new sl((r5 - this._originX) / this._extent, (this._originY - i5) / this._extent, n5 === void 0 ? 0 : n5 / this._extent);
    }
    lngLatFromWorld(e5, t5) {
      let n5 = N(e5, 0, 1), r5 = N(t5, 0, 1), i5 = this._inverse(e5, t5) ?? this._inverse(n5, r5) ?? this._inverseTowardCenter(n5, r5) ?? this._finiteInverse(n5, r5);
      if (!i5) throw Error(`The inverse of the projection "${this._crs.name}" has no answer inside its tile matrix set.`);
      return new q(i5[0], N(i5[1], -90, 90));
    }
    hasLngLat(e5, t5) {
      let n5 = this._inverse(e5, t5);
      return n5 !== null && Math.abs(n5[1]) <= 90;
    }
    _inverse(e5, t5) {
      let n5 = this._finiteInverse(e5, t5);
      if (!n5) return null;
      let r5 = this._originX + e5 * this._extent, i5 = this._originY - t5 * this._extent, [a5, o5] = this._crs.projection.forward(n5);
      return Math.hypot(a5 - r5, o5 - i5) <= 1e-3 * this._extent ? n5 : null;
    }
    _finiteInverse(e5, t5) {
      let n5;
      try {
        n5 = this._crs.projection.inverse([this._originX + e5 * this._extent, this._originY - t5 * this._extent]);
      } catch {
        return null;
      }
      return n5 && Number.isFinite(n5[0]) && Number.isFinite(n5[1]) ? n5 : null;
    }
    _inverseTowardCenter(e5, t5) {
      let n5 = 0, r5 = 1;
      for (let i5 = 0; i5 < 30; i5++) {
        let i6 = (n5 + r5) / 2;
        this._inverse(0.5 + (e5 - 0.5) * i6, 0.5 + (t5 - 0.5) * i6) ? n5 = i6 : r5 = i6;
      }
      return this._inverse(0.5 + (e5 - 0.5) * n5, 0.5 + (t5 - 0.5) * n5);
    }
    metersPerWorldUnit(e5, t5) {
      return this._extent;
    }
    worldZFromAltitude(e5, t5) {
      return e5 / this._extent;
    }
    get latitudeRange() {
      return this._latitudeRange ??= [this._findLatitudeLimit(-90), this._findLatitudeLimit(90)], this._latitudeRange;
    }
    _findLatitudeLimit(e5) {
      let t5 = this.lngLatFromWorld(0.5, 0.5), n5 = 10 * this._meridianStretch(t5.lng, t5.lat);
      if (!(n5 > 0)) return e5;
      let r5 = Math.sign(e5 - t5.lat);
      for (let i5 = t5.lat; Math.abs(e5 - i5) > 1; i5 += r5) if (!(this._meridianStretch(t5.lng, i5 + r5) <= n5)) return i5;
      return e5;
    }
    _meridianStretch(e5, t5) {
      let [n5, r5] = this._crs.projection.forward([e5, t5]), [i5, a5] = this._crs.projection.forward([e5, t5 >= 0 ? t5 - 0.01 : t5 + 0.01]);
      return Math.hypot(i5 - n5, a5 - r5);
    }
  }, Q4 = class {
    forward(e5) {
      return [e5[0], e5[1]];
    }
    inverse(e5) {
      return [e5[0], e5[1]];
    }
  };
  const $4 = new class {
    constructor() {
      this.name = `identity`, this.projection = new Q4(), this.tileMatrixSet = { origin: [-90, 90], extentAtZoom0: 180 };
    }
  }();
  let e3 = null;
  const t3 = /* @__PURE__ */ new Map();
  function n3(e5) {
    e3 = e5, t3.clear();
  }
  function r3(e5) {
    if (!e5.definition) return new Z4($4);
    if (!e3) De("GeoJSON sources are drawn in the wrong place: no projection handler is set in the workers, see `setProjectionHandler` in the custom CRS guide.");
    else return t3.has(e5.definition) || t3.set(e5.definition, e3(e5.definition)), new Z4({ name: e5.name, definition: e5.definition, projection: t3.get(e5.definition), tileMatrixSet: e5.tileMatrixSet });
  }
  function i3(e5, t5) {
    let n5 = ([e6, n6, ...r6]) => {
      let { x: i6, y: a6 } = t5.worldFromLngLat(e6, n6);
      return [i6, a6, ...r6];
    }, [r5, i5] = t5.latitudeRange;
    if (r5 === -90 && i5 === 90) return s3(e5, n5);
    let a5 = (e6) => e6 === r5 && r5 > -90 || e6 === i5 && i5 < 90;
    return s3(e5, n5, (e6) => {
      let t6 = false, o5 = e6.map((e7) => e7[1] >= r5 && e7[1] <= i5 ? n5(e7) : (t6 = true, e7));
      if (!t6) return o5;
      let s5 = [], c5 = 0, l5 = NaN;
      for (let t7 = 0; t7 < e6.length; t7++) {
        let [u, d5, ...f5] = e6[t7], p3 = N(d5, r5, i5);
        if (p3 === l5 && a5(p3)) {
          let e7 = Math.ceil(Math.abs(u - c5) / 10);
          for (let t8 = 1; t8 < e7; t8++) s5.push(n5([c5 + (u - c5) * t8 / e7, p3]));
        }
        s5.push(p3 === d5 ? o5[t7] : n5([u, p3, ...f5])), c5 = u, l5 = p3;
      }
      return s5;
    });
  }
  function a3(e5, t5) {
    return s3(e5, ([e6, n5, ...r5]) => {
      let i5 = t5.lngLatFromWorld(e6, n5);
      return [i5.lng, i5.lat, ...r5];
    });
  }
  function o3(e5, t5) {
    let n5 = { ...e5 };
    return e5.add && (n5.add = e5.add.map((e6) => i3(e6, t5))), e5.update && (n5.update = e5.update.map((e6) => e6.newGeometry ? { ...e6, newGeometry: i3(e6.newGeometry, t5) } : e6)), n5;
  }
  function s3(e5, t5, n5 = (e6) => e6.map(t5)) {
    if (!e5 || typeof e5 != `object`) return e5;
    switch (e5.type) {
      case `FeatureCollection`:
        return { ...e5, features: e5.features.map((e6) => s3(e6, t5, n5)) };
      case `Feature`:
        return { ...e5, geometry: e5.geometry ? s3(e5.geometry, t5, n5) : e5.geometry };
      case `GeometryCollection`:
        return { ...e5, geometries: e5.geometries.map((e6) => s3(e6, t5, n5)) };
      case `Point`:
        return { ...e5, coordinates: t5(e5.coordinates) };
      case `MultiPoint`:
        return { ...e5, coordinates: e5.coordinates.map(t5) };
      case `LineString`:
        return { ...e5, coordinates: n5(e5.coordinates) };
      case `MultiLineString`:
      case `Polygon`:
        return { ...e5, coordinates: e5.coordinates.map((e6) => n5(e6)) };
      case `MultiPolygon`:
        return { ...e5, coordinates: e5.coordinates.map((e6) => e6.map((e7) => n5(e7))) };
      default:
        return e5;
    }
  }
  var c3 = class {
    constructor(e5, t5, n5, r5 = l3) {
      this.actor = e5, this.layerIndex = t5, this.availableImages = n5, this.tileState = new B4(), this._createGeoJSONIndex = r5;
    }
    loadVectorTile(e5) {
      if (!this._geoJSONIndex) throw Error(`Unable to parse the data into a cluster or geojson`);
      let { z: t5, x: n5, y: r5 } = e5.tileID.canonical, i5 = this._geoJSONIndex.getTile(t5, n5, r5);
      if (!i5) return null;
      let a5 = new J1(i5.features, { version: 2, extent: j });
      return { vectorTile: a5, rawData: Y1(a5, `__$json__:`).buffer };
    }
    async loadTile(e5) {
      let { uid: t5 } = e5, n5 = new R4(e5);
      n5.abort = new AbortController();
      try {
        let r5 = this.loadVectorTile(e5);
        if (!r5) return null;
        let { vectorTile: i5, rawData: a5 } = r5;
        n5.vectorTile = i5, this.tileState.markLoaded(t5, n5);
        let o5 = { rawData: a5 };
        return this.tileState.setParsing(t5, o5), await this._parseWorkerTile(n5, e5);
      } catch (e6) {
        throw this.tileState.markLoaded(t5, n5), e6;
      }
    }
    async _parseWorkerTile(e5, t5) {
      let n5 = this.tileState.getParsing(e5.uid), r5 = await e5.parse(e5.vectorTile, this.layerIndex, this.availableImages, this.actor, t5.subdivisionGranularity);
      if (n5) {
        let { rawData: t6 } = n5;
        r5 = { rawTileData: t6.slice(0), encoding: `mvt`, ...r5 }, this.tileState.removeParsing(e5.uid);
      }
      return r5;
    }
    async abortTile(e5) {
      this.tileState.abort(e5.uid);
    }
    async removeTile(e5) {
      this.tileState.removeLoaded(e5.uid);
    }
    async loadData(e5) {
      this._pendingRequest?.abort();
      let t5 = this._startRequestTiming(e5);
      this._pendingRequest = new AbortController();
      try {
        await this.loadAndProcessGeoJSON(e5, this._pendingRequest), delete this._pendingRequest, this.tileState.clearLoaded();
        let n5 = {};
        return e5.request && (n5.data = e5.data), this._finishRequestTiming(t5, e5, n5), n5;
      } catch (e6) {
        if (delete this._pendingRequest, !qe(e6)) throw e6;
        return { abandoned: true };
      }
    }
    _startRequestTiming(e5) {
      if (e5.request?.collectResourceTiming) return new H4(e5.request.url);
    }
    _finishRequestTiming(e5, t5, n5) {
      let r5 = e5?.finish();
      r5 && (n5.resourceTiming = { [t5.source]: JSON.parse(JSON.stringify(r5)) });
    }
    async reloadTile(e5) {
      let t5 = e5.uid, n5 = this.tileState.getLoaded(t5);
      if (!n5) return await this.loadTile(e5);
      if (n5.vectorTile) return n5.showCollisionBoxes = e5.showCollisionBoxes, n5.tileID = n5.tileID.unwrapTo(e5.tileID.wrap), await this._parseWorkerTile(n5, e5);
    }
    async loadAndProcessGeoJSON(e5, t5) {
      if (e5.request && (e5.data = (await go(e5.request, t5)).data), this._crsHelper = e5.crs ? r3(e5.crs) : void 0, e5.data) {
        e5.data = this._filterGeoJSON(e5.data, e5.filter, e5.source);
        let t6 = this._crsHelper ? i3(e5.data, this._crsHelper) : e5.data;
        this._geoJSONIndex = this._createGeoJSONIndex(t6, e5, this._crsHelper !== void 0);
      } else {
        if (e5.dataDiff) {
          this._geoJSONIndex ??= this._createGeoJSONIndex({ type: `FeatureCollection`, features: [] }, e5, this._crsHelper !== void 0);
          let t6 = this._crsHelper ? o3(e5.dataDiff, this._crsHelper) : e5.dataDiff;
          this._geoJSONIndex.updateData(t6, this._getFilterPredicate(e5.filter, e5.source));
        }
        if (e5.updateCluster && this._geoJSONIndex.updateClusterOptions(e5.geojsonVtOptions.cluster, u3(e5)), this._geoJSONIndex == null) throw Error(`Input data given to '${e5.source}' is not a valid GeoJSON object.`);
      }
    }
    _filterGeoJSON(e5, t5, n5) {
      if (e5.type !== `FeatureCollection`) return e5;
      let r5 = this._getFilterPredicate(t5, n5);
      return r5 ? { type: `FeatureCollection`, features: e5.features.filter((e6) => r5(e6)) } : e5;
    }
    _getFilterPredicate(e5, t5) {
      if (typeof e5 != `boolean` && !e5?.length) return;
      let n5 = xa(e5, `sources.${t5}.filter`, { type: `boolean`, "property-type": `data-driven`, overridable: false, transition: false });
      if (n5.result === `error`) throw Error(n5.value.map((e6) => `${e6.key}: ${e6.message}`).join(`, `));
      return (e6) => n5.value.evaluate({ zoom: 0 }, e6);
    }
    async removeSource(e5) {
      this._pendingRequest?.abort();
    }
    getClusterExpansionZoom(e5) {
      return this._geoJSONIndex.getClusterExpansionZoom(e5.clusterId);
    }
    getClusterChildren(e5) {
      return this._toLngLat(this._geoJSONIndex.getClusterChildren(e5.clusterId));
    }
    getClusterLeaves(e5) {
      return this._toLngLat(this._geoJSONIndex.getClusterLeaves(e5.clusterId, e5.limit, e5.offset));
    }
    _toLngLat(e5) {
      return this._crsHelper ? e5.map((e6) => a3(e6, this._crsHelper)) : e5;
    }
  };
  function l3(e5, t5, n5) {
    return new Fm(e5, { ...t5.geojsonVtOptions, updateable: true, clusterOptions: u3(t5), coordinates: n5 ? `unitSquare` : `lngLat`, wrap: !n5 });
  }
  function u3({ geojsonVtOptions: e5, clusterProperties: t5, source: n5 }) {
    if (!t5 || !e5.clusterOptions) return e5.clusterOptions;
    let r5 = {}, i5 = {}, a5 = { accumulated: null, zoom: 0 }, o5 = { properties: null }, s5 = Object.keys(t5);
    for (let e6 of s5) {
      let [a6, o6] = t5[e6], s6 = xa(o6, `sources.${n5}.clusterProperties.${e6}[1]`), c5 = xa(typeof a6 == `string` ? [a6, [`accumulated`], [`get`, e6]] : a6, `sources.${n5}.clusterProperties.${e6}[0]`);
      r5[e6] = s6.value, i5[e6] = c5.value;
    }
    return e5.clusterOptions.map = (e6) => {
      o5.properties = e6;
      let t6 = {};
      for (let e7 of s5) t6[e7] = r5[e7].evaluate(a5, o5);
      return t6;
    }, e5.clusterOptions.reduce = (e6, t6) => {
      o5.properties = t6;
      for (let t7 of s5) a5.accumulated = e6[t7], e6[t7] = i5[t7].evaluate(a5, o5);
    }, e5.clusterOptions;
  }
  async function d3(e5) {
    if (e5.endsWith(`.mjs`)) {
      await import(
        /* @vite-ignore */
        e5
      );
      return;
    }
    let t5 = await fetch(e5, { credentials: `same-origin` });
    if (!t5.ok) throw Error(`Failed to load ${e5}: ${t5.status}`);
    let n5 = await t5.text();
    if (/^[ \t]*(import|export)\s/m.test(n5)) {
      let e6 = URL.createObjectURL(new Blob([n5], { type: `text/javascript` }));
      try {
        await import(
          /* @vite-ignore */
          e6
        );
      } finally {
        URL.revokeObjectURL(e6);
      }
    } else globalThis.eval(n5);
  }
  var f3 = class {
    constructor(e5) {
      this.self = e5, this.actor = new Do(e5), this.layerIndexes = {}, this.availableImages = {}, this.workerSources = {}, this.demWorkerSources = {}, this.externalWorkerSourceTypes = {}, this.globalStates = /* @__PURE__ */ new Map(), this.importedScripts = /* @__PURE__ */ new Map(), this.self.registerWorkerSource = (e6, t5) => {
        if (this.externalWorkerSourceTypes[e6]) throw Error(`Worker source with name "${e6}" already registered.`);
        this.externalWorkerSourceTypes[e6] = t5;
      }, this.self.addProtocol = oo, this.self.removeProtocol = so, this.self.registerRTLTextPlugin = (e6) => {
        ch.setMethods(e6);
      }, this.self.makeRequest = ho, this.self.setProjectionHandler = n3, this.actor.registerMessageHandler(`LDT`, (e6, t5) => this._getDEMWorkerSource(e6, t5.source).loadTile(t5)), this.actor.registerMessageHandler(`RDT`, async (e6, t5) => {
        this._getDEMWorkerSource(e6, t5.source).removeTile(t5);
      }), this.actor.registerMessageHandler(`GCEZ`, async (e6, t5) => this._getWorkerSource(e6, t5.type, t5.source).getClusterExpansionZoom(t5)), this.actor.registerMessageHandler(`GCC`, async (e6, t5) => this._getWorkerSource(e6, t5.type, t5.source).getClusterChildren(t5)), this.actor.registerMessageHandler(`GCL`, async (e6, t5) => this._getWorkerSource(e6, t5.type, t5.source).getClusterLeaves(t5)), this.actor.registerMessageHandler(`LD`, (e6, t5) => this._getWorkerSource(e6, t5.type, t5.source).loadData(t5)), this.actor.registerMessageHandler(`LT`, (e6, t5) => this._getWorkerSource(e6, t5.type, t5.source).loadTile(t5)), this.actor.registerMessageHandler(`RT`, (e6, t5) => this._getWorkerSource(e6, t5.type, t5.source).reloadTile(t5)), this.actor.registerMessageHandler(`AT`, (e6, t5) => this._getWorkerSource(e6, t5.type, t5.source).abortTile(t5)), this.actor.registerMessageHandler(`RMT`, (e6, t5) => this._getWorkerSource(e6, t5.type, t5.source).removeTile(t5)), this.actor.registerMessageHandler(`RS`, async (e6, t5) => {
        if (!this.workerSources[e6]?.[t5.type]?.[t5.source]) return;
        let n5 = this.workerSources[e6][t5.type][t5.source];
        delete this.workerSources[e6][t5.type][t5.source], n5.removeSource !== void 0 && n5.removeSource(t5);
      }), this.actor.registerMessageHandler(`RM`, async (e6) => {
        delete this.layerIndexes[e6], delete this.availableImages[e6], delete this.workerSources[e6], delete this.demWorkerSources[e6], this.globalStates.delete(e6);
      }), this.actor.registerMessageHandler(`SR`, async (e6, t5) => {
        this.referrer = t5;
      }), this.actor.registerMessageHandler(`PI`, async () => {
      }), this.actor.registerMessageHandler(`SRPS`, (e6, t5) => this._syncRTLPluginState(e6, t5)), this.actor.registerMessageHandler(`IS`, (e6, t5) => this._importScript(t5)), this.actor.registerMessageHandler(`SI`, (e6, t5) => this._setImages(e6, t5)), this.actor.registerMessageHandler(`UL`, async (e6, t5) => {
        this._getLayerIndex(e6).update(t5.layers, t5.removedIds, this._getGlobalState(e6));
      }), this.actor.registerMessageHandler(`UGS`, async (e6, t5) => {
        let n5 = this._getGlobalState(e6);
        for (let e7 in t5) n5[e7] = t5[e7];
      }), this.actor.registerMessageHandler(`SL`, async (e6, t5) => {
        this._getLayerIndex(e6).replace(t5, this._getGlobalState(e6));
      });
    }
    async _importScript(e5) {
      let t5 = this.importedScripts.get(e5);
      if (t5) return t5;
      let n5 = d3(e5);
      this.importedScripts.set(e5, n5);
      try {
        await n5;
      } catch (t6) {
        throw this.importedScripts.delete(e5), t6;
      }
    }
    _getGlobalState(e5) {
      let t5 = this.globalStates.get(e5);
      return t5 || (t5 = {}, this.globalStates.set(e5, t5)), t5;
    }
    async _setImages(e5, t5) {
      this.availableImages[e5] = t5;
      for (let n5 in this.workerSources[e5]) {
        let r5 = this.workerSources[e5][n5];
        for (let e6 in r5) r5[e6].availableImages = t5;
      }
    }
    async _syncRTLPluginState(e5, t5) {
      return await ch.syncState(t5, (e6) => this._importScript(e6));
    }
    _getAvailableImages(e5) {
      let t5 = this.availableImages[e5];
      return t5 ||= [], t5;
    }
    _getLayerIndex(e5) {
      let t5 = this.layerIndexes[e5];
      return t5 ||= this.layerIndexes[e5] = new I4(), t5;
    }
    _getWorkerSource(e5, t5, n5) {
      if (this.workerSources[e5] ||= {}, this.workerSources[e5][t5] ||= {}, !this.workerSources[e5][t5][n5]) {
        let r5 = { sendAsync: (t6, n6) => (t6.targetMapId = e5, this.actor.sendAsync(t6, n6)) };
        switch (t5) {
          case `vector`:
            this.workerSources[e5][t5][n5] = new q4(r5, this._getLayerIndex(e5), this._getAvailableImages(e5));
            break;
          case `geojson`:
            this.workerSources[e5][t5][n5] = new c3(r5, this._getLayerIndex(e5), this._getAvailableImages(e5));
            break;
          default:
            this.workerSources[e5][t5][n5] = new this.externalWorkerSourceTypes[t5](r5, this._getLayerIndex(e5), this._getAvailableImages(e5));
        }
      }
      return this.workerSources[e5][t5][n5];
    }
    _getDEMWorkerSource(e5, t5) {
      return this.demWorkerSources[e5] ||= {}, this.demWorkerSources[e5][t5] ||= new X4(), this.demWorkerSources[e5][t5];
    }
  };
  ke(self) && (self.worker = new f3(self));
})();
//# sourceMappingURL=maplibre-gl-worker-CwMfuSGQ.js.map
