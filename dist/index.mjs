import W, { useId as y2, useRef as u2, useState as G, useEffect as z, useMemo as s2 } from "react";
var H2 = { exports: {} }, _2 = {};
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var f0;
function h1() {
  if (f0) return _2;
  f0 = 1;
  var t = W, r = Symbol.for("react.element"), a = Symbol.for("react.fragment"), l = Object.prototype.hasOwnProperty, i = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, n = { key: !0, ref: !0, __self: !0, __source: !0 };
  function k(s, p, D) {
    var u, j = {}, _ = null, f = null;
    D !== void 0 && (_ = "" + D), p.key !== void 0 && (_ = "" + p.key), p.ref !== void 0 && (f = p.ref);
    for (u in p) l.call(p, u) && !n.hasOwnProperty(u) && (j[u] = p[u]);
    if (s && s.defaultProps) for (u in p = s.defaultProps, p) j[u] === void 0 && (j[u] = p[u]);
    return { $$typeof: r, type: s, key: _, ref: f, props: j, _owner: i.current };
  }
  return _2.Fragment = a, _2.jsx = k, _2.jsxs = k, _2;
}
var m2 = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var k0;
function f1() {
  return k0 || (k0 = 1, process.env.NODE_ENV !== "production" && (function() {
    var t = W, r = Symbol.for("react.element"), a = Symbol.for("react.portal"), l = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), n = Symbol.for("react.profiler"), k = Symbol.for("react.provider"), s = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), D = Symbol.for("react.suspense"), u = Symbol.for("react.suspense_list"), j = Symbol.for("react.memo"), _ = Symbol.for("react.lazy"), f = Symbol.for("react.offscreen"), h = Symbol.iterator, m = "@@iterator";
    function y(o) {
      if (o === null || typeof o != "object")
        return null;
      var x = h && o[h] || o[m];
      return typeof x == "function" ? x : null;
    }
    var M = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
    function d(o) {
      {
        for (var x = arguments.length, b = new Array(x > 1 ? x - 1 : 0), $ = 1; $ < x; $++)
          b[$ - 1] = arguments[$];
        H("error", o, b);
      }
    }
    function H(o, x, b) {
      {
        var $ = M.ReactDebugCurrentFrame, R = $.getStackAddendum();
        R !== "" && (x += "%s", b = b.concat([R]));
        var P = b.map(function(T) {
          return String(T);
        });
        P.unshift("Warning: " + x), Function.prototype.apply.call(console[o], console, P);
      }
    }
    var w = !1, E = !1, N = !1, L = !1, F = !1, c;
    c = Symbol.for("react.module.reference");
    function B(o) {
      return !!(typeof o == "string" || typeof o == "function" || o === l || o === n || F || o === i || o === D || o === u || L || o === f || w || E || N || typeof o == "object" && o !== null && (o.$$typeof === _ || o.$$typeof === j || o.$$typeof === k || o.$$typeof === s || o.$$typeof === p || // This needs to include all possible module reference object
      // types supported by any Flight configuration anywhere since
      // we don't know which Flight build this will end up being used
      // with.
      o.$$typeof === c || o.getModuleId !== void 0));
    }
    function C(o, x, b) {
      var $ = o.displayName;
      if ($)
        return $;
      var R = x.displayName || x.name || "";
      return R !== "" ? b + "(" + R + ")" : b;
    }
    function v(o) {
      return o.displayName || "Context";
    }
    function g(o) {
      if (o == null)
        return null;
      if (typeof o.tag == "number" && d("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof o == "function")
        return o.displayName || o.name || null;
      if (typeof o == "string")
        return o;
      switch (o) {
        case l:
          return "Fragment";
        case a:
          return "Portal";
        case n:
          return "Profiler";
        case i:
          return "StrictMode";
        case D:
          return "Suspense";
        case u:
          return "SuspenseList";
      }
      if (typeof o == "object")
        switch (o.$$typeof) {
          case s:
            var x = o;
            return v(x) + ".Consumer";
          case k:
            var b = o;
            return v(b._context) + ".Provider";
          case p:
            return C(o, o.render, "ForwardRef");
          case j:
            var $ = o.displayName || null;
            return $ !== null ? $ : g(o.type) || "Memo";
          case _: {
            var R = o, P = R._payload, T = R._init;
            try {
              return g(T(P));
            } catch {
              return null;
            }
          }
        }
      return null;
    }
    var V = Object.assign, t2 = 0, Y, A, l2, J, Z, Q, O;
    function I() {
    }
    I.__reactDisabledLog = !0;
    function X() {
      {
        if (t2 === 0) {
          Y = console.log, A = console.info, l2 = console.warn, J = console.error, Z = console.group, Q = console.groupCollapsed, O = console.groupEnd;
          var o = {
            configurable: !0,
            enumerable: !0,
            value: I,
            writable: !0
          };
          Object.defineProperties(console, {
            info: o,
            log: o,
            warn: o,
            error: o,
            group: o,
            groupCollapsed: o,
            groupEnd: o
          });
        }
        t2++;
      }
    }
    function U() {
      {
        if (t2--, t2 === 0) {
          var o = {
            configurable: !0,
            enumerable: !0,
            writable: !0
          };
          Object.defineProperties(console, {
            log: V({}, o, {
              value: Y
            }),
            info: V({}, o, {
              value: A
            }),
            warn: V({}, o, {
              value: l2
            }),
            error: V({}, o, {
              value: J
            }),
            group: V({}, o, {
              value: Z
            }),
            groupCollapsed: V({}, o, {
              value: Q
            }),
            groupEnd: V({}, o, {
              value: O
            })
          });
        }
        t2 < 0 && d("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
      }
    }
    var o2 = M.ReactCurrentDispatcher, i2;
    function h2(o, x, b) {
      {
        if (i2 === void 0)
          try {
            throw Error();
          } catch (R) {
            var $ = R.stack.trim().match(/\n( *(at )?)/);
            i2 = $ && $[1] || "";
          }
        return `
` + i2 + o;
      }
    }
    var C2 = !1, c2;
    {
      var L2 = typeof WeakMap == "function" ? WeakMap : Map;
      c2 = new L2();
    }
    function x2(o, x) {
      if (!o || C2)
        return "";
      {
        var b = c2.get(o);
        if (b !== void 0)
          return b;
      }
      var $;
      C2 = !0;
      var R = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      var P;
      P = o2.current, o2.current = null, X();
      try {
        if (x) {
          var T = function() {
            throw Error();
          };
          if (Object.defineProperty(T.prototype, "props", {
            set: function() {
              throw Error();
            }
          }), typeof Reflect == "object" && Reflect.construct) {
            try {
              Reflect.construct(T, []);
            } catch (r2) {
              $ = r2;
            }
            Reflect.construct(o, [], T);
          } else {
            try {
              T.call();
            } catch (r2) {
              $ = r2;
            }
            o.call(T.prototype);
          }
        } else {
          try {
            throw Error();
          } catch (r2) {
            $ = r2;
          }
          o();
        }
      } catch (r2) {
        if (r2 && $ && typeof r2.stack == "string") {
          for (var S = r2.stack.split(`
`), e2 = $.stack.split(`
`), K = S.length - 1, q = e2.length - 1; K >= 1 && q >= 0 && S[K] !== e2[q]; )
            q--;
          for (; K >= 1 && q >= 0; K--, q--)
            if (S[K] !== e2[q]) {
              if (K !== 1 || q !== 1)
                do
                  if (K--, q--, q < 0 || S[K] !== e2[q]) {
                    var a2 = `
` + S[K].replace(" at new ", " at ");
                    return o.displayName && a2.includes("<anonymous>") && (a2 = a2.replace("<anonymous>", o.displayName)), typeof o == "function" && c2.set(o, a2), a2;
                  }
                while (K >= 1 && q >= 0);
              break;
            }
        }
      } finally {
        C2 = !1, o2.current = P, U(), Error.prepareStackTrace = R;
      }
      var k2 = o ? o.displayName || o.name : "", d2 = k2 ? h2(k2) : "";
      return typeof o == "function" && c2.set(o, d2), d2;
    }
    function O0(o, x, b) {
      return x2(o, !1);
    }
    function U0(o) {
      var x = o.prototype;
      return !!(x && x.isReactComponent);
    }
    function V2(o, x, b) {
      if (o == null)
        return "";
      if (typeof o == "function")
        return x2(o, U0(o));
      if (typeof o == "string")
        return h2(o);
      switch (o) {
        case D:
          return h2("Suspense");
        case u:
          return h2("SuspenseList");
      }
      if (typeof o == "object")
        switch (o.$$typeof) {
          case p:
            return O0(o.render);
          case j:
            return V2(o.type, x, b);
          case _: {
            var $ = o, R = $._payload, P = $._init;
            try {
              return V2(P(R), x, b);
            } catch {
            }
          }
        }
      return "";
    }
    var D2 = Object.prototype.hasOwnProperty, e0 = {}, t0 = M.ReactDebugCurrentFrame;
    function M2(o) {
      if (o) {
        var x = o._owner, b = V2(o.type, o._source, x ? x.type : null);
        t0.setExtraStackFrame(b);
      } else
        t0.setExtraStackFrame(null);
    }
    function P0(o, x, b, $, R) {
      {
        var P = Function.call.bind(D2);
        for (var T in o)
          if (P(o, T)) {
            var S = void 0;
            try {
              if (typeof o[T] != "function") {
                var e2 = Error(($ || "React class") + ": " + b + " type `" + T + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof o[T] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                throw e2.name = "Invariant Violation", e2;
              }
              S = o[T](x, T, $, b, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
            } catch (K) {
              S = K;
            }
            S && !(S instanceof Error) && (M2(R), d("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", $ || "React class", b, T, typeof S), M2(null)), S instanceof Error && !(S.message in e0) && (e0[S.message] = !0, M2(R), d("Failed %s type: %s", b, S.message), M2(null));
          }
      }
    }
    var G0 = Array.isArray;
    function T2(o) {
      return G0(o);
    }
    function Y0(o) {
      {
        var x = typeof Symbol == "function" && Symbol.toStringTag, b = x && o[Symbol.toStringTag] || o.constructor.name || "Object";
        return b;
      }
    }
    function K0(o) {
      try {
        return o0(o), !1;
      } catch {
        return !0;
      }
    }
    function o0(o) {
      return "" + o;
    }
    function r0(o) {
      if (K0(o))
        return d("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", Y0(o)), o0(o);
    }
    var s0 = M.ReactCurrentOwner, q0 = {
      key: !0,
      ref: !0,
      __self: !0,
      __source: !0
    }, l0, a0;
    function z0(o) {
      if (D2.call(o, "ref")) {
        var x = Object.getOwnPropertyDescriptor(o, "ref").get;
        if (x && x.isReactWarning)
          return !1;
      }
      return o.ref !== void 0;
    }
    function J0(o) {
      if (D2.call(o, "key")) {
        var x = Object.getOwnPropertyDescriptor(o, "key").get;
        if (x && x.isReactWarning)
          return !1;
      }
      return o.key !== void 0;
    }
    function X0(o, x) {
      typeof o.ref == "string" && s0.current;
    }
    function Q0(o, x) {
      {
        var b = function() {
          l0 || (l0 = !0, d("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", x));
        };
        b.isReactWarning = !0, Object.defineProperty(o, "key", {
          get: b,
          configurable: !0
        });
      }
    }
    function e1(o, x) {
      {
        var b = function() {
          a0 || (a0 = !0, d("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", x));
        };
        b.isReactWarning = !0, Object.defineProperty(o, "ref", {
          get: b,
          configurable: !0
        });
      }
    }
    var t1 = function(o, x, b, $, R, P, T) {
      var S = {
        // This tag allows us to uniquely identify this as a React Element
        $$typeof: r,
        // Built-in properties that belong on the element
        type: o,
        key: x,
        ref: b,
        props: T,
        // Record the component responsible for creating this element.
        _owner: P
      };
      return S._store = {}, Object.defineProperty(S._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: !1
      }), Object.defineProperty(S, "_self", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: $
      }), Object.defineProperty(S, "_source", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: R
      }), Object.freeze && (Object.freeze(S.props), Object.freeze(S)), S;
    };
    function o1(o, x, b, $, R) {
      {
        var P, T = {}, S = null, e2 = null;
        b !== void 0 && (r0(b), S = "" + b), J0(x) && (r0(x.key), S = "" + x.key), z0(x) && (e2 = x.ref, X0(x, R));
        for (P in x)
          D2.call(x, P) && !q0.hasOwnProperty(P) && (T[P] = x[P]);
        if (o && o.defaultProps) {
          var K = o.defaultProps;
          for (P in K)
            T[P] === void 0 && (T[P] = K[P]);
        }
        if (S || e2) {
          var q = typeof o == "function" ? o.displayName || o.name || "Unknown" : o;
          S && Q0(T, q), e2 && e1(T, q);
        }
        return t1(o, S, e2, R, $, s0.current, T);
      }
    }
    var W2 = M.ReactCurrentOwner, i0 = M.ReactDebugCurrentFrame;
    function f2(o) {
      if (o) {
        var x = o._owner, b = V2(o.type, o._source, x ? x.type : null);
        i0.setExtraStackFrame(b);
      } else
        i0.setExtraStackFrame(null);
    }
    var R2;
    R2 = !1;
    function I2(o) {
      return typeof o == "object" && o !== null && o.$$typeof === r;
    }
    function n0() {
      {
        if (W2.current) {
          var o = g(W2.current.type);
          if (o)
            return `

Check the render method of \`` + o + "`.";
        }
        return "";
      }
    }
    function r1(o) {
      return "";
    }
    var c0 = {};
    function s1(o) {
      {
        var x = n0();
        if (!x) {
          var b = typeof o == "string" ? o : o.displayName || o.name;
          b && (x = `

Check the top-level render call using <` + b + ">.");
        }
        return x;
      }
    }
    function d0(o, x) {
      {
        if (!o._store || o._store.validated || o.key != null)
          return;
        o._store.validated = !0;
        var b = s1(x);
        if (c0[b])
          return;
        c0[b] = !0;
        var $ = "";
        o && o._owner && o._owner !== W2.current && ($ = " It was passed a child from " + g(o._owner.type) + "."), f2(o), d('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', b, $), f2(null);
      }
    }
    function p0(o, x) {
      {
        if (typeof o != "object")
          return;
        if (T2(o))
          for (var b = 0; b < o.length; b++) {
            var $ = o[b];
            I2($) && d0($, x);
          }
        else if (I2(o))
          o._store && (o._store.validated = !0);
        else if (o) {
          var R = y(o);
          if (typeof R == "function" && R !== o.entries)
            for (var P = R.call(o), T; !(T = P.next()).done; )
              I2(T.value) && d0(T.value, x);
        }
      }
    }
    function l1(o) {
      {
        var x = o.type;
        if (x == null || typeof x == "string")
          return;
        var b;
        if (typeof x == "function")
          b = x.propTypes;
        else if (typeof x == "object" && (x.$$typeof === p || // Note: Memo only checks outer props here.
        // Inner props are checked in the reconciler.
        x.$$typeof === j))
          b = x.propTypes;
        else
          return;
        if (b) {
          var $ = g(x);
          P0(b, o.props, "prop", $, o);
        } else if (x.PropTypes !== void 0 && !R2) {
          R2 = !0;
          var R = g(x);
          d("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", R || "Unknown");
        }
        typeof x.getDefaultProps == "function" && !x.getDefaultProps.isReactClassApproved && d("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
      }
    }
    function a1(o) {
      {
        for (var x = Object.keys(o.props), b = 0; b < x.length; b++) {
          var $ = x[b];
          if ($ !== "children" && $ !== "key") {
            f2(o), d("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", $), f2(null);
            break;
          }
        }
        o.ref !== null && (f2(o), d("Invalid attribute `ref` supplied to `React.Fragment`."), f2(null));
      }
    }
    var u0 = {};
    function h0(o, x, b, $, R, P) {
      {
        var T = B(o);
        if (!T) {
          var S = "";
          (o === void 0 || typeof o == "object" && o !== null && Object.keys(o).length === 0) && (S += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
          var e2 = r1();
          e2 ? S += e2 : S += n0();
          var K;
          o === null ? K = "null" : T2(o) ? K = "array" : o !== void 0 && o.$$typeof === r ? (K = "<" + (g(o.type) || "Unknown") + " />", S = " Did you accidentally export a JSX literal instead of a component?") : K = typeof o, d("React.jsx: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", K, S);
        }
        var q = o1(o, x, b, R, P);
        if (q == null)
          return q;
        if (T) {
          var a2 = x.children;
          if (a2 !== void 0)
            if ($)
              if (T2(a2)) {
                for (var k2 = 0; k2 < a2.length; k2++)
                  p0(a2[k2], o);
                Object.freeze && Object.freeze(a2);
              } else
                d("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
            else
              p0(a2, o);
        }
        if (D2.call(x, "key")) {
          var d2 = g(o), r2 = Object.keys(x).filter(function(u1) {
            return u1 !== "key";
          }), O2 = r2.length > 0 ? "{key: someKey, " + r2.join(": ..., ") + ": ...}" : "{key: someKey}";
          if (!u0[d2 + O2]) {
            var p1 = r2.length > 0 ? "{" + r2.join(": ..., ") + ": ...}" : "{}";
            d(`A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`, O2, d2, p1, d2), u0[d2 + O2] = !0;
          }
        }
        return o === l ? a1(q) : l1(q), q;
      }
    }
    function i1(o, x, b) {
      return h0(o, x, b, !0);
    }
    function n1(o, x, b) {
      return h0(o, x, b, !1);
    }
    var c1 = n1, d1 = i1;
    m2.Fragment = l, m2.jsx = c1, m2.jsxs = d1;
  })()), m2;
}
var y0;
function k1() {
  return y0 || (y0 = 1, process.env.NODE_ENV === "production" ? H2.exports = h1() : H2.exports = f1()), H2.exports;
}
var e = k1();
const K2 = W.forwardRef(
  ({
    variant: t = "primary",
    theme: r = "blue",
    size: a = "medium",
    shape: l = "rounded",
    loading: i = !1,
    icon: n,
    iconPosition: k = "left",
    block: s = !1,
    children: p,
    disabled: D,
    className: u = "",
    ...j
  }, _) => {
    const f = "o2-button", h = W.Children.count(p) > 0, m = !!n && !h, y = D || i, M = [
      f,
      `${f}--${t}`,
      `${f}--${r}`,
      `${f}--${a}`,
      `${f}--${l}`,
      s && `${f}--block`,
      i && `${f}--loading`,
      m && `${f}--icon-only`,
      n && h && `${f}--with-icon`,
      u
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ e.jsxs("button", { ref: _, type: j.type ?? "button", className: M, disabled: y, ...j, children: [
      i && /* @__PURE__ */ e.jsx("span", { className: `${f}__loading-spinner`, "aria-hidden": "true" }),
      n && k === "left" && /* @__PURE__ */ e.jsx("span", { className: `${f}__icon ${f}__icon--left`, children: n }),
      h && /* @__PURE__ */ e.jsx("span", { className: `${f}__content`, children: p }),
      n && k === "right" && /* @__PURE__ */ e.jsx("span", { className: `${f}__icon ${f}__icon--right`, children: n })
    ] });
  }
);
K2.displayName = "Button";
const F3 = ({ size: t = "medium", block: r = !1, children: a }) => {
  const l = "o2-button-group", i = [l, t && `${l}--${t}`, r && `${l}--block`].filter(Boolean).join(" ");
  return /* @__PURE__ */ e.jsx("div", { className: i, children: a });
}, y1 = () => /* @__PURE__ */ e.jsx("svg", { viewBox: "223 47 10 6", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: /* @__PURE__ */ e.jsx(
  "path",
  {
    d: "M224.288 47.4697C223.995 47.1768 223.52 47.1768 223.227 47.4697C222.935 47.7626 222.935 48.2374 223.227 48.5303L227.47 52.773C227.763 53.0659 228.238 53.0659 228.531 52.773L232.773 48.5303C233.066 48.2374 233.066 47.7626 232.773 47.4697C232.481 47.1768 232.006 47.1768 231.713 47.4697L228 51.182L224.288 47.4697Z",
    fill: "currentColor"
  }
) }), C1 = () => /* @__PURE__ */ e.jsx("svg", { viewBox: "223 47 10 6", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: /* @__PURE__ */ e.jsx(
  "path",
  {
    d: "M224.288 52.5303C223.995 52.8232 223.52 52.8232 223.227 52.5303C222.935 52.2374 222.935 51.7626 223.227 51.4697L227.47 47.227C227.763 46.9341 228.238 46.9341 228.531 47.227L232.773 51.4697C233.066 51.7626 233.066 52.2374 232.773 52.5303C232.481 52.8232 232.006 52.8232 231.713 52.5303L228 48.818L224.288 52.5303Z",
    fill: "currentColor"
  }
) }), x1 = () => /* @__PURE__ */ e.jsx("svg", { viewBox: "0 0 12 12", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: /* @__PURE__ */ e.jsx("path", { d: "M2.25 6.2L4.7 8.55L9.75 3.45", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round" }) }), C0 = (t) => t != null && !(typeof t == "string" && t.length === 0), E0 = ({
  value: t,
  placeholder: r = "请选择",
  size: a = "large",
  status: l = "default",
  disabled: i = !1,
  open: n,
  defaultOpen: k = !1,
  selectedKey: s,
  defaultSelectedKey: p,
  options: D = [],
  className: u = "",
  dropdownClassName: j = "",
  ariaLabel: _ = "选择器",
  listAriaLabel: f,
  onOpenChange: h,
  onSelect: m
}) => {
  const y = y2(), M = u2(null), d = n !== void 0, H = s !== void 0, [w, E] = G(k), [N, L] = G(p);
  z(() => {
    i && !d && E(!1);
  }, [i, d]);
  const F = i ? !1 : n ?? w, c = s ?? N, B = D.find((Z) => Z.key === c), C = C0(t) ? t : B == null ? void 0 : B.label, v = C0(C), g = D.length > 0, V = "o2-select", t2 = [
    V,
    `${V}--${a}`,
    F && `${V}--open`,
    l === "error" && `${V}--error`,
    i && `${V}--disabled`,
    u
  ].filter(Boolean).join(" "), Y = [
    `${V}-field`,
    `${V}-field--${a}`,
    F && `${V}-field--open`,
    i && `${V}-field--disabled`
  ].filter(Boolean).join(" "), A = () => {
    F && (d || E(!1), h == null || h(!1));
  };
  z(() => {
    if (!F)
      return;
    const Z = (O) => {
      var I;
      (I = M.current) != null && I.contains(O.target) || A();
    }, Q = (O) => {
      O.key === "Escape" && A();
    };
    return document.addEventListener("mousedown", Z), document.addEventListener("keydown", Q), () => {
      document.removeEventListener("mousedown", Z), document.removeEventListener("keydown", Q);
    };
  }, [F]);
  const l2 = () => {
    if (i)
      return;
    const Z = !F;
    d || E(Z), h == null || h(Z);
  }, J = (Z) => {
    Z.disabled || (H || L(Z.key), m == null || m(Z), d || E(!1), h == null || h(!1));
  };
  return /* @__PURE__ */ e.jsxs("div", { ref: M, className: Y, children: [
    /* @__PURE__ */ e.jsxs(
      "button",
      {
        type: "button",
        className: t2,
        role: "combobox",
        "aria-label": _,
        "aria-expanded": F,
        "aria-controls": g ? y : void 0,
        "aria-haspopup": g ? "listbox" : void 0,
        "aria-disabled": i || void 0,
        disabled: i,
        onClick: l2,
        children: [
          /* @__PURE__ */ e.jsx("span", { className: `${V}__value ${v ? "" : `${V}__value--placeholder`}`, children: v ? C : r }),
          /* @__PURE__ */ e.jsx("span", { className: `${V}__caret`, "aria-hidden": "true", children: F ? /* @__PURE__ */ e.jsx(C1, {}) : /* @__PURE__ */ e.jsx(y1, {}) })
        ]
      }
    ),
    F && g ? /* @__PURE__ */ e.jsx("div", { className: [`${V}__dropdown`, j].filter(Boolean).join(" "), children: /* @__PURE__ */ e.jsx("ul", { id: y, className: `${V}__options`, role: "listbox", "aria-label": f ?? `${_}选项列表`, children: D.map((Z) => {
      const Q = Z.key === c, O = Z.checked ?? !1, I = [
        `${V}__option`,
        Q && `${V}__option--selected`,
        Z.disabled && `${V}__option--disabled`
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ e.jsx(
        "li",
        {
          className: [
            `${V}__option-item`,
            Z.divider && `${V}__option-item--with-divider`
          ].filter(Boolean).join(" "),
          children: /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              role: "option",
              "aria-selected": Q,
              className: I,
              disabled: Z.disabled,
              onClick: () => J(Z),
              children: [
                Z.withCheckbox ? /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: [
                      `${V}__option-check`,
                      O && `${V}__option-check--checked`
                    ].filter(Boolean).join(" "),
                    "aria-hidden": "true",
                    children: O ? /* @__PURE__ */ e.jsx(x1, {}) : null
                  }
                ) : null,
                /* @__PURE__ */ e.jsx("span", { className: `${V}__option-label`, children: Z.label })
              ]
            }
          )
        },
        Z.key
      );
    }) }) }) : null
  ] });
}, x0 = (t) => typeof t == "number" ? String(t) : typeof t == "string" ? t : Array.isArray(t) ? t.join(",") : "", g2 = (t) => typeof t == "number" ? `${t}px` : t, D1 = (t) => t === "error" ? "error" : "default", _1 = () => /* @__PURE__ */ e.jsx("svg", { viewBox: "0 0 12 12", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: /* @__PURE__ */ e.jsx("path", { d: "M3 4.5L6 7.5L9 4.5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }) }), m1 = W.forwardRef(
  ({ caret: t = !1, width: r, tone: a = "default", align: l = "start", selected: i = !1, className: n = "", style: k, children: s, ...p }, D) => {
    const u = [
      "o2-input-group__addon",
      `o2-input-group__addon--${a}`,
      `o2-input-group__addon--${l}`,
      i && "o2-input-group__addon--selected",
      n
    ].filter(Boolean).join(" "), j = {
      ...k,
      ...r !== void 0 ? {
        width: g2(r),
        minWidth: g2(r)
      } : null
    };
    return /* @__PURE__ */ e.jsxs("span", { ...p, ref: D, className: u, style: j, children: [
      /* @__PURE__ */ e.jsx("span", { className: "o2-input-group__addon-label", children: s }),
      t ? /* @__PURE__ */ e.jsx("span", { className: "o2-input-group__addon-caret", children: /* @__PURE__ */ e.jsx(_1, {}) }) : null
    ] });
  }
), $0 = ({
  width: t,
  size: r = "medium",
  status: a = "default",
  className: l = "",
  selectClassName: i = "",
  style: n,
  ...k
}) => {
  const s = ["o2-input-group__select-field", l].filter(Boolean).join(" "), p = {
    ...n,
    ...t !== void 0 ? {
      width: g2(t),
      minWidth: g2(t)
    } : null
  };
  return /* @__PURE__ */ e.jsx("div", { className: s, style: p, children: /* @__PURE__ */ e.jsx(
    E0,
    {
      ...k,
      size: r,
      status: D1(a),
      className: ["o2-input-group__select", i].filter(Boolean).join(" ")
    }
  ) });
}, j1 = W.forwardRef(
  ({
    size: t = "medium",
    status: r = "default",
    prefix: a,
    suffix: l,
    errorText: i,
    block: n = !1,
    allowClear: k = !1,
    onClear: s,
    className: p = "",
    style: D,
    value: u,
    defaultValue: j,
    disabled: _,
    multiline: f = !1,
    rows: h = 2,
    resize: m = "both",
    onChange: y,
    onFocus: M,
    onBlur: d,
    type: H = "text",
    ...w
  }, E) => {
    const N = W.useRef(null), [L, F] = W.useState(!1), c = u !== void 0, [B, C] = W.useState(() => x0(j));
    W.useImperativeHandle(E, () => N.current);
    const v = c ? x0(u) : B, g = k && v.length > 0 && !_ && !f, V = "o2-input", t2 = [
      `${V}__field`,
      f && `${V}__field--multiline`,
      n && `${V}__field--block`
    ].filter(Boolean).join(" "), Y = [
      `${V}__wrapper`,
      `${V}__wrapper--${t}`,
      `${V}__wrapper--${r}`,
      f && `${V}__wrapper--multiline`,
      n && `${V}__wrapper--block`,
      L && `${V}__wrapper--focused`,
      _ && `${V}__wrapper--disabled`,
      a && `${V}__wrapper--with-prefix`,
      (l || g) && `${V}__wrapper--with-suffix`,
      p
    ].filter(Boolean).join(" "), A = [V, f && `${V}--multiline`].filter(Boolean).join(" "), l2 = (O) => {
      c || C(O.target.value), y == null || y(O);
    }, J = (O) => {
      var o2;
      const I = N.current;
      if (!I) {
        y == null || y({ target: { value: O } });
        return;
      }
      const X = I instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype, U = (o2 = Object.getOwnPropertyDescriptor(X, "value")) == null ? void 0 : o2.set;
      U == null || U.call(I, O), I.dispatchEvent(new Event("input", { bubbles: !0 }));
    }, Z = () => {
      var O;
      c || C(""), s == null || s(), J(""), (O = N.current) == null || O.focus();
    }, Q = {
      disabled: _,
      onChange: l2,
      onFocus: (O) => {
        F(!0), M == null || M(O);
      },
      onBlur: (O) => {
        F(!1), d == null || d(O);
      }
    };
    return /* @__PURE__ */ e.jsxs("div", { className: t2, children: [
      /* @__PURE__ */ e.jsxs("div", { className: Y, children: [
        a ? /* @__PURE__ */ e.jsx("span", { className: `${V}__prefix`, children: a }) : null,
        f ? /* @__PURE__ */ e.jsx(
          "textarea",
          {
            ...w,
            ...Q,
            ref: N,
            className: A,
            value: v,
            rows: h,
            style: { ...D, resize: m }
          }
        ) : /* @__PURE__ */ e.jsx(
          "input",
          {
            ...w,
            ...Q,
            ref: N,
            type: H,
            className: A,
            value: v,
            style: D
          }
        ),
        g ? /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `${V}__clear`,
            onMouseDown: (O) => O.preventDefault(),
            onClick: Z,
            "aria-label": "清空输入内容",
            children: /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
              /* @__PURE__ */ e.jsx("path", { d: "M5 5L11 11", stroke: "currentColor", strokeWidth: "1.25", strokeLinecap: "round" }),
              /* @__PURE__ */ e.jsx("path", { d: "M11 5L5 11", stroke: "currentColor", strokeWidth: "1.25", strokeLinecap: "round" })
            ] })
          }
        ) : null,
        l ? /* @__PURE__ */ e.jsx("span", { className: `${V}__suffix`, children: l }) : null
      ] }),
      i ? /* @__PURE__ */ e.jsx("div", { className: `${V}__error-text`, children: i }) : null
    ] });
  }
), v1 = W.forwardRef(
  ({ children: t, size: r = "medium", status: a = "default", disabled: l = !1, block: i = !1, before: n, after: k, inputWidth: s, className: p = "", style: D, ...u }, j) => {
    const _ = W.Children.only(t), f = [
      "o2-input-group",
      `o2-input-group--${r}`,
      `o2-input-group--${a}`,
      n && "o2-input-group--with-before",
      k && "o2-input-group--with-after",
      i && "o2-input-group--block",
      l && "o2-input-group--disabled",
      p
    ].filter(Boolean).join(" "), h = {
      ...D,
      ...s !== void 0 ? {
        "--o2-input-group-input-width": g2(s)
      } : null
    }, m = (y, M) => y ? W.isValidElement(y) && y.type === $0 ? W.cloneElement(y, {
      size: y.props.size ?? r,
      status: y.props.status ?? a,
      disabled: y.props.disabled ?? l,
      className: [y.props.className, `o2-input-group__select-field--${M}`].filter(Boolean).join(" ")
    }) : W.isValidElement(y) ? W.cloneElement(y, {
      className: [y.props.className, `o2-input-group__addon--${M}`].filter(Boolean).join(" ")
    }) : /* @__PURE__ */ e.jsx("span", { className: `o2-input-group__addon o2-input-group__addon--${M}`, children: y }) : null;
    return /* @__PURE__ */ e.jsxs("div", { ...u, ref: j, className: f, style: h, children: [
      m(n, "before"),
      W.cloneElement(_, {
        size: _.props.size ?? r,
        status: _.props.status ?? a,
        disabled: _.props.disabled ?? l,
        block: !0,
        className: [_.props.className, "o2-input-group__control"].filter(Boolean).join(" ")
      }),
      m(k, "after")
    ] });
  }
);
m1.displayName = "InputAddon";
$0.displayName = "InputSelect";
j1.displayName = "Input";
v1.displayName = "InputGroup";
const D0 = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("circle", { cx: "7", cy: "7", r: "4.75", stroke: "currentColor", strokeWidth: "1.6" }),
  /* @__PURE__ */ e.jsx("path", { d: "M10.6 10.6L13.2 13.2", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" })
] }), w1 = W.forwardRef(
  ({ variant: t = "outline", iconPosition: r = "start", block: a = !1, className: l = "", disabled: i, ...n }, k) => {
    const s = "o2-search-input", p = [
      `${s}__wrapper`,
      `${s}__wrapper--${t}`,
      `${s}__wrapper--icon-${r}`,
      a && `${s}__wrapper--block`,
      i && `${s}__wrapper--disabled`,
      l
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ e.jsxs("label", { className: p, children: [
      r === "start" ? /* @__PURE__ */ e.jsx("span", { className: `${s}__icon`, children: /* @__PURE__ */ e.jsx(D0, {}) }) : null,
      /* @__PURE__ */ e.jsx("input", { ref: k, type: "search", className: s, disabled: i, ...n }),
      r === "end" ? /* @__PURE__ */ e.jsx("span", { className: `${s}__icon`, children: /* @__PURE__ */ e.jsx(D0, {}) }) : null
    ] });
  }
);
w1.displayName = "SearchInput";
const b3 = (t, r) => t.find((a) => a.key === r) || null, g1 = (t) => {
  var r, a;
  return ((r = t.find((l) => l.current)) == null ? void 0 : r.key) ?? ((a = t[t.length - 1]) == null ? void 0 : a.key);
}, F1 = () => /* @__PURE__ */ e.jsx("svg", { viewBox: "0 0 12 12", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: /* @__PURE__ */ e.jsx("path", { d: "M4.5 2.5L8 6L4.5 9.5", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round", strokeLinejoin: "round" }) }), L3 = ({
  items: t,
  currentKey: r,
  separator: a,
  ariaLabel: l = "面包屑导航",
  className: i = "",
  onSelect: n
}) => {
  const k = "o2-breadcrumb", s = [k, i].filter(Boolean).join(" "), p = a ?? /* @__PURE__ */ e.jsx(F1, {}), D = s2(() => g1(t), [t]), [u, j] = G(D);
  z(() => {
    if (r !== void 0) {
      j(r);
      return;
    }
    (!u || !t.some((h) => h.key === u)) && j(D);
  }, [r, D, u, t]);
  const _ = r ?? u ?? D, f = (h) => {
    var m;
    h.disabled || (r === void 0 && j(h.key), n == null || n(h), (m = h.onClick) == null || m.call(h));
  };
  return /* @__PURE__ */ e.jsx("nav", { className: s, "aria-label": l, children: /* @__PURE__ */ e.jsx("ol", { className: `${k}__list`, children: t.map((h, m) => {
    const y = h.key === _, d = {
      className: [
        `${k}__item`,
        y && `${k}__item--current`,
        h.disabled && `${k}__item--disabled`
      ].filter(Boolean).join(" "),
      "aria-current": y ? "page" : void 0
    };
    let H;
    return h.href && !h.disabled && !y ? H = /* @__PURE__ */ e.jsx(
      "a",
      {
        ...d,
        href: h.href,
        onClick: () => {
          f(h);
        },
        children: h.label
      }
    ) : !h.disabled && !y ? H = /* @__PURE__ */ e.jsx(
      "button",
      {
        ...d,
        type: "button",
        onClick: () => {
          f(h);
        },
        children: h.label
      }
    ) : H = /* @__PURE__ */ e.jsx("span", { ...d, children: h.label }), /* @__PURE__ */ e.jsxs(W.Fragment, { children: [
      /* @__PURE__ */ e.jsx("li", { className: `${k}__node`, children: H }),
      m < t.length - 1 ? /* @__PURE__ */ e.jsx("li", { className: `${k}__separator`, children: p }) : null
    ] }, h.key);
  }) }) });
}, V3 = (t, r) => t.find((a) => a.key === r) || null, _0 = (t, r, a) => {
  var l;
  return r && t.some((i) => i.key === r && !i.disabled) ? r : a && t.some((i) => i.key === a && !i.disabled) ? a : ((l = t.find((i) => !i.disabled)) == null ? void 0 : l.key) ?? "";
}, b1 = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("circle", { cx: "3.25", cy: "4", r: "1", fill: "currentColor" }),
  /* @__PURE__ */ e.jsx("circle", { cx: "3.25", cy: "8", r: "1", fill: "currentColor" }),
  /* @__PURE__ */ e.jsx("circle", { cx: "3.25", cy: "12", r: "1", fill: "currentColor" }),
  /* @__PURE__ */ e.jsx("path", { d: "M5.75 4H12.25", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M5.75 8H12.25", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M5.75 12H12.25", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
] }), L1 = ({
  items: t,
  activeKey: r,
  defaultActiveKey: a,
  variant: l = "primary",
  ariaLabel: i = "标签页",
  className: n = "",
  onSelect: k
}) => {
  const s = "o2-tabs", p = [s, `${s}--${l}`, n].filter(Boolean).join(" "), D = s2(() => _0(t, r, a), [t, r, a]), [u, j] = G(D);
  z(() => {
    if (r !== void 0) {
      j(r);
      return;
    }
    (!u || !t.some((h) => h.key === u && !h.disabled)) && j(_0(t, void 0, a));
  }, [r, a, u, t]);
  const _ = r ?? u, f = (h) => {
    h.disabled || (r === void 0 && j(h.key), k == null || k(h));
  };
  return /* @__PURE__ */ e.jsx("div", { className: p, role: "tablist", "aria-label": i, children: t.map((h) => {
    const m = h.key === _, y = [
      `${s}__item`,
      m && `${s}__item--active`,
      h.disabled && `${s}__item--disabled`,
      l === "secondary" && `${s}__item--with-icon`
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ e.jsxs(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": m,
        className: y,
        disabled: h.disabled,
        onClick: () => f(h),
        children: [
          l === "secondary" ? /* @__PURE__ */ e.jsx("span", { className: `${s}__icon`, children: h.icon ?? /* @__PURE__ */ e.jsx(b1, {}) }) : null,
          /* @__PURE__ */ e.jsx("span", { className: `${s}__label`, children: h.label })
        ]
      },
      h.key
    );
  }) });
}, X2 = (t, r, a = []) => {
  var l;
  for (const i of t) {
    if (i.key === r)
      return a;
    if ((l = i.children) != null && l.length) {
      const n = [...a, i.key], k = X2(i.children, r, n);
      if (k)
        return k;
    }
  }
  return null;
}, p2 = (t, r) => {
  var a;
  for (const l of t) {
    if (l.key === r)
      return l;
    if ((a = l.children) != null && a.length) {
      const i = p2(l.children, r);
      if (i)
        return i;
    }
  }
  return null;
}, m0 = (t, r, a) => {
  var i, n, k;
  if (r && p2(t, r) && !((i = p2(t, r)) != null && i.disabled))
    return r;
  if (a && p2(t, a) && !((n = p2(t, a)) != null && n.disabled))
    return a;
  const l = [...t];
  for (; l.length; ) {
    const s = l.shift();
    if (!s)
      break;
    if (!s.disabled)
      return s.key;
    (k = s.children) != null && k.length && l.unshift(...s.children);
  }
  return "";
}, N0 = (t, r = /* @__PURE__ */ new Set()) => (t.forEach((a) => {
  var l;
  (l = a.children) != null && l.length && (r.add(a.key), N0(a.children, r));
}), r), B0 = (t, r = []) => (t.forEach((a) => {
  var l;
  (l = a.children) != null && l.length && (a.defaultExpanded && r.push(a.key), B0(a.children, r));
}), r), E2 = (t, r) => {
  const a = N0(t);
  return Array.from(new Set(r.filter((l) => a.has(l))));
}, V1 = (t, r, a, l) => {
  if (r)
    return E2(t, r);
  const i = E2(t, [...a ?? [], ...B0(t)]), n = l ? X2(t, l) ?? [] : [];
  return Array.from(/* @__PURE__ */ new Set([...i, ...n]));
}, j0 = (t, r) => t.length !== r.length ? !1 : t.every((a, l) => a === r[l]), M1 = ({ expanded: t }) => /* @__PURE__ */ e.jsx("svg", { viewBox: t ? "40 224 8 5" : "42 49 5 8", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: t ? /* @__PURE__ */ e.jsx(
  "path",
  {
    fillRule: "evenodd",
    clipRule: "evenodd",
    d: "M40.9649 224.743C40.5195 224.743 40.2964 225.281 40.6114 225.596L43.6469 228.632C43.8422 228.827 44.1587 228.827 44.354 228.632L47.3895 225.596C47.7045 225.281 47.4814 224.743 47.036 224.743H40.9649Z",
    fill: "currentColor"
  }
) : /* @__PURE__ */ e.jsx(
  "path",
  {
    fillRule: "evenodd",
    clipRule: "evenodd",
    d: "M42.2422 49.7071C42.2422 49.2617 42.7808 49.0386 43.0957 49.3536L46.1313 52.3891C46.3265 52.5843 46.3265 52.9009 46.1313 53.0962L43.0957 56.1317C42.7808 56.4467 42.2422 56.2236 42.2422 55.7782V49.7071Z",
    fill: "currentColor"
  }
) }), H1 = () => /* @__PURE__ */ e.jsx("svg", { viewBox: "60 46 16 14", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: /* @__PURE__ */ e.jsx(
  "path",
  {
    fillRule: "evenodd",
    clipRule: "evenodd",
    d: "M64.5858 46H64C62.067 46 60.5 47.567 60.5 49.5V56.5C60.5 58.433 62.067 60 64 60H72C73.933 60 75.5 58.433 75.5 56.5V50.5C75.5 49.1193 74.3807 48 73 48H67.6213L66.3536 46.7322C65.8847 46.2634 65.2488 46 64.5858 46ZM74 51V50.5C74 49.9477 73.5523 49.5 73 49.5H67.4142C67.149 49.5 66.8946 49.3946 66.7071 49.2071L65.2929 47.7929C65.1054 47.6054 64.851 47.5 64.5858 47.5H64C62.8954 47.5 62 48.3954 62 49.5V51H74ZM62 52.5V56.5C62 57.6046 62.8954 58.5 64 58.5H72C73.1046 58.5 74 57.6046 74 56.5V52.5H62Z",
    fill: "currentColor"
  }
) }), M3 = ({
  items: t,
  activeKey: r,
  defaultActiveKey: a,
  expandedKeys: l,
  defaultExpandedKeys: i,
  ariaLabel: n = "树分支",
  className: k = "",
  onSelect: s,
  onExpandedChange: p
}) => {
  const D = "o2-tree-branch", u = [D, k].filter(Boolean).join(" "), j = s2(() => m0(t, r, a), [t, r, a]), [_, f] = G(j), h = s2(
    () => E2(t, l ?? []),
    [t, l]
  ), [m, y] = G(
    V1(t, l, i, j)
  );
  z(() => {
    var L;
    if (r !== void 0) {
      f(r);
      return;
    }
    (!_ || !p2(t, _) || (L = p2(t, _)) != null && L.disabled) && f(m0(t, void 0, a));
  }, [r, a, _, t]);
  const M = r ?? _, d = l !== void 0 ? h : m, H = s2(
    () => M ? X2(t, M) ?? [] : [],
    [t, M]
  );
  z(() => {
    if (l !== void 0) {
      y(h);
      return;
    }
    y((L) => {
      const F = E2(t, L);
      return j0(L, F) ? L : F;
    });
  }, [l, t, h]), z(() => {
    l !== void 0 || !H.length || y((L) => {
      const F = Array.from(/* @__PURE__ */ new Set([...L, ...H]));
      return j0(L, F) ? L : F;
    });
  }, [l, H]);
  const w = (L) => {
    l === void 0 && y(L), p == null || p(L);
  }, E = (L) => {
    var F;
    if (!L.disabled) {
      if (r === void 0 && f(L.key), (F = L.children) != null && F.length) {
        const c = d.includes(L.key) ? d.filter((B) => B !== L.key) : [...d, L.key];
        w(c);
      }
      s == null || s(L);
    }
  }, N = (L, F = 0) => /* @__PURE__ */ e.jsx("ul", { className: F === 0 ? `${D}__list` : `${D}__children`, role: "group", children: L.map((c) => {
    var V;
    const B = !!((V = c.children) != null && V.length), C = B && d.includes(c.key), v = c.key === M, g = [
      `${D}__item`,
      B && `${D}__item--expandable`,
      C && `${D}__item--expanded`,
      c.kind === "folder" && `${D}__item--folder`,
      v && `${D}__item--active`,
      c.disabled && `${D}__item--disabled`,
      c.className
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ e.jsxs("li", { className: `${D}__node`, role: "none", children: [
      /* @__PURE__ */ e.jsxs(
        "button",
        {
          type: "button",
          role: "treeitem",
          "aria-level": F + 1,
          "aria-selected": v,
          "aria-expanded": B ? C : void 0,
          disabled: c.disabled,
          className: g,
          "data-key": c.key,
          onClick: () => E(c),
          style: { "--o2-tree-branch-depth": F },
          children: [
            B ? /* @__PURE__ */ e.jsx(
              "span",
              {
                className: `${D}__caret ${C ? `${D}__caret--expanded` : `${D}__caret--collapsed`}`,
                "aria-hidden": "true",
                children: /* @__PURE__ */ e.jsx(M1, { expanded: C })
              }
            ) : null,
            c.icon ? /* @__PURE__ */ e.jsx("span", { className: `${D}__icon`, children: c.icon }) : null,
            !c.icon && c.kind === "folder" ? /* @__PURE__ */ e.jsx("span", { className: `${D}__icon`, children: /* @__PURE__ */ e.jsx(H1, {}) }) : null,
            /* @__PURE__ */ e.jsx("span", { className: `${D}__label`, children: c.label })
          ]
        }
      ),
      B && C ? N(c.children ?? [], F + 1) : null
    ] }, c.key);
  }) });
  return /* @__PURE__ */ e.jsx("div", { className: u, role: "tree", "aria-label": n, children: N(t) });
}, E1 = () => /* @__PURE__ */ e.jsx("svg", { viewBox: "223 47 10 6", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: /* @__PURE__ */ e.jsx(
  "path",
  {
    d: "M224.288 47.4697C223.995 47.1768 223.52 47.1768 223.227 47.4697C222.935 47.7626 222.935 48.2374 223.227 48.5303L227.47 52.773C227.763 53.0659 228.238 53.0659 228.531 52.773L232.773 48.5303C233.066 48.2374 233.066 47.7626 232.773 47.4697C232.481 47.1768 232.006 47.1768 231.713 47.4697L228 51.182L224.288 47.4697Z",
    fill: "currentColor"
  }
) }), $1 = () => /* @__PURE__ */ e.jsx("svg", { viewBox: "223 47 10 6", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: /* @__PURE__ */ e.jsx(
  "path",
  {
    d: "M224.288 52.5303C223.995 52.8232 223.52 52.8232 223.227 52.5303C222.935 52.2374 222.935 51.7626 223.227 51.4697L227.47 47.227C227.763 46.9341 228.238 46.9341 228.531 47.227L232.773 51.4697C233.066 51.7626 233.066 52.2374 232.773 52.5303C232.481 52.8232 232.006 52.8232 231.713 52.5303L228 48.818L224.288 52.5303Z",
    fill: "currentColor"
  }
) }), N1 = () => /* @__PURE__ */ e.jsx("svg", { viewBox: "0 0 12 12", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: /* @__PURE__ */ e.jsx("path", { d: "M4.75 2.25L8.5 6L4.75 9.75", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }) }), v0 = (t) => t != null && !(typeof t == "string" && t.length === 0), w0 = (t, r) => {
  if (r.length === 0)
    return [];
  const a = [];
  let l = t;
  for (const i of r) {
    const n = l.find((k) => k.key === i);
    if (!n)
      break;
    a.push(n), l = n.children ?? [];
  }
  return a;
}, B1 = (t, r) => {
  var n;
  const a = [];
  let l = t, i = 0;
  for (; l.length > 0; ) {
    a.push(l);
    const k = r[i], s = l.find((p) => p.key === k);
    if (!((n = s == null ? void 0 : s.children) != null && n.length))
      break;
    l = s.children, i += 1;
  }
  return a;
}, H3 = ({
  value: t,
  placeholder: r = "请选择",
  size: a = "large",
  status: l = "default",
  disabled: i = !1,
  open: n,
  defaultOpen: k = !1,
  selectedKeys: s,
  defaultSelectedKeys: p = [],
  options: D = [],
  className: u = "",
  dropdownClassName: j = "",
  ariaLabel: _ = "级联选择器",
  listAriaLabel: f,
  onOpenChange: h,
  onSelect: m
}) => {
  const y = y2(), M = u2(null), d = n !== void 0, H = s !== void 0, [w, E] = G(k), [N, L] = G(p), [F, c] = G(p), B = i ? !1 : n ?? w, C = s ?? N, v = s2(() => w0(D, C), [D, C]), g = v0(t) ? t : v.map((I) => I.label).join(" / "), V = v0(g), t2 = s2(() => B1(D, F), [D, F]), Y = D.length > 0, A = "o2-cascader";
  z(() => {
    i && !d && E(!1);
  }, [i, d]);
  const l2 = () => {
    B && (d || E(!1), c([]), h == null || h(!1));
  };
  z(() => {
    if (!B)
      return;
    const I = (U) => {
      var o2;
      (o2 = M.current) != null && o2.contains(U.target) || l2();
    }, X = (U) => {
      U.key === "Escape" && l2();
    };
    return document.addEventListener("mousedown", I), document.addEventListener("keydown", X), () => {
      document.removeEventListener("mousedown", I), document.removeEventListener("keydown", X);
    };
  }, [B]);
  const J = () => {
    if (i)
      return;
    const I = !B;
    d || E(I), I && c([]), h == null || h(I);
  }, Z = (I, X) => {
    var o2;
    if (I.disabled)
      return;
    const U = X.map((i2) => i2.key);
    c(U), !((o2 = I.children) != null && o2.length) && (H || L(U), m == null || m({
      option: I,
      path: X,
      keys: U
    }), d || E(!1), h == null || h(!1));
  }, Q = [
    `${A}-field`,
    `${A}-field--${a}`,
    B && `${A}-field--open`,
    i && `${A}-field--disabled`
  ].filter(Boolean).join(" "), O = [
    A,
    `${A}--${a}`,
    B && `${A}--open`,
    l === "error" && `${A}--error`,
    i && `${A}--disabled`,
    u
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e.jsxs("div", { ref: M, className: Q, children: [
    /* @__PURE__ */ e.jsxs(
      "button",
      {
        type: "button",
        className: O,
        role: "combobox",
        "aria-label": _,
        "aria-expanded": B,
        "aria-controls": Y ? y : void 0,
        "aria-haspopup": Y ? "tree" : void 0,
        "aria-disabled": i || void 0,
        disabled: i,
        onClick: J,
        children: [
          /* @__PURE__ */ e.jsx("span", { className: `${A}__value ${V ? "" : `${A}__value--placeholder`}`, children: V ? g : r }),
          /* @__PURE__ */ e.jsx("span", { className: `${A}__caret`, "aria-hidden": "true", children: B ? /* @__PURE__ */ e.jsx($1, {}) : /* @__PURE__ */ e.jsx(E1, {}) })
        ]
      }
    ),
    B && Y ? /* @__PURE__ */ e.jsx("div", { className: [`${A}__dropdown`, j].filter(Boolean).join(" "), children: /* @__PURE__ */ e.jsx("div", { id: y, className: `${A}__columns`, role: "tree", "aria-label": f ?? `${_}选项列表`, children: t2.map((I, X) => /* @__PURE__ */ e.jsx("ul", { className: `${A}__column`, role: "group", "aria-label": `${_}第${X + 1}列`, children: I.map((U) => {
      var c2, L2, x2;
      const o2 = [...w0(D, F.slice(0, X)), U], i2 = F[X] === U.key, h2 = !((c2 = U.children) != null && c2.length), C2 = [
        `${A}__option`,
        i2 && `${A}__option--active`,
        h2 && `${A}__option--leaf`,
        U.disabled && `${A}__option--disabled`
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ e.jsx("li", { className: `${A}__option-item`, children: /* @__PURE__ */ e.jsxs(
        "button",
        {
          type: "button",
          className: C2,
          role: "treeitem",
          "aria-expanded": (L2 = U.children) != null && L2.length ? i2 : void 0,
          "aria-disabled": U.disabled || void 0,
          disabled: U.disabled,
          onClick: () => Z(U, o2),
          children: [
            /* @__PURE__ */ e.jsx("span", { className: `${A}__option-label`, children: U.label }),
            (x2 = U.children) != null && x2.length ? /* @__PURE__ */ e.jsx("span", { className: `${A}__option-arrow`, "aria-hidden": "true", children: /* @__PURE__ */ e.jsx(N1, {}) }) : null
          ]
        }
      ) }, U.key);
    }) }, `column-${X}`)) }) }) : null
  ] });
}, A0 = ["日", "一", "二", "三", "四", "五", "六"], A1 = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"], F2 = (t) => String(t).padStart(2, "0"), $2 = (t) => `${t.getFullYear()}-${F2(t.getMonth() + 1)}-${F2(t.getDate())}`, v2 = (t) => new Date(t.getFullYear(), t.getMonth(), t.getDate()).getTime(), g0 = (t) => `${t.getFullYear()}-${F2(t.getMonth() + 1)}`, q2 = (t, r) => !!(t && r && $2(t) === $2(r)), S1 = (t, r) => !!(t && r && g0(t) === g0(r)), Z1 = (t, r) => !!(t && r && t.getFullYear() === r.getFullYear()), T1 = (t, r, a) => {
  if (!r || !a)
    return !1;
  const l = v2(t), i = v2(r), n = v2(a);
  return l > i && l < n;
}, z2 = (t) => t ? $2(t) : "", W1 = (t) => t ? `${t.getFullYear()}-${F2(t.getMonth() + 1)}` : "", R1 = (t) => t ? `${t.getFullYear()}年` : "", I1 = (t) => `${t.getFullYear()}年${F2(t.getMonth() + 1)}月`, w2 = (t) => new Date(t.getFullYear(), t.getMonth(), 1), U2 = (t, r) => new Date(t.getFullYear(), t.getMonth() + r, 1), P2 = (t) => `${t.getMonth() + 1}月`, G2 = (t) => `${t.getFullYear()}`, F0 = (t) => Math.floor(t / 12) * 12, S0 = (t) => {
  const r = new Date(t.getFullYear(), t.getMonth(), 1), a = new Date(r);
  return a.setDate(1 - r.getDay()), Array.from({ length: 42 }, (l, i) => {
    const n = new Date(a);
    return n.setDate(a.getDate() + i), {
      key: $2(n),
      value: n,
      outsideMonth: n.getMonth() !== t.getMonth()
    };
  });
}, O1 = (t) => A1.map((r, a) => ({
  key: `${t}-${a}`,
  label: r,
  value: new Date(t, a, 1)
})), U1 = (t) => Array.from({ length: 12 }, (r, a) => {
  const l = t + a;
  return {
    key: String(l),
    label: `${l}年`,
    value: new Date(l, 0, 1)
  };
}), N2 = (t, r, a) => {
  z(() => {
    if (!r)
      return;
    const l = (n) => {
      var k;
      (k = t.current) != null && k.contains(n.target) || a();
    }, i = (n) => {
      n.key === "Escape" && a();
    };
    return document.addEventListener("mousedown", l), document.addEventListener("keydown", i), () => {
      document.removeEventListener("mousedown", l), document.removeEventListener("keydown", i);
    };
  }, [r, a, t]);
}, B2 = (t, r, a, l) => {
  const i = t !== void 0, [n, k] = G(r);
  return z(() => {
    a && !i && k(!1);
  }, [a, i]), { isOpen: a ? !1 : t ?? n, isOpenControlled: i, setOpen: (D) => {
    i || k(D), l == null || l(D);
  } };
}, Q2 = (t, r) => {
  const a = t !== void 0, [l, i] = G(r);
  return { currentValue: t ?? l, isControlled: a, setValue: (s) => {
    a || i(s);
  } };
}, P1 = () => /* @__PURE__ */ e.jsx("svg", { viewBox: "223 47 10 6", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: /* @__PURE__ */ e.jsx(
  "path",
  {
    d: "M224.288 47.4697C223.995 47.1768 223.52 47.1768 223.227 47.4697C222.935 47.7626 222.935 48.2374 223.227 48.5303L227.47 52.773C227.763 53.0659 228.238 53.0659 228.531 52.773L232.773 48.5303C233.066 48.2374 233.066 47.7626 232.773 47.4697C232.481 47.1768 232.006 47.1768 231.713 47.4697L228 51.182L224.288 47.4697Z",
    fill: "currentColor"
  }
) }), G1 = () => /* @__PURE__ */ e.jsx("svg", { viewBox: "223 47 10 6", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: /* @__PURE__ */ e.jsx(
  "path",
  {
    d: "M224.288 52.5303C223.995 52.8232 223.52 52.8232 223.227 52.5303C222.935 52.2374 222.935 51.7626 223.227 51.4697L227.47 47.227C227.763 46.9341 228.238 46.9341 228.531 47.227L232.773 51.4697C233.066 51.7626 233.066 52.2374 232.773 52.5303C232.481 52.8232 232.006 52.8232 231.713 52.5303L228 48.818L224.288 52.5303Z",
    fill: "currentColor"
  }
) }), A2 = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("rect", { x: "2.5", y: "3.5", width: "11", height: "10", rx: "2", stroke: "currentColor", strokeWidth: "1.25" }),
  /* @__PURE__ */ e.jsx("path", { d: "M5.25 2.75V4.5", stroke: "currentColor", strokeWidth: "1.25", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M10.75 2.75V4.5", stroke: "currentColor", strokeWidth: "1.25", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M2.75 6.5H13.25", stroke: "currentColor", strokeWidth: "1.25", strokeLinecap: "round" })
] }), S2 = () => /* @__PURE__ */ e.jsx("svg", { viewBox: "0 0 12 12", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: /* @__PURE__ */ e.jsx("path", { d: "M7.5 2.25L3.75 6L7.5 9.75", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }) }), Z2 = () => /* @__PURE__ */ e.jsx("svg", { viewBox: "0 0 12 12", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: /* @__PURE__ */ e.jsx("path", { d: "M4.5 2.25L8.25 6L4.5 9.75", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }) }), b2 = (t) => t ? /* @__PURE__ */ e.jsx(G1, {}) : /* @__PURE__ */ e.jsx(P1, {}), E3 = ({
  placeholder: t = "请选择日期",
  size: r = "large",
  status: a = "default",
  disabled: l = !1,
  open: i,
  defaultOpen: n = !1,
  selectedDate: k,
  defaultSelectedDate: s = null,
  className: p = "",
  dropdownClassName: D = "",
  ariaLabel: u = "日期选择器",
  calendarAriaLabel: j,
  onOpenChange: _,
  onSelect: f
}) => {
  const h = y2(), m = u2(null), { currentValue: y, setValue: M } = Q2(k, s), { isOpen: d, setOpen: H } = B2(i, n, l, _), [w, E] = G(() => w2(y ?? /* @__PURE__ */ new Date())), N = s2(() => S0(w), [w]), L = z2(y), F = L.length > 0, c = "o2-date-picker";
  z(() => {
    E(w2(y ?? /* @__PURE__ */ new Date()));
  }, [y]), N2(m, d, () => H(!1));
  const B = (C) => {
    M(C), f == null || f(C), H(!1);
  };
  return /* @__PURE__ */ e.jsxs("div", { ref: m, className: [`${c}-field`, `${c}-field--${r}`, d && `${c}-field--open`, l && `${c}-field--disabled`].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ e.jsxs(
      "button",
      {
        type: "button",
        className: [c, `${c}--${r}`, d && `${c}--open`, a === "error" && `${c}--error`, l && `${c}--disabled`, p].filter(Boolean).join(" "),
        role: "combobox",
        "aria-label": u,
        "aria-expanded": d,
        "aria-controls": h,
        "aria-haspopup": "dialog",
        "aria-disabled": l || void 0,
        disabled: l,
        onClick: () => H(!d),
        children: [
          /* @__PURE__ */ e.jsx("span", { className: `${c}__value ${F ? "" : `${c}__value--placeholder`}`, children: F ? L : t }),
          /* @__PURE__ */ e.jsx("span", { className: `${c}__icon`, "aria-hidden": "true", children: /* @__PURE__ */ e.jsx(A2, {}) }),
          /* @__PURE__ */ e.jsx("span", { className: `${c}__caret`, "aria-hidden": "true", children: b2(d) })
        ]
      }
    ),
    d ? /* @__PURE__ */ e.jsxs("div", { id: h, className: [`${c}__dropdown`, D].filter(Boolean).join(" "), role: "dialog", "aria-label": j ?? `${u}日历面板`, children: [
      /* @__PURE__ */ e.jsxs("div", { className: `${c}__panel-header`, children: [
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `${c}__panel-nav`,
            "aria-label": "查看上个月",
            onClick: () => E((C) => new Date(C.getFullYear(), C.getMonth() - 1, 1)),
            children: /* @__PURE__ */ e.jsx(S2, {})
          }
        ),
        /* @__PURE__ */ e.jsx("strong", { className: `${c}__panel-title`, children: I1(w) }),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `${c}__panel-nav`,
            "aria-label": "查看下个月",
            onClick: () => E((C) => new Date(C.getFullYear(), C.getMonth() + 1, 1)),
            children: /* @__PURE__ */ e.jsx(Z2, {})
          }
        )
      ] }),
      /* @__PURE__ */ e.jsx("div", { className: `${c}__weekdays`, children: A0.map((C) => /* @__PURE__ */ e.jsx("span", { className: `${c}__weekday`, children: C }, C)) }),
      /* @__PURE__ */ e.jsx("div", { className: `${c}__days`, children: N.map(({ key: C, value: v, outsideMonth: g }) => {
        const V = q2(v, y);
        return /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: [`${c}__day`, g && `${c}__day--muted`, V && `${c}__day--selected`].filter(Boolean).join(" "),
            onClick: () => B(v),
            children: v.getDate()
          },
          C
        );
      }) })
    ] }) : null
  ] });
}, $3 = ({
  placeholder: t = "请选择年份",
  size: r = "large",
  status: a = "default",
  disabled: l = !1,
  open: i,
  defaultOpen: n = !1,
  selectedYear: k,
  defaultSelectedYear: s = null,
  className: p = "",
  dropdownClassName: D = "",
  ariaLabel: u = "年份选择器",
  calendarAriaLabel: j,
  onOpenChange: _,
  onSelect: f
}) => {
  const h = y2(), m = u2(null), { currentValue: y, setValue: M } = Q2(k, s), { isOpen: d, setOpen: H } = B2(i, n, l, _), [w, E] = G(() => F0((y ?? /* @__PURE__ */ new Date()).getFullYear())), N = s2(() => U1(w), [w]), L = R1(y), F = L.length > 0, c = "o2-date-picker";
  z(() => {
    E(F0((y ?? /* @__PURE__ */ new Date()).getFullYear()));
  }, [y]), N2(m, d, () => H(!1));
  const B = (C) => {
    const v = y ?? /* @__PURE__ */ new Date(), g = new Date(C.getFullYear(), v.getMonth(), 1);
    M(g), f == null || f(g), H(!1);
  };
  return /* @__PURE__ */ e.jsxs("div", { ref: m, className: [`${c}-field`, `${c}-field--${r}`, d && `${c}-field--open`, l && `${c}-field--disabled`].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ e.jsxs(
      "button",
      {
        type: "button",
        className: [c, `${c}--${r}`, d && `${c}--open`, a === "error" && `${c}--error`, l && `${c}--disabled`, p].filter(Boolean).join(" "),
        role: "combobox",
        "aria-label": u,
        "aria-expanded": d,
        "aria-controls": h,
        "aria-haspopup": "dialog",
        "aria-disabled": l || void 0,
        disabled: l,
        onClick: () => H(!d),
        children: [
          /* @__PURE__ */ e.jsx("span", { className: `${c}__value ${F ? "" : `${c}__value--placeholder`}`, children: F ? L : t }),
          /* @__PURE__ */ e.jsx("span", { className: `${c}__icon`, "aria-hidden": "true", children: /* @__PURE__ */ e.jsx(A2, {}) }),
          /* @__PURE__ */ e.jsx("span", { className: `${c}__caret`, "aria-hidden": "true", children: b2(d) })
        ]
      }
    ),
    d ? /* @__PURE__ */ e.jsxs("div", { id: h, className: [`${c}__dropdown`, `${c}__dropdown--option-grid`, D].filter(Boolean).join(" "), role: "dialog", "aria-label": j ?? `${u}面板`, children: [
      /* @__PURE__ */ e.jsxs("div", { className: `${c}__panel-header`, children: [
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `${c}__panel-nav`,
            "aria-label": "查看上一组年份",
            onClick: () => E((C) => C - 12),
            children: /* @__PURE__ */ e.jsx(S2, {})
          }
        ),
        /* @__PURE__ */ e.jsx("strong", { className: `${c}__panel-title`, children: `${w}年 - ${w + 11}年` }),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `${c}__panel-nav`,
            "aria-label": "查看下一组年份",
            onClick: () => E((C) => C + 12),
            children: /* @__PURE__ */ e.jsx(Z2, {})
          }
        )
      ] }),
      /* @__PURE__ */ e.jsx("div", { className: `${c}__option-grid`, children: N.map((C) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: [`${c}__option-cell`, Z1(C.value, y) && `${c}__option-cell--selected`].filter(Boolean).join(" "),
          onClick: () => B(C.value),
          children: C.label
        },
        C.key
      )) })
    ] }) : null
  ] });
}, N3 = ({
  placeholder: t = "请选择月份",
  size: r = "large",
  status: a = "default",
  disabled: l = !1,
  open: i,
  defaultOpen: n = !1,
  selectedMonth: k,
  defaultSelectedMonth: s = null,
  className: p = "",
  dropdownClassName: D = "",
  ariaLabel: u = "月份选择器",
  calendarAriaLabel: j,
  onOpenChange: _,
  onSelect: f
}) => {
  const h = y2(), m = u2(null), { currentValue: y, setValue: M } = Q2(k, s), { isOpen: d, setOpen: H } = B2(i, n, l, _), [w, E] = G(() => (y ?? /* @__PURE__ */ new Date()).getFullYear()), N = s2(() => O1(w), [w]), L = W1(y), F = L.length > 0, c = "o2-date-picker";
  z(() => {
    E((y ?? /* @__PURE__ */ new Date()).getFullYear());
  }, [y]), N2(m, d, () => H(!1));
  const B = (C) => {
    M(C), f == null || f(C), H(!1);
  };
  return /* @__PURE__ */ e.jsxs("div", { ref: m, className: [`${c}-field`, `${c}-field--${r}`, d && `${c}-field--open`, l && `${c}-field--disabled`].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ e.jsxs(
      "button",
      {
        type: "button",
        className: [c, `${c}--${r}`, d && `${c}--open`, a === "error" && `${c}--error`, l && `${c}--disabled`, p].filter(Boolean).join(" "),
        role: "combobox",
        "aria-label": u,
        "aria-expanded": d,
        "aria-controls": h,
        "aria-haspopup": "dialog",
        "aria-disabled": l || void 0,
        disabled: l,
        onClick: () => H(!d),
        children: [
          /* @__PURE__ */ e.jsx("span", { className: `${c}__value ${F ? "" : `${c}__value--placeholder`}`, children: F ? L : t }),
          /* @__PURE__ */ e.jsx("span", { className: `${c}__icon`, "aria-hidden": "true", children: /* @__PURE__ */ e.jsx(A2, {}) }),
          /* @__PURE__ */ e.jsx("span", { className: `${c}__caret`, "aria-hidden": "true", children: b2(d) })
        ]
      }
    ),
    d ? /* @__PURE__ */ e.jsxs("div", { id: h, className: [`${c}__dropdown`, `${c}__dropdown--option-grid`, D].filter(Boolean).join(" "), role: "dialog", "aria-label": j ?? `${u}面板`, children: [
      /* @__PURE__ */ e.jsxs("div", { className: `${c}__panel-header`, children: [
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `${c}__panel-nav`,
            "aria-label": "查看上一年",
            onClick: () => E((C) => C - 1),
            children: /* @__PURE__ */ e.jsx(S2, {})
          }
        ),
        /* @__PURE__ */ e.jsx("strong", { className: `${c}__panel-title`, children: `${w}年` }),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `${c}__panel-nav`,
            "aria-label": "查看下一年",
            onClick: () => E((C) => C + 1),
            children: /* @__PURE__ */ e.jsx(Z2, {})
          }
        )
      ] }),
      /* @__PURE__ */ e.jsx("div", { className: `${c}__option-grid`, children: N.map((C) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: [`${c}__option-cell`, S1(C.value, y) && `${c}__option-cell--selected`].filter(Boolean).join(" "),
          onClick: () => B(C.value),
          children: C.label
        },
        C.key
      )) })
    ] }) : null
  ] });
}, B3 = ({
  startPlaceholder: t = "开始日期",
  endPlaceholder: r = "结束日期",
  size: a = "large",
  status: l = "default",
  disabled: i = !1,
  open: n,
  defaultOpen: k = !1,
  startDate: s,
  endDate: p,
  defaultStartDate: D = null,
  defaultEndDate: u = null,
  className: j = "",
  dropdownClassName: _ = "",
  ariaLabel: f = "期间选择器",
  calendarAriaLabel: h,
  onOpenChange: m,
  onSelect: y
}) => {
  const M = y2(), d = u2(null), H = s !== void 0 || p !== void 0, [w, E] = G({
    startDate: D,
    endDate: u
  }), { isOpen: N, setOpen: L } = B2(n, k, i, m), F = {
    startDate: s ?? w.startDate,
    endDate: p ?? w.endDate
  }, [c, B] = G(() => w2(F.startDate ?? /* @__PURE__ */ new Date())), C = s2(() => U2(c, 1), [c]), v = "o2-date-picker";
  z(() => {
    B(w2(F.startDate ?? /* @__PURE__ */ new Date()));
  }, [F.startDate]), N2(d, N, () => L(!1));
  const g = (Y, A) => {
    H || E(Y), y == null || y(Y), A && L(!1);
  }, V = (Y) => {
    if (!F.startDate || F.endDate) {
      g({ startDate: Y, endDate: null }, !1);
      return;
    }
    const A = v2(F.startDate);
    if (v2(Y) < A) {
      g({ startDate: Y, endDate: F.startDate }, !0);
      return;
    }
    g({ startDate: F.startDate, endDate: Y }, !0);
  }, t2 = (Y, A) => {
    const l2 = S0(Y);
    return /* @__PURE__ */ e.jsxs("section", { className: `${v}__range-calendar`, "aria-label": A, children: [
      /* @__PURE__ */ e.jsxs("header", { className: `${v}__range-panel-header`, children: [
        /* @__PURE__ */ e.jsxs("div", { className: `${v}__range-panel-controls`, children: [
          /* @__PURE__ */ e.jsxs("span", { className: `${v}__range-select`, children: [
            /* @__PURE__ */ e.jsx("span", { children: P2(Y) }),
            /* @__PURE__ */ e.jsx("span", { className: `${v}__range-select-caret`, "aria-hidden": "true", children: b2(!1) })
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: `${v}__range-select`, children: [
            /* @__PURE__ */ e.jsx("span", { children: G2(Y) }),
            /* @__PURE__ */ e.jsx("span", { className: `${v}__range-select-caret`, "aria-hidden": "true", children: b2(!1) })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: `${v}__range-nav`, children: [
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `${v}__range-nav-button`,
              "aria-label": "查看上个月",
              onClick: () => B((J) => U2(J, -1)),
              children: /* @__PURE__ */ e.jsx(S2, {})
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `${v}__range-nav-button ${v}__range-nav-button--today`,
              "aria-label": "回到本月",
              onClick: () => B(w2(/* @__PURE__ */ new Date())),
              children: /* @__PURE__ */ e.jsx("span", { className: `${v}__range-nav-dot` })
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `${v}__range-nav-button`,
              "aria-label": "查看下个月",
              onClick: () => B((J) => U2(J, 1)),
              children: /* @__PURE__ */ e.jsx(Z2, {})
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ e.jsx("div", { className: `${v}__weekdays`, children: A0.map((J) => /* @__PURE__ */ e.jsx("span", { className: `${v}__weekday`, children: J }, `${A}-${J}`)) }),
      /* @__PURE__ */ e.jsx("div", { className: `${v}__days`, children: l2.map(({ key: J, value: Z, outsideMonth: Q }) => {
        const O = q2(Z, F.startDate), I = q2(Z, F.endDate), X = O || I, U = T1(Z, F.startDate, F.endDate);
        return /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: [
              `${v}__day`,
              Q && `${v}__day--muted`,
              U && `${v}__day--range`,
              X && `${v}__day--selected`
            ].filter(Boolean).join(" "),
            onClick: () => V(Z),
            children: Z.getDate()
          },
          `${A}-${J}`
        );
      }) })
    ] });
  };
  return /* @__PURE__ */ e.jsxs("div", { ref: d, className: [`${v}-field`, `${v}-field--${a}`, `${v}-field--range`, N && `${v}-field--open`, i && `${v}-field--disabled`].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ e.jsxs(
      "button",
      {
        type: "button",
        className: [v, `${v}--${a}`, `${v}--range`, N && `${v}--open`, l === "error" && `${v}--error`, i && `${v}--disabled`, j].filter(Boolean).join(" "),
        role: "combobox",
        "aria-label": f,
        "aria-expanded": N,
        "aria-controls": M,
        "aria-haspopup": "dialog",
        "aria-disabled": i || void 0,
        disabled: i,
        onClick: () => L(!N),
        children: [
          /* @__PURE__ */ e.jsxs("span", { className: `${v}__range-trigger`, children: [
            /* @__PURE__ */ e.jsx("span", { className: [`${v}__range-value`, !F.startDate && `${v}__range-value--placeholder`].filter(Boolean).join(" "), children: F.startDate ? z2(F.startDate) : t }),
            /* @__PURE__ */ e.jsx("span", { className: `${v}__range-separator-mark`, "aria-hidden": "true", children: "～" }),
            /* @__PURE__ */ e.jsx("span", { className: [`${v}__range-value`, !F.endDate && `${v}__range-value--placeholder`].filter(Boolean).join(" "), children: F.endDate ? z2(F.endDate) : r })
          ] }),
          /* @__PURE__ */ e.jsx("span", { className: `${v}__icon`, "aria-hidden": "true", children: /* @__PURE__ */ e.jsx(A2, {}) })
        ]
      }
    ),
    N ? /* @__PURE__ */ e.jsx("div", { id: M, className: [`${v}__dropdown`, `${v}__dropdown--range`, _].filter(Boolean).join(" "), role: "dialog", "aria-label": h ?? `${f}日历面板`, children: /* @__PURE__ */ e.jsxs("div", { className: `${v}__range-calendars`, children: [
      t2(c, `${G2(c)}年${P2(c)}`),
      t2(C, `${G2(C)}年${P2(C)}`)
    ] }) }) : null
  ] });
}, Y1 = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("circle", { cx: "8", cy: "8", r: "6", stroke: "currentColor", strokeWidth: "1.25" }),
  /* @__PURE__ */ e.jsx("path", { d: "M8 7V10.25", stroke: "currentColor", strokeWidth: "1.25", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("circle", { cx: "8", cy: "5.15", r: "0.8", fill: "currentColor" })
] }), A3 = ({
  content: t,
  children: r,
  placement: a = "top",
  open: l,
  defaultOpen: i = !1,
  disabled: n = !1,
  className: k = "",
  contentClassName: s = "",
  maxWidth: p,
  iconButtonAriaLabel: D = "查看提示",
  onOpenChange: u
}) => {
  const j = u2(null), _ = l !== void 0, [f, h] = G(i), m = n ? !1 : l ?? f, y = (M) => {
    n || (_ || h(M), u == null || u(M));
  };
  return z(() => {
    if (!m)
      return;
    const M = (H) => {
      var w;
      (w = j.current) != null && w.contains(H.target) || y(!1);
    }, d = (H) => {
      H.key === "Escape" && y(!1);
    };
    return document.addEventListener("mousedown", M), document.addEventListener("keydown", d), () => {
      document.removeEventListener("mousedown", M), document.removeEventListener("keydown", d);
    };
  }, [m]), /* @__PURE__ */ e.jsxs(
    "span",
    {
      ref: j,
      className: [
        "o2-tooltip",
        `o2-tooltip--${a}`,
        m && "o2-tooltip--open",
        n && "o2-tooltip--disabled",
        k
      ].filter(Boolean).join(" "),
      onMouseEnter: () => y(!0),
      onMouseLeave: () => y(!1),
      onFocusCapture: () => y(!0),
      onBlurCapture: (M) => {
        var d;
        (d = j.current) != null && d.contains(M.relatedTarget) || y(!1);
      },
      children: [
        /* @__PURE__ */ e.jsx("span", { className: "o2-tooltip__trigger", children: r ?? /* @__PURE__ */ e.jsx("button", { type: "button", className: "o2-tooltip__icon-button", "aria-label": D, children: /* @__PURE__ */ e.jsx("span", { className: "o2-tooltip__icon", children: /* @__PURE__ */ e.jsx(Y1, {}) }) }) }),
        m ? /* @__PURE__ */ e.jsx(
          "span",
          {
            role: "tooltip",
            className: ["o2-tooltip__content", `o2-tooltip__content--${a}`, s].filter(Boolean).join(" "),
            style: p !== void 0 ? { maxWidth: p } : void 0,
            children: /* @__PURE__ */ e.jsx("span", { className: "o2-tooltip__text", children: t })
          }
        ) : null
      ]
    }
  );
}, K1 = new URL("data:image/svg+xml,%3csvg%20width='719'%20height='375'%20viewBox='0%200%20719%20375'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20x='0.5'%20y='0.5'%20width='718'%20height='374'%20rx='4.5'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3crect%20x='0.5'%20y='0.5'%20width='718'%20height='374'%20rx='4.5'%20stroke='%239747FF'%20style='stroke:%239747FF;stroke:color(display-p3%200.5922%200.2784%201.0000);stroke-opacity:1;'%20stroke-dasharray='10%205'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M153.849%20115.212C154.597%20113.545%20155.881%20112.548%20158.319%20111.144L158.702%20110.851C158.702%20110.851%20156.154%20107.142%20155.807%20106.044C155.49%20105.038%20155.499%20104.351%20155.961%20103.765C156.33%20103.297%20156.519%20103.113%20156.845%20102.925C156.845%20102.925%20157.364%20102.273%20157.949%20101.967C158.614%20101.617%20159.353%20101.608%20159.353%20101.608C159.353%20101.608%20159.595%20101.048%20160.171%20100.996C160.989%20100.922%20161.948%20101.298%20162.688%20101.875C164.355%20103.192%20166.216%20107.203%20167.443%20110.256C168.675%20113.309%20169.59%20116.358%20167.342%20117.569C166.225%20118.173%20164.549%20117.928%20164.205%20117.762C164.205%20117.762%20162.754%20117.727%20161.447%20118.75C159.186%20120.522%20159.951%20120.631%20158.719%20120.881C157.109%20121.209%20153.101%20116.874%20153.849%20115.207V115.212Z'%20fill='url(%23paint0_linear_1875_31197)'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M100.773%20120.588L93.2014%20119.638C90.5661%20119.328%2088.1683%20121.187%2087.8384%20123.807C87.5084%20126.436%2089.387%20128.828%2092.0355%20129.156C92.0575%20129.156%2098.4325%20129.926%2098.4325%20129.926'%20fill='url(%23paint1_linear_1875_31197)'/%3e%3cmask%20id='mask0_1875_31197'%20style='mask-type:luminance'%20maskUnits='userSpaceOnUse'%20x='87'%20y='119'%20width='14'%20height='11'%3e%3cpath%20d='M100.773%20120.588L93.2014%20119.638C90.5661%20119.328%2088.1683%20121.187%2087.8384%20123.807C87.5084%20126.436%2089.387%20128.828%2092.0355%20129.156C92.0575%20129.156%2098.4325%20129.926%2098.4325%20129.926'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_1875_31197)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M100.25%20121.734L95.4895%20121.266C95.4895%20121.266%2093.5053%20120.981%2093.2545%20123.304C93.0125%20125.565%2095.5598%20125.491%2095.5598%20125.491L98.4591%20125.801'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3c/g%3e%3cpath%20d='M100.773%20120.588L93.2014%20119.638C90.5661%20119.328%2088.1683%20121.187%2087.8384%20123.807C87.5084%20126.436%2089.387%20128.828%2092.0355%20129.156C92.0575%20129.156%2098.4325%20129.926%2098.4325%20129.926'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M131.073%20149.916C149.023%20149.916%20163.577%20152.396%20163.577%20155.458C163.577%20158.52%20149.023%20161%20131.073%20161C113.123%20161%2098.5693%20158.52%2098.5693%20155.458C98.5693%20152.396%20113.123%20149.916%20131.073%20149.916Z'%20fill='%23D1D9F1'%20style='fill:%23D1D9F1;fill:color(display-p3%200.8196%200.8510%200.9451);fill-opacity:1;'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M158.702%20110.851C158.702%20110.851%20159.01%20110.593%20159.749%20111.035L158.702%20110.851Z'%20fill='url(%23paint2_linear_1875_31197)'/%3e%3cpath%20d='M158.702%20110.851C158.702%20110.851%20159.01%20110.593%20159.749%20111.035'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.69111'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M127.971%20154.426C146.185%20154.426%20160.95%20139.746%20160.95%20121.637C160.95%20103.529%20146.185%2088.849%20127.971%2088.849C109.757%2088.849%2094.9922%20103.529%2094.9922%20121.637C94.9922%20139.746%20109.757%20154.426%20127.971%20154.426Z'%20fill='%23D2EAFD'%20style='fill:%23D2EAFD;fill:color(display-p3%200.8235%200.9176%200.9922);fill-opacity:1;'/%3e%3cmask%20id='mask1_1875_31197'%20style='mask-type:luminance'%20maskUnits='userSpaceOnUse'%20x='94'%20y='88'%20width='67'%20height='67'%3e%3cpath%20d='M127.971%20154.426C146.185%20154.426%20160.95%20139.746%20160.95%20121.637C160.95%20103.529%20146.185%2088.849%20127.971%2088.849C109.757%2088.849%2094.9922%20103.529%2094.9922%20121.637C94.9922%20139.746%20109.757%20154.426%20127.971%20154.426Z'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3c/mask%3e%3cg%20mask='url(%23mask1_1875_31197)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M94.1479%20118.939C94.1479%20118.939%20100.246%20145.774%20122.829%20147.974C155.165%20151.123%20160.326%20124.979%20160.326%20124.979L161.98%20141.107L133.084%20159.049L93.9807%20146.767L89.0225%20135.425L94.1479%20118.934'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3c/g%3e%3cpath%20d='M127.971%20154.426C146.185%20154.426%20160.95%20139.746%20160.95%20121.637C160.95%20103.529%20146.185%2088.849%20127.971%2088.849C109.757%2088.849%2094.9922%20103.529%2094.9922%20121.637C94.9922%20139.746%20109.757%20154.426%20127.971%20154.426Z'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M127.214%2093.5511C137.962%2093.5511%20146.99%20100.882%20147.39%20110.252C147.808%20120.006%20138.785%20128.212%20127.223%20128.212C115.661%20128.212%20106.637%20120.006%20107.047%20110.252C107.438%20100.882%20116.462%2093.5511%20127.214%2093.5511Z'%20fill='white'%20stroke='%233D3DDD'%20style='fill:white;fill-opacity:1;stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M159.696%20124.839C161.443%20124.284%20163.049%20124.568%20165.724%20125.438L166.199%20125.526C166.199%20125.526%20167.277%20121.165%20167.871%20120.176C168.412%20119.271%20168.931%20118.82%20169.679%20118.772C170.277%20118.733%20170.541%20118.755%20170.898%20118.869C170.898%20118.869%20171.734%20118.82%20172.354%20119.048C173.058%20119.306%20173.559%20119.848%20173.559%20119.848C173.559%20119.848%20174.14%20119.656%20174.562%20120.05C175.165%20120.605%20175.526%20121.567%20175.579%20122.499C175.706%20124.612%20173.938%20128.667%20172.468%20131.61C170.999%20134.559%20169.327%20137.27%20166.916%20136.413C165.719%20135.984%20164.782%20134.58%20164.681%20134.217C164.681%20134.217%20163.74%20133.119%20162.099%20132.831C159.261%20132.336%20159.692%20132.975%20158.685%20132.231'%20fill='url(%23paint3_linear_1875_31197)'/%3e%3cpath%20d='M159.696%20124.839C161.443%20124.284%20163.049%20124.568%20165.724%20125.438L166.199%20125.526C166.199%20125.526%20167.277%20121.165%20167.871%20120.176C168.412%20119.271%20168.931%20118.82%20169.679%20118.772C170.277%20118.733%20170.541%20118.755%20170.898%20118.869C170.898%20118.869%20171.734%20118.82%20172.354%20119.048C173.058%20119.306%20173.559%20119.848%20173.559%20119.848C173.559%20119.848%20174.14%20119.656%20174.562%20120.05C175.165%20120.605%20175.526%20121.567%20175.579%20122.499C175.706%20124.612%20173.938%20128.667%20172.468%20131.61C170.999%20134.559%20169.327%20137.27%20166.916%20136.413C165.719%20135.984%20164.782%20134.58%20164.681%20134.217C164.681%20134.217%20163.74%20133.119%20162.099%20132.831C159.261%20132.336%20159.692%20132.975%20158.685%20132.231'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M138.195%20146.412C138.556%20147.729%20140.448%20149.098%20142.617%20152.204C143.492%20153.459%20145.908%20157.409%20148.31%20158.795C148.31%20158.795%20150.408%20160.466%20154.738%20158.594C156.282%20157.929%20157.58%20156.289%20156.748%20154.797C155.965%20153.393%20154.386%20152.278%20150.734%20148.599C148.424%20146.272%20146.625%20143.184%20144.223%20141.614'%20fill='url(%23paint4_linear_1875_31197)'/%3e%3cmask%20id='mask2_1875_31197'%20style='mask-type:luminance'%20maskUnits='userSpaceOnUse'%20x='138'%20y='141'%20width='20'%20height='19'%3e%3cpath%20d='M138.195%20146.412C138.556%20147.729%20140.448%20149.098%20142.617%20152.204C143.492%20153.459%20145.908%20157.409%20148.31%20158.795C148.31%20158.795%20150.408%20160.466%20154.738%20158.594C156.282%20157.929%20157.58%20156.289%20156.748%20154.797C155.965%20153.393%20154.386%20152.278%20150.734%20148.599C148.424%20146.272%20146.625%20143.184%20144.223%20141.614'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3c/mask%3e%3cg%20mask='url(%23mask2_1875_31197)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M144.183%20143.189C144.561%20144.046%20145.573%20144.916%20147.724%20147.497C149.48%20149.601%20150.065%20150.047%20150.993%20149.986C151.921%20149.925%20151.622%20147.65%20148.591%20144.426C145.56%20141.203%20143.488%20141.618%20144.183%20143.189Z'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3c/g%3e%3cpath%20d='M138.195%20146.412C138.556%20147.729%20140.448%20149.098%20142.617%20152.204C143.492%20153.459%20145.908%20157.409%20148.31%20158.795C148.31%20158.795%20150.408%20160.466%20154.738%20158.594C156.282%20157.929%20157.58%20156.289%20156.748%20154.797C155.965%20153.393%20154.386%20152.278%20150.734%20148.599C148.424%20146.272%20146.625%20143.184%20144.223%20141.614'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M123.699%2097.4966L123.941%2099.9111'%20stroke='%23CBD4F3'%20style='stroke:%23CBD4F3;stroke:color(display-p3%200.7961%200.8314%200.9529);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M126.128%20107.876L128.314%20107.15'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M120.245%2098.2228L121.459%20100.637'%20stroke='%23CBD4F3'%20style='stroke:%23CBD4F3;stroke:color(display-p3%200.7961%200.8314%200.9529);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M123.215%20108.117L124.671%20110.772C124.671%20110.772%20125.45%20110.724%20125.643%20110.046C125.837%20109.372%20125.885%20108.117%20125.885%20108.117C125.885%20108.117%20123.017%20106.66%20123.215%20108.117Z'%20fill='%23FF8931'%20stroke='%23FF8931'%20style='fill:%23FF8931;fill:color(display-p3%201.0000%200.5373%200.1922);fill-opacity:1;stroke:%23FF8931;stroke:color(display-p3%201.0000%200.5373%200.1922);stroke-opacity:1;'%20stroke-width='0.69111'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M128.556%20106.91C128.556%20106.91%20129.977%20102.921%20131.468%20103.529C132.96%20104.137%20135.164%20107.299%20134.139%20108.598C133.114%20109.897%20128.556%20106.91%20128.556%20106.91Z'%20fill='%23E19BBF'%20stroke='%233D3DDD'%20style='fill:%23E19BBF;fill:color(display-p3%200.8824%200.6078%200.7490);fill-opacity:1;stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M133.655%20119.223L135.842%20121.637'%20stroke='%23CBD4F3'%20style='stroke:%23CBD4F3;stroke:color(display-p3%200.7961%200.8314%200.9529);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M131.711%20120.185L133.409%20123.566'%20stroke='%23CBD4F3'%20style='stroke:%23CBD4F3;stroke:color(display-p3%200.7961%200.8314%200.9529);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M125.886%20117.53C125.886%20117.53%20125.996%20118.676%20124.672%20118.737C123.347%20118.799%20122.507%20116.45%20123.699%20115.356C124.892%20114.263%20127.901%20114.901%20128.556%20117.285C129.212%20119.673%20126.902%20123.072%20122.731%20121.629C119.599%20120.548%20121.275%20116.559%20121.275%20116.559'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M102.845%20134.13C102.845%20134.13%2096.4833%20137.52%2096.4569%20137.533C94.0372%20138.863%2093.1617%20141.885%2094.4991%20144.282C95.8322%20146.675%2098.8591%20147.541%20101.274%20146.233L108.657%20142.279'%20fill='url(%23paint5_linear_1875_31197)'/%3e%3cmask%20id='mask3_1875_31197'%20style='mask-type:luminance'%20maskUnits='userSpaceOnUse'%20x='93'%20y='134'%20width='16'%20height='13'%3e%3cpath%20d='M102.845%20134.13C102.845%20134.13%2096.4833%20137.52%2096.4569%20137.533C94.0372%20138.863%2093.1617%20141.885%2094.4991%20144.282C95.8322%20146.675%2098.8591%20147.541%20101.274%20146.233L108.657%20142.279'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3c/mask%3e%3cg%20mask='url(%23mask3_1875_31197)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M107.381%20138.123L103.065%20140.695C103.065%20140.695%20101.133%20141.793%2099.8881%20139.326C99.193%20137.948%20101.19%20136.662%20101.19%20136.662L103.782%20135.118'%20fill='url(%23paint6_linear_1875_31197)'/%3e%3c/g%3e%3cpath%20d='M102.845%20134.13C102.845%20134.13%2096.4833%20137.52%2096.4569%20137.533C94.0372%20138.863%2093.1617%20141.885%2094.4991%20144.282C95.8322%20146.675%2098.8591%20147.541%20101.274%20146.233L108.657%20142.279'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M118.6%20104.981C118.6%20104.981%20118.776%20106.564%20117.144%20106.429C115.507%20106.293%20114.94%20103.577%20117.144%20102.807C119.348%20102.041%20121.112%20103.494%20121.271%20105.221C121.429%20106.949%20119.999%20109.539%20116.656%20108.843C113.312%20108.148%20113.985%20105.221%20113.985%20105.221'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M166.198%20125.526C166.198%20125.526%20166.885%20125.837%20167.14%20127.013'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.69111'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M173.854%20119.8C173.854%20119.8%20173.317%20119.748%20173.089%20120.553C172.86%20121.357%20172.904%20121.235%20172.904%20121.235'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M171.201%20118.938C171.201%20118.938%20170.774%20118.938%20170.501%20119.59C170.277%20120.133%20170.347%20120.338%20170.347%20120.338'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M159.353%20101.608C159.353%20101.608%20158.952%20102.505%20159.749%20103.196'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M156.845%20102.929C156.845%20102.929%20156.533%20103.634%20157.281%20104.22'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M107.333%20132.984C107.333%20132.984%20109.07%20135.866%20113.259%20138.01C115.916%20139.37%20118.521%20139.58%20119.097%20137.052C119.387%20135.779%20118.749%20134.445%20116.668%20133.373C115.203%20132.621%20114.103%20131.733%20112.968%20130.578C111.428%20129.012%20110.104%20127.665%20108.652%20128.216C106.637%20128.986%20106.329%20131.514%20107.333%20132.984Z'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3cpath%20d='M152.437%20159.329C152.437%20159.329%20153.361%20159.128%20153.022%20158.152C152.767%20157.409%20152.173%20156.971%20152.173%20156.971'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M155.512%20158.166C155.512%20158.166%20156.031%20157.514%20155.71%20156.853C155.354%20156.123%20154.795%20155.773%20154.795%20155.773'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'/%3e%3cpath%20d='M148.262%20156.591C148.416%20156.67%20149.19%20157.531%20150.268%20157.488C151.033%20157.457%20151.293%20157.063%20151.35%20156.517C151.412%20155.904%20150.703%20155.266%20150.013%20154.828'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M94.9525%20141.264C94.9525%20141.264%2095.3529%20140.14%2096.0612%20139.287C96.6683%20138.556%2097.2139%20138.303%2097.6186%20138.469C98.1026%20138.67%2098.437%20139.23%2097.8342%20139.825C97.2535%20140.398%2096.7607%20141.295%2096.3868%20141.986C96.0348%20142.642%2094.8689%20142.073%2094.9525%20141.264Z'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M89.9678%20121.655C89.9678%20121.655%2090.6674%20121.029%2091.4725%20120.71C92.1632%20120.434%2092.634%20120.461%2092.8495%20120.727C93.1047%20121.047%2093.1267%20121.554%2092.4888%20121.738C91.8772%20121.917%2091.1997%20122.35%2090.685%20122.687C90.1966%20123.006%2089.6115%20122.184%2089.9722%20121.659L89.9678%20121.655Z'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3cmask%20id='mask4_1875_31197'%20style='mask-type:luminance'%20maskUnits='userSpaceOnUse'%20x='72'%20y='61'%20width='118'%20height='72'%3e%3cpath%20d='M189.5%2061H72.5V132.111H189.5V61Z'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3c/mask%3e%3cg%20mask='url(%23mask4_1875_31197)'%3e%3cpath%20opacity='0.8'%20d='M114.675%20132.245L160.382%20126.891L216.243%20105.409C216.243%20105.409%20194.839%2070.2809%20149.485%2061.8782C104.13%2053.4755%2061.3574%20108.139%2061.3574%20108.139L114.675%20132.245Z'%20fill='url(%23paint7_radial_1875_31197)'/%3e%3c/g%3e%3cpath%20d='M161.649%20126.873L168.442%20119.201C168.442%20119.201%20169.678%20117.053%20168.442%20115.925C167.205%20114.796%20148.476%2098.9401%20148.476%2098.9401C148.476%2098.9401%20146.932%2098.0565%20146.008%2099.4694C145.084%20100.882%20141.274%20108.248%20141.274%20108.248L161.653%20126.869L161.649%20126.873Z'%20fill='%23CDE3FD'%20stroke='%233D3DDD'%20style='fill:%23CDE3FD;fill:color(display-p3%200.8039%200.8902%200.9922);fill-opacity:1;stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M160.641%20126.598L161.235%2097.9297L145.216%2081.8854C145.216%2081.8854%20143.316%2080.5863%20140.232%2080.8225C137.148%2081.0587%2099.6459%2086.6051%2099.6459%2086.6051C99.6459%2086.6051%2098.2204%2086.487%2098.1016%2088.3766C97.9828%2090.2662%2098.1016%20113.821%2098.1016%20113.821L114.899%20130.972L160.641%20126.606V126.598Z'%20fill='white'%20stroke='%233D3DDD'%20style='fill:white;fill-opacity:1;stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M115.55%20106.953C115.55%20106.953%20115.343%20103.913%20116.412%20103.795C117.481%20103.677%20160.883%2098.5027%20160.883%2098.5027L160.439%20126.449L114.903%20130.963L115.55%20106.953Z'%20fill='%23D1EAFE'%20style='fill:%23D1EAFE;fill:color(display-p3%200.8196%200.9176%200.9961);fill-opacity:1;'/%3e%3cpath%20d='M99.4087%2088.954C99.765%2088.954%20113.531%20102.584%20113.531%20102.584C113.531%20102.584%20114.38%20102.947%20114.899%20105.007C115.436%20107.137%20115.141%20130.189%20115.141%20130.543C115.141%20130.897%2098.379%20114.018%2098.379%20114.018V90.0825C98.379%2090.0825%2098.344%2088.954%2099.4087%2088.954Z'%20fill='%23E2E8FE'%20style='fill:%23E2E8FE;fill:color(display-p3%200.8863%200.9098%200.9961);fill-opacity:1;'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M115.273%20131.606L160.012%20127.241C160.012%20127.241%20161.794%20126.886%20162.265%20126.06C162.736%20125.233%20165.824%20116.913%20165.824%20116.913C165.824%20116.913%20166.18%20114.263%20164.161%20114.026C162.142%20113.79%20122.511%20118.296%20122.511%20118.296C122.511%20118.296%20119.664%20118.746%20119.07%20120.4C118.476%20122.053%20115.273%20131.606%20115.273%20131.606Z'%20fill='%23878EFF'%20stroke='%233D3DDD'%20style='fill:%23878EFF;fill:color(display-p3%200.5294%200.5569%201.0000);fill-opacity:1;stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M96.8214%20114.101L114.622%20131.689V122.21C114.622%20122.21%20114.741%20121.191%20113.553%20119.892C112.365%20118.593%2095.6336%20102.374%2095.6336%20102.374C95.6336%20102.374%2093.8517%20101.84%2093.9705%20103.494C94.0893%20105.147%2096.817%20114.105%2096.817%20114.105L96.8214%20114.101Z'%20fill='%23878EFF'%20stroke='%233D3DDD'%20style='fill:%23878EFF;fill:color(display-p3%200.5294%200.5569%201.0000);fill-opacity:1;stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M100.24%2088.954L114.363%20103.113C114.363%20103.113%20115.075%20103.703%20116.501%20103.585C117.926%20103.467%20159.577%2098.6295%20159.577%2098.6295'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M115.55%20105.589V130.543'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M139.497%2075.3681L138.159%2069.5417'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M145.727%2076.619L151.688%2069.0081'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M150.355%2080.7919L154.896%2080.337'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M110.014%20188.616V189.442C109.356%20189.498%20108.67%20189.568%20107.956%20189.638V190.716H107.032V189.708C106.108%20189.764%20105.128%20189.834%20104.12%20189.89L103.994%20188.994C105.058%20188.938%20106.08%20188.896%20107.032%20188.84V187.678H104.428L104.204%20186.88C104.596%20186.432%20104.974%20185.9%20105.31%20185.27H103.812V184.374H105.758C105.884%20184.066%20106.01%20183.758%20106.122%20183.45L107.13%20183.618C107.032%20183.87%20106.934%20184.122%20106.822%20184.374H110.238V185.27H106.402C106.094%20185.858%20105.758%20186.39%20105.408%20186.852H107.032V185.928H107.956V186.852H110.14V187.678H107.956V188.784C108.684%20188.728%20109.37%20188.672%20110.014%20188.616ZM111.974%20187.692C111.82%20188.868%20111.442%20189.89%20110.84%20190.758L110.14%20190.03C110.756%20189.12%20111.092%20188.042%20111.12%20186.782V184.584C112.856%20184.416%20114.228%20184.108%20115.208%20183.66L115.852%20184.416C114.816%20184.864%20113.556%20185.186%20112.044%20185.354V186.81H116.244V187.692H114.76V190.73H113.794V187.692H111.974ZM114.676%20191.136V196.4H113.64V195.854H106.528V196.4H105.492V191.136H114.676ZM106.528%20194.986H113.64V193.894H106.528V194.986ZM106.528%20193.082H113.64V191.99H106.528V193.082ZM118.862%20184.318H128.914V185.298H123.902V186.236C123.874%20187.104%20123.818%20187.93%20123.72%20188.686H130.048V189.652H125.708V194.538C125.708%20194.986%20125.932%20195.224%20126.38%20195.224H128.158C128.494%20195.224%20128.746%20195.126%20128.9%20194.944C129.096%20194.72%20129.222%20194.076%20129.292%20192.984L130.244%20193.292C130.132%20194.664%20129.922%20195.49%20129.614%20195.798C129.348%20196.05%20128.928%20196.176%20128.34%20196.176H126.072C125.148%20196.176%20124.7%20195.7%20124.7%20194.748V189.652H123.566C123.342%20190.87%20122.992%20191.92%20122.516%20192.816C121.648%20194.328%20120.248%20195.518%20118.302%20196.358L117.742%20195.462C119.674%20194.594%20121.004%20193.46%20121.76%20192.032C122.096%20191.332%20122.348%20190.534%20122.53%20189.652H117.924V188.686H122.698C122.81%20187.93%20122.866%20187.104%20122.88%20186.236V185.298H118.862V184.318ZM140.212%20186.67L140.03%20187.398C140.38%20189.036%20140.828%20190.45%20141.388%20191.626C141.934%20190.212%20142.228%20188.56%20142.284%20186.67H140.212ZM140.926%20192.634C140.38%20191.556%20139.918%20190.324%20139.54%20188.924C139.288%20189.568%20139.008%20190.142%20138.714%20190.646L138.084%20189.876C138.91%20188.308%20139.47%20186.194%20139.75%20183.534L140.73%20183.702C140.646%20184.416%20140.534%20185.088%20140.422%20185.704H144.118V186.67H143.208C143.138%20189.008%20142.704%20191.01%20141.92%20192.662C142.648%20193.922%20143.502%20194.888%20144.51%20195.574L143.964%20196.4C142.984%20195.7%20142.144%20194.748%20141.444%20193.572C140.772%20194.692%20139.904%20195.63%20138.854%20196.386L138.336%20195.546C139.428%20194.79%20140.282%20193.824%20140.926%20192.634ZM134.29%20190.072L135.228%20190.184C135.13%20190.45%20135.032%20190.702%20134.948%20190.954H137.874V191.78C137.566%20192.704%20137.048%20193.502%20136.32%20194.174C136.992%20194.482%20137.636%20194.79%20138.252%20195.126L137.706%20195.91C137.09%20195.546%20136.376%20195.168%20135.55%20194.804C134.626%20195.448%20133.464%20195.966%20132.064%20196.358L131.588%20195.518C132.736%20195.21%20133.73%20194.832%20134.542%20194.37C133.926%20194.104%20133.282%20193.838%20132.596%20193.586C132.96%20192.97%20133.282%20192.396%20133.562%20191.836H131.91V190.954H133.954C134.08%20190.646%20134.192%20190.352%20134.29%20190.072ZM135.396%20193.782C136.096%20193.222%20136.628%20192.564%20136.964%20191.836H134.556C134.332%20192.312%20134.08%20192.76%20133.8%20193.18C134.36%20193.376%20134.892%20193.572%20135.396%20193.782ZM133.016%20183.828C133.352%20184.374%20133.632%20184.962%20133.884%20185.578L133.156%20185.914C132.862%20185.228%20132.554%20184.626%20132.218%20184.094L133.016%20183.828ZM137.272%20183.786L138%20184.122C137.72%20184.738%20137.37%20185.34%20136.922%20185.928L136.208%20185.564C136.656%20184.962%20137.02%20184.374%20137.272%20183.786ZM131.938%20186.25H134.668V183.576H135.606V186.25H138.154V187.132H135.606V187.286C136.362%20187.664%20137.146%20188.098%20137.93%20188.574L137.412%20189.358C136.712%20188.798%20136.11%20188.35%20135.606%20188.014V189.834H134.668V187.174C134.206%20188.28%20133.366%20189.232%20132.162%20190.044L131.672%20189.232C132.75%20188.602%20133.506%20187.902%20133.926%20187.132H131.938V186.25ZM147.296%20196.274H146.106L145.896%20195.322C146.26%20195.364%20146.624%20195.392%20146.96%20195.392C147.31%20195.392%20147.492%20195.182%20147.492%20194.79V191.36C146.932%20191.57%20146.386%20191.766%20145.84%20191.934L145.588%20190.954C146.232%20190.8%20146.876%20190.604%20147.492%20190.38V187.216H145.812V186.25H147.492V183.604H148.472V186.25H149.816V187.216H148.472V189.974C148.92%20189.778%20149.354%20189.568%20149.774%20189.344V190.338C149.34%20190.562%20148.906%20190.758%20148.472%20190.954V195.042C148.472%20195.854%20148.08%20196.274%20147.296%20196.274ZM151.482%20190.086C151.314%20192.48%20150.768%20194.58%20149.844%20196.4L149.06%20195.7C150.054%20193.852%20150.558%20191.444%20150.572%20188.504V184.122H157.95V187.524H155.318V189.176H158.314V190.086H155.318V191.808H157.67V196.4H156.732V195.714H152.938V196.4H152V191.808H154.338V190.086H151.482ZM154.338%20187.524H151.552V188.504C151.552%20188.728%20151.538%20188.952%20151.538%20189.176H154.338V187.524ZM152.938%20194.818H156.732V192.704H152.938V194.818ZM156.97%20185.06H151.552V186.614H156.97V185.06Z'%20fill='%23121212'%20style='fill:%23121212;fill:color(display-p3%200.0706%200.0706%200.0706);fill-opacity:1;'/%3e%3cpath%20d='M110.014%20214.616V215.442C109.356%20215.498%20108.67%20215.568%20107.956%20215.638V216.716H107.032V215.708C106.108%20215.764%20105.128%20215.834%20104.12%20215.89L103.994%20214.994C105.058%20214.938%20106.08%20214.896%20107.032%20214.84V213.678H104.428L104.204%20212.88C104.596%20212.432%20104.974%20211.9%20105.31%20211.27H103.812V210.374H105.758C105.884%20210.066%20106.01%20209.758%20106.122%20209.45L107.13%20209.618C107.032%20209.87%20106.934%20210.122%20106.822%20210.374H110.238V211.27H106.402C106.094%20211.858%20105.758%20212.39%20105.408%20212.852H107.032V211.928H107.956V212.852H110.14V213.678H107.956V214.784C108.684%20214.728%20109.37%20214.672%20110.014%20214.616ZM111.974%20213.692C111.82%20214.868%20111.442%20215.89%20110.84%20216.758L110.14%20216.03C110.756%20215.12%20111.092%20214.042%20111.12%20212.782V210.584C112.856%20210.416%20114.228%20210.108%20115.208%20209.66L115.852%20210.416C114.816%20210.864%20113.556%20211.186%20112.044%20211.354V212.81H116.244V213.692H114.76V216.73H113.794V213.692H111.974ZM114.676%20217.136V222.4H113.64V221.854H106.528V222.4H105.492V217.136H114.676ZM106.528%20220.986H113.64V219.894H106.528V220.986ZM106.528%20219.082H113.64V217.99H106.528V219.082ZM118.862%20210.318H128.914V211.298H123.902V212.236C123.874%20213.104%20123.818%20213.93%20123.72%20214.686H130.048V215.652H125.708V220.538C125.708%20220.986%20125.932%20221.224%20126.38%20221.224H128.158C128.494%20221.224%20128.746%20221.126%20128.9%20220.944C129.096%20220.72%20129.222%20220.076%20129.292%20218.984L130.244%20219.292C130.132%20220.664%20129.922%20221.49%20129.614%20221.798C129.348%20222.05%20128.928%20222.176%20128.34%20222.176H126.072C125.148%20222.176%20124.7%20221.7%20124.7%20220.748V215.652H123.566C123.342%20216.87%20122.992%20217.92%20122.516%20218.816C121.648%20220.328%20120.248%20221.518%20118.302%20222.358L117.742%20221.462C119.674%20220.594%20121.004%20219.46%20121.76%20218.032C122.096%20217.332%20122.348%20216.534%20122.53%20215.652H117.924V214.686H122.698C122.81%20213.93%20122.866%20213.104%20122.88%20212.236V211.298H118.862V210.318ZM140.212%20212.67L140.03%20213.398C140.38%20215.036%20140.828%20216.45%20141.388%20217.626C141.934%20216.212%20142.228%20214.56%20142.284%20212.67H140.212ZM140.926%20218.634C140.38%20217.556%20139.918%20216.324%20139.54%20214.924C139.288%20215.568%20139.008%20216.142%20138.714%20216.646L138.084%20215.876C138.91%20214.308%20139.47%20212.194%20139.75%20209.534L140.73%20209.702C140.646%20210.416%20140.534%20211.088%20140.422%20211.704H144.118V212.67H143.208C143.138%20215.008%20142.704%20217.01%20141.92%20218.662C142.648%20219.922%20143.502%20220.888%20144.51%20221.574L143.964%20222.4C142.984%20221.7%20142.144%20220.748%20141.444%20219.572C140.772%20220.692%20139.904%20221.63%20138.854%20222.386L138.336%20221.546C139.428%20220.79%20140.282%20219.824%20140.926%20218.634ZM134.29%20216.072L135.228%20216.184C135.13%20216.45%20135.032%20216.702%20134.948%20216.954H137.874V217.78C137.566%20218.704%20137.048%20219.502%20136.32%20220.174C136.992%20220.482%20137.636%20220.79%20138.252%20221.126L137.706%20221.91C137.09%20221.546%20136.376%20221.168%20135.55%20220.804C134.626%20221.448%20133.464%20221.966%20132.064%20222.358L131.588%20221.518C132.736%20221.21%20133.73%20220.832%20134.542%20220.37C133.926%20220.104%20133.282%20219.838%20132.596%20219.586C132.96%20218.97%20133.282%20218.396%20133.562%20217.836H131.91V216.954H133.954C134.08%20216.646%20134.192%20216.352%20134.29%20216.072ZM135.396%20219.782C136.096%20219.222%20136.628%20218.564%20136.964%20217.836H134.556C134.332%20218.312%20134.08%20218.76%20133.8%20219.18C134.36%20219.376%20134.892%20219.572%20135.396%20219.782ZM133.016%20209.828C133.352%20210.374%20133.632%20210.962%20133.884%20211.578L133.156%20211.914C132.862%20211.228%20132.554%20210.626%20132.218%20210.094L133.016%20209.828ZM137.272%20209.786L138%20210.122C137.72%20210.738%20137.37%20211.34%20136.922%20211.928L136.208%20211.564C136.656%20210.962%20137.02%20210.374%20137.272%20209.786ZM131.938%20212.25H134.668V209.576H135.606V212.25H138.154V213.132H135.606V213.286C136.362%20213.664%20137.146%20214.098%20137.93%20214.574L137.412%20215.358C136.712%20214.798%20136.11%20214.35%20135.606%20214.014V215.834H134.668V213.174C134.206%20214.28%20133.366%20215.232%20132.162%20216.044L131.672%20215.232C132.75%20214.602%20133.506%20213.902%20133.926%20213.132H131.938V212.25ZM147.296%20222.274H146.106L145.896%20221.322C146.26%20221.364%20146.624%20221.392%20146.96%20221.392C147.31%20221.392%20147.492%20221.182%20147.492%20220.79V217.36C146.932%20217.57%20146.386%20217.766%20145.84%20217.934L145.588%20216.954C146.232%20216.8%20146.876%20216.604%20147.492%20216.38V213.216H145.812V212.25H147.492V209.604H148.472V212.25H149.816V213.216H148.472V215.974C148.92%20215.778%20149.354%20215.568%20149.774%20215.344V216.338C149.34%20216.562%20148.906%20216.758%20148.472%20216.954V221.042C148.472%20221.854%20148.08%20222.274%20147.296%20222.274ZM151.482%20216.086C151.314%20218.48%20150.768%20220.58%20149.844%20222.4L149.06%20221.7C150.054%20219.852%20150.558%20217.444%20150.572%20214.504V210.122H157.95V213.524H155.318V215.176H158.314V216.086H155.318V217.808H157.67V222.4H156.732V221.714H152.938V222.4H152V217.808H154.338V216.086H151.482ZM154.338%20213.524H151.552V214.504C151.552%20214.728%20151.538%20214.952%20151.538%20215.176H154.338V213.524ZM152.938%20220.818H156.732V218.704H152.938V220.818ZM156.97%20211.06H151.552V212.614H156.97V211.06Z'%20fill='%23666666'%20style='fill:%23666666;fill:color(display-p3%200.4000%200.4000%200.4000);fill-opacity:1;'/%3e%3cpath%20d='M96%20239.5H166C174.56%20239.5%20181.5%20246.44%20181.5%20255C181.5%20263.56%20174.56%20270.5%20166%20270.5H96C87.4396%20270.5%2080.5%20263.56%2080.5%20255C80.5%20246.44%2087.4396%20239.5%2096%20239.5Z'%20stroke='%23474BFF'%20style='stroke:%23474BFF;stroke:color(display-p3%200.2784%200.2941%201.0000);stroke-opacity:1;'/%3e%3cpath%20d='M107.704%20250.228V261.386H106.682V260.518H99.318V261.386H98.296V250.228H101.292C101.6%20249.668%20101.838%20249.108%20101.978%20248.52L103%20248.66C102.846%20249.22%20102.622%20249.752%20102.342%20250.228H107.704ZM99.318%20259.552H106.682V257.27H99.318V259.552ZM99.318%20256.346H106.682V254.204H99.318V256.346ZM99.318%20253.28H106.682V251.194H99.318V253.28ZM112.898%20252.72H121.13V253.672H117.574V256.136H121.746V257.088H117.574V259.986C118.554%20260.126%20119.73%20260.21%20121.13%20260.224C121.844%20260.224%20122.572%20260.196%20123.328%20260.14L123.146%20261.148H121.578C118.75%20261.148%20116.734%20260.882%20115.502%20260.364C114.578%20259.93%20113.822%20259.258%20113.248%20258.348C112.702%20259.552%20112.03%20260.56%20111.232%20261.372L110.588%20260.574C111.932%20259.146%20112.828%20257.228%20113.304%20254.82L114.284%20254.988C114.116%20255.856%20113.892%20256.654%20113.64%20257.382C114.312%20258.586%20115.152%20259.342%20116.16%20259.664C116.286%20259.706%20116.426%20259.748%20116.566%20259.776V253.672H112.898V252.72ZM122.726%20249.99V252.972H121.746V250.914H112.254V253.042H111.274V249.99H116.622C116.412%20249.486%20116.174%20249.024%20115.922%20248.604L117%20248.436C117.224%20248.898%20117.448%20249.416%20117.644%20249.99H122.726ZM129.894%20248.562C130.776%20249.57%20131.546%20250.69%20132.218%20251.894L131.308%20252.356C130.594%20251.096%20129.81%20249.976%20128.942%20248.996L129.894%20248.562ZM134.766%20249.22L135.76%20249.444C135.13%20252.72%20133.842%20255.366%20131.882%20257.396C133.45%20258.684%20135.27%20259.692%20137.37%20260.42L136.74%20261.358C134.584%20260.546%20132.722%20259.468%20131.126%20258.124C129.544%20259.538%20127.598%20260.616%20125.302%20261.372L124.742%20260.462C126.954%20259.748%20128.816%20258.726%20130.328%20257.41C128.508%20255.66%20127.08%20253.532%20126.03%20251.012L126.954%20250.494C127.934%20252.972%20129.306%20255.044%20131.07%20256.696C132.946%20254.75%20134.178%20252.258%20134.766%20249.22ZM145.294%20257.606H142.774V256.696H146.442V255.856H147.408V256.696H151.076V257.606H148.5C149.116%20258.53%20150.11%20259.342%20151.482%20260.07L150.824%20260.882C149.34%20259.902%20148.276%20258.81%20147.66%20257.606H147.408V261.358H146.442V257.606H146.162C145.476%20258.936%20144.384%20260.042%20142.872%20260.924L142.354%20260.056C143.684%20259.412%20144.664%20258.586%20145.294%20257.606ZM142.69%20254.358V255.352C142.242%20255.59%20141.794%20255.814%20141.346%20256.01V260.126C141.346%20260.882%20140.954%20261.274%20140.184%20261.274H139.064L138.854%20260.308C139.19%20260.35%20139.526%20260.378%20139.834%20260.378C140.17%20260.378%20140.338%20260.21%20140.338%20259.874V256.43C139.862%20256.626%20139.372%20256.794%20138.882%20256.948L138.644%20255.94C139.232%20255.8%20139.792%20255.632%20140.338%20255.436V252.216H138.77V251.25H140.338V248.618H141.346V251.25H142.816V252.216H141.346V255.03C141.794%20254.82%20142.242%20254.596%20142.69%20254.358ZM144.244%20249.066H149.606V251.922H144.244V249.066ZM148.682%20251.124V249.864H145.154V251.124H148.682ZM143.096%20252.762H146.512V255.534H143.096V252.762ZM145.686%20254.806V253.49H143.936V254.806H145.686ZM147.338%20252.762H150.782V255.534H147.338V252.762ZM149.956%20254.806V253.49H148.164V254.806H149.956ZM158.776%20251.53C158.132%20252.888%20157.39%20254.064%20156.55%20255.072L155.836%20254.218C157.068%20252.762%20158.09%20250.844%20158.874%20248.478L159.882%20248.702C159.658%20249.346%20159.434%20249.962%20159.21%20250.536H165.258V251.53H160.554V253.84H164.642V254.82H160.554V257.186H164.726V258.152H160.554V261.414H159.532V251.53H158.776ZM154.296%20253.546C153.848%20254.134%20153.358%20254.694%20152.826%20255.226L152.49%20254.162C154.002%20252.524%20155.108%20250.648%20155.794%20248.52L156.746%20248.968C156.368%20250.06%20155.892%20251.082%20155.332%20252.034V261.414H154.296V253.546Z'%20fill='%23474BFF'%20style='fill:%23474BFF;fill:color(display-p3%200.2784%200.2941%201.0000);fill-opacity:1;'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M382.849%20115.212C383.597%20113.545%20384.881%20112.548%20387.319%20111.144L387.702%20110.851C387.702%20110.851%20385.154%20107.142%20384.807%20106.044C384.49%20105.038%20384.499%20104.351%20384.961%20103.765C385.33%20103.297%20385.519%20103.113%20385.845%20102.925C385.845%20102.925%20386.364%20102.273%20386.949%20101.967C387.614%20101.617%20388.353%20101.608%20388.353%20101.608C388.353%20101.608%20388.595%20101.048%20389.171%20100.996C389.989%20100.922%20390.948%20101.298%20391.688%20101.875C393.355%20103.192%20395.216%20107.203%20396.443%20110.256C397.675%20113.309%20398.59%20116.358%20396.342%20117.569C395.225%20118.173%20393.549%20117.928%20393.205%20117.762C393.205%20117.762%20391.754%20117.727%20390.447%20118.75C388.186%20120.522%20388.951%20120.631%20387.719%20120.881C386.109%20121.209%20382.101%20116.874%20382.849%20115.207V115.212Z'%20fill='url(%23paint8_linear_1875_31197)'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M329.773%20120.588L322.201%20119.638C319.566%20119.328%20317.168%20121.187%20316.838%20123.807C316.508%20126.436%20318.387%20128.828%20321.036%20129.156C321.058%20129.156%20327.432%20129.926%20327.432%20129.926'%20fill='url(%23paint9_linear_1875_31197)'/%3e%3cmask%20id='mask5_1875_31197'%20style='mask-type:luminance'%20maskUnits='userSpaceOnUse'%20x='316'%20y='119'%20width='14'%20height='11'%3e%3cpath%20d='M329.773%20120.588L322.201%20119.638C319.566%20119.328%20317.168%20121.187%20316.838%20123.807C316.508%20126.436%20318.387%20128.828%20321.036%20129.156C321.058%20129.156%20327.432%20129.926%20327.432%20129.926'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3c/mask%3e%3cg%20mask='url(%23mask5_1875_31197)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M329.25%20121.734L324.489%20121.266C324.489%20121.266%20322.505%20120.981%20322.254%20123.304C322.013%20125.565%20324.56%20125.491%20324.56%20125.491L327.459%20125.801'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3c/g%3e%3cpath%20d='M329.773%20120.588L322.201%20119.638C319.566%20119.328%20317.168%20121.187%20316.838%20123.807C316.508%20126.436%20318.387%20128.828%20321.036%20129.156C321.058%20129.156%20327.432%20129.926%20327.432%20129.926'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M360.073%20149.916C378.023%20149.916%20392.577%20152.396%20392.577%20155.458C392.577%20158.52%20378.023%20161%20360.073%20161C342.123%20161%20327.569%20158.52%20327.569%20155.458C327.569%20152.396%20342.123%20149.916%20360.073%20149.916Z'%20fill='%23D1D9F1'%20style='fill:%23D1D9F1;fill:color(display-p3%200.8196%200.8510%200.9451);fill-opacity:1;'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M387.702%20110.851C387.702%20110.851%20388.01%20110.593%20388.749%20111.035L387.702%20110.851Z'%20fill='url(%23paint10_linear_1875_31197)'/%3e%3cpath%20d='M387.702%20110.851C387.702%20110.851%20388.01%20110.593%20388.749%20111.035'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.69111'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M356.971%20154.426C375.185%20154.426%20389.95%20139.746%20389.95%20121.637C389.95%20103.529%20375.185%2088.849%20356.971%2088.849C338.757%2088.849%20323.992%20103.529%20323.992%20121.637C323.992%20139.746%20338.757%20154.426%20356.971%20154.426Z'%20fill='%23D2EAFD'%20style='fill:%23D2EAFD;fill:color(display-p3%200.8235%200.9176%200.9922);fill-opacity:1;'/%3e%3cmask%20id='mask6_1875_31197'%20style='mask-type:luminance'%20maskUnits='userSpaceOnUse'%20x='323'%20y='88'%20width='67'%20height='67'%3e%3cpath%20d='M356.971%20154.426C375.185%20154.426%20389.95%20139.746%20389.95%20121.637C389.95%20103.529%20375.185%2088.849%20356.971%2088.849C338.757%2088.849%20323.992%20103.529%20323.992%20121.637C323.992%20139.746%20338.757%20154.426%20356.971%20154.426Z'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3c/mask%3e%3cg%20mask='url(%23mask6_1875_31197)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M323.148%20118.939C323.148%20118.939%20329.246%20145.774%20351.829%20147.974C384.165%20151.123%20389.326%20124.979%20389.326%20124.979L390.98%20141.107L362.084%20159.049L322.981%20146.767L318.022%20135.425L323.148%20118.934'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3c/g%3e%3cpath%20d='M356.971%20154.426C375.185%20154.426%20389.95%20139.746%20389.95%20121.637C389.95%20103.529%20375.185%2088.849%20356.971%2088.849C338.757%2088.849%20323.992%20103.529%20323.992%20121.637C323.992%20139.746%20338.757%20154.426%20356.971%20154.426Z'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M356.214%2093.5511C366.962%2093.5511%20375.99%20100.882%20376.39%20110.252C376.808%20120.006%20367.785%20128.212%20356.223%20128.212C344.661%20128.212%20335.637%20120.006%20336.047%20110.252C336.438%20100.882%20345.462%2093.5511%20356.214%2093.5511Z'%20fill='white'%20stroke='%233D3DDD'%20style='fill:white;fill-opacity:1;stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M388.696%20124.839C390.443%20124.284%20392.049%20124.568%20394.724%20125.438L395.199%20125.526C395.199%20125.526%20396.277%20121.165%20396.871%20120.176C397.412%20119.271%20397.931%20118.82%20398.679%20118.772C399.277%20118.733%20399.541%20118.755%20399.898%20118.869C399.898%20118.869%20400.734%20118.82%20401.354%20119.048C402.058%20119.306%20402.559%20119.848%20402.559%20119.848C402.559%20119.848%20403.14%20119.656%20403.562%20120.05C404.165%20120.605%20404.526%20121.567%20404.579%20122.499C404.706%20124.612%20402.938%20128.667%20401.468%20131.61C399.999%20134.559%20398.327%20137.27%20395.916%20136.413C394.719%20135.984%20393.782%20134.58%20393.681%20134.217C393.681%20134.217%20392.74%20133.119%20391.099%20132.831C388.261%20132.336%20388.692%20132.975%20387.685%20132.231'%20fill='url(%23paint11_linear_1875_31197)'/%3e%3cpath%20d='M388.696%20124.839C390.443%20124.284%20392.049%20124.568%20394.724%20125.438L395.199%20125.526C395.199%20125.526%20396.277%20121.165%20396.871%20120.176C397.412%20119.271%20397.931%20118.82%20398.679%20118.772C399.277%20118.733%20399.541%20118.755%20399.898%20118.869C399.898%20118.869%20400.734%20118.82%20401.354%20119.048C402.058%20119.306%20402.559%20119.848%20402.559%20119.848C402.559%20119.848%20403.14%20119.656%20403.562%20120.05C404.165%20120.605%20404.526%20121.567%20404.579%20122.499C404.706%20124.612%20402.938%20128.667%20401.468%20131.61C399.999%20134.559%20398.327%20137.27%20395.916%20136.413C394.719%20135.984%20393.782%20134.58%20393.681%20134.217C393.681%20134.217%20392.74%20133.119%20391.099%20132.831C388.261%20132.336%20388.692%20132.975%20387.685%20132.231'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M367.195%20146.412C367.556%20147.729%20369.448%20149.098%20371.617%20152.204C372.492%20153.459%20374.908%20157.409%20377.31%20158.795C377.31%20158.795%20379.408%20160.466%20383.738%20158.594C385.282%20157.929%20386.58%20156.289%20385.748%20154.797C384.965%20153.393%20383.386%20152.278%20379.734%20148.599C377.424%20146.272%20375.625%20143.184%20373.223%20141.614'%20fill='url(%23paint12_linear_1875_31197)'/%3e%3cmask%20id='mask7_1875_31197'%20style='mask-type:luminance'%20maskUnits='userSpaceOnUse'%20x='367'%20y='141'%20width='20'%20height='19'%3e%3cpath%20d='M367.195%20146.412C367.556%20147.729%20369.448%20149.098%20371.617%20152.204C372.492%20153.459%20374.908%20157.409%20377.31%20158.795C377.31%20158.795%20379.408%20160.466%20383.738%20158.594C385.282%20157.929%20386.58%20156.289%20385.748%20154.797C384.965%20153.393%20383.386%20152.278%20379.734%20148.599C377.424%20146.272%20375.625%20143.184%20373.223%20141.614'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3c/mask%3e%3cg%20mask='url(%23mask7_1875_31197)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M373.183%20143.189C373.561%20144.046%20374.573%20144.916%20376.724%20147.497C378.48%20149.601%20379.065%20150.047%20379.993%20149.986C380.921%20149.925%20380.622%20147.65%20377.591%20144.426C374.56%20141.203%20372.488%20141.618%20373.183%20143.189Z'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3c/g%3e%3cpath%20d='M367.195%20146.412C367.556%20147.729%20369.448%20149.098%20371.617%20152.204C372.492%20153.459%20374.908%20157.409%20377.31%20158.795C377.31%20158.795%20379.408%20160.466%20383.738%20158.594C385.282%20157.929%20386.58%20156.289%20385.748%20154.797C384.965%20153.393%20383.386%20152.278%20379.734%20148.599C377.424%20146.272%20375.625%20143.184%20373.223%20141.614'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M352.699%2097.4966L352.941%2099.9111'%20stroke='%23CBD4F3'%20style='stroke:%23CBD4F3;stroke:color(display-p3%200.7961%200.8314%200.9529);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M355.128%20107.876L357.314%20107.15'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M349.245%2098.2228L350.459%20100.637'%20stroke='%23CBD4F3'%20style='stroke:%23CBD4F3;stroke:color(display-p3%200.7961%200.8314%200.9529);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M352.215%20108.117L353.671%20110.772C353.671%20110.772%20354.45%20110.724%20354.643%20110.046C354.837%20109.372%20354.885%20108.117%20354.885%20108.117C354.885%20108.117%20352.017%20106.66%20352.215%20108.117Z'%20fill='%23FF8931'%20stroke='%23FF8931'%20style='fill:%23FF8931;fill:color(display-p3%201.0000%200.5373%200.1922);fill-opacity:1;stroke:%23FF8931;stroke:color(display-p3%201.0000%200.5373%200.1922);stroke-opacity:1;'%20stroke-width='0.69111'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M357.556%20106.91C357.556%20106.91%20358.977%20102.921%20360.468%20103.529C361.96%20104.137%20364.164%20107.299%20363.139%20108.598C362.114%20109.897%20357.556%20106.91%20357.556%20106.91Z'%20fill='%23E19BBF'%20stroke='%233D3DDD'%20style='fill:%23E19BBF;fill:color(display-p3%200.8824%200.6078%200.7490);fill-opacity:1;stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M362.655%20119.223L364.842%20121.637'%20stroke='%23CBD4F3'%20style='stroke:%23CBD4F3;stroke:color(display-p3%200.7961%200.8314%200.9529);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M360.711%20120.185L362.409%20123.566'%20stroke='%23CBD4F3'%20style='stroke:%23CBD4F3;stroke:color(display-p3%200.7961%200.8314%200.9529);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M354.886%20117.53C354.886%20117.53%20354.996%20118.676%20353.672%20118.737C352.347%20118.799%20351.507%20116.45%20352.699%20115.356C353.892%20114.263%20356.901%20114.901%20357.556%20117.285C358.212%20119.673%20355.902%20123.072%20351.731%20121.629C348.599%20120.548%20350.275%20116.559%20350.275%20116.559'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M331.845%20134.13C331.845%20134.13%20325.483%20137.52%20325.457%20137.533C323.037%20138.863%20322.162%20141.885%20323.499%20144.282C324.832%20146.675%20327.859%20147.541%20330.274%20146.233L337.657%20142.279'%20fill='url(%23paint13_linear_1875_31197)'/%3e%3cmask%20id='mask8_1875_31197'%20style='mask-type:luminance'%20maskUnits='userSpaceOnUse'%20x='322'%20y='134'%20width='16'%20height='13'%3e%3cpath%20d='M331.845%20134.13C331.845%20134.13%20325.483%20137.52%20325.457%20137.533C323.037%20138.863%20322.162%20141.885%20323.499%20144.282C324.832%20146.675%20327.859%20147.541%20330.274%20146.233L337.657%20142.279'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3c/mask%3e%3cg%20mask='url(%23mask8_1875_31197)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M336.381%20138.123L332.065%20140.695C332.065%20140.695%20330.133%20141.793%20328.888%20139.326C328.193%20137.948%20330.19%20136.662%20330.19%20136.662L332.782%20135.118'%20fill='url(%23paint14_linear_1875_31197)'/%3e%3c/g%3e%3cpath%20d='M331.845%20134.13C331.845%20134.13%20325.483%20137.52%20325.457%20137.533C323.037%20138.863%20322.162%20141.885%20323.499%20144.282C324.832%20146.675%20327.859%20147.541%20330.274%20146.233L337.657%20142.279'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M347.6%20104.981C347.6%20104.981%20347.776%20106.564%20346.144%20106.429C344.507%20106.293%20343.94%20103.577%20346.144%20102.807C348.348%20102.041%20350.112%20103.494%20350.271%20105.221C350.429%20106.949%20348.999%20109.539%20345.656%20108.843C342.312%20108.148%20342.985%20105.221%20342.985%20105.221'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M395.198%20125.526C395.198%20125.526%20395.885%20125.837%20396.14%20127.013'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.69111'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M402.854%20119.8C402.854%20119.8%20402.317%20119.748%20402.089%20120.553C401.86%20121.357%20401.904%20121.235%20401.904%20121.235'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M400.201%20118.938C400.201%20118.938%20399.774%20118.938%20399.501%20119.59C399.277%20120.133%20399.347%20120.338%20399.347%20120.338'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M388.353%20101.608C388.353%20101.608%20387.952%20102.505%20388.749%20103.196'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M385.845%20102.929C385.845%20102.929%20385.533%20103.634%20386.281%20104.22'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M336.333%20132.984C336.333%20132.984%20338.07%20135.866%20342.259%20138.01C344.916%20139.37%20347.521%20139.58%20348.097%20137.052C348.387%20135.779%20347.749%20134.445%20345.668%20133.373C344.203%20132.621%20343.103%20131.733%20341.968%20130.578C340.428%20129.012%20339.104%20127.665%20337.652%20128.216C335.637%20128.986%20335.329%20131.514%20336.333%20132.984Z'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3cpath%20d='M381.437%20159.329C381.437%20159.329%20382.361%20159.128%20382.022%20158.152C381.767%20157.409%20381.173%20156.971%20381.173%20156.971'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M384.512%20158.166C384.512%20158.166%20385.031%20157.514%20384.71%20156.853C384.354%20156.123%20383.795%20155.773%20383.795%20155.773'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'/%3e%3cpath%20d='M377.262%20156.591C377.416%20156.67%20378.19%20157.531%20379.268%20157.488C380.033%20157.457%20380.293%20157.063%20380.35%20156.517C380.412%20155.904%20379.703%20155.266%20379.013%20154.828'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M323.953%20141.264C323.953%20141.264%20324.353%20140.14%20325.061%20139.287C325.668%20138.556%20326.214%20138.303%20326.619%20138.469C327.103%20138.67%20327.437%20139.23%20326.834%20139.825C326.253%20140.398%20325.761%20141.295%20325.387%20141.986C325.035%20142.642%20323.869%20142.073%20323.953%20141.264Z'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M318.968%20121.655C318.968%20121.655%20319.667%20121.029%20320.472%20120.71C321.163%20120.434%20321.634%20120.461%20321.85%20120.727C322.105%20121.047%20322.127%20121.554%20321.489%20121.738C320.877%20121.917%20320.2%20122.35%20319.685%20122.687C319.197%20123.006%20318.611%20122.184%20318.972%20121.659L318.968%20121.655Z'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3cmask%20id='mask9_1875_31197'%20style='mask-type:luminance'%20maskUnits='userSpaceOnUse'%20x='301'%20y='61'%20width='118'%20height='72'%3e%3cpath%20d='M418.5%2061H301.5V132.111H418.5V61Z'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3c/mask%3e%3cg%20mask='url(%23mask9_1875_31197)'%3e%3cpath%20opacity='0.8'%20d='M343.675%20132.245L389.382%20126.891L445.243%20105.409C445.243%20105.409%20423.839%2070.2809%20378.485%2061.8782C333.13%2053.4755%20290.357%20108.139%20290.357%20108.139L343.675%20132.245Z'%20fill='url(%23paint15_radial_1875_31197)'/%3e%3c/g%3e%3cpath%20d='M390.649%20126.873L397.442%20119.201C397.442%20119.201%20398.678%20117.053%20397.442%20115.925C396.205%20114.796%20377.476%2098.9401%20377.476%2098.9401C377.476%2098.9401%20375.932%2098.0565%20375.008%2099.4694C374.084%20100.882%20370.274%20108.248%20370.274%20108.248L390.653%20126.869L390.649%20126.873Z'%20fill='%23CDE3FD'%20stroke='%233D3DDD'%20style='fill:%23CDE3FD;fill:color(display-p3%200.8039%200.8902%200.9922);fill-opacity:1;stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M389.641%20126.598L390.235%2097.9297L374.216%2081.8854C374.216%2081.8854%20372.316%2080.5863%20369.232%2080.8225C366.148%2081.0587%20328.646%2086.6051%20328.646%2086.6051C328.646%2086.6051%20327.22%2086.487%20327.102%2088.3766C326.983%2090.2662%20327.102%20113.821%20327.102%20113.821L343.899%20130.972L389.641%20126.606V126.598Z'%20fill='white'%20stroke='%233D3DDD'%20style='fill:white;fill-opacity:1;stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M344.55%20106.953C344.55%20106.953%20344.343%20103.913%20345.412%20103.795C346.481%20103.677%20389.883%2098.5027%20389.883%2098.5027L389.439%20126.449L343.903%20130.963L344.55%20106.953Z'%20fill='%23D1EAFE'%20style='fill:%23D1EAFE;fill:color(display-p3%200.8196%200.9176%200.9961);fill-opacity:1;'/%3e%3cpath%20d='M328.409%2088.954C328.765%2088.954%20342.531%20102.584%20342.531%20102.584C342.531%20102.584%20343.38%20102.947%20343.899%20105.007C344.436%20107.137%20344.141%20130.189%20344.141%20130.543C344.141%20130.897%20327.379%20114.018%20327.379%20114.018V90.0825C327.379%2090.0825%20327.344%2088.954%20328.409%2088.954Z'%20fill='%23E2E8FE'%20style='fill:%23E2E8FE;fill:color(display-p3%200.8863%200.9098%200.9961);fill-opacity:1;'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M344.273%20131.606L389.012%20127.241C389.012%20127.241%20390.794%20126.886%20391.265%20126.06C391.736%20125.233%20394.824%20116.913%20394.824%20116.913C394.824%20116.913%20395.18%20114.263%20393.161%20114.026C391.142%20113.79%20351.511%20118.296%20351.511%20118.296C351.511%20118.296%20348.664%20118.746%20348.07%20120.4C347.476%20122.053%20344.273%20131.606%20344.273%20131.606Z'%20fill='%23878EFF'%20stroke='%233D3DDD'%20style='fill:%23878EFF;fill:color(display-p3%200.5294%200.5569%201.0000);fill-opacity:1;stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M325.821%20114.101L343.622%20131.689V122.21C343.622%20122.21%20343.741%20121.191%20342.553%20119.892C341.365%20118.593%20324.634%20102.374%20324.634%20102.374C324.634%20102.374%20322.852%20101.84%20322.971%20103.494C323.089%20105.147%20325.817%20114.105%20325.817%20114.105L325.821%20114.101Z'%20fill='%23878EFF'%20stroke='%233D3DDD'%20style='fill:%23878EFF;fill:color(display-p3%200.5294%200.5569%201.0000);fill-opacity:1;stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M329.24%2088.954L343.363%20103.113C343.363%20103.113%20344.075%20103.703%20345.501%20103.585C346.926%20103.467%20388.577%2098.6295%20388.577%2098.6295'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M344.55%20105.589V130.543'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M368.497%2075.3681L367.159%2069.5417'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M374.727%2076.619L380.688%2069.0081'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M379.355%2080.7919L383.896%2080.337'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M339.014%20188.616V189.442C338.356%20189.498%20337.67%20189.568%20336.956%20189.638V190.716H336.032V189.708C335.108%20189.764%20334.128%20189.834%20333.12%20189.89L332.994%20188.994C334.058%20188.938%20335.08%20188.896%20336.032%20188.84V187.678H333.428L333.204%20186.88C333.596%20186.432%20333.974%20185.9%20334.31%20185.27H332.812V184.374H334.758C334.884%20184.066%20335.01%20183.758%20335.122%20183.45L336.13%20183.618C336.032%20183.87%20335.934%20184.122%20335.822%20184.374H339.238V185.27H335.402C335.094%20185.858%20334.758%20186.39%20334.408%20186.852H336.032V185.928H336.956V186.852H339.14V187.678H336.956V188.784C337.684%20188.728%20338.37%20188.672%20339.014%20188.616ZM340.974%20187.692C340.82%20188.868%20340.442%20189.89%20339.84%20190.758L339.14%20190.03C339.756%20189.12%20340.092%20188.042%20340.12%20186.782V184.584C341.856%20184.416%20343.228%20184.108%20344.208%20183.66L344.852%20184.416C343.816%20184.864%20342.556%20185.186%20341.044%20185.354V186.81H345.244V187.692H343.76V190.73H342.794V187.692H340.974ZM343.676%20191.136V196.4H342.64V195.854H335.528V196.4H334.492V191.136H343.676ZM335.528%20194.986H342.64V193.894H335.528V194.986ZM335.528%20193.082H342.64V191.99H335.528V193.082ZM347.862%20184.318H357.914V185.298H352.902V186.236C352.874%20187.104%20352.818%20187.93%20352.72%20188.686H359.048V189.652H354.708V194.538C354.708%20194.986%20354.932%20195.224%20355.38%20195.224H357.158C357.494%20195.224%20357.746%20195.126%20357.9%20194.944C358.096%20194.72%20358.222%20194.076%20358.292%20192.984L359.244%20193.292C359.132%20194.664%20358.922%20195.49%20358.614%20195.798C358.348%20196.05%20357.928%20196.176%20357.34%20196.176H355.072C354.148%20196.176%20353.7%20195.7%20353.7%20194.748V189.652H352.566C352.342%20190.87%20351.992%20191.92%20351.516%20192.816C350.648%20194.328%20349.248%20195.518%20347.302%20196.358L346.742%20195.462C348.674%20194.594%20350.004%20193.46%20350.76%20192.032C351.096%20191.332%20351.348%20190.534%20351.53%20189.652H346.924V188.686H351.698C351.81%20187.93%20351.866%20187.104%20351.88%20186.236V185.298H347.862V184.318ZM369.212%20186.67L369.03%20187.398C369.38%20189.036%20369.828%20190.45%20370.388%20191.626C370.934%20190.212%20371.228%20188.56%20371.284%20186.67H369.212ZM369.926%20192.634C369.38%20191.556%20368.918%20190.324%20368.54%20188.924C368.288%20189.568%20368.008%20190.142%20367.714%20190.646L367.084%20189.876C367.91%20188.308%20368.47%20186.194%20368.75%20183.534L369.73%20183.702C369.646%20184.416%20369.534%20185.088%20369.422%20185.704H373.118V186.67H372.208C372.138%20189.008%20371.704%20191.01%20370.92%20192.662C371.648%20193.922%20372.502%20194.888%20373.51%20195.574L372.964%20196.4C371.984%20195.7%20371.144%20194.748%20370.444%20193.572C369.772%20194.692%20368.904%20195.63%20367.854%20196.386L367.336%20195.546C368.428%20194.79%20369.282%20193.824%20369.926%20192.634ZM363.29%20190.072L364.228%20190.184C364.13%20190.45%20364.032%20190.702%20363.948%20190.954H366.874V191.78C366.566%20192.704%20366.048%20193.502%20365.32%20194.174C365.992%20194.482%20366.636%20194.79%20367.252%20195.126L366.706%20195.91C366.09%20195.546%20365.376%20195.168%20364.55%20194.804C363.626%20195.448%20362.464%20195.966%20361.064%20196.358L360.588%20195.518C361.736%20195.21%20362.73%20194.832%20363.542%20194.37C362.926%20194.104%20362.282%20193.838%20361.596%20193.586C361.96%20192.97%20362.282%20192.396%20362.562%20191.836H360.91V190.954H362.954C363.08%20190.646%20363.192%20190.352%20363.29%20190.072ZM364.396%20193.782C365.096%20193.222%20365.628%20192.564%20365.964%20191.836H363.556C363.332%20192.312%20363.08%20192.76%20362.8%20193.18C363.36%20193.376%20363.892%20193.572%20364.396%20193.782ZM362.016%20183.828C362.352%20184.374%20362.632%20184.962%20362.884%20185.578L362.156%20185.914C361.862%20185.228%20361.554%20184.626%20361.218%20184.094L362.016%20183.828ZM366.272%20183.786L367%20184.122C366.72%20184.738%20366.37%20185.34%20365.922%20185.928L365.208%20185.564C365.656%20184.962%20366.02%20184.374%20366.272%20183.786ZM360.938%20186.25H363.668V183.576H364.606V186.25H367.154V187.132H364.606V187.286C365.362%20187.664%20366.146%20188.098%20366.93%20188.574L366.412%20189.358C365.712%20188.798%20365.11%20188.35%20364.606%20188.014V189.834H363.668V187.174C363.206%20188.28%20362.366%20189.232%20361.162%20190.044L360.672%20189.232C361.75%20188.602%20362.506%20187.902%20362.926%20187.132H360.938V186.25ZM376.296%20196.274H375.106L374.896%20195.322C375.26%20195.364%20375.624%20195.392%20375.96%20195.392C376.31%20195.392%20376.492%20195.182%20376.492%20194.79V191.36C375.932%20191.57%20375.386%20191.766%20374.84%20191.934L374.588%20190.954C375.232%20190.8%20375.876%20190.604%20376.492%20190.38V187.216H374.812V186.25H376.492V183.604H377.472V186.25H378.816V187.216H377.472V189.974C377.92%20189.778%20378.354%20189.568%20378.774%20189.344V190.338C378.34%20190.562%20377.906%20190.758%20377.472%20190.954V195.042C377.472%20195.854%20377.08%20196.274%20376.296%20196.274ZM380.482%20190.086C380.314%20192.48%20379.768%20194.58%20378.844%20196.4L378.06%20195.7C379.054%20193.852%20379.558%20191.444%20379.572%20188.504V184.122H386.95V187.524H384.318V189.176H387.314V190.086H384.318V191.808H386.67V196.4H385.732V195.714H381.938V196.4H381V191.808H383.338V190.086H380.482ZM383.338%20187.524H380.552V188.504C380.552%20188.728%20380.538%20188.952%20380.538%20189.176H383.338V187.524ZM381.938%20194.818H385.732V192.704H381.938V194.818ZM385.97%20185.06H380.552V186.614H385.97V185.06Z'%20fill='%23121212'%20style='fill:%23121212;fill:color(display-p3%200.0706%200.0706%200.0706);fill-opacity:1;'/%3e%3cpath%20d='M344.824%20214.322V222.372H343.844V221.784H338.818V222.372H337.838V214.322H344.824ZM338.818%20220.846H340.876V218.536H338.818V220.846ZM341.8%20220.846H343.844V218.536H341.8V220.846ZM338.818%20217.626H340.876V215.26H338.818V217.626ZM341.8%20215.26V217.626H343.844V215.26H341.8ZM334.324%20222.218H333.036L332.826%20221.252C333.218%20221.294%20333.61%20221.322%20333.974%20221.322C334.324%20221.322%20334.506%20221.126%20334.506%20220.762V217.318C333.918%20217.542%20333.316%20217.752%20332.728%20217.948L332.476%20216.94C333.162%20216.758%20333.834%20216.548%20334.506%20216.296V213.09H332.742V212.11H334.506V209.548H335.514V212.11H336.872V213.09H335.514V215.89C336.046%20215.652%20336.564%20215.386%20337.068%20215.106V216.114C336.55%20216.394%20336.032%20216.646%20335.514%20216.884V221.014C335.514%20221.812%20335.108%20222.218%20334.324%20222.218ZM339.14%20209.59H340.092V211.186H342.528V209.59H343.48V211.186H345.328V212.124H343.48V213.692H342.528V212.124H340.092V213.678H339.14V212.124H337.292V211.186H339.14V209.59ZM356.234%20214.014C357.536%20215.75%20358.53%20217.248%20359.216%20218.536L358.39%20219.124C357.676%20217.724%20356.71%20216.184%20355.492%20214.49L356.234%20214.014ZM347.708%20209.786C348.66%20210.514%20349.472%20211.228%20350.13%20211.956L349.416%20212.67C348.828%20211.984%20348.03%20211.242%20347.008%20210.444L347.708%20209.786ZM355.954%20222.148C355.198%20222.148%20354.372%20222.134%20353.49%20222.12C352.594%20222.106%20351.866%20222.022%20351.306%20221.868C350.746%20221.7%20350.256%20221.35%20349.836%20220.846C349.64%20220.608%20349.458%20220.496%20349.29%20220.496C348.954%20220.496%20348.408%20221.14%20347.638%20222.428L346.882%20221.742C347.624%20220.566%20348.282%20219.852%20348.856%20219.6V215.344H346.854V214.42H349.794V219.656C349.906%20219.74%20350.018%20219.852%20350.13%20219.978C350.466%20220.384%20350.816%20220.678%20351.208%20220.86C351.642%20221.056%20352.272%20221.168%20353.084%20221.196C353.812%20221.21%20354.722%20221.224%20355.814%20221.224C356.458%20221.224%20357.13%20221.21%20357.816%20221.196C358.488%20221.182%20359.006%20221.168%20359.37%20221.14L359.132%20222.148H355.954ZM353.77%20213.16H350.606V212.222H354.386V209.646H355.366V212.222H359.132V213.16H355.366V220.524H354.386V213.944C353.49%20216.03%20352.398%20217.78%20351.082%20219.208L350.41%20218.424C351.768%20217.052%20352.888%20215.302%20353.77%20213.16ZM357.34%20209.576C357.788%20210.178%20358.18%20210.822%20358.516%20211.508L357.718%20211.872C357.354%20211.102%20356.948%20210.43%20356.514%20209.842L357.34%20209.576ZM360.896%20211.928H366.692C366.314%20211.186%20365.852%20210.486%20365.292%20209.828L366.3%20209.464C366.832%20210.136%20367.308%20210.962%20367.756%20211.928H373.104V212.936H370.92C370.234%20215.148%20369.198%20217.01%20367.826%20218.494C369.31%20219.754%20371.172%20220.79%20373.412%20221.616L372.866%20222.456C370.542%20221.588%20368.638%20220.51%20367.126%20219.208C365.53%20220.678%20363.542%20221.756%20361.162%20222.442L360.63%20221.56C362.982%20220.93%20364.914%20219.936%20366.426%20218.564C364.802%20216.968%20363.682%20215.092%20363.052%20212.936H360.896V211.928ZM364.046%20212.936C364.648%20214.826%20365.67%20216.464%20367.126%20217.864C368.372%20216.506%20369.282%20214.868%20369.87%20212.936H364.046ZM380.048%20211.802L380.958%20212.068C380.706%20212.404%20380.468%20212.712%20380.244%20213.006H386.586V213.818H384.234C383.73%20214.476%20383.198%20215.008%20382.624%20215.428C383.856%20215.736%20385.13%20216.114%20386.432%20216.548L385.844%20217.318C384.444%20216.814%20383.03%20216.38%20381.616%20216.002C380.146%20216.688%20378.228%20217.052%20375.848%20217.08L375.302%20216.254C377.43%20216.254%20379.11%20216.058%20380.342%20215.666C379.362%20215.414%20378.396%20215.204%20377.43%20215.022C377.794%20214.602%20378.144%20214.21%20378.48%20213.818H375.442V213.006H379.138C379.46%20212.6%20379.768%20212.194%20380.048%20211.802ZM381.504%20215.148C382.176%20214.756%20382.736%20214.322%20383.156%20213.818H379.6C379.348%20214.112%20379.11%20214.378%20378.9%20214.602C379.754%20214.742%20380.622%20214.924%20381.504%20215.148ZM386.628%20210.668V212.642H385.676V211.522H376.324V212.642H375.372V210.668H380.552C380.37%20210.304%20380.174%20209.982%20379.964%20209.674L381.014%20209.506C381.21%20209.856%20381.378%20210.248%20381.546%20210.668H386.628ZM375.008%20217.892H380.51V216.8H381.546V217.892H387.006V218.788H382.456C383.464%20219.754%20385.046%20220.524%20387.188%20221.098L386.754%20221.98C384.318%20221.182%20382.582%20220.132%20381.546%20218.844V222.372H380.51V218.802C379.614%20220.062%20377.906%20221.154%20375.386%20222.078L374.826%20221.182C377.15%20220.482%20378.746%20219.684%20379.614%20218.788H375.008V217.892Z'%20fill='%23666666'%20style='fill:%23666666;fill:color(display-p3%200.4000%200.4000%200.4000);fill-opacity:1;'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M588.849%20115.212C589.597%20113.545%20590.881%20112.548%20593.319%20111.144L593.702%20110.851C593.702%20110.851%20591.154%20107.142%20590.807%20106.044C590.49%20105.038%20590.499%20104.351%20590.961%20103.765C591.33%20103.297%20591.519%20103.113%20591.845%20102.925C591.845%20102.925%20592.364%20102.273%20592.949%20101.967C593.614%20101.617%20594.353%20101.608%20594.353%20101.608C594.353%20101.608%20594.595%20101.048%20595.171%20100.996C595.989%20100.922%20596.948%20101.298%20597.688%20101.875C599.355%20103.192%20601.216%20107.203%20602.443%20110.256C603.675%20113.309%20604.59%20116.358%20602.342%20117.569C601.225%20118.173%20599.549%20117.928%20599.205%20117.762C599.205%20117.762%20597.754%20117.727%20596.447%20118.75C594.186%20120.522%20594.951%20120.631%20593.719%20120.881C592.109%20121.209%20588.101%20116.874%20588.849%20115.207V115.212Z'%20fill='url(%23paint16_linear_1875_31197)'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M535.773%20120.588L528.201%20119.638C525.566%20119.328%20523.168%20121.187%20522.838%20123.807C522.508%20126.436%20524.387%20128.828%20527.036%20129.156C527.058%20129.156%20533.432%20129.926%20533.432%20129.926'%20fill='url(%23paint17_linear_1875_31197)'/%3e%3cmask%20id='mask10_1875_31197'%20style='mask-type:luminance'%20maskUnits='userSpaceOnUse'%20x='522'%20y='119'%20width='14'%20height='11'%3e%3cpath%20d='M535.773%20120.588L528.201%20119.638C525.566%20119.328%20523.168%20121.187%20522.838%20123.807C522.508%20126.436%20524.387%20128.828%20527.036%20129.156C527.058%20129.156%20533.432%20129.926%20533.432%20129.926'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3c/mask%3e%3cg%20mask='url(%23mask10_1875_31197)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M535.25%20121.734L530.489%20121.266C530.489%20121.266%20528.505%20120.981%20528.254%20123.304C528.013%20125.565%20530.56%20125.491%20530.56%20125.491L533.459%20125.801'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3c/g%3e%3cpath%20d='M535.773%20120.588L528.201%20119.638C525.566%20119.328%20523.168%20121.187%20522.838%20123.807C522.508%20126.436%20524.387%20128.828%20527.036%20129.156C527.058%20129.156%20533.432%20129.926%20533.432%20129.926'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M566.073%20149.916C584.023%20149.916%20598.577%20152.396%20598.577%20155.458C598.577%20158.52%20584.023%20161%20566.073%20161C548.123%20161%20533.569%20158.52%20533.569%20155.458C533.569%20152.396%20548.123%20149.916%20566.073%20149.916Z'%20fill='%23D1D9F1'%20style='fill:%23D1D9F1;fill:color(display-p3%200.8196%200.8510%200.9451);fill-opacity:1;'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M593.702%20110.851C593.702%20110.851%20594.01%20110.593%20594.749%20111.035L593.702%20110.851Z'%20fill='url(%23paint18_linear_1875_31197)'/%3e%3cpath%20d='M593.702%20110.851C593.702%20110.851%20594.01%20110.593%20594.749%20111.035'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.69111'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M562.971%20154.426C581.185%20154.426%20595.95%20139.746%20595.95%20121.637C595.95%20103.529%20581.185%2088.849%20562.971%2088.849C544.757%2088.849%20529.992%20103.529%20529.992%20121.637C529.992%20139.746%20544.757%20154.426%20562.971%20154.426Z'%20fill='%23D2EAFD'%20style='fill:%23D2EAFD;fill:color(display-p3%200.8235%200.9176%200.9922);fill-opacity:1;'/%3e%3cmask%20id='mask11_1875_31197'%20style='mask-type:luminance'%20maskUnits='userSpaceOnUse'%20x='529'%20y='88'%20width='67'%20height='67'%3e%3cpath%20d='M562.971%20154.426C581.185%20154.426%20595.95%20139.746%20595.95%20121.637C595.95%20103.529%20581.185%2088.849%20562.971%2088.849C544.757%2088.849%20529.992%20103.529%20529.992%20121.637C529.992%20139.746%20544.757%20154.426%20562.971%20154.426Z'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3c/mask%3e%3cg%20mask='url(%23mask11_1875_31197)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M529.148%20118.939C529.148%20118.939%20535.246%20145.774%20557.829%20147.974C590.165%20151.123%20595.326%20124.979%20595.326%20124.979L596.98%20141.107L568.084%20159.049L528.981%20146.767L524.022%20135.425L529.148%20118.934'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3c/g%3e%3cpath%20d='M562.971%20154.426C581.185%20154.426%20595.95%20139.746%20595.95%20121.637C595.95%20103.529%20581.185%2088.849%20562.971%2088.849C544.757%2088.849%20529.992%20103.529%20529.992%20121.637C529.992%20139.746%20544.757%20154.426%20562.971%20154.426Z'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M562.214%2093.5511C572.962%2093.5511%20581.99%20100.882%20582.39%20110.252C582.808%20120.006%20573.785%20128.212%20562.223%20128.212C550.661%20128.212%20541.637%20120.006%20542.047%20110.252C542.438%20100.882%20551.462%2093.5511%20562.214%2093.5511Z'%20fill='white'%20stroke='%233D3DDD'%20style='fill:white;fill-opacity:1;stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M594.696%20124.839C596.443%20124.284%20598.049%20124.568%20600.724%20125.438L601.199%20125.526C601.199%20125.526%20602.277%20121.165%20602.871%20120.176C603.412%20119.271%20603.931%20118.82%20604.679%20118.772C605.277%20118.733%20605.541%20118.755%20605.898%20118.869C605.898%20118.869%20606.734%20118.82%20607.354%20119.048C608.058%20119.306%20608.559%20119.848%20608.559%20119.848C608.559%20119.848%20609.14%20119.656%20609.562%20120.05C610.165%20120.605%20610.526%20121.567%20610.579%20122.499C610.706%20124.612%20608.938%20128.667%20607.468%20131.61C605.999%20134.559%20604.327%20137.27%20601.916%20136.413C600.719%20135.984%20599.782%20134.58%20599.681%20134.217C599.681%20134.217%20598.74%20133.119%20597.099%20132.831C594.261%20132.336%20594.692%20132.975%20593.685%20132.231'%20fill='url(%23paint19_linear_1875_31197)'/%3e%3cpath%20d='M594.696%20124.839C596.443%20124.284%20598.049%20124.568%20600.724%20125.438L601.199%20125.526C601.199%20125.526%20602.277%20121.165%20602.871%20120.176C603.412%20119.271%20603.931%20118.82%20604.679%20118.772C605.277%20118.733%20605.541%20118.755%20605.898%20118.869C605.898%20118.869%20606.734%20118.82%20607.354%20119.048C608.058%20119.306%20608.559%20119.848%20608.559%20119.848C608.559%20119.848%20609.14%20119.656%20609.562%20120.05C610.165%20120.605%20610.526%20121.567%20610.579%20122.499C610.706%20124.612%20608.938%20128.667%20607.468%20131.61C605.999%20134.559%20604.327%20137.27%20601.916%20136.413C600.719%20135.984%20599.782%20134.58%20599.681%20134.217C599.681%20134.217%20598.74%20133.119%20597.099%20132.831C594.261%20132.336%20594.692%20132.975%20593.685%20132.231'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M573.195%20146.412C573.556%20147.729%20575.448%20149.098%20577.617%20152.204C578.492%20153.459%20580.908%20157.409%20583.31%20158.795C583.31%20158.795%20585.408%20160.466%20589.738%20158.594C591.282%20157.929%20592.58%20156.289%20591.748%20154.797C590.965%20153.393%20589.386%20152.278%20585.734%20148.599C583.424%20146.272%20581.625%20143.184%20579.223%20141.614'%20fill='url(%23paint20_linear_1875_31197)'/%3e%3cmask%20id='mask12_1875_31197'%20style='mask-type:luminance'%20maskUnits='userSpaceOnUse'%20x='573'%20y='141'%20width='20'%20height='19'%3e%3cpath%20d='M573.195%20146.412C573.556%20147.729%20575.448%20149.098%20577.617%20152.204C578.492%20153.459%20580.908%20157.409%20583.31%20158.795C583.31%20158.795%20585.408%20160.466%20589.738%20158.594C591.282%20157.929%20592.58%20156.289%20591.748%20154.797C590.965%20153.393%20589.386%20152.278%20585.734%20148.599C583.424%20146.272%20581.625%20143.184%20579.223%20141.614'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3c/mask%3e%3cg%20mask='url(%23mask12_1875_31197)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M579.183%20143.189C579.561%20144.046%20580.573%20144.916%20582.724%20147.497C584.48%20149.601%20585.065%20150.047%20585.993%20149.986C586.921%20149.925%20586.622%20147.65%20583.591%20144.426C580.56%20141.203%20578.488%20141.618%20579.183%20143.189Z'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3c/g%3e%3cpath%20d='M573.195%20146.412C573.556%20147.729%20575.448%20149.098%20577.617%20152.204C578.492%20153.459%20580.908%20157.409%20583.31%20158.795C583.31%20158.795%20585.408%20160.466%20589.738%20158.594C591.282%20157.929%20592.58%20156.289%20591.748%20154.797C590.965%20153.393%20589.386%20152.278%20585.734%20148.599C583.424%20146.272%20581.625%20143.184%20579.223%20141.614'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M558.699%2097.4966L558.941%2099.9111'%20stroke='%23CBD4F3'%20style='stroke:%23CBD4F3;stroke:color(display-p3%200.7961%200.8314%200.9529);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M561.128%20107.876L563.314%20107.15'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M555.245%2098.2228L556.459%20100.637'%20stroke='%23CBD4F3'%20style='stroke:%23CBD4F3;stroke:color(display-p3%200.7961%200.8314%200.9529);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M558.215%20108.117L559.671%20110.772C559.671%20110.772%20560.45%20110.724%20560.643%20110.046C560.837%20109.372%20560.885%20108.117%20560.885%20108.117C560.885%20108.117%20558.017%20106.66%20558.215%20108.117Z'%20fill='%23FF8931'%20stroke='%23FF8931'%20style='fill:%23FF8931;fill:color(display-p3%201.0000%200.5373%200.1922);fill-opacity:1;stroke:%23FF8931;stroke:color(display-p3%201.0000%200.5373%200.1922);stroke-opacity:1;'%20stroke-width='0.69111'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M563.556%20106.91C563.556%20106.91%20564.977%20102.921%20566.468%20103.529C567.96%20104.137%20570.164%20107.299%20569.139%20108.598C568.114%20109.897%20563.556%20106.91%20563.556%20106.91Z'%20fill='%23E19BBF'%20stroke='%233D3DDD'%20style='fill:%23E19BBF;fill:color(display-p3%200.8824%200.6078%200.7490);fill-opacity:1;stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M568.655%20119.223L570.842%20121.637'%20stroke='%23CBD4F3'%20style='stroke:%23CBD4F3;stroke:color(display-p3%200.7961%200.8314%200.9529);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M566.711%20120.185L568.409%20123.566'%20stroke='%23CBD4F3'%20style='stroke:%23CBD4F3;stroke:color(display-p3%200.7961%200.8314%200.9529);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M560.886%20117.53C560.886%20117.53%20560.996%20118.676%20559.672%20118.737C558.347%20118.799%20557.507%20116.45%20558.699%20115.356C559.892%20114.263%20562.901%20114.901%20563.556%20117.285C564.212%20119.673%20561.902%20123.072%20557.731%20121.629C554.599%20120.548%20556.275%20116.559%20556.275%20116.559'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M537.845%20134.13C537.845%20134.13%20531.483%20137.52%20531.457%20137.533C529.037%20138.863%20528.162%20141.885%20529.499%20144.282C530.832%20146.675%20533.859%20147.541%20536.274%20146.233L543.657%20142.279'%20fill='url(%23paint21_linear_1875_31197)'/%3e%3cmask%20id='mask13_1875_31197'%20style='mask-type:luminance'%20maskUnits='userSpaceOnUse'%20x='528'%20y='134'%20width='16'%20height='13'%3e%3cpath%20d='M537.845%20134.13C537.845%20134.13%20531.483%20137.52%20531.457%20137.533C529.037%20138.863%20528.162%20141.885%20529.499%20144.282C530.832%20146.675%20533.859%20147.541%20536.274%20146.233L543.657%20142.279'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3c/mask%3e%3cg%20mask='url(%23mask13_1875_31197)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M542.381%20138.123L538.065%20140.695C538.065%20140.695%20536.133%20141.793%20534.888%20139.326C534.193%20137.948%20536.19%20136.662%20536.19%20136.662L538.782%20135.118'%20fill='url(%23paint22_linear_1875_31197)'/%3e%3c/g%3e%3cpath%20d='M537.845%20134.13C537.845%20134.13%20531.483%20137.52%20531.457%20137.533C529.037%20138.863%20528.162%20141.885%20529.499%20144.282C530.832%20146.675%20533.859%20147.541%20536.274%20146.233L543.657%20142.279'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M553.6%20104.981C553.6%20104.981%20553.776%20106.564%20552.144%20106.429C550.507%20106.293%20549.94%20103.577%20552.144%20102.807C554.348%20102.041%20556.112%20103.494%20556.271%20105.221C556.429%20106.949%20554.999%20109.539%20551.656%20108.843C548.312%20108.148%20548.985%20105.221%20548.985%20105.221'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M601.198%20125.526C601.198%20125.526%20601.885%20125.837%20602.14%20127.013'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.69111'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M608.854%20119.8C608.854%20119.8%20608.317%20119.748%20608.089%20120.553C607.86%20121.357%20607.904%20121.235%20607.904%20121.235'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M606.201%20118.938C606.201%20118.938%20605.774%20118.938%20605.501%20119.59C605.277%20120.133%20605.347%20120.338%20605.347%20120.338'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M594.353%20101.608C594.353%20101.608%20593.952%20102.505%20594.749%20103.196'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M591.845%20102.929C591.845%20102.929%20591.533%20103.634%20592.281%20104.22'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M542.333%20132.984C542.333%20132.984%20544.07%20135.866%20548.259%20138.01C550.916%20139.37%20553.521%20139.58%20554.097%20137.052C554.387%20135.779%20553.749%20134.445%20551.668%20133.373C550.203%20132.621%20549.103%20131.733%20547.968%20130.578C546.428%20129.012%20545.104%20127.665%20543.652%20128.216C541.637%20128.986%20541.329%20131.514%20542.333%20132.984Z'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3cpath%20d='M587.437%20159.329C587.437%20159.329%20588.361%20159.128%20588.022%20158.152C587.767%20157.409%20587.173%20156.971%20587.173%20156.971'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M590.512%20158.166C590.512%20158.166%20591.031%20157.514%20590.71%20156.853C590.354%20156.123%20589.795%20155.773%20589.795%20155.773'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'/%3e%3cpath%20d='M583.262%20156.591C583.416%20156.67%20584.19%20157.531%20585.268%20157.488C586.033%20157.457%20586.293%20157.063%20586.35%20156.517C586.412%20155.904%20585.703%20155.266%20585.013%20154.828'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M529.953%20141.264C529.953%20141.264%20530.353%20140.14%20531.061%20139.287C531.668%20138.556%20532.214%20138.303%20532.619%20138.469C533.103%20138.67%20533.437%20139.23%20532.834%20139.825C532.253%20140.398%20531.761%20141.295%20531.387%20141.986C531.035%20142.642%20529.869%20142.073%20529.953%20141.264Z'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M524.968%20121.655C524.968%20121.655%20525.667%20121.029%20526.472%20120.71C527.163%20120.434%20527.634%20120.461%20527.85%20120.727C528.105%20121.047%20528.127%20121.554%20527.489%20121.738C526.877%20121.917%20526.2%20122.35%20525.685%20122.687C525.197%20123.006%20524.611%20122.184%20524.972%20121.659L524.968%20121.655Z'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3cmask%20id='mask14_1875_31197'%20style='mask-type:luminance'%20maskUnits='userSpaceOnUse'%20x='507'%20y='61'%20width='118'%20height='72'%3e%3cpath%20d='M624.5%2061H507.5V132.111H624.5V61Z'%20fill='white'%20style='fill:white;fill-opacity:1;'/%3e%3c/mask%3e%3cg%20mask='url(%23mask14_1875_31197)'%3e%3cpath%20opacity='0.8'%20d='M549.675%20132.245L595.382%20126.891L651.243%20105.409C651.243%20105.409%20629.839%2070.2809%20584.485%2061.8782C539.13%2053.4755%20496.357%20108.139%20496.357%20108.139L549.675%20132.245Z'%20fill='url(%23paint23_radial_1875_31197)'/%3e%3c/g%3e%3cpath%20d='M596.649%20126.873L603.442%20119.201C603.442%20119.201%20604.678%20117.053%20603.442%20115.925C602.205%20114.796%20583.476%2098.9401%20583.476%2098.9401C583.476%2098.9401%20581.932%2098.0565%20581.008%2099.4694C580.084%20100.882%20576.274%20108.248%20576.274%20108.248L596.653%20126.869L596.649%20126.873Z'%20fill='%23CDE3FD'%20stroke='%233D3DDD'%20style='fill:%23CDE3FD;fill:color(display-p3%200.8039%200.8902%200.9922);fill-opacity:1;stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M595.641%20126.598L596.235%2097.9297L580.216%2081.8854C580.216%2081.8854%20578.316%2080.5863%20575.232%2080.8225C572.148%2081.0587%20534.646%2086.6051%20534.646%2086.6051C534.646%2086.6051%20533.22%2086.487%20533.102%2088.3766C532.983%2090.2662%20533.102%20113.821%20533.102%20113.821L549.899%20130.972L595.641%20126.606V126.598Z'%20fill='white'%20stroke='%233D3DDD'%20style='fill:white;fill-opacity:1;stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M550.55%20106.953C550.55%20106.953%20550.343%20103.913%20551.412%20103.795C552.481%20103.677%20595.883%2098.5027%20595.883%2098.5027L595.439%20126.449L549.903%20130.963L550.55%20106.953Z'%20fill='%23D1EAFE'%20style='fill:%23D1EAFE;fill:color(display-p3%200.8196%200.9176%200.9961);fill-opacity:1;'/%3e%3cpath%20d='M534.409%2088.954C534.765%2088.954%20548.531%20102.584%20548.531%20102.584C548.531%20102.584%20549.38%20102.947%20549.899%20105.007C550.436%20107.137%20550.141%20130.189%20550.141%20130.543C550.141%20130.897%20533.379%20114.018%20533.379%20114.018V90.0825C533.379%2090.0825%20533.344%2088.954%20534.409%2088.954Z'%20fill='%23E2E8FE'%20style='fill:%23E2E8FE;fill:color(display-p3%200.8863%200.9098%200.9961);fill-opacity:1;'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M550.273%20131.606L595.012%20127.241C595.012%20127.241%20596.794%20126.886%20597.265%20126.06C597.736%20125.233%20600.824%20116.913%20600.824%20116.913C600.824%20116.913%20601.18%20114.263%20599.161%20114.026C597.142%20113.79%20557.511%20118.296%20557.511%20118.296C557.511%20118.296%20554.664%20118.746%20554.07%20120.4C553.476%20122.053%20550.273%20131.606%20550.273%20131.606Z'%20fill='%23878EFF'%20stroke='%233D3DDD'%20style='fill:%23878EFF;fill:color(display-p3%200.5294%200.5569%201.0000);fill-opacity:1;stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M531.821%20114.101L549.622%20131.689V122.21C549.622%20122.21%20549.741%20121.191%20548.553%20119.892C547.365%20118.593%20530.634%20102.374%20530.634%20102.374C530.634%20102.374%20528.852%20101.84%20528.971%20103.494C529.089%20105.147%20531.817%20114.105%20531.817%20114.105L531.821%20114.101Z'%20fill='%23878EFF'%20stroke='%233D3DDD'%20style='fill:%23878EFF;fill:color(display-p3%200.5294%200.5569%201.0000);fill-opacity:1;stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M535.24%2088.954L549.363%20103.113C549.363%20103.113%20550.075%20103.703%20551.501%20103.585C552.926%20103.467%20594.577%2098.6295%20594.577%2098.6295'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M550.55%20105.589V130.543'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M574.497%2075.3681L573.159%2069.5417'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M580.727%2076.619L586.688%2069.0081'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M585.355%2080.7919L589.896%2080.337'%20stroke='%233D3DDD'%20style='stroke:%233D3DDD;stroke:color(display-p3%200.2392%200.2392%200.8667);stroke-opacity:1;'%20stroke-width='0.874823'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M545.014%20188.616V189.442C544.356%20189.498%20543.67%20189.568%20542.956%20189.638V190.716H542.032V189.708C541.108%20189.764%20540.128%20189.834%20539.12%20189.89L538.994%20188.994C540.058%20188.938%20541.08%20188.896%20542.032%20188.84V187.678H539.428L539.204%20186.88C539.596%20186.432%20539.974%20185.9%20540.31%20185.27H538.812V184.374H540.758C540.884%20184.066%20541.01%20183.758%20541.122%20183.45L542.13%20183.618C542.032%20183.87%20541.934%20184.122%20541.822%20184.374H545.238V185.27H541.402C541.094%20185.858%20540.758%20186.39%20540.408%20186.852H542.032V185.928H542.956V186.852H545.14V187.678H542.956V188.784C543.684%20188.728%20544.37%20188.672%20545.014%20188.616ZM546.974%20187.692C546.82%20188.868%20546.442%20189.89%20545.84%20190.758L545.14%20190.03C545.756%20189.12%20546.092%20188.042%20546.12%20186.782V184.584C547.856%20184.416%20549.228%20184.108%20550.208%20183.66L550.852%20184.416C549.816%20184.864%20548.556%20185.186%20547.044%20185.354V186.81H551.244V187.692H549.76V190.73H548.794V187.692H546.974ZM549.676%20191.136V196.4H548.64V195.854H541.528V196.4H540.492V191.136H549.676ZM541.528%20194.986H548.64V193.894H541.528V194.986ZM541.528%20193.082H548.64V191.99H541.528V193.082ZM553.862%20184.318H563.914V185.298H558.902V186.236C558.874%20187.104%20558.818%20187.93%20558.72%20188.686H565.048V189.652H560.708V194.538C560.708%20194.986%20560.932%20195.224%20561.38%20195.224H563.158C563.494%20195.224%20563.746%20195.126%20563.9%20194.944C564.096%20194.72%20564.222%20194.076%20564.292%20192.984L565.244%20193.292C565.132%20194.664%20564.922%20195.49%20564.614%20195.798C564.348%20196.05%20563.928%20196.176%20563.34%20196.176H561.072C560.148%20196.176%20559.7%20195.7%20559.7%20194.748V189.652H558.566C558.342%20190.87%20557.992%20191.92%20557.516%20192.816C556.648%20194.328%20555.248%20195.518%20553.302%20196.358L552.742%20195.462C554.674%20194.594%20556.004%20193.46%20556.76%20192.032C557.096%20191.332%20557.348%20190.534%20557.53%20189.652H552.924V188.686H557.698C557.81%20187.93%20557.866%20187.104%20557.88%20186.236V185.298H553.862V184.318ZM575.212%20186.67L575.03%20187.398C575.38%20189.036%20575.828%20190.45%20576.388%20191.626C576.934%20190.212%20577.228%20188.56%20577.284%20186.67H575.212ZM575.926%20192.634C575.38%20191.556%20574.918%20190.324%20574.54%20188.924C574.288%20189.568%20574.008%20190.142%20573.714%20190.646L573.084%20189.876C573.91%20188.308%20574.47%20186.194%20574.75%20183.534L575.73%20183.702C575.646%20184.416%20575.534%20185.088%20575.422%20185.704H579.118V186.67H578.208C578.138%20189.008%20577.704%20191.01%20576.92%20192.662C577.648%20193.922%20578.502%20194.888%20579.51%20195.574L578.964%20196.4C577.984%20195.7%20577.144%20194.748%20576.444%20193.572C575.772%20194.692%20574.904%20195.63%20573.854%20196.386L573.336%20195.546C574.428%20194.79%20575.282%20193.824%20575.926%20192.634ZM569.29%20190.072L570.228%20190.184C570.13%20190.45%20570.032%20190.702%20569.948%20190.954H572.874V191.78C572.566%20192.704%20572.048%20193.502%20571.32%20194.174C571.992%20194.482%20572.636%20194.79%20573.252%20195.126L572.706%20195.91C572.09%20195.546%20571.376%20195.168%20570.55%20194.804C569.626%20195.448%20568.464%20195.966%20567.064%20196.358L566.588%20195.518C567.736%20195.21%20568.73%20194.832%20569.542%20194.37C568.926%20194.104%20568.282%20193.838%20567.596%20193.586C567.96%20192.97%20568.282%20192.396%20568.562%20191.836H566.91V190.954H568.954C569.08%20190.646%20569.192%20190.352%20569.29%20190.072ZM570.396%20193.782C571.096%20193.222%20571.628%20192.564%20571.964%20191.836H569.556C569.332%20192.312%20569.08%20192.76%20568.8%20193.18C569.36%20193.376%20569.892%20193.572%20570.396%20193.782ZM568.016%20183.828C568.352%20184.374%20568.632%20184.962%20568.884%20185.578L568.156%20185.914C567.862%20185.228%20567.554%20184.626%20567.218%20184.094L568.016%20183.828ZM572.272%20183.786L573%20184.122C572.72%20184.738%20572.37%20185.34%20571.922%20185.928L571.208%20185.564C571.656%20184.962%20572.02%20184.374%20572.272%20183.786ZM566.938%20186.25H569.668V183.576H570.606V186.25H573.154V187.132H570.606V187.286C571.362%20187.664%20572.146%20188.098%20572.93%20188.574L572.412%20189.358C571.712%20188.798%20571.11%20188.35%20570.606%20188.014V189.834H569.668V187.174C569.206%20188.28%20568.366%20189.232%20567.162%20190.044L566.672%20189.232C567.75%20188.602%20568.506%20187.902%20568.926%20187.132H566.938V186.25ZM582.296%20196.274H581.106L580.896%20195.322C581.26%20195.364%20581.624%20195.392%20581.96%20195.392C582.31%20195.392%20582.492%20195.182%20582.492%20194.79V191.36C581.932%20191.57%20581.386%20191.766%20580.84%20191.934L580.588%20190.954C581.232%20190.8%20581.876%20190.604%20582.492%20190.38V187.216H580.812V186.25H582.492V183.604H583.472V186.25H584.816V187.216H583.472V189.974C583.92%20189.778%20584.354%20189.568%20584.774%20189.344V190.338C584.34%20190.562%20583.906%20190.758%20583.472%20190.954V195.042C583.472%20195.854%20583.08%20196.274%20582.296%20196.274ZM586.482%20190.086C586.314%20192.48%20585.768%20194.58%20584.844%20196.4L584.06%20195.7C585.054%20193.852%20585.558%20191.444%20585.572%20188.504V184.122H592.95V187.524H590.318V189.176H593.314V190.086H590.318V191.808H592.67V196.4H591.732V195.714H587.938V196.4H587V191.808H589.338V190.086H586.482ZM589.338%20187.524H586.552V188.504C586.552%20188.728%20586.538%20188.952%20586.538%20189.176H589.338V187.524ZM587.938%20194.818H591.732V192.704H587.938V194.818ZM591.97%20185.06H586.552V186.614H591.97V185.06Z'%20fill='%23666666'%20style='fill:%23666666;fill:color(display-p3%200.4000%200.4000%200.4000);fill-opacity:1;'/%3e%3cdefs%3e%3clinearGradient%20id='paint0_linear_1875_31197'%20x1='897.932'%20y1='1684.91'%20x2='965.624'%20y2='200.808'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.41'%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.43'%20stop-color='%23CFE6FD'%20style='stop-color:%23CFE6FD;stop-color:color(display-p3%200.8118%200.9020%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.82'%20stop-color='%239BA6FE'%20style='stop-color:%239BA6FE;stop-color:color(display-p3%200.6078%200.6510%200.9961);stop-opacity:1;'/%3e%3cstop%20offset='1'%20stop-color='%23878EFF'%20style='stop-color:%23878EFF;stop-color:color(display-p3%200.5294%200.5569%201.0000);stop-opacity:1;'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint1_linear_1875_31197'%20x1='1690.79'%20y1='687.722'%20x2='-139.719'%20y2='503.811'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23CEE5FD'%20style='stop-color:%23CEE5FD;stop-color:color(display-p3%200.8078%200.8980%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.36'%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.75'%20stop-color='%23878EFF'%20style='stop-color:%23878EFF;stop-color:color(display-p3%200.5294%200.5569%201.0000);stop-opacity:1;'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint2_linear_1875_31197'%20x1='211.057'%20y1='124.32'%20x2='211.084'%20y2='122.598'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.41'%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.43'%20stop-color='%23CFE6FD'%20style='stop-color:%23CFE6FD;stop-color:color(display-p3%200.8118%200.9020%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.82'%20stop-color='%239BA6FE'%20style='stop-color:%239BA6FE;stop-color:color(display-p3%200.6078%200.6510%200.9961);stop-opacity:1;'/%3e%3cstop%20offset='1'%20stop-color='%23878EFF'%20style='stop-color:%23878EFF;stop-color:color(display-p3%200.5294%200.5569%201.0000);stop-opacity:1;'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint3_linear_1875_31197'%20x1='494.89'%20y1='1499.72'%20x2='1836.72'%20y2='563.707'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.42'%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.44'%20stop-color='%23CFE6FD'%20style='stop-color:%23CFE6FD;stop-color:color(display-p3%200.8118%200.9020%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.82'%20stop-color='%239BA6FE'%20style='stop-color:%239BA6FE;stop-color:color(display-p3%200.6078%200.6510%200.9961);stop-opacity:1;'/%3e%3cstop%20offset='1'%20stop-color='%23878EFF'%20style='stop-color:%23878EFF;stop-color:color(display-p3%200.5294%200.5569%201.0000);stop-opacity:1;'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint4_linear_1875_31197'%20x1='709.255'%20y1='781.109'%20x2='1928.53'%20y2='2075.45'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23D5E8FB'%20style='stop-color:%23D5E8FB;stop-color:color(display-p3%200.8353%200.9098%200.9843);stop-opacity:1;'/%3e%3cstop%20offset='0.17'%20stop-color='%23CCDCF0'%20style='stop-color:%23CCDCF0;stop-color:color(display-p3%200.8000%200.8627%200.9412);stop-opacity:1;'/%3e%3cstop%20offset='0.36'%20stop-color='%23B8C6F4'%20style='stop-color:%23B8C6F4;stop-color:color(display-p3%200.7216%200.7765%200.9569);stop-opacity:1;'/%3e%3cstop%20offset='0.75'%20stop-color='%23949DFC'%20style='stop-color:%23949DFC;stop-color:color(display-p3%200.5804%200.6157%200.9882);stop-opacity:1;'/%3e%3cstop%20offset='0.95'%20stop-color='%23878EFF'%20style='stop-color:%23878EFF;stop-color:color(display-p3%200.5294%200.5569%201.0000);stop-opacity:1;'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint5_linear_1875_31197'%20x1='1376.03'%20y1='554.308'%20x2='171.299'%20y2='1233.54'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23CEE5FD'%20style='stop-color:%23CEE5FD;stop-color:color(display-p3%200.8078%200.8980%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.38'%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.86'%20stop-color='%23878EFF'%20style='stop-color:%23878EFF;stop-color:color(display-p3%200.5294%200.5569%201.0000);stop-opacity:1;'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint6_linear_1875_31197'%20x1='681.973'%20y1='353.944'%20x2='48.9964'%20y2='684.725'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0.09'%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.18'%20stop-color='%23DDEFFD'%20style='stop-color:%23DDEFFD;stop-color:color(display-p3%200.8667%200.9373%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.49'%20stop-color='white'%20style='stop-color:white;stop-opacity:1;'/%3e%3cstop%20offset='1'%20stop-color='white'%20style='stop-color:white;stop-opacity:1;'/%3e%3c/linearGradient%3e%3cradialGradient%20id='paint7_radial_1875_31197'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(3587.41%207705.54)%20scale(7417.48%207417.18)'%3e%3cstop%20offset='0.04'%20stop-color='%235DF4F4'%20stop-opacity='0.99'%20style='stop-color:%235DF4F4;stop-color:color(display-p3%200.3647%200.9569%200.9569);stop-opacity:0.99;'/%3e%3cstop%20offset='0.32'%20stop-color='%2381F7F7'%20stop-opacity='0.64'%20style='stop-color:%2381F7F7;stop-color:color(display-p3%200.5059%200.9686%200.9686);stop-opacity:0.64;'/%3e%3cstop%20offset='0.56'%20stop-color='%239EF9FA'%20stop-opacity='0.37'%20style='stop-color:%239EF9FA;stop-color:color(display-p3%200.6196%200.9765%200.9804);stop-opacity:0.37;'/%3e%3cstop%20offset='0.76'%20stop-color='%23B3FBFD'%20stop-opacity='0.17'%20style='stop-color:%23B3FBFD;stop-color:color(display-p3%200.7020%200.9843%200.9922);stop-opacity:0.17;'/%3e%3cstop%20offset='0.91'%20stop-color='%23C0FCFE'%20stop-opacity='0.05'%20style='stop-color:%23C0FCFE;stop-color:color(display-p3%200.7529%200.9882%200.9961);stop-opacity:0.05;'/%3e%3cstop%20offset='1'%20stop-color='%23C5FDFF'%20stop-opacity='0'%20style='stop-color:none;stop-opacity:0;'/%3e%3c/radialGradient%3e%3clinearGradient%20id='paint8_linear_1875_31197'%20x1='1126.93'%20y1='1684.91'%20x2='1194.62'%20y2='200.808'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.41'%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.43'%20stop-color='%23CFE6FD'%20style='stop-color:%23CFE6FD;stop-color:color(display-p3%200.8118%200.9020%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.82'%20stop-color='%239BA6FE'%20style='stop-color:%239BA6FE;stop-color:color(display-p3%200.6078%200.6510%200.9961);stop-opacity:1;'/%3e%3cstop%20offset='1'%20stop-color='%23878EFF'%20style='stop-color:%23878EFF;stop-color:color(display-p3%200.5294%200.5569%201.0000);stop-opacity:1;'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint9_linear_1875_31197'%20x1='1919.79'%20y1='687.722'%20x2='89.2815'%20y2='503.811'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23CEE5FD'%20style='stop-color:%23CEE5FD;stop-color:color(display-p3%200.8078%200.8980%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.36'%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.75'%20stop-color='%23878EFF'%20style='stop-color:%23878EFF;stop-color:color(display-p3%200.5294%200.5569%201.0000);stop-opacity:1;'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint10_linear_1875_31197'%20x1='440.057'%20y1='124.32'%20x2='440.084'%20y2='122.598'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.41'%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.43'%20stop-color='%23CFE6FD'%20style='stop-color:%23CFE6FD;stop-color:color(display-p3%200.8118%200.9020%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.82'%20stop-color='%239BA6FE'%20style='stop-color:%239BA6FE;stop-color:color(display-p3%200.6078%200.6510%200.9961);stop-opacity:1;'/%3e%3cstop%20offset='1'%20stop-color='%23878EFF'%20style='stop-color:%23878EFF;stop-color:color(display-p3%200.5294%200.5569%201.0000);stop-opacity:1;'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint11_linear_1875_31197'%20x1='723.89'%20y1='1499.72'%20x2='2065.72'%20y2='563.707'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.42'%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.44'%20stop-color='%23CFE6FD'%20style='stop-color:%23CFE6FD;stop-color:color(display-p3%200.8118%200.9020%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.82'%20stop-color='%239BA6FE'%20style='stop-color:%239BA6FE;stop-color:color(display-p3%200.6078%200.6510%200.9961);stop-opacity:1;'/%3e%3cstop%20offset='1'%20stop-color='%23878EFF'%20style='stop-color:%23878EFF;stop-color:color(display-p3%200.5294%200.5569%201.0000);stop-opacity:1;'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint12_linear_1875_31197'%20x1='938.255'%20y1='781.109'%20x2='2157.53'%20y2='2075.45'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23D5E8FB'%20style='stop-color:%23D5E8FB;stop-color:color(display-p3%200.8353%200.9098%200.9843);stop-opacity:1;'/%3e%3cstop%20offset='0.17'%20stop-color='%23CCDCF0'%20style='stop-color:%23CCDCF0;stop-color:color(display-p3%200.8000%200.8627%200.9412);stop-opacity:1;'/%3e%3cstop%20offset='0.36'%20stop-color='%23B8C6F4'%20style='stop-color:%23B8C6F4;stop-color:color(display-p3%200.7216%200.7765%200.9569);stop-opacity:1;'/%3e%3cstop%20offset='0.75'%20stop-color='%23949DFC'%20style='stop-color:%23949DFC;stop-color:color(display-p3%200.5804%200.6157%200.9882);stop-opacity:1;'/%3e%3cstop%20offset='0.95'%20stop-color='%23878EFF'%20style='stop-color:%23878EFF;stop-color:color(display-p3%200.5294%200.5569%201.0000);stop-opacity:1;'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint13_linear_1875_31197'%20x1='1605.03'%20y1='554.308'%20x2='400.299'%20y2='1233.54'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23CEE5FD'%20style='stop-color:%23CEE5FD;stop-color:color(display-p3%200.8078%200.8980%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.38'%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.86'%20stop-color='%23878EFF'%20style='stop-color:%23878EFF;stop-color:color(display-p3%200.5294%200.5569%201.0000);stop-opacity:1;'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint14_linear_1875_31197'%20x1='910.973'%20y1='353.944'%20x2='277.996'%20y2='684.725'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0.09'%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.18'%20stop-color='%23DDEFFD'%20style='stop-color:%23DDEFFD;stop-color:color(display-p3%200.8667%200.9373%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.49'%20stop-color='white'%20style='stop-color:white;stop-opacity:1;'/%3e%3cstop%20offset='1'%20stop-color='white'%20style='stop-color:white;stop-opacity:1;'/%3e%3c/linearGradient%3e%3cradialGradient%20id='paint15_radial_1875_31197'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(3816.41%207705.54)%20scale(7417.48%207417.18)'%3e%3cstop%20offset='0.04'%20stop-color='%235DF4F4'%20stop-opacity='0.99'%20style='stop-color:%235DF4F4;stop-color:color(display-p3%200.3647%200.9569%200.9569);stop-opacity:0.99;'/%3e%3cstop%20offset='0.32'%20stop-color='%2381F7F7'%20stop-opacity='0.64'%20style='stop-color:%2381F7F7;stop-color:color(display-p3%200.5059%200.9686%200.9686);stop-opacity:0.64;'/%3e%3cstop%20offset='0.56'%20stop-color='%239EF9FA'%20stop-opacity='0.37'%20style='stop-color:%239EF9FA;stop-color:color(display-p3%200.6196%200.9765%200.9804);stop-opacity:0.37;'/%3e%3cstop%20offset='0.76'%20stop-color='%23B3FBFD'%20stop-opacity='0.17'%20style='stop-color:%23B3FBFD;stop-color:color(display-p3%200.7020%200.9843%200.9922);stop-opacity:0.17;'/%3e%3cstop%20offset='0.91'%20stop-color='%23C0FCFE'%20stop-opacity='0.05'%20style='stop-color:%23C0FCFE;stop-color:color(display-p3%200.7529%200.9882%200.9961);stop-opacity:0.05;'/%3e%3cstop%20offset='1'%20stop-color='%23C5FDFF'%20stop-opacity='0'%20style='stop-color:none;stop-opacity:0;'/%3e%3c/radialGradient%3e%3clinearGradient%20id='paint16_linear_1875_31197'%20x1='1332.93'%20y1='1684.91'%20x2='1400.62'%20y2='200.808'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.41'%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.43'%20stop-color='%23CFE6FD'%20style='stop-color:%23CFE6FD;stop-color:color(display-p3%200.8118%200.9020%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.82'%20stop-color='%239BA6FE'%20style='stop-color:%239BA6FE;stop-color:color(display-p3%200.6078%200.6510%200.9961);stop-opacity:1;'/%3e%3cstop%20offset='1'%20stop-color='%23878EFF'%20style='stop-color:%23878EFF;stop-color:color(display-p3%200.5294%200.5569%201.0000);stop-opacity:1;'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint17_linear_1875_31197'%20x1='2125.79'%20y1='687.722'%20x2='295.281'%20y2='503.811'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23CEE5FD'%20style='stop-color:%23CEE5FD;stop-color:color(display-p3%200.8078%200.8980%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.36'%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.75'%20stop-color='%23878EFF'%20style='stop-color:%23878EFF;stop-color:color(display-p3%200.5294%200.5569%201.0000);stop-opacity:1;'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint18_linear_1875_31197'%20x1='646.057'%20y1='124.32'%20x2='646.084'%20y2='122.598'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.41'%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.43'%20stop-color='%23CFE6FD'%20style='stop-color:%23CFE6FD;stop-color:color(display-p3%200.8118%200.9020%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.82'%20stop-color='%239BA6FE'%20style='stop-color:%239BA6FE;stop-color:color(display-p3%200.6078%200.6510%200.9961);stop-opacity:1;'/%3e%3cstop%20offset='1'%20stop-color='%23878EFF'%20style='stop-color:%23878EFF;stop-color:color(display-p3%200.5294%200.5569%201.0000);stop-opacity:1;'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint19_linear_1875_31197'%20x1='929.89'%20y1='1499.72'%20x2='2271.72'%20y2='563.707'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.42'%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.44'%20stop-color='%23CFE6FD'%20style='stop-color:%23CFE6FD;stop-color:color(display-p3%200.8118%200.9020%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.82'%20stop-color='%239BA6FE'%20style='stop-color:%239BA6FE;stop-color:color(display-p3%200.6078%200.6510%200.9961);stop-opacity:1;'/%3e%3cstop%20offset='1'%20stop-color='%23878EFF'%20style='stop-color:%23878EFF;stop-color:color(display-p3%200.5294%200.5569%201.0000);stop-opacity:1;'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint20_linear_1875_31197'%20x1='1144.26'%20y1='781.109'%20x2='2363.53'%20y2='2075.45'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23D5E8FB'%20style='stop-color:%23D5E8FB;stop-color:color(display-p3%200.8353%200.9098%200.9843);stop-opacity:1;'/%3e%3cstop%20offset='0.17'%20stop-color='%23CCDCF0'%20style='stop-color:%23CCDCF0;stop-color:color(display-p3%200.8000%200.8627%200.9412);stop-opacity:1;'/%3e%3cstop%20offset='0.36'%20stop-color='%23B8C6F4'%20style='stop-color:%23B8C6F4;stop-color:color(display-p3%200.7216%200.7765%200.9569);stop-opacity:1;'/%3e%3cstop%20offset='0.75'%20stop-color='%23949DFC'%20style='stop-color:%23949DFC;stop-color:color(display-p3%200.5804%200.6157%200.9882);stop-opacity:1;'/%3e%3cstop%20offset='0.95'%20stop-color='%23878EFF'%20style='stop-color:%23878EFF;stop-color:color(display-p3%200.5294%200.5569%201.0000);stop-opacity:1;'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint21_linear_1875_31197'%20x1='1811.03'%20y1='554.308'%20x2='606.299'%20y2='1233.54'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23CEE5FD'%20style='stop-color:%23CEE5FD;stop-color:color(display-p3%200.8078%200.8980%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.38'%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.86'%20stop-color='%23878EFF'%20style='stop-color:%23878EFF;stop-color:color(display-p3%200.5294%200.5569%201.0000);stop-opacity:1;'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint22_linear_1875_31197'%20x1='1116.97'%20y1='353.944'%20x2='483.996'%20y2='684.725'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0.09'%20stop-color='%23D2EAFD'%20style='stop-color:%23D2EAFD;stop-color:color(display-p3%200.8235%200.9176%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.18'%20stop-color='%23DDEFFD'%20style='stop-color:%23DDEFFD;stop-color:color(display-p3%200.8667%200.9373%200.9922);stop-opacity:1;'/%3e%3cstop%20offset='0.49'%20stop-color='white'%20style='stop-color:white;stop-opacity:1;'/%3e%3cstop%20offset='1'%20stop-color='white'%20style='stop-color:white;stop-opacity:1;'/%3e%3c/linearGradient%3e%3cradialGradient%20id='paint23_radial_1875_31197'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(4022.41%207705.54)%20scale(7417.48%207417.18)'%3e%3cstop%20offset='0.04'%20stop-color='%235DF4F4'%20stop-opacity='0.99'%20style='stop-color:%235DF4F4;stop-color:color(display-p3%200.3647%200.9569%200.9569);stop-opacity:0.99;'/%3e%3cstop%20offset='0.32'%20stop-color='%2381F7F7'%20stop-opacity='0.64'%20style='stop-color:%2381F7F7;stop-color:color(display-p3%200.5059%200.9686%200.9686);stop-opacity:0.64;'/%3e%3cstop%20offset='0.56'%20stop-color='%239EF9FA'%20stop-opacity='0.37'%20style='stop-color:%239EF9FA;stop-color:color(display-p3%200.6196%200.9765%200.9804);stop-opacity:0.37;'/%3e%3cstop%20offset='0.76'%20stop-color='%23B3FBFD'%20stop-opacity='0.17'%20style='stop-color:%23B3FBFD;stop-color:color(display-p3%200.7020%200.9843%200.9922);stop-opacity:0.17;'/%3e%3cstop%20offset='0.91'%20stop-color='%23C0FCFE'%20stop-opacity='0.05'%20style='stop-color:%23C0FCFE;stop-color:color(display-p3%200.7529%200.9882%200.9961);stop-opacity:0.05;'/%3e%3cstop%20offset='1'%20stop-color='%23C5FDFF'%20stop-opacity='0'%20style='stop-color:none;stop-opacity:0;'/%3e%3c/radialGradient%3e%3c/defs%3e%3c/svg%3e", import.meta.url).href, q1 = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 240 160", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("ellipse", { cx: "121", cy: "140", rx: "68", ry: "10", fill: "#E8ECF6" }),
  /* @__PURE__ */ e.jsx("circle", { cx: "180", cy: "34", r: "7", fill: "#E8EEFF" }),
  /* @__PURE__ */ e.jsx("circle", { cx: "46", cy: "44", r: "5", fill: "#F2F5FF" }),
  /* @__PURE__ */ e.jsx("path", { d: "M59 34L62 37L67 31", stroke: "#A3AEFF", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M183 57L186 60L191 54", stroke: "#A3AEFF", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }),
  /* @__PURE__ */ e.jsx("rect", { x: "70", y: "32", width: "100", height: "90", rx: "18", fill: "url(#empty-state-panel-bg)" }),
  /* @__PURE__ */ e.jsx("rect", { x: "80", y: "44", width: "80", height: "12", rx: "6", fill: "#FFFFFF", fillOpacity: "0.92" }),
  /* @__PURE__ */ e.jsx("rect", { x: "80", y: "63", width: "56", height: "8", rx: "4", fill: "#DCE3FF" }),
  /* @__PURE__ */ e.jsx("rect", { x: "80", y: "76", width: "64", height: "8", rx: "4", fill: "#E9EEFF" }),
  /* @__PURE__ */ e.jsx("rect", { x: "80", y: "89", width: "44", height: "8", rx: "4", fill: "#DCE3FF" }),
  /* @__PURE__ */ e.jsx("rect", { x: "79", y: "104", width: "62", height: "8", rx: "4", fill: "#FFFFFF", fillOpacity: "0.86" }),
  /* @__PURE__ */ e.jsxs("g", { filter: "url(#empty-state-card-shadow)", children: [
    /* @__PURE__ */ e.jsx("rect", { x: "50", y: "56", width: "56", height: "44", rx: "12", fill: "#FFFFFF" }),
    /* @__PURE__ */ e.jsx("path", { d: "M50 68H106V88C106 94.627 100.627 100 94 100H62C55.373 100 50 94.627 50 88V68Z", fill: "#F6F8FF" }),
    /* @__PURE__ */ e.jsx("path", { d: "M60 68L65.906 60.618C67.425 58.719 69.724 57.613 72.155 57.613H81.2C83.688 57.613 86.036 58.771 87.552 60.747L92.938 68H60Z", fill: "#DCE3FF" }),
    /* @__PURE__ */ e.jsx("rect", { x: "61", y: "76", width: "21", height: "5", rx: "2.5", fill: "#B3BDFE" })
  ] }),
  /* @__PURE__ */ e.jsxs("g", { filter: "url(#empty-state-magnifier-shadow)", children: [
    /* @__PURE__ */ e.jsx("circle", { cx: "155", cy: "88", r: "19", fill: "#FFFFFF" }),
    /* @__PURE__ */ e.jsx("circle", { cx: "155", cy: "88", r: "12.5", stroke: "#4750FF", strokeWidth: "3" }),
    /* @__PURE__ */ e.jsx("path", { d: "M165.5 98.5L175 108", stroke: "#4750FF", strokeWidth: "3", strokeLinecap: "round" })
  ] }),
  /* @__PURE__ */ e.jsxs("defs", { children: [
    /* @__PURE__ */ e.jsxs("linearGradient", { id: "empty-state-panel-bg", x1: "120", y1: "32", x2: "120", y2: "122", gradientUnits: "userSpaceOnUse", children: [
      /* @__PURE__ */ e.jsx("stop", { stopColor: "#F4F7FF" }),
      /* @__PURE__ */ e.jsx("stop", { offset: "1", stopColor: "#E9EEFF" })
    ] }),
    /* @__PURE__ */ e.jsxs("filter", { id: "empty-state-card-shadow", x: "40", y: "49", width: "66", height: "61", filterUnits: "userSpaceOnUse", colorInterpolationFilters: "sRGB", children: [
      /* @__PURE__ */ e.jsx("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
      /* @__PURE__ */ e.jsx("feColorMatrix", { in: "SourceAlpha", type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0", result: "hardAlpha" }),
      /* @__PURE__ */ e.jsx("feOffset", { dy: "2" }),
      /* @__PURE__ */ e.jsx("feGaussianBlur", { stdDeviation: "5" }),
      /* @__PURE__ */ e.jsx("feComposite", { in2: "hardAlpha", operator: "out" }),
      /* @__PURE__ */ e.jsx("feColorMatrix", { type: "matrix", values: "0 0 0 0 0.270588 0 0 0 0 0.317647 0 0 0 0 1 0 0 0 0.16 0" }),
      /* @__PURE__ */ e.jsx("feBlend", { mode: "normal", in2: "BackgroundImageFix", result: "effect1_dropShadow_1_1" }),
      /* @__PURE__ */ e.jsx("feBlend", { mode: "normal", in: "SourceGraphic", in2: "effect1_dropShadow_1_1", result: "shape" })
    ] }),
    /* @__PURE__ */ e.jsxs("filter", { id: "empty-state-magnifier-shadow", x: "126", y: "63", width: "58", height: "58", filterUnits: "userSpaceOnUse", colorInterpolationFilters: "sRGB", children: [
      /* @__PURE__ */ e.jsx("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
      /* @__PURE__ */ e.jsx("feColorMatrix", { in: "SourceAlpha", type: "matrix", values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0", result: "hardAlpha" }),
      /* @__PURE__ */ e.jsx("feOffset", { dy: "4" }),
      /* @__PURE__ */ e.jsx("feGaussianBlur", { stdDeviation: "5" }),
      /* @__PURE__ */ e.jsx("feComposite", { in2: "hardAlpha", operator: "out" }),
      /* @__PURE__ */ e.jsx("feColorMatrix", { type: "matrix", values: "0 0 0 0 0.270588 0 0 0 0 0.317647 0 0 0 0 1 0 0 0 0.14 0" }),
      /* @__PURE__ */ e.jsx("feBlend", { mode: "normal", in2: "BackgroundImageFix", result: "effect1_dropShadow_1_1" }),
      /* @__PURE__ */ e.jsx("feBlend", { mode: "normal", in: "SourceGraphic", in2: "effect1_dropShadow_1_1", result: "shape" })
    ] })
  ] })
] }), S3 = ({
  title: t,
  description: r,
  illustration: a,
  primaryAction: l,
  secondaryAction: i,
  footer: n,
  align: k = "center",
  size: s = "large",
  className: p = "",
  assetSrc: D = K1,
  alt: u = "空状态",
  onPrimaryActionClick: j,
  primaryActionAriaLabel: _ = "空状态主操作"
}) => {
  const f = !!(l || i);
  return !(t || r || a || l || i || n) ? /* @__PURE__ */ e.jsx(
    "section",
    {
      className: ["o2-empty-state", "o2-empty-state--asset", p].filter(Boolean).join(" "),
      children: /* @__PURE__ */ e.jsxs("div", { className: "o2-empty-state__asset-shell", children: [
        /* @__PURE__ */ e.jsx("img", { className: "o2-empty-state__asset", src: D, alt: u }),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: "o2-empty-state__asset-action o2-empty-state__asset-action--primary",
            "aria-label": _,
            onClick: j
          }
        )
      ] })
    }
  ) : /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: [
        "o2-empty-state",
        `o2-empty-state--${k}`,
        `o2-empty-state--${s}`,
        p
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ e.jsx("div", { className: "o2-empty-state__visual", children: /* @__PURE__ */ e.jsx("div", { className: "o2-empty-state__illustration", children: a ?? /* @__PURE__ */ e.jsx(q1, {}) }) }),
        /* @__PURE__ */ e.jsxs("div", { className: "o2-empty-state__content", children: [
          t ? /* @__PURE__ */ e.jsx("div", { className: "o2-empty-state__title", children: t }) : null,
          r ? /* @__PURE__ */ e.jsx("div", { className: "o2-empty-state__description", children: r }) : null
        ] }),
        f ? /* @__PURE__ */ e.jsxs("div", { className: "o2-empty-state__actions", children: [
          i ? /* @__PURE__ */ e.jsx("div", { className: "o2-empty-state__action", children: i }) : null,
          l ? /* @__PURE__ */ e.jsx("div", { className: "o2-empty-state__action", children: l }) : null
        ] }) : null,
        n ? /* @__PURE__ */ e.jsx("div", { className: "o2-empty-state__footer", children: n }) : null
      ]
    }
  );
}, z1 = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 8 8", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("path", { d: "M1.25 1.25L6.75 6.75", stroke: "currentColor", strokeWidth: "1.1", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M6.75 1.25L1.25 6.75", stroke: "currentColor", strokeWidth: "1.1", strokeLinecap: "round" })
] }), Z3 = W.forwardRef(function({
  children: r,
  variant: a = "solid",
  tone: l = "neutral",
  size: i = "large",
  icon: n,
  closable: k = !1,
  onClose: s,
  closeAriaLabel: p = "移除标签",
  className: D = "",
  onClick: u,
  ...j
}, _) {
  return /* @__PURE__ */ e.jsxs(
    "span",
    {
      ref: _,
      className: [
        "o2-tag",
        `o2-tag--${a}`,
        `o2-tag--${l}`,
        `o2-tag--${i}`,
        n && "o2-tag--with-icon",
        k && "o2-tag--closable",
        D
      ].filter(Boolean).join(" "),
      onClick: u,
      ...j,
      children: [
        n ? /* @__PURE__ */ e.jsx("span", { className: "o2-tag__icon", children: n }) : null,
        r ? /* @__PURE__ */ e.jsx("span", { className: "o2-tag__label", children: r }) : null,
        k ? /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: "o2-tag__close",
            "aria-label": p,
            onClick: (f) => {
              f.stopPropagation(), s == null || s(f);
            },
            children: /* @__PURE__ */ e.jsx("span", { className: "o2-tag__close-icon", children: /* @__PURE__ */ e.jsx(z1, {}) })
          }
        ) : null
      ]
    }
  );
}), J1 = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 14 14", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("circle", { cx: "7", cy: "7", r: "7", fill: "currentColor" }),
  /* @__PURE__ */ e.jsx("path", { d: "M7 6V9.35", stroke: "#FFFFFF", strokeWidth: "1.25", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("circle", { cx: "7", cy: "4.2", r: "0.8", fill: "#FFFFFF" })
] }), X1 = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 14 14", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("circle", { cx: "7", cy: "7", r: "7", fill: "currentColor" }),
  /* @__PURE__ */ e.jsx("path", { d: "M4.35 7.05L6.1 8.8L9.65 5.25", stroke: "#FFFFFF", strokeWidth: "1.3", strokeLinecap: "round", strokeLinejoin: "round" })
] }), Q1 = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 14 14", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("circle", { cx: "7", cy: "7", r: "7", fill: "currentColor" }),
  /* @__PURE__ */ e.jsx("path", { d: "M7 4.1V7.45", stroke: "#FFFFFF", strokeWidth: "1.3", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("circle", { cx: "7", cy: "9.65", r: "0.8", fill: "#FFFFFF" })
] }), ee = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 14 14", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("circle", { cx: "7", cy: "7", r: "7", fill: "currentColor" }),
  /* @__PURE__ */ e.jsx("path", { d: "M7 4.1V7.45", stroke: "#FFFFFF", strokeWidth: "1.3", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("circle", { cx: "7", cy: "9.65", r: "0.8", fill: "#FFFFFF" })
] }), te = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 12 12", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("path", { d: "M3 3L9 9", stroke: "currentColor", strokeWidth: "1.3", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M9 3L3 9", stroke: "currentColor", strokeWidth: "1.3", strokeLinecap: "round" })
] }), oe = {
  info: /* @__PURE__ */ e.jsx(J1, {}),
  success: /* @__PURE__ */ e.jsx(X1, {}),
  error: /* @__PURE__ */ e.jsx(Q1, {}),
  warning: /* @__PURE__ */ e.jsx(ee, {})
}, b0 = (t, r, a) => r ? /* @__PURE__ */ e.jsx("a", { className: "o2-alert__action-button", href: r, onClick: a, children: t }) : /* @__PURE__ */ e.jsx("button", { type: "button", className: "o2-alert__action-button", onClick: a, children: t }), T3 = ({
  title: t,
  description: r,
  tone: a = "info",
  size: l = "regular",
  actionText: i,
  actionHref: n,
  extraText: k,
  closable: s = !1,
  closeAriaLabel: p = "关闭告警提示",
  className: D = "",
  onActionClick: u,
  onClose: j,
  ..._
}) => {
  const f = !!i;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: [
        "o2-alert",
        `o2-alert--${a}`,
        `o2-alert--${l}`,
        f && "o2-alert--with-action",
        s && "o2-alert--closable",
        k && "o2-alert--with-extra",
        D
      ].filter(Boolean).join(" "),
      ..._,
      children: [
        /* @__PURE__ */ e.jsx("span", { className: "o2-alert__icon", children: oe[a] }),
        /* @__PURE__ */ e.jsxs("div", { className: "o2-alert__main", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "o2-alert__headline", children: [
            t ? /* @__PURE__ */ e.jsx("span", { className: "o2-alert__title", children: t }) : null,
            l === "compact" && f ? b0(i, n, u) : null
          ] }),
          r ? /* @__PURE__ */ e.jsx("div", { className: "o2-alert__description", children: r }) : null,
          l === "regular" && f ? /* @__PURE__ */ e.jsx("div", { className: "o2-alert__action", children: b0(i, n, u) }) : null
        ] }),
        k || s ? /* @__PURE__ */ e.jsxs("div", { className: "o2-alert__aside", children: [
          k ? /* @__PURE__ */ e.jsx("span", { className: "o2-alert__extra", children: k }) : null,
          s ? /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "o2-alert__close",
              "aria-label": p,
              onClick: (h) => {
                h.stopPropagation(), j == null || j(h);
              },
              children: /* @__PURE__ */ e.jsx(te, {})
            }
          ) : null
        ] }) : null
      ]
    }
  );
}, re = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 14 14", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("circle", { cx: "7", cy: "7", r: "7", fill: "currentColor" }),
  /* @__PURE__ */ e.jsx("path", { d: "M7 4.5V7.45", stroke: "#FFFFFF", strokeWidth: "1.3", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("circle", { cx: "7", cy: "9.5", r: "0.75", fill: "#FFFFFF" })
] }), se = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 14 14", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("circle", { cx: "7", cy: "7", r: "7", fill: "currentColor" }),
  /* @__PURE__ */ e.jsx("path", { d: "M7 4.5V7.45", stroke: "#FFFFFF", strokeWidth: "1.3", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("circle", { cx: "7", cy: "9.5", r: "0.75", fill: "#FFFFFF" })
] }), le = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 14 14", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("circle", { cx: "7", cy: "7", r: "7", fill: "currentColor" }),
  /* @__PURE__ */ e.jsx("path", { d: "M4.3 7.05L6.08 8.82L9.72 5.18", stroke: "#FFFFFF", strokeWidth: "1.3", strokeLinecap: "round", strokeLinejoin: "round" })
] }), ae = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 14 14", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("circle", { cx: "7", cy: "7", r: "7", fill: "currentColor" }),
  /* @__PURE__ */ e.jsx("path", { d: "M7 6.05V9.05", stroke: "#FFFFFF", strokeWidth: "1.25", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("circle", { cx: "7", cy: "4.25", r: "0.75", fill: "#FFFFFF" })
] }), ie = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 14 14", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("path", { d: "M7 1.5C9.69442 1.5 11.9658 3.31839 12.6529 5.79412", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M12.5 7C12.5 10.0376 10.0376 12.5 7 12.5C4.76924 12.5 2.84868 11.1717 1.9788 9.26203", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", opacity: "0.28" })
] }), ne = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 12 12", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("path", { d: "M3 3L9 9", stroke: "currentColor", strokeWidth: "1.35", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M9 3L3 9", stroke: "currentColor", strokeWidth: "1.35", strokeLinecap: "round" })
] }), ce = {
  error: /* @__PURE__ */ e.jsx(re, {}),
  warning: /* @__PURE__ */ e.jsx(se, {}),
  success: /* @__PURE__ */ e.jsx(le, {}),
  info: /* @__PURE__ */ e.jsx(ae, {}),
  loading: /* @__PURE__ */ e.jsx(ie, {})
}, de = (t, r) => {
  const a = t ?? (r ? 238 : 202);
  return typeof a == "number" ? `${a}px` : a;
}, W3 = ({
  tone: t = "info",
  message: r,
  closable: a = !1,
  width: l,
  closeAriaLabel: i = "关闭全局提醒",
  className: n = "",
  style: k,
  onClose: s,
  ...p
}) => /* @__PURE__ */ e.jsxs(
  "div",
  {
    className: ["o2-global-notice", `o2-global-notice--${t}`, a && "o2-global-notice--closable", n].filter(Boolean).join(" "),
    style: { ...k, "--o2-global-notice-width": de(l, a) },
    ...p,
    children: [
      /* @__PURE__ */ e.jsx("span", { className: "o2-global-notice__icon", children: ce[t] }),
      /* @__PURE__ */ e.jsx("span", { className: "o2-global-notice__message", children: r }),
      a ? /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: "o2-global-notice__close",
          "aria-label": i,
          onClick: (D) => {
            D.stopPropagation(), s == null || s(D);
          },
          children: /* @__PURE__ */ e.jsx(ne, {})
        }
      ) : null
    ]
  }
), pe = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 12 12", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("path", { d: "M3 3L9 9", stroke: "currentColor", strokeWidth: "1.35", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M9 3L3 9", stroke: "currentColor", strokeWidth: "1.35", strokeLinecap: "round" })
] }), ue = (t) => t === void 0 ? "480px" : typeof t == "number" ? `${t}px` : t, R3 = ({
  open: t = !0,
  inline: r = !1,
  title: a,
  description: l,
  children: i,
  width: n,
  showClose: k = !0,
  footer: s,
  cancelText: p = "取消",
  confirmText: D = "确定",
  closeAriaLabel: u = "关闭对话框",
  cancelAriaLabel: j = "取消",
  confirmAriaLabel: _ = "确定",
  className: f = "",
  style: h,
  onClose: m,
  onCancel: y,
  onConfirm: M,
  ...d
}) => {
  const H = W.useId(), w = W.useId();
  if (!t)
    return null;
  const E = s === void 0 ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "o2-dialog__action o2-dialog__action--secondary",
        "aria-label": j,
        onClick: y,
        children: p
      }
    ),
    /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "o2-dialog__action o2-dialog__action--primary",
        "aria-label": _,
        onClick: M,
        children: D
      }
    )
  ] }) : s;
  return /* @__PURE__ */ e.jsxs("div", { className: ["o2-dialog", r && "o2-dialog--inline", f].filter(Boolean).join(" "), ...d, children: [
    r ? null : /* @__PURE__ */ e.jsx("div", { className: "o2-dialog__backdrop", "aria-hidden": "true" }),
    /* @__PURE__ */ e.jsxs(
      "section",
      {
        className: "o2-dialog__panel",
        role: "dialog",
        "aria-modal": r ? void 0 : !0,
        "aria-labelledby": a ? H : void 0,
        "aria-describedby": l ? w : void 0,
        style: { ...h, "--o2-dialog-width": ue(n) },
        children: [
          /* @__PURE__ */ e.jsxs("header", { className: "o2-dialog__header", children: [
            a ? /* @__PURE__ */ e.jsx("h3", { id: H, className: "o2-dialog__title", children: a }) : /* @__PURE__ */ e.jsx("span", { className: "o2-dialog__title" }),
            k ? /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "o2-dialog__close",
                "aria-label": u,
                onClick: (N) => {
                  N.stopPropagation(), m == null || m(N);
                },
                children: /* @__PURE__ */ e.jsx(pe, {})
              }
            ) : null
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "o2-dialog__body", children: [
            l ? /* @__PURE__ */ e.jsx("p", { id: w, className: "o2-dialog__description", children: l }) : null,
            i
          ] }),
          E !== null ? /* @__PURE__ */ e.jsx("footer", { className: "o2-dialog__footer", children: E }) : null
        ]
      }
    )
  ] });
}, he = () => /* @__PURE__ */ e.jsx("svg", { viewBox: "0 0 12 12", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: /* @__PURE__ */ e.jsx("path", { d: "M3 4.75L6 7.75L9 4.75", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round", strokeLinejoin: "round" }) }), fe = () => /* @__PURE__ */ e.jsx("svg", { viewBox: "0 0 12 12", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: /* @__PURE__ */ e.jsx("path", { d: "M7.5 3L4.5 6L7.5 9", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round", strokeLinejoin: "round" }) }), ke = () => /* @__PURE__ */ e.jsx("svg", { viewBox: "0 0 12 12", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: /* @__PURE__ */ e.jsx("path", { d: "M4.5 3L7.5 6L4.5 9", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round", strokeLinejoin: "round" }) }), j2 = (t, r) => Number.isFinite(t) ? Math.min(Math.max(Math.trunc(t), 1), Math.max(r, 1)) : 1, ye = (t, r) => r <= 7 ? Array.from({ length: r }, (a, l) => l + 1) : t <= 4 ? [1, 2, 3, 4, 5, "ellipsis", r] : t >= r - 3 ? [1, "ellipsis", r - 4, r - 3, r - 2, r - 1, r] : [1, "ellipsis", t - 1, t, t + 1, "ellipsis", r], L0 = (t) => {
  if (t !== void 0)
    return typeof t == "number" ? `${t}px` : t;
};
function I3({ children: t, tone: r = "error", className: a = "", ...l }) {
  return /* @__PURE__ */ e.jsxs("span", { className: ["o2-table-status", `o2-table-status--${r}`, a].filter(Boolean).join(" "), ...l, children: [
    /* @__PURE__ */ e.jsx("span", { className: "o2-table-status__dot", "aria-hidden": "true" }),
    /* @__PURE__ */ e.jsx("span", { className: "o2-table-status__label", children: t })
  ] });
}
function O3({ type: t, checked: r = !1, expanded: a = !1, className: l = "", ...i }) {
  return /* @__PURE__ */ e.jsxs(
    "span",
    {
      className: [
        "o2-table-row-indicator",
        `o2-table-row-indicator--${t}`,
        r && "o2-table-row-indicator--checked",
        a && "o2-table-row-indicator--expanded",
        l
      ].filter(Boolean).join(" "),
      "aria-hidden": "true",
      ...i,
      children: [
        t === "expand" ? /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 12 12", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
          /* @__PURE__ */ e.jsx("path", { d: "M3 6H9", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round" }),
          a ? null : /* @__PURE__ */ e.jsx("path", { d: "M6 3V9", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round" })
        ] }) : null,
        t === "checkbox" && r ? /* @__PURE__ */ e.jsx("svg", { viewBox: "0 0 12 12", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ e.jsx("path", { d: "M3 6.2L5.2 8.4L9 4.4", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round", strokeLinejoin: "round" }) }) : null,
        t === "radio" && r ? /* @__PURE__ */ e.jsx("span", { className: "o2-table-row-indicator__radio-dot" }) : null
      ]
    }
  );
}
function Ce({
  columns: t,
  data: r,
  rowKey: a,
  width: l = 1199,
  ariaLabel: i = "表格",
  emptyText: n = "暂无数据",
  className: k = "",
  pagination: s,
  style: p,
  ...D
}) {
  const u = Math.max((s == null ? void 0 : s.pageSize) ?? r.length ?? 1, 1), j = Math.max((s == null ? void 0 : s.total) ?? r.length, 0), _ = Math.max(
    (s == null ? void 0 : s.totalPages) ?? Math.ceil((j || r.length || 1) / u),
    1
  ), [f, h] = G(j2((s == null ? void 0 : s.defaultCurrentPage) ?? 1, _)), m = j2((s == null ? void 0 : s.currentPage) ?? f, _), [y, M] = G(String((s == null ? void 0 : s.jumpValue) ?? m));
  z(() => {
    (s == null ? void 0 : s.currentPage) === void 0 && h((C) => j2(C, _));
  }, [s == null ? void 0 : s.currentPage, _]), z(() => {
    M(String((s == null ? void 0 : s.jumpValue) ?? m));
  }, [s == null ? void 0 : s.jumpValue, m]);
  const d = s2(() => {
    if (!s)
      return r;
    const C = (m - 1) * u;
    return r.slice(C, C + u);
  }, [m, r, s, u]), H = s2(
    () => (s == null ? void 0 : s.pageItems) ?? ye(m, _),
    [m, s == null ? void 0 : s.pageItems, _]
  ), w = (C) => {
    var g;
    const v = j2(C, _);
    (s == null ? void 0 : s.currentPage) === void 0 && h(v), (g = s == null ? void 0 : s.onPageChange) == null || g.call(s, v);
  }, E = () => {
    var v;
    const C = j2(Number(y), _);
    M(String(C)), w(C), (v = s == null ? void 0 : s.onJump) == null || v.call(s, C);
  }, N = (C, v) => {
    if (typeof a == "function")
      return String(a(C, v));
    if (a)
      return String(C[a]);
    const g = C.key;
    return String(g ?? v);
  }, L = (s == null ? void 0 : s.summaryText) ?? `共${j}条数据`, F = (s == null ? void 0 : s.pageSizeText) ?? `${u}条/页`, c = (s == null ? void 0 : s.jumpLabel) ?? "跳至", B = (s == null ? void 0 : s.jumpSuffixText) ?? `/${_}页`;
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: ["o2-table-frame", k].filter(Boolean).join(" "),
      style: {
        ...p,
        "--o2-table-width": L0(l)
      },
      ...D,
      children: /* @__PURE__ */ e.jsx("div", { className: "o2-table-frame__scroll", children: /* @__PURE__ */ e.jsxs("div", { className: "o2-table-frame__inner", children: [
        /* @__PURE__ */ e.jsxs("table", { className: "o2-table", "aria-label": i, children: [
          /* @__PURE__ */ e.jsx("colgroup", { children: t.map((C) => /* @__PURE__ */ e.jsx("col", { style: C.width !== void 0 ? { width: L0(C.width) } : void 0 }, `col-${C.key}`)) }),
          /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsx("tr", { children: t.map((C) => /* @__PURE__ */ e.jsx(
            "th",
            {
              className: [
                "o2-table__head-cell",
                C.align && `o2-table__cell--align-${C.align}`,
                C.headerClassName
              ].filter(Boolean).join(" "),
              scope: "col",
              children: C.title
            },
            `head-${C.key}`
          )) }) }),
          /* @__PURE__ */ e.jsx("tbody", { children: d.length ? d.map((C, v) => /* @__PURE__ */ e.jsx("tr", { className: "o2-table__row", children: t.map((g) => /* @__PURE__ */ e.jsx(
            "td",
            {
              className: [
                "o2-table__body-cell",
                g.align && `o2-table__cell--align-${g.align}`,
                g.className
              ].filter(Boolean).join(" "),
              children: g.render ? g.render(C, v) : C[g.key]
            },
            `${N(C, v)}-${g.key}`
          )) }, N(C, v))) : /* @__PURE__ */ e.jsx("tr", { children: /* @__PURE__ */ e.jsx("td", { className: "o2-table__empty", colSpan: t.length, children: n }) }) })
        ] }),
        s ? /* @__PURE__ */ e.jsxs("div", { className: "o2-table__footer", children: [
          /* @__PURE__ */ e.jsx("span", { className: "o2-table__summary", children: L }),
          /* @__PURE__ */ e.jsxs("button", { type: "button", className: "o2-table__page-size", "aria-label": "每页条数", children: [
            /* @__PURE__ */ e.jsx("span", { children: F }),
            /* @__PURE__ */ e.jsx("span", { className: "o2-table__page-size-icon", children: /* @__PURE__ */ e.jsx(he, {}) })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "o2-table__pager", "aria-label": "分页导航", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "o2-table__pager-arrow",
                "aria-label": "上一页",
                onClick: () => w(m - 1),
                children: /* @__PURE__ */ e.jsx(fe, {})
              }
            ),
            H.map(
              (C, v) => C === "ellipsis" ? /* @__PURE__ */ e.jsx("span", { className: "o2-table__pager-ellipsis", "aria-hidden": "true", children: "..." }, `ellipsis-${v}`) : /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: ["o2-table__pager-button", C === m && "o2-table__pager-button--active"].filter(Boolean).join(" "),
                  "aria-current": C === m ? "page" : void 0,
                  onClick: () => w(C),
                  children: C
                },
                `page-${C}`
              )
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "o2-table__pager-arrow",
                "aria-label": "下一页",
                onClick: () => w(m + 1),
                children: /* @__PURE__ */ e.jsx(ke, {})
              }
            )
          ] }),
          s.showQuickJumper === !1 ? null : /* @__PURE__ */ e.jsxs("label", { className: "o2-table__quick-jump", children: [
            /* @__PURE__ */ e.jsx("span", { children: c }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                className: "o2-table__quick-jump-input",
                inputMode: "numeric",
                value: y,
                onBlur: E,
                onChange: (C) => M(C.target.value.replace(/[^0-9]/g, "")),
                onKeyDown: (C) => {
                  C.key === "Enter" && E();
                },
                "aria-label": "跳转页码"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { children: B })
          ] })
        ] }) : null
      ] }) })
    }
  );
}
const xe = (t) => {
  var r;
  return (r = t.find((a) => !a.disabled)) == null ? void 0 : r.value;
}, U3 = ({
  options: t,
  value: r,
  defaultValue: a,
  onChange: l,
  className: i = "",
  variant: n = "filled",
  ariaLabel: k = "Radio button group"
}) => {
  var H;
  const s = r !== void 0, p = W.useMemo(() => xe(t), [t]), [D, u] = W.useState(() => a ?? p), j = s ? r : D, _ = "o2-radio-button-group", f = [_, `${_}--${n}`, i].filter(Boolean).join(" "), h = W.useRef({});
  W.useEffect(() => {
    if (s)
      return;
    j !== void 0 && t.some((E) => E.value === j && !E.disabled) || u(a ?? p);
  }, [a, p, s, t, j]);
  const m = W.useCallback(
    (w) => {
      w.disabled || (s || u(w.value), l == null || l(w));
    },
    [s, l]
  ), y = W.useMemo(() => t.filter((w) => !w.disabled), [t]), M = j && y.some((w) => w.value === j) ? j : (H = y[0]) == null ? void 0 : H.value, d = W.useCallback(
    (w, E) => {
      var L;
      if (y.length === 0)
        return;
      let N = y[0];
      if (E === "first")
        N = y[0];
      else if (E === "last")
        N = y[y.length - 1];
      else {
        const F = y.findIndex((C) => C.value === w), c = F >= 0 ? F : 0, B = E === "next" ? (c + 1) % y.length : (c - 1 + y.length) % y.length;
        N = y[B];
      }
      m(N), (L = h.current[N.value]) == null || L.focus();
    },
    [m, y]
  );
  return /* @__PURE__ */ e.jsx("div", { className: f, role: "radiogroup", "aria-label": k, children: /* @__PURE__ */ e.jsx("div", { className: `${_}__group`, children: t.map((w) => {
    const E = w.value === j, N = [
      `${_}__item`,
      E && `${_}__item--active`,
      w.disabled && `${_}__item--disabled`,
      w.icon && `${_}__item--with-icon`
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ e.jsxs(
      "button",
      {
        ref: (L) => {
          h.current[w.value] = L;
        },
        type: "button",
        role: "radio",
        "aria-checked": E,
        "aria-disabled": w.disabled || void 0,
        disabled: w.disabled,
        tabIndex: !w.disabled && w.value === M ? 0 : -1,
        className: N,
        onClick: () => m(w),
        onKeyDown: (L) => {
          w.disabled || ((L.key === "ArrowRight" || L.key === "ArrowDown") && (L.preventDefault(), d(w.value, "next")), (L.key === "ArrowLeft" || L.key === "ArrowUp") && (L.preventDefault(), d(w.value, "prev")), L.key === "Home" && (L.preventDefault(), d(w.value, "first")), L.key === "End" && (L.preventDefault(), d(w.value, "last")), (L.key === " " || L.key === "Enter") && (L.preventDefault(), m(w)));
        },
        children: [
          w.icon ? /* @__PURE__ */ e.jsx("span", { className: `${_}__item-icon`, children: w.icon }) : null,
          /* @__PURE__ */ e.jsx("span", { className: `${_}__item-label`, children: w.label }),
          w.count !== void 0 || w.badge ? /* @__PURE__ */ e.jsxs("span", { className: `${_}__item-meta`, children: [
            w.count !== void 0 ? /* @__PURE__ */ e.jsx("span", { className: `${_}__item-count`, children: w.count }) : null,
            w.badge ? /* @__PURE__ */ e.jsx("span", { className: `${_}__item-badge`, children: w.badge }) : null
          ] }) : null
        ]
      },
      w.value
    );
  }) }) });
}, De = ({
  checked: t,
  defaultChecked: r = !1,
  indeterminate: a = !1,
  disabled: l = !1,
  label: i,
  className: n = "",
  name: k,
  value: s,
  ariaLabel: p,
  onChange: D
}) => {
  const u = t !== void 0, [j, _] = W.useState(r), f = W.useRef(null), h = u ? t : j, m = a && !h, y = [
    "o2-checkbox",
    h && "o2-checkbox--checked",
    m && "o2-checkbox--indeterminate",
    l && "o2-checkbox--disabled",
    n
  ].filter(Boolean).join(" ");
  W.useEffect(() => {
    f.current && (f.current.indeterminate = m);
  }, [m]);
  const M = (d) => {
    const H = d.target.checked;
    u || _(H), D == null || D(H, d);
  };
  return /* @__PURE__ */ e.jsxs("label", { className: y, children: [
    /* @__PURE__ */ e.jsx(
      "input",
      {
        ref: f,
        className: "o2-checkbox__native",
        type: "checkbox",
        checked: h,
        disabled: l,
        name: k,
        value: s,
        "aria-label": p ?? (typeof i == "string" ? i : "checkbox"),
        "aria-checked": m ? "mixed" : h,
        onChange: M
      }
    ),
    /* @__PURE__ */ e.jsxs("span", { className: "o2-checkbox__control", "aria-hidden": "true", children: [
      /* @__PURE__ */ e.jsx("svg", { className: "o2-checkbox__icon o2-checkbox__icon--check", viewBox: "0 0 12 12", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ e.jsx(
        "path",
        {
          d: "M2.25 6.2L4.7 8.55L9.75 3.45",
          stroke: "currentColor",
          strokeWidth: "1.8",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        }
      ) }),
      /* @__PURE__ */ e.jsx("svg", { className: "o2-checkbox__icon o2-checkbox__icon--indeterminate", viewBox: "0 0 12 12", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ e.jsx("path", { d: "M3 6H9", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round" }) })
    ] }),
    i ? /* @__PURE__ */ e.jsx("span", { className: "o2-checkbox__label", children: i }) : null
  ] });
}, P3 = ({
  options: t,
  values: r,
  defaultValues: a = [],
  onChange: l,
  className: i = "",
  ariaLabel: n = "Checkbox group",
  columns: k
}) => {
  const s = r !== void 0, [p, D] = W.useState(a), u = s ? r : p, j = W.useMemo(() => new Set(u), [u]), _ = ["o2-checkbox-group", k ? "o2-checkbox-group--grid" : "", i].filter(Boolean).join(" "), f = k ? { "--o2-checkbox-group-columns": String(k) } : void 0, h = (m, y) => {
    const M = new Set(j);
    y ? M.add(m.value) : M.delete(m.value);
    const d = t.filter((H) => M.has(H.value)).map((H) => H.value);
    s || D(d), l == null || l(d, m);
  };
  return /* @__PURE__ */ e.jsx("div", { className: _, role: "group", "aria-label": n, style: f, children: t.map((m) => /* @__PURE__ */ e.jsx(
    De,
    {
      label: m.label,
      checked: j.has(m.value),
      disabled: m.disabled,
      indeterminate: m.indeterminate,
      ariaLabel: typeof m.label == "string" ? m.label : void 0,
      onChange: (y) => h(m, y)
    },
    m.value
  )) });
}, G3 = (t, r) => t.find((a) => a.key === r) || null, _e = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx(
    "path",
    {
      d: "M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14Z",
      stroke: "currentColor",
      strokeWidth: "1.2"
    }
  ),
  /* @__PURE__ */ e.jsx("path", { d: "M2.75 6H13.25", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M2.75 10H13.25", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M8 2C9.419 3.45887 10.2105 5.41824 10.2105 8C10.2105 10.5818 9.419 12.5411 8 14", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M8 2C6.581 3.45887 5.78947 5.41824 5.78947 8C5.78947 10.5818 6.581 12.5411 8 14", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round" })
] }), Y3 = ({
  logo: t,
  items: r,
  activeKey: a,
  actions: l = [],
  user: i,
  workspaceName: n,
  locale: k = "EN",
  ariaLabel: s = "顶部导航",
  onSelect: p,
  className: D = ""
}) => {
  const u = "o2-top-navigation", j = [u, D].filter(Boolean).join(" "), _ = i ? i.displayName ?? i.name : "";
  return /* @__PURE__ */ e.jsxs("header", { className: j, children: [
    /* @__PURE__ */ e.jsxs("div", { className: `${u}__left`, children: [
      /* @__PURE__ */ e.jsx("div", { className: `${u}__logo`, children: t || /* @__PURE__ */ e.jsx("span", { className: `${u}__logo-fallback`, children: "O2" }) }),
      /* @__PURE__ */ e.jsx("nav", { className: `${u}__items`, "aria-label": s, children: r.map((f) => {
        const h = a === f.key, m = [
          `${u}__item`,
          h && `${u}__item--active`,
          f.disabled && `${u}__item--disabled`
        ].filter(Boolean).join(" ");
        return /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: m,
            disabled: f.disabled,
            onClick: () => {
              var y;
              f.disabled || (p == null || p(f), (y = f.onClick) == null || y.call(f));
            },
            children: [
              f.icon && /* @__PURE__ */ e.jsx("span", { className: `${u}__item-icon`, children: f.icon }),
              /* @__PURE__ */ e.jsx("span", { className: `${u}__item-label`, children: f.label }),
              f.count !== void 0 && /* @__PURE__ */ e.jsx("span", { className: `${u}__item-count`, children: f.count })
            ]
          },
          f.key
        );
      }) })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: `${u}__right`, children: [
      l.length > 0 && /* @__PURE__ */ e.jsx("div", { className: `${u}__actions`, children: l.map((f) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `${u}__action`,
          onClick: f.onClick,
          title: f.label || f.key,
          "aria-label": f.label || f.key,
          children: f.icon
        },
        f.key
      )) }),
      k && /* @__PURE__ */ e.jsxs("div", { className: `${u}__locale`, children: [
        /* @__PURE__ */ e.jsx("span", { className: `${u}__locale-icon`, children: /* @__PURE__ */ e.jsx(_e, {}) }),
        /* @__PURE__ */ e.jsx("span", { children: k })
      ] }),
      (l.length > 0 || k) && n && /* @__PURE__ */ e.jsx("span", { className: `${u}__divider`, "aria-hidden": "true" }),
      n && /* @__PURE__ */ e.jsx("div", { className: `${u}__workspace`, title: n, children: n }),
      n && i && /* @__PURE__ */ e.jsx("span", { className: `${u}__divider`, "aria-hidden": "true" }),
      i && /* @__PURE__ */ e.jsxs(
        "button",
        {
          type: "button",
          className: [
            `${u}__user`,
            !_ && `${u}__user--compact`
          ].filter(Boolean).join(" "),
          onClick: i.onClick,
          "aria-label": i.name,
          children: [
            i.avatar || /* @__PURE__ */ e.jsx("span", { className: `${u}__avatar`, children: i.name.charAt(0).toUpperCase() }),
            _ && /* @__PURE__ */ e.jsx("span", { className: `${u}__username`, title: _, children: _ })
          ]
        }
      )
    ] })
  ] });
}, me = "creative-center", je = "account", ve = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "35 625 34 30", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx(
    "path",
    {
      fillRule: "evenodd",
      clipRule: "evenodd",
      d: "M57.32 647.041V643.46C56 646.13 53.5 648.69 49.75 648.69C44.84 648.69 40.849 644.69 40.849 639.76C40.849 634.84 44.84 630.84 49.75 630.84C53.5 630.84 56 633.4 57.32 636.061V632.514C59.049 634.084 60.139 637.24 60.139 639.76C60.139 642.28 59.049 645.472 57.32 647.041ZM68.46 639.76C68.46 637.76 67.53 635.88 66.45 634.25L66.57 638.17C65.88 638.17 66.16 637.101 65.549 635.15C64.269 631.09 61.2 627.62 57.32 625.97V628.351C56.309 626.83 53.126 625 49.75 625C41.61 625 35 631.61 35 639.76C35 647.91 41.61 654.52 49.75 654.52C53.181 654.52 56.309 652.69 57.32 651.17V653.55C61.2 651.9 64.269 648.44 65.549 644.38C66.16 642.42 65.877 641.351 66.57 641.351L66.45 645.27C67.53 643.641 68.46 641.76 68.46 639.76Z",
      fill: "currentColor"
    }
  ),
  /* @__PURE__ */ e.jsx(
    "path",
    {
      fillRule: "evenodd",
      clipRule: "evenodd",
      d: "M69.5004 652.395L68.4194 653.476H64.1094L67.6234 649.961C68.0484 649.556 68.2294 649.235 68.2294 648.893C68.2294 648.401 67.8964 648.084 67.3784 648.084C66.7764 648.084 66.4324 648.429 66.4324 649.028V649.088H65.1514V649.028C65.1514 647.836 66.0804 647.004 67.4144 647.004C68.7024 647.004 69.5034 647.728 69.5034 648.893C69.5034 649.52 69.1914 650.132 68.5794 650.709L66.7794 652.395H69.5004Z",
      fill: "currentColor"
    }
  )
] }), we = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 18 18", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("path", { d: "M6.75 4.5V3.75C6.75 3.336 7.086 3 7.5 3H10.5C10.914 3 11.25 3.336 11.25 3.75V4.5", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("rect", { x: "2.25", y: "4.5", width: "13.5", height: "10.5", rx: "2.2", stroke: "currentColor", strokeWidth: "1.4" }),
  /* @__PURE__ */ e.jsx("path", { d: "M2.25 8.25C4.208 9.125 6.488 9.562 9 9.562C11.512 9.562 13.792 9.125 15.75 8.25", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round" })
] }), ge = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 18 18", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("ellipse", { cx: "9", cy: "4.5", rx: "5.25", ry: "2.25", stroke: "currentColor", strokeWidth: "1.4" }),
  /* @__PURE__ */ e.jsx("path", { d: "M3.75 4.5V8.25C3.75 9.493 6.1 10.5 9 10.5C11.9 10.5 14.25 9.493 14.25 8.25V4.5", stroke: "currentColor", strokeWidth: "1.4" }),
  /* @__PURE__ */ e.jsx("path", { d: "M3.75 8.25V12C3.75 13.243 6.1 14.25 9 14.25C11.9 14.25 14.25 13.243 14.25 12V8.25", stroke: "currentColor", strokeWidth: "1.4" })
] }), Fe = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 18 18", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("rect", { x: "3", y: "3.75", width: "12", height: "10.5", rx: "2.2", stroke: "currentColor", strokeWidth: "1.4" }),
  /* @__PURE__ */ e.jsx("path", { d: "M7.125 7.5L10.125 9.375L7.125 11.25V7.5Z", fill: "currentColor" }),
  /* @__PURE__ */ e.jsx("path", { d: "M12.75 5.25H14.25V6.75", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round", strokeLinejoin: "round" })
] }), be = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 18 18", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("circle", { cx: "9", cy: "9", r: "5.25", stroke: "currentColor", strokeWidth: "1.4" }),
  /* @__PURE__ */ e.jsx("path", { d: "M12.75 5.25C10.687 5.25 9 6.937 9 9C9 11.063 7.313 12.75 5.25 12.75", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round" })
] }), Le = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 18 18", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("rect", { x: "3.25", y: "3.25", width: "4.5", height: "4.5", rx: "1.1", stroke: "currentColor", strokeWidth: "1.4" }),
  /* @__PURE__ */ e.jsx("rect", { x: "10.25", y: "3.25", width: "4.5", height: "4.5", rx: "1.1", stroke: "currentColor", strokeWidth: "1.4" }),
  /* @__PURE__ */ e.jsx("rect", { x: "3.25", y: "10.25", width: "4.5", height: "4.5", rx: "1.1", stroke: "currentColor", strokeWidth: "1.4" }),
  /* @__PURE__ */ e.jsx("rect", { x: "10.25", y: "10.25", width: "4.5", height: "4.5", rx: "1.1", stroke: "currentColor", strokeWidth: "1.4" })
] }), Ve = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 18 18", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("path", { d: "M5.25 6V4.875C5.25 4.254 5.754 3.75 6.375 3.75H11.625C12.246 3.75 12.75 4.254 12.75 4.875V6", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("rect", { x: "3", y: "6", width: "12", height: "8.25", rx: "2.2", stroke: "currentColor", strokeWidth: "1.4" }),
  /* @__PURE__ */ e.jsx("path", { d: "M7.125 9H10.875", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round" })
] }), Me = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("circle", { cx: "12", cy: "8", r: "3.25", stroke: "currentColor", strokeWidth: "1.6" }),
  /* @__PURE__ */ e.jsx("path", { d: "M6.75 18.25C6.75 15.9028 9.1005 14 12 14C14.8995 14 17.25 15.9028 17.25 18.25", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("rect", { x: "3.5", y: "3.5", width: "17", height: "17", rx: "5", stroke: "currentColor", strokeWidth: "1.4" })
] }), He = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("rect", { x: "4", y: "4.5", width: "16", height: "15", rx: "4", stroke: "currentColor", strokeWidth: "1.5" }),
  /* @__PURE__ */ e.jsx("path", { d: "M8 9H16", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M8 12.5H14", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M8 16H12", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("circle", { cx: "17", cy: "16", r: "1.6", fill: "currentColor" })
] }), Ee = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("circle", { cx: "12", cy: "6.25", r: "2.5", stroke: "currentColor", strokeWidth: "1.5" }),
  /* @__PURE__ */ e.jsx("circle", { cx: "6.25", cy: "16.25", r: "2.5", stroke: "currentColor", strokeWidth: "1.5" }),
  /* @__PURE__ */ e.jsx("circle", { cx: "17.75", cy: "16.25", r: "2.5", stroke: "currentColor", strokeWidth: "1.5" }),
  /* @__PURE__ */ e.jsx("path", { d: "M10.9 8.35L7.45 13.7", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M13.1 8.35L16.55 13.7", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
] }), $e = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("rect", { x: "3.75", y: "6", width: "16.5", height: "12", rx: "3.5", stroke: "currentColor", strokeWidth: "1.5" }),
  /* @__PURE__ */ e.jsx("path", { d: "M8.25 12H15.75", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M9 9L6.75 15", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M15 9L17.25 15", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
] }), Ne = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 18 18", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("path", { d: "M7.03 10.97L10.97 7.03", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M6.375 12.75H5.625C4.174 12.75 3 11.576 3 10.125C3 8.674 4.174 7.5 5.625 7.5H6.75", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M11.25 10.5H12.375C13.826 10.5 15 9.326 15 7.875C15 6.424 13.826 5.25 12.375 5.25H11.625", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
] }), Be = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 18 18", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("path", { d: "M5.25 3.75H10.5L13.5 6.75V14.25C13.5 14.664 13.164 15 12.75 15H5.25C4.836 15 4.5 14.664 4.5 14.25V4.5C4.5 4.086 4.836 3.75 5.25 3.75Z", stroke: "currentColor", strokeWidth: "1.4", strokeLinejoin: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M10.5 3.75V6.75H13.5", stroke: "currentColor", strokeWidth: "1.4", strokeLinejoin: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M7.125 9H10.875", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round" })
] }), Ae = [
  { key: "delivery-tools", label: "投放工具", icon: /* @__PURE__ */ e.jsx(we, {}) },
  { key: "data-center", label: "数据中心", icon: /* @__PURE__ */ e.jsx(ge, {}) },
  { key: "creative-center", label: "素材中心", icon: /* @__PURE__ */ e.jsx(Fe, {}) },
  { key: "media-center", label: "媒体中心", icon: /* @__PURE__ */ e.jsx(be, {}) },
  { key: "app-center", label: "应用中心", icon: /* @__PURE__ */ e.jsx(Le, {}) },
  { key: "toolbox", label: "工具箱", icon: /* @__PURE__ */ e.jsx(Ve, {}) }
], Se = [
  { key: "account", label: "账户管理", icon: /* @__PURE__ */ e.jsx(Me, {}) },
  { key: "media", label: "媒体列表", icon: /* @__PURE__ */ e.jsx(He, {}) },
  { key: "channel", label: "渠道号…", icon: /* @__PURE__ */ e.jsx(Ee, {}) },
  { key: "settlement", label: "结算管理", icon: /* @__PURE__ */ e.jsx($e, {}) }
], Ze = [
  { key: "link", icon: /* @__PURE__ */ e.jsx(Ne, {}) },
  { key: "doc", icon: /* @__PURE__ */ e.jsx(Be, {}) }
], Te = ({
  children: t,
  className: r = "",
  activeTopKey: a,
  defaultActiveTopKey: l = me,
  activeSideKey: i,
  defaultActiveSideKey: n = je,
  onTopItemChange: k,
  onSideItemChange: s
}) => {
  const p = "o2-fixed-master-layout", D = [p, r].filter(Boolean).join(" "), [u, j] = G(l), [_, f] = G(n), h = a ?? u, m = i ?? _, y = (d) => {
    a === void 0 && j(d), k == null || k(d);
  }, M = (d) => {
    i === void 0 && f(d), s == null || s(d);
  };
  return /* @__PURE__ */ e.jsxs("div", { className: D, children: [
    /* @__PURE__ */ e.jsxs("header", { className: `${p}__topbar`, children: [
      /* @__PURE__ */ e.jsx("div", { className: `${p}__brand`, "aria-label": "基础模版品牌标识", children: /* @__PURE__ */ e.jsx("span", { className: `${p}__brand-mark`, children: /* @__PURE__ */ e.jsx(ve, {}) }) }),
      /* @__PURE__ */ e.jsx("nav", { className: `${p}__top-menu`, "aria-label": "基础模版顶部导航", children: Ae.map((d) => {
        const H = h === d.key;
        return /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: [
              `${p}__top-item`,
              H && `${p}__top-item--active`
            ].filter(Boolean).join(" "),
            "aria-current": H ? "page" : void 0,
            onClick: () => y(d.key),
            children: [
              /* @__PURE__ */ e.jsx("span", { className: `${p}__top-item-icon`, children: d.icon }),
              /* @__PURE__ */ e.jsx("span", { className: `${p}__top-item-label`, children: d.label })
            ]
          },
          d.key
        );
      }) })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: `${p}__body`, children: [
      /* @__PURE__ */ e.jsxs("aside", { className: `${p}__sidebar`, children: [
        /* @__PURE__ */ e.jsxs("div", { className: `${p}__sidebar-main`, children: [
          /* @__PURE__ */ e.jsxs("div", { className: `${p}__game`, children: [
            /* @__PURE__ */ e.jsxs("div", { className: `${p}__game-cover`, "aria-hidden": "true", children: [
              /* @__PURE__ */ e.jsx("span", { className: `${p}__game-cover-glow` }),
              /* @__PURE__ */ e.jsx("span", { className: `${p}__game-cover-badge`, children: "S15" })
            ] }),
            /* @__PURE__ */ e.jsx("span", { className: `${p}__game-title`, children: "王者荣耀" })
          ] }),
          /* @__PURE__ */ e.jsx("nav", { className: `${p}__side-menu`, "aria-label": "基础模版侧边导航", children: Se.map((d) => {
            const H = m === d.key;
            return /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                className: [
                  `${p}__side-item`,
                  H && `${p}__side-item--active`
                ].filter(Boolean).join(" "),
                "aria-current": H ? "page" : void 0,
                onClick: () => M(d.key),
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: `${p}__side-item-icon`, children: d.icon }),
                  /* @__PURE__ */ e.jsx("span", { className: `${p}__side-item-label`, title: d.label, children: d.label })
                ]
              },
              d.key
            );
          }) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: `${p}__side-footer`, children: Ze.map((d) => /* @__PURE__ */ e.jsx("span", { className: `${p}__side-footer-item`, children: d.icon }, d.key)) })
      ] }),
      /* @__PURE__ */ e.jsx("main", { className: `${p}__main`, children: /* @__PURE__ */ e.jsx("div", { className: `${p}__surface`, children: /* @__PURE__ */ e.jsx("div", { className: `${p}__surface-inner`, children: t }) }) })
    ] })
  ] });
}, We = "workbench", Re = "media", Ie = "planning", Oe = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "15 12 34 30", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx(
    "path",
    {
      fillRule: "evenodd",
      clipRule: "evenodd",
      d: "M37.32 34.041V30.46C36 33.13 33.5 35.69 29.75 35.69C24.84 35.69 20.849 31.69 20.849 26.76C20.849 21.84 24.84 17.84 29.75 17.84C33.5 17.84 36 20.4 37.32 23.061V19.514C39.049 21.084 40.139 24.24 40.139 26.76C40.139 29.28 39.049 32.472 37.32 34.041ZM48.46 26.76C48.46 24.76 47.53 22.88 46.45 21.25L46.57 25.17C45.88 25.17 46.16 24.101 45.549 22.15C44.269 18.09 41.2 14.62 37.32 12.97V15.351C36.309 13.83 33.126 12 29.75 12C21.61 12 15 18.61 15 26.76C15 34.91 21.61 41.52 29.75 41.52C33.181 41.52 36.309 39.69 37.32 38.17V40.55C41.2 38.9 44.269 35.44 45.549 31.38C46.16 29.42 45.877 28.351 46.57 28.351L46.45 32.27C47.53 30.641 48.46 28.76 48.46 26.76Z",
      fill: "currentColor"
    }
  ),
  /* @__PURE__ */ e.jsx(
    "path",
    {
      fillRule: "evenodd",
      clipRule: "evenodd",
      d: "M49.5004 39.3949L48.4194 40.4759H44.1094L47.6234 36.9609C48.0484 36.5559 48.2294 36.2349 48.2294 35.8929C48.2294 35.4009 47.8964 35.0839 47.3784 35.0839C46.7764 35.0839 46.4324 35.4289 46.4324 36.0279V36.0879H45.1514V36.0279C45.1514 34.8359 46.0804 34.0039 47.4144 34.0039C48.7024 34.0039 49.5034 34.7279 49.5034 35.8929C49.5034 36.5199 49.1914 37.1319 48.5794 37.7089L46.7794 39.3949H49.5004Z",
      fill: "currentColor"
    }
  )
] }), Ue = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 20 20", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("rect", { x: "3.25", y: "4.25", width: "13.5", height: "10.5", rx: "2.25", stroke: "currentColor", strokeWidth: "1.5" }),
  /* @__PURE__ */ e.jsx("path", { d: "M6.5 8H13.5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M6.5 11.25H10.75", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("circle", { cx: "14", cy: "11.25", r: "1", fill: "currentColor" })
] }), Pe = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 20 20", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("path", { d: "M7.5 5V4.25C7.5 3.83579 7.83579 3.5 8.25 3.5H11.75C12.1642 3.5 12.5 3.83579 12.5 4.25V5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("rect", { x: "3", y: "5", width: "14", height: "10.5", rx: "2.25", stroke: "currentColor", strokeWidth: "1.5" }),
  /* @__PURE__ */ e.jsx("path", { d: "M3 8.75C5.032 9.638 7.365 10.082 10 10.082C12.635 10.082 14.968 9.638 17 8.75", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
] }), Ge = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 20 20", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("ellipse", { cx: "10", cy: "5", rx: "5.75", ry: "2.5", stroke: "currentColor", strokeWidth: "1.5" }),
  /* @__PURE__ */ e.jsx("path", { d: "M4.25 5V9.25C4.25 10.631 6.825 11.75 10 11.75C13.175 11.75 15.75 10.631 15.75 9.25V5", stroke: "currentColor", strokeWidth: "1.5" }),
  /* @__PURE__ */ e.jsx("path", { d: "M4.25 9.25V13.5C4.25 14.881 6.825 16 10 16C13.175 16 15.75 14.881 15.75 13.5V9.25", stroke: "currentColor", strokeWidth: "1.5" })
] }), Ye = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 20 20", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("rect", { x: "3", y: "4", width: "14", height: "11.5", rx: "2.25", stroke: "currentColor", strokeWidth: "1.5" }),
  /* @__PURE__ */ e.jsx("path", { d: "M8 8L12 10.5L8 13V8Z", fill: "currentColor" })
] }), Ke = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 20 20", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("circle", { cx: "10", cy: "10", r: "5.75", stroke: "currentColor", strokeWidth: "1.5" }),
  /* @__PURE__ */ e.jsx("path", { d: "M14 6C11.731 6 9.9 7.831 9.9 10.1C9.9 12.369 8.069 14.2 5.8 14.2", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
] }), qe = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 20 20", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("rect", { x: "3", y: "3", width: "5", height: "5", rx: "1.2", stroke: "currentColor", strokeWidth: "1.5" }),
  /* @__PURE__ */ e.jsx("rect", { x: "12", y: "3", width: "5", height: "5", rx: "1.2", stroke: "currentColor", strokeWidth: "1.5" }),
  /* @__PURE__ */ e.jsx("rect", { x: "3", y: "12", width: "5", height: "5", rx: "1.2", stroke: "currentColor", strokeWidth: "1.5" }),
  /* @__PURE__ */ e.jsx("rect", { x: "12", y: "12", width: "5", height: "5", rx: "1.2", stroke: "currentColor", strokeWidth: "1.5" })
] }), ze = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 20 20", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("rect", { x: "3", y: "4.5", width: "14", height: "11", rx: "2.25", stroke: "currentColor", strokeWidth: "1.5" }),
  /* @__PURE__ */ e.jsx("path", { d: "M3 8.25H17", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M6.25 12H9.25", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
] }), Je = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 20 20", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("path", { d: "M6 6V5.25C6 4.55964 6.55964 4 7.25 4H12.75C13.4404 4 14 4.55964 14 5.25V6", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("rect", { x: "3", y: "6", width: "14", height: "9.75", rx: "2.25", stroke: "currentColor", strokeWidth: "1.5" }),
  /* @__PURE__ */ e.jsx("path", { d: "M8 10H12", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
] }), Xe = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("path", { d: "M8 3.5V9.25", stroke: "currentColor", strokeWidth: "1.25", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M5.75 7.75L8 10L10.25 7.75", stroke: "currentColor", strokeWidth: "1.25", strokeLinecap: "round", strokeLinejoin: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M4.25 11.5H11.75", stroke: "currentColor", strokeWidth: "1.25", strokeLinecap: "round" })
] }), Qe = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("path", { d: "M5.5 11.25H10.5C10.96 11.25 11.25 10.96 11.25 10.5V7.75C11.25 5.95 9.8 4.5 8 4.5C6.2 4.5 4.75 5.95 4.75 7.75V10.5C4.75 10.96 5.04 11.25 5.5 11.25Z", stroke: "currentColor", strokeWidth: "1.25" }),
  /* @__PURE__ */ e.jsx("path", { d: "M6.5 12.25C6.75 12.82 7.28 13.2 8 13.2C8.72 13.2 9.25 12.82 9.5 12.25", stroke: "currentColor", strokeWidth: "1.25", strokeLinecap: "round" })
] }), e3 = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 16 16", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("circle", { cx: "8", cy: "8", r: "5.25", stroke: "currentColor", strokeWidth: "1.25" }),
  /* @__PURE__ */ e.jsx("path", { d: "M6.9 6.45C6.9 5.78 7.42 5.25 8.16 5.25C8.94 5.25 9.45 5.72 9.45 6.35C9.45 6.94 9.16 7.26 8.58 7.63C8.16 7.9 7.9 8.19 7.9 8.75V9", stroke: "currentColor", strokeWidth: "1.25", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("circle", { cx: "7.95", cy: "11.2", r: "0.7", fill: "currentColor" })
] }), t3 = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("circle", { cx: "12", cy: "8", r: "3.25", stroke: "currentColor", strokeWidth: "1.6" }),
  /* @__PURE__ */ e.jsx("path", { d: "M6.75 18.25C6.75 15.9028 9.1005 14 12 14C14.8995 14 17.25 15.9028 17.25 18.25", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("rect", { x: "3.5", y: "3.5", width: "17", height: "17", rx: "5", stroke: "currentColor", strokeWidth: "1.4" })
] }), o3 = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("rect", { x: "4", y: "4.5", width: "16", height: "15", rx: "4", stroke: "currentColor", strokeWidth: "1.5" }),
  /* @__PURE__ */ e.jsx("path", { d: "M8 9H16", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M8 12.5H14", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M8 16H12", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("circle", { cx: "17", cy: "16", r: "1.6", fill: "currentColor" })
] }), r3 = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("circle", { cx: "12", cy: "6.25", r: "2.5", stroke: "currentColor", strokeWidth: "1.5" }),
  /* @__PURE__ */ e.jsx("circle", { cx: "6.25", cy: "16.25", r: "2.5", stroke: "currentColor", strokeWidth: "1.5" }),
  /* @__PURE__ */ e.jsx("circle", { cx: "17.75", cy: "16.25", r: "2.5", stroke: "currentColor", strokeWidth: "1.5" }),
  /* @__PURE__ */ e.jsx("path", { d: "M10.9 8.35L7.45 13.7", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M13.1 8.35L16.55 13.7", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
] }), s3 = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("rect", { x: "3.75", y: "6", width: "16.5", height: "12", rx: "3.5", stroke: "currentColor", strokeWidth: "1.5" }),
  /* @__PURE__ */ e.jsx("path", { d: "M8.25 12H15.75", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M9 9L6.75 15", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M15 9L17.25 15", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
] }), l3 = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 18 18", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("path", { d: "M7.03 10.97L10.97 7.03", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M6.375 12.75H5.625C4.174 12.75 3 11.576 3 10.125C3 8.674 4.174 7.5 5.625 7.5H6.75", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M11.25 10.5H12.375C13.826 10.5 15 9.326 15 7.875C15 6.424 13.826 5.25 12.375 5.25H11.625", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
] }), a3 = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 18 18", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("rect", { x: "4", y: "3.75", width: "10", height: "10.5", rx: "2.25", stroke: "currentColor", strokeWidth: "1.4" }),
  /* @__PURE__ */ e.jsx("path", { d: "M7 9H11", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round" })
] }), i3 = () => /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 12 12", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
  /* @__PURE__ */ e.jsx("path", { d: "M4 2.75V9.25", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round" }),
  /* @__PURE__ */ e.jsx("path", { d: "M7.5 3.5L9 5L10.5 3.5", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round", strokeLinejoin: "round" })
] }), n3 = [
  { key: "workbench", label: "工作台", icon: /* @__PURE__ */ e.jsx(Ue, {}) },
  { key: "delivery-tools", label: "投放工具", icon: /* @__PURE__ */ e.jsx(Pe, {}) },
  { key: "data-center", label: "数据中心", icon: /* @__PURE__ */ e.jsx(Ge, {}) },
  { key: "creative-center", label: "素材中心", icon: /* @__PURE__ */ e.jsx(Ye, {}) },
  { key: "media-center", label: "媒体中心", icon: /* @__PURE__ */ e.jsx(Ke, {}) },
  { key: "app-center", label: "应用中心", icon: /* @__PURE__ */ e.jsx(qe, {}) },
  { key: "settlement-center", label: "结算中心", icon: /* @__PURE__ */ e.jsx(ze, {}) },
  { key: "toolbox", label: "工具箱", icon: /* @__PURE__ */ e.jsx(Je, {}) }
], c3 = [
  { key: "account", label: "账户管理", icon: /* @__PURE__ */ e.jsx(t3, {}) },
  { key: "media", label: "媒体列表", icon: /* @__PURE__ */ e.jsx(o3, {}) },
  { key: "channel", label: "渠道号…", icon: /* @__PURE__ */ e.jsx(r3, {}) },
  { key: "settlement", label: "结算管理", icon: /* @__PURE__ */ e.jsx(s3, {}) }
], d3 = [
  { key: "link", icon: /* @__PURE__ */ e.jsx(l3, {}) },
  { key: "doc", icon: /* @__PURE__ */ e.jsx(a3, {}) }
], p3 = [
  { key: "planning", label: "素材规划" },
  { key: "production", label: "素材制作" }
], u3 = [
  { key: "1", date: "2024.04.12", media: "AMS(广点通)", platform: "iOS", impressionA: "10,000", impressionB: "10,000", clickA: "10,000", clickB: "10,000", install: "10,000" },
  { key: "2", date: "2024.04.12", media: "巨量引擎(头条系)", platform: "安卓", impressionA: "10,000", impressionB: "10,000", clickA: "10,000", clickB: "10,000", install: "10,000" },
  { key: "3", date: "2024.04.12", media: "AMS(广点通)", platform: "iOS", impressionA: "10,000", impressionB: "10,000", clickA: "10,000", clickB: "10,000", install: "10,000" },
  { key: "4", date: "2024.04.12", media: "巨量引擎(头条系)", platform: "安卓", impressionA: "10,000", impressionB: "10,000", clickA: "10,000", clickB: "10,000", install: "10,000" },
  { key: "5", date: "2024.04.12", media: "AMS(广点通)", platform: "iOS", impressionA: "10,000", impressionB: "10,000", clickA: "10,000", clickB: "10,000", install: "10,000" },
  { key: "6", date: "2024.04.12", media: "巨量引擎(头条系)", platform: "安卓", impressionA: "10,000", impressionB: "10,000", clickA: "10,000", clickB: "10,000", install: "10,000" },
  { key: "7", date: "2024.04.12", media: "AMS(广点通)", platform: "iOS", impressionA: "10,000", impressionB: "10,000", clickA: "10,000", clickB: "10,000", install: "10,000" },
  { key: "8", date: "2024.04.12", media: "巨量引擎(头条系)", platform: "安卓", impressionA: "10,000", impressionB: "10,000", clickA: "10,000", clickB: "10,000", install: "10,000" },
  { key: "9", date: "2024.04.12", media: "AMS(广点通)", platform: "iOS", impressionA: "10,000", impressionB: "10,000", clickA: "10,000", clickB: "10,000", install: "10,000" }
], n2 = ({ children: t }) => /* @__PURE__ */ e.jsxs("span", { className: "o2-app-layout__table-header-label", children: [
  /* @__PURE__ */ e.jsx("span", { children: t }),
  /* @__PURE__ */ e.jsx("span", { className: "o2-app-layout__table-header-sort", children: /* @__PURE__ */ e.jsx(i3, {}) })
] }), h3 = [
  { key: "date", title: /* @__PURE__ */ e.jsx(n2, { children: "时间" }), width: "16%", render: (t) => t.date },
  { key: "media", title: /* @__PURE__ */ e.jsx(n2, { children: "一级媒体" }), width: "19%", render: (t) => t.media },
  { key: "platform", title: /* @__PURE__ */ e.jsx(n2, { children: "平台" }), width: "10%", render: (t) => t.platform },
  { key: "impressionA", title: /* @__PURE__ */ e.jsx(n2, { children: "展示量" }), width: "11%", align: "center", render: (t) => t.impressionA },
  { key: "impressionB", title: /* @__PURE__ */ e.jsx(n2, { children: "展示量" }), width: "11%", align: "center", render: (t) => t.impressionB },
  { key: "clickA", title: /* @__PURE__ */ e.jsx(n2, { children: "点击量" }), width: "11%", align: "center", render: (t) => t.clickA },
  { key: "clickB", title: /* @__PURE__ */ e.jsx(n2, { children: "点击量" }), width: "11%", align: "center", render: (t) => t.clickB },
  { key: "install", title: /* @__PURE__ */ e.jsx(n2, { children: "新进量" }), width: "11%", align: "center", render: (t) => t.install }
], f3 = {
  total: 20,
  totalPages: 2,
  pageSize: 10,
  currentPage: 1,
  pageItems: [1, 2],
  summaryText: "共20条数据",
  pageSizeText: "10条/页",
  jumpLabel: "跳至",
  jumpValue: "2",
  jumpSuffixText: "/2页"
}, Z0 = [
  { key: "ams", label: "AMS(广点通)" },
  { key: "ocean", label: "巨量引擎(头条系)" }
], T0 = [
  { key: "ams", label: "AMS(广点通)" },
  { key: "headline", label: "巨量引擎(头条系)" }
], W0 = [
  { key: "ios", label: "iOS" },
  { key: "android", label: "安卓" }
];
var V0;
const k3 = (V0 = Z0[0]) == null ? void 0 : V0.key;
var M0;
const y3 = (M0 = T0[0]) == null ? void 0 : M0.key;
var H0;
const C3 = (H0 = W0[0]) == null ? void 0 : H0.key, Y2 = ({ label: t, selectedKey: r, options: a, ariaLabel: l, labelWidth: i, width: n = 219, onSelect: k }) => /* @__PURE__ */ e.jsxs(
  "div",
  {
    className: "o2-app-layout__filter-field",
    style: {
      "--o2-app-layout-filter-label-width": `${i}px`,
      "--o2-app-layout-filter-width": `${n}px`
    },
    children: [
      /* @__PURE__ */ e.jsx("span", { className: "o2-app-layout__filter-field-label", children: t }),
      /* @__PURE__ */ e.jsx(
        E0,
        {
          selectedKey: r,
          options: a,
          ariaLabel: l,
          listAriaLabel: `${l}选项列表`,
          className: "o2-app-layout__filter-select",
          size: "medium",
          onSelect: k
        }
      )
    ]
  }
), x3 = ({
  children: t,
  className: r = "",
  tabs: a = p3,
  filters: l,
  activeTopKey: i,
  defaultActiveTopKey: n = We,
  activeSideKey: k,
  defaultActiveSideKey: s = Re,
  activeTabKey: p,
  defaultActiveTabKey: D = Ie,
  onTopItemChange: u,
  onSideItemChange: j,
  onTabChange: _
}) => {
  const [f, h] = G(n), [m, y] = G(s), [M, d] = G(k3), [H, w] = G(y3), [E, N] = G(C3), L = i ?? f, F = k ?? m, c = (g) => {
    i === void 0 && h(g), u == null || u(g);
  }, B = (g) => {
    k === void 0 && y(g), j == null || j(g);
  }, C = () => {
    d(void 0), w(void 0), N(void 0);
  }, v = l ?? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(
      Y2,
      {
        label: "投放平台：",
        selectedKey: M,
        options: Z0,
        ariaLabel: "投放平台筛选",
        labelWidth: 76,
        onSelect: (g) => d(g.key)
      }
    ),
    /* @__PURE__ */ e.jsx(
      Y2,
      {
        label: "一级媒体：",
        selectedKey: H,
        options: T0,
        ariaLabel: "一级媒体筛选",
        labelWidth: 68,
        onSelect: (g) => w(g.key)
      }
    ),
    /* @__PURE__ */ e.jsx(
      Y2,
      {
        label: "平台：",
        selectedKey: E,
        options: W0,
        ariaLabel: "平台筛选",
        labelWidth: 42,
        onSelect: (g) => N(g.key)
      }
    ),
    /* @__PURE__ */ e.jsxs("div", { className: "o2-app-layout__toolbar-actions", children: [
      /* @__PURE__ */ e.jsx(K2, { size: "medium", children: "查询" }),
      /* @__PURE__ */ e.jsx(K2, { variant: "outline", theme: "gray", size: "medium", onClick: C, children: "清空" })
    ] })
  ] });
  return /* @__PURE__ */ e.jsxs("div", { className: ["o2-app-layout", r].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ e.jsxs("header", { className: "o2-app-layout__topbar", children: [
      /* @__PURE__ */ e.jsx("div", { className: "o2-app-layout__brand", "aria-label": "模版2品牌标识", children: /* @__PURE__ */ e.jsx("span", { className: "o2-app-layout__brand-mark", children: /* @__PURE__ */ e.jsx(Oe, {}) }) }),
      /* @__PURE__ */ e.jsx("nav", { className: "o2-app-layout__top-menu", "aria-label": "模版2顶部导航", children: n3.map((g) => {
        const V = L === g.key;
        return /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: ["o2-app-layout__top-item", V && "o2-app-layout__top-item--active"].filter(Boolean).join(" "),
            "aria-current": V ? "page" : void 0,
            onClick: () => c(g.key),
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "o2-app-layout__top-item-icon", children: g.icon }),
              /* @__PURE__ */ e.jsx("span", { className: "o2-app-layout__top-item-label", children: g.label })
            ]
          },
          g.key
        );
      }) }),
      /* @__PURE__ */ e.jsxs("div", { className: "o2-app-layout__top-actions", children: [
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "o2-app-layout__top-action", "aria-label": "下载", children: /* @__PURE__ */ e.jsx(Xe, {}) }),
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "o2-app-layout__top-action", "aria-label": "消息提醒", children: /* @__PURE__ */ e.jsx(Qe, {}) }),
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "o2-app-layout__top-action", "aria-label": "帮助", children: /* @__PURE__ */ e.jsx(e3, {}) }),
        /* @__PURE__ */ e.jsx("span", { className: "o2-app-layout__locale", children: "CN" }),
        /* @__PURE__ */ e.jsx("span", { className: "o2-app-layout__top-divider", "aria-hidden": "true" }),
        /* @__PURE__ */ e.jsx("span", { className: "o2-app-layout__username", children: "v_miny…" }),
        /* @__PURE__ */ e.jsx("span", { className: "o2-app-layout__avatar", children: "S" })
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "o2-app-layout__body", children: [
      /* @__PURE__ */ e.jsxs("aside", { className: "o2-app-layout__sidebar", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "o2-app-layout__sidebar-main", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "o2-app-layout__game", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "o2-app-layout__game-cover", "aria-hidden": "true", children: [
              /* @__PURE__ */ e.jsx("span", { className: "o2-app-layout__game-cover-glow" }),
              /* @__PURE__ */ e.jsx("span", { className: "o2-app-layout__game-cover-badge", children: "S15" })
            ] }),
            /* @__PURE__ */ e.jsx("span", { className: "o2-app-layout__game-title", children: "王者荣耀" })
          ] }),
          /* @__PURE__ */ e.jsx("nav", { className: "o2-app-layout__side-menu", "aria-label": "模版2侧边导航", children: c3.map((g) => {
            const V = F === g.key;
            return /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                className: ["o2-app-layout__side-item", V && "o2-app-layout__side-item--active"].filter(Boolean).join(" "),
                "aria-current": V ? "page" : void 0,
                onClick: () => B(g.key),
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "o2-app-layout__side-item-icon", children: g.icon }),
                  /* @__PURE__ */ e.jsx("span", { className: "o2-app-layout__side-item-label", title: g.label, children: g.label })
                ]
              },
              g.key
            );
          }) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "o2-app-layout__side-footer", children: d3.map((g) => /* @__PURE__ */ e.jsx("span", { className: "o2-app-layout__side-footer-item", children: g.icon }, g.key)) })
      ] }),
      /* @__PURE__ */ e.jsx("main", { className: "o2-app-layout__main", children: /* @__PURE__ */ e.jsxs("div", { className: "o2-app-layout__workspace", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "o2-app-layout__header-shell", children: [
          /* @__PURE__ */ e.jsx("div", { className: "o2-app-layout__tabs-row", children: /* @__PURE__ */ e.jsx(
            L1,
            {
              items: a,
              activeKey: p,
              defaultActiveKey: D,
              ariaLabel: "模版2页签",
              className: "o2-app-layout__tabs",
              onSelect: _
            }
          ) }),
          /* @__PURE__ */ e.jsx("div", { className: "o2-app-layout__toolbar", children: v })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "o2-app-layout__content", children: /* @__PURE__ */ e.jsx("div", { className: "o2-app-layout__content-surface", children: t ?? /* @__PURE__ */ e.jsx(
          Ce,
          {
            width: "100%",
            columns: h3,
            data: u3,
            pagination: f3,
            ariaLabel: "模版2表格示例",
            className: "o2-app-layout__table"
          }
        ) }) })
      ] }) })
    ] })
  ] });
}, K3 = {
  blue: {
    regular: "#0066FF",
    dark: "#0052CC",
    deeper: "#003EB8"
  }
}, q3 = {
  neutral: {
    white: "#FFFFFF",
    lightGray: "#F7F8FA",
    mediumGray: "#E5E8EB",
    deepGray: "#9EA3A8",
    darkGray: "#5F6672",
    black: "#1F2329"
  },
  functional: {
    success: "#00B368",
    warning: "#FF9F00",
    error: "#F54A45",
    info: "#0066FF"
  }
}, z3 = {
  xs: 4,
  sm: 8,
  m: 12,
  l: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 48
}, J3 = {
  s: 4,
  m: 6,
  l: 8,
  xl: 12,
  "2xl": 16,
  full: 9999
}, X3 = {
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  fontSize: {
    xs: 12,
    sm: 14,
    m: 16,
    l: 18,
    xl: 20,
    "2xl": 24,
    "3xl": 32
  },
  fontWeight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700
  },
  lineHeight: {
    sm: 1.4,
    m: 1.5,
    l: 1.6
  }
}, J2 = [
  {
    key: "template1",
    label: "模版1 / 默认页面骨架",
    componentName: "O2BasicTemplate",
    exportName: "O2BasicTemplate",
    alias: "BasicTemplate",
    figmaReference: "模版1.svg",
    applicablePageTypes: ["default", "table", "dashboard", "form", "detail"],
    triggerSignals: ["普通页面", "无头部 Tab + 筛选区", "默认页面入口"],
    description: "默认页面统一走 O2BasicTemplate，保留顶部导航、左侧导航和稳定内容骨架。",
    layoutRules: [
      "优先承载普通页面、常规表格页、看板页、详情页和表单页。",
      "模版骨架、布局、颜色、字号、间距不可改动。",
      "业务内容只能在主内容区扩展，不能反向改壳层结构。"
    ]
  },
  {
    key: "template2",
    label: "模版2 / Tab + 筛选页面骨架",
    componentName: "O2AppLayout",
    exportName: "O2AppLayout",
    alias: "AppLayout",
    figmaReference: "模版2.svg",
    applicablePageTypes: ["filter-table"],
    triggerSignals: ["头部带 Tab", "头部带筛选区", "筛选表格页"],
    description: "当页面头部同时需要 Tab 和筛选区域时，必须切换到 O2AppLayout。",
    layoutRules: [
      "Tab 区、筛选区、表格区使用既有 O2 结构，不可替换为自定义壳层。",
      "筛选控件优先使用 Select、DateRangePicker、Button。",
      "默认内容区承载表格或与筛选强相关的数据内容。"
    ]
  }
], R0 = [
  {
    pageType: "default",
    templateKey: "template1",
    requiredComponents: ["TopNavigation", "Breadcrumb"],
    optionalComponents: ["Button", "Tag", "Alert", "EmptyState"],
    usageNotes: ["适合承载说明型页面、详情页和轻内容页。"]
  },
  {
    pageType: "table",
    templateKey: "template1",
    requiredComponents: ["Breadcrumb", "Button", "Table"],
    optionalComponents: ["SearchInput", "Select", "DateRangePicker", "Tag", "EmptyState"],
    usageNotes: ["普通表格页默认走模版1，筛选较轻时不要强行切到模版2。"]
  },
  {
    pageType: "filter-table",
    templateKey: "template2",
    requiredComponents: ["Tabs", "Select", "DateRangePicker", "Button", "Table"],
    optionalComponents: ["SearchInput", "Tag", "Alert", "EmptyState"],
    usageNotes: ["筛选表格页是模版2的标准落点；Tab 和筛选区必须出现在头部。"]
  },
  {
    pageType: "dashboard",
    templateKey: "template1",
    requiredComponents: ["Breadcrumb", "Tag"],
    optionalComponents: ["DateRangePicker", "Table", "Alert", "GlobalNotice", "EmptyState"],
    usageNotes: ["看板页默认仍走模版1，在内容区组合数据模块。"]
  },
  {
    pageType: "form",
    templateKey: "template1",
    requiredComponents: ["Input", "Select", "Button"],
    optionalComponents: ["InputGroup", "InputSelect", "Checkbox", "CheckboxGroup", "RadioButtonGroup", "DatePicker", "DateRangePicker"],
    usageNotes: ["表单页优先复用输入、选择、日期和提交操作组件，不新增自定义控件样式。"]
  },
  {
    pageType: "detail",
    templateKey: "template1",
    requiredComponents: ["Breadcrumb"],
    optionalComponents: ["Tag", "Button", "Dialog", "Alert", "Table"],
    usageNotes: ["详情页以信息编排为主，模版保持稳定，仅组织业务内容。"]
  }
], I0 = [
  {
    id: "reuse-existing-o2-components",
    level: "required",
    title: "命中 O2 组件必须复用",
    description: "凡是场景命中现有 O2 组件，必须直接复用现有组件样式与结构。"
  },
  {
    id: "freeze-style-structure",
    level: "required",
    title: "组件样式与结构冻结",
    description: "组件的样式、尺寸、间距、颜色、层级结构不可改，只允许替换文案、数据和必要选项。"
  },
  {
    id: "freeze-template-skeleton",
    level: "required",
    title: "模版骨架不可回改",
    description: "模版1和模版2的骨架、布局、头部结构、导航结构不可改，只能在内容区填充业务内容。"
  },
  {
    id: "template-routing-first",
    level: "required",
    title: "先选模版再排内容",
    description: "开始生成页面时，必须先根据页面类型和信号选择模版，再组合组件，不得跳过路由判断。"
  },
  {
    id: "filter-table-use-template2",
    level: "required",
    title: "Tab + 筛选页必须走模版2",
    description: "头部带 Tab 和筛选区的页面，统一使用 O2AppLayout。"
  },
  {
    id: "time-range-use-standard-component",
    level: "required",
    title: "时间范围筛选统一复用标准组件",
    description: "时间范围筛选、日期区间选择、时间范围选择器场景统一复用当前 O2 标准 DateRangePicker。"
  },
  {
    id: "prefer-o2-composition",
    level: "recommended",
    title: "优先按推荐组合组织页面",
    description: "优先使用模板 + 组件组合矩阵来拼装页面，减少重复造轮子和样式偏移。"
  }
], Q3 = {
  templates: J2,
  compositions: R0,
  constraints: I0
}, D3 = ({
  pageType: t = "default",
  hasTabs: r = !1,
  hasFilters: a = !1
} = {}) => t === "filter-table" || r && a ? J2.find((l) => l.key === "template2") : J2.find((l) => l.key === "template1"), _3 = (t) => R0.find((r) => r.pageType === t) ?? null, m3 = (t = {}) => {
  const r = {
    pageType: t.pageType ?? "default",
    hasTabs: t.hasTabs ?? !1,
    hasFilters: t.hasFilters ?? !1
  };
  return {
    pageType: r.pageType,
    signals: r,
    template: D3(r),
    composition: _3(r.pageType),
    constraints: I0
  };
}, j3 = ({
  children: t,
  className: r,
  activeTopKey: a,
  defaultActiveTopKey: l,
  activeSideKey: i,
  defaultActiveSideKey: n,
  onTopItemChange: k,
  onSideItemChange: s
}) => ({
  children: t,
  className: r,
  activeTopKey: a,
  defaultActiveTopKey: l,
  activeSideKey: i,
  defaultActiveSideKey: n,
  onTopItemChange: k,
  onSideItemChange: s
}), v3 = ({
  children: t,
  className: r,
  tabs: a,
  filters: l,
  activeTopKey: i,
  defaultActiveTopKey: n,
  activeSideKey: k,
  defaultActiveSideKey: s,
  activeTabKey: p,
  defaultActiveTabKey: D,
  onTopItemChange: u,
  onSideItemChange: j,
  onTabChange: _
}) => ({
  children: t,
  className: r,
  tabs: a,
  filters: l,
  activeTopKey: i,
  defaultActiveTopKey: n,
  activeSideKey: k,
  defaultActiveSideKey: s,
  activeTabKey: p,
  defaultActiveTabKey: D,
  onTopItemChange: u,
  onSideItemChange: j,
  onTabChange: _
}), w3 = (t = {}) => m3(t), et = (t) => w3({
  pageType: t.pageType,
  hasTabs: t.hasTabs,
  hasFilters: t.hasFilters
}).template.key === "template2" ? /* @__PURE__ */ e.jsx(x3, { ...v3(t) }) : /* @__PURE__ */ e.jsx(Te, { ...j3(t) });
export {
  T3 as Alert,
  x3 as AppLayout,
  Te as BasicTemplate,
  L3 as Breadcrumb,
  K2 as Button,
  F3 as ButtonGroup,
  H3 as Cascader,
  De as Checkbox,
  P3 as CheckboxGroup,
  E3 as DatePicker,
  B3 as DateRangePicker,
  R3 as Dialog,
  S3 as EmptyState,
  W3 as GlobalNotice,
  j1 as Input,
  m1 as InputAddon,
  v1 as InputGroup,
  $0 as InputSelect,
  N3 as MonthPicker,
  x3 as O2AppLayout,
  Te as O2BasicTemplate,
  et as O2PageScaffold,
  U3 as RadioButtonGroup,
  w1 as SearchInput,
  E0 as Select,
  Ce as Table,
  O3 as TableRowIndicator,
  I3 as TableStatus,
  L1 as Tabs,
  Z3 as Tag,
  A3 as Tooltip,
  Y3 as TopNavigation,
  M3 as TreeBranch,
  $3 as YearPicker,
  K3 as brand,
  q3 as colors,
  m3 as createO2PagePlan,
  b3 as findBreadcrumbItem,
  V3 as findTabsItem,
  G3 as findTopNavigationItem,
  p2 as findTreeBranchItem,
  _3 as getO2RecommendedComposition,
  I0 as o2GenerationConstraints,
  Q3 as o2PageGenerationSpec,
  R0 as o2RecommendedCompositions,
  J2 as o2TemplateEntries,
  J3 as radius,
  w3 as resolveO2PagePlan,
  D3 as resolveO2Template,
  z3 as spacing,
  X3 as typography
};
