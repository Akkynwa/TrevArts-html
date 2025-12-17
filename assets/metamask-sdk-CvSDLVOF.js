import {h as $r, j as Ts, k as jf, _ as Kf} from "./index-CKOCMN2r.js";
import {r as Uf} from "./browser-CE8oubu2.js";
var jr = {
    exports: {}
}, va;
function Hf() {
    return va || (va = 1,
    function(e, t) {
        var n = typeof globalThis < "u" && globalThis || typeof self < "u" && self || typeof $r < "u" && $r
          , r = function() {
            function o() {
                this.fetch = !1,
                this.DOMException = n.DOMException
            }
            return o.prototype = n,
            new o
        }();
        (function(o) {
            (function(c) {
                var s = typeof o < "u" && o || typeof self < "u" && self || typeof $r < "u" && $r || {}
                  , a = {
                    searchParams: "URLSearchParams"in s,
                    iterable: "Symbol"in s && "iterator"in Symbol,
                    blob: "FileReader"in s && "Blob"in s && function() {
                        try {
                            return new Blob,
                            !0
                        } catch {
                            return !1
                        }
                    }(),
                    formData: "FormData"in s,
                    arrayBuffer: "ArrayBuffer"in s
                };
                function l(_) {
                    return _ && DataView.prototype.isPrototypeOf(_)
                }
                if (a.arrayBuffer)
                    var u = ["[object Int8Array]", "[object Uint8Array]", "[object Uint8ClampedArray]", "[object Int16Array]", "[object Uint16Array]", "[object Int32Array]", "[object Uint32Array]", "[object Float32Array]", "[object Float64Array]"]
                      , d = ArrayBuffer.isView || function(_) {
                        return _ && u.indexOf(Object.prototype.toString.call(_)) > -1
                    }
                    ;
                function f(_) {
                    if (typeof _ != "string" && (_ = String(_)),
                    /[^a-z0-9\-#$%&'*+.^_`|~!]/i.test(_) || _ === "")
                        throw new TypeError('Invalid character in header field name: "' + _ + '"');
                    return _.toLowerCase()
                }
                function h(_) {
                    return typeof _ != "string" && (_ = String(_)),
                    _
                }
                function g(_) {
                    var P = {
                        next: function() {
                            var $ = _.shift();
                            return {
                                done: $ === void 0,
                                value: $
                            }
                        }
                    };
                    return a.iterable && (P[Symbol.iterator] = function() {
                        return P
                    }
                    ),
                    P
                }
                function m(_) {
                    this.map = {},
                    _ instanceof m ? _.forEach(function(P, $) {
                        this.append($, P)
                    }, this) : Array.isArray(_) ? _.forEach(function(P) {
                        if (P.length != 2)
                            throw new TypeError("Headers constructor: expected name/value pair to be length 2, found" + P.length);
                        this.append(P[0], P[1])
                    }, this) : _ && Object.getOwnPropertyNames(_).forEach(function(P) {
                        this.append(P, _[P])
                    }, this)
                }
                m.prototype.append = function(_, P) {
                    _ = f(_),
                    P = h(P);
                    var $ = this.map[_];
                    this.map[_] = $ ? $ + ", " + P : P
                }
                ,
                m.prototype.delete = function(_) {
                    delete this.map[f(_)]
                }
                ,
                m.prototype.get = function(_) {
                    return _ = f(_),
                    this.has(_) ? this.map[_] : null
                }
                ,
                m.prototype.has = function(_) {
                    return this.map.hasOwnProperty(f(_))
                }
                ,
                m.prototype.set = function(_, P) {
                    this.map[f(_)] = h(P)
                }
                ,
                m.prototype.forEach = function(_, P) {
                    for (var $ in this.map)
                        this.map.hasOwnProperty($) && _.call(P, this.map[$], $, this)
                }
                ,
                m.prototype.keys = function() {
                    var _ = [];
                    return this.forEach(function(P, $) {
                        _.push($)
                    }),
                    g(_)
                }
                ,
                m.prototype.values = function() {
                    var _ = [];
                    return this.forEach(function(P) {
                        _.push(P)
                    }),
                    g(_)
                }
                ,
                m.prototype.entries = function() {
                    var _ = [];
                    return this.forEach(function(P, $) {
                        _.push([$, P])
                    }),
                    g(_)
                }
                ,
                a.iterable && (m.prototype[Symbol.iterator] = m.prototype.entries);
                function w(_) {
                    if (!_._noBody) {
                        if (_.bodyUsed)
                            return Promise.reject(new TypeError("Already read"));
                        _.bodyUsed = !0
                    }
                }
                function p(_) {
                    return new Promise(function(P, $) {
                        _.onload = function() {
                            P(_.result)
                        }
                        ,
                        _.onerror = function() {
                            $(_.error)
                        }
                    }
                    )
                }
                function k(_) {
                    var P = new FileReader
                      , $ = p(P);
                    return P.readAsArrayBuffer(_),
                    $
                }
                function C(_) {
                    var P = new FileReader
                      , $ = p(P)
                      , y = /charset=([A-Za-z0-9_-]+)/.exec(_.type)
                      , E = y ? y[1] : "utf-8";
                    return P.readAsText(_, E),
                    $
                }
                function R(_) {
                    for (var P = new Uint8Array(_), $ = new Array(P.length), y = 0; y < P.length; y++)
                        $[y] = String.fromCharCode(P[y]);
                    return $.join("")
                }
                function N(_) {
                    if (_.slice)
                        return _.slice(0);
                    var P = new Uint8Array(_.byteLength);
                    return P.set(new Uint8Array(_)),
                    P.buffer
                }
                function U() {
                    return this.bodyUsed = !1,
                    this._initBody = function(_) {
                        this.bodyUsed = this.bodyUsed,
                        this._bodyInit = _,
                        _ ? typeof _ == "string" ? this._bodyText = _ : a.blob && Blob.prototype.isPrototypeOf(_) ? this._bodyBlob = _ : a.formData && FormData.prototype.isPrototypeOf(_) ? this._bodyFormData = _ : a.searchParams && URLSearchParams.prototype.isPrototypeOf(_) ? this._bodyText = _.toString() : a.arrayBuffer && a.blob && l(_) ? (this._bodyArrayBuffer = N(_.buffer),
                        this._bodyInit = new Blob([this._bodyArrayBuffer])) : a.arrayBuffer && (ArrayBuffer.prototype.isPrototypeOf(_) || d(_)) ? this._bodyArrayBuffer = N(_) : this._bodyText = _ = Object.prototype.toString.call(_) : (this._noBody = !0,
                        this._bodyText = ""),
                        this.headers.get("content-type") || (typeof _ == "string" ? this.headers.set("content-type", "text/plain;charset=UTF-8") : this._bodyBlob && this._bodyBlob.type ? this.headers.set("content-type", this._bodyBlob.type) : a.searchParams && URLSearchParams.prototype.isPrototypeOf(_) && this.headers.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8"))
                    }
                    ,
                    a.blob && (this.blob = function() {
                        var _ = w(this);
                        if (_)
                            return _;
                        if (this._bodyBlob)
                            return Promise.resolve(this._bodyBlob);
                        if (this._bodyArrayBuffer)
                            return Promise.resolve(new Blob([this._bodyArrayBuffer]));
                        if (this._bodyFormData)
                            throw new Error("could not read FormData body as blob");
                        return Promise.resolve(new Blob([this._bodyText]))
                    }
                    ),
                    this.arrayBuffer = function() {
                        if (this._bodyArrayBuffer) {
                            var _ = w(this);
                            return _ || (ArrayBuffer.isView(this._bodyArrayBuffer) ? Promise.resolve(this._bodyArrayBuffer.buffer.slice(this._bodyArrayBuffer.byteOffset, this._bodyArrayBuffer.byteOffset + this._bodyArrayBuffer.byteLength)) : Promise.resolve(this._bodyArrayBuffer))
                        } else {
                            if (a.blob)
                                return this.blob().then(k);
                            throw new Error("could not read as ArrayBuffer")
                        }
                    }
                    ,
                    this.text = function() {
                        var _ = w(this);
                        if (_)
                            return _;
                        if (this._bodyBlob)
                            return C(this._bodyBlob);
                        if (this._bodyArrayBuffer)
                            return Promise.resolve(R(this._bodyArrayBuffer));
                        if (this._bodyFormData)
                            throw new Error("could not read FormData body as text");
                        return Promise.resolve(this._bodyText)
                    }
                    ,
                    a.formData && (this.formData = function() {
                        return this.text().then(K)
                    }
                    ),
                    this.json = function() {
                        return this.text().then(JSON.parse)
                    }
                    ,
                    this
                }
                var W = ["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"];
                function V(_) {
                    var P = _.toUpperCase();
                    return W.indexOf(P) > -1 ? P : _
                }
                function H(_, P) {
                    if (!(this instanceof H))
                        throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
                    P = P || {};
                    var $ = P.body;
                    if (_ instanceof H) {
                        if (_.bodyUsed)
                            throw new TypeError("Already read");
                        this.url = _.url,
                        this.credentials = _.credentials,
                        P.headers || (this.headers = new m(_.headers)),
                        this.method = _.method,
                        this.mode = _.mode,
                        this.signal = _.signal,
                        !$ && _._bodyInit != null && ($ = _._bodyInit,
                        _.bodyUsed = !0)
                    } else
                        this.url = String(_);
                    if (this.credentials = P.credentials || this.credentials || "same-origin",
                    (P.headers || !this.headers) && (this.headers = new m(P.headers)),
                    this.method = V(P.method || this.method || "GET"),
                    this.mode = P.mode || this.mode || null,
                    this.signal = P.signal || this.signal || function() {
                        if ("AbortController"in s) {
                            var M = new AbortController;
                            return M.signal
                        }
                    }(),
                    this.referrer = null,
                    (this.method === "GET" || this.method === "HEAD") && $)
                        throw new TypeError("Body not allowed for GET or HEAD requests");
                    if (this._initBody($),
                    (this.method === "GET" || this.method === "HEAD") && (P.cache === "no-store" || P.cache === "no-cache")) {
                        var y = /([?&])_=[^&]*/;
                        if (y.test(this.url))
                            this.url = this.url.replace(y, "$1_=" + new Date().getTime());
                        else {
                            var E = /\?/;
                            this.url += (E.test(this.url) ? "&" : "?") + "_=" + new Date().getTime()
                        }
                    }
                }
                H.prototype.clone = function() {
                    return new H(this,{
                        body: this._bodyInit
                    })
                }
                ;
                function K(_) {
                    var P = new FormData;
                    return _.trim().split("&").forEach(function($) {
                        if ($) {
                            var y = $.split("=")
                              , E = y.shift().replace(/\+/g, " ")
                              , M = y.join("=").replace(/\+/g, " ");
                            P.append(decodeURIComponent(E), decodeURIComponent(M))
                        }
                    }),
                    P
                }
                function Z(_) {
                    var P = new m
                      , $ = _.replace(/\r?\n[\t ]+/g, " ");
                    return $.split("\r").map(function(y) {
                        return y.indexOf(`
`) === 0 ? y.substr(1, y.length) : y
                    }).forEach(function(y) {
                        var E = y.split(":")
                          , M = E.shift().trim();
                        if (M) {
                            var A = E.join(":").trim();
                            try {
                                P.append(M, A)
                            } catch (b) {
                                console.warn("Response " + b.message)
                            }
                        }
                    }),
                    P
                }
                U.call(H.prototype);
                function j(_, P) {
                    if (!(this instanceof j))
                        throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
                    if (P || (P = {}),
                    this.type = "default",
                    this.status = P.status === void 0 ? 200 : P.status,
                    this.status < 200 || this.status > 599)
                        throw new RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");
                    this.ok = this.status >= 200 && this.status < 300,
                    this.statusText = P.statusText === void 0 ? "" : "" + P.statusText,
                    this.headers = new m(P.headers),
                    this.url = P.url || "",
                    this._initBody(_)
                }
                U.call(j.prototype),
                j.prototype.clone = function() {
                    return new j(this._bodyInit,{
                        status: this.status,
                        statusText: this.statusText,
                        headers: new m(this.headers),
                        url: this.url
                    })
                }
                ,
                j.error = function() {
                    var _ = new j(null,{
                        status: 200,
                        statusText: ""
                    });
                    return _.ok = !1,
                    _.status = 0,
                    _.type = "error",
                    _
                }
                ;
                var D = [301, 302, 303, 307, 308];
                j.redirect = function(_, P) {
                    if (D.indexOf(P) === -1)
                        throw new RangeError("Invalid status code");
                    return new j(null,{
                        status: P,
                        headers: {
                            location: _
                        }
                    })
                }
                ,
                c.DOMException = s.DOMException;
                try {
                    new c.DOMException
                } catch {
                    c.DOMException = function(P, $) {
                        this.message = P,
                        this.name = $;
                        var y = Error(P);
                        this.stack = y.stack
                    }
                    ,
                    c.DOMException.prototype = Object.create(Error.prototype),
                    c.DOMException.prototype.constructor = c.DOMException
                }
                function T(_, P) {
                    return new Promise(function($, y) {
                        var E = new H(_,P);
                        if (E.signal && E.signal.aborted)
                            return y(new c.DOMException("Aborted","AbortError"));
                        var M = new XMLHttpRequest;
                        function A() {
                            M.abort()
                        }
                        M.onload = function() {
                            var S = {
                                statusText: M.statusText,
                                headers: Z(M.getAllResponseHeaders() || "")
                            };
                            E.url.indexOf("file://") === 0 && (M.status < 200 || M.status > 599) ? S.status = 200 : S.status = M.status,
                            S.url = "responseURL"in M ? M.responseURL : S.headers.get("X-Request-URL");
                            var x = "response"in M ? M.response : M.responseText;
                            setTimeout(function() {
                                $(new j(x,S))
                            }, 0)
                        }
                        ,
                        M.onerror = function() {
                            setTimeout(function() {
                                y(new TypeError("Network request failed"))
                            }, 0)
                        }
                        ,
                        M.ontimeout = function() {
                            setTimeout(function() {
                                y(new TypeError("Network request timed out"))
                            }, 0)
                        }
                        ,
                        M.onabort = function() {
                            setTimeout(function() {
                                y(new c.DOMException("Aborted","AbortError"))
                            }, 0)
                        }
                        ;
                        function b(S) {
                            try {
                                return S === "" && s.location.href ? s.location.href : S
                            } catch {
                                return S
                            }
                        }
                        if (M.open(E.method, b(E.url), !0),
                        E.credentials === "include" ? M.withCredentials = !0 : E.credentials === "omit" && (M.withCredentials = !1),
                        "responseType"in M && (a.blob ? M.responseType = "blob" : a.arrayBuffer && (M.responseType = "arraybuffer")),
                        P && typeof P.headers == "object" && !(P.headers instanceof m || s.Headers && P.headers instanceof s.Headers)) {
                            var v = [];
                            Object.getOwnPropertyNames(P.headers).forEach(function(S) {
                                v.push(f(S)),
                                M.setRequestHeader(S, h(P.headers[S]))
                            }),
                            E.headers.forEach(function(S, x) {
                                v.indexOf(x) === -1 && M.setRequestHeader(x, S)
                            })
                        } else
                            E.headers.forEach(function(S, x) {
                                M.setRequestHeader(x, S)
                            });
                        E.signal && (E.signal.addEventListener("abort", A),
                        M.onreadystatechange = function() {
                            M.readyState === 4 && E.signal.removeEventListener("abort", A)
                        }
                        ),
                        M.send(typeof E._bodyInit > "u" ? null : E._bodyInit)
                    }
                    )
                }
                return T.polyfill = !0,
                s.fetch || (s.fetch = T,
                s.Headers = m,
                s.Request = H,
                s.Response = j),
                c.Headers = m,
                c.Request = H,
                c.Response = j,
                c.fetch = T,
                c
            }
            )({})
        }
        )(r),
        r.fetch.ponyfill = !0,
        delete r.fetch.polyfill;
        var i = n.fetch ? n : r;
        t = i.fetch,
        t.default = i.fetch,
        t.fetch = i.fetch,
        t.Headers = i.Headers,
        t.Request = i.Request,
        t.Response = i.Response,
        e.exports = t
    }(jr, jr.exports)),
    jr.exports
}
var Ff = Hf();
const Bl = Ts(Ff);
var zf = Uf();
const Ve = Ts(zf);
var uo = {
    exports: {}
};
/*!
 * EventEmitter2
 * https://github.com/hij1nx/EventEmitter2
 *
 * Copyright (c) 2013 hij1nx
 * Licensed under the MIT license.
 */
var ba;
function qf() {
    return ba || (ba = 1,
    function(e, t) {
        (function(n) {
            var r = Object.hasOwnProperty
              , i = Array.isArray ? Array.isArray : function(E) {
                return Object.prototype.toString.call(E) === "[object Array]"
            }
              , o = 10
              , c = typeof process == "object" && typeof process.nextTick == "function"
              , s = typeof Symbol == "function"
              , a = typeof Reflect == "object"
              , l = typeof setImmediate == "function"
              , u = l ? setImmediate : setTimeout
              , d = s ? a && typeof Reflect.ownKeys == "function" ? Reflect.ownKeys : function(y) {
                var E = Object.getOwnPropertyNames(y);
                return E.push.apply(E, Object.getOwnPropertySymbols(y)),
                E
            }
            : Object.keys;
            function f() {
                this._events = {},
                this._conf && h.call(this, this._conf)
            }
            function h(y) {
                y && (this._conf = y,
                y.delimiter && (this.delimiter = y.delimiter),
                y.maxListeners !== n && (this._maxListeners = y.maxListeners),
                y.wildcard && (this.wildcard = y.wildcard),
                y.newListener && (this._newListener = y.newListener),
                y.removeListener && (this._removeListener = y.removeListener),
                y.verboseMemoryLeak && (this.verboseMemoryLeak = y.verboseMemoryLeak),
                y.ignoreErrors && (this.ignoreErrors = y.ignoreErrors),
                this.wildcard && (this.listenerTree = {}))
            }
            function g(y, E) {
                var M = "(node) warning: possible EventEmitter memory leak detected. " + y + " listeners added. Use emitter.setMaxListeners() to increase limit.";
                if (this.verboseMemoryLeak && (M += " Event name: " + E + "."),
                typeof process < "u" && process.emitWarning) {
                    var A = new Error(M);
                    A.name = "MaxListenersExceededWarning",
                    A.emitter = this,
                    A.count = y,
                    process.emitWarning(A)
                } else
                    console.error(M),
                    console.trace && console.trace()
            }
            var m = function(y, E, M) {
                var A = arguments.length;
                switch (A) {
                case 0:
                    return [];
                case 1:
                    return [y];
                case 2:
                    return [y, E];
                case 3:
                    return [y, E, M];
                default:
                    for (var b = new Array(A); A--; )
                        b[A] = arguments[A];
                    return b
                }
            };
            function w(y, E) {
                for (var M = {}, A, b = y.length, v = 0, S = 0; S < b; S++)
                    A = y[S],
                    M[A] = S < v ? E[S] : n;
                return M
            }
            function p(y, E, M) {
                this._emitter = y,
                this._target = E,
                this._listeners = {},
                this._listenersCount = 0;
                var A, b;
                if ((M.on || M.off) && (A = M.on,
                b = M.off),
                E.addEventListener ? (A = E.addEventListener,
                b = E.removeEventListener) : E.addListener ? (A = E.addListener,
                b = E.removeListener) : E.on && (A = E.on,
                b = E.off),
                !A && !b)
                    throw Error("target does not implement any known event API");
                if (typeof A != "function")
                    throw TypeError("on method must be a function");
                if (typeof b != "function")
                    throw TypeError("off method must be a function");
                this._on = A,
                this._off = b;
                var v = y._observers;
                v ? v.push(this) : y._observers = [this]
            }
            Object.assign(p.prototype, {
                subscribe: function(y, E, M) {
                    var A = this
                      , b = this._target
                      , v = this._emitter
                      , S = this._listeners
                      , x = function() {
                        var L = m.apply(null, arguments)
                          , I = {
                            data: L,
                            name: E,
                            original: y
                        };
                        if (M) {
                            var B = M.call(b, I);
                            B !== !1 && v.emit.apply(v, [I.name].concat(L));
                            return
                        }
                        v.emit.apply(v, [E].concat(L))
                    };
                    if (S[y])
                        throw Error("Event '" + y + "' is already listening");
                    this._listenersCount++,
                    v._newListener && v._removeListener && !A._onNewListener ? (this._onNewListener = function(L) {
                        L === E && S[y] === null && (S[y] = x,
                        A._on.call(b, y, x))
                    }
                    ,
                    v.on("newListener", this._onNewListener),
                    this._onRemoveListener = function(L) {
                        L === E && !v.hasListeners(L) && S[y] && (S[y] = null,
                        A._off.call(b, y, x))
                    }
                    ,
                    S[y] = null,
                    v.on("removeListener", this._onRemoveListener)) : (S[y] = x,
                    A._on.call(b, y, x))
                },
                unsubscribe: function(y) {
                    var E = this, M = this._listeners, A = this._emitter, b, v, S = this._off, x = this._target, L;
                    if (y && typeof y != "string")
                        throw TypeError("event must be a string");
                    function I() {
                        E._onNewListener && (A.off("newListener", E._onNewListener),
                        A.off("removeListener", E._onRemoveListener),
                        E._onNewListener = null,
                        E._onRemoveListener = null);
                        var B = V.call(A, E);
                        A._observers.splice(B, 1)
                    }
                    if (y) {
                        if (b = M[y],
                        !b)
                            return;
                        S.call(x, y, b),
                        delete M[y],
                        --this._listenersCount || I()
                    } else {
                        for (v = d(M),
                        L = v.length; L-- > 0; )
                            y = v[L],
                            S.call(x, y, M[y]);
                        this._listeners = {},
                        this._listenersCount = 0,
                        I()
                    }
                }
            });
            function k(y, E, M, A) {
                var b = Object.assign({}, E);
                if (!y)
                    return b;
                if (typeof y != "object")
                    throw TypeError("options must be an object");
                var v = Object.keys(y), S = v.length, x, L, I;
                function B(z) {
                    throw Error('Invalid "' + x + '" option value' + (z ? ". Reason: " + z : ""))
                }
                for (var F = 0; F < S; F++) {
                    if (x = v[F],
                    !r.call(E, x))
                        throw Error('Unknown "' + x + '" option');
                    L = y[x],
                    L !== n && (I = M[x],
                    b[x] = I ? I(L, B) : L)
                }
                return b
            }
            function C(y, E) {
                return (typeof y != "function" || !y.hasOwnProperty("prototype")) && E("value must be a constructor"),
                y
            }
            function R(y) {
                var E = "value must be type of " + y.join("|")
                  , M = y.length
                  , A = y[0]
                  , b = y[1];
                return M === 1 ? function(v, S) {
                    if (typeof v === A)
                        return v;
                    S(E)
                }
                : M === 2 ? function(v, S) {
                    var x = typeof v;
                    if (x === A || x === b)
                        return v;
                    S(E)
                }
                : function(v, S) {
                    for (var x = typeof v, L = M; L-- > 0; )
                        if (x === y[L])
                            return v;
                    S(E)
                }
            }
            var N = R(["function"])
              , U = R(["object", "function"]);
            function W(y, E, M) {
                var A, b, v = 0, S, x = new y(function(L, I, B) {
                    M = k(M, {
                        timeout: 0,
                        overload: !1
                    }, {
                        timeout: function(Q, ne) {
                            return Q *= 1,
                            (typeof Q != "number" || Q < 0 || !Number.isFinite(Q)) && ne("timeout must be a positive number"),
                            Q
                        }
                    }),
                    A = !M.overload && typeof y.prototype.cancel == "function" && typeof B == "function";
                    function F() {
                        b && (b = null),
                        v && (clearTimeout(v),
                        v = 0)
                    }
                    var z = function(Q) {
                        F(),
                        L(Q)
                    }
                      , Y = function(Q) {
                        F(),
                        I(Q)
                    };
                    A ? E(z, Y, B) : (b = [function(Q) {
                        Y(Q || Error("canceled"))
                    }
                    ],
                    E(z, Y, function(Q) {
                        if (S)
                            throw Error("Unable to subscribe on cancel event asynchronously");
                        if (typeof Q != "function")
                            throw TypeError("onCancel callback must be a function");
                        b.push(Q)
                    }),
                    S = !0),
                    M.timeout > 0 && (v = setTimeout(function() {
                        var Q = Error("timeout");
                        Q.code = "ETIMEDOUT",
                        v = 0,
                        x.cancel(Q),
                        I(Q)
                    }, M.timeout))
                }
                );
                return A || (x.cancel = function(L) {
                    if (b) {
                        for (var I = b.length, B = 1; B < I; B++)
                            b[B](L);
                        b[0](L),
                        b = null
                    }
                }
                ),
                x
            }
            function V(y) {
                var E = this._observers;
                if (!E)
                    return -1;
                for (var M = E.length, A = 0; A < M; A++)
                    if (E[A]._target === y)
                        return A;
                return -1
            }
            function H(y, E, M, A, b) {
                if (!M)
                    return null;
                if (A === 0) {
                    var v = typeof E;
                    if (v === "string") {
                        var S, x, L = 0, I = 0, B = this.delimiter, F = B.length;
                        if ((x = E.indexOf(B)) !== -1) {
                            S = new Array(5);
                            do
                                S[L++] = E.slice(I, x),
                                I = x + F;
                            while ((x = E.indexOf(B, I)) !== -1);
                            S[L++] = E.slice(I),
                            E = S,
                            b = L
                        } else
                            E = [E],
                            b = 1
                    } else
                        v === "object" ? b = E.length : (E = [E],
                        b = 1)
                }
                var z = null, Y, Q, ne, se, le, re = E[A], ie = E[A + 1], ce, ae;
                if (A === b)
                    M._listeners && (typeof M._listeners == "function" ? (y && y.push(M._listeners),
                    z = [M]) : (y && y.push.apply(y, M._listeners),
                    z = [M]));
                else if (re === "*") {
                    for (ce = d(M),
                    x = ce.length; x-- > 0; )
                        Y = ce[x],
                        Y !== "_listeners" && (ae = H(y, E, M[Y], A + 1, b),
                        ae && (z ? z.push.apply(z, ae) : z = ae));
                    return z
                } else if (re === "**") {
                    for (le = A + 1 === b || A + 2 === b && ie === "*",
                    le && M._listeners && (z = H(y, E, M, b, b)),
                    ce = d(M),
                    x = ce.length; x-- > 0; )
                        Y = ce[x],
                        Y !== "_listeners" && (Y === "*" || Y === "**" ? (M[Y]._listeners && !le && (ae = H(y, E, M[Y], b, b),
                        ae && (z ? z.push.apply(z, ae) : z = ae)),
                        ae = H(y, E, M[Y], A, b)) : Y === ie ? ae = H(y, E, M[Y], A + 2, b) : ae = H(y, E, M[Y], A, b),
                        ae && (z ? z.push.apply(z, ae) : z = ae));
                    return z
                } else
                    M[re] && (z = H(y, E, M[re], A + 1, b));
                if (Q = M["*"],
                Q && H(y, E, Q, A + 1, b),
                ne = M["**"],
                ne)
                    if (A < b)
                        for (ne._listeners && H(y, E, ne, b, b),
                        ce = d(ne),
                        x = ce.length; x-- > 0; )
                            Y = ce[x],
                            Y !== "_listeners" && (Y === ie ? H(y, E, ne[Y], A + 2, b) : Y === re ? H(y, E, ne[Y], A + 1, b) : (se = {},
                            se[Y] = ne[Y],
                            H(y, E, {
                                "**": se
                            }, A + 1, b)));
                    else
                        ne._listeners ? H(y, E, ne, b, b) : ne["*"] && ne["*"]._listeners && H(y, E, ne["*"], b, b);
                return z
            }
            function K(y, E, M) {
                var A = 0, b = 0, v, S = this.delimiter, x = S.length, L;
                if (typeof y == "string")
                    if ((v = y.indexOf(S)) !== -1) {
                        L = new Array(5);
                        do
                            L[A++] = y.slice(b, v),
                            b = v + x;
                        while ((v = y.indexOf(S, b)) !== -1);
                        L[A++] = y.slice(b)
                    } else
                        L = [y],
                        A = 1;
                else
                    L = y,
                    A = y.length;
                if (A > 1) {
                    for (v = 0; v + 1 < A; v++)
                        if (L[v] === "**" && L[v + 1] === "**")
                            return
                }
                var I = this.listenerTree, B;
                for (v = 0; v < A; v++)
                    if (B = L[v],
                    I = I[B] || (I[B] = {}),
                    v === A - 1)
                        return I._listeners ? (typeof I._listeners == "function" && (I._listeners = [I._listeners]),
                        M ? I._listeners.unshift(E) : I._listeners.push(E),
                        !I._listeners.warned && this._maxListeners > 0 && I._listeners.length > this._maxListeners && (I._listeners.warned = !0,
                        g.call(this, I._listeners.length, B))) : I._listeners = E,
                        !0;
                return !0
            }
            function Z(y, E, M, A) {
                for (var b = d(y), v = b.length, S, x, L, I = y._listeners, B; v-- > 0; )
                    x = b[v],
                    S = y[x],
                    x === "_listeners" ? L = M : L = M ? M.concat(x) : [x],
                    B = A || typeof x == "symbol",
                    I && E.push(B ? L : L.join(this.delimiter)),
                    typeof S == "object" && Z.call(this, S, E, L, B);
                return E
            }
            function j(y) {
                for (var E = d(y), M = E.length, A, b, v; M-- > 0; )
                    b = E[M],
                    A = y[b],
                    A && (v = !0,
                    b !== "_listeners" && !j(A) && delete y[b]);
                return v
            }
            function D(y, E, M) {
                this.emitter = y,
                this.event = E,
                this.listener = M
            }
            D.prototype.off = function() {
                return this.emitter.off(this.event, this.listener),
                this
            }
            ;
            function T(y, E, M) {
                if (M === !0)
                    b = !0;
                else if (M === !1)
                    A = !0;
                else {
                    if (!M || typeof M != "object")
                        throw TypeError("options should be an object or true");
                    var A = M.async
                      , b = M.promisify
                      , v = M.nextTick
                      , S = M.objectify
                }
                if (A || v || b) {
                    var x = E
                      , L = E._origin || E;
                    if (v && !c)
                        throw Error("process.nextTick is not supported");
                    b === n && (b = E.constructor.name === "AsyncFunction"),
                    E = function() {
                        var I = arguments
                          , B = this
                          , F = this.event;
                        return b ? v ? Promise.resolve() : new Promise(function(z) {
                            u(z)
                        }
                        ).then(function() {
                            return B.event = F,
                            x.apply(B, I)
                        }) : (v ? process.nextTick : u)(function() {
                            B.event = F,
                            x.apply(B, I)
                        })
                    }
                    ,
                    E._async = !0,
                    E._origin = L
                }
                return [E, S ? new D(this,y,E) : this]
            }
            function _(y) {
                this._events = {},
                this._newListener = !1,
                this._removeListener = !1,
                this.verboseMemoryLeak = !1,
                h.call(this, y)
            }
            _.EventEmitter2 = _,
            _.prototype.listenTo = function(y, E, M) {
                if (typeof y != "object")
                    throw TypeError("target musts be an object");
                var A = this;
                M = k(M, {
                    on: n,
                    off: n,
                    reducers: n
                }, {
                    on: N,
                    off: N,
                    reducers: U
                });
                function b(v) {
                    if (typeof v != "object")
                        throw TypeError("events must be an object");
                    var S = M.reducers, x = V.call(A, y), L;
                    x === -1 ? L = new p(A,y,M) : L = A._observers[x];
                    for (var I = d(v), B = I.length, F, z = typeof S == "function", Y = 0; Y < B; Y++)
                        F = I[Y],
                        L.subscribe(F, v[F] || F, z ? S : S && S[F])
                }
                return i(E) ? b(w(E)) : b(typeof E == "string" ? w(E.split(/\s+/)) : E),
                this
            }
            ,
            _.prototype.stopListeningTo = function(y, E) {
                var M = this._observers;
                if (!M)
                    return !1;
                var A = M.length, b, v = !1;
                if (y && typeof y != "object")
                    throw TypeError("target should be an object");
                for (; A-- > 0; )
                    b = M[A],
                    (!y || b._target === y) && (b.unsubscribe(E),
                    v = !0);
                return v
            }
            ,
            _.prototype.delimiter = ".",
            _.prototype.setMaxListeners = function(y) {
                y !== n && (this._maxListeners = y,
                this._conf || (this._conf = {}),
                this._conf.maxListeners = y)
            }
            ,
            _.prototype.getMaxListeners = function() {
                return this._maxListeners
            }
            ,
            _.prototype.event = "",
            _.prototype.once = function(y, E, M) {
                return this._once(y, E, !1, M)
            }
            ,
            _.prototype.prependOnceListener = function(y, E, M) {
                return this._once(y, E, !0, M)
            }
            ,
            _.prototype._once = function(y, E, M, A) {
                return this._many(y, 1, E, M, A)
            }
            ,
            _.prototype.many = function(y, E, M, A) {
                return this._many(y, E, M, !1, A)
            }
            ,
            _.prototype.prependMany = function(y, E, M, A) {
                return this._many(y, E, M, !0, A)
            }
            ,
            _.prototype._many = function(y, E, M, A, b) {
                var v = this;
                if (typeof M != "function")
                    throw new Error("many only accepts instances of Function");
                function S() {
                    return --E === 0 && v.off(y, S),
                    M.apply(this, arguments)
                }
                return S._origin = M,
                this._on(y, S, A, b)
            }
            ,
            _.prototype.emit = function() {
                if (!this._events && !this._all)
                    return !1;
                this._events || f.call(this);
                var y = arguments[0], E, M = this.wildcard, A, b, v, S, x;
                if (y === "newListener" && !this._newListener && !this._events.newListener)
                    return !1;
                if (M && (E = y,
                y !== "newListener" && y !== "removeListener" && typeof y == "object")) {
                    if (b = y.length,
                    s) {
                        for (v = 0; v < b; v++)
                            if (typeof y[v] == "symbol") {
                                x = !0;
                                break
                            }
                    }
                    x || (y = y.join(this.delimiter))
                }
                var L = arguments.length, I;
                if (this._all && this._all.length)
                    for (I = this._all.slice(),
                    v = 0,
                    b = I.length; v < b; v++)
                        switch (this.event = y,
                        L) {
                        case 1:
                            I[v].call(this, y);
                            break;
                        case 2:
                            I[v].call(this, y, arguments[1]);
                            break;
                        case 3:
                            I[v].call(this, y, arguments[1], arguments[2]);
                            break;
                        default:
                            I[v].apply(this, arguments)
                        }
                if (M)
                    I = [],
                    H.call(this, I, E, this.listenerTree, 0, b);
                else if (I = this._events[y],
                typeof I == "function") {
                    switch (this.event = y,
                    L) {
                    case 1:
                        I.call(this);
                        break;
                    case 2:
                        I.call(this, arguments[1]);
                        break;
                    case 3:
                        I.call(this, arguments[1], arguments[2]);
                        break;
                    default:
                        for (A = new Array(L - 1),
                        S = 1; S < L; S++)
                            A[S - 1] = arguments[S];
                        I.apply(this, A)
                    }
                    return !0
                } else
                    I && (I = I.slice());
                if (I && I.length) {
                    if (L > 3)
                        for (A = new Array(L - 1),
                        S = 1; S < L; S++)
                            A[S - 1] = arguments[S];
                    for (v = 0,
                    b = I.length; v < b; v++)
                        switch (this.event = y,
                        L) {
                        case 1:
                            I[v].call(this);
                            break;
                        case 2:
                            I[v].call(this, arguments[1]);
                            break;
                        case 3:
                            I[v].call(this, arguments[1], arguments[2]);
                            break;
                        default:
                            I[v].apply(this, A)
                        }
                    return !0
                } else if (!this.ignoreErrors && !this._all && y === "error")
                    throw arguments[1]instanceof Error ? arguments[1] : new Error("Uncaught, unspecified 'error' event.");
                return !!this._all
            }
            ,
            _.prototype.emitAsync = function() {
                if (!this._events && !this._all)
                    return !1;
                this._events || f.call(this);
                var y = arguments[0], E = this.wildcard, M, A, b, v, S, x;
                if (y === "newListener" && !this._newListener && !this._events.newListener)
                    return Promise.resolve([!1]);
                if (E && (M = y,
                y !== "newListener" && y !== "removeListener" && typeof y == "object")) {
                    if (v = y.length,
                    s) {
                        for (S = 0; S < v; S++)
                            if (typeof y[S] == "symbol") {
                                A = !0;
                                break
                            }
                    }
                    A || (y = y.join(this.delimiter))
                }
                var L = [], I = arguments.length, B;
                if (this._all)
                    for (S = 0,
                    v = this._all.length; S < v; S++)
                        switch (this.event = y,
                        I) {
                        case 1:
                            L.push(this._all[S].call(this, y));
                            break;
                        case 2:
                            L.push(this._all[S].call(this, y, arguments[1]));
                            break;
                        case 3:
                            L.push(this._all[S].call(this, y, arguments[1], arguments[2]));
                            break;
                        default:
                            L.push(this._all[S].apply(this, arguments))
                        }
                if (E ? (B = [],
                H.call(this, B, M, this.listenerTree, 0)) : B = this._events[y],
                typeof B == "function")
                    switch (this.event = y,
                    I) {
                    case 1:
                        L.push(B.call(this));
                        break;
                    case 2:
                        L.push(B.call(this, arguments[1]));
                        break;
                    case 3:
                        L.push(B.call(this, arguments[1], arguments[2]));
                        break;
                    default:
                        for (b = new Array(I - 1),
                        x = 1; x < I; x++)
                            b[x - 1] = arguments[x];
                        L.push(B.apply(this, b))
                    }
                else if (B && B.length) {
                    if (B = B.slice(),
                    I > 3)
                        for (b = new Array(I - 1),
                        x = 1; x < I; x++)
                            b[x - 1] = arguments[x];
                    for (S = 0,
                    v = B.length; S < v; S++)
                        switch (this.event = y,
                        I) {
                        case 1:
                            L.push(B[S].call(this));
                            break;
                        case 2:
                            L.push(B[S].call(this, arguments[1]));
                            break;
                        case 3:
                            L.push(B[S].call(this, arguments[1], arguments[2]));
                            break;
                        default:
                            L.push(B[S].apply(this, b))
                        }
                } else if (!this.ignoreErrors && !this._all && y === "error")
                    return arguments[1]instanceof Error ? Promise.reject(arguments[1]) : Promise.reject("Uncaught, unspecified 'error' event.");
                return Promise.all(L)
            }
            ,
            _.prototype.on = function(y, E, M) {
                return this._on(y, E, !1, M)
            }
            ,
            _.prototype.prependListener = function(y, E, M) {
                return this._on(y, E, !0, M)
            }
            ,
            _.prototype.onAny = function(y) {
                return this._onAny(y, !1)
            }
            ,
            _.prototype.prependAny = function(y) {
                return this._onAny(y, !0)
            }
            ,
            _.prototype.addListener = _.prototype.on,
            _.prototype._onAny = function(y, E) {
                if (typeof y != "function")
                    throw new Error("onAny only accepts instances of Function");
                return this._all || (this._all = []),
                E ? this._all.unshift(y) : this._all.push(y),
                this
            }
            ,
            _.prototype._on = function(y, E, M, A) {
                if (typeof y == "function")
                    return this._onAny(y, E),
                    this;
                if (typeof E != "function")
                    throw new Error("on only accepts instances of Function");
                this._events || f.call(this);
                var b = this, v;
                return A !== n && (v = T.call(this, y, E, A),
                E = v[0],
                b = v[1]),
                this._newListener && this.emit("newListener", y, E),
                this.wildcard ? (K.call(this, y, E, M),
                b) : (this._events[y] ? (typeof this._events[y] == "function" && (this._events[y] = [this._events[y]]),
                M ? this._events[y].unshift(E) : this._events[y].push(E),
                !this._events[y].warned && this._maxListeners > 0 && this._events[y].length > this._maxListeners && (this._events[y].warned = !0,
                g.call(this, this._events[y].length, y))) : this._events[y] = E,
                b)
            }
            ,
            _.prototype.off = function(y, E) {
                if (typeof E != "function")
                    throw new Error("removeListener only takes instances of Function");
                var M, A = [];
                if (this.wildcard) {
                    var b = typeof y == "string" ? y.split(this.delimiter) : y.slice();
                    if (A = H.call(this, null, b, this.listenerTree, 0),
                    !A)
                        return this
                } else {
                    if (!this._events[y])
                        return this;
                    M = this._events[y],
                    A.push({
                        _listeners: M
                    })
                }
                for (var v = 0; v < A.length; v++) {
                    var S = A[v];
                    if (M = S._listeners,
                    i(M)) {
                        for (var x = -1, L = 0, I = M.length; L < I; L++)
                            if (M[L] === E || M[L].listener && M[L].listener === E || M[L]._origin && M[L]._origin === E) {
                                x = L;
                                break
                            }
                        if (x < 0)
                            continue;
                        return this.wildcard ? S._listeners.splice(x, 1) : this._events[y].splice(x, 1),
                        M.length === 0 && (this.wildcard ? delete S._listeners : delete this._events[y]),
                        this._removeListener && this.emit("removeListener", y, E),
                        this
                    } else
                        (M === E || M.listener && M.listener === E || M._origin && M._origin === E) && (this.wildcard ? delete S._listeners : delete this._events[y],
                        this._removeListener && this.emit("removeListener", y, E))
                }
                return this.listenerTree && j(this.listenerTree),
                this
            }
            ,
            _.prototype.offAny = function(y) {
                var E = 0, M = 0, A;
                if (y && this._all && this._all.length > 0) {
                    for (A = this._all,
                    E = 0,
                    M = A.length; E < M; E++)
                        if (y === A[E])
                            return A.splice(E, 1),
                            this._removeListener && this.emit("removeListenerAny", y),
                            this
                } else {
                    if (A = this._all,
                    this._removeListener)
                        for (E = 0,
                        M = A.length; E < M; E++)
                            this.emit("removeListenerAny", A[E]);
                    this._all = []
                }
                return this
            }
            ,
            _.prototype.removeListener = _.prototype.off,
            _.prototype.removeAllListeners = function(y) {
                if (y === n)
                    return !this._events || f.call(this),
                    this;
                if (this.wildcard) {
                    var E = H.call(this, null, y, this.listenerTree, 0), M, A;
                    if (!E)
                        return this;
                    for (A = 0; A < E.length; A++)
                        M = E[A],
                        M._listeners = null;
                    this.listenerTree && j(this.listenerTree)
                } else
                    this._events && (this._events[y] = null);
                return this
            }
            ,
            _.prototype.listeners = function(y) {
                var E = this._events, M, A, b, v, S;
                if (y === n) {
                    if (this.wildcard)
                        throw Error("event name required for wildcard emitter");
                    if (!E)
                        return [];
                    for (M = d(E),
                    v = M.length,
                    b = []; v-- > 0; )
                        A = E[M[v]],
                        typeof A == "function" ? b.push(A) : b.push.apply(b, A);
                    return b
                } else {
                    if (this.wildcard) {
                        if (S = this.listenerTree,
                        !S)
                            return [];
                        var x = []
                          , L = typeof y == "string" ? y.split(this.delimiter) : y.slice();
                        return H.call(this, x, L, S, 0),
                        x
                    }
                    return E ? (A = E[y],
                    A ? typeof A == "function" ? [A] : A : []) : []
                }
            }
            ,
            _.prototype.eventNames = function(y) {
                var E = this._events;
                return this.wildcard ? Z.call(this, this.listenerTree, [], null, y) : E ? d(E) : []
            }
            ,
            _.prototype.listenerCount = function(y) {
                return this.listeners(y).length
            }
            ,
            _.prototype.hasListeners = function(y) {
                if (this.wildcard) {
                    var E = []
                      , M = typeof y == "string" ? y.split(this.delimiter) : y.slice();
                    return H.call(this, E, M, this.listenerTree, 0),
                    E.length > 0
                }
                var A = this._events
                  , b = this._all;
                return !!(b && b.length || A && (y === n ? d(A).length : A[y]))
            }
            ,
            _.prototype.listenersAny = function() {
                return this._all ? this._all : []
            }
            ,
            _.prototype.waitFor = function(y, E) {
                var M = this
                  , A = typeof E;
                return A === "number" ? E = {
                    timeout: E
                } : A === "function" && (E = {
                    filter: E
                }),
                E = k(E, {
                    timeout: 0,
                    filter: n,
                    handleError: !1,
                    Promise,
                    overload: !1
                }, {
                    filter: N,
                    Promise: C
                }),
                W(E.Promise, function(b, v, S) {
                    function x() {
                        var L = E.filter;
                        if (!(L && !L.apply(M, arguments)))
                            if (M.off(y, x),
                            E.handleError) {
                                var I = arguments[0];
                                I ? v(I) : b(m.apply(null, arguments).slice(1))
                            } else
                                b(m.apply(null, arguments))
                    }
                    S(function() {
                        M.off(y, x)
                    }),
                    M._on(y, x, !1)
                }, {
                    timeout: E.timeout,
                    overload: E.overload
                })
            }
            ;
            function P(y, E, M) {
                M = k(M, {
                    Promise,
                    timeout: 0,
                    overload: !1
                }, {
                    Promise: C
                });
                var A = M.Promise;
                return W(A, function(b, v, S) {
                    var x;
                    if (typeof y.addEventListener == "function") {
                        x = function() {
                            b(m.apply(null, arguments))
                        }
                        ,
                        S(function() {
                            y.removeEventListener(E, x)
                        }),
                        y.addEventListener(E, x, {
                            once: !0
                        });
                        return
                    }
                    var L = function() {
                        I && y.removeListener("error", I),
                        b(m.apply(null, arguments))
                    }, I;
                    E !== "error" && (I = function(B) {
                        y.removeListener(E, L),
                        v(B)
                    }
                    ,
                    y.once("error", I)),
                    S(function() {
                        I && y.removeListener("error", I),
                        y.removeListener(E, L)
                    }),
                    y.once(E, L)
                }, {
                    timeout: M.timeout,
                    overload: M.overload
                })
            }
            var $ = _.prototype;
            Object.defineProperties(_, {
                defaultMaxListeners: {
                    get: function() {
                        return $._maxListeners
                    },
                    set: function(y) {
                        if (typeof y != "number" || y < 0 || Number.isNaN(y))
                            throw TypeError("n must be a non-negative number");
                        $._maxListeners = y
                    },
                    enumerable: !0
                },
                once: {
                    value: P,
                    writable: !0,
                    configurable: !0
                }
            }),
            Object.defineProperties($, {
                _maxListeners: {
                    value: o,
                    writable: !0,
                    configurable: !0
                },
                _observers: {
                    value: null,
                    writable: !0,
                    configurable: !0
                }
            }),
            e.exports = _
        }
        )()
    }(uo)),
    uo.exports
}
var Ji = qf();
const Vf = Ts(Ji);
var Kr, Wf = new Uint8Array(16);
function Gf() {
    if (!Kr && (Kr = typeof crypto < "u" && crypto.getRandomValues && crypto.getRandomValues.bind(crypto) || typeof msCrypto < "u" && typeof msCrypto.getRandomValues == "function" && msCrypto.getRandomValues.bind(msCrypto),
    !Kr))
        throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
    return Kr(Wf)
}
const Zf = /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000)$/i;
function Qo(e) {
    return typeof e == "string" && Zf.test(e)
}
var Ne = [];
for (var fo = 0; fo < 256; ++fo)
    Ne.push((fo + 256).toString(16).substr(1));
function Yf(e) {
    var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0
      , n = (Ne[e[t + 0]] + Ne[e[t + 1]] + Ne[e[t + 2]] + Ne[e[t + 3]] + "-" + Ne[e[t + 4]] + Ne[e[t + 5]] + "-" + Ne[e[t + 6]] + Ne[e[t + 7]] + "-" + Ne[e[t + 8]] + Ne[e[t + 9]] + "-" + Ne[e[t + 10]] + Ne[e[t + 11]] + Ne[e[t + 12]] + Ne[e[t + 13]] + Ne[e[t + 14]] + Ne[e[t + 15]]).toLowerCase();
    if (!Qo(n))
        throw TypeError("Stringified UUID is invalid");
    return n
}
function Rs(e, t, n) {
    e = e || {};
    var r = e.random || (e.rng || Gf)();
    return r[6] = r[6] & 15 | 64,
    r[8] = r[8] & 63 | 128,
    Yf(r)
}
function X(e, t, n, r) {
    return new (n || (n = Promise))(function(i, o) {
        function c(l) {
            try {
                a(r.next(l))
            } catch (u) {
                o(u)
            }
        }
        function s(l) {
            try {
                a(r.throw(l))
            } catch (u) {
                o(u)
            }
        }
        function a(l) {
            var u;
            l.done ? i(l.value) : (u = l.value,
            u instanceof n ? u : new n(function(d) {
                d(u)
            }
            )).then(c, s)
        }
        a((r = r.apply(e, t || [])).next())
    }
    )
}
var We = typeof global < "u" ? global : typeof self < "u" ? self : typeof window < "u" ? window : {}
  , St = []
  , dt = []
  , Jf = typeof Uint8Array < "u" ? Uint8Array : Array
  , Ps = !1;
function $l() {
    Ps = !0;
    for (var e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", t = 0; t < 64; ++t)
        St[t] = e[t],
        dt[e.charCodeAt(t)] = t;
    dt[45] = 62,
    dt[95] = 63
}
function Xf(e, t, n) {
    for (var r, i, o = [], c = t; c < n; c += 3)
        r = (e[c] << 16) + (e[c + 1] << 8) + e[c + 2],
        o.push(St[(i = r) >> 18 & 63] + St[i >> 12 & 63] + St[i >> 6 & 63] + St[63 & i]);
    return o.join("")
}
function wa(e) {
    var t;
    Ps || $l();
    for (var n = e.length, r = n % 3, i = "", o = [], c = 16383, s = 0, a = n - r; s < a; s += c)
        o.push(Xf(e, s, s + c > a ? a : s + c));
    return r === 1 ? (t = e[n - 1],
    i += St[t >> 2],
    i += St[t << 4 & 63],
    i += "==") : r === 2 && (t = (e[n - 2] << 8) + e[n - 1],
    i += St[t >> 10],
    i += St[t >> 4 & 63],
    i += St[t << 2 & 63],
    i += "="),
    o.push(i),
    o.join("")
}
function Ur(e, t, n, r, i) {
    var o, c, s = 8 * i - r - 1, a = (1 << s) - 1, l = a >> 1, u = -7, d = n ? i - 1 : 0, f = n ? -1 : 1, h = e[t + d];
    for (d += f,
    o = h & (1 << -u) - 1,
    h >>= -u,
    u += s; u > 0; o = 256 * o + e[t + d],
    d += f,
    u -= 8)
        ;
    for (c = o & (1 << -u) - 1,
    o >>= -u,
    u += r; u > 0; c = 256 * c + e[t + d],
    d += f,
    u -= 8)
        ;
    if (o === 0)
        o = 1 - l;
    else {
        if (o === a)
            return c ? NaN : 1 / 0 * (h ? -1 : 1);
        c += Math.pow(2, r),
        o -= l
    }
    return (h ? -1 : 1) * c * Math.pow(2, o - r)
}
function jl(e, t, n, r, i, o) {
    var c, s, a, l = 8 * o - i - 1, u = (1 << l) - 1, d = u >> 1, f = i === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0, h = r ? 0 : o - 1, g = r ? 1 : -1, m = t < 0 || t === 0 && 1 / t < 0 ? 1 : 0;
    for (t = Math.abs(t),
    isNaN(t) || t === 1 / 0 ? (s = isNaN(t) ? 1 : 0,
    c = u) : (c = Math.floor(Math.log(t) / Math.LN2),
    t * (a = Math.pow(2, -c)) < 1 && (c--,
    a *= 2),
    (t += c + d >= 1 ? f / a : f * Math.pow(2, 1 - d)) * a >= 2 && (c++,
    a /= 2),
    c + d >= u ? (s = 0,
    c = u) : c + d >= 1 ? (s = (t * a - 1) * Math.pow(2, i),
    c += d) : (s = t * Math.pow(2, d - 1) * Math.pow(2, i),
    c = 0)); i >= 8; e[n + h] = 255 & s,
    h += g,
    s /= 256,
    i -= 8)
        ;
    for (c = c << i | s,
    l += i; l > 0; e[n + h] = 255 & c,
    h += g,
    c /= 256,
    l -= 8)
        ;
    e[n + h - g] |= 128 * m
}
var Qf = {}.toString
  , Kl = Array.isArray || function(e) {
    return Qf.call(e) == "[object Array]"
}
;
J.TYPED_ARRAY_SUPPORT = We.TYPED_ARRAY_SUPPORT === void 0 || We.TYPED_ARRAY_SUPPORT;
var eh = Si();
function Si() {
    return J.TYPED_ARRAY_SUPPORT ? 2147483647 : 1073741823
}
function Kt(e, t) {
    if (Si() < t)
        throw new RangeError("Invalid typed array length");
    return J.TYPED_ARRAY_SUPPORT ? (e = new Uint8Array(t)).__proto__ = J.prototype : (e === null && (e = new J(t)),
    e.length = t),
    e
}
function J(e, t, n) {
    if (!(J.TYPED_ARRAY_SUPPORT || this instanceof J))
        return new J(e,t,n);
    if (typeof e == "number") {
        if (typeof t == "string")
            throw new Error("If encoding is specified then the first argument must be a string");
        return es(this, e)
    }
    return Ul(this, e, t, n)
}
function Ul(e, t, n, r) {
    if (typeof t == "number")
        throw new TypeError('"value" argument must not be a number');
    return typeof ArrayBuffer < "u" && t instanceof ArrayBuffer ? function(i, o, c, s) {
        if (o.byteLength,
        c < 0 || o.byteLength < c)
            throw new RangeError("'offset' is out of bounds");
        if (o.byteLength < c + (s || 0))
            throw new RangeError("'length' is out of bounds");
        return o = c === void 0 && s === void 0 ? new Uint8Array(o) : s === void 0 ? new Uint8Array(o,c) : new Uint8Array(o,c,s),
        J.TYPED_ARRAY_SUPPORT ? (i = o).__proto__ = J.prototype : i = ho(i, o),
        i
    }(e, t, n, r) : typeof t == "string" ? function(i, o, c) {
        if (typeof c == "string" && c !== "" || (c = "utf8"),
        !J.isEncoding(c))
            throw new TypeError('"encoding" must be a valid string encoding');
        var s = 0 | Fl(o, c);
        i = Kt(i, s);
        var a = i.write(o, c);
        return a !== s && (i = i.slice(0, a)),
        i
    }(e, t, n) : function(i, o) {
        if (kt(o)) {
            var c = 0 | Os(o.length);
            return (i = Kt(i, c)).length === 0 || o.copy(i, 0, 0, c),
            i
        }
        if (o) {
            if (typeof ArrayBuffer < "u" && o.buffer instanceof ArrayBuffer || "length"in o)
                return typeof o.length != "number" || (s = o.length) != s ? Kt(i, 0) : ho(i, o);
            if (o.type === "Buffer" && Kl(o.data))
                return ho(i, o.data)
        }
        var s;
        throw new TypeError("First argument must be a string, Buffer, ArrayBuffer, Array, or array-like object.")
    }(e, t)
}
function Hl(e) {
    if (typeof e != "number")
        throw new TypeError('"size" argument must be a number');
    if (e < 0)
        throw new RangeError('"size" argument must not be negative')
}
function es(e, t) {
    if (Hl(t),
    e = Kt(e, t < 0 ? 0 : 0 | Os(t)),
    !J.TYPED_ARRAY_SUPPORT)
        for (var n = 0; n < t; ++n)
            e[n] = 0;
    return e
}
function ho(e, t) {
    var n = t.length < 0 ? 0 : 0 | Os(t.length);
    e = Kt(e, n);
    for (var r = 0; r < n; r += 1)
        e[r] = 255 & t[r];
    return e
}
function Os(e) {
    if (e >= Si())
        throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + Si().toString(16) + " bytes");
    return 0 | e
}
function kt(e) {
    return !(e == null || !e._isBuffer)
}
function Fl(e, t) {
    if (kt(e))
        return e.length;
    if (typeof ArrayBuffer < "u" && typeof ArrayBuffer.isView == "function" && (ArrayBuffer.isView(e) || e instanceof ArrayBuffer))
        return e.byteLength;
    typeof e != "string" && (e = "" + e);
    var n = e.length;
    if (n === 0)
        return 0;
    for (var r = !1; ; )
        switch (t) {
        case "ascii":
        case "latin1":
        case "binary":
            return n;
        case "utf8":
        case "utf-8":
        case void 0:
            return ki(e).length;
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
            return 2 * n;
        case "hex":
            return n >>> 1;
        case "base64":
            return Wl(e).length;
        default:
            if (r)
                return ki(e).length;
            t = ("" + t).toLowerCase(),
            r = !0
        }
}
function th(e, t, n) {
    var r = !1;
    if ((t === void 0 || t < 0) && (t = 0),
    t > this.length || ((n === void 0 || n > this.length) && (n = this.length),
    n <= 0) || (n >>>= 0) <= (t >>>= 0))
        return "";
    for (e || (e = "utf8"); ; )
        switch (e) {
        case "hex":
            return uh(this, t, n);
        case "utf8":
        case "utf-8":
            return ql(this, t, n);
        case "ascii":
            return ch(this, t, n);
        case "latin1":
        case "binary":
            return lh(this, t, n);
        case "base64":
            return ah(this, t, n);
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
            return dh(this, t, n);
        default:
            if (r)
                throw new TypeError("Unknown encoding: " + e);
            e = (e + "").toLowerCase(),
            r = !0
        }
}
function yn(e, t, n) {
    var r = e[t];
    e[t] = e[n],
    e[n] = r
}
function Ea(e, t, n, r, i) {
    if (e.length === 0)
        return -1;
    if (typeof n == "string" ? (r = n,
    n = 0) : n > 2147483647 ? n = 2147483647 : n < -2147483648 && (n = -2147483648),
    n = +n,
    isNaN(n) && (n = i ? 0 : e.length - 1),
    n < 0 && (n = e.length + n),
    n >= e.length) {
        if (i)
            return -1;
        n = e.length - 1
    } else if (n < 0) {
        if (!i)
            return -1;
        n = 0
    }
    if (typeof t == "string" && (t = J.from(t, r)),
    kt(t))
        return t.length === 0 ? -1 : Ca(e, t, n, r, i);
    if (typeof t == "number")
        return t &= 255,
        J.TYPED_ARRAY_SUPPORT && typeof Uint8Array.prototype.indexOf == "function" ? i ? Uint8Array.prototype.indexOf.call(e, t, n) : Uint8Array.prototype.lastIndexOf.call(e, t, n) : Ca(e, [t], n, r, i);
    throw new TypeError("val must be string, number or Buffer")
}
function Ca(e, t, n, r, i) {
    var o, c = 1, s = e.length, a = t.length;
    if (r !== void 0 && ((r = String(r).toLowerCase()) === "ucs2" || r === "ucs-2" || r === "utf16le" || r === "utf-16le")) {
        if (e.length < 2 || t.length < 2)
            return -1;
        c = 2,
        s /= 2,
        a /= 2,
        n /= 2
    }
    function l(h, g) {
        return c === 1 ? h[g] : h.readUInt16BE(g * c)
    }
    if (i) {
        var u = -1;
        for (o = n; o < s; o++)
            if (l(e, o) === l(t, u === -1 ? 0 : o - u)) {
                if (u === -1 && (u = o),
                o - u + 1 === a)
                    return u * c
            } else
                u !== -1 && (o -= o - u),
                u = -1
    } else
        for (n + a > s && (n = s - a),
        o = n; o >= 0; o--) {
            for (var d = !0, f = 0; f < a; f++)
                if (l(e, o + f) !== l(t, f)) {
                    d = !1;
                    break
                }
            if (d)
                return o
        }
    return -1
}
function nh(e, t, n, r) {
    n = Number(n) || 0;
    var i = e.length - n;
    r ? (r = Number(r)) > i && (r = i) : r = i;
    var o = t.length;
    if (o % 2 != 0)
        throw new TypeError("Invalid hex string");
    r > o / 2 && (r = o / 2);
    for (var c = 0; c < r; ++c) {
        var s = parseInt(t.substr(2 * c, 2), 16);
        if (isNaN(s))
            return c;
        e[n + c] = s
    }
    return c
}
function rh(e, t, n, r) {
    return Xi(ki(t, e.length - n), e, n, r)
}
function zl(e, t, n, r) {
    return Xi(function(i) {
        for (var o = [], c = 0; c < i.length; ++c)
            o.push(255 & i.charCodeAt(c));
        return o
    }(t), e, n, r)
}
function ih(e, t, n, r) {
    return zl(e, t, n, r)
}
function oh(e, t, n, r) {
    return Xi(Wl(t), e, n, r)
}
function sh(e, t, n, r) {
    return Xi(function(i, o) {
        for (var c, s, a, l = [], u = 0; u < i.length && !((o -= 2) < 0); ++u)
            s = (c = i.charCodeAt(u)) >> 8,
            a = c % 256,
            l.push(a),
            l.push(s);
        return l
    }(t, e.length - n), e, n, r)
}
function ah(e, t, n) {
    return t === 0 && n === e.length ? wa(e) : wa(e.slice(t, n))
}
function ql(e, t, n) {
    n = Math.min(e.length, n);
    for (var r = [], i = t; i < n; ) {
        var o, c, s, a, l = e[i], u = null, d = l > 239 ? 4 : l > 223 ? 3 : l > 191 ? 2 : 1;
        if (i + d <= n)
            switch (d) {
            case 1:
                l < 128 && (u = l);
                break;
            case 2:
                (192 & (o = e[i + 1])) == 128 && (a = (31 & l) << 6 | 63 & o) > 127 && (u = a);
                break;
            case 3:
                o = e[i + 1],
                c = e[i + 2],
                (192 & o) == 128 && (192 & c) == 128 && (a = (15 & l) << 12 | (63 & o) << 6 | 63 & c) > 2047 && (a < 55296 || a > 57343) && (u = a);
                break;
            case 4:
                o = e[i + 1],
                c = e[i + 2],
                s = e[i + 3],
                (192 & o) == 128 && (192 & c) == 128 && (192 & s) == 128 && (a = (15 & l) << 18 | (63 & o) << 12 | (63 & c) << 6 | 63 & s) > 65535 && a < 1114112 && (u = a)
            }
        u === null ? (u = 65533,
        d = 1) : u > 65535 && (u -= 65536,
        r.push(u >>> 10 & 1023 | 55296),
        u = 56320 | 1023 & u),
        r.push(u),
        i += d
    }
    return function(f) {
        var h = f.length;
        if (h <= _a)
            return String.fromCharCode.apply(String, f);
        for (var g = "", m = 0; m < h; )
            g += String.fromCharCode.apply(String, f.slice(m, m += _a));
        return g
    }(r)
}
J.poolSize = 8192,
J._augment = function(e) {
    return e.__proto__ = J.prototype,
    e
}
,
J.from = function(e, t, n) {
    return Ul(null, e, t, n)
}
,
J.TYPED_ARRAY_SUPPORT && (J.prototype.__proto__ = Uint8Array.prototype,
J.__proto__ = Uint8Array,
typeof Symbol < "u" && Symbol.species && J[Symbol.species]),
J.alloc = function(e, t, n) {
    return function(r, i, o, c) {
        return Hl(i),
        i <= 0 ? Kt(r, i) : o !== void 0 ? typeof c == "string" ? Kt(r, i).fill(o, c) : Kt(r, i).fill(o) : Kt(r, i)
    }(null, e, t, n)
}
,
J.allocUnsafe = function(e) {
    return es(null, e)
}
,
J.allocUnsafeSlow = function(e) {
    return es(null, e)
}
,
J.isBuffer = Gl,
J.compare = function(e, t) {
    if (!kt(e) || !kt(t))
        throw new TypeError("Arguments must be Buffers");
    if (e === t)
        return 0;
    for (var n = e.length, r = t.length, i = 0, o = Math.min(n, r); i < o; ++i)
        if (e[i] !== t[i]) {
            n = e[i],
            r = t[i];
            break
        }
    return n < r ? -1 : r < n ? 1 : 0
}
,
J.isEncoding = function(e) {
    switch (String(e).toLowerCase()) {
    case "hex":
    case "utf8":
    case "utf-8":
    case "ascii":
    case "latin1":
    case "binary":
    case "base64":
    case "ucs2":
    case "ucs-2":
    case "utf16le":
    case "utf-16le":
        return !0;
    default:
        return !1
    }
}
,
J.concat = function(e, t) {
    if (!Kl(e))
        throw new TypeError('"list" argument must be an Array of Buffers');
    if (e.length === 0)
        return J.alloc(0);
    var n;
    if (t === void 0)
        for (t = 0,
        n = 0; n < e.length; ++n)
            t += e[n].length;
    var r = J.allocUnsafe(t)
      , i = 0;
    for (n = 0; n < e.length; ++n) {
        var o = e[n];
        if (!kt(o))
            throw new TypeError('"list" argument must be an Array of Buffers');
        o.copy(r, i),
        i += o.length
    }
    return r
}
,
J.byteLength = Fl,
J.prototype._isBuffer = !0,
J.prototype.swap16 = function() {
    var e = this.length;
    if (e % 2 != 0)
        throw new RangeError("Buffer size must be a multiple of 16-bits");
    for (var t = 0; t < e; t += 2)
        yn(this, t, t + 1);
    return this
}
,
J.prototype.swap32 = function() {
    var e = this.length;
    if (e % 4 != 0)
        throw new RangeError("Buffer size must be a multiple of 32-bits");
    for (var t = 0; t < e; t += 4)
        yn(this, t, t + 3),
        yn(this, t + 1, t + 2);
    return this
}
,
J.prototype.swap64 = function() {
    var e = this.length;
    if (e % 8 != 0)
        throw new RangeError("Buffer size must be a multiple of 64-bits");
    for (var t = 0; t < e; t += 8)
        yn(this, t, t + 7),
        yn(this, t + 1, t + 6),
        yn(this, t + 2, t + 5),
        yn(this, t + 3, t + 4);
    return this
}
,
J.prototype.toString = function() {
    var e = 0 | this.length;
    return e === 0 ? "" : arguments.length === 0 ? ql(this, 0, e) : th.apply(this, arguments)
}
,
J.prototype.equals = function(e) {
    if (!kt(e))
        throw new TypeError("Argument must be a Buffer");
    return this === e || J.compare(this, e) === 0
}
,
J.prototype.inspect = function() {
    var e = "";
    return this.length > 0 && (e = this.toString("hex", 0, 50).match(/.{2}/g).join(" "),
    this.length > 50 && (e += " ... ")),
    "<Buffer " + e + ">"
}
,
J.prototype.compare = function(e, t, n, r, i) {
    if (!kt(e))
        throw new TypeError("Argument must be a Buffer");
    if (t === void 0 && (t = 0),
    n === void 0 && (n = e ? e.length : 0),
    r === void 0 && (r = 0),
    i === void 0 && (i = this.length),
    t < 0 || n > e.length || r < 0 || i > this.length)
        throw new RangeError("out of range index");
    if (r >= i && t >= n)
        return 0;
    if (r >= i)
        return -1;
    if (t >= n)
        return 1;
    if (this === e)
        return 0;
    for (var o = (i >>>= 0) - (r >>>= 0), c = (n >>>= 0) - (t >>>= 0), s = Math.min(o, c), a = this.slice(r, i), l = e.slice(t, n), u = 0; u < s; ++u)
        if (a[u] !== l[u]) {
            o = a[u],
            c = l[u];
            break
        }
    return o < c ? -1 : c < o ? 1 : 0
}
,
J.prototype.includes = function(e, t, n) {
    return this.indexOf(e, t, n) !== -1
}
,
J.prototype.indexOf = function(e, t, n) {
    return Ea(this, e, t, n, !0)
}
,
J.prototype.lastIndexOf = function(e, t, n) {
    return Ea(this, e, t, n, !1)
}
,
J.prototype.write = function(e, t, n, r) {
    if (t === void 0)
        r = "utf8",
        n = this.length,
        t = 0;
    else if (n === void 0 && typeof t == "string")
        r = t,
        n = this.length,
        t = 0;
    else {
        if (!isFinite(t))
            throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
        t |= 0,
        isFinite(n) ? (n |= 0,
        r === void 0 && (r = "utf8")) : (r = n,
        n = void 0)
    }
    var i = this.length - t;
    if ((n === void 0 || n > i) && (n = i),
    e.length > 0 && (n < 0 || t < 0) || t > this.length)
        throw new RangeError("Attempt to write outside buffer bounds");
    r || (r = "utf8");
    for (var o = !1; ; )
        switch (r) {
        case "hex":
            return nh(this, e, t, n);
        case "utf8":
        case "utf-8":
            return rh(this, e, t, n);
        case "ascii":
            return zl(this, e, t, n);
        case "latin1":
        case "binary":
            return ih(this, e, t, n);
        case "base64":
            return oh(this, e, t, n);
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
            return sh(this, e, t, n);
        default:
            if (o)
                throw new TypeError("Unknown encoding: " + r);
            r = ("" + r).toLowerCase(),
            o = !0
        }
}
,
J.prototype.toJSON = function() {
    return {
        type: "Buffer",
        data: Array.prototype.slice.call(this._arr || this, 0)
    }
}
;
var _a = 4096;
function ch(e, t, n) {
    var r = "";
    n = Math.min(e.length, n);
    for (var i = t; i < n; ++i)
        r += String.fromCharCode(127 & e[i]);
    return r
}
function lh(e, t, n) {
    var r = "";
    n = Math.min(e.length, n);
    for (var i = t; i < n; ++i)
        r += String.fromCharCode(e[i]);
    return r
}
function uh(e, t, n) {
    var r = e.length;
    (!t || t < 0) && (t = 0),
    (!n || n < 0 || n > r) && (n = r);
    for (var i = "", o = t; o < n; ++o)
        i += hh(e[o]);
    return i
}
function dh(e, t, n) {
    for (var r = e.slice(t, n), i = "", o = 0; o < r.length; o += 2)
        i += String.fromCharCode(r[o] + 256 * r[o + 1]);
    return i
}
function Te(e, t, n) {
    if (e % 1 != 0 || e < 0)
        throw new RangeError("offset is not uint");
    if (e + t > n)
        throw new RangeError("Trying to access beyond buffer length")
}
function Ge(e, t, n, r, i, o) {
    if (!kt(e))
        throw new TypeError('"buffer" argument must be a Buffer instance');
    if (t > i || t < o)
        throw new RangeError('"value" argument is out of bounds');
    if (n + r > e.length)
        throw new RangeError("Index out of range")
}
function Hr(e, t, n, r) {
    t < 0 && (t = 65535 + t + 1);
    for (var i = 0, o = Math.min(e.length - n, 2); i < o; ++i)
        e[n + i] = (t & 255 << 8 * (r ? i : 1 - i)) >>> 8 * (r ? i : 1 - i)
}
function Fr(e, t, n, r) {
    t < 0 && (t = 4294967295 + t + 1);
    for (var i = 0, o = Math.min(e.length - n, 4); i < o; ++i)
        e[n + i] = t >>> 8 * (r ? i : 3 - i) & 255
}
function Vl(e, t, n, r, i, o) {
    if (n + r > e.length)
        throw new RangeError("Index out of range");
    if (n < 0)
        throw new RangeError("Index out of range")
}
function Sa(e, t, n, r, i) {
    return i || Vl(e, 0, n, 4),
    jl(e, t, n, r, 23, 4),
    n + 4
}
function ka(e, t, n, r, i) {
    return i || Vl(e, 0, n, 8),
    jl(e, t, n, r, 52, 8),
    n + 8
}
J.prototype.slice = function(e, t) {
    var n, r = this.length;
    if ((e = ~~e) < 0 ? (e += r) < 0 && (e = 0) : e > r && (e = r),
    (t = t === void 0 ? r : ~~t) < 0 ? (t += r) < 0 && (t = 0) : t > r && (t = r),
    t < e && (t = e),
    J.TYPED_ARRAY_SUPPORT)
        (n = this.subarray(e, t)).__proto__ = J.prototype;
    else {
        var i = t - e;
        n = new J(i,void 0);
        for (var o = 0; o < i; ++o)
            n[o] = this[o + e]
    }
    return n
}
,
J.prototype.readUIntLE = function(e, t, n) {
    e |= 0,
    t |= 0,
    n || Te(e, t, this.length);
    for (var r = this[e], i = 1, o = 0; ++o < t && (i *= 256); )
        r += this[e + o] * i;
    return r
}
,
J.prototype.readUIntBE = function(e, t, n) {
    e |= 0,
    t |= 0,
    n || Te(e, t, this.length);
    for (var r = this[e + --t], i = 1; t > 0 && (i *= 256); )
        r += this[e + --t] * i;
    return r
}
,
J.prototype.readUInt8 = function(e, t) {
    return t || Te(e, 1, this.length),
    this[e]
}
,
J.prototype.readUInt16LE = function(e, t) {
    return t || Te(e, 2, this.length),
    this[e] | this[e + 1] << 8
}
,
J.prototype.readUInt16BE = function(e, t) {
    return t || Te(e, 2, this.length),
    this[e] << 8 | this[e + 1]
}
,
J.prototype.readUInt32LE = function(e, t) {
    return t || Te(e, 4, this.length),
    (this[e] | this[e + 1] << 8 | this[e + 2] << 16) + 16777216 * this[e + 3]
}
,
J.prototype.readUInt32BE = function(e, t) {
    return t || Te(e, 4, this.length),
    16777216 * this[e] + (this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3])
}
,
J.prototype.readIntLE = function(e, t, n) {
    e |= 0,
    t |= 0,
    n || Te(e, t, this.length);
    for (var r = this[e], i = 1, o = 0; ++o < t && (i *= 256); )
        r += this[e + o] * i;
    return r >= (i *= 128) && (r -= Math.pow(2, 8 * t)),
    r
}
,
J.prototype.readIntBE = function(e, t, n) {
    e |= 0,
    t |= 0,
    n || Te(e, t, this.length);
    for (var r = t, i = 1, o = this[e + --r]; r > 0 && (i *= 256); )
        o += this[e + --r] * i;
    return o >= (i *= 128) && (o -= Math.pow(2, 8 * t)),
    o
}
,
J.prototype.readInt8 = function(e, t) {
    return t || Te(e, 1, this.length),
    128 & this[e] ? -1 * (255 - this[e] + 1) : this[e]
}
,
J.prototype.readInt16LE = function(e, t) {
    t || Te(e, 2, this.length);
    var n = this[e] | this[e + 1] << 8;
    return 32768 & n ? 4294901760 | n : n
}
,
J.prototype.readInt16BE = function(e, t) {
    t || Te(e, 2, this.length);
    var n = this[e + 1] | this[e] << 8;
    return 32768 & n ? 4294901760 | n : n
}
,
J.prototype.readInt32LE = function(e, t) {
    return t || Te(e, 4, this.length),
    this[e] | this[e + 1] << 8 | this[e + 2] << 16 | this[e + 3] << 24
}
,
J.prototype.readInt32BE = function(e, t) {
    return t || Te(e, 4, this.length),
    this[e] << 24 | this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3]
}
,
J.prototype.readFloatLE = function(e, t) {
    return t || Te(e, 4, this.length),
    Ur(this, e, !0, 23, 4)
}
,
J.prototype.readFloatBE = function(e, t) {
    return t || Te(e, 4, this.length),
    Ur(this, e, !1, 23, 4)
}
,
J.prototype.readDoubleLE = function(e, t) {
    return t || Te(e, 8, this.length),
    Ur(this, e, !0, 52, 8)
}
,
J.prototype.readDoubleBE = function(e, t) {
    return t || Te(e, 8, this.length),
    Ur(this, e, !1, 52, 8)
}
,
J.prototype.writeUIntLE = function(e, t, n, r) {
    e = +e,
    t |= 0,
    n |= 0,
    r || Ge(this, e, t, n, Math.pow(2, 8 * n) - 1, 0);
    var i = 1
      , o = 0;
    for (this[t] = 255 & e; ++o < n && (i *= 256); )
        this[t + o] = e / i & 255;
    return t + n
}
,
J.prototype.writeUIntBE = function(e, t, n, r) {
    e = +e,
    t |= 0,
    n |= 0,
    r || Ge(this, e, t, n, Math.pow(2, 8 * n) - 1, 0);
    var i = n - 1
      , o = 1;
    for (this[t + i] = 255 & e; --i >= 0 && (o *= 256); )
        this[t + i] = e / o & 255;
    return t + n
}
,
J.prototype.writeUInt8 = function(e, t, n) {
    return e = +e,
    t |= 0,
    n || Ge(this, e, t, 1, 255, 0),
    J.TYPED_ARRAY_SUPPORT || (e = Math.floor(e)),
    this[t] = 255 & e,
    t + 1
}
,
J.prototype.writeUInt16LE = function(e, t, n) {
    return e = +e,
    t |= 0,
    n || Ge(this, e, t, 2, 65535, 0),
    J.TYPED_ARRAY_SUPPORT ? (this[t] = 255 & e,
    this[t + 1] = e >>> 8) : Hr(this, e, t, !0),
    t + 2
}
,
J.prototype.writeUInt16BE = function(e, t, n) {
    return e = +e,
    t |= 0,
    n || Ge(this, e, t, 2, 65535, 0),
    J.TYPED_ARRAY_SUPPORT ? (this[t] = e >>> 8,
    this[t + 1] = 255 & e) : Hr(this, e, t, !1),
    t + 2
}
,
J.prototype.writeUInt32LE = function(e, t, n) {
    return e = +e,
    t |= 0,
    n || Ge(this, e, t, 4, 4294967295, 0),
    J.TYPED_ARRAY_SUPPORT ? (this[t + 3] = e >>> 24,
    this[t + 2] = e >>> 16,
    this[t + 1] = e >>> 8,
    this[t] = 255 & e) : Fr(this, e, t, !0),
    t + 4
}
,
J.prototype.writeUInt32BE = function(e, t, n) {
    return e = +e,
    t |= 0,
    n || Ge(this, e, t, 4, 4294967295, 0),
    J.TYPED_ARRAY_SUPPORT ? (this[t] = e >>> 24,
    this[t + 1] = e >>> 16,
    this[t + 2] = e >>> 8,
    this[t + 3] = 255 & e) : Fr(this, e, t, !1),
    t + 4
}
,
J.prototype.writeIntLE = function(e, t, n, r) {
    if (e = +e,
    t |= 0,
    !r) {
        var i = Math.pow(2, 8 * n - 1);
        Ge(this, e, t, n, i - 1, -i)
    }
    var o = 0
      , c = 1
      , s = 0;
    for (this[t] = 255 & e; ++o < n && (c *= 256); )
        e < 0 && s === 0 && this[t + o - 1] !== 0 && (s = 1),
        this[t + o] = (e / c >> 0) - s & 255;
    return t + n
}
,
J.prototype.writeIntBE = function(e, t, n, r) {
    if (e = +e,
    t |= 0,
    !r) {
        var i = Math.pow(2, 8 * n - 1);
        Ge(this, e, t, n, i - 1, -i)
    }
    var o = n - 1
      , c = 1
      , s = 0;
    for (this[t + o] = 255 & e; --o >= 0 && (c *= 256); )
        e < 0 && s === 0 && this[t + o + 1] !== 0 && (s = 1),
        this[t + o] = (e / c >> 0) - s & 255;
    return t + n
}
,
J.prototype.writeInt8 = function(e, t, n) {
    return e = +e,
    t |= 0,
    n || Ge(this, e, t, 1, 127, -128),
    J.TYPED_ARRAY_SUPPORT || (e = Math.floor(e)),
    e < 0 && (e = 255 + e + 1),
    this[t] = 255 & e,
    t + 1
}
,
J.prototype.writeInt16LE = function(e, t, n) {
    return e = +e,
    t |= 0,
    n || Ge(this, e, t, 2, 32767, -32768),
    J.TYPED_ARRAY_SUPPORT ? (this[t] = 255 & e,
    this[t + 1] = e >>> 8) : Hr(this, e, t, !0),
    t + 2
}
,
J.prototype.writeInt16BE = function(e, t, n) {
    return e = +e,
    t |= 0,
    n || Ge(this, e, t, 2, 32767, -32768),
    J.TYPED_ARRAY_SUPPORT ? (this[t] = e >>> 8,
    this[t + 1] = 255 & e) : Hr(this, e, t, !1),
    t + 2
}
,
J.prototype.writeInt32LE = function(e, t, n) {
    return e = +e,
    t |= 0,
    n || Ge(this, e, t, 4, 2147483647, -2147483648),
    J.TYPED_ARRAY_SUPPORT ? (this[t] = 255 & e,
    this[t + 1] = e >>> 8,
    this[t + 2] = e >>> 16,
    this[t + 3] = e >>> 24) : Fr(this, e, t, !0),
    t + 4
}
,
J.prototype.writeInt32BE = function(e, t, n) {
    return e = +e,
    t |= 0,
    n || Ge(this, e, t, 4, 2147483647, -2147483648),
    e < 0 && (e = 4294967295 + e + 1),
    J.TYPED_ARRAY_SUPPORT ? (this[t] = e >>> 24,
    this[t + 1] = e >>> 16,
    this[t + 2] = e >>> 8,
    this[t + 3] = 255 & e) : Fr(this, e, t, !1),
    t + 4
}
,
J.prototype.writeFloatLE = function(e, t, n) {
    return Sa(this, e, t, !0, n)
}
,
J.prototype.writeFloatBE = function(e, t, n) {
    return Sa(this, e, t, !1, n)
}
,
J.prototype.writeDoubleLE = function(e, t, n) {
    return ka(this, e, t, !0, n)
}
,
J.prototype.writeDoubleBE = function(e, t, n) {
    return ka(this, e, t, !1, n)
}
,
J.prototype.copy = function(e, t, n, r) {
    if (n || (n = 0),
    r || r === 0 || (r = this.length),
    t >= e.length && (t = e.length),
    t || (t = 0),
    r > 0 && r < n && (r = n),
    r === n || e.length === 0 || this.length === 0)
        return 0;
    if (t < 0)
        throw new RangeError("targetStart out of bounds");
    if (n < 0 || n >= this.length)
        throw new RangeError("sourceStart out of bounds");
    if (r < 0)
        throw new RangeError("sourceEnd out of bounds");
    r > this.length && (r = this.length),
    e.length - t < r - n && (r = e.length - t + n);
    var i, o = r - n;
    if (this === e && n < t && t < r)
        for (i = o - 1; i >= 0; --i)
            e[i + t] = this[i + n];
    else if (o < 1e3 || !J.TYPED_ARRAY_SUPPORT)
        for (i = 0; i < o; ++i)
            e[i + t] = this[i + n];
    else
        Uint8Array.prototype.set.call(e, this.subarray(n, n + o), t);
    return o
}
,
J.prototype.fill = function(e, t, n, r) {
    if (typeof e == "string") {
        if (typeof t == "string" ? (r = t,
        t = 0,
        n = this.length) : typeof n == "string" && (r = n,
        n = this.length),
        e.length === 1) {
            var i = e.charCodeAt(0);
            i < 256 && (e = i)
        }
        if (r !== void 0 && typeof r != "string")
            throw new TypeError("encoding must be a string");
        if (typeof r == "string" && !J.isEncoding(r))
            throw new TypeError("Unknown encoding: " + r)
    } else
        typeof e == "number" && (e &= 255);
    if (t < 0 || this.length < t || this.length < n)
        throw new RangeError("Out of range index");
    if (n <= t)
        return this;
    var o;
    if (t >>>= 0,
    n = n === void 0 ? this.length : n >>> 0,
    e || (e = 0),
    typeof e == "number")
        for (o = t; o < n; ++o)
            this[o] = e;
    else {
        var c = kt(e) ? e : ki(new J(e,r).toString())
          , s = c.length;
        for (o = 0; o < n - t; ++o)
            this[o + t] = c[o % s]
    }
    return this
}
;
var fh = /[^+\/0-9A-Za-z-_]/g;
function hh(e) {
    return e < 16 ? "0" + e.toString(16) : e.toString(16)
}
function ki(e, t) {
    var n;
    t = t || 1 / 0;
    for (var r = e.length, i = null, o = [], c = 0; c < r; ++c) {
        if ((n = e.charCodeAt(c)) > 55295 && n < 57344) {
            if (!i) {
                if (n > 56319) {
                    (t -= 3) > -1 && o.push(239, 191, 189);
                    continue
                }
                if (c + 1 === r) {
                    (t -= 3) > -1 && o.push(239, 191, 189);
                    continue
                }
                i = n;
                continue
            }
            if (n < 56320) {
                (t -= 3) > -1 && o.push(239, 191, 189),
                i = n;
                continue
            }
            n = 65536 + (i - 55296 << 10 | n - 56320)
        } else
            i && (t -= 3) > -1 && o.push(239, 191, 189);
        if (i = null,
        n < 128) {
            if ((t -= 1) < 0)
                break;
            o.push(n)
        } else if (n < 2048) {
            if ((t -= 2) < 0)
                break;
            o.push(n >> 6 | 192, 63 & n | 128)
        } else if (n < 65536) {
            if ((t -= 3) < 0)
                break;
            o.push(n >> 12 | 224, n >> 6 & 63 | 128, 63 & n | 128)
        } else {
            if (!(n < 1114112))
                throw new Error("Invalid code point");
            if ((t -= 4) < 0)
                break;
            o.push(n >> 18 | 240, n >> 12 & 63 | 128, n >> 6 & 63 | 128, 63 & n | 128)
        }
    }
    return o
}
function Wl(e) {
    return function(t) {
        var n, r, i, o, c, s;
        Ps || $l();
        var a = t.length;
        if (a % 4 > 0)
            throw new Error("Invalid string. Length must be a multiple of 4");
        c = t[a - 2] === "=" ? 2 : t[a - 1] === "=" ? 1 : 0,
        s = new Jf(3 * a / 4 - c),
        i = c > 0 ? a - 4 : a;
        var l = 0;
        for (n = 0,
        r = 0; n < i; n += 4,
        r += 3)
            o = dt[t.charCodeAt(n)] << 18 | dt[t.charCodeAt(n + 1)] << 12 | dt[t.charCodeAt(n + 2)] << 6 | dt[t.charCodeAt(n + 3)],
            s[l++] = o >> 16 & 255,
            s[l++] = o >> 8 & 255,
            s[l++] = 255 & o;
        return c === 2 ? (o = dt[t.charCodeAt(n)] << 2 | dt[t.charCodeAt(n + 1)] >> 4,
        s[l++] = 255 & o) : c === 1 && (o = dt[t.charCodeAt(n)] << 10 | dt[t.charCodeAt(n + 1)] << 4 | dt[t.charCodeAt(n + 2)] >> 2,
        s[l++] = o >> 8 & 255,
        s[l++] = 255 & o),
        s
    }(function(t) {
        if ((t = function(n) {
            return n.trim ? n.trim() : n.replace(/^\s+|\s+$/g, "")
        }(t).replace(fh, "")).length < 2)
            return "";
        for (; t.length % 4 != 0; )
            t += "=";
        return t
    }(e))
}
function Xi(e, t, n, r) {
    for (var i = 0; i < r && !(i + n >= t.length || i >= e.length); ++i)
        t[i + n] = e[i];
    return i
}
function Gl(e) {
    return e != null && (!!e._isBuffer || xa(e) || function(t) {
        return typeof t.readFloatLE == "function" && typeof t.slice == "function" && xa(t.slice(0, 0))
    }(e))
}
function xa(e) {
    return !!e.constructor && typeof e.constructor.isBuffer == "function" && e.constructor.isBuffer(e)
}
var ph = Object.freeze({
    __proto__: null,
    Buffer: J,
    INSPECT_MAX_BYTES: 50,
    SlowBuffer: function(e) {
        return +e != e && (e = 0),
        J.alloc(+e)
    },
    isBuffer: Gl,
    kMaxLength: eh
})
  , pt = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Qi(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
function Ir(e) {
    if (e.__esModule)
        return e;
    var t = e.default;
    if (typeof t == "function") {
        var n = function r() {
            return this instanceof r ? Reflect.construct(t, arguments, this.constructor) : t.apply(this, arguments)
        };
        n.prototype = t.prototype
    } else
        n = {};
    return Object.defineProperty(n, "__esModule", {
        value: !0
    }),
    Object.keys(e).forEach(function(r) {
        var i = Object.getOwnPropertyDescriptor(e, r);
        Object.defineProperty(n, r, i.get ? i : {
            enumerable: !0,
            get: function() {
                return e[r]
            }
        })
    }),
    n
}
var Dn = {}
  , ot = {}
  , Ke = {};
function xi(e) {
    if (!Number.isSafeInteger(e) || e < 0)
        throw new Error(`positive integer expected, not ${e}`)
}
function Zl(e) {
    if (typeof e != "boolean")
        throw new Error(`boolean expected, not ${e}`)
}
function Yl(e) {
    return e instanceof Uint8Array || e != null && typeof e == "object" && e.constructor.name === "Uint8Array"
}
function Is(e, ...t) {
    if (!Yl(e))
        throw new Error("Uint8Array expected");
    if (t.length > 0 && !t.includes(e.length))
        throw new Error(`Uint8Array expected of length ${t}, not of length=${e.length}`)
}
function Jl(e) {
    if (typeof e != "function" || typeof e.create != "function")
        throw new Error("hash must be wrapped by utils.wrapConstructor");
    xi(e.outputLen),
    xi(e.blockLen)
}
function Xl(e, t=!0) {
    if (e.destroyed)
        throw new Error("Hash instance has been destroyed");
    if (t && e.finished)
        throw new Error("Hash#digest() has already been called")
}
function Ql(e, t) {
    Is(e);
    const n = t.outputLen;
    if (e.length < n)
        throw new Error(`digestInto() expects output buffer of length at least ${n}`)
}
Object.defineProperty(Ke, "__esModule", {
    value: !0
}),
Ke.isBytes = Yl,
Ke.number = xi,
Ke.bool = Zl,
Ke.bytes = Is,
Ke.hash = Jl,
Ke.exists = Xl,
Ke.output = Ql;
const gh = {
    number: xi,
    bool: Zl,
    bytes: Is,
    hash: Jl,
    exists: Xl,
    output: Ql
};
Ke.default = gh,
function(e) {
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.wrapCipher = e.Hash = e.nextTick = e.isLE = e.createView = e.u32 = e.u16 = e.u8 = void 0,
    e.bytesToHex = r,
    e.hexToBytes = c,
    e.hexToNumber = s,
    e.bytesToNumberBE = function(d) {
        return s(r(d))
    }
    ,
    e.numberToBytesBE = function(d, f) {
        return c(d.toString(16).padStart(2 * f, "0"))
    }
    ,
    e.asyncLoop = async function(d, f, h) {
        let g = Date.now();
        for (let m = 0; m < d; m++) {
            h(m);
            const w = Date.now() - g;
            w >= 0 && w < f || (await (0,
            e.nextTick)(),
            g += w)
        }
    }
    ,
    e.utf8ToBytes = a,
    e.bytesToUtf8 = function(d) {
        return new TextDecoder().decode(d)
    }
    ,
    e.toBytes = function(d) {
        if (typeof d == "string")
            d = a(d);
        else {
            if (!(0,
            t.isBytes)(d))
                throw new Error("Uint8Array expected, got " + typeof d);
            d = u(d)
        }
        return d
    }
    ,
    e.concatBytes = function(...d) {
        let f = 0;
        for (let g = 0; g < d.length; g++) {
            const m = d[g];
            (0,
            t.bytes)(m),
            f += m.length
        }
        const h = new Uint8Array(f);
        for (let g = 0, m = 0; g < d.length; g++) {
            const w = d[g];
            h.set(w, m),
            m += w.length
        }
        return h
    }
    ,
    e.checkOpts = function(d, f) {
        if (f == null || typeof f != "object")
            throw new Error("options must be defined");
        return Object.assign(d, f)
    }
    ,
    e.equalBytes = function(d, f) {
        if (d.length !== f.length)
            return !1;
        let h = 0;
        for (let g = 0; g < d.length; g++)
            h |= d[g] ^ f[g];
        return h === 0
    }
    ,
    e.setBigUint64 = l,
    e.u64Lengths = function(d, f) {
        const h = new Uint8Array(16)
          , g = (0,
        e.createView)(h);
        return l(g, 0, BigInt(f ? f.length : 0), !0),
        l(g, 8, BigInt(d.length), !0),
        h
    }
    ,
    e.isAligned32 = function(d) {
        return d.byteOffset % 4 == 0
    }
    ,
    e.copyBytes = u,
    e.clean = function(...d) {
        for (let f = 0; f < d.length; f++)
            d[f].fill(0)
    }
    ;
    const t = Ke;
    if (e.u8 = d => new Uint8Array(d.buffer,d.byteOffset,d.byteLength),
    e.u16 = d => new Uint16Array(d.buffer,d.byteOffset,Math.floor(d.byteLength / 2)),
    e.u32 = d => new Uint32Array(d.buffer,d.byteOffset,Math.floor(d.byteLength / 4)),
    e.createView = d => new DataView(d.buffer,d.byteOffset,d.byteLength),
    e.isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68,
    !e.isLE)
        throw new Error("Non little-endian hardware is not supported");
    const n = Array.from({
        length: 256
    }, (d, f) => f.toString(16).padStart(2, "0"));
    function r(d) {
        (0,
        t.bytes)(d);
        let f = "";
        for (let h = 0; h < d.length; h++)
            f += n[d[h]];
        return f
    }
    const i = {
        _0: 48,
        _9: 57,
        _A: 65,
        _F: 70,
        _a: 97,
        _f: 102
    };
    function o(d) {
        return d >= i._0 && d <= i._9 ? d - i._0 : d >= i._A && d <= i._F ? d - (i._A - 10) : d >= i._a && d <= i._f ? d - (i._a - 10) : void 0
    }
    function c(d) {
        if (typeof d != "string")
            throw new Error("hex string expected, got " + typeof d);
        const f = d.length
          , h = f / 2;
        if (f % 2)
            throw new Error("padded hex string expected, got unpadded hex of length " + f);
        const g = new Uint8Array(h);
        for (let m = 0, w = 0; m < h; m++,
        w += 2) {
            const p = o(d.charCodeAt(w))
              , k = o(d.charCodeAt(w + 1));
            if (p === void 0 || k === void 0) {
                const C = d[w] + d[w + 1];
                throw new Error('hex string expected, got non-hex character "' + C + '" at index ' + w)
            }
            g[m] = 16 * p + k
        }
        return g
    }
    function s(d) {
        if (typeof d != "string")
            throw new Error("hex string expected, got " + typeof d);
        return BigInt(d === "" ? "0" : `0x${d}`)
    }
    function a(d) {
        if (typeof d != "string")
            throw new Error("string expected, got " + typeof d);
        return new Uint8Array(new TextEncoder().encode(d))
    }
    e.nextTick = async () => {}
    ,
    e.Hash = class {
    }
    ;
    function l(d, f, h, g) {
        if (typeof d.setBigUint64 == "function")
            return d.setBigUint64(f, h, g);
        const m = BigInt(32)
          , w = BigInt(4294967295)
          , p = Number(h >> m & w)
          , k = Number(h & w)
          , C = g ? 4 : 0
          , R = g ? 0 : 4;
        d.setUint32(f + C, p, g),
        d.setUint32(f + R, k, g)
    }
    function u(d) {
        return Uint8Array.from(d)
    }
    e.wrapCipher = (d, f) => (Object.assign(f, d),
    f)
}(ot);
var wr = {}
  , Re = {};
Object.defineProperty(Re, "__esModule", {
    value: !0
}),
Re.AEAD_TAG_LENGTH = Re.XCHACHA20_NONCE_LENGTH = Re.CURVE25519_PUBLIC_KEY_SIZE = Re.ETH_PUBLIC_KEY_SIZE = Re.UNCOMPRESSED_PUBLIC_KEY_SIZE = Re.COMPRESSED_PUBLIC_KEY_SIZE = Re.SECRET_KEY_LENGTH = void 0,
Re.SECRET_KEY_LENGTH = 32,
Re.COMPRESSED_PUBLIC_KEY_SIZE = 33,
Re.UNCOMPRESSED_PUBLIC_KEY_SIZE = 65,
Re.ETH_PUBLIC_KEY_SIZE = 64,
Re.CURVE25519_PUBLIC_KEY_SIZE = 32,
Re.XCHACHA20_NONCE_LENGTH = 24,
Re.AEAD_TAG_LENGTH = 16,
function(e) {
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.ephemeralKeySize = e.symmetricNonceLength = e.symmetricAlgorithm = e.isHkdfKeyCompressed = e.isEphemeralKeyCompressed = e.ellipticCurve = e.ECIES_CONFIG = void 0;
    var t = Re
      , n = function() {
        this.ellipticCurve = "secp256k1",
        this.isEphemeralKeyCompressed = !1,
        this.isHkdfKeyCompressed = !1,
        this.symmetricAlgorithm = "aes-256-gcm",
        this.symmetricNonceLength = 16
    };
    e.ECIES_CONFIG = new n,
    e.ellipticCurve = function() {
        return e.ECIES_CONFIG.ellipticCurve
    }
    ,
    e.isEphemeralKeyCompressed = function() {
        return e.ECIES_CONFIG.isEphemeralKeyCompressed
    }
    ,
    e.isHkdfKeyCompressed = function() {
        return e.ECIES_CONFIG.isHkdfKeyCompressed
    }
    ,
    e.symmetricAlgorithm = function() {
        return e.ECIES_CONFIG.symmetricAlgorithm
    }
    ,
    e.symmetricNonceLength = function() {
        return e.ECIES_CONFIG.symmetricNonceLength
    }
    ,
    e.ephemeralKeySize = function() {
        var r = {
            secp256k1: e.ECIES_CONFIG.isEphemeralKeyCompressed ? t.COMPRESSED_PUBLIC_KEY_SIZE : t.UNCOMPRESSED_PUBLIC_KEY_SIZE,
            x25519: t.CURVE25519_PUBLIC_KEY_SIZE,
            ed25519: t.CURVE25519_PUBLIC_KEY_SIZE
        };
        if (e.ECIES_CONFIG.ellipticCurve in r)
            return r[e.ECIES_CONFIG.ellipticCurve];
        throw new Error("Not implemented")
    }
}(wr);
var po = {}
  , Mi = {}
  , eo = {}
  , eu = {}
  , Ns = {}
  , zr = {};
Object.defineProperty(zr, "__esModule", {
    value: !0
}),
zr.crypto = void 0,
zr.crypto = typeof globalThis == "object" && "crypto"in globalThis ? globalThis.crypto : void 0,
function(e) {
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.gcm = e.ctr = e.cbc = e.utils = void 0,
    e.randomBytes = i,
    e.getWebcryptoSubtle = o,
    e.managedNonce = function(a) {
        return (0,
        n.number)(a.nonceLength),
        (l, ...u) => ({
            encrypt(d, ...f) {
                const {nonceLength: h} = a
                  , g = i(h)
                  , m = a(l, g, ...u).encrypt(d, ...f)
                  , w = (0,
                r.concatBytes)(g, m);
                return m.fill(0),
                w
            },
            decrypt(d, ...f) {
                const {nonceLength: h} = a
                  , g = d.subarray(0, h)
                  , m = d.subarray(h);
                return a(l, g, ...u).decrypt(m, ...f)
            }
        })
    }
    ;
    const t = zr
      , n = Ke
      , r = ot;
    function i(a=32) {
        if (t.crypto && typeof t.crypto.getRandomValues == "function")
            return t.crypto.getRandomValues(new Uint8Array(a));
        if (t.crypto && typeof t.crypto.randomBytes == "function")
            return t.crypto.randomBytes(a);
        throw new Error("crypto.getRandomValues must be defined")
    }
    function o() {
        if (t.crypto && typeof t.crypto.subtle == "object" && t.crypto.subtle != null)
            return t.crypto.subtle;
        throw new Error("crypto.subtle must be defined")
    }
    e.utils = {
        async encrypt(a, l, u, d) {
            const f = o()
              , h = await f.importKey("raw", a, l, !0, ["encrypt"])
              , g = await f.encrypt(u, h, d);
            return new Uint8Array(g)
        },
        async decrypt(a, l, u, d) {
            const f = o()
              , h = await f.importKey("raw", a, l, !0, ["decrypt"])
              , g = await f.decrypt(u, h, d);
            return new Uint8Array(g)
        }
    };
    const c = {
        CBC: "AES-CBC",
        CTR: "AES-CTR",
        GCM: "AES-GCM"
    };
    function s(a) {
        return (l, u, d) => {
            (0,
            n.bytes)(l),
            (0,
            n.bytes)(u);
            const f = {
                name: a,
                length: 8 * l.length
            }
              , h = function(g, m, w) {
                if (g === c.CBC)
                    return {
                        name: c.CBC,
                        iv: m
                    };
                if (g === c.CTR)
                    return {
                        name: c.CTR,
                        counter: m,
                        length: 64
                    };
                if (g === c.GCM)
                    return w ? {
                        name: c.GCM,
                        iv: m,
                        additionalData: w
                    } : {
                        name: c.GCM,
                        iv: m
                    };
                throw new Error("unknown aes block mode")
            }(a, u, d);
            return {
                encrypt: g => ((0,
                n.bytes)(g),
                e.utils.encrypt(l, f, h, g)),
                decrypt: g => ((0,
                n.bytes)(g),
                e.utils.decrypt(l, f, h, g))
            }
        }
    }
    e.cbc = s(c.CBC),
    e.ctr = s(c.CTR),
    e.gcm = s(c.GCM)
}(Ns);
var tu = {}
  , Pe = {}
  , Ut = {}
  , rt = {};
function Ai(e) {
    if (!Number.isSafeInteger(e) || e < 0)
        throw new Error(`positive integer expected, not ${e}`)
}
function nu(e) {
    if (typeof e != "boolean")
        throw new Error(`boolean expected, not ${e}`)
}
function ru(e) {
    return e instanceof Uint8Array || e != null && typeof e == "object" && e.constructor.name === "Uint8Array"
}
function Ds(e, ...t) {
    if (!ru(e))
        throw new Error("Uint8Array expected");
    if (t.length > 0 && !t.includes(e.length))
        throw new Error(`Uint8Array expected of length ${t}, not of length=${e.length}`)
}
function iu(e) {
    if (typeof e != "function" || typeof e.create != "function")
        throw new Error("Hash should be wrapped by utils.wrapConstructor");
    Ai(e.outputLen),
    Ai(e.blockLen)
}
function ou(e, t=!0) {
    if (e.destroyed)
        throw new Error("Hash instance has been destroyed");
    if (t && e.finished)
        throw new Error("Hash#digest() has already been called")
}
function su(e, t) {
    Ds(e);
    const n = t.outputLen;
    if (e.length < n)
        throw new Error(`digestInto() expects output buffer of length at least ${n}`)
}
Object.defineProperty(rt, "__esModule", {
    value: !0
}),
rt.isBytes = ru,
rt.number = Ai,
rt.bool = nu,
rt.bytes = Ds,
rt.hash = iu,
rt.exists = ou,
rt.output = su;
const mh = {
    number: Ai,
    bool: nu,
    bytes: Ds,
    hash: iu,
    exists: ou,
    output: su
};
rt.default = mh;
var Vt = {}
  , qr = {};
Object.defineProperty(qr, "__esModule", {
    value: !0
}),
qr.crypto = void 0,
qr.crypto = typeof globalThis == "object" && "crypto"in globalThis ? globalThis.crypto : void 0,
function(e) {
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.Hash = e.nextTick = e.byteSwapIfBE = e.byteSwap = e.isLE = e.rotl = e.rotr = e.createView = e.u32 = e.u8 = void 0,
    e.isBytes = function(l) {
        return l instanceof Uint8Array || l != null && typeof l == "object" && l.constructor.name === "Uint8Array"
    }
    ,
    e.byteSwap32 = function(l) {
        for (let u = 0; u < l.length; u++)
            l[u] = (0,
            e.byteSwap)(l[u])
    }
    ,
    e.bytesToHex = function(l) {
        (0,
        n.bytes)(l);
        let u = "";
        for (let d = 0; d < l.length; d++)
            u += r[l[d]];
        return u
    }
    ,
    e.hexToBytes = function(l) {
        if (typeof l != "string")
            throw new Error("hex string expected, got " + typeof l);
        const u = l.length
          , d = u / 2;
        if (u % 2)
            throw new Error("padded hex string expected, got unpadded hex of length " + u);
        const f = new Uint8Array(d);
        for (let h = 0, g = 0; h < d; h++,
        g += 2) {
            const m = o(l.charCodeAt(g))
              , w = o(l.charCodeAt(g + 1));
            if (m === void 0 || w === void 0) {
                const p = l[g] + l[g + 1];
                throw new Error('hex string expected, got non-hex character "' + p + '" at index ' + g)
            }
            f[h] = 16 * m + w
        }
        return f
    }
    ,
    e.asyncLoop = async function(l, u, d) {
        let f = Date.now();
        for (let h = 0; h < l; h++) {
            d(h);
            const g = Date.now() - f;
            g >= 0 && g < u || (await (0,
            e.nextTick)(),
            f += g)
        }
    }
    ,
    e.utf8ToBytes = c,
    e.toBytes = s,
    e.concatBytes = function(...l) {
        let u = 0;
        for (let f = 0; f < l.length; f++) {
            const h = l[f];
            (0,
            n.bytes)(h),
            u += h.length
        }
        const d = new Uint8Array(u);
        for (let f = 0, h = 0; f < l.length; f++) {
            const g = l[f];
            d.set(g, h),
            h += g.length
        }
        return d
    }
    ,
    e.checkOpts = function(l, u) {
        if (u !== void 0 && a.call(u) !== "[object Object]")
            throw new Error("Options should be object or undefined");
        return Object.assign(l, u)
    }
    ,
    e.wrapConstructor = function(l) {
        const u = f => l().update(s(f)).digest()
          , d = l();
        return u.outputLen = d.outputLen,
        u.blockLen = d.blockLen,
        u.create = () => l(),
        u
    }
    ,
    e.wrapConstructorWithOpts = function(l) {
        const u = (f, h) => l(h).update(s(f)).digest()
          , d = l({});
        return u.outputLen = d.outputLen,
        u.blockLen = d.blockLen,
        u.create = f => l(f),
        u
    }
    ,
    e.wrapXOFConstructorWithOpts = function(l) {
        const u = (f, h) => l(h).update(s(f)).digest()
          , d = l({});
        return u.outputLen = d.outputLen,
        u.blockLen = d.blockLen,
        u.create = f => l(f),
        u
    }
    ,
    e.randomBytes = function(l=32) {
        if (t.crypto && typeof t.crypto.getRandomValues == "function")
            return t.crypto.getRandomValues(new Uint8Array(l));
        if (t.crypto && typeof t.crypto.randomBytes == "function")
            return t.crypto.randomBytes(l);
        throw new Error("crypto.getRandomValues must be defined")
    }
    ;
    const t = qr
      , n = rt;
    e.u8 = l => new Uint8Array(l.buffer,l.byteOffset,l.byteLength),
    e.u32 = l => new Uint32Array(l.buffer,l.byteOffset,Math.floor(l.byteLength / 4)),
    e.createView = l => new DataView(l.buffer,l.byteOffset,l.byteLength),
    e.rotr = (l, u) => l << 32 - u | l >>> u,
    e.rotl = (l, u) => l << u | l >>> 32 - u >>> 0,
    e.isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68,
    e.byteSwap = l => l << 24 & 4278190080 | l << 8 & 16711680 | l >>> 8 & 65280 | l >>> 24 & 255,
    e.byteSwapIfBE = e.isLE ? l => l : l => (0,
    e.byteSwap)(l);
    const r = Array.from({
        length: 256
    }, (l, u) => u.toString(16).padStart(2, "0"))
      , i = {
        _0: 48,
        _9: 57,
        _A: 65,
        _F: 70,
        _a: 97,
        _f: 102
    };
    function o(l) {
        return l >= i._0 && l <= i._9 ? l - i._0 : l >= i._A && l <= i._F ? l - (i._A - 10) : l >= i._a && l <= i._f ? l - (i._a - 10) : void 0
    }
    function c(l) {
        if (typeof l != "string")
            throw new Error("utf8ToBytes expected string, got " + typeof l);
        return new Uint8Array(new TextEncoder().encode(l))
    }
    function s(l) {
        return typeof l == "string" && (l = c(l)),
        (0,
        n.bytes)(l),
        l
    }
    e.nextTick = async () => {}
    ,
    e.Hash = class {
        clone() {
            return this._cloneInto()
        }
    }
    ;
    const a = {}.toString
}(Vt),
Object.defineProperty(Ut, "__esModule", {
    value: !0
}),
Ut.HashMD = Ut.Maj = Ut.Chi = void 0;
const go = rt
  , rr = Vt;
Ut.Chi = (e, t, n) => e & t ^ ~e & n;
Ut.Maj = (e, t, n) => e & t ^ e & n ^ t & n;
Ut.HashMD = class extends rr.Hash {
    constructor(e, t, n, r) {
        super(),
        this.blockLen = e,
        this.outputLen = t,
        this.padOffset = n,
        this.isLE = r,
        this.finished = !1,
        this.length = 0,
        this.pos = 0,
        this.destroyed = !1,
        this.buffer = new Uint8Array(e),
        this.view = (0,
        rr.createView)(this.buffer)
    }
    update(e) {
        (0,
        go.exists)(this);
        const {view: t, buffer: n, blockLen: r} = this
          , i = (e = (0,
        rr.toBytes)(e)).length;
        for (let o = 0; o < i; ) {
            const c = Math.min(r - this.pos, i - o);
            if (c !== r)
                n.set(e.subarray(o, o + c), this.pos),
                this.pos += c,
                o += c,
                this.pos === r && (this.process(t, 0),
                this.pos = 0);
            else {
                const s = (0,
                rr.createView)(e);
                for (; r <= i - o; o += r)
                    this.process(s, o)
            }
        }
        return this.length += e.length,
        this.roundClean(),
        this
    }
    digestInto(e) {
        (0,
        go.exists)(this),
        (0,
        go.output)(e, this),
        this.finished = !0;
        const {buffer: t, view: n, blockLen: r, isLE: i} = this;
        let {pos: o} = this;
        t[o++] = 128,
        this.buffer.subarray(o).fill(0),
        this.padOffset > r - o && (this.process(n, 0),
        o = 0);
        for (let u = o; u < r; u++)
            t[u] = 0;
        (function(u, d, f, h) {
            if (typeof u.setBigUint64 == "function")
                return u.setBigUint64(d, f, h);
            const g = BigInt(32)
              , m = BigInt(4294967295)
              , w = Number(f >> g & m)
              , p = Number(f & m)
              , k = h ? 4 : 0
              , C = h ? 0 : 4;
            u.setUint32(d + k, w, h),
            u.setUint32(d + C, p, h)
        }
        )(n, r - 8, BigInt(8 * this.length), i),
        this.process(n, 0);
        const c = (0,
        rr.createView)(e)
          , s = this.outputLen;
        if (s % 4)
            throw new Error("_sha2: outputLen should be aligned to 32bit");
        const a = s / 4
          , l = this.get();
        if (a > l.length)
            throw new Error("_sha2: outputLen bigger than state");
        for (let u = 0; u < a; u++)
            c.setUint32(4 * u, l[u], i)
    }
    digest() {
        const {buffer: e, outputLen: t} = this;
        this.digestInto(e);
        const n = e.slice(0, t);
        return this.destroy(),
        n
    }
    _cloneInto(e) {
        e || (e = new this.constructor),
        e.set(...this.get());
        const {blockLen: t, buffer: n, length: r, finished: i, destroyed: o, pos: c} = this;
        return e.length = r,
        e.pos = c,
        e.finished = i,
        e.destroyed = o,
        r % t && e.buffer.set(n),
        e
    }
}
;
var fe = {};
Object.defineProperty(fe, "__esModule", {
    value: !0
}),
fe.add5L = fe.add5H = fe.add4H = fe.add4L = fe.add3H = fe.add3L = fe.rotlBL = fe.rotlBH = fe.rotlSL = fe.rotlSH = fe.rotr32L = fe.rotr32H = fe.rotrBL = fe.rotrBH = fe.rotrSL = fe.rotrSH = fe.shrSL = fe.shrSH = fe.toBig = void 0,
fe.fromBig = Bs,
fe.split = au,
fe.add = Eu;
const Vr = BigInt(2 ** 32 - 1)
  , ts = BigInt(32);
function Bs(e, t=!1) {
    return t ? {
        h: Number(e & Vr),
        l: Number(e >> ts & Vr)
    } : {
        h: 0 | Number(e >> ts & Vr),
        l: 0 | Number(e & Vr)
    }
}
function au(e, t=!1) {
    let n = new Uint32Array(e.length)
      , r = new Uint32Array(e.length);
    for (let i = 0; i < e.length; i++) {
        const {h: o, l: c} = Bs(e[i], t);
        [n[i],r[i]] = [o, c]
    }
    return [n, r]
}
const cu = (e, t) => BigInt(e >>> 0) << ts | BigInt(t >>> 0);
fe.toBig = cu;
const lu = (e, t, n) => e >>> n;
fe.shrSH = lu;
const uu = (e, t, n) => e << 32 - n | t >>> n;
fe.shrSL = uu;
const du = (e, t, n) => e >>> n | t << 32 - n;
fe.rotrSH = du;
const fu = (e, t, n) => e << 32 - n | t >>> n;
fe.rotrSL = fu;
const hu = (e, t, n) => e << 64 - n | t >>> n - 32;
fe.rotrBH = hu;
const pu = (e, t, n) => e >>> n - 32 | t << 64 - n;
fe.rotrBL = pu;
const gu = (e, t) => t;
fe.rotr32H = gu;
const mu = (e, t) => e;
fe.rotr32L = mu;
const yu = (e, t, n) => e << n | t >>> 32 - n;
fe.rotlSH = yu;
const vu = (e, t, n) => t << n | e >>> 32 - n;
fe.rotlSL = vu;
const bu = (e, t, n) => t << n - 32 | e >>> 64 - n;
fe.rotlBH = bu;
const wu = (e, t, n) => e << n - 32 | t >>> 64 - n;
function Eu(e, t, n, r) {
    const i = (t >>> 0) + (r >>> 0);
    return {
        h: e + n + (i / 2 ** 32 | 0) | 0,
        l: 0 | i
    }
}
fe.rotlBL = wu;
const Cu = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0);
fe.add3L = Cu;
const _u = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0;
fe.add3H = _u;
const Su = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0);
fe.add4L = Su;
const ku = (e, t, n, r, i) => t + n + r + i + (e / 2 ** 32 | 0) | 0;
fe.add4H = ku;
const xu = (e, t, n, r, i) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (i >>> 0);
fe.add5L = xu;
const Mu = (e, t, n, r, i, o) => t + n + r + i + o + (e / 2 ** 32 | 0) | 0;
fe.add5H = Mu;
const yh = {
    fromBig: Bs,
    split: au,
    toBig: cu,
    shrSH: lu,
    shrSL: uu,
    rotrSH: du,
    rotrSL: fu,
    rotrBH: hu,
    rotrBL: pu,
    rotr32H: gu,
    rotr32L: mu,
    rotlSH: yu,
    rotlSL: vu,
    rotlBH: bu,
    rotlBL: wu,
    add: Eu,
    add3L: Cu,
    add3H: _u,
    add4L: Su,
    add4H: ku,
    add5H: Mu,
    add5L: xu
};
fe.default = yh,
Object.defineProperty(Pe, "__esModule", {
    value: !0
}),
Pe.sha384 = Pe.sha512_256 = Pe.sha512_224 = Pe.sha512 = Pe.SHA384 = Pe.SHA512_256 = Pe.SHA512_224 = Pe.SHA512 = void 0;
const vh = Ut
  , he = fe
  , Wr = Vt
  , [bh,wh] = he.default.split(["0x428a2f98d728ae22", "0x7137449123ef65cd", "0xb5c0fbcfec4d3b2f", "0xe9b5dba58189dbbc", "0x3956c25bf348b538", "0x59f111f1b605d019", "0x923f82a4af194f9b", "0xab1c5ed5da6d8118", "0xd807aa98a3030242", "0x12835b0145706fbe", "0x243185be4ee4b28c", "0x550c7dc3d5ffb4e2", "0x72be5d74f27b896f", "0x80deb1fe3b1696b1", "0x9bdc06a725c71235", "0xc19bf174cf692694", "0xe49b69c19ef14ad2", "0xefbe4786384f25e3", "0x0fc19dc68b8cd5b5", "0x240ca1cc77ac9c65", "0x2de92c6f592b0275", "0x4a7484aa6ea6e483", "0x5cb0a9dcbd41fbd4", "0x76f988da831153b5", "0x983e5152ee66dfab", "0xa831c66d2db43210", "0xb00327c898fb213f", "0xbf597fc7beef0ee4", "0xc6e00bf33da88fc2", "0xd5a79147930aa725", "0x06ca6351e003826f", "0x142929670a0e6e70", "0x27b70a8546d22ffc", "0x2e1b21385c26c926", "0x4d2c6dfc5ac42aed", "0x53380d139d95b3df", "0x650a73548baf63de", "0x766a0abb3c77b2a8", "0x81c2c92e47edaee6", "0x92722c851482353b", "0xa2bfe8a14cf10364", "0xa81a664bbc423001", "0xc24b8b70d0f89791", "0xc76c51a30654be30", "0xd192e819d6ef5218", "0xd69906245565a910", "0xf40e35855771202a", "0x106aa07032bbd1b8", "0x19a4c116b8d2d0c8", "0x1e376c085141ab53", "0x2748774cdf8eeb99", "0x34b0bcb5e19b48a8", "0x391c0cb3c5c95a63", "0x4ed8aa4ae3418acb", "0x5b9cca4f7763e373", "0x682e6ff3d6b2b8a3", "0x748f82ee5defb2fc", "0x78a5636f43172f60", "0x84c87814a1f0ab72", "0x8cc702081a6439ec", "0x90befffa23631e28", "0xa4506cebde82bde9", "0xbef9a3f7b2c67915", "0xc67178f2e372532b", "0xca273eceea26619c", "0xd186b8c721c0c207", "0xeada7dd6cde0eb1e", "0xf57d4f7fee6ed178", "0x06f067aa72176fba", "0x0a637dc5a2c898a6", "0x113f9804bef90dae", "0x1b710b35131c471b", "0x28db77f523047d84", "0x32caab7b40c72493", "0x3c9ebe0a15c9bebc", "0x431d67c49c100d4c", "0x4cc5d4becb3e42b6", "0x597f299cfc657e2a", "0x5fcb6fab3ad6faec", "0x6c44198c4a475817"].map(e => BigInt(e)))
  , Wt = new Uint32Array(80)
  , Gt = new Uint32Array(80);
class Nr extends vh.HashMD {
    constructor() {
        super(128, 64, 16, !1),
        this.Ah = 1779033703,
        this.Al = -205731576,
        this.Bh = -1150833019,
        this.Bl = -2067093701,
        this.Ch = 1013904242,
        this.Cl = -23791573,
        this.Dh = -1521486534,
        this.Dl = 1595750129,
        this.Eh = 1359893119,
        this.El = -1377402159,
        this.Fh = -1694144372,
        this.Fl = 725511199,
        this.Gh = 528734635,
        this.Gl = -79577749,
        this.Hh = 1541459225,
        this.Hl = 327033209
    }
    get() {
        const {Ah: t, Al: n, Bh: r, Bl: i, Ch: o, Cl: c, Dh: s, Dl: a, Eh: l, El: u, Fh: d, Fl: f, Gh: h, Gl: g, Hh: m, Hl: w} = this;
        return [t, n, r, i, o, c, s, a, l, u, d, f, h, g, m, w]
    }
    set(t, n, r, i, o, c, s, a, l, u, d, f, h, g, m, w) {
        this.Ah = 0 | t,
        this.Al = 0 | n,
        this.Bh = 0 | r,
        this.Bl = 0 | i,
        this.Ch = 0 | o,
        this.Cl = 0 | c,
        this.Dh = 0 | s,
        this.Dl = 0 | a,
        this.Eh = 0 | l,
        this.El = 0 | u,
        this.Fh = 0 | d,
        this.Fl = 0 | f,
        this.Gh = 0 | h,
        this.Gl = 0 | g,
        this.Hh = 0 | m,
        this.Hl = 0 | w
    }
    process(t, n) {
        for (let C = 0; C < 16; C++,
        n += 4)
            Wt[C] = t.getUint32(n),
            Gt[C] = t.getUint32(n += 4);
        for (let C = 16; C < 80; C++) {
            const R = 0 | Wt[C - 15]
              , N = 0 | Gt[C - 15]
              , U = he.default.rotrSH(R, N, 1) ^ he.default.rotrSH(R, N, 8) ^ he.default.shrSH(R, N, 7)
              , W = he.default.rotrSL(R, N, 1) ^ he.default.rotrSL(R, N, 8) ^ he.default.shrSL(R, N, 7)
              , V = 0 | Wt[C - 2]
              , H = 0 | Gt[C - 2]
              , K = he.default.rotrSH(V, H, 19) ^ he.default.rotrBH(V, H, 61) ^ he.default.shrSH(V, H, 6)
              , Z = he.default.rotrSL(V, H, 19) ^ he.default.rotrBL(V, H, 61) ^ he.default.shrSL(V, H, 6)
              , j = he.default.add4L(W, Z, Gt[C - 7], Gt[C - 16])
              , D = he.default.add4H(j, U, K, Wt[C - 7], Wt[C - 16]);
            Wt[C] = 0 | D,
            Gt[C] = 0 | j
        }
        let {Ah: r, Al: i, Bh: o, Bl: c, Ch: s, Cl: a, Dh: l, Dl: u, Eh: d, El: f, Fh: h, Fl: g, Gh: m, Gl: w, Hh: p, Hl: k} = this;
        for (let C = 0; C < 80; C++) {
            const R = he.default.rotrSH(d, f, 14) ^ he.default.rotrSH(d, f, 18) ^ he.default.rotrBH(d, f, 41)
              , N = he.default.rotrSL(d, f, 14) ^ he.default.rotrSL(d, f, 18) ^ he.default.rotrBL(d, f, 41)
              , U = d & h ^ ~d & m
              , W = f & g ^ ~f & w
              , V = he.default.add5L(k, N, W, wh[C], Gt[C])
              , H = he.default.add5H(V, p, R, U, bh[C], Wt[C])
              , K = 0 | V
              , Z = he.default.rotrSH(r, i, 28) ^ he.default.rotrBH(r, i, 34) ^ he.default.rotrBH(r, i, 39)
              , j = he.default.rotrSL(r, i, 28) ^ he.default.rotrBL(r, i, 34) ^ he.default.rotrBL(r, i, 39)
              , D = r & o ^ r & s ^ o & s
              , T = i & c ^ i & a ^ c & a;
            p = 0 | m,
            k = 0 | w,
            m = 0 | h,
            w = 0 | g,
            h = 0 | d,
            g = 0 | f,
            {h: d, l: f} = he.default.add(0 | l, 0 | u, 0 | H, 0 | K),
            l = 0 | s,
            u = 0 | a,
            s = 0 | o,
            a = 0 | c,
            o = 0 | r,
            c = 0 | i;
            const _ = he.default.add3L(K, j, T);
            r = he.default.add3H(_, H, Z, D),
            i = 0 | _
        }
        ({h: r, l: i} = he.default.add(0 | this.Ah, 0 | this.Al, 0 | r, 0 | i)),
        {h: o, l: c} = he.default.add(0 | this.Bh, 0 | this.Bl, 0 | o, 0 | c),
        {h: s, l: a} = he.default.add(0 | this.Ch, 0 | this.Cl, 0 | s, 0 | a),
        {h: l, l: u} = he.default.add(0 | this.Dh, 0 | this.Dl, 0 | l, 0 | u),
        {h: d, l: f} = he.default.add(0 | this.Eh, 0 | this.El, 0 | d, 0 | f),
        {h, l: g} = he.default.add(0 | this.Fh, 0 | this.Fl, 0 | h, 0 | g),
        {h: m, l: w} = he.default.add(0 | this.Gh, 0 | this.Gl, 0 | m, 0 | w),
        {h: p, l: k} = he.default.add(0 | this.Hh, 0 | this.Hl, 0 | p, 0 | k),
        this.set(r, i, o, c, s, a, l, u, d, f, h, g, m, w, p, k)
    }
    roundClean() {
        Wt.fill(0),
        Gt.fill(0)
    }
    destroy() {
        this.buffer.fill(0),
        this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)
    }
}
Pe.SHA512 = Nr;
class Au extends Nr {
    constructor() {
        super(),
        this.Ah = -1942145080,
        this.Al = 424955298,
        this.Bh = 1944164710,
        this.Bl = -1982016298,
        this.Ch = 502970286,
        this.Cl = 855612546,
        this.Dh = 1738396948,
        this.Dl = 1479516111,
        this.Eh = 258812777,
        this.El = 2077511080,
        this.Fh = 2011393907,
        this.Fl = 79989058,
        this.Gh = 1067287976,
        this.Gl = 1780299464,
        this.Hh = 286451373,
        this.Hl = -1848208735,
        this.outputLen = 28
    }
}
Pe.SHA512_224 = Au;
class Lu extends Nr {
    constructor() {
        super(),
        this.Ah = 573645204,
        this.Al = -64227540,
        this.Bh = -1621794909,
        this.Bl = -934517566,
        this.Ch = 596883563,
        this.Cl = 1867755857,
        this.Dh = -1774684391,
        this.Dl = 1497426621,
        this.Eh = -1775747358,
        this.El = -1467023389,
        this.Fh = -1101128155,
        this.Fl = 1401305490,
        this.Gh = 721525244,
        this.Gl = 746961066,
        this.Hh = 246885852,
        this.Hl = -2117784414,
        this.outputLen = 32
    }
}
Pe.SHA512_256 = Lu;
class Ma extends Nr {
    constructor() {
        super(),
        this.Ah = -876896931,
        this.Al = -1056596264,
        this.Bh = 1654270250,
        this.Bl = 914150663,
        this.Ch = -1856437926,
        this.Cl = 812702999,
        this.Dh = 355462360,
        this.Dl = -150054599,
        this.Eh = 1731405415,
        this.El = -4191439,
        this.Fh = -1900787065,
        this.Fl = 1750603025,
        this.Gh = -619958771,
        this.Gl = 1694076839,
        this.Hh = 1203062813,
        this.Hl = -1090891868,
        this.outputLen = 48
    }
}
Pe.SHA384 = Ma,
Pe.sha512 = (0,
Wr.wrapConstructor)( () => new Nr),
Pe.sha512_224 = (0,
Wr.wrapConstructor)( () => new Au),
Pe.sha512_256 = (0,
Wr.wrapConstructor)( () => new Lu),
Pe.sha384 = (0,
Wr.wrapConstructor)( () => new Ma);
var ns = {}
  , $n = {}
  , _e = {}
  , pe = {};
Object.defineProperty(pe, "__esModule", {
    value: !0
}),
pe.notImplemented = pe.bitMask = void 0,
pe.isBytes = Li,
pe.abytes = Ti,
pe.abool = function(e, t) {
    if (typeof t != "boolean")
        throw new Error(`${e} must be valid boolean, got "${t}".`)
}
,
pe.bytesToHex = mo,
pe.numberToHexUnpadded = Aa,
pe.hexToNumber = yo,
pe.hexToBytes = li,
pe.bytesToNumberBE = function(e) {
    return yo(mo(e))
}
,
pe.bytesToNumberLE = function(e) {
    return Ti(e),
    yo(mo(Uint8Array.from(e).reverse()))
}
,
pe.numberToBytesBE = Ta,
pe.numberToBytesLE = function(e, t) {
    return Ta(e, t).reverse()
}
,
pe.numberToVarBytesBE = function(e) {
    return li(Aa(e))
}
,
pe.ensureBytes = function(e, t, n) {
    let r;
    if (typeof t == "string")
        try {
            r = li(t)
        } catch (o) {
            throw new Error(`${e} must be valid hex string, got "${t}". Cause: ${o}`)
        }
    else {
        if (!Li(t))
            throw new Error(`${e} must be hex string or Uint8Array`);
        r = Uint8Array.from(t)
    }
    const i = r.length;
    if (typeof n == "number" && i !== n)
        throw new Error(`${e} expected ${n} bytes, got ${i}`);
    return r
}
,
pe.concatBytes = Ra,
pe.equalBytes = function(e, t) {
    if (e.length !== t.length)
        return !1;
    let n = 0;
    for (let r = 0; r < e.length; r++)
        n |= e[r] ^ t[r];
    return n === 0
}
,
pe.utf8ToBytes = function(e) {
    if (typeof e != "string")
        throw new Error("utf8ToBytes expected string, got " + typeof e);
    return new Uint8Array(new TextEncoder().encode(e))
}
,
pe.inRange = Pa,
pe.aInRange = function(e, t, n, r) {
    if (!Pa(t, n, r))
        throw new Error(`expected valid ${e}: ${n} <= n < ${r}, got ${typeof t} ${t}`)
}
,
pe.bitLen = function(e) {
    let t;
    for (t = 0; e > rs; e >>= ci,
    t += 1)
        ;
    return t
}
,
pe.bitGet = function(e, t) {
    return e >> BigInt(t) & ci
}
,
pe.bitSet = function(e, t, n) {
    return e | (n ? ci : rs) << BigInt(t)
}
,
pe.createHmacDrbg = function(e, t, n) {
    if (typeof e != "number" || e < 2)
        throw new Error("hashLen must be a number");
    if (typeof t != "number" || t < 2)
        throw new Error("qByteLen must be a number");
    if (typeof n != "function")
        throw new Error("hmacFn must be a function");
    let r = bo(e)
      , i = bo(e)
      , o = 0;
    const c = () => {
        r.fill(1),
        i.fill(0),
        o = 0
    }
      , s = (...u) => n(i, r, ...u)
      , a = (u=bo()) => {
        i = s(Oa([0]), u),
        r = s(),
        u.length !== 0 && (i = s(Oa([1]), u),
        r = s())
    }
      , l = () => {
        if (o++ >= 1e3)
            throw new Error("drbg: tried 1000 values");
        let u = 0;
        const d = [];
        for (; u < t; ) {
            r = s();
            const f = r.slice();
            d.push(f),
            u += r.length
        }
        return Ra(...d)
    }
    ;
    return (u, d) => {
        let f;
        for (c(),
        a(u); !(f = d(l())); )
            a();
        return c(),
        f
    }
}
,
pe.validateObject = function(e, t, n={}) {
    const r = (i, o, c) => {
        const s = _h[o];
        if (typeof s != "function")
            throw new Error(`Invalid validator "${o}", expected function`);
        const a = e[i];
        if (!(c && a === void 0 || s(a, e)))
            throw new Error(`Invalid param ${String(i)}=${a} (${typeof a}), expected ${o}`)
    }
    ;
    for (const [i,o] of Object.entries(t))
        r(i, o, !1);
    for (const [i,o] of Object.entries(n))
        r(i, o, !0);
    return e
}
,
pe.memoized = function(e) {
    const t = new WeakMap;
    return (n, ...r) => {
        const i = t.get(n);
        if (i !== void 0)
            return i;
        const o = e(n, ...r);
        return t.set(n, o),
        o
    }
}
;
const rs = BigInt(0)
  , ci = BigInt(1)
  , Eh = BigInt(2);
function Li(e) {
    return e instanceof Uint8Array || e != null && typeof e == "object" && e.constructor.name === "Uint8Array"
}
function Ti(e) {
    if (!Li(e))
        throw new Error("Uint8Array expected")
}
const Ch = Array.from({
    length: 256
}, (e, t) => t.toString(16).padStart(2, "0"));
function mo(e) {
    Ti(e);
    let t = "";
    for (let n = 0; n < e.length; n++)
        t += Ch[e[n]];
    return t
}
function Aa(e) {
    const t = e.toString(16);
    return 1 & t.length ? `0${t}` : t
}
function yo(e) {
    if (typeof e != "string")
        throw new Error("hex string expected, got " + typeof e);
    return BigInt(e === "" ? "0" : `0x${e}`)
}
const It = {
    _0: 48,
    _9: 57,
    _A: 65,
    _F: 70,
    _a: 97,
    _f: 102
};
function La(e) {
    return e >= It._0 && e <= It._9 ? e - It._0 : e >= It._A && e <= It._F ? e - (It._A - 10) : e >= It._a && e <= It._f ? e - (It._a - 10) : void 0
}
function li(e) {
    if (typeof e != "string")
        throw new Error("hex string expected, got " + typeof e);
    const t = e.length
      , n = t / 2;
    if (t % 2)
        throw new Error("padded hex string expected, got unpadded hex of length " + t);
    const r = new Uint8Array(n);
    for (let i = 0, o = 0; i < n; i++,
    o += 2) {
        const c = La(e.charCodeAt(o))
          , s = La(e.charCodeAt(o + 1));
        if (c === void 0 || s === void 0) {
            const a = e[o] + e[o + 1];
            throw new Error('hex string expected, got non-hex character "' + a + '" at index ' + o)
        }
        r[i] = 16 * c + s
    }
    return r
}
function Ta(e, t) {
    return li(e.toString(16).padStart(2 * t, "0"))
}
function Ra(...e) {
    let t = 0;
    for (let r = 0; r < e.length; r++) {
        const i = e[r];
        Ti(i),
        t += i.length
    }
    const n = new Uint8Array(t);
    for (let r = 0, i = 0; r < e.length; r++) {
        const o = e[r];
        n.set(o, i),
        i += o.length
    }
    return n
}
const vo = e => typeof e == "bigint" && rs <= e;
function Pa(e, t, n) {
    return vo(e) && vo(t) && vo(n) && t <= e && e < n
}
pe.bitMask = e => (Eh << BigInt(e - 1)) - ci;
const bo = e => new Uint8Array(e)
  , Oa = e => Uint8Array.from(e)
  , _h = {
    bigint: e => typeof e == "bigint",
    function: e => typeof e == "function",
    boolean: e => typeof e == "boolean",
    string: e => typeof e == "string",
    stringOrUint8Array: e => typeof e == "string" || Li(e),
    isSafeInteger: e => Number.isSafeInteger(e),
    array: e => Array.isArray(e),
    field: (e, t) => t.Fp.isValid(e),
    hash: e => typeof e == "function" && Number.isSafeInteger(e.outputLen)
};
pe.notImplemented = () => {
    throw new Error("not implemented")
}
,
Object.defineProperty(_e, "__esModule", {
    value: !0
}),
_e.isNegativeLE = void 0,
_e.mod = tt,
_e.pow = Tu,
_e.pow2 = function(e, t, n) {
    let r = e;
    for (; t-- > Oe; )
        r *= r,
        r %= n;
    return r
}
,
_e.invert = Gr,
_e.tonelliShanks = Ru,
_e.FpSqrt = Da,
_e.validateField = function(e) {
    const t = kh.reduce( (n, r) => (n[r] = "function",
    n), {
        ORDER: "bigint",
        MASK: "bigint",
        BYTES: "isSafeInteger",
        BITS: "isSafeInteger"
    });
    return (0,
    Qe.validateObject)(e, t)
}
,
_e.FpPow = Ba,
_e.FpInvertBatch = $a,
_e.FpDiv = function(e, t, n) {
    return e.mul(t, typeof n == "bigint" ? Gr(n, e.ORDER) : e.inv(n))
}
,
_e.FpLegendre = ja,
_e.FpIsSquare = function(e) {
    const t = ja(e.ORDER);
    return n => {
        const r = t(e, n);
        return e.eql(r, e.ZERO) || e.eql(r, e.ONE)
    }
}
,
_e.nLength = wo,
_e.Field = function(e, t, n=!1, r={}) {
    if (e <= Oe)
        throw new Error(`Expected Field ORDER > 0, got ${e}`);
    const {nBitLength: i, nByteLength: o} = wo(e, t);
    if (o > 2048)
        throw new Error("Field lengths over 2048 bytes are not supported");
    const c = Da(e)
      , s = Object.freeze({
        ORDER: e,
        BITS: i,
        BYTES: o,
        MASK: (0,
        Qe.bitMask)(i),
        ZERO: Oe,
        ONE: Se,
        create: a => tt(a, e),
        isValid: a => {
            if (typeof a != "bigint")
                throw new Error("Invalid field element: expected bigint, got " + typeof a);
            return Oe <= a && a < e
        }
        ,
        is0: a => a === Oe,
        isOdd: a => (a & Se) === Se,
        neg: a => tt(-a, e),
        eql: (a, l) => a === l,
        sqr: a => tt(a * a, e),
        add: (a, l) => tt(a + l, e),
        sub: (a, l) => tt(a - l, e),
        mul: (a, l) => tt(a * l, e),
        pow: (a, l) => Ba(s, a, l),
        div: (a, l) => tt(a * Gr(l, e), e),
        sqrN: a => a * a,
        addN: (a, l) => a + l,
        subN: (a, l) => a - l,
        mulN: (a, l) => a * l,
        inv: a => Gr(a, e),
        sqrt: r.sqrt || (a => c(s, a)),
        invertBatch: a => $a(s, a),
        cmov: (a, l, u) => u ? l : a,
        toBytes: a => n ? (0,
        Qe.numberToBytesLE)(a, o) : (0,
        Qe.numberToBytesBE)(a, o),
        fromBytes: a => {
            if (a.length !== o)
                throw new Error(`Fp.fromBytes: expected ${o}, got ${a.length}`);
            return n ? (0,
            Qe.bytesToNumberLE)(a) : (0,
            Qe.bytesToNumberBE)(a)
        }
    });
    return Object.freeze(s)
}
,
_e.FpSqrtOdd = function(e, t) {
    if (!e.isOdd)
        throw new Error("Field doesn't have isOdd");
    const n = e.sqrt(t);
    return e.isOdd(n) ? n : e.neg(n)
}
,
_e.FpSqrtEven = function(e, t) {
    if (!e.isOdd)
        throw new Error("Field doesn't have isOdd");
    const n = e.sqrt(t);
    return e.isOdd(n) ? e.neg(n) : n
}
,
_e.hashToPrivateScalar = function(e, t, n=!1) {
    e = (0,
    Qe.ensureBytes)("privateHash", e);
    const r = e.length
      , i = wo(t).nByteLength + 8;
    if (i < 24 || r < i || r > 1024)
        throw new Error(`hashToPrivateScalar: expected ${i}-1024 bytes of input, got ${r}`);
    const o = n ? (0,
    Qe.bytesToNumberLE)(e) : (0,
    Qe.bytesToNumberBE)(e);
    return tt(o, t - Se) + Se
}
,
_e.getFieldBytesLength = os,
_e.getMinHashLength = Ka,
_e.mapHashToField = function(e, t, n=!1) {
    const r = e.length
      , i = os(t)
      , o = Ka(t);
    if (r < 16 || r < o || r > 1024)
        throw new Error(`expected ${o}-1024 bytes of input, got ${r}`);
    const c = tt(n ? (0,
    Qe.bytesToNumberBE)(e) : (0,
    Qe.bytesToNumberLE)(e), t - Se) + Se;
    return n ? (0,
    Qe.numberToBytesLE)(c, i) : (0,
    Qe.numberToBytesBE)(c, i)
}
;
const Qe = pe
  , Oe = BigInt(0)
  , Se = BigInt(1)
  , cn = BigInt(2)
  , Sh = BigInt(3)
  , is = BigInt(4)
  , Ia = BigInt(5)
  , Na = BigInt(8);
function tt(e, t) {
    const n = e % t;
    return n >= Oe ? n : t + n
}
function Tu(e, t, n) {
    if (n <= Oe || t < Oe)
        throw new Error("Expected power/modulo > 0");
    if (n === Se)
        return Oe;
    let r = Se;
    for (; t > Oe; )
        t & Se && (r = r * e % n),
        e = e * e % n,
        t >>= Se;
    return r
}
function Gr(e, t) {
    if (e === Oe || t <= Oe)
        throw new Error(`invert: expected positive integers, got n=${e} mod=${t}`);
    let n = tt(e, t)
      , r = t
      , i = Oe
      , o = Se;
    for (; n !== Oe; ) {
        const c = r % n
          , s = i - o * (r / n);
        r = n,
        n = c,
        i = o,
        o = s
    }
    if (r !== Se)
        throw new Error("invert: does not exist");
    return tt(i, t)
}
function Ru(e) {
    const t = (e - Se) / cn;
    let n, r, i;
    for (n = e - Se,
    r = 0; n % cn === Oe; n /= cn,
    r++)
        ;
    for (i = cn; i < e && Tu(i, t, e) !== e - Se; i++)
        ;
    if (r === 1) {
        const c = (e + Se) / is;
        return function(s, a) {
            const l = s.pow(a, c);
            if (!s.eql(s.sqr(l), a))
                throw new Error("Cannot find square root");
            return l
        }
    }
    const o = (n + Se) / cn;
    return function(c, s) {
        if (c.pow(s, t) === c.neg(c.ONE))
            throw new Error("Cannot find square root");
        let a = r
          , l = c.pow(c.mul(c.ONE, i), n)
          , u = c.pow(s, o)
          , d = c.pow(s, n);
        for (; !c.eql(d, c.ONE); ) {
            if (c.eql(d, c.ZERO))
                return c.ZERO;
            let f = 1;
            for (let g = c.sqr(d); f < a && !c.eql(g, c.ONE); f++)
                g = c.sqr(g);
            const h = c.pow(l, Se << BigInt(a - f - 1));
            l = c.sqr(h),
            u = c.mul(u, h),
            d = c.mul(d, l),
            a = f
        }
        return u
    }
}
function Da(e) {
    if (e % is === Sh) {
        const t = (e + Se) / is;
        return function(n, r) {
            const i = n.pow(r, t);
            if (!n.eql(n.sqr(i), r))
                throw new Error("Cannot find square root");
            return i
        }
    }
    if (e % Na === Ia) {
        const t = (e - Ia) / Na;
        return function(n, r) {
            const i = n.mul(r, cn)
              , o = n.pow(i, t)
              , c = n.mul(r, o)
              , s = n.mul(n.mul(c, cn), o)
              , a = n.mul(c, n.sub(s, n.ONE));
            if (!n.eql(n.sqr(a), r))
                throw new Error("Cannot find square root");
            return a
        }
    }
    return Ru(e)
}
BigInt(9),
BigInt(16);
_e.isNegativeLE = (e, t) => (tt(e, t) & Se) === Se;
const kh = ["create", "isValid", "is0", "neg", "inv", "sqrt", "sqr", "eql", "add", "sub", "mul", "pow", "div", "addN", "subN", "mulN", "sqrN"];
function Ba(e, t, n) {
    if (n < Oe)
        throw new Error("Expected power > 0");
    if (n === Oe)
        return e.ONE;
    if (n === Se)
        return t;
    let r = e.ONE
      , i = t;
    for (; n > Oe; )
        n & Se && (r = e.mul(r, i)),
        i = e.sqr(i),
        n >>= Se;
    return r
}
function $a(e, t) {
    const n = new Array(t.length)
      , r = t.reduce( (o, c, s) => e.is0(c) ? o : (n[s] = o,
    e.mul(o, c)), e.ONE)
      , i = e.inv(r);
    return t.reduceRight( (o, c, s) => e.is0(c) ? o : (n[s] = e.mul(o, n[s]),
    e.mul(o, c)), i),
    n
}
function ja(e) {
    const t = (e - Se) / cn;
    return (n, r) => n.pow(r, t)
}
function wo(e, t) {
    const n = t !== void 0 ? t : e.toString(2).length;
    return {
        nBitLength: n,
        nByteLength: Math.ceil(n / 8)
    }
}
function os(e) {
    if (typeof e != "bigint")
        throw new Error("field order must be bigint");
    const t = e.toString(2).length;
    return Math.ceil(t / 8)
}
function Ka(e) {
    const t = os(e);
    return t + Math.ceil(t / 2)
}
Object.defineProperty($n, "__esModule", {
    value: !0
}),
$n.wNAF = function(e, t) {
    const n = (o, c) => {
        const s = c.negate();
        return o ? s : c
    }
      , r = o => {
        if (!Number.isSafeInteger(o) || o <= 0 || o > t)
            throw new Error(`Wrong window size=${o}, should be [1..${t}]`)
    }
      , i = o => (r(o),
    {
        windows: Math.ceil(t / o) + 1,
        windowSize: 2 ** (o - 1)
    });
    return {
        constTimeNegate: n,
        unsafeLadder(o, c) {
            let s = e.ZERO
              , a = o;
            for (; c > xh; )
                c & Eo && (s = s.add(a)),
                a = a.double(),
                c >>= Eo;
            return s
        },
        precomputeWindow(o, c) {
            const {windows: s, windowSize: a} = i(c)
              , l = [];
            let u = o
              , d = u;
            for (let f = 0; f < s; f++) {
                d = u,
                l.push(d);
                for (let h = 1; h < a; h++)
                    d = d.add(u),
                    l.push(d);
                u = d.double()
            }
            return l
        },
        wNAF(o, c, s) {
            const {windows: a, windowSize: l} = i(o);
            let u = e.ZERO
              , d = e.BASE;
            const f = BigInt(2 ** o - 1)
              , h = 2 ** o
              , g = BigInt(o);
            for (let m = 0; m < a; m++) {
                const w = m * l;
                let p = Number(s & f);
                s >>= g,
                p > l && (p -= h,
                s += Eo);
                const k = w
                  , C = w + Math.abs(p) - 1
                  , R = m % 2 != 0
                  , N = p < 0;
                p === 0 ? d = d.add(n(R, c[k])) : u = u.add(n(N, c[C]))
            }
            return {
                p: u,
                f: d
            }
        },
        wNAFCached(o, c, s) {
            const a = Fa.get(o) || 1;
            let l = Co.get(o);
            return l || (l = this.precomputeWindow(o, a),
            a !== 1 && Co.set(o, s(l))),
            this.wNAF(a, l, c)
        },
        setWindowSize(o, c) {
            r(c),
            Fa.set(o, c),
            Co.delete(o)
        }
    }
}
,
$n.pippenger = function(e, t, n, r) {
    if (!Array.isArray(n) || !Array.isArray(r) || r.length !== n.length)
        throw new Error("arrays of points and scalars must have equal length");
    r.forEach( (u, d) => {
        if (!t.isValid(u))
            throw new Error(`wrong scalar at index ${d}`)
    }
    ),
    n.forEach( (u, d) => {
        if (!(u instanceof e))
            throw new Error(`wrong point at index ${d}`)
    }
    );
    const i = (0,
    Ha.bitLen)(BigInt(n.length))
      , o = i > 12 ? i - 3 : i > 4 ? i - 2 : i ? 2 : 1
      , c = (1 << o) - 1
      , s = new Array(c + 1).fill(e.ZERO)
      , a = Math.floor((t.BITS - 1) / o) * o;
    let l = e.ZERO;
    for (let u = a; u >= 0; u -= o) {
        s.fill(e.ZERO);
        for (let f = 0; f < r.length; f++) {
            const h = r[f]
              , g = Number(h >> BigInt(u) & BigInt(c));
            s[g] = s[g].add(n[f])
        }
        let d = e.ZERO;
        for (let f = s.length - 1, h = e.ZERO; f > 0; f--)
            h = h.add(s[f]),
            d = d.add(h);
        if (l = l.add(d),
        u !== 0)
            for (let f = 0; f < o; f++)
                l = l.double()
    }
    return l
}
,
$n.validateBasic = function(e) {
    return (0,
    Ua.validateField)(e.Fp),
    (0,
    Ha.validateObject)(e, {
        n: "bigint",
        h: "bigint",
        Gx: "field",
        Gy: "field"
    }, {
        nBitLength: "isSafeInteger",
        nByteLength: "isSafeInteger"
    }),
    Object.freeze({
        ...(0,
        Ua.nLength)(e.n, e.nBitLength),
        ...e,
        p: e.Fp.ORDER
    })
}
;
const Ua = _e
  , Ha = pe
  , xh = BigInt(0)
  , Eo = BigInt(1)
  , Co = new WeakMap
  , Fa = new WeakMap;
Object.defineProperty(ns, "__esModule", {
    value: !0
}),
ns.twistedEdwards = function(e) {
    const t = function(D) {
        const T = (0,
        _o.validateBasic)(D);
        return Ze.validateObject(D, {
            hash: "function",
            a: "bigint",
            d: "bigint",
            randomBytes: "function"
        }, {
            adjustScalarBytes: "function",
            domain: "function",
            uvRatio: "function",
            mapToCurve: "function"
        }),
        Object.freeze({
            ...T
        })
    }(e)
      , {Fp: n, n: r, prehash: i, hash: o, randomBytes: c, nByteLength: s, h: a} = t
      , l = Zr << BigInt(8 * s) - Ye
      , u = n.create
      , d = (0,
    za.Field)(t.n, t.nBitLength)
      , f = t.uvRatio || ( (D, T) => {
        try {
            return {
                isValid: !0,
                value: n.sqrt(D * n.inv(T))
            }
        } catch {
            return {
                isValid: !1,
                value: gt
            }
        }
    }
    )
      , h = t.adjustScalarBytes || (D => D)
      , g = t.domain || ( (D, T, _) => {
        if ((0,
        et.abool)("phflag", _),
        T.length || _)
            throw new Error("Contexts/pre-hash are not supported");
        return D
    }
    );
    function m(D, T) {
        Ze.aInRange("coordinate " + D, T, gt, l)
    }
    function w(D) {
        if (!(D instanceof C))
            throw new Error("ExtendedPoint expected")
    }
    const p = (0,
    et.memoized)( (D, T) => {
        const {ex: _, ey: P, ez: $} = D
          , y = D.is0();
        T == null && (T = y ? Mh : n.inv($));
        const E = u(_ * T)
          , M = u(P * T)
          , A = u($ * T);
        if (y)
            return {
                x: gt,
                y: Ye
            };
        if (A !== Ye)
            throw new Error("invZ was invalid");
        return {
            x: E,
            y: M
        }
    }
    )
      , k = (0,
    et.memoized)(D => {
        const {a: T, d: _} = t;
        if (D.is0())
            throw new Error("bad point: ZERO");
        const {ex: P, ey: $, ez: y, et: E} = D
          , M = u(P * P)
          , A = u($ * $)
          , b = u(y * y)
          , v = u(b * b)
          , S = u(M * T);
        if (u(b * u(S + A)) !== u(v + u(_ * u(M * A))))
            throw new Error("bad point: equation left != right (1)");
        if (u(P * $) !== u(y * E))
            throw new Error("bad point: equation left != right (2)");
        return !0
    }
    );
    class C {
        constructor(T, _, P, $) {
            this.ex = T,
            this.ey = _,
            this.ez = P,
            this.et = $,
            m("x", T),
            m("y", _),
            m("z", P),
            m("t", $),
            Object.freeze(this)
        }
        get x() {
            return this.toAffine().x
        }
        get y() {
            return this.toAffine().y
        }
        static fromAffine(T) {
            if (T instanceof C)
                throw new Error("extended point not allowed");
            const {x: _, y: P} = T || {};
            return m("x", _),
            m("y", P),
            new C(_,P,Ye,u(_ * P))
        }
        static normalizeZ(T) {
            const _ = n.invertBatch(T.map(P => P.ez));
            return T.map( (P, $) => P.toAffine(_[$])).map(C.fromAffine)
        }
        static msm(T, _) {
            return (0,
            _o.pippenger)(C, d, T, _)
        }
        _setWindowSize(T) {
            U.setWindowSize(this, T)
        }
        assertValidity() {
            k(this)
        }
        equals(T) {
            w(T);
            const {ex: _, ey: P, ez: $} = this
              , {ex: y, ey: E, ez: M} = T
              , A = u(_ * M)
              , b = u(y * $)
              , v = u(P * M)
              , S = u(E * $);
            return A === b && v === S
        }
        is0() {
            return this.equals(C.ZERO)
        }
        negate() {
            return new C(u(-this.ex),this.ey,this.ez,u(-this.et))
        }
        double() {
            const {a: T} = t
              , {ex: _, ey: P, ez: $} = this
              , y = u(_ * _)
              , E = u(P * P)
              , M = u(Zr * u($ * $))
              , A = u(T * y)
              , b = _ + P
              , v = u(u(b * b) - y - E)
              , S = A + E
              , x = S - M
              , L = A - E
              , I = u(v * x)
              , B = u(S * L)
              , F = u(v * L)
              , z = u(x * S);
            return new C(I,B,z,F)
        }
        add(T) {
            w(T);
            const {a: _, d: P} = t
              , {ex: $, ey: y, ez: E, et: M} = this
              , {ex: A, ey: b, ez: v, et: S} = T;
            if (_ === BigInt(-1)) {
                const ie = u((y - $) * (b + A))
                  , ce = u((y + $) * (b - A))
                  , ae = u(ce - ie);
                if (ae === gt)
                    return this.double();
                const ye = u(E * Zr * S)
                  , ge = u(M * Zr * v)
                  , de = ge + ye
                  , me = ce + ie
                  , ve = ge - ye
                  , Le = u(de * ae)
                  , st = u(me * ve)
                  , ao = u(de * ve)
                  , co = u(ae * me);
                return new C(Le,st,co,ao)
            }
            const x = u($ * A)
              , L = u(y * b)
              , I = u(M * P * S)
              , B = u(E * v)
              , F = u(($ + y) * (A + b) - x - L)
              , z = B - I
              , Y = B + I
              , Q = u(L - _ * x)
              , ne = u(F * z)
              , se = u(Y * Q)
              , le = u(F * Q)
              , re = u(z * Y);
            return new C(ne,se,re,le)
        }
        subtract(T) {
            return this.add(T.negate())
        }
        wNAF(T) {
            return U.wNAFCached(this, T, C.normalizeZ)
        }
        multiply(T) {
            const _ = T;
            Ze.aInRange("scalar", _, Ye, r);
            const {p: P, f: $} = this.wNAF(_);
            return C.normalizeZ([P, $])[0]
        }
        multiplyUnsafe(T) {
            const _ = T;
            return Ze.aInRange("scalar", _, gt, r),
            _ === gt ? N : this.equals(N) || _ === Ye ? this : this.equals(R) ? this.wNAF(_).p : U.unsafeLadder(this, _)
        }
        isSmallOrder() {
            return this.multiplyUnsafe(a).is0()
        }
        isTorsionFree() {
            return U.unsafeLadder(this, r).is0()
        }
        toAffine(T) {
            return p(this, T)
        }
        clearCofactor() {
            const {h: T} = t;
            return T === Ye ? this : this.multiplyUnsafe(T)
        }
        static fromHex(T, _=!1) {
            const {d: P, a: $} = t
              , y = n.BYTES;
            T = (0,
            et.ensureBytes)("pointHex", T, y),
            (0,
            et.abool)("zip215", _);
            const E = T.slice()
              , M = T[y - 1];
            E[y - 1] = -129 & M;
            const A = Ze.bytesToNumberLE(E)
              , b = _ ? l : n.ORDER;
            Ze.aInRange("pointHex.y", A, gt, b);
            const v = u(A * A)
              , S = u(v - Ye)
              , x = u(P * v - $);
            let {isValid: L, value: I} = f(S, x);
            if (!L)
                throw new Error("Point.fromHex: invalid y coordinate");
            const B = (I & Ye) === Ye
              , F = (128 & M) != 0;
            if (!_ && I === gt && F)
                throw new Error("Point.fromHex: x=0 and x_0=1");
            return F !== B && (I = u(-I)),
            C.fromAffine({
                x: I,
                y: A
            })
        }
        static fromPrivateKey(T) {
            return H(T).point
        }
        toRawBytes() {
            const {x: T, y: _} = this.toAffine()
              , P = Ze.numberToBytesLE(_, n.BYTES);
            return P[P.length - 1] |= T & Ye ? 128 : 0,
            P
        }
        toHex() {
            return Ze.bytesToHex(this.toRawBytes())
        }
    }
    C.BASE = new C(t.Gx,t.Gy,Ye,u(t.Gx * t.Gy)),
    C.ZERO = new C(gt,Ye,Ye,gt);
    const {BASE: R, ZERO: N} = C
      , U = (0,
    _o.wNAF)(C, 8 * s);
    function W(D) {
        return (0,
        za.mod)(D, r)
    }
    function V(D) {
        return W(Ze.bytesToNumberLE(D))
    }
    function H(D) {
        const T = s;
        D = (0,
        et.ensureBytes)("private key", D, T);
        const _ = (0,
        et.ensureBytes)("hashed private key", o(D), 2 * T)
          , P = h(_.slice(0, T))
          , $ = _.slice(T, 2 * T)
          , y = V(P)
          , E = R.multiply(y)
          , M = E.toRawBytes();
        return {
            head: P,
            prefix: $,
            scalar: y,
            point: E,
            pointBytes: M
        }
    }
    function K(D=new Uint8Array, ...T) {
        const _ = Ze.concatBytes(...T);
        return V(o(g(_, (0,
        et.ensureBytes)("context", D), !!i)))
    }
    const Z = Ah;
    return R._setWindowSize(8),
    {
        CURVE: t,
        getPublicKey: function(D) {
            return H(D).pointBytes
        },
        sign: function(D, T, _={}) {
            D = (0,
            et.ensureBytes)("message", D),
            i && (D = i(D));
            const {prefix: P, scalar: $, pointBytes: y} = H(T)
              , E = K(_.context, P, D)
              , M = R.multiply(E).toRawBytes()
              , A = W(E + K(_.context, M, y, D) * $);
            Ze.aInRange("signature.s", A, gt, r);
            const b = Ze.concatBytes(M, Ze.numberToBytesLE(A, n.BYTES));
            return (0,
            et.ensureBytes)("result", b, 2 * s)
        },
        verify: function(D, T, _, P=Z) {
            const {context: $, zip215: y} = P
              , E = n.BYTES;
            D = (0,
            et.ensureBytes)("signature", D, 2 * E),
            T = (0,
            et.ensureBytes)("message", T),
            y !== void 0 && (0,
            et.abool)("zip215", y),
            i && (T = i(T));
            const M = Ze.bytesToNumberLE(D.slice(E, 2 * E));
            let A, b, v;
            try {
                A = C.fromHex(_, y),
                b = C.fromHex(D.slice(0, E), y),
                v = R.multiplyUnsafe(M)
            } catch {
                return !1
            }
            if (!y && A.isSmallOrder())
                return !1;
            const S = K($, b.toRawBytes(), A.toRawBytes(), T);
            return b.add(A.multiplyUnsafe(S)).subtract(v).clearCofactor().equals(C.ZERO)
        },
        ExtendedPoint: C,
        utils: {
            getExtendedPublicKey: H,
            randomPrivateKey: () => c(n.BYTES),
            precompute: (D=8, T=C.BASE) => (T._setWindowSize(D),
            T.multiply(BigInt(3)),
            T)
        }
    }
}
;
const _o = $n
  , za = _e
  , Ze = pe
  , et = pe
  , gt = BigInt(0)
  , Ye = BigInt(1)
  , Zr = BigInt(2)
  , Mh = BigInt(8)
  , Ah = {
    zip215: !0
};
var nn = {};
Object.defineProperty(nn, "__esModule", {
    value: !0
}),
nn.expand_message_xmd = Pu,
nn.expand_message_xof = Ou,
nn.hash_to_field = So,
nn.isogenyMap = function(e, t) {
    const n = t.map(r => Array.from(r).reverse());
    return (r, i) => {
        const [o,c,s,a] = n.map(l => l.reduce( (u, d) => e.add(e.mul(u, r), d)));
        return r = e.div(o, c),
        i = e.mul(i, e.div(s, a)),
        {
            x: r,
            y: i
        }
    }
}
,
nn.createHasher = function(e, t, n) {
    if (typeof t != "function")
        throw new Error("mapToCurve() must be defined");
    return {
        hashToCurve(r, i) {
            const o = So(r, 2, {
                ...n,
                DST: n.DST,
                ...i
            })
              , c = e.fromAffine(t(o[0]))
              , s = e.fromAffine(t(o[1]))
              , a = c.add(s).clearCofactor();
            return a.assertValidity(),
            a
        },
        encodeToCurve(r, i) {
            const o = So(r, 1, {
                ...n,
                DST: n.encodeDST,
                ...i
            })
              , c = e.fromAffine(t(o[0])).clearCofactor();
            return c.assertValidity(),
            c
        },
        mapToCurve(r) {
            if (!Array.isArray(r))
                throw new Error("mapToCurve: expected array of bigints");
            for (const o of r)
                if (typeof o != "bigint")
                    throw new Error(`mapToCurve: expected array of bigints, got ${o} in array`);
            const i = e.fromAffine(t(r)).clearCofactor();
            return i.assertValidity(),
            i
        }
    }
}
;
const Lh = _e
  , je = pe
  , Th = je.bytesToNumberBE;
function rn(e, t) {
    if (Er(e),
    Er(t),
    e < 0 || e >= 1 << 8 * t)
        throw new Error(`bad I2OSP call: value=${e} length=${t}`);
    const n = Array.from({
        length: t
    }).fill(0);
    for (let r = t - 1; r >= 0; r--)
        n[r] = 255 & e,
        e >>>= 8;
    return new Uint8Array(n)
}
function Rh(e, t) {
    const n = new Uint8Array(e.length);
    for (let r = 0; r < e.length; r++)
        n[r] = e[r] ^ t[r];
    return n
}
function Er(e) {
    if (!Number.isSafeInteger(e))
        throw new Error("number expected")
}
function Pu(e, t, n, r) {
    (0,
    je.abytes)(e),
    (0,
    je.abytes)(t),
    Er(n),
    t.length > 255 && (t = r((0,
    je.concatBytes)((0,
    je.utf8ToBytes)("H2C-OVERSIZE-DST-"), t)));
    const {outputLen: i, blockLen: o} = r
      , c = Math.ceil(n / i);
    if (n > 65535 || c > 255)
        throw new Error("expand_message_xmd: invalid lenInBytes");
    const s = (0,
    je.concatBytes)(t, rn(t.length, 1))
      , a = rn(0, o)
      , l = rn(n, 2)
      , u = new Array(c)
      , d = r((0,
    je.concatBytes)(a, e, l, rn(0, 1), s));
    u[0] = r((0,
    je.concatBytes)(d, rn(1, 1), s));
    for (let f = 1; f <= c; f++) {
        const h = [Rh(d, u[f - 1]), rn(f + 1, 1), s];
        u[f] = r((0,
        je.concatBytes)(...h))
    }
    return (0,
    je.concatBytes)(...u).slice(0, n)
}
function Ou(e, t, n, r, i) {
    if ((0,
    je.abytes)(e),
    (0,
    je.abytes)(t),
    Er(n),
    t.length > 255) {
        const o = Math.ceil(2 * r / 8);
        t = i.create({
            dkLen: o
        }).update((0,
        je.utf8ToBytes)("H2C-OVERSIZE-DST-")).update(t).digest()
    }
    if (n > 65535 || t.length > 255)
        throw new Error("expand_message_xof: invalid lenInBytes");
    return i.create({
        dkLen: n
    }).update(e).update(rn(n, 2)).update(t).update(rn(t.length, 1)).digest()
}
function So(e, t, n) {
    (0,
    je.validateObject)(n, {
        DST: "stringOrUint8Array",
        p: "bigint",
        m: "isSafeInteger",
        k: "isSafeInteger",
        hash: "hash"
    });
    const {p: r, k: i, m: o, hash: c, expand: s, DST: a} = n;
    (0,
    je.abytes)(e),
    Er(t);
    const l = typeof a == "string" ? (0,
    je.utf8ToBytes)(a) : a
      , u = r.toString(2).length
      , d = Math.ceil((u + i) / 8)
      , f = t * o * d;
    let h;
    if (s === "xmd")
        h = Pu(e, l, f, c);
    else if (s === "xof")
        h = Ou(e, l, f, i, c);
    else {
        if (s !== "_internal_pass")
            throw new Error('expand must be "xmd" or "xof"');
        h = e
    }
    const g = new Array(t);
    for (let m = 0; m < t; m++) {
        const w = new Array(o);
        for (let p = 0; p < o; p++) {
            const k = d * (p + m * o)
              , C = h.subarray(k, k + d);
            w[p] = (0,
            Lh.mod)(Th(C), r)
        }
        g[m] = w
    }
    return g
}
var ss = {};
Object.defineProperty(ss, "__esModule", {
    value: !0
}),
ss.montgomery = function(e) {
    const t = function(m) {
        return (0,
        Zt.validateObject)(m, {
            a: "bigint"
        }, {
            montgomeryBits: "isSafeInteger",
            nByteLength: "isSafeInteger",
            adjustScalarBytes: "function",
            domain: "function",
            powPminus2: "function",
            Gu: "bigint"
        }),
        Object.freeze({
            ...m
        })
    }(e)
      , {P: n} = t
      , r = m => (0,
    qa.mod)(m, n)
      , i = t.montgomeryBits
      , o = Math.ceil(i / 8)
      , c = t.nByteLength
      , s = t.adjustScalarBytes || (m => m)
      , a = t.powPminus2 || (m => (0,
    qa.pow)(m, n - BigInt(2), n));
    function l(m, w, p) {
        const k = r(m * (w - p));
        return [w = r(w - k), p = r(p + k)]
    }
    const u = (t.a - BigInt(2)) / BigInt(4);
    function d(m) {
        return (0,
        Zt.numberToBytesLE)(r(m), o)
    }
    function f(m, w) {
        const p = function(R) {
            const N = (0,
            Zt.ensureBytes)("u coordinate", R, o);
            return c === 32 && (N[31] &= 127),
            (0,
            Zt.bytesToNumberLE)(N)
        }(w)
          , k = function(R) {
            const N = (0,
            Zt.ensureBytes)("scalar", R)
              , U = N.length;
            if (U !== o && U !== c)
                throw new Error(`Expected ${o} or ${c} bytes, got ${U}`);
            return (0,
            Zt.bytesToNumberLE)(s(N))
        }(m)
          , C = function(R, N) {
            (0,
            Zt.aInRange)("u", R, Pn, n),
            (0,
            Zt.aInRange)("scalar", N, Pn, n);
            const U = N
              , W = R;
            let V, H = ko, K = Pn, Z = R, j = ko, D = Pn;
            for (let _ = BigInt(i - 1); _ >= Pn; _--) {
                const P = U >> _ & ko;
                D ^= P,
                V = l(D, H, Z),
                H = V[0],
                Z = V[1],
                V = l(D, K, j),
                K = V[0],
                j = V[1],
                D = P;
                const $ = H + K
                  , y = r($ * $)
                  , E = H - K
                  , M = r(E * E)
                  , A = y - M
                  , b = Z + j
                  , v = r((Z - j) * $)
                  , S = r(b * E)
                  , x = v + S
                  , L = v - S;
                Z = r(x * x),
                j = r(W * r(L * L)),
                H = r(y * M),
                K = r(A * (y + r(u * A)))
            }
            V = l(D, H, Z),
            H = V[0],
            Z = V[1],
            V = l(D, K, j),
            K = V[0],
            j = V[1];
            const T = a(K);
            return r(H * T)
        }(p, k);
        if (C === Pn)
            throw new Error("Invalid private or public key received");
        return d(C)
    }
    const h = d(t.Gu);
    function g(m) {
        return f(m, h)
    }
    return {
        scalarMult: f,
        scalarMultBase: g,
        getSharedSecret: (m, w) => f(m, w),
        getPublicKey: m => g(m),
        utils: {
            randomPrivateKey: () => t.randomBytes(t.nByteLength)
        },
        GuBytes: h
    }
}
;
const qa = _e
  , Zt = pe
  , Pn = BigInt(0)
  , ko = BigInt(1);
(function(e) {
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.hash_to_ristretto255 = e.hashToRistretto255 = e.RistrettoPoint = e.encodeToCurve = e.hashToCurve = e.edwardsToMontgomery = e.x25519 = e.ed25519ph = e.ed25519ctx = e.ed25519 = e.ED25519_TORSION_SUBGROUP = void 0,
    e.edwardsToMontgomeryPub = U,
    e.edwardsToMontgomeryPriv = function(S) {
        const x = R.hash(S.subarray(0, 32));
        return R.adjustScalarBytes(x).subarray(0, 32)
    }
    ;
    const t = Pe
      , n = Vt
      , r = ns
      , i = nn
      , o = _e
      , c = ss
      , s = pe
      , a = BigInt("57896044618658097711785492504343953926634992332820282019728792003956564819949")
      , l = BigInt("19681161376707505956807079304988542015446066515923890162744021073123829784752")
      , u = BigInt(0)
      , d = BigInt(1)
      , f = BigInt(2)
      , h = BigInt(3)
      , g = BigInt(5)
      , m = BigInt(8);
    function w(S) {
        const x = BigInt(10)
          , L = BigInt(20)
          , I = BigInt(40)
          , B = BigInt(80)
          , F = a
          , z = S * S % F * S % F
          , Y = (0,
        o.pow2)(z, f, F) * z % F
          , Q = (0,
        o.pow2)(Y, d, F) * S % F
          , ne = (0,
        o.pow2)(Q, g, F) * Q % F
          , se = (0,
        o.pow2)(ne, x, F) * ne % F
          , le = (0,
        o.pow2)(se, L, F) * se % F
          , re = (0,
        o.pow2)(le, I, F) * le % F
          , ie = (0,
        o.pow2)(re, B, F) * re % F
          , ce = (0,
        o.pow2)(ie, B, F) * re % F
          , ae = (0,
        o.pow2)(ce, x, F) * ne % F;
        return {
            pow_p_5_8: (0,
            o.pow2)(ae, f, F) * S % F,
            b2: z
        }
    }
    function p(S) {
        return S[0] &= 248,
        S[31] &= 127,
        S[31] |= 64,
        S
    }
    function k(S, x) {
        const L = a
          , I = (0,
        o.mod)(x * x * x, L)
          , B = w(S * (0,
        o.mod)(I * I * x, L)).pow_p_5_8;
        let F = (0,
        o.mod)(S * I * B, L);
        const z = (0,
        o.mod)(x * F * F, L)
          , Y = F
          , Q = (0,
        o.mod)(F * l, L)
          , ne = z === S
          , se = z === (0,
        o.mod)(-S, L)
          , le = z === (0,
        o.mod)(-S * l, L);
        return ne && (F = Y),
        (se || le) && (F = Q),
        (0,
        o.isNegativeLE)(F, L) && (F = (0,
        o.mod)(-F, L)),
        {
            isValid: ne || se,
            value: F
        }
    }
    e.ED25519_TORSION_SUBGROUP = ["0100000000000000000000000000000000000000000000000000000000000000", "c7176a703d4dd84fba3c0b760d10670f2a2053fa2c39ccc64ec7fd7792ac037a", "0000000000000000000000000000000000000000000000000000000000000080", "26e8958fc2b227b045c3f489f2ef98f0d5dfac05d3c63339b13802886d53fc05", "ecffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff7f", "26e8958fc2b227b045c3f489f2ef98f0d5dfac05d3c63339b13802886d53fc85", "0000000000000000000000000000000000000000000000000000000000000000", "c7176a703d4dd84fba3c0b760d10670f2a2053fa2c39ccc64ec7fd7792ac03fa"];
    const C = (0,
    o.Field)(a, void 0, !0)
      , R = {
        a: BigInt(-1),
        d: BigInt("37095705934669439343138083508754565189542113879843219016388785533085940283555"),
        Fp: C,
        n: BigInt("7237005577332262213973186563042994240857116359379907606001950938285454250989"),
        h: m,
        Gx: BigInt("15112221349535400772501151409588531511454012693041857206046113283949847762202"),
        Gy: BigInt("46316835694926478169428394003475163141307993866256225615783033603165251855960"),
        hash: t.sha512,
        randomBytes: n.randomBytes,
        adjustScalarBytes: p,
        uvRatio: k
    };
    function N(S, x, L) {
        if (x.length > 255)
            throw new Error("Context is too big");
        return (0,
        n.concatBytes)((0,
        n.utf8ToBytes)("SigEd25519 no Ed25519 collisions"), new Uint8Array([L ? 1 : 0, x.length]), x, S)
    }
    function U(S) {
        const {y: x} = e.ed25519.ExtendedPoint.fromHex(S)
          , L = BigInt(1);
        return C.toBytes(C.create((L + x) * C.inv(L - x)))
    }
    e.ed25519 = (0,
    r.twistedEdwards)(R),
    e.ed25519ctx = (0,
    r.twistedEdwards)({
        ...R,
        domain: N
    }),
    e.ed25519ph = (0,
    r.twistedEdwards)(Object.assign({}, R, {
        domain: N,
        prehash: t.sha512
    })),
    e.x25519 = (0,
    c.montgomery)({
        P: a,
        a: BigInt(486662),
        montgomeryBits: 255,
        nByteLength: 32,
        Gu: BigInt(9),
        powPminus2: S => {
            const x = a
              , {pow_p_5_8: L, b2: I} = w(S);
            return (0,
            o.mod)((0,
            o.pow2)(L, h, x) * I, x)
        }
        ,
        adjustScalarBytes: p,
        randomBytes: n.randomBytes
    }),
    e.edwardsToMontgomery = U;
    const W = (C.ORDER + h) / m
      , V = C.pow(f, W)
      , H = C.sqrt(C.neg(C.ONE))
      , K = (0,
    o.FpSqrtEven)(C, C.neg(BigInt(486664)));
    function Z(S) {
        const {xMn: x, xMd: L, yMn: I, yMd: B} = function(re) {
            const ie = (C.ORDER - g) / m
              , ce = BigInt(486662);
            let ae = C.sqr(re);
            ae = C.mul(ae, f);
            let ye = C.add(ae, C.ONE)
              , ge = C.neg(ce)
              , de = C.sqr(ye)
              , me = C.mul(de, ye)
              , ve = C.mul(ae, ce);
            ve = C.mul(ve, ge),
            ve = C.add(ve, de),
            ve = C.mul(ve, ge);
            let Le = C.sqr(me);
            de = C.sqr(Le),
            Le = C.mul(Le, me),
            Le = C.mul(Le, ve),
            de = C.mul(de, Le);
            let st = C.pow(de, ie);
            st = C.mul(st, Le);
            let ao = C.mul(st, H);
            de = C.sqr(st),
            de = C.mul(de, me);
            let co = C.eql(de, ve)
              , ya = C.cmov(ao, st, co)
              , Pf = C.mul(ge, ae)
              , tr = C.mul(st, re);
            tr = C.mul(tr, V);
            let Of = C.mul(tr, H)
              , If = C.mul(ve, ae);
            de = C.sqr(tr),
            de = C.mul(de, me);
            let Nf = C.eql(de, If)
              , Df = C.cmov(Of, tr, Nf);
            de = C.sqr(ya),
            de = C.mul(de, me);
            let lo = C.eql(de, ve)
              , Bf = C.cmov(Pf, ge, lo)
              , nr = C.cmov(Df, ya, lo)
              , $f = C.isOdd(nr);
            return nr = C.cmov(nr, C.neg(nr), lo !== $f),
            {
                xMn: Bf,
                xMd: ye,
                yMn: nr,
                yMd: d
            }
        }(S);
        let F = C.mul(x, B);
        F = C.mul(F, K);
        let z = C.mul(L, I)
          , Y = C.sub(x, L)
          , Q = C.add(x, L)
          , ne = C.mul(z, Q)
          , se = C.eql(ne, C.ZERO);
        F = C.cmov(F, C.ZERO, se),
        z = C.cmov(z, C.ONE, se),
        Y = C.cmov(Y, C.ONE, se),
        Q = C.cmov(Q, C.ONE, se);
        const le = C.invertBatch([z, Q]);
        return {
            x: C.mul(F, le[0]),
            y: C.mul(Y, le[1])
        }
    }
    const j = (0,
    i.createHasher)(e.ed25519.ExtendedPoint, S => Z(S[0]), {
        DST: "edwards25519_XMD:SHA-512_ELL2_RO_",
        encodeDST: "edwards25519_XMD:SHA-512_ELL2_NU_",
        p: C.ORDER,
        m: 1,
        k: 128,
        expand: "xmd",
        hash: t.sha512
    });
    function D(S) {
        if (!(S instanceof v))
            throw new Error("RistrettoPoint expected")
    }
    e.hashToCurve = j.hashToCurve,
    e.encodeToCurve = j.encodeToCurve;
    const T = l
      , _ = BigInt("25063068953384623474111414158702152701244531502492656460079210482610430750235")
      , P = BigInt("54469307008909316920995813868745141605393597292927456921205312896311721017578")
      , $ = BigInt("1159843021668779879193775521855586647937357759715417654439879720876111806838")
      , y = BigInt("40440834346308536858101042469323190826248399146238708352240133220865137265952")
      , E = S => k(d, S)
      , M = BigInt("0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff")
      , A = S => e.ed25519.CURVE.Fp.create((0,
    s.bytesToNumberLE)(S) & M);
    function b(S) {
        const {d: x} = e.ed25519.CURVE
          , L = e.ed25519.CURVE.Fp.ORDER
          , I = e.ed25519.CURVE.Fp.create
          , B = I(T * S * S)
          , F = I((B + d) * $);
        let z = BigInt(-1);
        const Y = I((z - x * B) * I(B + x));
        let {isValid: Q, value: ne} = k(F, Y)
          , se = I(ne * S);
        (0,
        o.isNegativeLE)(se, L) || (se = I(-se)),
        Q || (ne = se),
        Q || (z = B);
        const le = I(z * (B - d) * y - Y)
          , re = ne * ne
          , ie = I((ne + ne) * Y)
          , ce = I(le * _)
          , ae = I(d - re)
          , ye = I(d + re);
        return new e.ed25519.ExtendedPoint(I(ie * ye),I(ae * ce),I(ce * ye),I(ie * ae))
    }
    class v {
        constructor(x) {
            this.ep = x
        }
        static fromAffine(x) {
            return new v(e.ed25519.ExtendedPoint.fromAffine(x))
        }
        static hashToCurve(x) {
            x = (0,
            s.ensureBytes)("ristrettoHash", x, 64);
            const L = b(A(x.slice(0, 32)))
              , I = b(A(x.slice(32, 64)));
            return new v(L.add(I))
        }
        static fromHex(x) {
            x = (0,
            s.ensureBytes)("ristrettoHex", x, 32);
            const {a: L, d: I} = e.ed25519.CURVE
              , B = e.ed25519.CURVE.Fp.ORDER
              , F = e.ed25519.CURVE.Fp.create
              , z = "RistrettoPoint.fromHex: the hex is not valid encoding of RistrettoPoint"
              , Y = A(x);
            if (!(0,
            s.equalBytes)((0,
            s.numberToBytesLE)(Y, 32), x) || (0,
            o.isNegativeLE)(Y, B))
                throw new Error(z);
            const Q = F(Y * Y)
              , ne = F(d + L * Q)
              , se = F(d - L * Q)
              , le = F(ne * ne)
              , re = F(se * se)
              , ie = F(L * I * le - re)
              , {isValid: ce, value: ae} = E(F(ie * re))
              , ye = F(ae * se)
              , ge = F(ae * ye * ie);
            let de = F((Y + Y) * ye);
            (0,
            o.isNegativeLE)(de, B) && (de = F(-de));
            const me = F(ne * ge)
              , ve = F(de * me);
            if (!ce || (0,
            o.isNegativeLE)(ve, B) || me === u)
                throw new Error(z);
            return new v(new e.ed25519.ExtendedPoint(de,me,d,ve))
        }
        toRawBytes() {
            let {ex: x, ey: L, ez: I, et: B} = this.ep;
            const F = e.ed25519.CURVE.Fp.ORDER
              , z = e.ed25519.CURVE.Fp.create
              , Y = z(z(I + L) * z(I - L))
              , Q = z(x * L)
              , ne = z(Q * Q)
              , {value: se} = E(z(Y * ne))
              , le = z(se * Y)
              , re = z(se * Q)
              , ie = z(le * re * B);
            let ce;
            if ((0,
            o.isNegativeLE)(B * ie, F)) {
                let ye = z(L * T)
                  , ge = z(x * T);
                x = ye,
                L = ge,
                ce = z(le * P)
            } else
                ce = re;
            (0,
            o.isNegativeLE)(x * ie, F) && (L = z(-L));
            let ae = z((I - L) * ce);
            return (0,
            o.isNegativeLE)(ae, F) && (ae = z(-ae)),
            (0,
            s.numberToBytesLE)(ae, 32)
        }
        toHex() {
            return (0,
            s.bytesToHex)(this.toRawBytes())
        }
        toString() {
            return this.toHex()
        }
        equals(x) {
            D(x);
            const {ex: L, ey: I} = this.ep
              , {ex: B, ey: F} = x.ep
              , z = e.ed25519.CURVE.Fp.create
              , Y = z(L * F) === z(I * B)
              , Q = z(I * F) === z(L * B);
            return Y || Q
        }
        add(x) {
            return D(x),
            new v(this.ep.add(x.ep))
        }
        subtract(x) {
            return D(x),
            new v(this.ep.subtract(x.ep))
        }
        multiply(x) {
            return new v(this.ep.multiply(x))
        }
        multiplyUnsafe(x) {
            return new v(this.ep.multiplyUnsafe(x))
        }
        double() {
            return new v(this.ep.double())
        }
        negate() {
            return new v(this.ep.negate())
        }
    }
    e.RistrettoPoint = (v.BASE || (v.BASE = new v(e.ed25519.ExtendedPoint.BASE)),
    v.ZERO || (v.ZERO = new v(e.ed25519.ExtendedPoint.ZERO)),
    v),
    e.hashToRistretto255 = (S, x) => {
        const L = x.DST
          , I = typeof L == "string" ? (0,
        n.utf8ToBytes)(L) : L
          , B = (0,
        i.expand_message_xmd)(S, I, 64, t.sha512);
        return v.hashToCurve(B)
    }
    ,
    e.hash_to_ristretto255 = e.hashToRistretto255
}
)(tu);
var Iu = {}
  , Ht = {};
Object.defineProperty(Ht, "__esModule", {
    value: !0
}),
Ht.sha224 = Ht.sha256 = Ht.SHA256 = void 0;
const xo = Ut
  , lt = Vt
  , Ph = new Uint32Array([1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298])
  , Yt = new Uint32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225])
  , Jt = new Uint32Array(64);
class $s extends xo.HashMD {
    constructor() {
        super(64, 32, 8, !1),
        this.A = 0 | Yt[0],
        this.B = 0 | Yt[1],
        this.C = 0 | Yt[2],
        this.D = 0 | Yt[3],
        this.E = 0 | Yt[4],
        this.F = 0 | Yt[5],
        this.G = 0 | Yt[6],
        this.H = 0 | Yt[7]
    }
    get() {
        const {A: t, B: n, C: r, D: i, E: o, F: c, G: s, H: a} = this;
        return [t, n, r, i, o, c, s, a]
    }
    set(t, n, r, i, o, c, s, a) {
        this.A = 0 | t,
        this.B = 0 | n,
        this.C = 0 | r,
        this.D = 0 | i,
        this.E = 0 | o,
        this.F = 0 | c,
        this.G = 0 | s,
        this.H = 0 | a
    }
    process(t, n) {
        for (let d = 0; d < 16; d++,
        n += 4)
            Jt[d] = t.getUint32(n, !1);
        for (let d = 16; d < 64; d++) {
            const f = Jt[d - 15]
              , h = Jt[d - 2]
              , g = (0,
            lt.rotr)(f, 7) ^ (0,
            lt.rotr)(f, 18) ^ f >>> 3
              , m = (0,
            lt.rotr)(h, 17) ^ (0,
            lt.rotr)(h, 19) ^ h >>> 10;
            Jt[d] = m + Jt[d - 7] + g + Jt[d - 16] | 0
        }
        let {A: r, B: i, C: o, D: c, E: s, F: a, G: l, H: u} = this;
        for (let d = 0; d < 64; d++) {
            const f = u + ((0,
            lt.rotr)(s, 6) ^ (0,
            lt.rotr)(s, 11) ^ (0,
            lt.rotr)(s, 25)) + (0,
            xo.Chi)(s, a, l) + Ph[d] + Jt[d] | 0
              , h = ((0,
            lt.rotr)(r, 2) ^ (0,
            lt.rotr)(r, 13) ^ (0,
            lt.rotr)(r, 22)) + (0,
            xo.Maj)(r, i, o) | 0;
            u = l,
            l = a,
            a = s,
            s = c + f | 0,
            c = o,
            o = i,
            i = r,
            r = f + h | 0
        }
        r = r + this.A | 0,
        i = i + this.B | 0,
        o = o + this.C | 0,
        c = c + this.D | 0,
        s = s + this.E | 0,
        a = a + this.F | 0,
        l = l + this.G | 0,
        u = u + this.H | 0,
        this.set(r, i, o, c, s, a, l, u)
    }
    roundClean() {
        Jt.fill(0)
    }
    destroy() {
        this.set(0, 0, 0, 0, 0, 0, 0, 0),
        this.buffer.fill(0)
    }
}
Ht.SHA256 = $s;
class Oh extends $s {
    constructor() {
        super(),
        this.A = -1056596264,
        this.B = 914150663,
        this.C = 812702999,
        this.D = -150054599,
        this.E = -4191439,
        this.F = 1750603025,
        this.G = 1694076839,
        this.H = -1090891868,
        this.outputLen = 28
    }
}
Ht.sha256 = (0,
lt.wrapConstructor)( () => new $s),
Ht.sha224 = (0,
lt.wrapConstructor)( () => new Oh);
var ui = {}
  , js = {};
(function(e) {
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.hmac = e.HMAC = void 0;
    const t = rt
      , n = Vt;
    class r extends n.Hash {
        constructor(o, c) {
            super(),
            this.finished = !1,
            this.destroyed = !1,
            (0,
            t.hash)(o);
            const s = (0,
            n.toBytes)(c);
            if (this.iHash = o.create(),
            typeof this.iHash.update != "function")
                throw new Error("Expected instance of class which extends utils.Hash");
            this.blockLen = this.iHash.blockLen,
            this.outputLen = this.iHash.outputLen;
            const a = this.blockLen
              , l = new Uint8Array(a);
            l.set(s.length > a ? o.create().update(s).digest() : s);
            for (let u = 0; u < l.length; u++)
                l[u] ^= 54;
            this.iHash.update(l),
            this.oHash = o.create();
            for (let u = 0; u < l.length; u++)
                l[u] ^= 106;
            this.oHash.update(l),
            l.fill(0)
        }
        update(o) {
            return (0,
            t.exists)(this),
            this.iHash.update(o),
            this
        }
        digestInto(o) {
            (0,
            t.exists)(this),
            (0,
            t.bytes)(o, this.outputLen),
            this.finished = !0,
            this.iHash.digestInto(o),
            this.oHash.update(o),
            this.oHash.digestInto(o),
            this.destroy()
        }
        digest() {
            const o = new Uint8Array(this.oHash.outputLen);
            return this.digestInto(o),
            o
        }
        _cloneInto(o) {
            o || (o = Object.create(Object.getPrototypeOf(this), {}));
            const {oHash: c, iHash: s, finished: a, destroyed: l, blockLen: u, outputLen: d} = this;
            return o.finished = a,
            o.destroyed = l,
            o.blockLen = u,
            o.outputLen = d,
            o.oHash = c._cloneInto(o.oHash),
            o.iHash = s._cloneInto(o.iHash),
            o
        }
        destroy() {
            this.destroyed = !0,
            this.oHash.destroy(),
            this.iHash.destroy()
        }
    }
    e.HMAC = r,
    e.hmac = (i, o, c) => new r(i,o).update(c).digest(),
    e.hmac.create = (i, o) => new r(i,o)
}
)(js);
var Ks = {};
(function(e) {
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.DER = void 0,
    e.weierstrassPoints = h,
    e.weierstrass = function(m) {
        const w = function(S) {
            const x = (0,
            t.validateBasic)(S);
            return r.validateObject(x, {
                hash: "hash",
                hmac: "function",
                randomBytes: "function"
            }, {
                bits2int: "function",
                bits2int_modN: "function",
                lowS: "boolean"
            }),
            Object.freeze({
                lowS: !0,
                ...x
            })
        }(m)
          , {Fp: p, n: k} = w
          , C = p.BYTES + 1
          , R = 2 * p.BYTES + 1;
        function N(S) {
            return n.mod(S, k)
        }
        function U(S) {
            return n.invert(S, k)
        }
        const {ProjectivePoint: W, normPrivateKeyToScalar: V, weierstrassEquation: H, isWithinCurveOrder: K} = h({
            ...w,
            toBytes(S, x, L) {
                const I = x.toAffine()
                  , B = p.toBytes(I.x)
                  , F = r.concatBytes;
                return (0,
                i.abool)("isCompressed", L),
                L ? F(Uint8Array.from([x.hasEvenY() ? 2 : 3]), B) : F(Uint8Array.from([4]), B, p.toBytes(I.y))
            },
            fromBytes(S) {
                const x = S.length
                  , L = S[0]
                  , I = S.subarray(1);
                if (x !== C || L !== 2 && L !== 3) {
                    if (x === R && L === 4)
                        return {
                            x: p.fromBytes(I.subarray(0, p.BYTES)),
                            y: p.fromBytes(I.subarray(p.BYTES, 2 * p.BYTES))
                        };
                    throw new Error(`Point of length ${x} was invalid. Expected ${C} compressed bytes or ${R} uncompressed bytes`)
                }
                {
                    const B = r.bytesToNumberBE(I);
                    if (!r.inRange(B, l, p.ORDER))
                        throw new Error("Point is not on curve");
                    const F = H(B);
                    let z;
                    try {
                        z = p.sqrt(F)
                    } catch (Y) {
                        const Q = Y instanceof Error ? ": " + Y.message : "";
                        throw new Error("Point is not on curve" + Q)
                    }
                    return (1 & L) == 1 != ((z & l) === l) && (z = p.neg(z)),
                    {
                        x: B,
                        y: z
                    }
                }
            }
        })
          , Z = S => r.bytesToHex(r.numberToBytesBE(S, w.nByteLength));
        function j(S) {
            return S > k >> l
        }
        const D = (S, x, L) => r.bytesToNumberBE(S.slice(x, L));
        class T {
            constructor(x, L, I) {
                this.r = x,
                this.s = L,
                this.recovery = I,
                this.assertValidity()
            }
            static fromCompact(x) {
                const L = w.nByteLength;
                return x = (0,
                i.ensureBytes)("compactSignature", x, 2 * L),
                new T(D(x, 0, L),D(x, L, 2 * L))
            }
            static fromDER(x) {
                const {r: L, s: I} = e.DER.toSig((0,
                i.ensureBytes)("DER", x));
                return new T(L,I)
            }
            assertValidity() {
                r.aInRange("r", this.r, l, k),
                r.aInRange("s", this.s, l, k)
            }
            addRecoveryBit(x) {
                return new T(this.r,this.s,x)
            }
            recoverPublicKey(x) {
                const {r: L, s: I, recovery: B} = this
                  , F = y((0,
                i.ensureBytes)("msgHash", x));
                if (B == null || ![0, 1, 2, 3].includes(B))
                    throw new Error("recovery id invalid");
                const z = B === 2 || B === 3 ? L + w.n : L;
                if (z >= p.ORDER)
                    throw new Error("recovery id 2 or 3 invalid");
                const Y = (1 & B) == 0 ? "02" : "03"
                  , Q = W.fromHex(Y + Z(z))
                  , ne = U(z)
                  , se = N(-F * ne)
                  , le = N(I * ne)
                  , re = W.BASE.multiplyAndAddUnsafe(Q, se, le);
                if (!re)
                    throw new Error("point at infinify");
                return re.assertValidity(),
                re
            }
            hasHighS() {
                return j(this.s)
            }
            normalizeS() {
                return this.hasHighS() ? new T(this.r,N(-this.s),this.recovery) : this
            }
            toDERRawBytes() {
                return r.hexToBytes(this.toDERHex())
            }
            toDERHex() {
                return e.DER.hexFromSig({
                    r: this.r,
                    s: this.s
                })
            }
            toCompactRawBytes() {
                return r.hexToBytes(this.toCompactHex())
            }
            toCompactHex() {
                return Z(this.r) + Z(this.s)
            }
        }
        const _ = {
            isValidPrivateKey(S) {
                try {
                    return V(S),
                    !0
                } catch {
                    return !1
                }
            },
            normPrivateKeyToScalar: V,
            randomPrivateKey: () => {
                const S = n.getMinHashLength(w.n);
                return n.mapHashToField(w.randomBytes(S), w.n)
            }
            ,
            precompute: (S=8, x=W.BASE) => (x._setWindowSize(S),
            x.multiply(BigInt(3)),
            x)
        };
        function P(S) {
            const x = r.isBytes(S)
              , L = typeof S == "string"
              , I = (x || L) && S.length;
            return x ? I === C || I === R : L ? I === 2 * C || I === 2 * R : S instanceof W
        }
        const $ = w.bits2int || function(S) {
            const x = r.bytesToNumberBE(S)
              , L = 8 * S.length - w.nBitLength;
            return L > 0 ? x >> BigInt(L) : x
        }
          , y = w.bits2int_modN || function(S) {
            return N($(S))
        }
          , E = r.bitMask(w.nBitLength);
        function M(S) {
            return r.aInRange(`num < 2^${w.nBitLength}`, S, a, E),
            r.numberToBytesBE(S, w.nByteLength)
        }
        function A(S, x, L=b) {
            if (["recovered", "canonical"].some(ie => ie in L))
                throw new Error("sign() legacy options not supported");
            const {hash: I, randomBytes: B} = w;
            let {lowS: F, prehash: z, extraEntropy: Y} = L;
            F == null && (F = !0),
            S = (0,
            i.ensureBytes)("msgHash", S),
            o(L),
            z && (S = (0,
            i.ensureBytes)("prehashed msgHash", I(S)));
            const Q = y(S)
              , ne = V(x)
              , se = [M(ne), M(Q)];
            if (Y != null && Y !== !1) {
                const ie = Y === !0 ? B(p.BYTES) : Y;
                se.push((0,
                i.ensureBytes)("extraEntropy", ie))
            }
            const le = r.concatBytes(...se)
              , re = Q;
            return {
                seed: le,
                k2sig: function(ie) {
                    const ce = $(ie);
                    if (!K(ce))
                        return;
                    const ae = U(ce)
                      , ye = W.BASE.multiply(ce).toAffine()
                      , ge = N(ye.x);
                    if (ge === a)
                        return;
                    const de = N(ae * N(re + ge * ne));
                    if (de === a)
                        return;
                    let me = (ye.x === ge ? 0 : 2) | Number(ye.y & l)
                      , ve = de;
                    return F && j(de) && (ve = function(Le) {
                        return j(Le) ? N(-Le) : Le
                    }(de),
                    me ^= 1),
                    new T(ge,ve,me)
                }
            }
        }
        const b = {
            lowS: w.lowS,
            prehash: !1
        }
          , v = {
            lowS: w.lowS,
            prehash: !1
        };
        return W.BASE._setWindowSize(8),
        {
            CURVE: w,
            getPublicKey: function(S, x=!0) {
                return W.fromPrivateKey(S).toRawBytes(x)
            },
            getSharedSecret: function(S, x, L=!0) {
                if (P(S))
                    throw new Error("first arg must be private key");
                if (!P(x))
                    throw new Error("second arg must be public key");
                return W.fromHex(x).multiply(V(S)).toRawBytes(L)
            },
            sign: function(S, x, L=b) {
                const {seed: I, k2sig: B} = A(S, x, L)
                  , F = w;
                return r.createHmacDrbg(F.hash.outputLen, F.nByteLength, F.hmac)(I, B)
            },
            verify: function(S, x, L, I=v) {
                const B = S;
                if (x = (0,
                i.ensureBytes)("msgHash", x),
                L = (0,
                i.ensureBytes)("publicKey", L),
                "strict"in I)
                    throw new Error("options.strict was renamed to lowS");
                o(I);
                const {lowS: F, prehash: z} = I;
                let Y, Q;
                try {
                    if (typeof B == "string" || r.isBytes(B))
                        try {
                            Y = T.fromDER(B)
                        } catch (ge) {
                            if (!(ge instanceof e.DER.Err))
                                throw ge;
                            Y = T.fromCompact(B)
                        }
                    else {
                        if (typeof B != "object" || typeof B.r != "bigint" || typeof B.s != "bigint")
                            throw new Error("PARSE");
                        {
                            const {r: ge, s: de} = B;
                            Y = new T(ge,de)
                        }
                    }
                    Q = W.fromHex(L)
                } catch (ge) {
                    if (ge.message === "PARSE")
                        throw new Error("signature must be Signature instance, Uint8Array or hex string");
                    return !1
                }
                if (F && Y.hasHighS())
                    return !1;
                z && (x = w.hash(x));
                const {r: ne, s: se} = Y
                  , le = y(x)
                  , re = U(se)
                  , ie = N(le * re)
                  , ce = N(ne * re)
                  , ae = W.BASE.multiplyAndAddUnsafe(Q, ie, ce)?.toAffine();
                return ae ? N(ae.x) === ne : !1
            },
            ProjectivePoint: W,
            Signature: T,
            utils: _
        }
    }
    ,
    e.SWUFpSqrtRatio = g,
    e.mapToCurveSimpleSWU = function(m, w) {
        if (n.validateField(m),
        !m.isValid(w.A) || !m.isValid(w.B) || !m.isValid(w.Z))
            throw new Error("mapToCurveSimpleSWU: invalid opts");
        const p = g(m, w.Z);
        if (!m.isOdd)
            throw new Error("Fp.isOdd is not implemented!");
        return k => {
            let C, R, N, U, W, V, H, K;
            C = m.sqr(k),
            C = m.mul(C, w.Z),
            R = m.sqr(C),
            R = m.add(R, C),
            N = m.add(R, m.ONE),
            N = m.mul(N, w.B),
            U = m.cmov(w.Z, m.neg(R), !m.eql(R, m.ZERO)),
            U = m.mul(U, w.A),
            R = m.sqr(N),
            V = m.sqr(U),
            W = m.mul(V, w.A),
            R = m.add(R, W),
            R = m.mul(R, N),
            V = m.mul(V, U),
            W = m.mul(V, w.B),
            R = m.add(R, W),
            H = m.mul(C, N);
            const {isValid: Z, value: j} = p(R, V);
            K = m.mul(C, k),
            K = m.mul(K, j),
            H = m.cmov(H, N, Z),
            K = m.cmov(K, j, Z);
            const D = m.isOdd(k) === m.isOdd(K);
            return K = m.cmov(m.neg(K), K, D),
            H = m.div(H, U),
            {
                x: H,
                y: K
            }
        }
    }
    ;
    const t = $n
      , n = _e
      , r = pe
      , i = pe;
    function o(m) {
        m.lowS !== void 0 && (0,
        i.abool)("lowS", m.lowS),
        m.prehash !== void 0 && (0,
        i.abool)("prehash", m.prehash)
    }
    const {bytesToNumberBE: c, hexToBytes: s} = r;
    e.DER = {
        Err: class extends Error {
            constructor(m="") {
                super(m)
            }
        }
        ,
        _tlv: {
            encode: (m, w) => {
                const {Err: p} = e.DER;
                if (m < 0 || m > 256)
                    throw new p("tlv.encode: wrong tag");
                if (1 & w.length)
                    throw new p("tlv.encode: unpadded data");
                const k = w.length / 2
                  , C = r.numberToHexUnpadded(k);
                if (C.length / 2 & 128)
                    throw new p("tlv.encode: long form length too big");
                const R = k > 127 ? r.numberToHexUnpadded(C.length / 2 | 128) : "";
                return `${r.numberToHexUnpadded(m)}${R}${C}${w}`
            }
            ,
            decode(m, w) {
                const {Err: p} = e.DER;
                let k = 0;
                if (m < 0 || m > 256)
                    throw new p("tlv.encode: wrong tag");
                if (w.length < 2 || w[k++] !== m)
                    throw new p("tlv.decode: wrong tlv");
                const C = w[k++];
                let R = 0;
                if (128 & C) {
                    const U = 127 & C;
                    if (!U)
                        throw new p("tlv.decode(long): indefinite length not supported");
                    if (U > 4)
                        throw new p("tlv.decode(long): byte length is too big");
                    const W = w.subarray(k, k + U);
                    if (W.length !== U)
                        throw new p("tlv.decode: length bytes not complete");
                    if (W[0] === 0)
                        throw new p("tlv.decode(long): zero leftmost byte");
                    for (const V of W)
                        R = R << 8 | V;
                    if (k += U,
                    R < 128)
                        throw new p("tlv.decode(long): not minimal encoding")
                } else
                    R = C;
                const N = w.subarray(k, k + R);
                if (N.length !== R)
                    throw new p("tlv.decode: wrong value length");
                return {
                    v: N,
                    l: w.subarray(k + R)
                }
            }
        },
        _int: {
            encode(m) {
                const {Err: w} = e.DER;
                if (m < a)
                    throw new w("integer: negative integers are not allowed");
                let p = r.numberToHexUnpadded(m);
                if (8 & Number.parseInt(p[0], 16) && (p = "00" + p),
                1 & p.length)
                    throw new w("unexpected assertion");
                return p
            },
            decode(m) {
                const {Err: w} = e.DER;
                if (128 & m[0])
                    throw new w("Invalid signature integer: negative");
                if (m[0] === 0 && !(128 & m[1]))
                    throw new w("Invalid signature integer: unnecessary leading zero");
                return c(m)
            }
        },
        toSig(m) {
            const {Err: w, _int: p, _tlv: k} = e.DER
              , C = typeof m == "string" ? s(m) : m;
            r.abytes(C);
            const {v: R, l: N} = k.decode(48, C);
            if (N.length)
                throw new w("Invalid signature: left bytes after parsing");
            const {v: U, l: W} = k.decode(2, R)
              , {v: V, l: H} = k.decode(2, W);
            if (H.length)
                throw new w("Invalid signature: left bytes after parsing");
            return {
                r: p.decode(U),
                s: p.decode(V)
            }
        },
        hexFromSig(m) {
            const {_tlv: w, _int: p} = e.DER
              , k = `${w.encode(2, p.encode(m.r))}${w.encode(2, p.encode(m.s))}`;
            return w.encode(48, k)
        }
    };
    const a = BigInt(0)
      , l = BigInt(1)
      , u = BigInt(2)
      , d = BigInt(3)
      , f = BigInt(4);
    function h(m) {
        const w = function(D) {
            const T = (0,
            t.validateBasic)(D);
            r.validateObject(T, {
                a: "field",
                b: "field"
            }, {
                allowedPrivateKeyLengths: "array",
                wrapPrivateKey: "boolean",
                isTorsionFree: "function",
                clearCofactor: "function",
                allowInfinityPoint: "boolean",
                fromBytes: "function",
                toBytes: "function"
            });
            const {endo: _, Fp: P, a: $} = T;
            if (_) {
                if (!P.eql($, P.ZERO))
                    throw new Error("Endomorphism can only be defined for Koblitz curves that have a=0");
                if (typeof _ != "object" || typeof _.beta != "bigint" || typeof _.splitScalar != "function")
                    throw new Error("Expected endomorphism with beta: bigint and splitScalar: function")
            }
            return Object.freeze({
                ...T
            })
        }(m)
          , {Fp: p} = w
          , k = n.Field(w.n, w.nBitLength)
          , C = w.toBytes || ( (D, T, _) => {
            const P = T.toAffine();
            return r.concatBytes(Uint8Array.from([4]), p.toBytes(P.x), p.toBytes(P.y))
        }
        )
          , R = w.fromBytes || (D => {
            const T = D.subarray(1);
            return {
                x: p.fromBytes(T.subarray(0, p.BYTES)),
                y: p.fromBytes(T.subarray(p.BYTES, 2 * p.BYTES))
            }
        }
        );
        function N(D) {
            const {a: T, b: _} = w
              , P = p.sqr(D)
              , $ = p.mul(P, D);
            return p.add(p.add($, p.mul(D, T)), _)
        }
        if (!p.eql(p.sqr(w.Gy), N(w.Gx)))
            throw new Error("bad generator point: equation left != right");
        function U(D) {
            const {allowedPrivateKeyLengths: T, nByteLength: _, wrapPrivateKey: P, n: $} = w;
            if (T && typeof D != "bigint") {
                if (r.isBytes(D) && (D = r.bytesToHex(D)),
                typeof D != "string" || !T.includes(D.length))
                    throw new Error("Invalid key");
                D = D.padStart(2 * _, "0")
            }
            let y;
            try {
                y = typeof D == "bigint" ? D : r.bytesToNumberBE((0,
                i.ensureBytes)("private key", D, _))
            } catch {
                throw new Error(`private key must be ${_} bytes, hex or bigint, not ${typeof D}`)
            }
            return P && (y = n.mod(y, $)),
            r.aInRange("private key", y, l, $),
            y
        }
        function W(D) {
            if (!(D instanceof K))
                throw new Error("ProjectivePoint expected")
        }
        const V = (0,
        i.memoized)( (D, T) => {
            const {px: _, py: P, pz: $} = D;
            if (p.eql($, p.ONE))
                return {
                    x: _,
                    y: P
                };
            const y = D.is0();
            T == null && (T = y ? p.ONE : p.inv($));
            const E = p.mul(_, T)
              , M = p.mul(P, T)
              , A = p.mul($, T);
            if (y)
                return {
                    x: p.ZERO,
                    y: p.ZERO
                };
            if (!p.eql(A, p.ONE))
                throw new Error("invZ was invalid");
            return {
                x: E,
                y: M
            }
        }
        )
          , H = (0,
        i.memoized)(D => {
            if (D.is0()) {
                if (w.allowInfinityPoint && !p.is0(D.py))
                    return;
                throw new Error("bad point: ZERO")
            }
            const {x: T, y: _} = D.toAffine();
            if (!p.isValid(T) || !p.isValid(_))
                throw new Error("bad point: x or y not FE");
            const P = p.sqr(_)
              , $ = N(T);
            if (!p.eql(P, $))
                throw new Error("bad point: equation left != right");
            if (!D.isTorsionFree())
                throw new Error("bad point: not in prime-order subgroup");
            return !0
        }
        );
        class K {
            constructor(T, _, P) {
                if (this.px = T,
                this.py = _,
                this.pz = P,
                T == null || !p.isValid(T))
                    throw new Error("x required");
                if (_ == null || !p.isValid(_))
                    throw new Error("y required");
                if (P == null || !p.isValid(P))
                    throw new Error("z required");
                Object.freeze(this)
            }
            static fromAffine(T) {
                const {x: _, y: P} = T || {};
                if (!T || !p.isValid(_) || !p.isValid(P))
                    throw new Error("invalid affine point");
                if (T instanceof K)
                    throw new Error("projective point not allowed");
                const $ = y => p.eql(y, p.ZERO);
                return $(_) && $(P) ? K.ZERO : new K(_,P,p.ONE)
            }
            get x() {
                return this.toAffine().x
            }
            get y() {
                return this.toAffine().y
            }
            static normalizeZ(T) {
                const _ = p.invertBatch(T.map(P => P.pz));
                return T.map( (P, $) => P.toAffine(_[$])).map(K.fromAffine)
            }
            static fromHex(T) {
                const _ = K.fromAffine(R((0,
                i.ensureBytes)("pointHex", T)));
                return _.assertValidity(),
                _
            }
            static fromPrivateKey(T) {
                return K.BASE.multiply(U(T))
            }
            static msm(T, _) {
                return (0,
                t.pippenger)(K, k, T, _)
            }
            _setWindowSize(T) {
                j.setWindowSize(this, T)
            }
            assertValidity() {
                H(this)
            }
            hasEvenY() {
                const {y: T} = this.toAffine();
                if (p.isOdd)
                    return !p.isOdd(T);
                throw new Error("Field doesn't support isOdd")
            }
            equals(T) {
                W(T);
                const {px: _, py: P, pz: $} = this
                  , {px: y, py: E, pz: M} = T
                  , A = p.eql(p.mul(_, M), p.mul(y, $))
                  , b = p.eql(p.mul(P, M), p.mul(E, $));
                return A && b
            }
            negate() {
                return new K(this.px,p.neg(this.py),this.pz)
            }
            double() {
                const {a: T, b: _} = w
                  , P = p.mul(_, d)
                  , {px: $, py: y, pz: E} = this;
                let M = p.ZERO
                  , A = p.ZERO
                  , b = p.ZERO
                  , v = p.mul($, $)
                  , S = p.mul(y, y)
                  , x = p.mul(E, E)
                  , L = p.mul($, y);
                return L = p.add(L, L),
                b = p.mul($, E),
                b = p.add(b, b),
                M = p.mul(T, b),
                A = p.mul(P, x),
                A = p.add(M, A),
                M = p.sub(S, A),
                A = p.add(S, A),
                A = p.mul(M, A),
                M = p.mul(L, M),
                b = p.mul(P, b),
                x = p.mul(T, x),
                L = p.sub(v, x),
                L = p.mul(T, L),
                L = p.add(L, b),
                b = p.add(v, v),
                v = p.add(b, v),
                v = p.add(v, x),
                v = p.mul(v, L),
                A = p.add(A, v),
                x = p.mul(y, E),
                x = p.add(x, x),
                v = p.mul(x, L),
                M = p.sub(M, v),
                b = p.mul(x, S),
                b = p.add(b, b),
                b = p.add(b, b),
                new K(M,A,b)
            }
            add(T) {
                W(T);
                const {px: _, py: P, pz: $} = this
                  , {px: y, py: E, pz: M} = T;
                let A = p.ZERO
                  , b = p.ZERO
                  , v = p.ZERO;
                const S = w.a
                  , x = p.mul(w.b, d);
                let L = p.mul(_, y)
                  , I = p.mul(P, E)
                  , B = p.mul($, M)
                  , F = p.add(_, P)
                  , z = p.add(y, E);
                F = p.mul(F, z),
                z = p.add(L, I),
                F = p.sub(F, z),
                z = p.add(_, $);
                let Y = p.add(y, M);
                return z = p.mul(z, Y),
                Y = p.add(L, B),
                z = p.sub(z, Y),
                Y = p.add(P, $),
                A = p.add(E, M),
                Y = p.mul(Y, A),
                A = p.add(I, B),
                Y = p.sub(Y, A),
                v = p.mul(S, z),
                A = p.mul(x, B),
                v = p.add(A, v),
                A = p.sub(I, v),
                v = p.add(I, v),
                b = p.mul(A, v),
                I = p.add(L, L),
                I = p.add(I, L),
                B = p.mul(S, B),
                z = p.mul(x, z),
                I = p.add(I, B),
                B = p.sub(L, B),
                B = p.mul(S, B),
                z = p.add(z, B),
                L = p.mul(I, z),
                b = p.add(b, L),
                L = p.mul(Y, z),
                A = p.mul(F, A),
                A = p.sub(A, L),
                L = p.mul(F, I),
                v = p.mul(Y, v),
                v = p.add(v, L),
                new K(A,b,v)
            }
            subtract(T) {
                return this.add(T.negate())
            }
            is0() {
                return this.equals(K.ZERO)
            }
            wNAF(T) {
                return j.wNAFCached(this, T, K.normalizeZ)
            }
            multiplyUnsafe(T) {
                r.aInRange("scalar", T, a, w.n);
                const _ = K.ZERO;
                if (T === a)
                    return _;
                if (T === l)
                    return this;
                const {endo: P} = w;
                if (!P)
                    return j.unsafeLadder(this, T);
                let {k1neg: $, k1: y, k2neg: E, k2: M} = P.splitScalar(T)
                  , A = _
                  , b = _
                  , v = this;
                for (; y > a || M > a; )
                    y & l && (A = A.add(v)),
                    M & l && (b = b.add(v)),
                    v = v.double(),
                    y >>= l,
                    M >>= l;
                return $ && (A = A.negate()),
                E && (b = b.negate()),
                b = new K(p.mul(b.px, P.beta),b.py,b.pz),
                A.add(b)
            }
            multiply(T) {
                const {endo: _, n: P} = w;
                let $, y;
                if (r.aInRange("scalar", T, l, P),
                _) {
                    const {k1neg: E, k1: M, k2neg: A, k2: b} = _.splitScalar(T);
                    let {p: v, f: S} = this.wNAF(M)
                      , {p: x, f: L} = this.wNAF(b);
                    v = j.constTimeNegate(E, v),
                    x = j.constTimeNegate(A, x),
                    x = new K(p.mul(x.px, _.beta),x.py,x.pz),
                    $ = v.add(x),
                    y = S.add(L)
                } else {
                    const {p: E, f: M} = this.wNAF(T);
                    $ = E,
                    y = M
                }
                return K.normalizeZ([$, y])[0]
            }
            multiplyAndAddUnsafe(T, _, P) {
                const $ = K.BASE
                  , y = (M, A) => A !== a && A !== l && M.equals($) ? M.multiply(A) : M.multiplyUnsafe(A)
                  , E = y(this, _).add(y(T, P));
                return E.is0() ? void 0 : E
            }
            toAffine(T) {
                return V(this, T)
            }
            isTorsionFree() {
                const {h: T, isTorsionFree: _} = w;
                if (T === l)
                    return !0;
                if (_)
                    return _(K, this);
                throw new Error("isTorsionFree() has not been declared for the elliptic curve")
            }
            clearCofactor() {
                const {h: T, clearCofactor: _} = w;
                return T === l ? this : _ ? _(K, this) : this.multiplyUnsafe(w.h)
            }
            toRawBytes(T=!0) {
                return (0,
                i.abool)("isCompressed", T),
                this.assertValidity(),
                C(K, this, T)
            }
            toHex(T=!0) {
                return (0,
                i.abool)("isCompressed", T),
                r.bytesToHex(this.toRawBytes(T))
            }
        }
        K.BASE = new K(w.Gx,w.Gy,p.ONE),
        K.ZERO = new K(p.ZERO,p.ONE,p.ZERO);
        const Z = w.nBitLength
          , j = (0,
        t.wNAF)(K, w.endo ? Math.ceil(Z / 2) : Z);
        return {
            CURVE: w,
            ProjectivePoint: K,
            normPrivateKeyToScalar: U,
            weierstrassEquation: N,
            isWithinCurveOrder: function(D) {
                return r.inRange(D, l, w.n)
            }
        }
    }
    function g(m, w) {
        const p = m.ORDER;
        let k = a;
        for (let D = p - l; D % u === a; D /= u)
            k += l;
        const C = k
          , R = u << C - l - l
          , N = R * u
          , U = (p - l) / N
          , W = (U - l) / u
          , V = N - l
          , H = R
          , K = m.pow(w, U)
          , Z = m.pow(w, (U + l) / u);
        let j = (D, T) => {
            let _ = K
              , P = m.pow(T, V)
              , $ = m.sqr(P);
            $ = m.mul($, T);
            let y = m.mul(D, $);
            y = m.pow(y, W),
            y = m.mul(y, P),
            P = m.mul(y, T),
            $ = m.mul(y, D);
            let E = m.mul($, P);
            y = m.pow(E, H);
            let M = m.eql(y, m.ONE);
            P = m.mul($, Z),
            y = m.mul(E, _),
            $ = m.cmov(P, $, M),
            E = m.cmov(y, E, M);
            for (let A = C; A > l; A--) {
                let b = A - u;
                b = u << b - l;
                let v = m.pow(E, b);
                const S = m.eql(v, m.ONE);
                P = m.mul($, _),
                _ = m.mul(_, _),
                v = m.mul(E, _),
                $ = m.cmov(P, $, S),
                E = m.cmov(v, E, S)
            }
            return {
                isValid: M,
                value: $
            }
        }
        ;
        if (m.ORDER % f === d) {
            const D = (m.ORDER - d) / f
              , T = m.sqrt(m.neg(w));
            j = (_, P) => {
                let $ = m.sqr(P);
                const y = m.mul(_, P);
                $ = m.mul($, y);
                let E = m.pow($, D);
                E = m.mul(E, y);
                const M = m.mul(E, T)
                  , A = m.mul(m.sqr(E), P)
                  , b = m.eql(A, _);
                return {
                    isValid: b,
                    value: m.cmov(M, E, b)
                }
            }
        }
        return j
    }
}
)(Ks),
Object.defineProperty(ui, "__esModule", {
    value: !0
}),
ui.getHash = Wa,
ui.createCurve = function(e, t) {
    const n = r => (0,
    Nh.weierstrass)({
        ...e,
        ...Wa(r)
    });
    return Object.freeze({
        ...n(t),
        create: n
    })
}
;
const Ih = js
  , Va = Vt
  , Nh = Ks;
function Wa(e) {
    return {
        hash: e,
        hmac: (t, ...n) => (0,
        Ih.hmac)(e, t, (0,
        Va.concatBytes)(...n)),
        randomBytes: Va.randomBytes
    }
}
(function(e) {
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.encodeToCurve = e.hashToCurve = e.schnorr = e.secp256k1 = void 0;
    const t = Ht
      , n = Vt
      , r = ui
      , i = nn
      , o = _e
      , c = pe
      , s = Ks
      , a = BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f")
      , l = BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141")
      , u = BigInt(1)
      , d = BigInt(2)
      , f = (y, E) => (y + E / d) / E;
    function h(y) {
        const E = a
          , M = BigInt(3)
          , A = BigInt(6)
          , b = BigInt(11)
          , v = BigInt(22)
          , S = BigInt(23)
          , x = BigInt(44)
          , L = BigInt(88)
          , I = y * y * y % E
          , B = I * I * y % E
          , F = (0,
        o.pow2)(B, M, E) * B % E
          , z = (0,
        o.pow2)(F, M, E) * B % E
          , Y = (0,
        o.pow2)(z, d, E) * I % E
          , Q = (0,
        o.pow2)(Y, b, E) * Y % E
          , ne = (0,
        o.pow2)(Q, v, E) * Q % E
          , se = (0,
        o.pow2)(ne, x, E) * ne % E
          , le = (0,
        o.pow2)(se, L, E) * se % E
          , re = (0,
        o.pow2)(le, x, E) * ne % E
          , ie = (0,
        o.pow2)(re, M, E) * B % E
          , ce = (0,
        o.pow2)(ie, S, E) * Q % E
          , ae = (0,
        o.pow2)(ce, A, E) * I % E
          , ye = (0,
        o.pow2)(ae, d, E);
        if (!g.eql(g.sqr(ye), y))
            throw new Error("Cannot find square root");
        return ye
    }
    const g = (0,
    o.Field)(a, void 0, void 0, {
        sqrt: h
    });
    e.secp256k1 = (0,
    r.createCurve)({
        a: BigInt(0),
        b: BigInt(7),
        Fp: g,
        n: l,
        Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
        Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
        h: BigInt(1),
        lowS: !0,
        endo: {
            beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
            splitScalar: y => {
                const E = l
                  , M = BigInt("0x3086d221a7d46bcde86c90e49284eb15")
                  , A = -u * BigInt("0xe4437ed6010e88286f547fa90abfe4c3")
                  , b = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8")
                  , v = M
                  , S = BigInt("0x100000000000000000000000000000000")
                  , x = f(v * y, E)
                  , L = f(-A * y, E);
                let I = (0,
                o.mod)(y - x * M - L * b, E)
                  , B = (0,
                o.mod)(-x * A - L * v, E);
                const F = I > S
                  , z = B > S;
                if (F && (I = E - I),
                z && (B = E - B),
                I > S || B > S)
                    throw new Error("splitScalar: Endomorphism failed, k=" + y);
                return {
                    k1neg: F,
                    k1: I,
                    k2neg: z,
                    k2: B
                }
            }
        }
    }, t.sha256);
    const m = BigInt(0)
      , w = {};
    function p(y, ...E) {
        let M = w[y];
        if (M === void 0) {
            const A = (0,
            t.sha256)(Uint8Array.from(y, b => b.charCodeAt(0)));
            M = (0,
            c.concatBytes)(A, A),
            w[y] = M
        }
        return (0,
        t.sha256)((0,
        c.concatBytes)(M, ...E))
    }
    const k = y => y.toRawBytes(!0).slice(1)
      , C = y => (0,
    c.numberToBytesBE)(y, 32)
      , R = y => (0,
    o.mod)(y, a)
      , N = y => (0,
    o.mod)(y, l)
      , U = e.secp256k1.ProjectivePoint
      , W = (y, E, M) => U.BASE.multiplyAndAddUnsafe(y, E, M);
    function V(y) {
        let E = e.secp256k1.utils.normPrivateKeyToScalar(y)
          , M = U.fromPrivateKey(E);
        return {
            scalar: M.hasEvenY() ? E : N(-E),
            bytes: k(M)
        }
    }
    function H(y) {
        (0,
        c.aInRange)("x", y, u, a);
        const E = R(y * y);
        let M = h(R(E * y + BigInt(7)));
        M % d !== m && (M = R(-M));
        const A = new U(y,M,u);
        return A.assertValidity(),
        A
    }
    const K = c.bytesToNumberBE;
    function Z(...y) {
        return N(K(p("BIP0340/challenge", ...y)))
    }
    function j(y) {
        return V(y).bytes
    }
    function D(y, E, M=(0,
    n.randomBytes)(32)) {
        const A = (0,
        c.ensureBytes)("message", y)
          , {bytes: b, scalar: v} = V(E)
          , S = (0,
        c.ensureBytes)("auxRand", M, 32)
          , x = C(v ^ K(p("BIP0340/aux", S)))
          , L = p("BIP0340/nonce", x, b, A)
          , I = N(K(L));
        if (I === m)
            throw new Error("sign failed: k is zero");
        const {bytes: B, scalar: F} = V(I)
          , z = Z(B, b, A)
          , Y = new Uint8Array(64);
        if (Y.set(B, 0),
        Y.set(C(N(F + z * v)), 32),
        !T(Y, A, b))
            throw new Error("sign: Invalid signature produced");
        return Y
    }
    function T(y, E, M) {
        const A = (0,
        c.ensureBytes)("signature", y, 64)
          , b = (0,
        c.ensureBytes)("message", E)
          , v = (0,
        c.ensureBytes)("publicKey", M, 32);
        try {
            const S = H(K(v))
              , x = K(A.subarray(0, 32));
            if (!(0,
            c.inRange)(x, u, a))
                return !1;
            const L = K(A.subarray(32, 64));
            if (!(0,
            c.inRange)(L, u, l))
                return !1;
            const I = Z(C(x), k(S), b)
              , B = W(S, L, N(-I));
            return !(!B || !B.hasEvenY() || B.toAffine().x !== x)
        } catch {
            return !1
        }
    }
    e.schnorr = {
        getPublicKey: j,
        sign: D,
        verify: T,
        utils: {
            randomPrivateKey: e.secp256k1.utils.randomPrivateKey,
            lift_x: H,
            pointToBytes: k,
            numberToBytesBE: c.numberToBytesBE,
            bytesToNumberBE: c.bytesToNumberBE,
            taggedHash: p,
            mod: o.mod
        }
    };
    const _ = (0,
    i.isogenyMap)(g, [["0x8e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38daaaaa8c7", "0x7d3d4c80bc321d5b9f315cea7fd44c5d595d2fc0bf63b92dfff1044f17c6581", "0x534c328d23f234e6e2a413deca25caece4506144037c40314ecbd0b53d9dd262", "0x8e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38daaaaa88c"], ["0xd35771193d94918a9ca34ccbb7b640dd86cd409542f8487d9fe6b745781eb49b", "0xedadc6f64383dc1df7c4b2d51b54225406d36b641f5e41bbc52a56612a8c6d14", "0x0000000000000000000000000000000000000000000000000000000000000001"], ["0x4bda12f684bda12f684bda12f684bda12f684bda12f684bda12f684b8e38e23c", "0xc75e0c32d5cb7c0fa9d0a54b12a0a6d5647ab046d686da6fdffc90fc201d71a3", "0x29a6194691f91a73715209ef6512e576722830a201be2018a765e85a9ecee931", "0x2f684bda12f684bda12f684bda12f684bda12f684bda12f684bda12f38e38d84"], ["0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffff93b", "0x7a06534bb8bdb49fd5e9e6632722c2989467c1bfc8e8d978dfb425d2685c2573", "0x6484aa716545ca2cf3a70c3fa8fe337e0a3d21162f0d6299a7bf8192bfd2a76f", "0x0000000000000000000000000000000000000000000000000000000000000001"]].map(y => y.map(E => BigInt(E))))
      , P = (0,
    s.mapToCurveSimpleSWU)(g, {
        A: BigInt("0x3f8731abdd661adca08a5558f0f5d272e953d363cb6f0e5d405447c01a444533"),
        B: BigInt("1771"),
        Z: g.create(BigInt("-11"))
    })
      , $ = (0,
    i.createHasher)(e.secp256k1.ProjectivePoint, y => {
        const {x: E, y: M} = P(g.create(y[0]));
        return _(E, M)
    }
    , {
        DST: "secp256k1_XMD:SHA-256_SSWU_RO_",
        encodeDST: "secp256k1_XMD:SHA-256_SSWU_NU_",
        p: g.ORDER,
        m: 1,
        k: 128,
        expand: "xmd",
        hash: t.sha256
    });
    e.hashToCurve = $.hashToCurve,
    e.encodeToCurve = $.encodeToCurve
}
)(Iu);
var as = {};
(function(e) {
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.decodeHex = e.remove0x = void 0;
    var t = ot;
    e.remove0x = function(n) {
        return n.startsWith("0x") || n.startsWith("0X") ? n.slice(2) : n
    }
    ,
    e.decodeHex = function(n) {
        return (0,
        t.hexToBytes)((0,
        e.remove0x)(n))
    }
}
)(as),
function(e) {
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.hexToPublicKey = e.convertPublicKeyFormat = e.getSharedPoint = e.getPublicKey = e.isValidPrivateKey = e.getValidSecret = void 0;
    var t = Ns
      , n = tu
      , r = Iu
      , i = wr
      , o = Re
      , c = as;
    e.getValidSecret = function() {
        var u;
        do
            u = (0,
            t.randomBytes)(o.SECRET_KEY_LENGTH);
        while (!(0,
        e.isValidPrivateKey)(u));
        return u
    }
    ,
    e.isValidPrivateKey = function(u) {
        return s((0,
        i.ellipticCurve)(), function(d) {
            return d.utils.isValidPrivateKey(u)
        }, function() {
            return !0
        }, function() {
            return !0
        })
    }
    ,
    e.getPublicKey = function(u) {
        return s((0,
        i.ellipticCurve)(), function(d) {
            return d.getPublicKey(u)
        }, function(d) {
            return d.getPublicKey(u)
        }, function(d) {
            return d.getPublicKey(u)
        })
    }
    ,
    e.getSharedPoint = function(u, d, f) {
        return s((0,
        i.ellipticCurve)(), function(h) {
            return h.getSharedSecret(u, d, f)
        }, function(h) {
            return h.getSharedSecret(u, d)
        }, function(h) {
            return l(h, u, d)
        })
    }
    ,
    e.convertPublicKeyFormat = function(u, d) {
        return s((0,
        i.ellipticCurve)(), function(f) {
            return f.getSharedSecret(BigInt(1), u, d)
        }, function() {
            return u
        }, function() {
            return u
        })
    }
    ;
    function s(u, d, f, h) {
        if (u === "secp256k1")
            return d(r.secp256k1);
        if (u === "x25519")
            return f(n.x25519);
        if (u === "ed25519")
            return h(n.ed25519);
        throw new Error("Not implemented")
    }
    e.hexToPublicKey = function(u) {
        var d = (0,
        c.decodeHex)(u);
        return s((0,
        i.ellipticCurve)(), function() {
            return a(d)
        }, function() {
            return d
        }, function() {
            return d
        })
    }
    ;
    var a = function(u) {
        if (u.length === o.ETH_PUBLIC_KEY_SIZE) {
            var d = new Uint8Array(1 + u.length);
            return d.set([4]),
            d.set(u, 1),
            d
        }
        return u
    }
      , l = function(u, d, f) {
        var h = u.utils.getExtendedPublicKey(d).scalar;
        return u.ExtendedPoint.fromHex(f).multiply(h).toRawBytes()
    }
}(eu);
var Nu = {}
  , jn = {};
Object.defineProperty(jn, "__esModule", {
    value: !0
}),
jn.hkdf = void 0,
jn.extract = Bu,
jn.expand = $u;
const cs = rt
  , Ga = Vt
  , Du = js;
function Bu(e, t, n) {
    return (0,
    cs.hash)(e),
    n === void 0 && (n = new Uint8Array(e.outputLen)),
    (0,
    Du.hmac)(e, (0,
    Ga.toBytes)(n), (0,
    Ga.toBytes)(t))
}
const Mo = new Uint8Array([0])
  , Za = new Uint8Array;
function $u(e, t, n, r=32) {
    if ((0,
    cs.hash)(e),
    (0,
    cs.number)(r),
    r > 255 * e.outputLen)
        throw new Error("Length should be <= 255*HashLen");
    const i = Math.ceil(r / e.outputLen);
    n === void 0 && (n = Za);
    const o = new Uint8Array(i * e.outputLen)
      , c = Du.hmac.create(e, t)
      , s = c._cloneInto()
      , a = new Uint8Array(c.outputLen);
    for (let l = 0; l < i; l++)
        Mo[0] = l + 1,
        s.update(l === 0 ? Za : a).update(n).update(Mo).digestInto(a),
        o.set(a, e.outputLen * l),
        c._cloneInto(s);
    return c.destroy(),
    s.destroy(),
    a.fill(0),
    Mo.fill(0),
    o.slice(0, r)
}
jn.hkdf = (e, t, n, r, i) => $u(e, Bu(e, t, n), r, i),
function(e) {
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.getSharedKey = e.deriveKey = void 0;
    var t = ot
      , n = jn
      , r = Ht;
    e.deriveKey = function(i, o, c) {
        return (0,
        n.hkdf)(r.sha256, i, o, c, 32)
    }
    ,
    e.getSharedKey = function() {
        for (var i = [], o = 0; o < arguments.length; o++)
            i[o] = arguments[o];
        return (0,
        e.deriveKey)(t.concatBytes.apply(void 0, i))
    }
}(Nu);
var Ya = {}
  , qn = {}
  , xe = {}
  , En = {};
Object.defineProperty(En, "__esModule", {
    value: !0
}),
En.polyval = En.ghash = void 0,
En._toGHASHKey = ju;
const Cn = Ke
  , ze = ot
  , Dt = 16
  , Us = new Uint8Array(16)
  , xt = (0,
ze.u32)(Us)
  , ft = e => (e >>> 0 & 255) << 24 | (e >>> 8 & 255) << 16 | (e >>> 16 & 255) << 8 | e >>> 24 & 255 | 0;
function ju(e) {
    e.reverse();
    const t = 1 & e[15];
    let n = 0;
    for (let r = 0; r < e.length; r++) {
        const i = e[r];
        e[r] = i >>> 1 | n,
        n = (1 & i) << 7
    }
    return e[0] ^= 225 & -t,
    e
}
class Ku {
    constructor(t, n) {
        this.blockLen = Dt,
        this.outputLen = Dt,
        this.s0 = 0,
        this.s1 = 0,
        this.s2 = 0,
        this.s3 = 0,
        this.finished = !1,
        t = (0,
        ze.toBytes)(t),
        (0,
        Cn.bytes)(t, 16);
        const r = (0,
        ze.createView)(t);
        let i = r.getUint32(0, !1)
          , o = r.getUint32(4, !1)
          , c = r.getUint32(8, !1)
          , s = r.getUint32(12, !1);
        const a = [];
        for (let p = 0; p < 128; p++)
            a.push({
                s0: ft(i),
                s1: ft(o),
                s2: ft(c),
                s3: ft(s)
            }),
            {s0: i, s1: o, s2: c, s3: s} = {
                s3: (d = c) << 31 | (f = s) >>> 1,
                s2: (u = o) << 31 | d >>> 1,
                s1: (l = i) << 31 | u >>> 1,
                s0: l >>> 1 ^ 225 << 24 & -(1 & f)
            };
        var l, u, d, f;
        const h = (p => p > 65536 ? 8 : p > 1024 ? 4 : 2)(n || 1024);
        if (![1, 2, 4, 8].includes(h))
            throw new Error(`ghash: wrong window size=${h}, should be 2, 4 or 8`);
        this.W = h;
        const g = 128 / h
          , m = this.windowSize = 2 ** h
          , w = [];
        for (let p = 0; p < g; p++)
            for (let k = 0; k < m; k++) {
                let C = 0
                  , R = 0
                  , N = 0
                  , U = 0;
                for (let W = 0; W < h; W++) {
                    if (!(k >>> h - W - 1 & 1))
                        continue;
                    const {s0: V, s1: H, s2: K, s3: Z} = a[h * p + W];
                    C ^= V,
                    R ^= H,
                    N ^= K,
                    U ^= Z
                }
                w.push({
                    s0: C,
                    s1: R,
                    s2: N,
                    s3: U
                })
            }
        this.t = w
    }
    _updateBlock(t, n, r, i) {
        t ^= this.s0,
        n ^= this.s1,
        r ^= this.s2,
        i ^= this.s3;
        const {W: o, t: c, windowSize: s} = this;
        let a = 0
          , l = 0
          , u = 0
          , d = 0;
        const f = (1 << o) - 1;
        let h = 0;
        for (const g of [t, n, r, i])
            for (let m = 0; m < 4; m++) {
                const w = g >>> 8 * m & 255;
                for (let p = 8 / o - 1; p >= 0; p--) {
                    const k = w >>> o * p & f
                      , {s0: C, s1: R, s2: N, s3: U} = c[h * s + k];
                    a ^= C,
                    l ^= R,
                    u ^= N,
                    d ^= U,
                    h += 1
                }
            }
        this.s0 = a,
        this.s1 = l,
        this.s2 = u,
        this.s3 = d
    }
    update(t) {
        t = (0,
        ze.toBytes)(t),
        (0,
        Cn.exists)(this);
        const n = (0,
        ze.u32)(t)
          , r = Math.floor(t.length / Dt)
          , i = t.length % Dt;
        for (let o = 0; o < r; o++)
            this._updateBlock(n[4 * o + 0], n[4 * o + 1], n[4 * o + 2], n[4 * o + 3]);
        return i && (Us.set(t.subarray(r * Dt)),
        this._updateBlock(xt[0], xt[1], xt[2], xt[3]),
        (0,
        ze.clean)(xt)),
        this
    }
    destroy() {
        const {t} = this;
        for (const n of t)
            n.s0 = 0,
            n.s1 = 0,
            n.s2 = 0,
            n.s3 = 0
    }
    digestInto(t) {
        (0,
        Cn.exists)(this),
        (0,
        Cn.output)(t, this),
        this.finished = !0;
        const {s0: n, s1: r, s2: i, s3: o} = this
          , c = (0,
        ze.u32)(t);
        return c[0] = n,
        c[1] = r,
        c[2] = i,
        c[3] = o,
        t
    }
    digest() {
        const t = new Uint8Array(Dt);
        return this.digestInto(t),
        this.destroy(),
        t
    }
}
class Dh extends Ku {
    constructor(t, n) {
        t = (0,
        ze.toBytes)(t);
        const r = ju((0,
        ze.copyBytes)(t));
        super(r, n),
        (0,
        ze.clean)(r)
    }
    update(t) {
        t = (0,
        ze.toBytes)(t),
        (0,
        Cn.exists)(this);
        const n = (0,
        ze.u32)(t)
          , r = t.length % Dt
          , i = Math.floor(t.length / Dt);
        for (let o = 0; o < i; o++)
            this._updateBlock(ft(n[4 * o + 3]), ft(n[4 * o + 2]), ft(n[4 * o + 1]), ft(n[4 * o + 0]));
        return r && (Us.set(t.subarray(i * Dt)),
        this._updateBlock(ft(xt[3]), ft(xt[2]), ft(xt[1]), ft(xt[0])),
        (0,
        ze.clean)(xt)),
        this
    }
    digestInto(t) {
        (0,
        Cn.exists)(this),
        (0,
        Cn.output)(t, this),
        this.finished = !0;
        const {s0: n, s1: r, s2: i, s3: o} = this
          , c = (0,
        ze.u32)(t);
        return c[0] = n,
        c[1] = r,
        c[2] = i,
        c[3] = o,
        t.reverse()
    }
}
function Ja(e) {
    const t = (r, i) => e(i, r.length).update((0,
    ze.toBytes)(r)).digest()
      , n = e(new Uint8Array(16), 0);
    return t.outputLen = n.outputLen,
    t.blockLen = n.blockLen,
    t.create = (r, i) => e(r, i),
    t
}
En.ghash = Ja( (e, t) => new Ku(e,t)),
En.polyval = Ja( (e, t) => new Dh(e,t)),
Object.defineProperty(xe, "__esModule", {
    value: !0
}),
xe.unsafe = xe.aeskwp = xe.aeskw = xe.siv = xe.gcm = xe.cfb = xe.cbc = xe.ecb = xe.ctr = void 0,
xe.expandKeyLE = vt,
xe.expandKeyDecLE = Cr;
const be = Ke
  , ls = En
  , ee = ot
  , Xe = 16
  , Yr = new Uint8Array(Xe)
  , Bh = 283;
function Hs(e) {
    return e << 1 ^ Bh & -(e >> 7)
}
function Kn(e, t) {
    let n = 0;
    for (; t > 0; t >>= 1)
        n ^= e & -(1 & t),
        e = Hs(e);
    return n
}
const us = ( () => {
    const e = new Uint8Array(256);
    for (let n = 0, r = 1; n < 256; n++,
    r ^= Hs(r))
        e[n] = r;
    const t = new Uint8Array(256);
    t[0] = 99;
    for (let n = 0; n < 255; n++) {
        let r = e[255 - n];
        r |= r << 8,
        t[e[n]] = 255 & (r ^ r >> 4 ^ r >> 5 ^ r >> 6 ^ r >> 7 ^ 99)
    }
    return (0,
    ee.clean)(e),
    t
}
)()
  , $h = us.map( (e, t) => us.indexOf(t))
  , jh = e => e << 24 | e >>> 8
  , Ao = e => e << 8 | e >>> 24
  , Ri = e => e << 24 & 4278190080 | e << 8 & 16711680 | e >>> 8 & 65280 | e >>> 24 & 255;
function Uu(e, t) {
    if (e.length !== 256)
        throw new Error("Wrong sbox length");
    const n = new Uint32Array(256).map( (l, u) => t(e[u]))
      , r = n.map(Ao)
      , i = r.map(Ao)
      , o = i.map(Ao)
      , c = new Uint32Array(65536)
      , s = new Uint32Array(65536)
      , a = new Uint16Array(65536);
    for (let l = 0; l < 256; l++)
        for (let u = 0; u < 256; u++) {
            const d = 256 * l + u;
            c[d] = n[l] ^ r[u],
            s[d] = i[l] ^ o[u],
            a[d] = e[l] << 8 | e[u]
        }
    return {
        sbox: e,
        sbox2: a,
        T0: n,
        T1: r,
        T2: i,
        T3: o,
        T01: c,
        T23: s
    }
}
const Fs = Uu(us, e => Kn(e, 3) << 24 | e << 16 | e << 8 | Kn(e, 2))
  , Hu = Uu($h, e => Kn(e, 11) << 24 | Kn(e, 13) << 16 | Kn(e, 9) << 8 | Kn(e, 14))
  , Kh = ( () => {
    const e = new Uint8Array(16);
    for (let t = 0, n = 1; t < 16; t++,
    n = Hs(n))
        e[t] = n;
    return e
}
)();
function vt(e) {
    (0,
    be.bytes)(e);
    const t = e.length;
    if (![16, 24, 32].includes(t))
        throw new Error(`aes: wrong key size: should be 16, 24 or 32, got: ${t}`);
    const {sbox2: n} = Fs
      , r = [];
    (0,
    ee.isAligned32)(e) || r.push(e = (0,
    ee.copyBytes)(e));
    const i = (0,
    ee.u32)(e)
      , o = i.length
      , c = a => At(n, a, a, a, a)
      , s = new Uint32Array(t + 28);
    s.set(i);
    for (let a = o; a < s.length; a++) {
        let l = s[a - 1];
        a % o == 0 ? l = c(jh(l)) ^ Kh[a / o - 1] : o > 6 && a % o == 4 && (l = c(l)),
        s[a] = s[a - o] ^ l
    }
    return (0,
    ee.clean)(...r),
    s
}
function Cr(e) {
    const t = vt(e)
      , n = t.slice()
      , r = t.length
      , {sbox2: i} = Fs
      , {T0: o, T1: c, T2: s, T3: a} = Hu;
    for (let l = 0; l < r; l += 4)
        for (let u = 0; u < 4; u++)
            n[l + u] = t[r - l - 4 + u];
    (0,
    ee.clean)(t);
    for (let l = 4; l < r - 4; l++) {
        const u = n[l]
          , d = At(i, u, u, u, u);
        n[l] = o[255 & d] ^ c[d >>> 8 & 255] ^ s[d >>> 16 & 255] ^ a[d >>> 24]
    }
    return n
}
function un(e, t, n, r, i, o) {
    return e[n << 8 & 65280 | r >>> 8 & 255] ^ t[i >>> 8 & 65280 | o >>> 24 & 255]
}
function At(e, t, n, r, i) {
    return e[255 & t | 65280 & n] | e[r >>> 16 & 255 | i >>> 16 & 65280] << 16
}
function qe(e, t, n, r, i) {
    const {sbox2: o, T01: c, T23: s} = Fs;
    let a = 0;
    t ^= e[a++],
    n ^= e[a++],
    r ^= e[a++],
    i ^= e[a++];
    const l = e.length / 4 - 2;
    for (let u = 0; u < l; u++) {
        const d = e[a++] ^ un(c, s, t, n, r, i)
          , f = e[a++] ^ un(c, s, n, r, i, t)
          , h = e[a++] ^ un(c, s, r, i, t, n)
          , g = e[a++] ^ un(c, s, i, t, n, r);
        t = d,
        n = f,
        r = h,
        i = g
    }
    return {
        s0: e[a++] ^ At(o, t, n, r, i),
        s1: e[a++] ^ At(o, n, r, i, t),
        s2: e[a++] ^ At(o, r, i, t, n),
        s3: e[a++] ^ At(o, i, t, n, r)
    }
}
function _r(e, t, n, r, i) {
    const {sbox2: o, T01: c, T23: s} = Hu;
    let a = 0;
    t ^= e[a++],
    n ^= e[a++],
    r ^= e[a++],
    i ^= e[a++];
    const l = e.length / 4 - 2;
    for (let u = 0; u < l; u++) {
        const d = e[a++] ^ un(c, s, t, i, r, n)
          , f = e[a++] ^ un(c, s, n, t, i, r)
          , h = e[a++] ^ un(c, s, r, n, t, i)
          , g = e[a++] ^ un(c, s, i, r, n, t);
        t = d,
        n = f,
        r = h,
        i = g
    }
    return {
        s0: e[a++] ^ At(o, t, i, r, n),
        s1: e[a++] ^ At(o, n, t, i, r),
        s2: e[a++] ^ At(o, r, n, t, i),
        s3: e[a++] ^ At(o, i, r, n, t)
    }
}
function Vn(e, t) {
    if (t === void 0)
        return new Uint8Array(e);
    if ((0,
    be.bytes)(t),
    t.length < e)
        throw new Error(`aes: wrong destination length, expected at least ${e}, got: ${t.length}`);
    if (!(0,
    ee.isAligned32)(t))
        throw new Error("unaligned dst");
    return t
}
function Fu(e, t, n, r) {
    (0,
    be.bytes)(t, Xe),
    (0,
    be.bytes)(n);
    const i = n.length;
    r = Vn(i, r);
    const o = t
      , c = (0,
    ee.u32)(o);
    let {s0: s, s1: a, s2: l, s3: u} = qe(e, c[0], c[1], c[2], c[3]);
    const d = (0,
    ee.u32)(n)
      , f = (0,
    ee.u32)(r);
    for (let g = 0; g + 4 <= d.length; g += 4) {
        f[g + 0] = d[g + 0] ^ s,
        f[g + 1] = d[g + 1] ^ a,
        f[g + 2] = d[g + 2] ^ l,
        f[g + 3] = d[g + 3] ^ u;
        let m = 1;
        for (let w = o.length - 1; w >= 0; w--)
            m = m + (255 & o[w]) | 0,
            o[w] = 255 & m,
            m >>>= 8;
        ({s0: s, s1: a, s2: l, s3: u} = qe(e, c[0], c[1], c[2], c[3]))
    }
    const h = Xe * Math.floor(d.length / 4);
    if (h < i) {
        const g = new Uint32Array([s, a, l, u])
          , m = (0,
        ee.u8)(g);
        for (let w = h, p = 0; w < i; w++,
        p++)
            r[w] = n[w] ^ m[p];
        (0,
        ee.clean)(g)
    }
    return r
}
function Un(e, t, n, r, i) {
    (0,
    be.bytes)(n, Xe),
    (0,
    be.bytes)(r),
    i = Vn(r.length, i);
    const o = n
      , c = (0,
    ee.u32)(o)
      , s = (0,
    ee.createView)(o)
      , a = (0,
    ee.u32)(r)
      , l = (0,
    ee.u32)(i)
      , u = t ? 0 : 12
      , d = r.length;
    let f = s.getUint32(u, t)
      , {s0: h, s1: g, s2: m, s3: w} = qe(e, c[0], c[1], c[2], c[3]);
    for (let k = 0; k + 4 <= a.length; k += 4)
        l[k + 0] = a[k + 0] ^ h,
        l[k + 1] = a[k + 1] ^ g,
        l[k + 2] = a[k + 2] ^ m,
        l[k + 3] = a[k + 3] ^ w,
        f = f + 1 >>> 0,
        s.setUint32(u, f, t),
        {s0: h, s1: g, s2: m, s3: w} = qe(e, c[0], c[1], c[2], c[3]);
    const p = Xe * Math.floor(a.length / 4);
    if (p < d) {
        const k = new Uint32Array([h, g, m, w])
          , C = (0,
        ee.u8)(k);
        for (let R = p, N = 0; R < d; R++,
        N++)
            i[R] = r[R] ^ C[N];
        (0,
        ee.clean)(k)
    }
    return i
}
function Xa(e) {
    if ((0,
    be.bytes)(e),
    e.length % Xe != 0)
        throw new Error("aes/(cbc-ecb).decrypt ciphertext should consist of blocks with size 16")
}
function Qa(e, t, n) {
    (0,
    be.bytes)(e);
    let r = e.length;
    const i = r % Xe;
    if (!t && i !== 0)
        throw new Error("aec/(cbc-ecb): unpadded plaintext with disabled padding");
    (0,
    ee.isAligned32)(e) || (e = (0,
    ee.copyBytes)(e));
    const o = (0,
    ee.u32)(e);
    if (t) {
        let s = Xe - i;
        s || (s = Xe),
        r += s
    }
    const c = Vn(r, n);
    return {
        b: o,
        o: (0,
        ee.u32)(c),
        out: c
    }
}
function ec(e, t) {
    if (!t)
        return e;
    const n = e.length;
    if (!n)
        throw new Error("aes/pcks5: empty ciphertext not allowed");
    const r = e[n - 1];
    if (r <= 0 || r > 16)
        throw new Error("aes/pcks5: wrong padding");
    const i = e.subarray(0, -r);
    for (let o = 0; o < r; o++)
        if (e[n - o - 1] !== r)
            throw new Error("aes/pcks5: wrong padding");
    return i
}
function tc(e) {
    const t = new Uint8Array(16)
      , n = (0,
    ee.u32)(t);
    t.set(e);
    const r = Xe - e.length;
    for (let i = Xe - r; i < Xe; i++)
        t[i] = r;
    return n
}
function zu(e, t, n, r, i) {
    const o = i == null ? 0 : i.length
      , c = e.create(n, r.length + o);
    i && c.update(i),
    c.update(r);
    const s = new Uint8Array(16)
      , a = (0,
    ee.createView)(s);
    i && (0,
    ee.setBigUint64)(a, 0, BigInt(8 * o), t),
    (0,
    ee.setBigUint64)(a, 8, BigInt(8 * r.length), t),
    c.update(s);
    const l = c.digest();
    return (0,
    ee.clean)(s),
    l
}
xe.ctr = (0,
ee.wrapCipher)({
    blockSize: 16,
    nonceLength: 16
}, function(e, t) {
    function n(r, i) {
        if ((0,
        be.bytes)(r),
        i !== void 0 && ((0,
        be.bytes)(i),
        !(0,
        ee.isAligned32)(i)))
            throw new Error("unaligned destination");
        const o = vt(e)
          , c = (0,
        ee.copyBytes)(t)
          , s = [o, c];
        (0,
        ee.isAligned32)(r) || s.push(r = (0,
        ee.copyBytes)(r));
        const a = Fu(o, c, r, i);
        return (0,
        ee.clean)(...s),
        a
    }
    return (0,
    be.bytes)(e),
    (0,
    be.bytes)(t, Xe),
    {
        encrypt: (r, i) => n(r, i),
        decrypt: (r, i) => n(r, i)
    }
}),
xe.ecb = (0,
ee.wrapCipher)({
    blockSize: 16
}, function(e, t={}) {
    (0,
    be.bytes)(e);
    const n = !t.disablePadding;
    return {
        encrypt(r, i) {
            const {b: o, o: c, out: s} = Qa(r, n, i)
              , a = vt(e);
            let l = 0;
            for (; l + 4 <= o.length; ) {
                const {s0: u, s1: d, s2: f, s3: h} = qe(a, o[l + 0], o[l + 1], o[l + 2], o[l + 3]);
                c[l++] = u,
                c[l++] = d,
                c[l++] = f,
                c[l++] = h
            }
            if (n) {
                const u = tc(r.subarray(4 * l))
                  , {s0: d, s1: f, s2: h, s3: g} = qe(a, u[0], u[1], u[2], u[3]);
                c[l++] = d,
                c[l++] = f,
                c[l++] = h,
                c[l++] = g
            }
            return (0,
            ee.clean)(a),
            s
        },
        decrypt(r, i) {
            Xa(r);
            const o = Cr(e)
              , c = Vn(r.length, i)
              , s = [o];
            (0,
            ee.isAligned32)(r) || s.push(r = (0,
            ee.copyBytes)(r));
            const a = (0,
            ee.u32)(r)
              , l = (0,
            ee.u32)(c);
            for (let u = 0; u + 4 <= a.length; ) {
                const {s0: d, s1: f, s2: h, s3: g} = _r(o, a[u + 0], a[u + 1], a[u + 2], a[u + 3]);
                l[u++] = d,
                l[u++] = f,
                l[u++] = h,
                l[u++] = g
            }
            return (0,
            ee.clean)(...s),
            ec(c, n)
        }
    }
}),
xe.cbc = (0,
ee.wrapCipher)({
    blockSize: 16,
    nonceLength: 16
}, function(e, t, n={}) {
    (0,
    be.bytes)(e),
    (0,
    be.bytes)(t, 16);
    const r = !n.disablePadding;
    return {
        encrypt(i, o) {
            const c = vt(e)
              , {b: s, o: a, out: l} = Qa(i, r, o);
            let u = t;
            const d = [c];
            (0,
            ee.isAligned32)(u) || d.push(u = (0,
            ee.copyBytes)(u));
            const f = (0,
            ee.u32)(u);
            let h = f[0]
              , g = f[1]
              , m = f[2]
              , w = f[3]
              , p = 0;
            for (; p + 4 <= s.length; )
                h ^= s[p + 0],
                g ^= s[p + 1],
                m ^= s[p + 2],
                w ^= s[p + 3],
                {s0: h, s1: g, s2: m, s3: w} = qe(c, h, g, m, w),
                a[p++] = h,
                a[p++] = g,
                a[p++] = m,
                a[p++] = w;
            if (r) {
                const k = tc(i.subarray(4 * p));
                h ^= k[0],
                g ^= k[1],
                m ^= k[2],
                w ^= k[3],
                {s0: h, s1: g, s2: m, s3: w} = qe(c, h, g, m, w),
                a[p++] = h,
                a[p++] = g,
                a[p++] = m,
                a[p++] = w
            }
            return (0,
            ee.clean)(...d),
            l
        },
        decrypt(i, o) {
            Xa(i);
            const c = Cr(e);
            let s = t;
            const a = [c];
            (0,
            ee.isAligned32)(s) || a.push(s = (0,
            ee.copyBytes)(s));
            const l = (0,
            ee.u32)(s)
              , u = Vn(i.length, o);
            (0,
            ee.isAligned32)(i) || a.push(i = (0,
            ee.copyBytes)(i));
            const d = (0,
            ee.u32)(i)
              , f = (0,
            ee.u32)(u);
            let h = l[0]
              , g = l[1]
              , m = l[2]
              , w = l[3];
            for (let p = 0; p + 4 <= d.length; ) {
                const k = h
                  , C = g
                  , R = m
                  , N = w;
                h = d[p + 0],
                g = d[p + 1],
                m = d[p + 2],
                w = d[p + 3];
                const {s0: U, s1: W, s2: V, s3: H} = _r(c, h, g, m, w);
                f[p++] = U ^ k,
                f[p++] = W ^ C,
                f[p++] = V ^ R,
                f[p++] = H ^ N
            }
            return (0,
            ee.clean)(...a),
            ec(u, r)
        }
    }
}),
xe.cfb = (0,
ee.wrapCipher)({
    blockSize: 16,
    nonceLength: 16
}, function(e, t) {
    function n(r, i, o) {
        (0,
        be.bytes)(r);
        const c = r.length;
        o = Vn(c, o);
        const s = vt(e);
        let a = t;
        const l = [s];
        (0,
        ee.isAligned32)(a) || l.push(a = (0,
        ee.copyBytes)(a)),
        (0,
        ee.isAligned32)(r) || l.push(r = (0,
        ee.copyBytes)(r));
        const u = (0,
        ee.u32)(r)
          , d = (0,
        ee.u32)(o)
          , f = i ? d : u
          , h = (0,
        ee.u32)(a);
        let g = h[0]
          , m = h[1]
          , w = h[2]
          , p = h[3];
        for (let C = 0; C + 4 <= u.length; ) {
            const {s0: R, s1: N, s2: U, s3: W} = qe(s, g, m, w, p);
            d[C + 0] = u[C + 0] ^ R,
            d[C + 1] = u[C + 1] ^ N,
            d[C + 2] = u[C + 2] ^ U,
            d[C + 3] = u[C + 3] ^ W,
            g = f[C++],
            m = f[C++],
            w = f[C++],
            p = f[C++]
        }
        const k = Xe * Math.floor(u.length / 4);
        if (k < c) {
            ({s0: g, s1: m, s2: w, s3: p} = qe(s, g, m, w, p));
            const C = (0,
            ee.u8)(new Uint32Array([g, m, w, p]));
            for (let R = k, N = 0; R < c; R++,
            N++)
                o[R] = r[R] ^ C[N];
            (0,
            ee.clean)(C)
        }
        return (0,
        ee.clean)(...l),
        o
    }
    return (0,
    be.bytes)(e),
    (0,
    be.bytes)(t, 16),
    {
        encrypt: (r, i) => n(r, !0, i),
        decrypt: (r, i) => n(r, !1, i)
    }
}),
xe.gcm = (0,
ee.wrapCipher)({
    blockSize: 16,
    nonceLength: 12,
    tagLength: 16
}, function(e, t, n) {
    if ((0,
    be.bytes)(e),
    (0,
    be.bytes)(t),
    n !== void 0 && (0,
    be.bytes)(n),
    t.length < 8)
        throw new Error("aes/gcm: invalid nonce length");
    const r = 16;
    function i(c, s, a) {
        const l = zu(ls.ghash, !1, c, a, n);
        for (let u = 0; u < s.length; u++)
            l[u] ^= s[u];
        return l
    }
    function o() {
        const c = vt(e)
          , s = Yr.slice()
          , a = Yr.slice();
        if (Un(c, !1, a, a, s),
        t.length === 12)
            a.set(t);
        else {
            const l = Yr.slice()
              , u = (0,
            ee.createView)(l);
            (0,
            ee.setBigUint64)(u, 8, BigInt(8 * t.length), !1);
            const d = ls.ghash.create(s).update(t).update(l);
            d.digestInto(a),
            d.destroy()
        }
        return {
            xk: c,
            authKey: s,
            counter: a,
            tagMask: Un(c, !1, a, Yr)
        }
    }
    return {
        encrypt(c) {
            (0,
            be.bytes)(c);
            const {xk: s, authKey: a, counter: l, tagMask: u} = o()
              , d = new Uint8Array(c.length + r)
              , f = [s, a, l, u];
            (0,
            ee.isAligned32)(c) || f.push(c = (0,
            ee.copyBytes)(c)),
            Un(s, !1, l, c, d);
            const h = i(a, u, d.subarray(0, d.length - r));
            return f.push(h),
            d.set(h, c.length),
            (0,
            ee.clean)(...f),
            d
        },
        decrypt(c) {
            if ((0,
            be.bytes)(c),
            c.length < r)
                throw new Error("aes/gcm: ciphertext less than tagLen (16)");
            const {xk: s, authKey: a, counter: l, tagMask: u} = o()
              , d = [s, a, u, l];
            (0,
            ee.isAligned32)(c) || d.push(c = (0,
            ee.copyBytes)(c));
            const f = c.subarray(0, -16)
              , h = c.subarray(-16)
              , g = i(a, u, f);
            if (d.push(g),
            !(0,
            ee.equalBytes)(g, h))
                throw new Error("aes/gcm: invalid ghash tag");
            const m = Un(s, !1, l, f);
            return (0,
            ee.clean)(...d),
            m
        }
    }
});
const Jr = (e, t, n) => r => {
    if (!Number.isSafeInteger(r) || t > r || r > n)
        throw new Error(`${e}: invalid value=${r}, must be [${t}..${n}]`)
}
;
function qu(e) {
    return e != null && typeof e == "object" && (e instanceof Uint32Array || e.constructor.name === "Uint32Array")
}
function Vu(e, t) {
    if ((0,
    be.bytes)(t, 16),
    !qu(e))
        throw new Error("_encryptBlock accepts result of expandKeyLE");
    const n = (0,
    ee.u32)(t);
    let {s0: r, s1: i, s2: o, s3: c} = qe(e, n[0], n[1], n[2], n[3]);
    return n[0] = r,
    n[1] = i,
    n[2] = o,
    n[3] = c,
    t
}
function Wu(e, t) {
    if ((0,
    be.bytes)(t, 16),
    !qu(e))
        throw new Error("_decryptBlock accepts result of expandKeyLE");
    const n = (0,
    ee.u32)(t);
    let {s0: r, s1: i, s2: o, s3: c} = _r(e, n[0], n[1], n[2], n[3]);
    return n[0] = r,
    n[1] = i,
    n[2] = o,
    n[3] = c,
    t
}
xe.siv = (0,
ee.wrapCipher)({
    blockSize: 16,
    nonceLength: 12,
    tagLength: 16
}, function(e, t, n) {
    const r = Jr("AAD", 0, 68719476736)
      , i = Jr("plaintext", 0, 2 ** 36)
      , o = Jr("nonce", 12, 12)
      , c = Jr("ciphertext", 16, 2 ** 36 + 16);
    function s() {
        const u = vt(e)
          , d = new Uint8Array(e.length)
          , f = new Uint8Array(16)
          , h = [u, d];
        let g = t;
        (0,
        ee.isAligned32)(g) || h.push(g = (0,
        ee.copyBytes)(g));
        const m = (0,
        ee.u32)(g);
        let w = 0
          , p = m[0]
          , k = m[1]
          , C = m[2]
          , R = 0;
        for (const U of [f, d].map(ee.u32)) {
            const W = (0,
            ee.u32)(U);
            for (let V = 0; V < W.length; V += 2) {
                const {s0: H, s1: K} = qe(u, w, p, k, C);
                W[V + 0] = H,
                W[V + 1] = K,
                w = ++R
            }
        }
        const N = {
            authKey: f,
            encKey: vt(d)
        };
        return (0,
        ee.clean)(...h),
        N
    }
    function a(u, d, f) {
        const h = zu(ls.polyval, !0, d, f, n);
        for (let C = 0; C < 12; C++)
            h[C] ^= t[C];
        h[15] &= 127;
        const g = (0,
        ee.u32)(h);
        let m = g[0]
          , w = g[1]
          , p = g[2]
          , k = g[3];
        return {s0: m, s1: w, s2: p, s3: k} = qe(u, m, w, p, k),
        g[0] = m,
        g[1] = w,
        g[2] = p,
        g[3] = k,
        h
    }
    function l(u, d, f) {
        let h = (0,
        ee.copyBytes)(d);
        h[15] |= 128;
        const g = Un(u, !0, h, f);
        return (0,
        ee.clean)(h),
        g
    }
    return (0,
    be.bytes)(e, 16, 24, 32),
    (0,
    be.bytes)(t),
    o(t.length),
    n !== void 0 && ((0,
    be.bytes)(n),
    r(n.length)),
    {
        encrypt(u) {
            (0,
            be.bytes)(u),
            i(u.length);
            const {encKey: d, authKey: f} = s()
              , h = a(d, f, u)
              , g = [d, f, h];
            (0,
            ee.isAligned32)(u) || g.push(u = (0,
            ee.copyBytes)(u));
            const m = new Uint8Array(u.length + 16);
            return m.set(h, u.length),
            m.set(l(d, h, u)),
            (0,
            ee.clean)(...g),
            m
        },
        decrypt(u) {
            (0,
            be.bytes)(u),
            c(u.length);
            const d = u.subarray(-16)
              , {encKey: f, authKey: h} = s()
              , g = [f, h];
            (0,
            ee.isAligned32)(u) || g.push(u = (0,
            ee.copyBytes)(u));
            const m = l(f, d, u.subarray(0, -16))
              , w = a(f, h, m);
            if (g.push(w),
            !(0,
            ee.equalBytes)(d, w))
                throw (0,
                ee.clean)(...g),
                new Error("invalid polyval tag");
            return (0,
            ee.clean)(...g),
            m
        }
    }
});
const Pi = {
    encrypt(e, t) {
        if (t.length >= 2 ** 32)
            throw new Error("plaintext should be less than 4gb");
        const n = vt(e);
        if (t.length === 16)
            Vu(n, t);
        else {
            const r = (0,
            ee.u32)(t);
            let i = r[0]
              , o = r[1];
            for (let c = 0, s = 1; c < 6; c++)
                for (let a = 2; a < r.length; a += 2,
                s++) {
                    const {s0: l, s1: u, s2: d, s3: f} = qe(n, i, o, r[a], r[a + 1]);
                    i = l,
                    o = u ^ Ri(s),
                    r[a] = d,
                    r[a + 1] = f
                }
            r[0] = i,
            r[1] = o
        }
        n.fill(0)
    },
    decrypt(e, t) {
        if (t.length - 8 >= 2 ** 32)
            throw new Error("ciphertext should be less than 4gb");
        const n = Cr(e)
          , r = t.length / 8 - 1;
        if (r === 1)
            Wu(n, t);
        else {
            const i = (0,
            ee.u32)(t);
            let o = i[0]
              , c = i[1];
            for (let s = 0, a = 6 * r; s < 6; s++)
                for (let l = 2 * r; l >= 1; l -= 2,
                a--) {
                    c ^= Ri(a);
                    const {s0: u, s1: d, s2: f, s3: h} = _r(n, o, c, i[l], i[l + 1]);
                    o = u,
                    c = d,
                    i[l] = f,
                    i[l + 1] = h
                }
            i[0] = o,
            i[1] = c
        }
        n.fill(0)
    }
}
  , nc = new Uint8Array(8).fill(166);
xe.aeskw = (0,
ee.wrapCipher)({
    blockSize: 8
}, e => ({
    encrypt(t) {
        if ((0,
        be.bytes)(t),
        !t.length || t.length % 8 != 0)
            throw new Error("invalid plaintext length");
        if (t.length === 8)
            throw new Error("8-byte keys not allowed in AESKW, use AESKWP instead");
        const n = (0,
        ee.concatBytes)(nc, t);
        return Pi.encrypt(e, n),
        n
    },
    decrypt(t) {
        if ((0,
        be.bytes)(t),
        t.length % 8 != 0 || t.length < 24)
            throw new Error("invalid ciphertext length");
        const n = (0,
        ee.copyBytes)(t);
        if (Pi.decrypt(e, n),
        !(0,
        ee.equalBytes)(n.subarray(0, 8), nc))
            throw new Error("integrity check failed");
        return n.subarray(0, 8).fill(0),
        n.subarray(8)
    }
}));
const rc = 2790873510;
xe.aeskwp = (0,
ee.wrapCipher)({
    blockSize: 8
}, e => ({
    encrypt(t) {
        if ((0,
        be.bytes)(t),
        !t.length)
            throw new Error("invalid plaintext length");
        const n = 8 * Math.ceil(t.length / 8)
          , r = new Uint8Array(8 + n);
        r.set(t, 8);
        const i = (0,
        ee.u32)(r);
        return i[0] = rc,
        i[1] = Ri(t.length),
        Pi.encrypt(e, r),
        r
    },
    decrypt(t) {
        if ((0,
        be.bytes)(t),
        t.length < 16)
            throw new Error("invalid ciphertext length");
        const n = (0,
        ee.copyBytes)(t)
          , r = (0,
        ee.u32)(n);
        Pi.decrypt(e, n);
        const i = Ri(r[1]) >>> 0
          , o = 8 * Math.ceil(i / 8);
        if (r[0] !== rc || n.length - 8 !== o)
            throw new Error("integrity check failed");
        for (let c = i; c < o; c++)
            if (n[8 + c] !== 0)
                throw new Error("integrity check failed");
        return n.subarray(0, 8).fill(0),
        n.subarray(8, 8 + i)
    }
})),
xe.unsafe = {
    expandKeyLE: vt,
    expandKeyDecLE: Cr,
    encrypt: qe,
    decrypt: _r,
    encryptBlock: Vu,
    decryptBlock: Wu,
    ctrCounter: Fu,
    ctr32: Un
},
Object.defineProperty(qn, "__esModule", {
    value: !0
}),
qn.aes256cbc = qn.aes256gcm = void 0;
var Gu = xe;
qn.aes256gcm = function(e, t, n) {
    return (0,
    Gu.gcm)(e, t, n)
}
;
qn.aes256cbc = function(e, t, n) {
    return (0,
    Gu.cbc)(e, t)
}
;
var Oi = {}
  , Zu = {}
  , Hn = {};
Object.defineProperty(Hn, "__esModule", {
    value: !0
}),
Hn.sigma = void 0,
Hn.rotl = function(e, t) {
    return e << t | e >>> 32 - t
}
,
Hn.createCipher = function(e, t) {
    const {allowShortKeys: n, extendNonceFn: r, counterLength: i, counterRight: o, rounds: c} = (0,
    ut.checkOpts)({
        allowShortKeys: !1,
        counterLength: 8,
        counterRight: !1,
        rounds: 20
    }, t);
    if (typeof e != "function")
        throw new Error("core must be a function");
    return (0,
    Nt.number)(i),
    (0,
    Nt.number)(c),
    (0,
    Nt.bool)(o),
    (0,
    Nt.bool)(n),
    (s, a, l, u, d=0) => {
        (0,
        Nt.bytes)(s),
        (0,
        Nt.bytes)(a),
        (0,
        Nt.bytes)(l);
        const f = l.length;
        if (u === void 0 && (u = new Uint8Array(f)),
        (0,
        Nt.bytes)(u),
        (0,
        Nt.number)(d),
        d < 0 || d >= ic)
            throw new Error("arx: counter overflow");
        if (u.length < f)
            throw new Error(`arx: output (${u.length}) is shorter than data (${f})`);
        const h = [];
        let g, m, w = s.length;
        if (w === 32)
            h.push(g = (0,
            ut.copyBytes)(s)),
            m = Ju;
        else {
            if (w !== 16 || !n)
                throw new Error(`arx: invalid 32-byte key, got length=${w}`);
            g = new Uint8Array(32),
            g.set(s),
            g.set(s, 16),
            m = Fh,
            h.push(g)
        }
        Lo(a) || h.push(a = (0,
        ut.copyBytes)(a));
        const p = (0,
        ut.u32)(g);
        if (r) {
            if (a.length !== 24)
                throw new Error("arx: extended nonce must be 24 bytes");
            r(m, p, (0,
            ut.u32)(a.subarray(0, 16)), p),
            a = a.subarray(16)
        }
        const k = 16 - i;
        if (k !== a.length)
            throw new Error(`arx: nonce must be ${k} or 16 bytes`);
        if (k !== 12) {
            const R = new Uint8Array(12);
            R.set(a, o ? 0 : 12 - a.length),
            a = R,
            h.push(a)
        }
        const C = (0,
        ut.u32)(a);
        return function(R, N, U, W, V, H, K, Z) {
            const j = V.length
              , D = new Uint8Array(Xr)
              , T = (0,
            ut.u32)(D)
              , _ = Lo(V) && Lo(H)
              , P = _ ? (0,
            ut.u32)(V) : oc
              , $ = _ ? (0,
            ut.u32)(H) : oc;
            for (let y = 0; y < j; K++) {
                if (R(N, U, W, T, K, Z),
                K >= ic)
                    throw new Error("arx: counter overflow");
                const E = Math.min(Xr, j - y);
                if (_ && E === Xr) {
                    const M = y / 4;
                    if (y % 4 != 0)
                        throw new Error("arx: invalid block position");
                    for (let A, b = 0; b < zh; b++)
                        A = M + b,
                        $[A] = P[A] ^ T[b];
                    y += Xr
                } else {
                    for (let M, A = 0; A < E; A++)
                        M = y + A,
                        H[M] = V[M] ^ D[A];
                    y += E
                }
            }
        }(e, m, p, C, l, u, d, c),
        (0,
        ut.clean)(...h),
        u
    }
}
;
const Nt = Ke
  , ut = ot
  , Yu = e => Uint8Array.from(e.split("").map(t => t.charCodeAt(0)))
  , Uh = Yu("expand 16-byte k")
  , Hh = Yu("expand 32-byte k")
  , Fh = (0,
ut.u32)(Uh)
  , Ju = (0,
ut.u32)(Hh);
function Lo(e) {
    return e.byteOffset % 4 == 0
}
Hn.sigma = Ju.slice();
const Xr = 64
  , zh = 16
  , ic = 2 ** 32 - 1
  , oc = new Uint32Array;
var fr = {};
Object.defineProperty(fr, "__esModule", {
    value: !0
}),
fr.poly1305 = void 0,
fr.wrapConstructorWithKey = Xu;
const Qr = Ke
  , cr = ot
  , Ie = (e, t) => 255 & e[t++] | (255 & e[t++]) << 8;
class qh {
    constructor(t) {
        this.blockLen = 16,
        this.outputLen = 16,
        this.buffer = new Uint8Array(16),
        this.r = new Uint16Array(10),
        this.h = new Uint16Array(10),
        this.pad = new Uint16Array(8),
        this.pos = 0,
        this.finished = !1,
        t = (0,
        cr.toBytes)(t),
        (0,
        Qr.bytes)(t, 32);
        const n = Ie(t, 0)
          , r = Ie(t, 2)
          , i = Ie(t, 4)
          , o = Ie(t, 6)
          , c = Ie(t, 8)
          , s = Ie(t, 10)
          , a = Ie(t, 12)
          , l = Ie(t, 14);
        this.r[0] = 8191 & n,
        this.r[1] = 8191 & (n >>> 13 | r << 3),
        this.r[2] = 7939 & (r >>> 10 | i << 6),
        this.r[3] = 8191 & (i >>> 7 | o << 9),
        this.r[4] = 255 & (o >>> 4 | c << 12),
        this.r[5] = c >>> 1 & 8190,
        this.r[6] = 8191 & (c >>> 14 | s << 2),
        this.r[7] = 8065 & (s >>> 11 | a << 5),
        this.r[8] = 8191 & (a >>> 8 | l << 8),
        this.r[9] = l >>> 5 & 127;
        for (let u = 0; u < 8; u++)
            this.pad[u] = Ie(t, 16 + 2 * u)
    }
    process(t, n, r=!1) {
        const i = r ? 0 : 2048
          , {h: o, r: c} = this
          , s = c[0]
          , a = c[1]
          , l = c[2]
          , u = c[3]
          , d = c[4]
          , f = c[5]
          , h = c[6]
          , g = c[7]
          , m = c[8]
          , w = c[9]
          , p = Ie(t, n + 0)
          , k = Ie(t, n + 2)
          , C = Ie(t, n + 4)
          , R = Ie(t, n + 6)
          , N = Ie(t, n + 8)
          , U = Ie(t, n + 10)
          , W = Ie(t, n + 12)
          , V = Ie(t, n + 14);
        let H = o[0] + (8191 & p)
          , K = o[1] + (8191 & (p >>> 13 | k << 3))
          , Z = o[2] + (8191 & (k >>> 10 | C << 6))
          , j = o[3] + (8191 & (C >>> 7 | R << 9))
          , D = o[4] + (8191 & (R >>> 4 | N << 12))
          , T = o[5] + (N >>> 1 & 8191)
          , _ = o[6] + (8191 & (N >>> 14 | U << 2))
          , P = o[7] + (8191 & (U >>> 11 | W << 5))
          , $ = o[8] + (8191 & (W >>> 8 | V << 8))
          , y = o[9] + (V >>> 5 | i)
          , E = 0
          , M = E + H * s + K * (5 * w) + Z * (5 * m) + j * (5 * g) + D * (5 * h);
        E = M >>> 13,
        M &= 8191,
        M += T * (5 * f) + _ * (5 * d) + P * (5 * u) + $ * (5 * l) + y * (5 * a),
        E += M >>> 13,
        M &= 8191;
        let A = E + H * a + K * s + Z * (5 * w) + j * (5 * m) + D * (5 * g);
        E = A >>> 13,
        A &= 8191,
        A += T * (5 * h) + _ * (5 * f) + P * (5 * d) + $ * (5 * u) + y * (5 * l),
        E += A >>> 13,
        A &= 8191;
        let b = E + H * l + K * a + Z * s + j * (5 * w) + D * (5 * m);
        E = b >>> 13,
        b &= 8191,
        b += T * (5 * g) + _ * (5 * h) + P * (5 * f) + $ * (5 * d) + y * (5 * u),
        E += b >>> 13,
        b &= 8191;
        let v = E + H * u + K * l + Z * a + j * s + D * (5 * w);
        E = v >>> 13,
        v &= 8191,
        v += T * (5 * m) + _ * (5 * g) + P * (5 * h) + $ * (5 * f) + y * (5 * d),
        E += v >>> 13,
        v &= 8191;
        let S = E + H * d + K * u + Z * l + j * a + D * s;
        E = S >>> 13,
        S &= 8191,
        S += T * (5 * w) + _ * (5 * m) + P * (5 * g) + $ * (5 * h) + y * (5 * f),
        E += S >>> 13,
        S &= 8191;
        let x = E + H * f + K * d + Z * u + j * l + D * a;
        E = x >>> 13,
        x &= 8191,
        x += T * s + _ * (5 * w) + P * (5 * m) + $ * (5 * g) + y * (5 * h),
        E += x >>> 13,
        x &= 8191;
        let L = E + H * h + K * f + Z * d + j * u + D * l;
        E = L >>> 13,
        L &= 8191,
        L += T * a + _ * s + P * (5 * w) + $ * (5 * m) + y * (5 * g),
        E += L >>> 13,
        L &= 8191;
        let I = E + H * g + K * h + Z * f + j * d + D * u;
        E = I >>> 13,
        I &= 8191,
        I += T * l + _ * a + P * s + $ * (5 * w) + y * (5 * m),
        E += I >>> 13,
        I &= 8191;
        let B = E + H * m + K * g + Z * h + j * f + D * d;
        E = B >>> 13,
        B &= 8191,
        B += T * u + _ * l + P * a + $ * s + y * (5 * w),
        E += B >>> 13,
        B &= 8191;
        let F = E + H * w + K * m + Z * g + j * h + D * f;
        E = F >>> 13,
        F &= 8191,
        F += T * d + _ * u + P * l + $ * a + y * s,
        E += F >>> 13,
        F &= 8191,
        E = (E << 2) + E | 0,
        E = E + M | 0,
        M = 8191 & E,
        E >>>= 13,
        A += E,
        o[0] = M,
        o[1] = A,
        o[2] = b,
        o[3] = v,
        o[4] = S,
        o[5] = x,
        o[6] = L,
        o[7] = I,
        o[8] = B,
        o[9] = F
    }
    finalize() {
        const {h: t, pad: n} = this
          , r = new Uint16Array(10);
        let i = t[1] >>> 13;
        t[1] &= 8191;
        for (let s = 2; s < 10; s++)
            t[s] += i,
            i = t[s] >>> 13,
            t[s] &= 8191;
        t[0] += 5 * i,
        i = t[0] >>> 13,
        t[0] &= 8191,
        t[1] += i,
        i = t[1] >>> 13,
        t[1] &= 8191,
        t[2] += i,
        r[0] = t[0] + 5,
        i = r[0] >>> 13,
        r[0] &= 8191;
        for (let s = 1; s < 10; s++)
            r[s] = t[s] + i,
            i = r[s] >>> 13,
            r[s] &= 8191;
        r[9] -= 8192;
        let o = (1 ^ i) - 1;
        for (let s = 0; s < 10; s++)
            r[s] &= o;
        o = ~o;
        for (let s = 0; s < 10; s++)
            t[s] = t[s] & o | r[s];
        t[0] = 65535 & (t[0] | t[1] << 13),
        t[1] = 65535 & (t[1] >>> 3 | t[2] << 10),
        t[2] = 65535 & (t[2] >>> 6 | t[3] << 7),
        t[3] = 65535 & (t[3] >>> 9 | t[4] << 4),
        t[4] = 65535 & (t[4] >>> 12 | t[5] << 1 | t[6] << 14),
        t[5] = 65535 & (t[6] >>> 2 | t[7] << 11),
        t[6] = 65535 & (t[7] >>> 5 | t[8] << 8),
        t[7] = 65535 & (t[8] >>> 8 | t[9] << 5);
        let c = t[0] + n[0];
        t[0] = 65535 & c;
        for (let s = 1; s < 8; s++)
            c = (t[s] + n[s] | 0) + (c >>> 16) | 0,
            t[s] = 65535 & c;
        (0,
        cr.clean)(r)
    }
    update(t) {
        (0,
        Qr.exists)(this);
        const {buffer: n, blockLen: r} = this
          , i = (t = (0,
        cr.toBytes)(t)).length;
        for (let o = 0; o < i; ) {
            const c = Math.min(r - this.pos, i - o);
            if (c !== r)
                n.set(t.subarray(o, o + c), this.pos),
                this.pos += c,
                o += c,
                this.pos === r && (this.process(n, 0, !1),
                this.pos = 0);
            else
                for (; r <= i - o; o += r)
                    this.process(t, o)
        }
        return this
    }
    destroy() {
        (0,
        cr.clean)(this.h, this.r, this.buffer, this.pad)
    }
    digestInto(t) {
        (0,
        Qr.exists)(this),
        (0,
        Qr.output)(t, this),
        this.finished = !0;
        const {buffer: n, h: r} = this;
        let {pos: i} = this;
        if (i) {
            for (n[i++] = 1; i < 16; i++)
                n[i] = 0;
            this.process(n, 0, !0)
        }
        this.finalize();
        let o = 0;
        for (let c = 0; c < 8; c++)
            t[o++] = r[c] >>> 0,
            t[o++] = r[c] >>> 8;
        return t
    }
    digest() {
        const {buffer: t, outputLen: n} = this;
        this.digestInto(t);
        const r = t.slice(0, n);
        return this.destroy(),
        r
    }
}
function Xu(e) {
    const t = (r, i) => e(i).update((0,
    cr.toBytes)(r)).digest()
      , n = e(new Uint8Array(32));
    return t.outputLen = n.outputLen,
    t.blockLen = n.blockLen,
    t.create = r => e(r),
    t
}
fr.poly1305 = Xu(e => new qh(e)),
function(e) {
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.xchacha20poly1305 = e.chacha20poly1305 = e._poly1305_aead = e.chacha12 = e.chacha8 = e.xchacha20 = e.chacha20 = e.chacha20orig = void 0,
    e.hchacha = c;
    const t = Hn
      , n = Ke
      , r = fr
      , i = ot;
    function o(d, f, h, g, m, w=20) {
        let p = d[0]
          , k = d[1]
          , C = d[2]
          , R = d[3]
          , N = f[0]
          , U = f[1]
          , W = f[2]
          , V = f[3]
          , H = f[4]
          , K = f[5]
          , Z = f[6]
          , j = f[7]
          , D = m
          , T = h[0]
          , _ = h[1]
          , P = h[2]
          , $ = p
          , y = k
          , E = C
          , M = R
          , A = N
          , b = U
          , v = W
          , S = V
          , x = H
          , L = K
          , I = Z
          , B = j
          , F = D
          , z = T
          , Y = _
          , Q = P;
        for (let se = 0; se < w; se += 2)
            $ = $ + A | 0,
            F = (0,
            t.rotl)(F ^ $, 16),
            x = x + F | 0,
            A = (0,
            t.rotl)(A ^ x, 12),
            $ = $ + A | 0,
            F = (0,
            t.rotl)(F ^ $, 8),
            x = x + F | 0,
            A = (0,
            t.rotl)(A ^ x, 7),
            y = y + b | 0,
            z = (0,
            t.rotl)(z ^ y, 16),
            L = L + z | 0,
            b = (0,
            t.rotl)(b ^ L, 12),
            y = y + b | 0,
            z = (0,
            t.rotl)(z ^ y, 8),
            L = L + z | 0,
            b = (0,
            t.rotl)(b ^ L, 7),
            E = E + v | 0,
            Y = (0,
            t.rotl)(Y ^ E, 16),
            I = I + Y | 0,
            v = (0,
            t.rotl)(v ^ I, 12),
            E = E + v | 0,
            Y = (0,
            t.rotl)(Y ^ E, 8),
            I = I + Y | 0,
            v = (0,
            t.rotl)(v ^ I, 7),
            M = M + S | 0,
            Q = (0,
            t.rotl)(Q ^ M, 16),
            B = B + Q | 0,
            S = (0,
            t.rotl)(S ^ B, 12),
            M = M + S | 0,
            Q = (0,
            t.rotl)(Q ^ M, 8),
            B = B + Q | 0,
            S = (0,
            t.rotl)(S ^ B, 7),
            $ = $ + b | 0,
            Q = (0,
            t.rotl)(Q ^ $, 16),
            I = I + Q | 0,
            b = (0,
            t.rotl)(b ^ I, 12),
            $ = $ + b | 0,
            Q = (0,
            t.rotl)(Q ^ $, 8),
            I = I + Q | 0,
            b = (0,
            t.rotl)(b ^ I, 7),
            y = y + v | 0,
            F = (0,
            t.rotl)(F ^ y, 16),
            B = B + F | 0,
            v = (0,
            t.rotl)(v ^ B, 12),
            y = y + v | 0,
            F = (0,
            t.rotl)(F ^ y, 8),
            B = B + F | 0,
            v = (0,
            t.rotl)(v ^ B, 7),
            E = E + S | 0,
            z = (0,
            t.rotl)(z ^ E, 16),
            x = x + z | 0,
            S = (0,
            t.rotl)(S ^ x, 12),
            E = E + S | 0,
            z = (0,
            t.rotl)(z ^ E, 8),
            x = x + z | 0,
            S = (0,
            t.rotl)(S ^ x, 7),
            M = M + A | 0,
            Y = (0,
            t.rotl)(Y ^ M, 16),
            L = L + Y | 0,
            A = (0,
            t.rotl)(A ^ L, 12),
            M = M + A | 0,
            Y = (0,
            t.rotl)(Y ^ M, 8),
            L = L + Y | 0,
            A = (0,
            t.rotl)(A ^ L, 7);
        let ne = 0;
        g[ne++] = p + $ | 0,
        g[ne++] = k + y | 0,
        g[ne++] = C + E | 0,
        g[ne++] = R + M | 0,
        g[ne++] = N + A | 0,
        g[ne++] = U + b | 0,
        g[ne++] = W + v | 0,
        g[ne++] = V + S | 0,
        g[ne++] = H + x | 0,
        g[ne++] = K + L | 0,
        g[ne++] = Z + I | 0,
        g[ne++] = j + B | 0,
        g[ne++] = D + F | 0,
        g[ne++] = T + z | 0,
        g[ne++] = _ + Y | 0,
        g[ne++] = P + Q | 0
    }
    function c(d, f, h, g) {
        let m = d[0]
          , w = d[1]
          , p = d[2]
          , k = d[3]
          , C = f[0]
          , R = f[1]
          , N = f[2]
          , U = f[3]
          , W = f[4]
          , V = f[5]
          , H = f[6]
          , K = f[7]
          , Z = h[0]
          , j = h[1]
          , D = h[2]
          , T = h[3];
        for (let P = 0; P < 20; P += 2)
            m = m + C | 0,
            Z = (0,
            t.rotl)(Z ^ m, 16),
            W = W + Z | 0,
            C = (0,
            t.rotl)(C ^ W, 12),
            m = m + C | 0,
            Z = (0,
            t.rotl)(Z ^ m, 8),
            W = W + Z | 0,
            C = (0,
            t.rotl)(C ^ W, 7),
            w = w + R | 0,
            j = (0,
            t.rotl)(j ^ w, 16),
            V = V + j | 0,
            R = (0,
            t.rotl)(R ^ V, 12),
            w = w + R | 0,
            j = (0,
            t.rotl)(j ^ w, 8),
            V = V + j | 0,
            R = (0,
            t.rotl)(R ^ V, 7),
            p = p + N | 0,
            D = (0,
            t.rotl)(D ^ p, 16),
            H = H + D | 0,
            N = (0,
            t.rotl)(N ^ H, 12),
            p = p + N | 0,
            D = (0,
            t.rotl)(D ^ p, 8),
            H = H + D | 0,
            N = (0,
            t.rotl)(N ^ H, 7),
            k = k + U | 0,
            T = (0,
            t.rotl)(T ^ k, 16),
            K = K + T | 0,
            U = (0,
            t.rotl)(U ^ K, 12),
            k = k + U | 0,
            T = (0,
            t.rotl)(T ^ k, 8),
            K = K + T | 0,
            U = (0,
            t.rotl)(U ^ K, 7),
            m = m + R | 0,
            T = (0,
            t.rotl)(T ^ m, 16),
            H = H + T | 0,
            R = (0,
            t.rotl)(R ^ H, 12),
            m = m + R | 0,
            T = (0,
            t.rotl)(T ^ m, 8),
            H = H + T | 0,
            R = (0,
            t.rotl)(R ^ H, 7),
            w = w + N | 0,
            Z = (0,
            t.rotl)(Z ^ w, 16),
            K = K + Z | 0,
            N = (0,
            t.rotl)(N ^ K, 12),
            w = w + N | 0,
            Z = (0,
            t.rotl)(Z ^ w, 8),
            K = K + Z | 0,
            N = (0,
            t.rotl)(N ^ K, 7),
            p = p + U | 0,
            j = (0,
            t.rotl)(j ^ p, 16),
            W = W + j | 0,
            U = (0,
            t.rotl)(U ^ W, 12),
            p = p + U | 0,
            j = (0,
            t.rotl)(j ^ p, 8),
            W = W + j | 0,
            U = (0,
            t.rotl)(U ^ W, 7),
            k = k + C | 0,
            D = (0,
            t.rotl)(D ^ k, 16),
            V = V + D | 0,
            C = (0,
            t.rotl)(C ^ V, 12),
            k = k + C | 0,
            D = (0,
            t.rotl)(D ^ k, 8),
            V = V + D | 0,
            C = (0,
            t.rotl)(C ^ V, 7);
        let _ = 0;
        g[_++] = m,
        g[_++] = w,
        g[_++] = p,
        g[_++] = k,
        g[_++] = Z,
        g[_++] = j,
        g[_++] = D,
        g[_++] = T
    }
    e.chacha20orig = (0,
    t.createCipher)(o, {
        counterRight: !1,
        counterLength: 8,
        allowShortKeys: !0
    }),
    e.chacha20 = (0,
    t.createCipher)(o, {
        counterRight: !1,
        counterLength: 4,
        allowShortKeys: !1
    }),
    e.xchacha20 = (0,
    t.createCipher)(o, {
        counterRight: !1,
        counterLength: 8,
        extendNonceFn: c,
        allowShortKeys: !1
    }),
    e.chacha8 = (0,
    t.createCipher)(o, {
        counterRight: !1,
        counterLength: 4,
        rounds: 8
    }),
    e.chacha12 = (0,
    t.createCipher)(o, {
        counterRight: !1,
        counterLength: 4,
        rounds: 12
    });
    const s = new Uint8Array(16)
      , a = (d, f) => {
        d.update(f);
        const h = f.length % 16;
        h && d.update(s.subarray(h))
    }
      , l = new Uint8Array(32);
    function u(d, f, h, g, m) {
        const w = d(f, h, l)
          , p = r.poly1305.create(w);
        m && a(p, m),
        a(p, g);
        const k = new Uint8Array(16)
          , C = (0,
        i.createView)(k);
        (0,
        i.setBigUint64)(C, 0, BigInt(m ? m.length : 0), !0),
        (0,
        i.setBigUint64)(C, 8, BigInt(g.length), !0),
        p.update(k);
        const R = p.digest();
        return (0,
        i.clean)(w, k),
        R
    }
    e._poly1305_aead = d => (f, h, g) => ((0,
    n.bytes)(f, 32),
    (0,
    n.bytes)(h),
    {
        encrypt(w, p) {
            const k = w.length
              , C = k + 16;
            p ? (0,
            n.bytes)(p, C) : p = new Uint8Array(C),
            d(f, h, w, p, 1);
            const R = u(d, f, h, p.subarray(0, -16), g);
            return p.set(R, k),
            (0,
            i.clean)(R),
            p
        },
        decrypt(w, p) {
            const k = w.length
              , C = k - 16;
            if (k < 16)
                throw new Error("encrypted data must be at least 16 bytes");
            p ? (0,
            n.bytes)(p, C) : p = new Uint8Array(C);
            const R = w.subarray(0, -16)
              , N = w.subarray(-16)
              , U = u(d, f, h, R, g);
            if (!(0,
            i.equalBytes)(N, U))
                throw new Error("invalid tag");
            return d(f, h, R, p, 1),
            (0,
            i.clean)(U),
            p
        }
    }),
    e.chacha20poly1305 = (0,
    i.wrapCipher)({
        blockSize: 64,
        nonceLength: 12,
        tagLength: 16
    }, (0,
    e._poly1305_aead)(e.chacha20)),
    e.xchacha20poly1305 = (0,
    i.wrapCipher)({
        blockSize: 64,
        nonceLength: 24,
        tagLength: 16
    }, (0,
    e._poly1305_aead)(e.xchacha20))
}(Zu),
Object.defineProperty(Oi, "__esModule", {
    value: !0
}),
Oi.xchacha20 = void 0;
var On, sc, ir, Vh = Zu;
Oi.xchacha20 = function(e, t, n) {
    return (0,
    Vh.xchacha20poly1305)(e, t, n)
}
,
function(e) {
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.aesDecrypt = e.aesEncrypt = e.symDecrypt = e.symEncrypt = void 0;
    var t = ot
      , n = Ns
      , r = qn
      , i = Oi
      , o = wr
      , c = Re;
    e.symEncrypt = function(u, d, f) {
        return s(a, u, d, f)
    }
    ;
    function s(u, d, f, h) {
        var g = (0,
        o.symmetricAlgorithm)();
        if (g === "aes-256-gcm")
            return u(r.aes256gcm, d, f, (0,
            o.symmetricNonceLength)(), c.AEAD_TAG_LENGTH, h);
        if (g === "xchacha20")
            return u(i.xchacha20, d, f, c.XCHACHA20_NONCE_LENGTH, c.AEAD_TAG_LENGTH, h);
        if (g === "aes-256-cbc")
            return u(r.aes256cbc, d, f, 16, 0);
        throw new Error("Not implemented")
    }
    function a(u, d, f, h, g, m) {
        var w = (0,
        n.randomBytes)(h)
          , p = u(d, w, m).encrypt(f);
        if (g === 0)
            return (0,
            t.concatBytes)(w, p);
        var k = p.length - g
          , C = p.subarray(0, k)
          , R = p.subarray(k);
        return (0,
        t.concatBytes)(w, R, C)
    }
    function l(u, d, f, h, g, m) {
        var w = f.subarray(0, h)
          , p = u(d, Uint8Array.from(w), m)
          , k = f.subarray(h);
        if (g === 0)
            return p.decrypt(k);
        var C = k.subarray(0, g)
          , R = k.subarray(g);
        return p.decrypt((0,
        t.concatBytes)(R, C))
    }
    e.symDecrypt = function(u, d, f) {
        return s(l, u, d, f)
    }
    ,
    e.aesEncrypt = e.symEncrypt,
    e.aesDecrypt = e.symDecrypt
}(Ya),
On = eo,
sc = pt && pt.__createBinding || (Object.create ? function(e, t, n, r) {
    r === void 0 && (r = n);
    var i = Object.getOwnPropertyDescriptor(t, n);
    i && !("get"in i ? !t.__esModule : i.writable || i.configurable) || (i = {
        enumerable: !0,
        get: function() {
            return t[n]
        }
    }),
    Object.defineProperty(e, r, i)
}
: function(e, t, n, r) {
    r === void 0 && (r = n),
    e[r] = t[n]
}
),
ir = pt && pt.__exportStar || function(e, t) {
    for (var n in e)
        n === "default" || Object.prototype.hasOwnProperty.call(t, n) || sc(t, e, n)
}
,
Object.defineProperty(On, "__esModule", {
    value: !0
}),
ir(eu, On),
ir(Nu, On),
ir(as, On),
ir(Ya, On);
var Sr = {};
Object.defineProperty(Sr, "__esModule", {
    value: !0
}),
Sr.PublicKey = void 0;
var ac = ot
  , ei = eo
  , Wh = function() {
    function e(t) {
        this.data = (0,
        ei.convertPublicKeyFormat)(t, !0)
    }
    return e.fromHex = function(t) {
        return new e((0,
        ei.hexToPublicKey)(t))
    }
    ,
    Object.defineProperty(e.prototype, "uncompressed", {
        get: function() {
            return J.from((0,
            ei.convertPublicKeyFormat)(this.data, !1))
        },
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(e.prototype, "compressed", {
        get: function() {
            return J.from(this.data)
        },
        enumerable: !1,
        configurable: !0
    }),
    e.prototype.toHex = function(t) {
        return t === void 0 && (t = !0),
        (0,
        ac.bytesToHex)(t ? this.data : this.uncompressed)
    }
    ,
    e.prototype.decapsulate = function(t, n) {
        n === void 0 && (n = !1);
        var r = n ? this.data : this.uncompressed
          , i = t.multiply(this, n);
        return (0,
        ei.getSharedKey)(r, i)
    }
    ,
    e.prototype.equals = function(t) {
        return (0,
        ac.equalBytes)(this.data, t.data)
    }
    ,
    e
}();
Sr.PublicKey = Wh,
Object.defineProperty(Mi, "__esModule", {
    value: !0
}),
Mi.PrivateKey = void 0;
var cc = ot
  , In = eo
  , Gh = Sr
  , Zh = function() {
    function e(t) {
        if (t === void 0)
            this.data = (0,
            In.getValidSecret)();
        else {
            if (!(0,
            In.isValidPrivateKey)(t))
                throw new Error("Invalid private key");
            this.data = t
        }
        this.publicKey = new Gh.PublicKey((0,
        In.getPublicKey)(this.data))
    }
    return e.fromHex = function(t) {
        return new e((0,
        In.decodeHex)(t))
    }
    ,
    Object.defineProperty(e.prototype, "secret", {
        get: function() {
            return J.from(this.data)
        },
        enumerable: !1,
        configurable: !0
    }),
    e.prototype.toHex = function() {
        return (0,
        cc.bytesToHex)(this.data)
    }
    ,
    e.prototype.encapsulate = function(t, n) {
        n === void 0 && (n = !1);
        var r = n ? this.publicKey.compressed : this.publicKey.uncompressed
          , i = this.multiply(t, n);
        return (0,
        In.getSharedKey)(r, i)
    }
    ,
    e.prototype.multiply = function(t, n) {
        return n === void 0 && (n = !1),
        (0,
        In.getSharedPoint)(this.data, t.compressed, n)
    }
    ,
    e.prototype.equals = function(t) {
        return (0,
        cc.equalBytes)(this.data, t.data)
    }
    ,
    e
}();
Mi.PrivateKey = Zh,
function(e) {
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.PublicKey = e.PrivateKey = void 0;
    var t = Mi;
    Object.defineProperty(e, "PrivateKey", {
        enumerable: !0,
        get: function() {
            return t.PrivateKey
        }
    });
    var n = Sr;
    Object.defineProperty(e, "PublicKey", {
        enumerable: !0,
        get: function() {
            return n.PublicKey
        }
    })
}(po),
function(e) {
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.utils = e.PublicKey = e.PrivateKey = e.ECIES_CONFIG = void 0,
    e.encrypt = function(s, a) {
        var l = new r.PrivateKey
          , u = s instanceof Uint8Array ? new r.PublicKey(s) : r.PublicKey.fromHex(s)
          , d = l.encapsulate(u, (0,
        n.isHkdfKeyCompressed)())
          , f = (0,
        n.isEphemeralKeyCompressed)() ? l.publicKey.compressed : l.publicKey.uncompressed
          , h = (0,
        i.symEncrypt)(d, a);
        return J.from((0,
        t.concatBytes)(f, h))
    }
    ,
    e.decrypt = function(s, a) {
        var l = s instanceof Uint8Array ? new r.PrivateKey(s) : r.PrivateKey.fromHex(s)
          , u = (0,
        n.ephemeralKeySize)()
          , d = new r.PublicKey(a.subarray(0, u))
          , f = a.subarray(u)
          , h = d.decapsulate(l, (0,
        n.isHkdfKeyCompressed)());
        return J.from((0,
        i.symDecrypt)(h, f))
    }
    ;
    var t = ot
      , n = wr
      , r = po
      , i = eo
      , o = wr;
    Object.defineProperty(e, "ECIES_CONFIG", {
        enumerable: !0,
        get: function() {
            return o.ECIES_CONFIG
        }
    });
    var c = po;
    Object.defineProperty(e, "PrivateKey", {
        enumerable: !0,
        get: function() {
            return c.PrivateKey
        }
    }),
    Object.defineProperty(e, "PublicKey", {
        enumerable: !0,
        get: function() {
            return c.PublicKey
        }
    }),
    e.utils = {
        aesEncrypt: i.aesEncrypt,
        aesDecrypt: i.aesDecrypt,
        symEncrypt: i.symEncrypt,
        symDecrypt: i.symDecrypt,
        decodeHex: i.decodeHex,
        getValidSecret: i.getValidSecret,
        remove0x: i.remove0x
    }
}(Dn);
const Qu = Ve("KeyExchange:Layer")
  , ed = Ve("SocketService:Layer")
  , td = Ve("Ecies:Layer")
  , nd = Ve("RemoteCommunication:Layer");
Qu.color = "##95c44e",
ed.color = "#f638d7",
td.color = "#465b9c",
nd.color = "#47a2be";
const q = {
    KeyExchange: Qu,
    SocketService: ed,
    Ecies: td,
    RemoteCommunication: nd
};
let or, ti = [], To = [];
const qt = (e, t) => X(void 0, void 0, void 0, function*() {
    or = t,
    To.push(e),
    function(n) {
        return X(this, void 0, void 0, function*() {
            if (!or || !n)
                return;
            (function() {
                const c = To;
                To = ti,
                ti = c
            }
            )();
            const r = or.endsWith("/") ? `${or}evt` : `${or}/evt`
              , i = Object.assign({}, n);
            if (delete i.params,
            n.params)
                for (const [c,s] of Object.entries(n.params))
                    i[c] = s;
            const o = JSON.stringify(i);
            q.RemoteCommunication(`[sendBufferedEvents] Sending ${ti.length} analytics events to ${r}`);
            try {
                const c = yield Bl(r, {
                    method: "POST",
                    headers: {
                        Accept: "application/json",
                        "Content-Type": "application/json"
                    },
                    body: o
                })
                  , s = yield c.text();
                q.RemoteCommunication(`[sendBufferedEvents] Response: ${s}`),
                ti.length = 0
            } catch {}
        })
    }(e).catch( () => {}
    )
});
class Ro {
    constructor(t) {
        this.enabled = !0,
        t?.debug && Ve.enable("Ecies:Layer"),
        this.ecies = t?.privateKey ? Dn.PrivateKey.fromHex(t.privateKey) : new Dn.PrivateKey,
        q.Ecies("[ECIES constructor()] initialized secret: ", this.ecies.toHex()),
        q.Ecies("[ECIES constructor()] initialized public: ", this.ecies.publicKey.toHex()),
        q.Ecies("[ECIES constructor()] init with", this)
    }
    generateECIES() {
        this.ecies = new Dn.PrivateKey
    }
    getPublicKey() {
        return this.ecies.publicKey.toHex()
    }
    encrypt(t, n) {
        let r = t;
        if (this.enabled)
            try {
                q.Ecies("[ECIES: encrypt()] using otherPublicKey", n);
                const i = J.from(t)
                  , o = Dn.encrypt(n, i);
                r = J.from(o).toString("base64")
            } catch (i) {
                throw q.Ecies("[ECIES: encrypt()] error encrypt:", i),
                q.Ecies("[ECIES: encrypt()] private: ", this.ecies.toHex()),
                q.Ecies("[ECIES: encrypt()] data: ", t),
                q.Ecies("[ECIES: encrypt()] otherkey: ", n),
                i
            }
        return r
    }
    decrypt(t) {
        let n = t;
        if (this.enabled)
            try {
                q.Ecies("[ECIES: decrypt()] using privateKey", this.ecies.toHex());
                const r = J.from(t.toString(), "base64");
                n = Dn.decrypt(this.ecies.toHex(), r).toString()
            } catch (r) {
                throw q.Ecies("[ECIES: decrypt()] error decrypt", r),
                q.Ecies("[ECIES: decrypt()] private: ", this.ecies.toHex()),
                q.Ecies("[ECIES: decrypt()] encryptedData: ", t),
                r
            }
        return n
    }
    getKeyInfo() {
        return {
            private: this.ecies.toHex(),
            public: this.ecies.publicKey.toHex()
        }
    }
    toString() {
        q.Ecies("[ECIES: toString()]", this.getKeyInfo())
    }
}
var pn = {
    version: "0.32.0"
};
const Yn = "https://metamask-sdk.api.cx.metamask.io/"
  , Yh = ["websocket"]
  , Jn = 6048e5
  , Jh = 3e3
  , Xh = {
    ETH_REQUESTACCOUNTS: "eth_requestAccounts"
};
function rd(e) {
    const {context: t} = e;
    q.RemoteCommunication(`[RemoteCommunication: clean()] context=${t}`),
    e.channelConfig = void 0,
    e.ready = !1,
    e.originatorConnectStarted = !1
}
var Be, te, Ii, Ce, ke, Ae, Nn;
(Nn = Be || (Be = {})).DISCONNECTED = "disconnected",
Nn.WAITING = "waiting",
Nn.TIMEOUT = "timeout",
Nn.LINKED = "linked",
Nn.PAUSED = "paused",
Nn.TERMINATED = "terminated",
function(e) {
    e.KEY_INFO = "key_info",
    e.SERVICE_STATUS = "service_status",
    e.PROVIDER_UPDATE = "provider_update",
    e.RPC_UPDATE = "rpc_update",
    e.KEYS_EXCHANGED = "keys_exchanged",
    e.JOIN_CHANNEL = "join_channel",
    e.PUBLIC_KEY = "public_key",
    e.CHANNEL_CREATED = "channel_created",
    e.CLIENTS_CONNECTED = "clients_connected",
    e.CLIENTS_DISCONNECTED = "clients_disconnected",
    e.CLIENTS_WAITING = "clients_waiting",
    e.CLIENTS_READY = "clients_ready",
    e.REJECTED = "rejected",
    e.WALLET_INIT = "wallet_init",
    e.CHANNEL_PERSISTENCE = "channel_persistence",
    e.CONFIG = "config",
    e.MESSAGE_ACK = "ack",
    e.SOCKET_DISCONNECTED = "socket_disconnected",
    e.SOCKET_RECONNECT = "socket_reconnect",
    e.OTP = "otp",
    e.SDK_RPC_CALL = "sdk_rpc_call",
    e.AUTHORIZED = "authorized",
    e.CONNECTION_STATUS = "connection_status",
    e.MESSAGE = "message",
    e.TERMINATE = "terminate"
}(te || (te = {})),
(Ii || (Ii = {})).KEY_EXCHANGE = "key_exchange",
function(e) {
    e.KEY_HANDSHAKE_START = "key_handshake_start",
    e.KEY_HANDSHAKE_CHECK = "key_handshake_check",
    e.KEY_HANDSHAKE_SYN = "key_handshake_SYN",
    e.KEY_HANDSHAKE_SYNACK = "key_handshake_SYNACK",
    e.KEY_HANDSHAKE_ACK = "key_handshake_ACK",
    e.KEY_HANDSHAKE_WALLET = "key_handshake_wallet",
    e.KEY_HANDSHAKE_NONE = "none"
}(Ce || (Ce = {}));
class Qh extends Ji.EventEmitter2 {
    constructor({communicationLayer: t, otherPublicKey: n, context: r, ecies: i, logging: o}) {
        super(),
        this.keysExchanged = !1,
        this.step = Ce.KEY_HANDSHAKE_NONE,
        this.debug = !1,
        this.context = r,
        this.communicationLayer = t,
        i?.privateKey && n && (q.KeyExchange(`[KeyExchange: constructor()] otherPubKey=${n} set keysExchanged to true!`, i),
        this.keysExchanged = !0),
        this.myECIES = new Ro(Object.assign(Object.assign({}, i), {
            debug: o?.eciesLayer
        })),
        this.communicationLayer.state.eciesInstance = this.myECIES,
        this.myPublicKey = this.myECIES.getPublicKey(),
        this.debug = o?.keyExchangeLayer === !0,
        n && this.setOtherPublicKey(n),
        this.communicationLayer.on(Ii.KEY_EXCHANGE, this.onKeyExchangeMessage.bind(this))
    }
    onKeyExchangeMessage(t) {
        const {relayPersistence: n} = this.communicationLayer.remote.state;
        if (q.KeyExchange(`[KeyExchange: onKeyExchangeMessage()] context=${this.context} keysExchanged=${this.keysExchanged} relayPersistence=${n}`, t),
        n)
            return void q.KeyExchange("[KeyExchange: onKeyExchangeMessage()] Ignoring key exchange message because relay persistence is activated");
        const {message: r} = t;
        this.keysExchanged && q.KeyExchange(`[KeyExchange: onKeyExchangeMessage()] context=${this.context} received handshake while already exchanged. step=${this.step} otherPubKey=${this.otherPublicKey}`),
        this.emit(te.KEY_INFO, r.type),
        r.type === Ce.KEY_HANDSHAKE_SYN ? (this.checkStep([Ce.KEY_HANDSHAKE_NONE, Ce.KEY_HANDSHAKE_ACK]),
        q.KeyExchange("[KeyExchange: onKeyExchangeMessage()] KEY_HANDSHAKE_SYN", r),
        r.pubkey && this.setOtherPublicKey(r.pubkey),
        this.communicationLayer.sendMessage({
            type: Ce.KEY_HANDSHAKE_SYNACK,
            pubkey: this.myPublicKey
        }).catch(i => {
            q.KeyExchange("[KeyExchange: onKeyExchangeMessage()] Error sending KEY_HANDSHAKE_SYNACK", i)
        }
        ),
        this.setStep(Ce.KEY_HANDSHAKE_ACK)) : r.type === Ce.KEY_HANDSHAKE_SYNACK ? (this.checkStep([Ce.KEY_HANDSHAKE_SYNACK, Ce.KEY_HANDSHAKE_ACK, Ce.KEY_HANDSHAKE_NONE]),
        q.KeyExchange("[KeyExchange: onKeyExchangeMessage()] KEY_HANDSHAKE_SYNACK"),
        r.pubkey && this.setOtherPublicKey(r.pubkey),
        this.communicationLayer.sendMessage({
            type: Ce.KEY_HANDSHAKE_ACK
        }).catch(i => {
            q.KeyExchange("[KeyExchange: onKeyExchangeMessage()] Error sending KEY_HANDSHAKE_ACK", i)
        }
        ),
        this.keysExchanged = !0,
        this.setStep(Ce.KEY_HANDSHAKE_ACK),
        this.emit(te.KEYS_EXCHANGED)) : r.type === Ce.KEY_HANDSHAKE_ACK && (q.KeyExchange("[KeyExchange: onKeyExchangeMessage()] KEY_HANDSHAKE_ACK set keysExchanged to true!"),
        this.checkStep([Ce.KEY_HANDSHAKE_ACK, Ce.KEY_HANDSHAKE_NONE]),
        this.keysExchanged = !0,
        this.setStep(Ce.KEY_HANDSHAKE_ACK),
        this.emit(te.KEYS_EXCHANGED))
    }
    resetKeys(t) {
        this.clean(),
        this.myECIES = new Ro(t)
    }
    clean() {
        q.KeyExchange(`[KeyExchange: clean()] context=${this.context} reset handshake state`),
        this.setStep(Ce.KEY_HANDSHAKE_NONE),
        this.emit(te.KEY_INFO, this.step),
        this.keysExchanged = !1
    }
    start({isOriginator: t, force: n}) {
        const {relayPersistence: r, protocolVersion: i} = this.communicationLayer.remote.state
          , o = i >= 2;
        r ? q.KeyExchange("[KeyExchange: start()] Ignoring key exchange message because relay persistence is activated") : (q.KeyExchange(`[KeyExchange: start()] context=${this.context} protocolVersion=${i} isOriginator=${t} step=${this.step} force=${n} relayPersistence=${r} keysExchanged=${this.keysExchanged}`),
        t ? !(this.keysExchanged || this.step !== Ce.KEY_HANDSHAKE_NONE && this.step !== Ce.KEY_HANDSHAKE_SYNACK) || n ? (q.KeyExchange(`[KeyExchange: start()] context=${this.context} -- start key exchange (force=${n}) -- step=${this.step}`, this.step),
        this.clean(),
        this.setStep(Ce.KEY_HANDSHAKE_SYNACK),
        this.communicationLayer.sendMessage({
            type: Ce.KEY_HANDSHAKE_SYN,
            pubkey: this.myPublicKey,
            v: 2
        }).catch(c => {
            q.KeyExchange("[KeyExchange: start()] Error sending KEY_HANDSHAKE_SYN", c)
        }
        )) : q.KeyExchange(`[KeyExchange: start()] context=${this.context} -- key exchange already ${this.keysExchanged ? "done" : "in progress"} -- aborted.`, this.step) : this.keysExchanged && n !== !0 ? q.KeyExchange("[KeyExchange: start()] don't send KEY_HANDSHAKE_START -- exchange already done.") : o ? this.communicationLayer.sendMessage({
            type: Ce.KEY_HANDSHAKE_SYNACK,
            pubkey: this.myPublicKey,
            v: 2
        }).catch(c => {
            q.KeyExchange("[KeyExchange: start()] Error sending KEY_HANDSHAKE_SYNACK", c)
        }
        ) : (this.communicationLayer.sendMessage({
            type: Ce.KEY_HANDSHAKE_START
        }).catch(c => {
            q.KeyExchange("[KeyExchange: start()] Error sending KEY_HANDSHAKE_START", c)
        }
        ),
        this.clean()))
    }
    setStep(t) {
        this.step = t,
        this.emit(te.KEY_INFO, t)
    }
    checkStep(t) {
        t.length > 0 && t.indexOf(this.step.toString())
    }
    setRelayPersistence({localKey: t, otherKey: n}) {
        this.otherPublicKey = n,
        this.myECIES = new Ro({
            privateKey: t,
            debug: this.debug
        }),
        this.keysExchanged = !0
    }
    setKeysExchanged(t) {
        this.keysExchanged = t
    }
    areKeysExchanged() {
        return this.keysExchanged
    }
    getMyPublicKey() {
        return this.myPublicKey
    }
    getOtherPublicKey() {
        return this.otherPublicKey
    }
    setOtherPublicKey(t) {
        q.KeyExchange("[KeyExchange: setOtherPubKey()]", t),
        this.otherPublicKey = t
    }
    encryptMessage(t) {
        if (!this.otherPublicKey)
            throw new Error("encryptMessage: Keys not exchanged - missing otherPubKey");
        return this.myECIES.encrypt(t, this.otherPublicKey)
    }
    decryptMessage(t) {
        if (!this.otherPublicKey)
            throw new Error("decryptMessage: Keys not exchanged - missing otherPubKey");
        return this.myECIES.decrypt(t)
    }
    getKeyInfo() {
        return {
            ecies: Object.assign(Object.assign({}, this.myECIES.getKeyInfo()), {
                otherPubKey: this.otherPublicKey
            }),
            step: this.step,
            keysExchanged: this.areKeysExchanged()
        }
    }
    toString() {
        const t = {
            keyInfo: this.getKeyInfo(),
            keysExchanged: this.keysExchanged,
            step: this.step
        };
        return JSON.stringify(t)
    }
}
(function(e) {
    e.TERMINATE = "terminate",
    e.ANSWER = "answer",
    e.OFFER = "offer",
    e.CANDIDATE = "candidate",
    e.JSONRPC = "jsonrpc",
    e.WALLET_INFO = "wallet_info",
    e.WALLET_INIT = "wallet_init",
    e.ORIGINATOR_INFO = "originator_info",
    e.PAUSE = "pause",
    e.OTP = "otp",
    e.AUTHORIZED = "authorized",
    e.PING = "ping",
    e.READY = "ready"
}
)(ke || (ke = {})),
function(e) {
    e.REQUEST = "sdk_connect_request_started",
    e.REQUEST_MOBILE = "sdk_connect_request_started_mobile",
    e.RECONNECT = "sdk_reconnect_request_started",
    e.CONNECTED = "sdk_connection_established",
    e.CONNECTED_MOBILE = "sdk_connection_established_mobile",
    e.AUTHORIZED = "sdk_connection_authorized",
    e.REJECTED = "sdk_connection_rejected",
    e.TERMINATED = "sdk_connection_terminated",
    e.DISCONNECTED = "sdk_disconnected",
    e.SDK_USE_EXTENSION = "sdk_use_extension",
    e.SDK_RPC_REQUEST = "sdk_rpc_request",
    e.SDK_RPC_REQUEST_RECEIVED = "sdk_rpc_request_received",
    e.SDK_RPC_REQUEST_DONE = "sdk_rpc_request_done",
    e.SDK_EXTENSION_UTILIZED = "sdk_extension_utilized",
    e.SDK_USE_INAPP_BROWSER = "sdk_use_inapp_browser"
}(Ae || (Ae = {}));
const di = (e, t, n) => X(void 0, void 0, void 0, function*() {
    var r, i, o, c, s, a;
    const {remote: l, state: u} = e
      , {channelId: d, isOriginator: f} = u;
    if (t === "error_terminated")
        return q.SocketService(`handleJoinChannelResults: Channel ${d} terminated`),
        void e.emit(te.TERMINATE);
    if (!n)
        return void q.SocketService(`handleJoinChannelResults: No result for channel ${d}`);
    const {persistence: h, walletKey: g, rejected: m} = n;
    if (q.SocketService(`handleJoinChannelResults: Channel ${d} persistence=${h} walletKey=${g} rejected=${m}`),
    m)
        return q.SocketService(`handleJoinChannelResults: Channel ${d} rejected`),
        yield e.remote.disconnect({
            terminate: !0
        }),
        e.remote.emit(te.REJECTED, {
            channelId: d
        }),
        void e.remote.emitServiceStatusEvent();
    if (g && !(!((r = l.state.channelConfig) === null || r === void 0) && r.otherKey)) {
        e.getKeyExchange().setOtherPublicKey(g),
        (i = e.state.keyExchange) === null || i === void 0 || i.setKeysExchanged(!0),
        l.state.ready = !0,
        l.state.authorized = !0,
        l.emit(te.AUTHORIZED);
        const {communicationLayer: w, storageManager: p} = l.state
          , k = Object.assign(Object.assign({}, l.state.channelConfig), {
            channelId: (o = l.state.channelId) !== null && o !== void 0 ? o : "",
            validUntil: Date.now() + Jn,
            localKey: w?.getKeyInfo().ecies.private,
            otherKey: g
        });
        e.sendMessage({
            type: Ce.KEY_HANDSHAKE_ACK
        }).catch(C => {}
        ),
        (c = e.state.socket) === null || c === void 0 || c.emit(ke.PING, {
            id: d,
            clientType: f ? "dapp" : "wallet",
            context: "on_channel_reconnect",
            message: ""
        }),
        yield p?.persistChannelConfig(k),
        l.emitServiceStatusEvent(),
        l.setConnectionStatus(Be.LINKED)
    }
    h && (e.emit(te.CHANNEL_PERSISTENCE),
    (s = e.state.keyExchange) === null || s === void 0 || s.setKeysExchanged(!0),
    l.state.ready = !0,
    l.state.authorized = !0,
    l.emit(te.AUTHORIZED),
    qt(Object.assign(Object.assign({
        id: d ?? "",
        event: f ? Ae.CONNECTED : Ae.CONNECTED_MOBILE
    }, e.remote.state.originatorInfo), {
        sdkVersion: e.remote.state.sdkVersion,
        commLayer: e.state.communicationLayerPreference,
        commLayerVersion: pn.version,
        walletVersion: (a = e.remote.state.walletInfo) === null || a === void 0 ? void 0 : a.version
    }), u.communicationServerUrl).catch(w => {}
    ))
})
  , Wn = e => new Promise(t => {
    setTimeout(t, e)
}
)
  , lc = (e, t, ...n) => X(void 0, [e, t, ...n], void 0, function*(r, i, o=200) {
    let c;
    const s = Date.now();
    let a = !1;
    for (; !a; ) {
        if (a = Date.now() - s > 3e5,
        c = i[r],
        c.elapsedTime !== void 0)
            return c;
        yield Wn(o)
    }
    throw new Error(`RPC ${r} timed out`)
})
  , ds = e => X(void 0, void 0, void 0, function*() {
    const {state: t} = e
      , {socket: n, channelId: r, context: i, isOriginator: o, isReconnecting: c} = t;
    if (c)
        return q.SocketService("[SocketService: reconnectSocket()] Reconnection already in progress, skipping", e),
        !1;
    if (!n)
        return q.SocketService("[SocketService: reconnectSocket()] socket is not defined", e),
        !1;
    if (!r)
        return !1;
    const {connected: s} = n;
    t.isReconnecting = !0,
    t.reconnectionAttempts = 0,
    q.SocketService(`[SocketService: reconnectSocket()] connected=${s} trying to reconnect after socketio disconnection`, e);
    try {
        for (; 3 > t.reconnectionAttempts; ) {
            if (q.SocketService(`[SocketService: reconnectSocket()] Attempt ${t.reconnectionAttempts + 1} of 3`, e),
            yield Wn(200),
            n.connected)
                return q.SocketService("Socket already connected --- ping to retrieve messages"),
                n.emit(ke.PING, {
                    id: r,
                    clientType: o ? "dapp" : "wallet",
                    context: "on_channel_config",
                    message: ""
                }),
                !0;
            t.resumed = !0,
            n.connect(),
            e.emit(te.SOCKET_RECONNECT);
            try {
                if (yield new Promise( (a, l) => {
                    n.emit(te.JOIN_CHANNEL, {
                        channelId: r,
                        context: `${i}connect_again`,
                        clientType: o ? "dapp" : "wallet"
                    }, (u, d) => X(void 0, void 0, void 0, function*() {
                        try {
                            yield di(e, u, d),
                            a()
                        } catch (f) {
                            l(f)
                        }
                    }))
                }
                ),
                yield Wn(100),
                n.connected)
                    return q.SocketService(`Reconnection successful on attempt ${t.reconnectionAttempts + 1}`),
                    !0
            } catch (a) {
                q.SocketService(`Error during reconnection attempt ${t.reconnectionAttempts + 1}:`, a)
            }
            t.reconnectionAttempts += 1,
            3 > t.reconnectionAttempts && (yield Wn(200))
        }
        return q.SocketService("Failed to reconnect after 3 attempts"),
        !1
    } finally {
        t.isReconnecting = !1,
        t.reconnectionAttempts = 0
    }
});
function id(e, t) {
    return X(this, void 0, void 0, function*() {
        var n;
        const r = (n = e.state.keyExchange) === null || n === void 0 ? void 0 : n.encryptMessage(JSON.stringify(t))
          , i = {
            id: e.state.channelId,
            context: e.state.context,
            clientType: e.state.isOriginator ? "dapp" : "wallet",
            message: r,
            plaintext: e.state.hasPlaintext ? JSON.stringify(t) : void 0
        };
        return q.SocketService(`[SocketService: encryptAndSendMessage()] context=${e.state.context}`, i),
        t.type === ke.TERMINATE && (e.state.manualDisconnect = !0),
        new Promise( (o, c) => {
            var s;
            (s = e.state.socket) === null || s === void 0 || s.emit(te.MESSAGE, i, (a, l) => {
                var u;
                a && (q.SocketService(`[SocketService: encryptAndSendMessage()] error=${a}`),
                c(a)),
                q.SocketService("[encryptAndSendMessage] response", l),
                o((u = l?.success) !== null && u !== void 0 && u)
            }
            )
        }
        )
    })
}
var Fn;
(function(e) {
    e.RPC_CHECK = "rpcCheck",
    e.SKIPPED_RPC = "skippedRpc"
}
)(Fn || (Fn = {}));
const od = ["eth_sendTransaction", "eth_signTypedData", "eth_signTransaction", "personal_sign", "wallet_requestPermissions", "wallet_switchEthereumChain", "eth_signTypedData_v3", "eth_signTypedData_v4", "metamask_connectSign", "metamask_connectWith", "metamask_batch"].map(e => e.toLowerCase())
  , e0 = [{
    event: te.CLIENTS_CONNECTED,
    handler: function(e, t) {
        return n => X(this, void 0, void 0, function*() {
            var r, i, o, c, s, a, l, u, d, f, h;
            const g = (i = (r = e.remote.state.channelConfig) === null || r === void 0 ? void 0 : r.relayPersistence) !== null && i !== void 0 && i;
            if (q.SocketService(`[SocketService: handleClientsConnected()] context=${e.state.context} on 'clients_connected-${t}' relayPersistence=${g} resumed=${e.state.resumed}  clientsPaused=${e.state.clientsPaused} keysExchanged=${(o = e.state.keyExchange) === null || o === void 0 ? void 0 : o.areKeysExchanged()} isOriginator=${e.state.isOriginator}`),
            e.emit(te.CLIENTS_CONNECTED, {
                isOriginator: e.state.isOriginator,
                keysExchanged: (c = e.state.keyExchange) === null || c === void 0 ? void 0 : c.areKeysExchanged(),
                context: e.state.context
            }),
            e.state.resumed)
                e.state.isOriginator || (q.SocketService(`[SocketService: handleClientsConnected()] context=${e.state.context} 'clients_connected' / keysExchanged=${(s = e.state.keyExchange) === null || s === void 0 ? void 0 : s.areKeysExchanged()} -- backward compatibility`),
                (a = e.state.keyExchange) === null || a === void 0 || a.start({
                    isOriginator: (l = e.state.isOriginator) !== null && l !== void 0 && l
                })),
                e.state.resumed = !1;
            else if (e.state.clientsPaused)
                q.SocketService("[SocketService: handleClientsConnected()] 'clients_connected' skip sending originatorInfo on pause");
            else if (!e.state.isOriginator) {
                const m = !g;
                q.SocketService(`[SocketService: handleClientsConnected()] context=${e.state.context} on 'clients_connected' / keysExchanged=${(u = e.state.keyExchange) === null || u === void 0 ? void 0 : u.areKeysExchanged()} -- force=${m} -- backward compatibility`),
                q.SocketService(`[SocketService: handleClientsConnected()] context=${e.state.context} on 'clients_connected' / keysExchanged=${(d = e.state.keyExchange) === null || d === void 0 ? void 0 : d.areKeysExchanged()} -- force=${m} -- backward compatibility`),
                (f = e.state.keyExchange) === null || f === void 0 || f.start({
                    isOriginator: (h = e.state.isOriginator) !== null && h !== void 0 && h,
                    force: m
                })
            }
            e.state.clientsConnected = !0,
            e.state.clientsPaused = !1
        })
    }
}, {
    event: te.CHANNEL_CREATED,
    handler: function(e, t) {
        return n => {
            q.SocketService(`[SocketService: handleChannelCreated()] context=${e.state.context} on 'channel_created-${t}'`, n),
            e.emit(te.CHANNEL_CREATED, n)
        }
    }
}, {
    event: te.CLIENTS_DISCONNECTED,
    handler: function(e, t) {
        return () => {
            var n;
            e.state.clientsConnected = !1,
            q.SocketService(`[SocketService: handlesClientsDisconnected()] context=${e.state.context} on 'clients_disconnected-${t}'`),
            e.remote.state.relayPersistence ? q.SocketService(`[SocketService: handlesClientsDisconnected()] context=${e.state.context} on 'clients_disconnected-${t}' - relayPersistence enabled, skipping key exchange cleanup.`) : (e.state.isOriginator && !e.state.clientsPaused && ((n = e.state.keyExchange) === null || n === void 0 || n.clean()),
            e.emit(te.CLIENTS_DISCONNECTED, t))
        }
    }
}, {
    event: te.CONFIG,
    handler: function(e, t) {
        return n => X(this, void 0, void 0, function*() {
            var r, i, o;
            q.SocketService(`[SocketService: handleChannelConfig()] update relayPersistence on 'config-${t}'`, n);
            const {persistence: c, walletKey: s} = n;
            e.state.isOriginator && e.remote.state.channelConfig ? (n.walletKey && !e.remote.state.channelConfig.otherKey && (q.SocketService(`Setting wallet key ${s}`),
            e.remote.state.channelConfig.otherKey = s,
            e.getKeyExchange().setOtherPublicKey(n.walletKey),
            (r = e.state.keyExchange) === null || r === void 0 || r.setKeysExchanged(!0),
            yield e.remote.sendMessage({
                type: Ce.KEY_HANDSHAKE_ACK
            }),
            yield e.remote.sendMessage({
                type: ke.PING
            }),
            yield(i = e.remote.state.storageManager) === null || i === void 0 ? void 0 : i.persistChannelConfig(e.remote.state.channelConfig)),
            c !== !0 || e.remote.state.channelConfig.relayPersistence || (q.SocketService(`Setting relay persistence ${c}`),
            e.remote.state.channelConfig.relayPersistence = c,
            e.remote.state.relayPersistence = !0,
            e.remote.emit(te.CHANNEL_PERSISTENCE),
            e.remote.state.authorized = !0,
            e.remote.state.ready = !0,
            e.remote.emit(te.AUTHORIZED),
            yield(o = e.remote.state.storageManager) === null || o === void 0 ? void 0 : o.persistChannelConfig(e.remote.state.channelConfig))) : e.state.isOriginator || n.persistence && (e.remote.state.relayPersistence = !0,
            e.remote.emit(te.CHANNEL_PERSISTENCE))
        })
    }
}, {
    event: te.MESSAGE,
    handler: function(e, t) {
        return n => {
            var r, i, o, c, s, a, l, u, d, f, h, g, m, w, p, k, C, R;
            const {ackId: N, message: U, error: W} = n
              , V = (r = e.remote.state.relayPersistence) !== null && r !== void 0 && r;
            if (q.SocketService(`[SocketService handleMessage()]  relayPersistence=${V}  context=${e.state.context} on 'message' ${t} keysExchanged=${(i = e.state.keyExchange) === null || i === void 0 ? void 0 : i.areKeysExchanged()}`, n),
            W)
                throw q.SocketService(`
      [SocketService handleMessage()] context=${e.state.context}::on 'message' error=${W}`),
                new Error(W);
            const H = typeof U == "string";
            if (!H && U?.type === Ce.KEY_HANDSHAKE_START)
                return V ? void 0 : (q.SocketService(`[SocketService handleMessage()] context=${e.state.context}::on 'message' received HANDSHAKE_START isOriginator=${e.state.isOriginator}`, U),
                void ((o = e.state.keyExchange) === null || o === void 0 || o.start({
                    isOriginator: (c = e.state.isOriginator) !== null && c !== void 0 && c,
                    force: !0
                })));
            if (!H && (!((s = U?.type) === null || s === void 0) && s.startsWith("key_handshake")))
                return V ? void 0 : (q.SocketService(`[SocketService handleMessage()] context=${e.state.context}::on 'message' emit KEY_EXCHANGE`, U),
                void e.emit(Ii.KEY_EXCHANGE, {
                    message: U,
                    context: e.state.context
                }));
            if (H && !(!((a = e.state.keyExchange) === null || a === void 0) && a.areKeysExchanged())) {
                let j = !1;
                try {
                    q.SocketService(`[SocketService handleMessage()] context=${e.state.context}::on 'message' trying to decrypt message`),
                    (l = e.state.keyExchange) === null || l === void 0 || l.decryptMessage(U),
                    j = !0
                } catch (D) {
                    q.SocketService(`[SocketService handleMessage()] context=${e.state.context}::on 'message' error`, D)
                }
                if (!j)
                    return e.state.isOriginator ? (d = e.state.keyExchange) === null || d === void 0 || d.start({
                        isOriginator: (f = e.state.isOriginator) !== null && f !== void 0 && f
                    }) : e.sendMessage({
                        type: Ce.KEY_HANDSHAKE_START
                    }).catch(D => {}
                    ),
                    void q.SocketService(`Message ignored because invalid key exchange status. step=${(h = e.state.keyExchange) === null || h === void 0 ? void 0 : h.getKeyInfo().step}`, (g = e.state.keyExchange) === null || g === void 0 ? void 0 : g.getKeyInfo(), U);
                q.SocketService("Invalid key exchange status detected --- updating it."),
                (u = e.state.keyExchange) === null || u === void 0 || u.setKeysExchanged(!0)
            } else if (!H && U?.type)
                return void e.emit(te.MESSAGE, U);
            if (!H)
                return void e.emit(te.MESSAGE, U);
            const K = (m = e.state.keyExchange) === null || m === void 0 ? void 0 : m.decryptMessage(U)
              , Z = JSON.parse(K ?? "{}");
            if (N && N?.length > 0 && (q.SocketService(`[SocketService handleMessage()] context=${e.state.context}::on 'message' ackid=${N} channelId=${t}`),
            (w = e.state.socket) === null || w === void 0 || w.emit(te.MESSAGE_ACK, {
                ackId: N,
                channelId: t,
                clientType: e.state.isOriginator ? "dapp" : "wallet"
            })),
            e.state.clientsPaused = Z?.type === ke.PAUSE,
            e.state.isOriginator && Z.data) {
                const j = Z.data
                  , D = e.state.rpcMethodTracker[j.id];
                if (D) {
                    const T = Date.now() - D.timestamp;
                    q.SocketService(`[SocketService handleMessage()] context=${e.state.context}::on 'message' received answer for id=${j.id} method=${D.method} responseTime=${T}`, Z),
                    e.remote.state.analytics && od.includes(D.method.toLowerCase()) && qt(Object.assign(Object.assign({
                        id: (p = e.remote.state.channelId) !== null && p !== void 0 ? p : "",
                        event: Ae.SDK_RPC_REQUEST_DONE,
                        sdkVersion: e.remote.state.sdkVersion,
                        commLayerVersion: pn.version
                    }, e.remote.state.originatorInfo), {
                        walletVersion: (k = e.remote.state.walletInfo) === null || k === void 0 ? void 0 : k.version,
                        params: {
                            method: D.method,
                            from: "mobile"
                        }
                    }), e.remote.state.communicationServerUrl).catch(P => {}
                    );
                    const _ = Object.assign(Object.assign({}, D), {
                        result: j.result,
                        error: j.error ? {
                            code: (C = j.error) === null || C === void 0 ? void 0 : C.code,
                            message: (R = j.error) === null || R === void 0 ? void 0 : R.message
                        } : void 0,
                        elapsedTime: T
                    });
                    e.state.rpcMethodTracker[j.id] = _,
                    e.emit(te.RPC_UPDATE, _)
                }
            }
            e.emit(te.MESSAGE, {
                message: Z
            })
        }
    }
}, {
    event: te.REJECTED,
    handler: function(e, t) {
        return n => X(this, void 0, void 0, function*() {
            var r;
            e.state.isOriginator && !e.remote.state.ready ? (q.SocketService(`[SocketService: handleChannelRejected()] context=${e.state.context} channelId=${t} isOriginator=${e.state.isOriginator} ready=${e.remote.state.ready}`, e.remote.state.originatorInfo),
            qt(Object.assign(Object.assign({
                id: t,
                event: Ae.REJECTED
            }, e.remote.state.originatorInfo), {
                sdkVersion: e.remote.state.sdkVersion,
                commLayer: e.state.communicationLayerPreference,
                commLayerVersion: pn.version,
                walletVersion: (r = e.remote.state.walletInfo) === null || r === void 0 ? void 0 : r.version
            }), e.remote.state.communicationServerUrl).catch(i => {}
            ),
            yield e.remote.disconnect({
                terminate: !0
            }),
            e.remote.emit(te.REJECTED, {
                channelId: t
            }),
            e.remote.setConnectionStatus(Be.DISCONNECTED)) : q.SocketService(`[SocketService: handleChannelRejected()] SKIP -- channelId=${t} isOriginator=${e.state.isOriginator} ready=${e.remote.state.ready}`)
        })
    }
}, {
    event: "clients_waiting_to_join",
    handler: function(e, t) {
        return n => {
            q.SocketService(`[SocketService: handleClientsWaitingToJoin()] context=${e.state.context} on 'clients_waiting_to_join-${t}'`, n),
            e.emit(te.CLIENTS_WAITING, n)
        }
    }
}]
  , t0 = [{
    event: te.KEY_INFO,
    handler: function(e) {
        return t => {
            q.SocketService("[SocketService: handleKeyInfo()] on 'KEY_INFO'", t),
            e.emit(te.KEY_INFO, t)
        }
    }
}, {
    event: te.KEYS_EXCHANGED,
    handler: function(e) {
        return () => {
            var t, n, r;
            q.SocketService(`[SocketService: handleKeysExchanged()] on 'keys_exchanged' keyschanged=${(t = e.state.keyExchange) === null || t === void 0 ? void 0 : t.areKeysExchanged()}`);
            const {channelConfig: i} = e.remote.state;
            if (i) {
                const c = e.getKeyExchange().getKeyInfo().ecies;
                i.localKey = c.private,
                i.otherKey = c.otherPubKey,
                e.remote.state.channelConfig = i,
                (n = e.remote.state.storageManager) === null || n === void 0 || n.persistChannelConfig(i).catch(s => {}
                )
            }
            e.emit(te.KEYS_EXCHANGED, {
                keysExchanged: (r = e.state.keyExchange) === null || r === void 0 ? void 0 : r.areKeysExchanged(),
                isOriginator: e.state.isOriginator
            });
            const o = {
                keyInfo: e.getKeyInfo()
            };
            e.emit(te.SERVICE_STATUS, o)
        }
    }
}];
function uc(e, t) {
    q.SocketService(`[SocketService: setupChannelListener()] context=${e.state.context} setting socket listeners for channel ${t}...`);
    const {socket: n} = e.state
      , {keyExchange: r} = e.state;
    n && e.state.isOriginator && (e.state.debug && (n?.io.on("error", i => {
        q.SocketService(`[SocketService: setupChannelListener()] context=${e.state.context} socket event=error`, i)
    }
    ),
    n?.io.on("reconnect", i => {
        q.SocketService(`[SocketService: setupChannelListener()] context=${e.state.context} socket event=reconnect`, i),
        ds(e).catch(o => {}
        )
    }
    ),
    n?.io.on("reconnect_error", i => {
        q.SocketService(`[SocketService: setupChannelListener()] context=${e.state.context} socket event=reconnect_error`, i)
    }
    ),
    n?.io.on("reconnect_failed", () => {
        q.SocketService(`[SocketService: setupChannelListener()] context=${e.state.context} socket event=reconnect_failed`)
    }
    )),
    n?.on("disconnect", i => (q.SocketService(`[SocketService: setupChannelListener()] on 'disconnect' -- MetaMaskSDK socket disconnected '${i}' begin recovery...`),
    function(o) {
        return c => {
            q.SocketService(`[SocketService: handleDisconnect()] on 'disconnect' manualDisconnect=${o.state.manualDisconnect}`, c),
            o.state.manualDisconnect || (o.emit(te.SOCKET_DISCONNECTED),
            ds(o).catch(s => {}
            ))
        }
    }(e)(i)))),
    e0.forEach( ({event: i, handler: o}) => {
        n?.on(`${i}-${t}`, o(e, t))
    }
    ),
    t0.forEach( ({event: i, handler: o}) => {
        r?.on(i, o(e))
    }
    ),
    e.state.setupChannelListeners = !0
}
class n0 extends Ji.EventEmitter2 {
    constructor(t) {
        super(),
        this.state = {
            clientsConnected: !1,
            clientsPaused: !1,
            manualDisconnect: !1,
            lastRpcId: void 0,
            rpcMethodTracker: {},
            hasPlaintext: !1,
            communicationServerUrl: "",
            focusListenerAdded: !1,
            removeFocusListener: void 0,
            isReconnecting: !1,
            reconnectionAttempts: 0
        },
        this.options = t;
        const {reconnect: n, communicationLayerPreference: r, communicationServerUrl: i, context: o, remote: c, logging: s} = t;
        this.state.resumed = n,
        this.state.context = o,
        this.state.isOriginator = c.state.isOriginator,
        this.state.communicationLayerPreference = r,
        this.state.debug = s?.serviceLayer === !0,
        this.remote = c,
        s?.serviceLayer === !0 && Ve.enable("SocketService:Layer"),
        this.state.communicationServerUrl = i,
        this.state.hasPlaintext = this.state.communicationServerUrl !== Yn && s?.plaintext === !0,
        q.SocketService(`[SocketService: constructor()] Socket IO url: ${this.state.communicationServerUrl}`),
        this.initSocket()
    }
    initSocket() {
        var t;
        const {otherPublicKey: n, ecies: r, logging: i} = this.options
          , o = {
            autoConnect: !1,
            transports: Yh,
            withCredentials: !0
        }
          , c = this.state.communicationServerUrl;
        q.SocketService(`[SocketService: initSocket()] Socket IO url: ${c}`),
        this.state.socket = jf(c, o),
        function(a) {
            if (typeof window < "u" && typeof document < "u" && (q.SocketService(`[SocketService: setupSocketFocusListener()] hasFocus=${document.hasFocus()}`, a),
            !a.state.focusListenerAdded)) {
                const l = () => {
                    q.SocketService("Document has focus --- reconnecting socket"),
                    ds(a).catch(u => {}
                    )
                }
                ;
                window.addEventListener("focus", l),
                a.state.focusListenerAdded = !0,
                a.state.removeFocusListener = () => {
                    window.removeEventListener("focus", l),
                    a.state.focusListenerAdded = !1
                }
            }
        }(this);
        const s = {
            communicationLayer: this,
            otherPublicKey: n,
            sendPublicKey: !1,
            context: (t = this.state.context) !== null && t !== void 0 ? t : "",
            ecies: r,
            logging: i
        };
        this.state.keyExchange = new Qh(s)
    }
    resetKeys() {
        return q.SocketService("[SocketService: resetKeys()] Resetting keys."),
        void ((t = this.state.keyExchange) === null || t === void 0 || t.resetKeys());
        var t
    }
    createChannel() {
        return X(this, void 0, void 0, function*() {
            return function(t) {
                return X(this, void 0, void 0, function*() {
                    var n, r, i;
                    if (q.SocketService(`[SocketService: createChannel()] context=${t.state.context}`),
                    t.state.socket || t.initSocket(),
                    (n = t.state.socket) === null || n === void 0 ? void 0 : n.connected)
                        throw new Error("socket already connected");
                    (r = t.state.socket) === null || r === void 0 || r.connect(),
                    t.state.manualDisconnect = !1,
                    t.state.isOriginator = !0;
                    const o = Rs();
                    t.state.channelId = o,
                    uc(t, o),
                    yield new Promise( (s, a) => {
                        var l;
                        (l = t.state.socket) === null || l === void 0 || l.emit(te.JOIN_CHANNEL, {
                            channelId: o,
                            context: `${t.state.context}createChannel`,
                            clientType: "dapp"
                        }, (u, d) => X(this, void 0, void 0, function*() {
                            try {
                                yield di(t, u, d),
                                s()
                            } catch (f) {
                                a(f)
                            }
                        }))
                    }
                    );
                    const c = (i = t.state.keyExchange) === null || i === void 0 ? void 0 : i.getKeyInfo();
                    return {
                        channelId: o,
                        pubKey: c?.ecies.public || "",
                        privKey: c?.ecies.private || ""
                    }
                })
            }(this)
        })
    }
    connectToChannel({channelId: t, withKeyExchange: n=!1, authorized: r}) {
        return function(i) {
            return X(this, arguments, void 0, function*({options: o, instance: c}) {
                const {channelId: s, authorized: a, withKeyExchange: l} = o
                  , {state: u, remote: d} = c
                  , {isOriginator: f=!1, socket: h, keyExchange: g} = u
                  , {channelConfig: m} = d.state;
                if (h?.connected)
                    throw new Error("socket already connected");
                if (f && m?.relayPersistence) {
                    const {localKey: w, otherKey: p} = m;
                    w && p && g?.setRelayPersistence({
                        localKey: w,
                        otherKey: p
                    })
                }
                return Object.assign(u, {
                    manualDisconnect: !1,
                    withKeyExchange: l,
                    isOriginator: f,
                    channelId: s
                }),
                h?.connect(),
                uc(c, s),
                !f && a && (g?.setKeysExchanged(!0),
                Object.assign(d.state, {
                    ready: !0,
                    authorized: !0
                })),
                new Promise(w => {
                    var p;
                    const k = (p = g?.getKeyInfo()) === null || p === void 0 ? void 0 : p.ecies.public;
                    h?.emit(te.JOIN_CHANNEL, {
                        channelId: s,
                        context: `${u.context}_connectToChannel`,
                        clientType: f ? "dapp" : "wallet",
                        publicKey: a && !f ? k : void 0
                    }, (C, R) => X(this, void 0, void 0, function*() {
                        yield di(c, C, R),
                        w()
                    }))
                }
                )
            })
        }({
            options: {
                channelId: t,
                withKeyExchange: n,
                authorized: r
            },
            instance: this
        })
    }
    getKeyInfo() {
        return this.state.keyExchange.getKeyInfo()
    }
    keyCheck() {
        var t, n;
        (n = (t = this).state.socket) === null || n === void 0 || n.emit(te.MESSAGE, {
            id: t.state.channelId,
            context: t.state.context,
            message: {
                type: Ce.KEY_HANDSHAKE_CHECK,
                pubkey: t.getKeyInfo().ecies.otherPubKey
            }
        })
    }
    getKeyExchange() {
        return this.state.keyExchange
    }
    sendMessage(t) {
        return X(this, void 0, void 0, function*() {
            return function(n, r) {
                return X(this, void 0, void 0, function*() {
                    var i, o, c;
                    if (!n.state.channelId)
                        throw q.SocketService("handleSendMessage: no channelId - Create a channel first"),
                        new Error("Create a channel first");
                    if (q.SocketService(`[SocketService: handleSendMessage()] context=${n.state.context} areKeysExchanged=${(i = n.state.keyExchange) === null || i === void 0 ? void 0 : i.areKeysExchanged()}`, r),
                    (o = r?.type) === null || o === void 0 ? void 0 : o.startsWith("key_handshake"))
                        return function(a, l) {
                            var u;
                            q.SocketService(`[SocketService: handleKeyHandshake()] context=${a.state.context}`, l),
                            (u = a.state.socket) === null || u === void 0 || u.emit(te.MESSAGE, {
                                id: a.state.channelId,
                                context: a.state.context,
                                clientType: a.state.isOriginator ? "dapp" : "wallet",
                                message: l
                            })
                        }(n, r),
                        !0;
                    (function(a, l) {
                        var u;
                        if (!(!((u = a.state.keyExchange) === null || u === void 0) && u.areKeysExchanged()) && !a.remote.state.relayPersistence)
                            throw q.SocketService(`[SocketService: validateKeyExchange()] context=${a.state.context} ERROR keys not exchanged`, l),
                            new Error("Keys not exchanged BBB")
                    }
                    )(n, r),
                    function(a, l) {
                        var u;
                        const d = (u = l?.method) !== null && u !== void 0 ? u : ""
                          , f = l?.id;
                        a.state.isOriginator && f && (a.state.rpcMethodTracker[f] = {
                            id: f,
                            timestamp: Date.now(),
                            method: d
                        },
                        a.emit(te.RPC_UPDATE, a.state.rpcMethodTracker[f]))
                    }(n, r);
                    const s = yield id(n, r);
                    return n.remote.state.analytics && n.remote.state.isOriginator && r.method && od.includes(r.method.toLowerCase()) && qt({
                        id: (c = n.remote.state.channelId) !== null && c !== void 0 ? c : "",
                        event: Ae.SDK_RPC_REQUEST,
                        params: {
                            method: r.method,
                            from: "mobile"
                        }
                    }, n.remote.state.communicationServerUrl).catch(a => {}
                    ),
                    function(a, l) {
                        return X(this, void 0, void 0, function*() {
                            var u;
                            const d = l?.id
                              , f = (u = l?.method) !== null && u !== void 0 ? u : "";
                            if (a.state.isOriginator && d)
                                try {
                                    const h = lc(d, a.state.rpcMethodTracker, 200).then(w => ({
                                        type: Fn.RPC_CHECK,
                                        result: w
                                    }))
                                      , g = X(this, void 0, void 0, function*() {
                                        const w = yield(k => X(void 0, [k], void 0, function*({rpcId: C, instance: R}) {
                                            for (; R.state.lastRpcId === C || R.state.lastRpcId === void 0; )
                                                yield Wn(200);
                                            return R.state.lastRpcId
                                        }))({
                                            instance: a,
                                            rpcId: d
                                        })
                                          , p = yield lc(w, a.state.rpcMethodTracker, 200);
                                        return {
                                            type: Fn.SKIPPED_RPC,
                                            result: p
                                        }
                                    })
                                      , m = yield Promise.race([h, g]);
                                    if (m.type === Fn.RPC_CHECK) {
                                        const w = m.result;
                                        q.SocketService(`[SocketService:handleRpcReplies()] id=${l.id} ${f} ( ${w.elapsedTime} ms)`, w.result)
                                    } else {
                                        if (m.type !== Fn.SKIPPED_RPC)
                                            throw new Error(`Error handling RPC replies for ${d}`);
                                        {
                                            const w = Object.assign(Object.assign({}, a.state.rpcMethodTracker[d]), {
                                                error: new Error("SDK_CONNECTION_ISSUE")
                                            });
                                            a.emit(te.RPC_UPDATE, w);
                                            const p = {
                                                data: Object.assign(Object.assign({}, w), {
                                                    jsonrpc: "2.0"
                                                }),
                                                name: "metamask-provider"
                                            };
                                            a.emit(te.MESSAGE, {
                                                message: p
                                            })
                                        }
                                    }
                                } catch (h) {
                                    throw h
                                }
                        })
                    }(n, r).catch(a => {}
                    ),
                    s
                })
            }(this, t)
        })
    }
    ping() {
        return function(t) {
            return X(this, void 0, void 0, function*() {
                var n, r;
                q.SocketService(`[SocketService: ping()] context=${t.state.context} originator=${t.state.isOriginator} keysExchanged=${(n = t.state.keyExchange) === null || n === void 0 ? void 0 : n.areKeysExchanged()}`),
                (r = t.state.socket) === null || r === void 0 || r.emit(ke.PING, {
                    id: t.state.channelId,
                    context: "ping",
                    clientType: t.remote.state.isOriginator ? "dapp" : "wallet",
                    message: ""
                })
            })
        }(this)
    }
    pause() {
        return function(t) {
            return X(this, void 0, void 0, function*() {
                var n, r;
                q.SocketService(`[SocketService: pause()] context=${t.state.context}`),
                t.state.manualDisconnect = !0,
                !((n = t.state.keyExchange) === null || n === void 0) && n.areKeysExchanged() && (yield t.sendMessage({
                    type: ke.PAUSE
                })),
                (r = t.state.socket) === null || r === void 0 || r.disconnect()
            })
        }(this)
    }
    isConnected() {
        var t;
        return (t = this.state.socket) === null || t === void 0 ? void 0 : t.connected
    }
    resume() {
        return function(t) {
            return X(this, void 0, void 0, function*() {
                const {state: n, remote: r} = t
                  , {socket: i, channelId: o, context: c, keyExchange: s, isOriginator: a} = n
                  , {isOriginator: l} = r.state;
                if (q.SocketService(`[SocketService: resume()] channelId=${o} context=${c} connected=${i?.connected} manualDisconnect=${n.manualDisconnect} resumed=${n.resumed} keysExchanged=${s?.areKeysExchanged()}`),
                !o)
                    throw q.SocketService("[SocketService: resume()] channelId is not defined"),
                    new Error("ChannelId is not defined");
                i?.connected ? (q.SocketService("[SocketService: resume()] already connected."),
                i.emit(ke.PING, {
                    id: o,
                    clientType: l ? "dapp" : "wallet",
                    context: "on_channel_config",
                    message: ""
                }),
                r.hasRelayPersistence() || s?.areKeysExchanged() || (a ? yield t.sendMessage({
                    type: ke.READY
                }) : s?.start({
                    isOriginator: !1
                }))) : (i?.connect(),
                q.SocketService(`[SocketService: resume()] after connecting socket --> connected=${i?.connected}`),
                i?.emit(te.JOIN_CHANNEL, {
                    channelId: o,
                    context: `${c}_resume`,
                    clientType: l ? "dapp" : "wallet"
                }, (u, d) => X(this, void 0, void 0, function*() {
                    try {
                        yield di(t, u, d)
                    } catch {}
                }))),
                n.manualDisconnect = !1,
                n.resumed = !0
            })
        }(this)
    }
    getRPCMethodTracker() {
        return this.state.rpcMethodTracker
    }
    disconnect(t) {
        return function(n, r) {
            var i, o, c, s, a;
            q.SocketService(`[SocketService: disconnect()] context=${n.state.context}`, r),
            r?.terminate && ((o = (i = n.state).removeFocusListener) === null || o === void 0 || o.call(i),
            n.state.channelId = r.channelId,
            (c = n.state.socket) === null || c === void 0 || c.removeAllListeners(),
            (s = n.state.keyExchange) === null || s === void 0 || s.clean(),
            n.remote.state.ready = !1,
            n.state.socket = void 0,
            n.state.rpcMethodTracker = {}),
            n.state.manualDisconnect = !0,
            (a = n.state.socket) === null || a === void 0 || a.disconnect()
        }(this, t)
    }
}
var xn, Ue, dc;
function r0(e) {
    return () => X(this, void 0, void 0, function*() {
        var t, n, r;
        const {state: i} = e;
        if (i.authorized)
            return;
        yield X(this, void 0, void 0, function*() {
            for (; !i.walletInfo; )
                yield Wn(500)
        });
        const o = "7.3".localeCompare(((t = i.walletInfo) === null || t === void 0 ? void 0 : t.version) || "");
        if (q.RemoteCommunication(`[RemoteCommunication: handleAuthorizedEvent()] HACK 'authorized' version=${(n = i.walletInfo) === null || n === void 0 ? void 0 : n.version} compareValue=${o}`),
        o !== 1)
            return;
        const c = i.platformType === Ue.MobileWeb || i.platformType === Ue.ReactNative || i.platformType === Ue.MetaMaskMobileWebview;
        q.RemoteCommunication(`[RemoteCommunication: handleAuthorizedEvent()] HACK 'authorized' platform=${i.platformType} secure=${c} channel=${i.channelId} walletVersion=${(r = i.walletInfo) === null || r === void 0 ? void 0 : r.version}`),
        c && (i.authorized = !0,
        e.emit(te.AUTHORIZED))
    })
}
function i0(e) {
    return t => {
        const {state: n} = e;
        q.RemoteCommunication(`[RemoteCommunication: handleChannelCreatedEvent()] context=${n.context} on 'channel_created' channelId=${t}`),
        e.emit(te.CHANNEL_CREATED, t)
    }
}
function o0(e, t) {
    return () => {
        var n, r, i, o;
        const {state: c} = e;
        q.RemoteCommunication(`[RemoteCommunication: handleClientsConnectedEvent()] on 'clients_connected' channel=${c.channelId} keysExchanged=${(r = (n = c.communicationLayer) === null || n === void 0 ? void 0 : n.getKeyInfo()) === null || r === void 0 ? void 0 : r.keysExchanged}`),
        c.analytics && qt(Object.assign(Object.assign({
            id: (i = c.channelId) !== null && i !== void 0 ? i : "",
            event: c.reconnection ? Ae.RECONNECT : c.isOriginator ? Ae.REQUEST : Ae.REQUEST_MOBILE
        }, c.originatorInfo), {
            commLayer: t,
            sdkVersion: c.sdkVersion,
            walletVersion: (o = c.walletInfo) === null || o === void 0 ? void 0 : o.version,
            commLayerVersion: pn.version
        }), c.communicationServerUrl).catch(s => {}
        ),
        c.clientsConnected = !0,
        c.originatorInfoSent = !1,
        e.emit(te.CLIENTS_CONNECTED)
    }
}
function s0(e) {
    return t => {
        const {state: n} = e;
        q.RemoteCommunication(`[RemoteCommunication: handleClientsDisconnectedEvent()] context=${n.context} on 'clients_disconnected' channelId=${t}`),
        n.relayPersistence || (n.clientsConnected = !1,
        n.ready = !1,
        n.authorized = !1),
        e.emit(te.CLIENTS_DISCONNECTED, n.channelId),
        e.setConnectionStatus(Be.DISCONNECTED)
    }
}
function a0(e) {
    return t => {
        var n;
        const {state: r} = e;
        if (q.RemoteCommunication(`[RemoteCommunication: handleClientsWaitingEvent()] context=${r.context} on 'clients_waiting' numberUsers=${t} ready=${r.ready} autoStarted=${r.originatorConnectStarted}`),
        e.setConnectionStatus(Be.WAITING),
        e.emit(te.CLIENTS_WAITING, t),
        r.originatorConnectStarted) {
            q.RemoteCommunication(`[RemoteCommunication: handleClientsWaitingEvent()] on 'clients_waiting' watch autoStarted=${r.originatorConnectStarted} timeout`, r.autoConnectOptions);
            const i = ((n = r.autoConnectOptions) === null || n === void 0 ? void 0 : n.timeout) || 3e3
              , o = setTimeout( () => {
                q.RemoteCommunication(`[RemoteCommunication: handleClientsWaitingEvent()] setTimeout(${i}) terminate channelConfig`, r.autoConnectOptions),
                r.originatorConnectStarted = !1,
                r.ready || e.setConnectionStatus(Be.TIMEOUT),
                clearTimeout(o)
            }
            , i)
        }
    }
}
function c0(e, t) {
    return n => {
        var r, i, o, c, s, a, l, u;
        const {state: d} = e;
        if (q.RemoteCommunication(`[RemoteCommunication: handleKeysExchangedEvent()] context=${d.context} on commLayer.'keys_exchanged' channel=${d.channelId}`, n),
        (i = (r = d.communicationLayer) === null || r === void 0 ? void 0 : r.getKeyInfo()) === null || i === void 0 ? void 0 : i.keysExchanged) {
            const f = Object.assign(Object.assign({}, d.channelConfig), {
                channelId: (o = d.channelId) !== null && o !== void 0 ? o : "",
                validUntil: ((c = d.channelConfig) === null || c === void 0 ? void 0 : c.validUntil) || Jn,
                localKey: d.communicationLayer.getKeyInfo().ecies.private,
                otherKey: d.communicationLayer.getKeyInfo().ecies.otherPubKey
            });
            (s = d.storageManager) === null || s === void 0 || s.persistChannelConfig(f).catch(h => {}
            ),
            e.setConnectionStatus(Be.LINKED)
        }
        (function(f, h) {
            var g, m, w, p, k, C, R, N;
            const {state: U} = f;
            q.RemoteCommunication(`[RemoteCommunication: setLastActiveDate()] channel=${U.channelId}`, h);
            const W = Object.assign(Object.assign({}, U.channelConfig), {
                channelId: (g = U.channelId) !== null && g !== void 0 ? g : "",
                validUntil: (w = (m = U.channelConfig) === null || m === void 0 ? void 0 : m.validUntil) !== null && w !== void 0 ? w : 0,
                relayPersistence: U.relayPersistence,
                localKey: (k = (p = U.communicationLayer) === null || p === void 0 ? void 0 : p.state.keyExchange) === null || k === void 0 ? void 0 : k.getKeyInfo().ecies.private,
                otherKey: (R = (C = U.communicationLayer) === null || C === void 0 ? void 0 : C.state.keyExchange) === null || R === void 0 ? void 0 : R.getKeyInfo().ecies.otherPubKey,
                lastActive: h.getTime()
            });
            (N = U.storageManager) === null || N === void 0 || N.persistChannelConfig(W)
        }
        )(e, new Date),
        d.analytics && d.channelId && qt(Object.assign(Object.assign({
            id: d.channelId,
            event: n.isOriginator ? Ae.CONNECTED : Ae.CONNECTED_MOBILE
        }, d.originatorInfo), {
            sdkVersion: d.sdkVersion,
            commLayer: t,
            commLayerVersion: pn.version,
            walletVersion: (a = d.walletInfo) === null || a === void 0 ? void 0 : a.version
        }), d.communicationServerUrl).catch(f => {}
        ),
        d.isOriginator = n.isOriginator,
        n.isOriginator || ((l = d.communicationLayer) === null || l === void 0 || l.sendMessage({
            type: ke.READY
        }),
        d.ready = !0,
        d.paused = !1),
        n.isOriginator && !d.originatorInfoSent && ((u = d.communicationLayer) === null || u === void 0 || u.sendMessage({
            type: ke.ORIGINATOR_INFO,
            originatorInfo: d.originatorInfo,
            originator: d.originatorInfo
        }),
        d.originatorInfoSent = !0)
    }
}
function l0(e) {
    return t => {
        let n = t;
        t.message && (n = n.message),
        function(r, i) {
            const {state: o} = i;
            if (q.RemoteCommunication(`[RemoteCommunication: onCommunicationLayerMessage()] context=${o.context} on 'message' typeof=${typeof r}`, r),
            i.state.ready = !0,
            o.isOriginator || r.type !== ke.ORIGINATOR_INFO)
                if (o.isOriginator && r.type === ke.WALLET_INFO)
                    (function(c, s) {
                        const {state: a} = c;
                        a.walletInfo = s.walletInfo,
                        a.paused = !1
                    }
                    )(i, r);
                else {
                    if (o.isOriginator && r.type === ke.WALLET_INIT)
                        (function(c, s) {
                            return X(this, void 0, void 0, function*() {
                                var a, l, u;
                                const {state: d} = c;
                                if (d.isOriginator) {
                                    const f = s.data || {};
                                    if (typeof f == "object" && "accounts"in f && "chainId"in f && "walletKey"in f)
                                        try {
                                            const {channelConfig: h} = c.state;
                                            if (q.RemoteCommunication("WALLET_INIT: channelConfig", JSON.stringify(h, null, 2)),
                                            h) {
                                                const g = f.accounts
                                                  , m = f.chainId
                                                  , w = f.walletKey;
                                                let p, k = !1;
                                                "deeplinkProtocol"in f && (k = !!f.deeplinkProtocol,
                                                c.state.deeplinkProtocolAvailable = k),
                                                "walletVersion"in f && (p = f.walletVersion),
                                                yield(a = c.state.storageManager) === null || a === void 0 ? void 0 : a.persistChannelConfig(Object.assign(Object.assign({}, h), {
                                                    otherKey: w,
                                                    walletVersion: p,
                                                    deeplinkProtocolAvailable: k,
                                                    relayPersistence: !0
                                                })),
                                                yield(l = c.state.storageManager) === null || l === void 0 ? void 0 : l.persistAccounts(g),
                                                yield(u = c.state.storageManager) === null || u === void 0 ? void 0 : u.persistChainId(m)
                                            }
                                            c.emit(te.WALLET_INIT, {
                                                accounts: f.accounts,
                                                chainId: f.chainId
                                            })
                                        } catch {}
                                }
                            })
                        }
                        )(i, r).catch(c => {
                            q.RemoteCommunication(`[RemoteCommunication: onCommunicationLayerMessage()] error=${c}`)
                        }
                        );
                    else if (r.type === ke.TERMINATE)
                        (function(c) {
                            return X(this, void 0, void 0, function*() {
                                const {state: s} = c;
                                s.isOriginator && (yield sd({
                                    options: {
                                        terminate: !0,
                                        sendMessage: !1
                                    },
                                    instance: c
                                }),
                                c.emit(te.TERMINATE))
                            })
                        }
                        )(i).catch(c => {
                            q.RemoteCommunication(`[RemoteCommunication: onCommunicationLayerMessage()] error=${c}`)
                        }
                        );
                    else if (r.type === ke.PAUSE)
                        (function(c) {
                            const {state: s} = c;
                            s.paused = !0,
                            c.setConnectionStatus(Be.PAUSED)
                        }
                        )(i);
                    else if (r.type === ke.READY && o.isOriginator)
                        (function(c) {
                            const {state: s} = c;
                            c.setConnectionStatus(Be.LINKED);
                            const a = s.paused;
                            s.paused = !1,
                            c.emit(te.CLIENTS_READY, {
                                isOriginator: s.isOriginator,
                                walletInfo: s.walletInfo
                            }),
                            a && (s.authorized = !0,
                            c.emit(te.AUTHORIZED))
                        }
                        )(i);
                    else {
                        if (r.type === ke.OTP && o.isOriginator)
                            return void function(c, s) {
                                var a;
                                const {state: l} = c;
                                c.emit(te.OTP, s.otpAnswer),
                                "6.6".localeCompare(((a = l.walletInfo) === null || a === void 0 ? void 0 : a.version) || "") === 1 && c.emit(te.SDK_RPC_CALL, {
                                    method: Xh.ETH_REQUESTACCOUNTS,
                                    params: []
                                })
                            }(i, r);
                        r.type === ke.AUTHORIZED && o.isOriginator && function(c) {
                            const {state: s} = c;
                            s.authorized = !0,
                            c.emit(te.AUTHORIZED)
                        }(i)
                    }
                    i.emit(te.MESSAGE, r)
                }
            else
                (function(c, s) {
                    var a;
                    const {state: l} = c;
                    (a = l.communicationLayer) === null || a === void 0 || a.sendMessage({
                        type: ke.WALLET_INFO,
                        walletInfo: l.walletInfo
                    }),
                    l.originatorInfo = s.originatorInfo || s.originator,
                    c.emit(te.CLIENTS_READY, {
                        isOriginator: l.isOriginator,
                        originatorInfo: l.originatorInfo
                    }),
                    l.paused = !1
                }
                )(i, r)
        }(n, e)
    }
}
function u0(e) {
    return () => {
        const {state: t} = e;
        q.RemoteCommunication("[RemoteCommunication: handleSocketReconnectEvent()] on 'socket_reconnect' -- reset key exchange status / set ready to false"),
        t.ready = !1,
        t.authorized = !1,
        rd(t),
        e.emitServiceStatusEvent({
            context: "socket_reconnect"
        })
    }
}
function d0(e) {
    return () => {
        const {state: t} = e;
        q.RemoteCommunication("[RemoteCommunication: handleSocketDisconnectedEvent()] on 'socket_Disconnected' set ready to false"),
        t.ready = !1
    }
}
function f0(e) {
    return () => X(this, void 0, void 0, function*() {
        var t, n, r, i, o, c, s;
        const {state: a} = e;
        q.RemoteCommunication(`[RemoteCommunication: handleFullPersistenceEvent()] context=${a.context}`),
        e.state.ready = !0,
        e.state.clientsConnected = !0,
        e.state.authorized = !0,
        e.state.relayPersistence = !0,
        (t = e.state.communicationLayer) === null || t === void 0 || t.getKeyExchange().setKeysExchanged(!0),
        e.emit(te.KEYS_EXCHANGED, {
            keysExchanged: !0,
            isOriginator: !0
        }),
        e.emit(te.AUTHORIZED),
        e.emit(te.CLIENTS_READY),
        e.emit(te.CHANNEL_PERSISTENCE);
        try {
            a.channelConfig = Object.assign(Object.assign({}, a.channelConfig), {
                localKey: (n = a.communicationLayer) === null || n === void 0 ? void 0 : n.getKeyExchange().getKeyInfo().ecies.private,
                otherKey: (r = a.communicationLayer) === null || r === void 0 ? void 0 : r.getKeyExchange().getOtherPublicKey(),
                channelId: (i = a.channelId) !== null && i !== void 0 ? i : "",
                validUntil: (c = (o = a.channelConfig) === null || o === void 0 ? void 0 : o.validUntil) !== null && c !== void 0 ? c : Jn,
                relayPersistence: !0
            }),
            yield(s = a.storageManager) === null || s === void 0 ? void 0 : s.persistChannelConfig(a.channelConfig)
        } catch {}
    })
}
function fc({communicationLayerPreference: e, otherPublicKey: t, reconnect: n, ecies: r, communicationServerUrl: i=Yn, instance: o}) {
    var c, s, a, l, u, d, f, h, g, m, w;
    const {state: p} = o;
    if (q.RemoteCommunication("[initCommunicationLayer()] ", JSON.stringify(p, null, 2)),
    e !== xn.SOCKET)
        throw new Error("Invalid communication protocol");
    p.communicationLayer = new n0({
        communicationLayerPreference: e,
        otherPublicKey: t,
        reconnect: n,
        transports: p.transports,
        communicationServerUrl: i,
        context: p.context,
        ecies: r,
        logging: p.logging,
        remote: o
    });
    let k = typeof document < "u" && document.URL || ""
      , C = typeof document < "u" && document.title || "";
    !((c = p.dappMetadata) === null || c === void 0) && c.url && (k = p.dappMetadata.url),
    !((s = p.dappMetadata) === null || s === void 0) && s.name && (C = p.dappMetadata.name);
    const R = (d = (l = (a = p.dappMetadata) === null || a === void 0 ? void 0 : a.name) !== null && l !== void 0 ? l : (u = p.dappMetadata) === null || u === void 0 ? void 0 : u.url) !== null && d !== void 0 ? d : "N/A"
      , N = typeof window < "u" && window.location !== void 0 && (f = window.location.hostname) !== null && f !== void 0 ? f : R
      , U = {
        url: k,
        title: C,
        source: (h = p.dappMetadata) === null || h === void 0 ? void 0 : h.source,
        dappId: N,
        icon: ((g = p.dappMetadata) === null || g === void 0 ? void 0 : g.iconUrl) || ((m = p.dappMetadata) === null || m === void 0 ? void 0 : m.base64Icon),
        platform: p.platformType,
        apiVersion: pn.version,
        connector: (w = p.dappMetadata) === null || w === void 0 ? void 0 : w.connector
    };
    p.originatorInfo = U;
    const W = {
        [te.AUTHORIZED]: r0(o),
        [te.MESSAGE]: l0(o),
        [te.CHANNEL_PERSISTENCE]: f0(o),
        [te.CLIENTS_CONNECTED]: o0(o, e),
        [te.KEYS_EXCHANGED]: c0(o, e),
        [te.SOCKET_DISCONNECTED]: d0(o),
        [te.SOCKET_RECONNECT]: u0(o),
        [te.CLIENTS_DISCONNECTED]: s0(o),
        [te.KEY_INFO]: () => {}
        ,
        [te.CHANNEL_CREATED]: i0(o),
        [te.CLIENTS_WAITING]: a0(o),
        [te.RPC_UPDATE]: V => {
            o.emit(te.RPC_UPDATE, V)
        }
    };
    for (const [V,H] of Object.entries(W))
        try {
            p.communicationLayer.on(V, H)
        } catch {}
}
function sd(e) {
    return X(this, arguments, void 0, function*({options: t, instance: n}) {
        const {state: r} = n;
        return q.RemoteCommunication(`[RemoteCommunication: disconnect()] channel=${r.channelId}`, t),
        new Promise( (i, o) => {
            var c, s, a, l, u, d;
            t?.terminate ? (n.state.ready && qt({
                id: (c = n.state.channelId) !== null && c !== void 0 ? c : "",
                event: Ae.TERMINATED
            }, n.state.communicationServerUrl).catch(f => {}
            ),
            r.ready = !1,
            r.paused = !1,
            (s = r.storageManager) === null || s === void 0 || s.terminate((a = r.channelId) !== null && a !== void 0 ? a : ""),
            n.state.terminated = !0,
            t.sendMessage ? !((l = r.communicationLayer) === null || l === void 0) && l.getKeyInfo().keysExchanged && n.state.communicationLayer && id(n.state.communicationLayer, {
                type: ke.TERMINATE
            }).then( () => {
                i(!0)
            }
            ).catch(f => {
                o(f)
            }
            ) : i(!0),
            r.authorized = !1,
            r.relayPersistence = !1,
            r.channelId = Rs(),
            t.channelId = r.channelId,
            r.channelConfig = void 0,
            r.originatorConnectStarted = !1,
            (u = r.communicationLayer) === null || u === void 0 || u.disconnect(t),
            n.setConnectionStatus(Be.TERMINATED)) : ((d = r.communicationLayer) === null || d === void 0 || d.disconnect(t),
            n.setConnectionStatus(Be.DISCONNECTED),
            i(!0))
        }
        )
    })
}
(xn || (xn = {})).SOCKET = "socket",
function(e) {
    e.NonBrowser = "nodejs",
    e.MetaMaskMobileWebview = "in-app-browser",
    e.DesktopWeb = "web-desktop",
    e.MobileWeb = "web-mobile",
    e.ReactNative = "react-native"
}(Ue || (Ue = {}));
class h0 extends Ji.EventEmitter2 {
    constructor(t) {
        super(),
        this.state = {
            ready: !1,
            authorized: !1,
            isOriginator: !1,
            terminated: !1,
            protocolVersion: 1,
            paused: !1,
            deeplinkProtocolAvailable: !1,
            platformType: "metamask-mobile",
            analytics: !1,
            reconnection: !1,
            originatorInfoSent: !1,
            communicationServerUrl: Yn,
            context: "",
            persist: !1,
            clientsConnected: !1,
            sessionDuration: Jn,
            originatorConnectStarted: !1,
            debug: !1,
            _connectionStatus: Be.DISCONNECTED
        },
        this._options = t;
        const {platformType: n, communicationLayerPreference: r, otherPublicKey: i, reconnect: o, walletInfo: c, dappMetadata: s, protocolVersion: a, transports: l, context: u, relayPersistence: d, ecies: f, analytics: h=!1, storage: g, sdkVersion: m, communicationServerUrl: w=Yn, logging: p, autoConnect: k={
            timeout: Jh
        }} = t;
        this.state.otherPublicKey = i,
        this.state.dappMetadata = s,
        this.state.walletInfo = c,
        this.state.transports = l,
        this.state.platformType = n,
        this.state.analytics = h,
        this.state.protocolVersion = a ?? 1,
        this.state.isOriginator = !i,
        this.state.relayPersistence = d,
        this.state.communicationServerUrl = w,
        this.state.context = u,
        this.state.terminated = !1,
        this.state.sdkVersion = m,
        this.setMaxListeners(50),
        this.setConnectionStatus(Be.DISCONNECTED),
        g?.duration && (this.state.sessionDuration = Jn),
        this.state.storageOptions = g,
        this.state.autoConnectOptions = k,
        this.state.debug = p?.remoteLayer === !0,
        p?.remoteLayer === !0 && Ve.enable("RemoteCommunication:Layer"),
        p?.serviceLayer === !0 && Ve.enable("SocketService:Layer"),
        p?.eciesLayer === !0 && Ve.enable("ECIES:Layer"),
        p?.keyExchangeLayer === !0 && Ve.enable("KeyExchange:Layer"),
        this.state.logging = p,
        g?.storageManager && (this.state.storageManager = g.storageManager),
        q.RemoteCommunication(`[RemoteCommunication: constructor()] protocolVersion=${a} relayPersistence=${d} isOriginator=${this.state.isOriginator} communicationLayerPreference=${r} otherPublicKey=${i} reconnect=${o}`),
        this.state.isOriginator || fc({
            communicationLayerPreference: r,
            otherPublicKey: i,
            reconnect: o,
            ecies: f,
            communicationServerUrl: w,
            instance: this
        }),
        this.emitServiceStatusEvent({
            context: "constructor"
        })
    }
    initFromDappStorage() {
        return X(this, void 0, void 0, function*() {
            var t;
            if (this.state.storageManager) {
                const n = yield this.state.storageManager.getPersistedChannelConfig({});
                n && (this.state.channelConfig = n,
                this.state.channelId = n.channelId,
                this.state.deeplinkProtocolAvailable = (t = n.deeplinkProtocolAvailable) !== null && t !== void 0 && t,
                n.relayPersistence && (this.state.authorized = !0,
                this.state.ready = !0,
                this.setConnectionStatus(Be.LINKED),
                yield this.connectToChannel({
                    channelId: n.channelId
                })))
            }
            fc({
                communicationLayerPreference: xn.SOCKET,
                otherPublicKey: this.state.otherPublicKey,
                reconnect: this._options.reconnect,
                ecies: this._options.ecies,
                communicationServerUrl: this.state.communicationServerUrl,
                instance: this
            })
        })
    }
    originatorSessionConnect() {
        return X(this, void 0, void 0, function*() {
            return yield function(t) {
                return X(this, void 0, void 0, function*() {
                    var n;
                    const {state: r} = t;
                    if (!r.storageManager)
                        return void q.RemoteCommunication("[RemoteCommunication: originatorSessionConnect()] no storage manager defined - skip");
                    const i = yield r.storageManager.getPersistedChannelConfig({});
                    if (q.RemoteCommunication(`[RemoteCommunication: originatorSessionConnect()] autoStarted=${r.originatorConnectStarted} channelConfig`, i),
                    (n = r.communicationLayer) === null || n === void 0 ? void 0 : n.isConnected())
                        return q.RemoteCommunication("[RemoteCommunication: originatorSessionConnect()] socket already connected - skip"),
                        i;
                    if (i) {
                        if (i.validUntil > Date.now())
                            return r.channelConfig = i,
                            r.originatorConnectStarted = !0,
                            r.channelId = i?.channelId,
                            r.reconnection = !0,
                            i;
                        q.RemoteCommunication("[RemoteCommunication: autoConnect()] Session has expired")
                    }
                    r.originatorConnectStarted = !1
                })
            }(this)
        })
    }
    generateChannelIdConnect() {
        return X(this, void 0, void 0, function*() {
            return function(t) {
                return X(this, void 0, void 0, function*() {
                    var n, r, i, o, c, s;
                    if (!t.communicationLayer)
                        throw new Error("communication layer not initialized");
                    if (t.ready)
                        throw new Error("Channel already connected");
                    if (t.channelId && (!((n = t.communicationLayer) === null || n === void 0) && n.isConnected()))
                        return t.channelConfig = Object.assign(Object.assign({}, t.channelConfig), {
                            channelId: t.channelId,
                            validUntil: Date.now() + t.sessionDuration
                        }),
                        (r = t.storageManager) === null || r === void 0 || r.persistChannelConfig(t.channelConfig),
                        {
                            channelId: t.channelId,
                            privKey: (o = (i = t.communicationLayer) === null || i === void 0 ? void 0 : i.getKeyInfo()) === null || o === void 0 ? void 0 : o.ecies.private,
                            pubKey: (s = (c = t.communicationLayer) === null || c === void 0 ? void 0 : c.getKeyInfo()) === null || s === void 0 ? void 0 : s.ecies.public
                        };
                    q.RemoteCommunication("[RemoteCommunication: generateChannelId()]");
                    const a = yield t.communicationLayer.createChannel();
                    q.RemoteCommunication("[RemoteCommunication: generateChannelId()] channel created", a);
                    const l = Object.assign(Object.assign({}, t.channelConfig), {
                        channelId: a.channelId,
                        localKey: a.privKey,
                        validUntil: Date.now() + t.sessionDuration
                    });
                    return t.channelId = a.channelId,
                    t.channelConfig = l,
                    {
                        channelId: t.channelId,
                        pubKey: a.pubKey,
                        privKey: a.privKey
                    }
                })
            }(this.state)
        })
    }
    clean() {
        return rd(this.state)
    }
    connectToChannel({channelId: t, withKeyExchange: n, authorized: r}) {
        return function(i) {
            return X(this, arguments, void 0, function*({channelId: o, withKeyExchange: c, authorized: s, state: a}) {
                var l, u, d;
                if (!Qo(o))
                    throw q.RemoteCommunication(`[RemoteCommunication: connectToChannel()] context=${a.context} invalid channel channelId=${o}`),
                    new Error(`Invalid channel ${o}`);
                if (q.RemoteCommunication(`[RemoteCommunication: connectToChannel()] context=${a.context} channelId=${o} withKeyExchange=${c}`),
                (l = a.communicationLayer) === null || l === void 0 ? void 0 : l.isConnected())
                    return void q.RemoteCommunication(`[RemoteCommunication: connectToChannel()] context=${a.context} already connected - interrupt connection.`);
                a.channelId = o,
                yield(u = a.communicationLayer) === null || u === void 0 ? void 0 : u.connectToChannel({
                    channelId: o,
                    authorized: s,
                    withKeyExchange: c
                });
                const f = Object.assign(Object.assign({}, a.channelConfig), {
                    channelId: o,
                    validUntil: Date.now() + a.sessionDuration
                });
                a.channelConfig = f,
                (d = a.storageManager) === null || d === void 0 || d.persistChannelConfig(f)
            })
        }({
            channelId: t,
            authorized: r,
            withKeyExchange: n,
            state: this.state
        })
    }
    sendMessage(t) {
        return function(n, r) {
            return X(this, void 0, void 0, function*() {
                var i, o;
                const {state: c} = n;
                q.RemoteCommunication(`[RemoteCommunication: sendMessage()] context=${c.context} paused=${c.paused} ready=${c.ready} relayPersistence=${c.relayPersistence} authorized=${c.authorized} socket=${(i = c.communicationLayer) === null || i === void 0 ? void 0 : i.isConnected()} clientsConnected=${c.clientsConnected} status=${c._connectionStatus}`, r),
                c.relayPersistence || c.ready && (!((o = c.communicationLayer) === null || o === void 0) && o.isConnected()) && c.clientsConnected || (q.RemoteCommunication(`[RemoteCommunication: sendMessage()] context=${c.context}  SKIP message waiting for MM mobile readiness.`),
                yield new Promise(s => {
                    n.once(te.CLIENTS_READY, s)
                }
                ),
                q.RemoteCommunication(`[RemoteCommunication: sendMessage()] context=${c.context}  AFTER SKIP / READY -- sending pending message`));
                try {
                    return yield function(a, l) {
                        return X(this, void 0, void 0, function*() {
                            return new Promise(u => {
                                var d;
                                const {state: f} = a;
                                q.RemoteCommunication(`[RemoteCommunication: handleAuthorization()] context=${f.context} ready=${f.ready} authorized=${f.authorized} method=${l.method}`),
                                !f.isOriginator || f.authorized || f.relayPersistence ? (d = f.communicationLayer) === null || d === void 0 || d.sendMessage(l).then(h => {
                                    u(h)
                                }
                                ).catch(h => {
                                    u(!1)
                                }
                                ) : a.once(te.AUTHORIZED, () => {
                                    var h;
                                    q.RemoteCommunication(`[RemoteCommunication: handleAuthorization()] context=${f.context}  AFTER SKIP / AUTHORIZED -- sending pending message`),
                                    (h = f.communicationLayer) === null || h === void 0 || h.sendMessage(l).then(g => {
                                        u(g)
                                    }
                                    ).catch(g => {
                                        u(!1)
                                    }
                                    )
                                }
                                )
                            }
                            )
                        })
                    }(n, r)
                } catch (s) {
                    throw s
                }
            })
        }(this, t)
    }
    testStorage() {
        return X(this, void 0, void 0, function*() {
            return function(t) {
                return X(this, void 0, void 0, function*() {
                    var n;
                    const r = yield(n = t.storageManager) === null || n === void 0 ? void 0 : n.getPersistedChannelConfig();
                    q.RemoteCommunication("[RemoteCommunication: testStorage()] res", r)
                })
            }(this.state)
        })
    }
    hasDeeplinkProtocol() {
        return this.state.deeplinkProtocolAvailable
    }
    getChannelConfig() {
        return this.state.channelConfig
    }
    isReady() {
        return this.state.ready
    }
    isConnected() {
        var t;
        return (t = this.state.communicationLayer) === null || t === void 0 ? void 0 : t.isConnected()
    }
    isAuthorized() {
        return this.state.authorized
    }
    isPaused() {
        return this.state.paused
    }
    getCommunicationLayer() {
        return this.state.communicationLayer
    }
    ping() {
        return X(this, void 0, void 0, function*() {
            var t;
            q.RemoteCommunication(`[RemoteCommunication: ping()] channel=${this.state.channelId}`),
            yield(t = this.state.communicationLayer) === null || t === void 0 ? void 0 : t.ping()
        })
    }
    testLogger() {
        q.RemoteCommunication(`testLogger() channel=${this.state.channelId}`),
        q.SocketService(`testLogger() channel=${this.state.channelId}`),
        q.Ecies(`testLogger() channel=${this.state.channelId}`),
        q.KeyExchange(`testLogger() channel=${this.state.channelId}`)
    }
    keyCheck() {
        var t;
        q.RemoteCommunication(`[RemoteCommunication: keyCheck()] channel=${this.state.channelId}`),
        (t = this.state.communicationLayer) === null || t === void 0 || t.keyCheck()
    }
    setConnectionStatus(t) {
        this.state._connectionStatus !== t && (this.state._connectionStatus = t,
        this.emit(te.CONNECTION_STATUS, t),
        this.emitServiceStatusEvent({
            context: "setConnectionStatus"
        }))
    }
    emitServiceStatusEvent(t={}) {
        this.emit(te.SERVICE_STATUS, this.getServiceStatus())
    }
    getConnectionStatus() {
        return this.state._connectionStatus
    }
    getServiceStatus() {
        return {
            originatorInfo: this.state.originatorInfo,
            keyInfo: this.getKeyInfo(),
            connectionStatus: this.state._connectionStatus,
            channelConfig: this.state.channelConfig,
            channelId: this.state.channelId
        }
    }
    getKeyInfo() {
        var t;
        return (t = this.state.communicationLayer) === null || t === void 0 ? void 0 : t.getKeyInfo()
    }
    resetKeys() {
        var t;
        (t = this.state.communicationLayer) === null || t === void 0 || t.resetKeys()
    }
    setOtherPublicKey(t) {
        var n;
        const r = (n = this.state.communicationLayer) === null || n === void 0 ? void 0 : n.getKeyExchange();
        if (!r)
            throw new Error("KeyExchange is not initialized.");
        r.getOtherPublicKey() !== t && r.setOtherPublicKey(t)
    }
    pause() {
        return X(this, void 0, void 0, function*() {
            var t;
            q.RemoteCommunication(`[RemoteCommunication: pause()] channel=${this.state.channelId}`),
            yield(t = this.state.communicationLayer) === null || t === void 0 ? void 0 : t.pause(),
            this.setConnectionStatus(Be.PAUSED)
        })
    }
    getVersion() {
        return pn.version
    }
    hasRelayPersistence() {
        var t;
        return (t = this.state.relayPersistence) !== null && t !== void 0 && t
    }
    resume() {
        return X(this, void 0, void 0, function*() {
            return function(t) {
                return X(this, void 0, void 0, function*() {
                    var n;
                    const {state: r} = t;
                    q.RemoteCommunication(`[RemoteCommunication: resume()] channel=${r.channelId}`),
                    yield(n = r.communicationLayer) === null || n === void 0 ? void 0 : n.resume(),
                    t.setConnectionStatus(Be.LINKED)
                })
            }(this)
        })
    }
    encrypt(t) {
        var n, r, i;
        const o = (n = this.state.communicationLayer) === null || n === void 0 ? void 0 : n.getKeyExchange()
          , c = o?.getOtherPublicKey();
        if (!c)
            throw new Error("KeyExchange not completed");
        return (i = (r = this.state.communicationLayer) === null || r === void 0 ? void 0 : r.state.eciesInstance) === null || i === void 0 ? void 0 : i.encrypt(t, c)
    }
    decrypt(t) {
        var n, r, i;
        if (!(!((n = this.state.communicationLayer) === null || n === void 0) && n.state.eciesInstance))
            throw new Error("ECIES instance is not initialized");
        return (i = (r = this.state.communicationLayer) === null || r === void 0 ? void 0 : r.state.eciesInstance) === null || i === void 0 ? void 0 : i.decrypt(t)
    }
    getChannelId() {
        return this.state.channelId
    }
    getRPCMethodTracker() {
        var t;
        return (t = this.state.communicationLayer) === null || t === void 0 ? void 0 : t.getRPCMethodTracker()
    }
    reject({channelId: t}) {
        return function(n) {
            return X(this, arguments, void 0, function*({channelId: r, state: i}) {
                var o, c, s;
                if (!Qo(r))
                    throw q.RemoteCommunication(`[RemoteCommunication: connectToChannel()] context=${i.context} invalid channel channelId=${r}`),
                    new Error(`Invalid channel ${r}`);
                if (i.isOriginator)
                    return void q.RemoteCommunication(`[RemoteCommunication: reject()] context=${i.context} isOriginator=${i.isOriginator} channelId=${r}`);
                const {socket: a} = (c = (o = i.communicationLayer) === null || o === void 0 ? void 0 : o.state) !== null && c !== void 0 ? c : {};
                a?.connected || (q.RemoteCommunication(`[RemoteCommunication: reject()] context=${i.context} socket already connected`),
                a?.connect()),
                qt(Object.assign(Object.assign({
                    id: r,
                    event: Ae.REJECTED
                }, i.originatorInfo), {
                    sdkVersion: i.sdkVersion,
                    commLayerVersion: pn.version,
                    walletVersion: (s = i.walletInfo) === null || s === void 0 ? void 0 : s.version
                }), i.communicationServerUrl).catch(l => {}
                ),
                yield new Promise( (l, u) => {
                    a?.emit(te.REJECTED, {
                        channelId: r
                    }, (d, f) => {
                        q.RemoteCommunication(`[RemoteCommunication: reject()] context=${i.context} socket=${a?.id}`, {
                            error: d,
                            response: f
                        }),
                        d ? u(d) : l(f)
                    }
                    )
                }
                )
            })
        }({
            channelId: t,
            state: this.state
        })
    }
    disconnect(t) {
        return X(this, void 0, void 0, function*() {
            return sd({
                options: t,
                instance: this
            })
        })
    }
}
(function(e) {
    e.RENEW = "renew",
    e.LINK = "link"
}
)(dc || (dc = {}));
var p0 = "ERC721"
  , g0 = "ERC1155"
  , Me = {
    errors: {
        disconnected: () => "MetaMask: Disconnected from chain. Attempting to connect.",
        permanentlyDisconnected: () => "MetaMask: Disconnected from MetaMask background. Page reload required.",
        sendSiteMetadata: () => "MetaMask: Failed to send site metadata. This is an internal error, please report this bug.",
        unsupportedSync: e => `MetaMask: The MetaMask Ethereum provider does not support synchronous methods like ${e} without a callback parameter.`,
        invalidDuplexStream: () => "Must provide a Node.js-style duplex stream.",
        invalidNetworkParams: () => "MetaMask: Received invalid network parameters. Please report this bug.",
        invalidRequestArgs: () => "Expected a single, non-array, object argument.",
        invalidRequestMethod: () => "'args.method' must be a non-empty string.",
        invalidRequestParams: () => "'args.params' must be an object or array if provided.",
        invalidLoggerObject: () => "'args.logger' must be an object if provided.",
        invalidLoggerMethod: e => `'args.logger' must include required method '${e}'.`
    },
    info: {
        connected: e => `MetaMask: Connected to chain with ID "${e}".`
    },
    warnings: {
        chainIdDeprecation: `MetaMask: 'ethereum.chainId' is deprecated and may be removed in the future. Please use the 'eth_chainId' RPC method instead.
For more information, see: https://github.com/MetaMask/metamask-improvement-proposals/discussions/23`,
        networkVersionDeprecation: `MetaMask: 'ethereum.networkVersion' is deprecated and may be removed in the future. Please use the 'net_version' RPC method instead.
For more information, see: https://github.com/MetaMask/metamask-improvement-proposals/discussions/23`,
        selectedAddressDeprecation: `MetaMask: 'ethereum.selectedAddress' is deprecated and may be removed in the future. Please use the 'eth_accounts' RPC method instead.
For more information, see: https://github.com/MetaMask/metamask-improvement-proposals/discussions/23`,
        enableDeprecation: `MetaMask: 'ethereum.enable()' is deprecated and may be removed in the future. Please use the 'eth_requestAccounts' RPC method instead.
For more information, see: https://eips.ethereum.org/EIPS/eip-1102`,
        sendDeprecation: `MetaMask: 'ethereum.send(...)' is deprecated and may be removed in the future. Please use 'ethereum.sendAsync(...)' or 'ethereum.request(...)' instead.
For more information, see: https://eips.ethereum.org/EIPS/eip-1193`,
        events: {
            close: `MetaMask: The event 'close' is deprecated and may be removed in the future. Please use 'disconnect' instead.
For more information, see: https://eips.ethereum.org/EIPS/eip-1193#disconnect`,
            data: `MetaMask: The event 'data' is deprecated and will be removed in the future. Use 'message' instead.
For more information, see: https://eips.ethereum.org/EIPS/eip-1193#message`,
            networkChanged: `MetaMask: The event 'networkChanged' is deprecated and may be removed in the future. Use 'chainChanged' instead.
For more information, see: https://eips.ethereum.org/EIPS/eip-1193#chainchanged`,
            notification: `MetaMask: The event 'notification' is deprecated and may be removed in the future. Use 'message' instead.
For more information, see: https://eips.ethereum.org/EIPS/eip-1193#message`
        },
        rpc: {
            ethDecryptDeprecation: `MetaMask: The RPC method 'eth_decrypt' is deprecated and may be removed in the future.
For more information, see: https://medium.com/metamask/metamask-api-method-deprecation-2b0564a84686`,
            ethGetEncryptionPublicKeyDeprecation: `MetaMask: The RPC method 'eth_getEncryptionPublicKey' is deprecated and may be removed in the future.
For more information, see: https://medium.com/metamask/metamask-api-method-deprecation-2b0564a84686`,
            walletWatchAssetNFTExperimental: `MetaMask: The RPC method 'wallet_watchAsset' is experimental for ERC721/ERC1155 assets and may change in the future.
For more information, see: https://github.com/MetaMask/metamask-improvement-proposals/blob/main/MIPs/mip-1.md and https://github.com/MetaMask/metamask-improvement-proposals/blob/main/PROCESS-GUIDE.md#proposal-lifecycle`
        },
        experimentalMethods: "MetaMask: 'ethereum._metamask' exposes non-standard, experimental methods. They may be removed or changed without warning."
    }
};
function m0(e) {
    const t = {
        ethDecryptDeprecation: !1,
        ethGetEncryptionPublicKeyDeprecation: !1,
        walletWatchAssetNFTExperimental: !1
    };
    return (n, r, i) => {
        t.ethDecryptDeprecation || n.method !== "eth_decrypt" ? t.ethGetEncryptionPublicKeyDeprecation || n.method !== "eth_getEncryptionPublicKey" ? !t.walletWatchAssetNFTExperimental && n.method === "wallet_watchAsset" && [p0, g0].includes(n.params?.type || "") && (e.warn(Me.warnings.rpc.walletWatchAssetNFTExperimental),
        t.walletWatchAssetNFTExperimental = !0) : (e.warn(Me.warnings.rpc.ethGetEncryptionPublicKeyDeprecation),
        t.ethGetEncryptionPublicKeyDeprecation = !0) : (e.warn(Me.warnings.rpc.ethDecryptDeprecation),
        t.ethDecryptDeprecation = !0),
        i()
    }
}
var ad = 4294967295
  , hc = Math.floor(Math.random() * ad);
function y0() {
    return (e, t, n, r) => {
        const i = e.id
          , o = hc = (hc + 1) % ad;
        e.id = o,
        t.id = o,
        n(c => {
            e.id = i,
            t.id = i,
            c()
        }
        )
    }
}
var zs = (e, t, n) => {
    if (!t.has(e))
        throw TypeError("Cannot " + n)
}
  , ln = (e, t, n) => (zs(e, t, "read from private field"),
n ? n.call(e) : t.get(e))
  , yt = (e, t, n) => {
    if (t.has(e))
        throw TypeError("Cannot add the same private member more than once");
    t instanceof WeakSet ? t.add(e) : t.set(e, n)
}
  , ni = (e, t, n, r) => (zs(e, t, "write to private field"),
t.set(e, n),
n)
  , Fe = (e, t, n) => (zs(e, t, "access private method"),
n)
  , on = {
    invalidInput: -32e3,
    resourceNotFound: -32001,
    resourceUnavailable: -32002,
    transactionRejected: -32003,
    methodNotSupported: -32004,
    limitExceeded: -32005,
    parse: -32700,
    invalidRequest: -32600,
    methodNotFound: -32601,
    invalidParams: -32602,
    internal: -32603
}
  , pc = {
    "-32700": {
        standard: "JSON RPC 2.0",
        message: "Invalid JSON was received by the server. An error occurred on the server while parsing the JSON text."
    },
    "-32600": {
        standard: "JSON RPC 2.0",
        message: "The JSON sent is not a valid Request object."
    },
    "-32601": {
        standard: "JSON RPC 2.0",
        message: "The method does not exist / is not available."
    },
    "-32602": {
        standard: "JSON RPC 2.0",
        message: "Invalid method parameter(s)."
    },
    "-32603": {
        standard: "JSON RPC 2.0",
        message: "Internal JSON-RPC error."
    },
    "-32000": {
        standard: "EIP-1474",
        message: "Invalid input."
    },
    "-32001": {
        standard: "EIP-1474",
        message: "Resource not found."
    },
    "-32002": {
        standard: "EIP-1474",
        message: "Resource unavailable."
    },
    "-32003": {
        standard: "EIP-1474",
        message: "Transaction rejected."
    },
    "-32004": {
        standard: "EIP-1474",
        message: "Method not supported."
    },
    "-32005": {
        standard: "EIP-1474",
        message: "Request limit exceeded."
    },
    4001: {
        standard: "EIP-1193",
        message: "User rejected the request."
    },
    4100: {
        standard: "EIP-1193",
        message: "The requested account and/or method has not been authorized by the user."
    },
    4200: {
        standard: "EIP-1193",
        message: "The requested method is not supported by this Ethereum provider."
    },
    4900: {
        standard: "EIP-1193",
        message: "The provider is disconnected from all chains."
    },
    4901: {
        standard: "EIP-1193",
        message: "The provider is disconnected from the specified chain."
    }
};
function gc(e) {
    return !!e && typeof e == "object" && !Array.isArray(e)
}
var Ni = (e, t) => Object.hasOwnProperty.call(e, t);
class v0 extends TypeError {
    constructor(t, n) {
        let r;
        const {message: i, explanation: o, ...c} = t
          , {path: s} = t
          , a = s.length === 0 ? i : `At path: ${s.join(".")} -- ${i}`;
        super(o ?? a),
        o != null && (this.cause = a),
        Object.assign(this, c),
        this.name = this.constructor.name,
        this.failures = () => r ?? (r = [t, ...n()])
    }
}
function zt(e) {
    return typeof e == "object" && e != null
}
function Ot(e) {
    return typeof e == "symbol" ? e.toString() : typeof e == "string" ? JSON.stringify(e) : `${e}`
}
function b0(e, t, n, r) {
    if (e === !0)
        return;
    e === !1 ? e = {} : typeof e == "string" && (e = {
        message: e
    });
    const {path: i, branch: o} = t
      , {type: c} = n
      , {refinement: s, message: a=`Expected a value of type \`${c}\`${s ? ` with refinement \`${s}\`` : ""}, but received: \`${Ot(r)}\``} = e;
    return {
        value: r,
        type: c,
        refinement: s,
        key: i[i.length - 1],
        path: i,
        branch: o,
        ...e,
        message: a
    }
}
function *mc(e, t, n, r) {
    (function(i) {
        return zt(i) && typeof i[Symbol.iterator] == "function"
    }
    )(e) || (e = [e]);
    for (const i of e) {
        const o = b0(i, t, n, r);
        o && (yield o)
    }
}
function *qs(e, t, n={}) {
    const {path: r=[], branch: i=[e], coerce: o=!1, mask: c=!1} = n
      , s = {
        path: r,
        branch: i
    };
    if (o && (e = t.coercer(e, s),
    c && t.type !== "type" && zt(t.schema) && zt(e) && !Array.isArray(e)))
        for (const l in e)
            t.schema[l] === void 0 && delete e[l];
    let a = "valid";
    for (const l of t.validator(e, s))
        l.explanation = n.message,
        a = "not_valid",
        yield[l, void 0];
    for (let[l,u,d] of t.entries(e, s)) {
        const f = qs(u, d, {
            path: l === void 0 ? r : [...r, l],
            branch: l === void 0 ? i : [...i, u],
            coerce: o,
            mask: c,
            message: n.message
        });
        for (const h of f)
            h[0] ? (a = h[0].refinement != null ? "not_refined" : "not_valid",
            yield[h[0], void 0]) : o && (u = h[1],
            l === void 0 ? e = u : e instanceof Map ? e.set(l, u) : e instanceof Set ? e.add(u) : zt(e) && (u !== void 0 || l in e) && (e[l] = u))
    }
    if (a !== "not_valid")
        for (const l of t.refiner(e, s))
            l.explanation = n.message,
            a = "not_refined",
            yield[l, void 0];
    a === "valid" && (yield[void 0, e])
}
class wt {
    constructor(t) {
        const {type: n, schema: r, validator: i, refiner: o, coercer: c=a => a, entries: s=function*() {}
        } = t;
        this.type = n,
        this.schema = r,
        this.entries = s,
        this.coercer = c,
        this.validator = i ? (a, l) => mc(i(a, l), l, this, a) : () => [],
        this.refiner = o ? (a, l) => mc(o(a, l), l, this, a) : () => []
    }
    assert(t, n) {
        return cd(t, this, n)
    }
    create(t, n) {
        return ld(t, this, n)
    }
    is(t) {
        return er(t, this)
    }
    mask(t, n) {
        return function(r, i, o) {
            const c = kr(r, i, {
                coerce: !0,
                mask: !0,
                message: o
            });
            if (c[0])
                throw c[0];
            return c[1]
        }(t, this, n)
    }
    validate(t, n={}) {
        return kr(t, this, n)
    }
}
function cd(e, t, n) {
    const r = kr(e, t, {
        message: n
    });
    if (r[0])
        throw r[0]
}
function ld(e, t, n) {
    const r = kr(e, t, {
        coerce: !0,
        message: n
    });
    if (r[0])
        throw r[0];
    return r[1]
}
function er(e, t) {
    return !kr(e, t)[0]
}
function kr(e, t, n={}) {
    const r = qs(e, t, n)
      , i = function(o) {
        const {done: c, value: s} = o.next();
        return c ? void 0 : s
    }(r);
    return i[0] ? [new v0(i[0],function*() {
        for (const c of r)
            c[0] && (yield c[0])
    }
    ), void 0] : [void 0, i[1]]
}
function gn(e, t) {
    return new wt({
        type: e,
        schema: null,
        validator: t
    })
}
function yc(e) {
    let t;
    return new wt({
        type: "lazy",
        schema: null,
        *entries(n, r) {
            t ?? (t = e()),
            yield*t.entries(n, r)
        },
        validator: (n, r) => (t ?? (t = e()),
        t.validator(n, r)),
        coercer: (n, r) => (t ?? (t = e()),
        t.coercer(n, r)),
        refiner: (n, r) => (t ?? (t = e()),
        t.refiner(n, r))
    })
}
function ud(e) {
    return new wt({
        type: "array",
        schema: e,
        *entries(t) {
            if (e && Array.isArray(t))
                for (const [n,r] of t.entries())
                    yield[n, r, e]
        },
        coercer: t => Array.isArray(t) ? t.slice() : t,
        validator: t => Array.isArray(t) || `Expected an array value, but received: ${Ot(t)}`
    })
}
function dd(e) {
    const t = Ot(e)
      , n = typeof e;
    return new wt({
        type: "literal",
        schema: n === "string" || n === "number" || n === "boolean" ? e : null,
        validator: r => r === e || `Expected the literal \`${t}\`, but received: ${Ot(r)}`
    })
}
function fd() {
    return gn("number", e => typeof e == "number" && !isNaN(e) || `Expected a number, but received: ${Ot(e)}`)
}
function hd(e) {
    const t = e ? Object.keys(e) : []
      , n = gn("never", () => !1);
    return new wt({
        type: "object",
        schema: e || null,
        *entries(r) {
            if (e && zt(r)) {
                const i = new Set(Object.keys(r));
                for (const o of t)
                    i.delete(o),
                    yield[o, r[o], e[o]];
                for (const o of i)
                    yield[o, r[o], n]
            }
        },
        validator: r => zt(r) || `Expected an object, but received: ${Ot(r)}`,
        coercer: r => zt(r) ? {
            ...r
        } : r
    })
}
function vc(e) {
    return new wt({
        ...e,
        validator: (t, n) => t === void 0 || e.validator(t, n),
        refiner: (t, n) => t === void 0 || e.refiner(t, n)
    })
}
function pd(e, t) {
    return new wt({
        type: "record",
        schema: null,
        *entries(n) {
            if (zt(n))
                for (const r in n) {
                    const i = n[r];
                    yield[r, r, e],
                    yield[r, i, t]
                }
        },
        validator: n => zt(n) || `Expected an object, but received: ${Ot(n)}`
    })
}
function mn() {
    return gn("string", e => typeof e == "string" || `Expected a string, but received: ${Ot(e)}`)
}
function to(e) {
    const t = e.map(n => n.type).join(" | ");
    return new wt({
        type: "union",
        schema: null,
        coercer(n) {
            for (const r of e) {
                const [i,o] = r.validate(n, {
                    coerce: !0
                });
                if (!i)
                    return o
            }
            return n
        },
        validator(n, r) {
            const i = [];
            for (const o of e) {
                const [...c] = qs(n, o, r)
                  , [s] = c;
                if (!s[0])
                    return [];
                for (const [a] of c)
                    a && i.push(a)
            }
            return [`Expected the value to satisfy a union of \`${t}\`, but received: ${Ot(n)}`, ...i]
        }
    })
}
function w0(e) {
    return function(t) {
        return function(n) {
            return typeof n == "object" && n !== null && "message"in n
        }(t) && typeof t.message == "string" ? t.message : t == null ? "" : String(t)
    }(e).replace(/\.$/u, "")
}
function E0(e, t) {
    return n = e,
    typeof n?.prototype?.constructor?.name == "string" ? new e({
        message: t
    }) : e({
        message: t
    });
    var n
}
var C0 = class extends Error {
    constructor(e) {
        super(e.message),
        this.code = "ERR_ASSERTION"
    }
}
;
function gd() {
    throw new Error("setTimeout has not been defined")
}
function md() {
    throw new Error("clearTimeout has not been defined")
}
var Xt = gd
  , Qt = md;
function yd(e) {
    if (Xt === setTimeout)
        return setTimeout(e, 0);
    if ((Xt === gd || !Xt) && setTimeout)
        return Xt = setTimeout,
        setTimeout(e, 0);
    try {
        return Xt(e, 0)
    } catch {
        try {
            return Xt.call(null, e, 0)
        } catch {
            return Xt.call(this, e, 0)
        }
    }
}
typeof We.setTimeout == "function" && (Xt = setTimeout),
typeof We.clearTimeout == "function" && (Qt = clearTimeout);
var _n, Ft = [], Gn = !1, fi = -1;
function _0() {
    Gn && _n && (Gn = !1,
    _n.length ? Ft = _n.concat(Ft) : fi = -1,
    Ft.length && vd())
}
function vd() {
    if (!Gn) {
        var e = yd(_0);
        Gn = !0;
        for (var t = Ft.length; t; ) {
            for (_n = Ft,
            Ft = []; ++fi < t; )
                _n && _n[fi].run();
            fi = -1,
            t = Ft.length
        }
        _n = null,
        Gn = !1,
        function(n) {
            if (Qt === clearTimeout)
                return clearTimeout(n);
            if ((Qt === md || !Qt) && clearTimeout)
                return Qt = clearTimeout,
                clearTimeout(n);
            try {
                return Qt(n)
            } catch {
                try {
                    return Qt.call(null, n)
                } catch {
                    return Qt.call(this, n)
                }
            }
        }(e)
    }
}
function bd(e, t) {
    this.fun = e,
    this.array = t
}
bd.prototype.run = function() {
    this.fun.apply(null, this.array)
}
;
function An() {}
var S0 = An
  , k0 = An
  , x0 = An
  , M0 = An
  , A0 = An
  , L0 = An
  , T0 = An
  , Bn = We.performance || {}
  , R0 = Bn.now || Bn.mozNow || Bn.msNow || Bn.oNow || Bn.webkitNow || function() {
    return new Date().getTime()
}
  , P0 = new Date
  , we = {
    nextTick: function(e) {
        var t = new Array(arguments.length - 1);
        if (arguments.length > 1)
            for (var n = 1; n < arguments.length; n++)
                t[n - 1] = arguments[n];
        Ft.push(new bd(e,t)),
        Ft.length !== 1 || Gn || yd(vd)
    },
    title: "browser",
    browser: !0,
    env: {},
    argv: [],
    version: "",
    versions: {},
    on: S0,
    addListener: k0,
    once: x0,
    off: M0,
    removeListener: A0,
    removeAllListeners: L0,
    emit: T0,
    binding: function(e) {
        throw new Error("process.binding is not supported")
    },
    cwd: function() {
        return "/"
    },
    chdir: function(e) {
        throw new Error("process.chdir is not supported")
    },
    umask: function() {
        return 0
    },
    hrtime: function(e) {
        var t = .001 * R0.call(Bn)
          , n = Math.floor(t)
          , r = Math.floor(t % 1 * 1e9);
        return e && (n -= e[0],
        (r -= e[1]) < 0 && (n--,
        r += 1e9)),
        [n, r]
    },
    platform: "browser",
    release: {},
    config: {},
    uptime: function() {
        return (new Date - P0) / 1e3
    }
}
  , xr = e => hd(e);
function bc({path: e, branch: t}) {
    const n = e[e.length - 1];
    return Ni(t[t.length - 2], n)
}
function Di(e) {
    return new wt({
        ...e,
        type: `optional ${e.type}`,
        validator: (t, n) => !bc(n) || e.validator(t, n),
        refiner: (t, n) => !bc(n) || e.refiner(t, n)
    })
}
var ri, wc, Ec, Bi = to([dd(null), gn("boolean", e => typeof e == "boolean"), gn("finite number", e => er(e, fd()) && Number.isFinite(e)), mn(), ud(yc( () => Bi)), pd(mn(), yc( () => Bi))]), Mr = (ri = Bi,
wc = gn("any", () => !0),
Ec = e => (function(t, n, r="Assertion failed", i=C0) {
    try {
        cd(t, n)
    } catch (o) {
        throw E0(i, `${r}: ${w0(o)}.`)
    }
}(e, Bi),
JSON.parse(JSON.stringify(e, (t, n) => {
    if (t !== "__proto__" && t !== "constructor")
        return n
}
))),
new wt({
    ...ri,
    coercer: (e, t) => er(e, wc) ? ri.coercer(Ec(e, t), t) : ri.coercer(e, t)
}));
function fs(e) {
    try {
        return function(t) {
            ld(t, Mr)
        }(e),
        !0
    } catch {
        return !1
    }
}
var hr = dd("2.0")
  , hi = function(e) {
    return new wt({
        ...e,
        validator: (t, n) => t === null || e.validator(t, n),
        refiner: (t, n) => t === null || e.refiner(t, n)
    })
}(to([fd(), mn()]))
  , hs = xr({
    code: gn("integer", e => typeof e == "number" && !isNaN(e) && Number.isInteger(e) || `Expected an integer, but received: ${Ot(e)}`),
    message: mn(),
    data: Di(Mr),
    stack: Di(mn())
})
  , wd = to([pd(mn(), Mr), ud(Mr)])
  , O0 = xr({
    id: hi,
    jsonrpc: hr,
    method: mn(),
    params: Di(wd)
})
  , I0 = xr({
    jsonrpc: hr,
    method: mn(),
    params: Di(wd)
});
function Cc(e) {
    return er(e, O0)
}
function _c(e) {
    return er(e, hs)
}
hd({
    id: hi,
    jsonrpc: hr,
    result: vc(gn("unknown", () => !0)),
    error: vc(hs)
}),
to([xr({
    id: hi,
    jsonrpc: hr,
    result: Mr
}), xr({
    id: hi,
    jsonrpc: hr,
    error: hs
})]);
var Sc = on.internal
  , N0 = "Unspecified error message. This is a bug, please report it."
  , D0 = {
    code: Sc,
    message: Ed(Sc)
}
  , B0 = "Unspecified server error.";
function Ed(e, t=N0) {
    if (function(n) {
        return Number.isInteger(n)
    }(e)) {
        const n = e.toString();
        if (Ni(pc, n))
            return pc[n].message;
        if (function(r) {
            return r >= -32099 && r <= -32e3
        }(e))
            return B0
    }
    return t
}
function kc(e, {fallbackError: t=D0, shouldIncludeStack: n=!0}={}) {
    if (!_c(t))
        throw new Error("Must provide fallback error with integer number code and string message.");
    const r = function(i, o) {
        if (i && typeof i == "object" && "serialize"in i && typeof i.serialize == "function")
            return i.serialize();
        if (_c(i))
            return i;
        const c = Cd(i);
        return {
            ...o,
            data: {
                cause: c
            }
        }
    }(e, t);
    return n || delete r.stack,
    r
}
function Cd(e) {
    return Array.isArray(e) ? e.map(t => fs(t) ? t : gc(t) ? xc(t) : null) : gc(e) ? xc(e) : fs(e) ? e : null
}
function xc(e) {
    return Object.getOwnPropertyNames(e).reduce( (t, n) => {
        const r = e[n];
        return fs(r) && (t[n] = r),
        t
    }
    , {})
}
var _d = lr;
lr.default = lr,
lr.stable = Mc,
lr.stableStringify = Mc;
var $i = "[...]"
  , Sd = "[Circular]"
  , Mn = []
  , Sn = [];
function kd() {
    return {
        depthLimit: Number.MAX_SAFE_INTEGER,
        edgesLimit: Number.MAX_SAFE_INTEGER
    }
}
function lr(e, t, n, r) {
    var i;
    r === void 0 && (r = kd()),
    ps(e, "", 0, [], void 0, 0, r);
    try {
        i = Sn.length === 0 ? JSON.stringify(e, t, n) : JSON.stringify(e, xd(t), n)
    } catch {
        return JSON.stringify("[unable to serialize, circular reference is too complex to analyze]")
    } finally {
        for (; Mn.length !== 0; ) {
            var o = Mn.pop();
            o.length === 4 ? Object.defineProperty(o[0], o[1], o[3]) : o[0][o[1]] = o[2]
        }
    }
    return i
}
function Zn(e, t, n, r) {
    var i = Object.getOwnPropertyDescriptor(r, n);
    i.get !== void 0 ? i.configurable ? (Object.defineProperty(r, n, {
        value: e
    }),
    Mn.push([r, n, t, i])) : Sn.push([t, n, e]) : (r[n] = e,
    Mn.push([r, n, t]))
}
function ps(e, t, n, r, i, o, c) {
    var s;
    if (o += 1,
    typeof e == "object" && e !== null) {
        for (s = 0; s < r.length; s++)
            if (r[s] === e)
                return void Zn(Sd, e, t, i);
        if (c.depthLimit !== void 0 && o > c.depthLimit || c.edgesLimit !== void 0 && n + 1 > c.edgesLimit)
            return void Zn($i, e, t, i);
        if (r.push(e),
        Array.isArray(e))
            for (s = 0; s < e.length; s++)
                ps(e[s], s, s, r, e, o, c);
        else {
            var a = Object.keys(e);
            for (s = 0; s < a.length; s++) {
                var l = a[s];
                ps(e[l], l, s, r, e, o, c)
            }
        }
        r.pop()
    }
}
function $0(e, t) {
    return e < t ? -1 : e > t ? 1 : 0
}
function Mc(e, t, n, r) {
    r === void 0 && (r = kd());
    var i, o = gs(e, "", 0, [], void 0, 0, r) || e;
    try {
        i = Sn.length === 0 ? JSON.stringify(o, t, n) : JSON.stringify(o, xd(t), n)
    } catch {
        return JSON.stringify("[unable to serialize, circular reference is too complex to analyze]")
    } finally {
        for (; Mn.length !== 0; ) {
            var c = Mn.pop();
            c.length === 4 ? Object.defineProperty(c[0], c[1], c[3]) : c[0][c[1]] = c[2]
        }
    }
    return i
}
function gs(e, t, n, r, i, o, c) {
    var s;
    if (o += 1,
    typeof e == "object" && e !== null) {
        for (s = 0; s < r.length; s++)
            if (r[s] === e)
                return void Zn(Sd, e, t, i);
        try {
            if (typeof e.toJSON == "function")
                return
        } catch {
            return
        }
        if (c.depthLimit !== void 0 && o > c.depthLimit || c.edgesLimit !== void 0 && n + 1 > c.edgesLimit)
            return void Zn($i, e, t, i);
        if (r.push(e),
        Array.isArray(e))
            for (s = 0; s < e.length; s++)
                gs(e[s], s, s, r, e, o, c);
        else {
            var a = {}
              , l = Object.keys(e).sort($0);
            for (s = 0; s < l.length; s++) {
                var u = l[s];
                gs(e[u], u, s, r, e, o, c),
                a[u] = e[u]
            }
            if (i === void 0)
                return a;
            Mn.push([i, t, e]),
            i[t] = a
        }
        r.pop()
    }
}
function xd(e) {
    return e = e !== void 0 ? e : function(t, n) {
        return n
    }
    ,
    function(t, n) {
        if (Sn.length > 0)
            for (var r = 0; r < Sn.length; r++) {
                var i = Sn[r];
                if (i[1] === t && i[0] === n) {
                    n = i[2],
                    Sn.splice(r, 1);
                    break
                }
            }
        return e.call(this, t, n)
    }
}
var j0 = Qi(_d)
  , Bt = class extends Error {
    constructor(e, t, n) {
        if (!Number.isInteger(e))
            throw new Error('"code" must be an integer.');
        if (!t || typeof t != "string")
            throw new Error('"message" must be a non-empty string.');
        super(t),
        this.code = e,
        n !== void 0 && (this.data = n)
    }
    serialize() {
        const e = {
            code: this.code,
            message: this.message
        };
        return this.data !== void 0 && (e.data = this.data,
        function(t) {
            if (typeof t != "object" || t === null)
                return !1;
            try {
                let n = t;
                for (; Object.getPrototypeOf(n) !== null; )
                    n = Object.getPrototypeOf(n);
                return Object.getPrototypeOf(t) === n
            } catch {
                return !1
            }
        }(this.data) && (e.data.cause = Cd(this.data.cause))),
        this.stack && (e.stack = this.stack),
        e
    }
    toString() {
        return j0(this.serialize(), K0, 2)
    }
}
;
function K0(e, t) {
    if (t !== "[Circular]")
        return t
}
var pr = e => U0(on.invalidRequest, e);
function U0(e, t) {
    const [n,r] = function(i) {
        if (i) {
            if (typeof i == "string")
                return [i];
            if (typeof i == "object" && !Array.isArray(i)) {
                const {message: o, data: c} = i;
                if (o && typeof o != "string")
                    throw new Error("Must specify string message.");
                return [o ?? void 0, c]
            }
        }
        return []
    }(t);
    return new Bt(e,n ?? Ed(e),r)
}
var Md = {};
function en() {}
function Ee() {
    Ee.init.call(this)
}
function Ad(e) {
    return e._maxListeners === void 0 ? Ee.defaultMaxListeners : e._maxListeners
}
function Ac(e, t, n, r) {
    var i, o, c;
    if (typeof n != "function")
        throw new TypeError('"listener" argument must be a function');
    if ((o = e._events) ? (o.newListener && (e.emit("newListener", t, n.listener ? n.listener : n),
    o = e._events),
    c = o[t]) : (o = e._events = new en,
    e._eventsCount = 0),
    c) {
        if (typeof c == "function" ? c = o[t] = r ? [n, c] : [c, n] : r ? c.unshift(n) : c.push(n),
        !c.warned && (i = Ad(e)) && i > 0 && c.length > i) {
            c.warned = !0;
            var s = new Error("Possible EventEmitter memory leak detected. " + c.length + " " + t + " listeners added. Use emitter.setMaxListeners() to increase limit");
            s.name = "MaxListenersExceededWarning",
            s.emitter = e,
            s.type = t,
            s.count = c.length,
            function(a) {
                typeof console.warn == "function" ? console.warn(a) : console.log(a)
            }(s)
        }
    } else
        c = o[t] = n,
        ++e._eventsCount;
    return e
}
function Lc(e, t, n) {
    var r = !1;
    function i() {
        e.removeListener(t, i),
        r || (r = !0,
        n.apply(e, arguments))
    }
    return i.listener = n,
    i
}
function Tc(e) {
    var t = this._events;
    if (t) {
        var n = t[e];
        if (typeof n == "function")
            return 1;
        if (n)
            return n.length
    }
    return 0
}
function sr(e, t) {
    for (var n = new Array(t); t--; )
        n[t] = e[t];
    return n
}
en.prototype = Object.create(null),
Ee.EventEmitter = Ee,
Ee.usingDomains = !1,
Ee.prototype.domain = void 0,
Ee.prototype._events = void 0,
Ee.prototype._maxListeners = void 0,
Ee.defaultMaxListeners = 10,
Ee.init = function() {
    this.domain = null,
    Ee.usingDomains && (void 0).active,
    this._events && this._events !== Object.getPrototypeOf(this)._events || (this._events = new en,
    this._eventsCount = 0),
    this._maxListeners = this._maxListeners || void 0
}
,
Ee.prototype.setMaxListeners = function(e) {
    if (typeof e != "number" || e < 0 || isNaN(e))
        throw new TypeError('"n" argument must be a positive number');
    return this._maxListeners = e,
    this
}
,
Ee.prototype.getMaxListeners = function() {
    return Ad(this)
}
,
Ee.prototype.emit = function(e) {
    var t, n, r, i, o, c, s, a = e === "error";
    if (c = this._events)
        a = a && c.error == null;
    else if (!a)
        return !1;
    if (s = this.domain,
    a) {
        if (t = arguments[1],
        !s) {
            if (t instanceof Error)
                throw t;
            var l = new Error('Uncaught, unspecified "error" event. (' + t + ")");
            throw l.context = t,
            l
        }
        return t || (t = new Error('Uncaught, unspecified "error" event')),
        t.domainEmitter = this,
        t.domain = s,
        t.domainThrown = !1,
        s.emit("error", t),
        !1
    }
    if (!(n = c[e]))
        return !1;
    var u = typeof n == "function";
    switch (r = arguments.length) {
    case 1:
        (function(d, f, h) {
            if (f)
                d.call(h);
            else
                for (var g = d.length, m = sr(d, g), w = 0; w < g; ++w)
                    m[w].call(h)
        }
        )(n, u, this);
        break;
    case 2:
        (function(d, f, h, g) {
            if (f)
                d.call(h, g);
            else
                for (var m = d.length, w = sr(d, m), p = 0; p < m; ++p)
                    w[p].call(h, g)
        }
        )(n, u, this, arguments[1]);
        break;
    case 3:
        (function(d, f, h, g, m) {
            if (f)
                d.call(h, g, m);
            else
                for (var w = d.length, p = sr(d, w), k = 0; k < w; ++k)
                    p[k].call(h, g, m)
        }
        )(n, u, this, arguments[1], arguments[2]);
        break;
    case 4:
        (function(d, f, h, g, m, w) {
            if (f)
                d.call(h, g, m, w);
            else
                for (var p = d.length, k = sr(d, p), C = 0; C < p; ++C)
                    k[C].call(h, g, m, w)
        }
        )(n, u, this, arguments[1], arguments[2], arguments[3]);
        break;
    default:
        for (i = new Array(r - 1),
        o = 1; o < r; o++)
            i[o - 1] = arguments[o];
        (function(d, f, h, g) {
            if (f)
                d.apply(h, g);
            else
                for (var m = d.length, w = sr(d, m), p = 0; p < m; ++p)
                    w[p].apply(h, g)
        }
        )(n, u, this, i)
    }
    return !0
}
,
Ee.prototype.addListener = function(e, t) {
    return Ac(this, e, t, !1)
}
,
Ee.prototype.on = Ee.prototype.addListener,
Ee.prototype.prependListener = function(e, t) {
    return Ac(this, e, t, !0)
}
,
Ee.prototype.once = function(e, t) {
    if (typeof t != "function")
        throw new TypeError('"listener" argument must be a function');
    return this.on(e, Lc(this, e, t)),
    this
}
,
Ee.prototype.prependOnceListener = function(e, t) {
    if (typeof t != "function")
        throw new TypeError('"listener" argument must be a function');
    return this.prependListener(e, Lc(this, e, t)),
    this
}
,
Ee.prototype.removeListener = function(e, t) {
    var n, r, i, o, c;
    if (typeof t != "function")
        throw new TypeError('"listener" argument must be a function');
    if (!(r = this._events))
        return this;
    if (!(n = r[e]))
        return this;
    if (n === t || n.listener && n.listener === t)
        --this._eventsCount == 0 ? this._events = new en : (delete r[e],
        r.removeListener && this.emit("removeListener", e, n.listener || t));
    else if (typeof n != "function") {
        for (i = -1,
        o = n.length; o-- > 0; )
            if (n[o] === t || n[o].listener && n[o].listener === t) {
                c = n[o].listener,
                i = o;
                break
            }
        if (i < 0)
            return this;
        if (n.length === 1) {
            if (n[0] = void 0,
            --this._eventsCount == 0)
                return this._events = new en,
                this;
            delete r[e]
        } else
            (function(s, a) {
                for (var l = a, u = l + 1, d = s.length; u < d; l += 1,
                u += 1)
                    s[l] = s[u];
                s.pop()
            }
            )(n, i);
        r.removeListener && this.emit("removeListener", e, c || t)
    }
    return this
}
,
Ee.prototype.off = function(e, t) {
    return this.removeListener(e, t)
}
,
Ee.prototype.removeAllListeners = function(e) {
    var t, n;
    if (!(n = this._events))
        return this;
    if (!n.removeListener)
        return arguments.length === 0 ? (this._events = new en,
        this._eventsCount = 0) : n[e] && (--this._eventsCount == 0 ? this._events = new en : delete n[e]),
        this;
    if (arguments.length === 0) {
        for (var r, i = Object.keys(n), o = 0; o < i.length; ++o)
            (r = i[o]) !== "removeListener" && this.removeAllListeners(r);
        return this.removeAllListeners("removeListener"),
        this._events = new en,
        this._eventsCount = 0,
        this
    }
    if (typeof (t = n[e]) == "function")
        this.removeListener(e, t);
    else if (t)
        do
            this.removeListener(e, t[t.length - 1]);
        while (t[0]);
    return this
}
,
Ee.prototype.listeners = function(e) {
    var t, n, r = this._events;
    return n = r && (t = r[e]) ? typeof t == "function" ? [t.listener || t] : function(i) {
        for (var o = new Array(i.length), c = 0; c < o.length; ++c)
            o[c] = i[c].listener || i[c];
        return o
    }(t) : [],
    n
}
,
Ee.listenerCount = function(e, t) {
    return typeof e.listenerCount == "function" ? e.listenerCount(t) : Tc.call(e, t)
}
,
Ee.prototype.listenerCount = Tc,
Ee.prototype.eventNames = function() {
    return this._eventsCount > 0 ? Reflect.ownKeys(this._events) : []
}
;
var Vs = Ir(Object.freeze({
    __proto__: null,
    EventEmitter: Ee,
    default: Ee
}));
Object.defineProperty(Md, "__esModule", {
    value: !0
});
const H0 = Vs;
function Rc(e, t, n) {
    try {
        Reflect.apply(e, t, n)
    } catch (r) {
        setTimeout( () => {
            throw r
        }
        )
    }
}
let F0 = class extends H0.EventEmitter {
    emit(e, ...t) {
        let n = e === "error";
        const r = this._events;
        if (r !== void 0)
            n = n && r.error === void 0;
        else if (!n)
            return !1;
        if (n) {
            let o;
            if (t.length > 0 && ([o] = t),
            o instanceof Error)
                throw o;
            const c = new Error("Unhandled error." + (o ? ` (${o.message})` : ""));
            throw c.context = o,
            c
        }
        const i = r[e];
        if (i === void 0)
            return !1;
        if (typeof i == "function")
            Rc(i, this, t);
        else {
            const o = i.length
              , c = function(s) {
                const a = s.length
                  , l = new Array(a);
                for (let u = 0; u < a; u += 1)
                    l[u] = s[u];
                return l
            }(i);
            for (let s = 0; s < o; s += 1)
                Rc(c[s], this, t)
        }
        return !0
    }
}
;
var ji, sn, zn, ur, pi, gi, ms, mi, ys, Po, Pc, yi, vs, Oo, Oc, gr, Ki, Io, Ic, Ld = Md.default = F0, mt = class vi extends Ld {
    constructor({notificationHandler: t}={}) {
        super(),
        yt(this, ur),
        yt(this, gi),
        yt(this, mi),
        yt(this, ji, !1),
        yt(this, sn, void 0),
        yt(this, zn, void 0),
        ni(this, sn, []),
        ni(this, zn, t)
    }
    destroy() {
        ln(this, sn).forEach(t => {
            "destroy"in t && typeof t.destroy == "function" && t.destroy()
        }
        ),
        ni(this, sn, []),
        ni(this, ji, !0)
    }
    push(t) {
        Fe(this, ur, pi).call(this),
        ln(this, sn).push(t)
    }
    handle(t, n) {
        if (Fe(this, ur, pi).call(this),
        n && typeof n != "function")
            throw new Error('"callback" must be a function if provided.');
        return Array.isArray(t) ? n ? Fe(this, gi, ms).call(this, t, n) : Fe(this, gi, ms).call(this, t) : n ? Fe(this, mi, ys).call(this, t, n) : this._promiseHandle(t)
    }
    asMiddleware() {
        return Fe(this, ur, pi).call(this),
        async (t, n, r, i) => {
            var o, c;
            try {
                const [s,a,l] = await Fe(o = vi, yi, vs).call(o, t, n, ln(this, sn));
                return a ? (await Fe(c = vi, gr, Ki).call(c, l),
                i(s)) : r(async u => {
                    var d;
                    try {
                        await Fe(d = vi, gr, Ki).call(d, l)
                    } catch (f) {
                        return u(f)
                    }
                    return u()
                }
                )
            } catch (s) {
                return i(s)
            }
        }
    }
    async _promiseHandle(t) {
        return new Promise( (n, r) => {
            Fe(this, mi, ys).call(this, t, (i, o) => {
                i && o === void 0 ? r(i) : n(o)
            }
            ).catch(r)
        }
        )
    }
}
;
ji = new WeakMap,
sn = new WeakMap,
zn = new WeakMap,
ur = new WeakSet,
pi = function() {
    if (ln(this, ji))
        throw new Error("This engine is destroyed and can no longer be used.")
}
,
gi = new WeakSet,
ms = async function(e, t) {
    try {
        if (e.length === 0) {
            const r = [{
                id: null,
                jsonrpc: "2.0",
                error: new Bt(on.invalidRequest,"Request batch must contain plain objects. Received an empty array")
            }];
            return t ? t(null, r) : r
        }
        const n = (await Promise.all(e.map(this._promiseHandle.bind(this)))).filter(r => r !== void 0);
        return t ? t(null, n) : n
    } catch (n) {
        if (t)
            return t(n);
        throw n
    }
}
,
mi = new WeakSet,
ys = async function(e, t) {
    var n;
    if (!e || Array.isArray(e) || typeof e != "object") {
        const c = new Bt(on.invalidRequest,"Requests must be plain objects. Received: " + typeof e,{
            request: e
        });
        return t(c, {
            id: null,
            jsonrpc: "2.0",
            error: c
        })
    }
    if (typeof e.method != "string") {
        const c = new Bt(on.invalidRequest,"Must specify a string method. Received: " + typeof e.method,{
            request: e
        });
        return ln(this, zn) && !Cc(e) ? t(null) : t(c, {
            id: e.id ?? null,
            jsonrpc: "2.0",
            error: c
        })
    }
    if (ln(this, zn) && er(e, I0) && !Cc(e)) {
        try {
            await ln(this, zn).call(this, e)
        } catch (c) {
            return t(c)
        }
        return t(null)
    }
    let r = null;
    const i = {
        ...e
    }
      , o = {
        id: i.id,
        jsonrpc: i.jsonrpc
    };
    try {
        await Fe(n = mt, Po, Pc).call(n, i, o, ln(this, sn))
    } catch (c) {
        r = c
    }
    return r && (delete o.result,
    o.error || (o.error = kc(r))),
    t(r, o)
}
,
Po = new WeakSet,
Pc = async function(e, t, n) {
    var r, i, o;
    const [c,s,a] = await Fe(r = mt, yi, vs).call(r, e, t, n);
    if (Fe(i = mt, Io, Ic).call(i, e, t, s),
    await Fe(o = mt, gr, Ki).call(o, a),
    c)
        throw c
}
,
yi = new WeakSet,
vs = async function(e, t, n) {
    var r;
    const i = [];
    let o = null
      , c = !1;
    for (const s of n)
        if ([o,c] = await Fe(r = mt, Oo, Oc).call(r, e, t, s, i),
        c)
            break;
    return [o, c, i.reverse()]
}
,
Oo = new WeakSet,
Oc = async function(e, t, n, r) {
    return new Promise(i => {
        const o = s => {
            const a = s || t.error;
            a && (t.error = kc(a)),
            i([a, !0])
        }
          , c = s => {
            t.error ? o(t.error) : (s && (typeof s != "function" && o(new Bt(on.internal,`JsonRpcEngine: "next" return handlers must be functions. Received "${typeof s}" for request:
${No(e)}`,{
                request: e
            })),
            r.push(s)),
            i([null, !1]))
        }
        ;
        try {
            n(e, t, c, o)
        } catch (s) {
            o(s)
        }
    }
    )
}
,
gr = new WeakSet,
Ki = async function(e) {
    for (const t of e)
        await new Promise( (n, r) => {
            t(i => i ? r(i) : n())
        }
        )
}
,
Io = new WeakSet,
Ic = function(e, t, n) {
    if (!Ni(t, "result") && !Ni(t, "error"))
        throw new Bt(on.internal,`JsonRpcEngine: Response has no error or result for request:
${No(e)}`,{
            request: e
        });
    if (!n)
        throw new Bt(on.internal,`JsonRpcEngine: Nothing ended request:
${No(e)}`,{
            request: e
        })
}
,
yt(mt, Po),
yt(mt, yi),
yt(mt, Oo),
yt(mt, gr),
yt(mt, Io);
var z0 = mt;
function No(e) {
    return JSON.stringify(e, null, 2)
}
var Td = Object.freeze(["eth_subscription"])
  , q0 = (e=console) => [y0(), V0(e), m0(e)];
function V0(e) {
    return (t, n, r) => {
        typeof t.method == "string" && t.method || (n.error = pr({
            message: "The request 'method' must be a non-empty string.",
            data: t
        })),
        r(i => {
            const {error: o} = n;
            return o && e.error(`MetaMask - RPC Error: ${o.message}`, o),
            i()
        }
        )
    }
}
var bi = (e, t, n=!0) => (r, i) => {
    r || i.error ? t(r || i.error) : !n || Array.isArray(i) ? e(i) : e(i.result)
}
  , Rd = e => !!e && typeof e == "string" && e.startsWith("0x")
  , Pd = () => {}
;
async function Nc(e, t) {
    try {
        const n = await async function() {
            return {
                name: W0(window),
                icon: await G0(window)
            }
        }();
        e.handle({
            jsonrpc: "2.0",
            id: 1,
            method: "metamask_sendDomainMetadata",
            params: n
        }, Pd)
    } catch (n) {
        t.error({
            message: Me.errors.sendSiteMetadata(),
            originalError: n
        })
    }
}
function W0(e) {
    const {document: t} = e
      , n = t.querySelector('head > meta[property="og:site_name"]');
    if (n)
        return n.content;
    const r = t.querySelector('head > meta[name="title"]');
    return r ? r.content : t.title && t.title.length > 0 ? t.title : window.location.hostname
}
async function G0(e) {
    const {document: t} = e
      , n = t.querySelectorAll('head > link[rel~="icon"]');
    for (const r of Array.from(n))
        if (r && await Z0(r.href))
            return r.href;
    return null
}
async function Z0(e) {
    return new Promise( (t, n) => {
        try {
            const r = document.createElement("img");
            r.onload = () => t(!0),
            r.onerror = () => t(!1),
            r.src = e
        } catch (r) {
            n(r)
        }
    }
    )
}
var Od = (e, t, n) => {
    if (!t.has(e))
        throw TypeError("Cannot " + n)
}
  , Mt = (e, t, n) => (Od(e, t, "read from private field"),
n ? n.call(e) : t.get(e))
  , bs = (e, t, n) => {
    if (t.has(e))
        throw TypeError("Cannot add the same private member more than once");
    t instanceof WeakSet ? t.add(e) : t.set(e, n)
}
  , $t = (e, t, n, r) => (Od(e, t, "write to private field"),
t.set(e, n),
n);
function Dc(e, t, n) {
    try {
        Reflect.apply(e, t, n)
    } catch (r) {
        setTimeout( () => {
            throw r
        }
        )
    }
}
class Y0 extends Ee {
    emit(t, ...n) {
        let r = t === "error";
        const i = this._events;
        if (i !== void 0)
            r = r && i.error === void 0;
        else if (!r)
            return !1;
        if (r) {
            let c;
            if (n.length > 0 && ([c] = n),
            c instanceof Error)
                throw c;
            const s = new Error("Unhandled error." + (c ? ` (${c.message})` : ""));
            throw s.context = c,
            s
        }
        const o = i[t];
        if (o === void 0)
            return !1;
        if (typeof o == "function")
            Dc(o, this, n);
        else {
            const c = o.length
              , s = function(a) {
                const l = a.length
                  , u = new Array(l);
                for (let d = 0; d < l; d += 1)
                    u[d] = a[d];
                return u
            }(o);
            for (let a = 0; a < c; a += 1)
                Dc(s[a], this, n)
        }
        return !0
    }
}
var tn, bn, J0 = function e(t, n) {
    if (t === n)
        return !0;
    if (t && n && typeof t == "object" && typeof n == "object") {
        if (t.constructor !== n.constructor)
            return !1;
        var r, i, o;
        if (Array.isArray(t)) {
            if ((r = t.length) != n.length)
                return !1;
            for (i = r; i-- != 0; )
                if (!e(t[i], n[i]))
                    return !1;
            return !0
        }
        if (t.constructor === RegExp)
            return t.source === n.source && t.flags === n.flags;
        if (t.valueOf !== Object.prototype.valueOf)
            return t.valueOf() === n.valueOf();
        if (t.toString !== Object.prototype.toString)
            return t.toString() === n.toString();
        if ((r = (o = Object.keys(t)).length) !== Object.keys(n).length)
            return !1;
        for (i = r; i-- != 0; )
            if (!Object.prototype.hasOwnProperty.call(n, o[i]))
                return !1;
        for (i = r; i-- != 0; ) {
            var c = o[i];
            if (!e(t[c], n[c]))
                return !1
        }
        return !0
    }
    return t != t && n != n
}, X0 = Qi(J0), Id = class Nd extends Y0 {
    constructor({logger: t=console, maxEventListeners: n=100, rpcMiddleware: r=[]}={}) {
        super(),
        bs(this, tn, void 0),
        bs(this, bn, void 0),
        this._log = t,
        this.setMaxListeners(n),
        this._state = {
            ...Nd._defaultState
        },
        $t(this, bn, null),
        $t(this, tn, null),
        this._handleAccountsChanged = this._handleAccountsChanged.bind(this),
        this._handleConnect = this._handleConnect.bind(this),
        this._handleChainChanged = this._handleChainChanged.bind(this),
        this._handleDisconnect = this._handleDisconnect.bind(this),
        this._handleUnlockStateChanged = this._handleUnlockStateChanged.bind(this),
        this._rpcRequest = this._rpcRequest.bind(this),
        this.request = this.request.bind(this);
        const i = new z0;
        r.forEach(o => i.push(o)),
        this._rpcEngine = i
    }
    get chainId() {
        return Mt(this, tn)
    }
    get selectedAddress() {
        return Mt(this, bn)
    }
    isConnected() {
        return this._state.isConnected
    }
    async request(t) {
        if (!t || typeof t != "object" || Array.isArray(t))
            throw pr({
                message: Me.errors.invalidRequestArgs(),
                data: t
            });
        const {method: n, params: r} = t;
        if (typeof n != "string" || n.length === 0)
            throw pr({
                message: Me.errors.invalidRequestMethod(),
                data: t
            });
        if (r !== void 0 && !Array.isArray(r) && (typeof r != "object" || r === null))
            throw pr({
                message: Me.errors.invalidRequestParams(),
                data: t
            });
        const i = r == null ? {
            method: n
        } : {
            method: n,
            params: r
        };
        return new Promise( (o, c) => {
            this._rpcRequest(i, bi(o, c))
        }
        )
    }
    _initializeState(t) {
        if (this._state.initialized)
            throw new Error("Provider already initialized.");
        if (t) {
            const {accounts: n, chainId: r, isUnlocked: i, networkVersion: o} = t;
            this._handleConnect(r),
            this._handleChainChanged({
                chainId: r,
                networkVersion: o
            }),
            this._handleUnlockStateChanged({
                accounts: n,
                isUnlocked: i
            }),
            this._handleAccountsChanged(n)
        }
        this._state.initialized = !0,
        this.emit("_initialized")
    }
    _rpcRequest(t, n) {
        let r = n;
        return Array.isArray(t) || (t.jsonrpc || (t.jsonrpc = "2.0"),
        t.method !== "eth_accounts" && t.method !== "eth_requestAccounts" || (r = (i, o) => {
            this._handleAccountsChanged(o.result ?? [], t.method === "eth_accounts"),
            n(i, o)
        }
        )),
        this._rpcEngine.handle(t, r)
    }
    _handleConnect(t) {
        this._state.isConnected || (this._state.isConnected = !0,
        this.emit("connect", {
            chainId: t
        }),
        this._log.debug(Me.info.connected(t)))
    }
    _handleDisconnect(t, n) {
        if (this._state.isConnected || !this._state.isPermanentlyDisconnected && !t) {
            let r;
            this._state.isConnected = !1,
            t ? (r = new Bt(1013,n ?? Me.errors.disconnected()),
            this._log.debug(r)) : (r = new Bt(1011,n ?? Me.errors.permanentlyDisconnected()),
            this._log.error(r),
            $t(this, tn, null),
            this._state.accounts = null,
            $t(this, bn, null),
            this._state.isUnlocked = !1,
            this._state.isPermanentlyDisconnected = !0),
            this.emit("disconnect", r)
        }
    }
    _handleChainChanged({chainId: t}={}) {
        Rd(t) ? (this._handleConnect(t),
        t !== Mt(this, tn) && ($t(this, tn, t),
        this._state.initialized && this.emit("chainChanged", Mt(this, tn)))) : this._log.error(Me.errors.invalidNetworkParams(), {
            chainId: t
        })
    }
    _handleAccountsChanged(t, n=!1) {
        let r = t;
        Array.isArray(t) || (this._log.error("MetaMask: Received invalid accounts parameter. Please report this bug.", t),
        r = []);
        for (const i of t)
            if (typeof i != "string") {
                this._log.error("MetaMask: Received non-string account. Please report this bug.", t),
                r = [];
                break
            }
        if (!X0(this._state.accounts, r) && (n && this._state.accounts !== null && this._log.error("MetaMask: 'eth_accounts' unexpectedly updated accounts. Please report this bug.", r),
        this._state.accounts = r,
        Mt(this, bn) !== r[0] && $t(this, bn, r[0] || null),
        this._state.initialized)) {
            const i = [...r];
            this.emit("accountsChanged", i)
        }
    }
    _handleUnlockStateChanged({accounts: t, isUnlocked: n}={}) {
        typeof n == "boolean" ? n !== this._state.isUnlocked && (this._state.isUnlocked = n,
        this._handleAccountsChanged(t ?? [])) : this._log.error("MetaMask: Received invalid isUnlocked parameter. Please report this bug.")
    }
}
;
tn = new WeakMap,
bn = new WeakMap,
Id._defaultState = {
    accounts: null,
    isConnected: !1,
    isUnlocked: !1,
    initialized: !1,
    isPermanentlyDisconnected: !1
};
var Bc, $c, Q0 = Id, ws = {
    exports: {}
};
function Dd() {
    return $c ? Bc : ($c = 1,
    Bc = Vs.EventEmitter)
}
var Ws, Gs = Ir(ph);
Ws = typeof Object.create == "function" ? function(e, t) {
    e.super_ = t,
    e.prototype = Object.create(t.prototype, {
        constructor: {
            value: e,
            enumerable: !1,
            writable: !0,
            configurable: !0
        }
    })
}
: function(e, t) {
    e.super_ = t;
    var n = function() {};
    n.prototype = t.prototype,
    e.prototype = new n,
    e.prototype.constructor = e
}
;
var Bd = Object.getOwnPropertyDescriptors || function(e) {
    for (var t = Object.keys(e), n = {}, r = 0; r < t.length; r++)
        n[t[r]] = Object.getOwnPropertyDescriptor(e, t[r]);
    return n
}
  , e1 = /%[sdj%]/g;
function no(e) {
    if (!Ar(e)) {
        for (var t = [], n = 0; n < arguments.length; n++)
            t.push(Rt(arguments[n]));
        return t.join(" ")
    }
    n = 1;
    for (var r = arguments, i = r.length, o = String(e).replace(e1, function(s) {
        if (s === "%%")
            return "%";
        if (n >= i)
            return s;
        switch (s) {
        case "%s":
            return String(r[n++]);
        case "%d":
            return Number(r[n++]);
        case "%j":
            try {
                return JSON.stringify(r[n++])
            } catch {
                return "[Circular]"
            }
        default:
            return s
        }
    }), c = r[n]; n < i; c = r[++n])
        Dr(c) || !Ln(c) ? o += " " + c : o += " " + Rt(c);
    return o
}
function Zs(e, t) {
    if (Lt(We.process))
        return function() {
            return Zs(e, t).apply(this, arguments)
        }
        ;
    if (we.noDeprecation === !0)
        return e;
    var n = !1;
    return function() {
        if (!n) {
            if (we.throwDeprecation)
                throw new Error(t);
            we.traceDeprecation ? console.trace(t) : console.error(t),
            n = !0
        }
        return e.apply(this, arguments)
    }
}
var Do, ii = {};
function $d(e) {
    return Lt(Do) && (Do = we.env.NODE_DEBUG || ""),
    e = e.toUpperCase(),
    !ii[e] && (new RegExp("\\b" + e + "\\b","i").test(Do) ? ii[e] = function() {
        var t = no.apply(null, arguments);
        console.error("%s %d: %s", e, 0, t)
    }
    : ii[e] = function() {}
    ),
    ii[e]
}
function Rt(e, t) {
    var n = {
        seen: [],
        stylize: n1
    };
    return arguments.length >= 3 && (n.depth = arguments[2]),
    arguments.length >= 4 && (n.colors = arguments[3]),
    ro(t) ? n.showHidden = t : t && Qs(n, t),
    Lt(n.showHidden) && (n.showHidden = !1),
    Lt(n.depth) && (n.depth = 2),
    Lt(n.colors) && (n.colors = !1),
    Lt(n.customInspect) && (n.customInspect = !0),
    n.colors && (n.stylize = t1),
    Ui(n, e, n.depth)
}
function t1(e, t) {
    var n = Rt.styles[t];
    return n ? "\x1B[" + Rt.colors[n][0] + "m" + e + "\x1B[" + Rt.colors[n][1] + "m" : e
}
function n1(e, t) {
    return e
}
function Ui(e, t, n) {
    if (e.customInspect && t && vr(t.inspect) && t.inspect !== Rt && (!t.constructor || t.constructor.prototype !== t)) {
        var r = t.inspect(n, e);
        return Ar(r) || (r = Ui(e, r, n)),
        r
    }
    var i = function(f, h) {
        if (Lt(h))
            return f.stylize("undefined", "undefined");
        if (Ar(h)) {
            var g = "'" + JSON.stringify(h).replace(/^"|"$/g, "").replace(/'/g, "\\'").replace(/\\"/g, '"') + "'";
            return f.stylize(g, "string")
        }
        if (Js(h))
            return f.stylize("" + h, "number");
        if (ro(h))
            return f.stylize("" + h, "boolean");
        if (Dr(h))
            return f.stylize("null", "null")
    }(e, t);
    if (i)
        return i;
    var o = Object.keys(t)
      , c = function(f) {
        var h = {};
        return f.forEach(function(g, m) {
            h[g] = !0
        }),
        h
    }(o);
    if (e.showHidden && (o = Object.getOwnPropertyNames(t)),
    yr(t) && (o.indexOf("message") >= 0 || o.indexOf("description") >= 0))
        return Bo(t);
    if (o.length === 0) {
        if (vr(t)) {
            var s = t.name ? ": " + t.name : "";
            return e.stylize("[Function" + s + "]", "special")
        }
        if (mr(t))
            return e.stylize(RegExp.prototype.toString.call(t), "regexp");
        if (Hi(t))
            return e.stylize(Date.prototype.toString.call(t), "date");
        if (yr(t))
            return Bo(t)
    }
    var a, l = "", u = !1, d = ["{", "}"];
    return Ys(t) && (u = !0,
    d = ["[", "]"]),
    vr(t) && (l = " [Function" + (t.name ? ": " + t.name : "") + "]"),
    mr(t) && (l = " " + RegExp.prototype.toString.call(t)),
    Hi(t) && (l = " " + Date.prototype.toUTCString.call(t)),
    yr(t) && (l = " " + Bo(t)),
    o.length !== 0 || u && t.length != 0 ? n < 0 ? mr(t) ? e.stylize(RegExp.prototype.toString.call(t), "regexp") : e.stylize("[Object]", "special") : (e.seen.push(t),
    a = u ? function(f, h, g, m, w) {
        for (var p = [], k = 0, C = h.length; k < C; ++k)
            zd(h, String(k)) ? p.push($o(f, h, g, m, String(k), !0)) : p.push("");
        return w.forEach(function(R) {
            R.match(/^\d+$/) || p.push($o(f, h, g, m, R, !0))
        }),
        p
    }(e, t, n, c, o) : o.map(function(f) {
        return $o(e, t, n, c, f, u)
    }),
    e.seen.pop(),
    function(f, h, g) {
        var m = f.reduce(function(w, p) {
            return p.indexOf(`
`),
            w + p.replace(/\u001b\[\d\d?m/g, "").length + 1
        }, 0);
        return m > 60 ? g[0] + (h === "" ? "" : h + `
 `) + " " + f.join(`,
  `) + " " + g[1] : g[0] + h + " " + f.join(", ") + " " + g[1]
    }(a, l, d)) : d[0] + l + d[1]
}
function Bo(e) {
    return "[" + Error.prototype.toString.call(e) + "]"
}
function $o(e, t, n, r, i, o) {
    var c, s, a;
    if ((a = Object.getOwnPropertyDescriptor(t, i) || {
        value: t[i]
    }).get ? s = a.set ? e.stylize("[Getter/Setter]", "special") : e.stylize("[Getter]", "special") : a.set && (s = e.stylize("[Setter]", "special")),
    zd(r, i) || (c = "[" + i + "]"),
    s || (e.seen.indexOf(a.value) < 0 ? (s = Dr(n) ? Ui(e, a.value, null) : Ui(e, a.value, n - 1)).indexOf(`
`) > -1 && (s = o ? s.split(`
`).map(function(l) {
        return "  " + l
    }).join(`
`).substr(2) : `
` + s.split(`
`).map(function(l) {
        return "   " + l
    }).join(`
`)) : s = e.stylize("[Circular]", "special")),
    Lt(c)) {
        if (o && i.match(/^\d+$/))
            return s;
        (c = JSON.stringify("" + i)).match(/^"([a-zA-Z_][a-zA-Z_0-9]*)"$/) ? (c = c.substr(1, c.length - 2),
        c = e.stylize(c, "name")) : (c = c.replace(/'/g, "\\'").replace(/\\"/g, '"').replace(/(^"|"$)/g, "'"),
        c = e.stylize(c, "string"))
    }
    return c + ": " + s
}
function Ys(e) {
    return Array.isArray(e)
}
function ro(e) {
    return typeof e == "boolean"
}
function Dr(e) {
    return e === null
}
function jd(e) {
    return e == null
}
function Js(e) {
    return typeof e == "number"
}
function Ar(e) {
    return typeof e == "string"
}
function Kd(e) {
    return typeof e == "symbol"
}
function Lt(e) {
    return e === void 0
}
function mr(e) {
    return Ln(e) && Xs(e) === "[object RegExp]"
}
function Ln(e) {
    return typeof e == "object" && e !== null
}
function Hi(e) {
    return Ln(e) && Xs(e) === "[object Date]"
}
function yr(e) {
    return Ln(e) && (Xs(e) === "[object Error]" || e instanceof Error)
}
function vr(e) {
    return typeof e == "function"
}
function Ud(e) {
    return e === null || typeof e == "boolean" || typeof e == "number" || typeof e == "string" || typeof e == "symbol" || e === void 0
}
function Hd(e) {
    return J.isBuffer(e)
}
function Xs(e) {
    return Object.prototype.toString.call(e)
}
function jo(e) {
    return e < 10 ? "0" + e.toString(10) : e.toString(10)
}
Rt.colors = {
    bold: [1, 22],
    italic: [3, 23],
    underline: [4, 24],
    inverse: [7, 27],
    white: [37, 39],
    grey: [90, 39],
    black: [30, 39],
    blue: [34, 39],
    cyan: [36, 39],
    green: [32, 39],
    magenta: [35, 39],
    red: [31, 39],
    yellow: [33, 39]
},
Rt.styles = {
    special: "cyan",
    number: "yellow",
    boolean: "yellow",
    undefined: "grey",
    null: "bold",
    string: "green",
    date: "magenta",
    regexp: "red"
};
var r1 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Fd() {
    console.log("%s - %s", function() {
        var e = new Date
          , t = [jo(e.getHours()), jo(e.getMinutes()), jo(e.getSeconds())].join(":");
        return [e.getDate(), r1[e.getMonth()], t].join(" ")
    }(), no.apply(null, arguments))
}
function Qs(e, t) {
    if (!t || !Ln(t))
        return e;
    for (var n = Object.keys(t), r = n.length; r--; )
        e[n[r]] = t[n[r]];
    return e
}
function zd(e, t) {
    return Object.prototype.hasOwnProperty.call(e, t)
}
var wn = typeof Symbol < "u" ? Symbol("util.promisify.custom") : void 0;
function ea(e) {
    if (typeof e != "function")
        throw new TypeError('The "original" argument must be of type Function');
    if (wn && e[wn]) {
        var t;
        if (typeof (t = e[wn]) != "function")
            throw new TypeError('The "util.promisify.custom" argument must be of type Function');
        return Object.defineProperty(t, wn, {
            value: t,
            enumerable: !1,
            writable: !1,
            configurable: !0
        }),
        t
    }
    function t() {
        for (var n, r, i = new Promise(function(s, a) {
            n = s,
            r = a
        }
        ), o = [], c = 0; c < arguments.length; c++)
            o.push(arguments[c]);
        o.push(function(s, a) {
            s ? r(s) : n(a)
        });
        try {
            e.apply(this, o)
        } catch (s) {
            r(s)
        }
        return i
    }
    return Object.setPrototypeOf(t, Object.getPrototypeOf(e)),
    wn && Object.defineProperty(t, wn, {
        value: t,
        enumerable: !1,
        writable: !1,
        configurable: !0
    }),
    Object.defineProperties(t, Bd(e))
}
function i1(e, t) {
    if (!e) {
        var n = new Error("Promise was rejected with a falsy value");
        n.reason = e,
        e = n
    }
    return t(e)
}
function qd(e) {
    if (typeof e != "function")
        throw new TypeError('The "original" argument must be of type Function');
    function t() {
        for (var n = [], r = 0; r < arguments.length; r++)
            n.push(arguments[r]);
        var i = n.pop();
        if (typeof i != "function")
            throw new TypeError("The last argument must be of type Function");
        var o = this
          , c = function() {
            return i.apply(o, arguments)
        };
        e.apply(this, n).then(function(s) {
            we.nextTick(c.bind(null, null, s))
        }, function(s) {
            we.nextTick(i1.bind(null, s, c))
        })
    }
    return Object.setPrototypeOf(t, Object.getPrototypeOf(e)),
    Object.defineProperties(t, Bd(e)),
    t
}
ea.custom = wn;
var Ko, jc, Uo, Kc, o1 = {
    inherits: Ws,
    _extend: Qs,
    log: Fd,
    isBuffer: Hd,
    isPrimitive: Ud,
    isFunction: vr,
    isError: yr,
    isDate: Hi,
    isObject: Ln,
    isRegExp: mr,
    isUndefined: Lt,
    isSymbol: Kd,
    isString: Ar,
    isNumber: Js,
    isNullOrUndefined: jd,
    isNull: Dr,
    isBoolean: ro,
    isArray: Ys,
    inspect: Rt,
    deprecate: Zs,
    format: no,
    debuglog: $d,
    promisify: ea,
    callbackify: qd
}, Vd = Ir(Object.freeze({
    __proto__: null,
    _extend: Qs,
    callbackify: qd,
    debuglog: $d,
    default: o1,
    deprecate: Zs,
    format: no,
    inherits: Ws,
    inspect: Rt,
    isArray: Ys,
    isBoolean: ro,
    isBuffer: Hd,
    isDate: Hi,
    isError: yr,
    isFunction: vr,
    isNull: Dr,
    isNullOrUndefined: jd,
    isNumber: Js,
    isObject: Ln,
    isPrimitive: Ud,
    isRegExp: mr,
    isString: Ar,
    isSymbol: Kd,
    isUndefined: Lt,
    log: Fd,
    promisify: ea
}));
function s1() {
    if (jc)
        return Ko;
    function e(a, l) {
        var u = Object.keys(a);
        if (Object.getOwnPropertySymbols) {
            var d = Object.getOwnPropertySymbols(a);
            l && (d = d.filter(function(f) {
                return Object.getOwnPropertyDescriptor(a, f).enumerable
            })),
            u.push.apply(u, d)
        }
        return u
    }
    function t(a) {
        for (var l = 1; l < arguments.length; l++) {
            var u = arguments[l] != null ? arguments[l] : {};
            l % 2 ? e(Object(u), !0).forEach(function(d) {
                n(a, d, u[d])
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(a, Object.getOwnPropertyDescriptors(u)) : e(Object(u)).forEach(function(d) {
                Object.defineProperty(a, d, Object.getOwnPropertyDescriptor(u, d))
            })
        }
        return a
    }
    function n(a, l, u) {
        return (l = i(l))in a ? Object.defineProperty(a, l, {
            value: u,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }) : a[l] = u,
        a
    }
    function r(a, l, u) {
        return l && function(d, f) {
            for (var h = 0; h < f.length; h++) {
                var g = f[h];
                g.enumerable = g.enumerable || !1,
                g.configurable = !0,
                "value"in g && (g.writable = !0),
                Object.defineProperty(d, i(g.key), g)
            }
        }(a.prototype, l),
        Object.defineProperty(a, "prototype", {
            writable: !1
        }),
        a
    }
    function i(a) {
        var l = function(u, d) {
            if (typeof u != "object" || u === null)
                return u;
            var f = u[Symbol.toPrimitive];
            if (f !== void 0) {
                var h = f.call(u, d);
                if (typeof h != "object")
                    return h;
                throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(u)
        }(a, "string");
        return typeof l == "symbol" ? l : String(l)
    }
    jc = 1;
    var o = Gs.Buffer
      , c = Vd.inspect
      , s = c && c.custom || "inspect";
    return Ko = function() {
        function a() {
            (function(l, u) {
                if (!(l instanceof u))
                    throw new TypeError("Cannot call a class as a function")
            }
            )(this, a),
            this.head = null,
            this.tail = null,
            this.length = 0
        }
        return r(a, [{
            key: "push",
            value: function(l) {
                var u = {
                    data: l,
                    next: null
                };
                this.length > 0 ? this.tail.next = u : this.head = u,
                this.tail = u,
                ++this.length
            }
        }, {
            key: "unshift",
            value: function(l) {
                var u = {
                    data: l,
                    next: this.head
                };
                this.length === 0 && (this.tail = u),
                this.head = u,
                ++this.length
            }
        }, {
            key: "shift",
            value: function() {
                if (this.length !== 0) {
                    var l = this.head.data;
                    return this.length === 1 ? this.head = this.tail = null : this.head = this.head.next,
                    --this.length,
                    l
                }
            }
        }, {
            key: "clear",
            value: function() {
                this.head = this.tail = null,
                this.length = 0
            }
        }, {
            key: "join",
            value: function(l) {
                if (this.length === 0)
                    return "";
                for (var u = this.head, d = "" + u.data; u = u.next; )
                    d += l + u.data;
                return d
            }
        }, {
            key: "concat",
            value: function(l) {
                if (this.length === 0)
                    return o.alloc(0);
                for (var u, d, f, h = o.allocUnsafe(l >>> 0), g = this.head, m = 0; g; )
                    u = g.data,
                    d = h,
                    f = m,
                    o.prototype.copy.call(u, d, f),
                    m += g.data.length,
                    g = g.next;
                return h
            }
        }, {
            key: "consume",
            value: function(l, u) {
                var d;
                return l < this.head.data.length ? (d = this.head.data.slice(0, l),
                this.head.data = this.head.data.slice(l)) : d = l === this.head.data.length ? this.shift() : u ? this._getString(l) : this._getBuffer(l),
                d
            }
        }, {
            key: "first",
            value: function() {
                return this.head.data
            }
        }, {
            key: "_getString",
            value: function(l) {
                var u = this.head
                  , d = 1
                  , f = u.data;
                for (l -= f.length; u = u.next; ) {
                    var h = u.data
                      , g = l > h.length ? h.length : l;
                    if (g === h.length ? f += h : f += h.slice(0, l),
                    (l -= g) === 0) {
                        g === h.length ? (++d,
                        u.next ? this.head = u.next : this.head = this.tail = null) : (this.head = u,
                        u.data = h.slice(g));
                        break
                    }
                    ++d
                }
                return this.length -= d,
                f
            }
        }, {
            key: "_getBuffer",
            value: function(l) {
                var u = o.allocUnsafe(l)
                  , d = this.head
                  , f = 1;
                for (d.data.copy(u),
                l -= d.data.length; d = d.next; ) {
                    var h = d.data
                      , g = l > h.length ? h.length : l;
                    if (h.copy(u, u.length - l, 0, g),
                    (l -= g) === 0) {
                        g === h.length ? (++f,
                        d.next ? this.head = d.next : this.head = this.tail = null) : (this.head = d,
                        d.data = h.slice(g));
                        break
                    }
                    ++f
                }
                return this.length -= f,
                u
            }
        }, {
            key: s,
            value: function(l, u) {
                return c(this, t(t({}, u), {}, {
                    depth: 0,
                    customInspect: !1
                }))
            }
        }]),
        a
    }(),
    Ko
}
function Wd() {
    if (Kc)
        return Uo;
    function e(r, i) {
        n(r, i),
        t(r)
    }
    function t(r) {
        r._writableState && !r._writableState.emitClose || r._readableState && !r._readableState.emitClose || r.emit("close")
    }
    function n(r, i) {
        r.emit("error", i)
    }
    return Kc = 1,
    Uo = {
        destroy: function(r, i) {
            var o = this
              , c = this._readableState && this._readableState.destroyed
              , s = this._writableState && this._writableState.destroyed;
            return c || s ? (i ? i(r) : r && (this._writableState ? this._writableState.errorEmitted || (this._writableState.errorEmitted = !0,
            we.nextTick(n, this, r)) : we.nextTick(n, this, r)),
            this) : (this._readableState && (this._readableState.destroyed = !0),
            this._writableState && (this._writableState.destroyed = !0),
            this._destroy(r || null, function(a) {
                !i && a ? o._writableState ? o._writableState.errorEmitted ? we.nextTick(t, o) : (o._writableState.errorEmitted = !0,
                we.nextTick(e, o, a)) : we.nextTick(e, o, a) : i ? (we.nextTick(t, o),
                i(a)) : we.nextTick(t, o)
            }),
            this)
        },
        undestroy: function() {
            this._readableState && (this._readableState.destroyed = !1,
            this._readableState.reading = !1,
            this._readableState.ended = !1,
            this._readableState.endEmitted = !1),
            this._writableState && (this._writableState.destroyed = !1,
            this._writableState.ended = !1,
            this._writableState.ending = !1,
            this._writableState.finalCalled = !1,
            this._writableState.prefinished = !1,
            this._writableState.finished = !1,
            this._writableState.errorEmitted = !1)
        },
        errorOrDestroy: function(r, i) {
            var o = r._readableState
              , c = r._writableState;
            o && o.autoDestroy || c && c.autoDestroy ? r.destroy(i) : r.emit("error", i)
        }
    },
    Uo
}
var Tn = {}, Uc, Hc, Gd = {};
function at(e, t, n) {
    n || (n = Error);
    var r = function(i) {
        var o, c;
        function s(a, l, u) {
            return i.call(this, function(d, f, h) {
                return typeof t == "string" ? t : t(d, f, h)
            }(a, l, u)) || this
        }
        return c = i,
        (o = s).prototype = Object.create(c.prototype),
        o.prototype.constructor = o,
        o.__proto__ = c,
        s
    }(n);
    r.prototype.name = n.name,
    r.prototype.code = e,
    Gd[e] = r
}
function Fc(e, t) {
    if (Array.isArray(e)) {
        var n = e.length;
        return e = e.map(function(r) {
            return String(r)
        }),
        n > 2 ? "one of ".concat(t, " ").concat(e.slice(0, n - 1).join(", "), ", or ") + e[n - 1] : n === 2 ? "one of ".concat(t, " ").concat(e[0], " or ").concat(e[1]) : "of ".concat(t, " ").concat(e[0])
    }
    return "of ".concat(t, " ").concat(String(e))
}
function Zd() {
    if (Hc)
        return Uc;
    Hc = 1;
    var e = Tn.codes.ERR_INVALID_OPT_VALUE;
    return Uc = {
        getHighWaterMark: function(t, n, r, i) {
            var o = function(c, s, a) {
                return c.highWaterMark != null ? c.highWaterMark : s ? c[a] : null
            }(n, i, r);
            if (o != null) {
                if (!isFinite(o) || Math.floor(o) !== o || o < 0)
                    throw new e(i ? r : "highWaterMark",o);
                return Math.floor(o)
            }
            return t.objectMode ? 16 : 16384
        }
    }
}
at("ERR_INVALID_OPT_VALUE", function(e, t) {
    return 'The value "' + t + '" is invalid for option "' + e + '"'
}, TypeError),
at("ERR_INVALID_ARG_TYPE", function(e, t, n) {
    var r, i, o;
    if (typeof t == "string" && (i = "not ",
    t.substr(0, i.length) === i) ? (r = "must not be",
    t = t.replace(/^not /, "")) : r = "must be",
    function(s, a, l) {
        return (l === void 0 || l > s.length) && (l = s.length),
        s.substring(l - a.length, l) === a
    }(e, " argument"))
        o = "The ".concat(e, " ").concat(r, " ").concat(Fc(t, "type"));
    else {
        var c = function(s, a, l) {
            return typeof l != "number" && (l = 0),
            !(l + a.length > s.length) && s.indexOf(a, l) !== -1
        }(e, ".") ? "property" : "argument";
        o = 'The "'.concat(e, '" ').concat(c, " ").concat(r, " ").concat(Fc(t, "type"))
    }
    return o += ". Received type ".concat(typeof n)
}, TypeError),
at("ERR_STREAM_PUSH_AFTER_EOF", "stream.push() after EOF"),
at("ERR_METHOD_NOT_IMPLEMENTED", function(e) {
    return "The " + e + " method is not implemented"
}),
at("ERR_STREAM_PREMATURE_CLOSE", "Premature close"),
at("ERR_STREAM_DESTROYED", function(e) {
    return "Cannot call " + e + " after a stream was destroyed"
}),
at("ERR_MULTIPLE_CALLBACK", "Callback called multiple times"),
at("ERR_STREAM_CANNOT_PIPE", "Cannot pipe, not readable"),
at("ERR_STREAM_WRITE_AFTER_END", "write after end"),
at("ERR_STREAM_NULL_VALUES", "May not write null values to stream", TypeError),
at("ERR_UNKNOWN_ENCODING", function(e) {
    return "Unknown encoding: " + e
}, TypeError),
at("ERR_STREAM_UNSHIFT_AFTER_END_EVENT", "stream.unshift() after end event"),
Tn.codes = Gd;
var Ho, zc, Fo, qc, zo, Vc, a1 = typeof Object.create == "function" ? function(e, t) {
    e.super_ = t,
    e.prototype = Object.create(t.prototype, {
        constructor: {
            value: e,
            enumerable: !1,
            writable: !0,
            configurable: !0
        }
    })
}
: function(e, t) {
    e.super_ = t;
    var n = function() {};
    n.prototype = t.prototype,
    e.prototype = new n,
    e.prototype.constructor = e
}
, Br = Ir(Object.freeze({
    __proto__: null,
    default: a1
}));
function c1() {
    if (zc)
        return Ho;
    function e(t) {
        try {
            if (!pt.localStorage)
                return !1
        } catch {
            return !1
        }
        var n = pt.localStorage[t];
        return n != null && String(n).toLowerCase() === "true"
    }
    return zc = 1,
    Ho = function(t, n) {
        if (e("noDeprecation"))
            return t;
        var r = !1;
        return function() {
            if (!r) {
                if (e("throwDeprecation"))
                    throw new Error(n);
                e("traceDeprecation") ? console.trace(n) : console.warn(n),
                r = !0
            }
            return t.apply(this, arguments)
        }
    }
    ,
    Ho
}
function Yd() {
    if (qc)
        return Fo;
    function e(j) {
        var D = this;
        this.next = null,
        this.entry = null,
        this.finish = function() {
            (function(T, _, P) {
                var $ = T.entry;
                for (T.entry = null; $; ) {
                    var y = $.callback;
                    _.pendingcb--,
                    y(P),
                    $ = $.next
                }
                _.corkedRequestsFree.next = T
            }
            )(D, j)
        }
    }
    var t;
    qc = 1,
    Fo = N,
    N.WritableState = R;
    var n = {
        deprecate: c1()
    }, r = Dd(), i = Gs.Buffer, o = (pt !== void 0 ? pt : typeof window < "u" ? window : typeof self < "u" ? self : {}).Uint8Array || function() {}
    , c, s = Wd(), a = Zd().getHighWaterMark, l = Tn.codes, u = l.ERR_INVALID_ARG_TYPE, d = l.ERR_METHOD_NOT_IMPLEMENTED, f = l.ERR_MULTIPLE_CALLBACK, h = l.ERR_STREAM_CANNOT_PIPE, g = l.ERR_STREAM_DESTROYED, m = l.ERR_STREAM_NULL_VALUES, w = l.ERR_STREAM_WRITE_AFTER_END, p = l.ERR_UNKNOWN_ENCODING, k = s.errorOrDestroy;
    function C() {}
    function R(j, D, T) {
        t = t || Xn(),
        j = j || {},
        typeof T != "boolean" && (T = D instanceof t),
        this.objectMode = !!j.objectMode,
        T && (this.objectMode = this.objectMode || !!j.writableObjectMode),
        this.highWaterMark = a(this, j, "writableHighWaterMark", T),
        this.finalCalled = !1,
        this.needDrain = !1,
        this.ending = !1,
        this.ended = !1,
        this.finished = !1,
        this.destroyed = !1;
        var _ = j.decodeStrings === !1;
        this.decodeStrings = !_,
        this.defaultEncoding = j.defaultEncoding || "utf8",
        this.length = 0,
        this.writing = !1,
        this.corked = 0,
        this.sync = !0,
        this.bufferProcessing = !1,
        this.onwrite = function(P) {
            (function($, y) {
                var E = $._writableState
                  , M = E.sync
                  , A = E.writecb;
                if (typeof A != "function")
                    throw new f;
                if (function(v) {
                    v.writing = !1,
                    v.writecb = null,
                    v.length -= v.writelen,
                    v.writelen = 0
                }(E),
                y)
                    (function(v, S, x, L, I) {
                        --S.pendingcb,
                        x ? (we.nextTick(I, L),
                        we.nextTick(Z, v, S),
                        v._writableState.errorEmitted = !0,
                        k(v, L)) : (I(L),
                        v._writableState.errorEmitted = !0,
                        k(v, L),
                        Z(v, S))
                    }
                    )($, E, M, y, A);
                else {
                    var b = H(E) || $.destroyed;
                    b || E.corked || E.bufferProcessing || !E.bufferedRequest || V($, E),
                    M ? we.nextTick(W, $, E, b, A) : W($, E, b, A)
                }
            }
            )(D, P)
        }
        ,
        this.writecb = null,
        this.writelen = 0,
        this.bufferedRequest = null,
        this.lastBufferedRequest = null,
        this.pendingcb = 0,
        this.prefinished = !1,
        this.errorEmitted = !1,
        this.emitClose = j.emitClose !== !1,
        this.autoDestroy = !!j.autoDestroy,
        this.bufferedRequestCount = 0,
        this.corkedRequestsFree = new e(this)
    }
    function N(j) {
        var D = this instanceof (t = t || Xn());
        if (!D && !c.call(N, this))
            return new N(j);
        this._writableState = new R(j,this,D),
        this.writable = !0,
        j && (typeof j.write == "function" && (this._write = j.write),
        typeof j.writev == "function" && (this._writev = j.writev),
        typeof j.destroy == "function" && (this._destroy = j.destroy),
        typeof j.final == "function" && (this._final = j.final)),
        r.call(this)
    }
    function U(j, D, T, _, P, $, y) {
        D.writelen = _,
        D.writecb = y,
        D.writing = !0,
        D.sync = !0,
        D.destroyed ? D.onwrite(new g("write")) : T ? j._writev(P, D.onwrite) : j._write(P, $, D.onwrite),
        D.sync = !1
    }
    function W(j, D, T, _) {
        T || function(P, $) {
            $.length === 0 && $.needDrain && ($.needDrain = !1,
            P.emit("drain"))
        }(j, D),
        D.pendingcb--,
        _(),
        Z(j, D)
    }
    function V(j, D) {
        D.bufferProcessing = !0;
        var T = D.bufferedRequest;
        if (j._writev && T && T.next) {
            var _ = D.bufferedRequestCount
              , P = new Array(_)
              , $ = D.corkedRequestsFree;
            $.entry = T;
            for (var y = 0, E = !0; T; )
                P[y] = T,
                T.isBuf || (E = !1),
                T = T.next,
                y += 1;
            P.allBuffers = E,
            U(j, D, !0, D.length, P, "", $.finish),
            D.pendingcb++,
            D.lastBufferedRequest = null,
            $.next ? (D.corkedRequestsFree = $.next,
            $.next = null) : D.corkedRequestsFree = new e(D),
            D.bufferedRequestCount = 0
        } else {
            for (; T; ) {
                var M = T.chunk
                  , A = T.encoding
                  , b = T.callback;
                if (U(j, D, !1, D.objectMode ? 1 : M.length, M, A, b),
                T = T.next,
                D.bufferedRequestCount--,
                D.writing)
                    break
            }
            T === null && (D.lastBufferedRequest = null)
        }
        D.bufferedRequest = T,
        D.bufferProcessing = !1
    }
    function H(j) {
        return j.ending && j.length === 0 && j.bufferedRequest === null && !j.finished && !j.writing
    }
    function K(j, D) {
        j._final(function(T) {
            D.pendingcb--,
            T && k(j, T),
            D.prefinished = !0,
            j.emit("prefinish"),
            Z(j, D)
        })
    }
    function Z(j, D) {
        var T = H(D);
        if (T && (function(P, $) {
            $.prefinished || $.finalCalled || (typeof P._final != "function" || $.destroyed ? ($.prefinished = !0,
            P.emit("prefinish")) : ($.pendingcb++,
            $.finalCalled = !0,
            we.nextTick(K, P, $)))
        }(j, D),
        D.pendingcb === 0 && (D.finished = !0,
        j.emit("finish"),
        D.autoDestroy))) {
            var _ = j._readableState;
            (!_ || _.autoDestroy && _.endEmitted) && j.destroy()
        }
        return T
    }
    return Br(N, r),
    R.prototype.getBuffer = function() {
        for (var j = this.bufferedRequest, D = []; j; )
            D.push(j),
            j = j.next;
        return D
    }
    ,
    function() {
        try {
            Object.defineProperty(R.prototype, "buffer", {
                get: n.deprecate(function() {
                    return this.getBuffer()
                }, "_writableState.buffer is deprecated. Use _writableState.getBuffer instead.", "DEP0003")
            })
        } catch {}
    }(),
    typeof Symbol == "function" && Symbol.hasInstance && typeof Function.prototype[Symbol.hasInstance] == "function" ? (c = Function.prototype[Symbol.hasInstance],
    Object.defineProperty(N, Symbol.hasInstance, {
        value: function(j) {
            return !!c.call(this, j) || this === N && j && j._writableState instanceof R
        }
    })) : c = function(j) {
        return j instanceof this
    }
    ,
    N.prototype.pipe = function() {
        k(this, new h)
    }
    ,
    N.prototype.write = function(j, D, T) {
        var _, P = this._writableState, $ = !1, y = !P.objectMode && (_ = j,
        i.isBuffer(_) || _ instanceof o);
        return y && !i.isBuffer(j) && (j = function(E) {
            return i.from(E)
        }(j)),
        typeof D == "function" && (T = D,
        D = null),
        y ? D = "buffer" : D || (D = P.defaultEncoding),
        typeof T != "function" && (T = C),
        P.ending ? function(E, M) {
            var A = new w;
            k(E, A),
            we.nextTick(M, A)
        }(this, T) : (y || function(E, M, A, b) {
            var v;
            return A === null ? v = new m : typeof A == "string" || M.objectMode || (v = new u("chunk",["string", "Buffer"],A)),
            !v || (k(E, v),
            we.nextTick(b, v),
            !1)
        }(this, P, j, T)) && (P.pendingcb++,
        $ = function(E, M, A, b, v, S) {
            if (!A) {
                var x = function(F, z, Y) {
                    return F.objectMode || F.decodeStrings === !1 || typeof z != "string" || (z = i.from(z, Y)),
                    z
                }(M, b, v);
                b !== x && (A = !0,
                v = "buffer",
                b = x)
            }
            var L = M.objectMode ? 1 : b.length;
            M.length += L;
            var I = M.length < M.highWaterMark;
            if (I || (M.needDrain = !0),
            M.writing || M.corked) {
                var B = M.lastBufferedRequest;
                M.lastBufferedRequest = {
                    chunk: b,
                    encoding: v,
                    isBuf: A,
                    callback: S,
                    next: null
                },
                B ? B.next = M.lastBufferedRequest : M.bufferedRequest = M.lastBufferedRequest,
                M.bufferedRequestCount += 1
            } else
                U(E, M, !1, L, b, v, S);
            return I
        }(this, P, y, j, D, T)),
        $
    }
    ,
    N.prototype.cork = function() {
        this._writableState.corked++
    }
    ,
    N.prototype.uncork = function() {
        var j = this._writableState;
        j.corked && (j.corked--,
        j.writing || j.corked || j.bufferProcessing || !j.bufferedRequest || V(this, j))
    }
    ,
    N.prototype.setDefaultEncoding = function(j) {
        if (typeof j == "string" && (j = j.toLowerCase()),
        !(["hex", "utf8", "utf-8", "ascii", "binary", "base64", "ucs2", "ucs-2", "utf16le", "utf-16le", "raw"].indexOf((j + "").toLowerCase()) > -1))
            throw new p(j);
        return this._writableState.defaultEncoding = j,
        this
    }
    ,
    Object.defineProperty(N.prototype, "writableBuffer", {
        enumerable: !1,
        get: function() {
            return this._writableState && this._writableState.getBuffer()
        }
    }),
    Object.defineProperty(N.prototype, "writableHighWaterMark", {
        enumerable: !1,
        get: function() {
            return this._writableState.highWaterMark
        }
    }),
    N.prototype._write = function(j, D, T) {
        T(new d("_write()"))
    }
    ,
    N.prototype._writev = null,
    N.prototype.end = function(j, D, T) {
        var _ = this._writableState;
        return typeof j == "function" ? (T = j,
        j = null,
        D = null) : typeof D == "function" && (T = D,
        D = null),
        j != null && this.write(j, D),
        _.corked && (_.corked = 1,
        this.uncork()),
        _.ending || function(P, $, y) {
            $.ending = !0,
            Z(P, $),
            y && ($.finished ? we.nextTick(y) : P.once("finish", y)),
            $.ended = !0,
            P.writable = !1
        }(this, _, T),
        this
    }
    ,
    Object.defineProperty(N.prototype, "writableLength", {
        enumerable: !1,
        get: function() {
            return this._writableState.length
        }
    }),
    Object.defineProperty(N.prototype, "destroyed", {
        enumerable: !1,
        get: function() {
            return this._writableState !== void 0 && this._writableState.destroyed
        },
        set: function(j) {
            this._writableState && (this._writableState.destroyed = j)
        }
    }),
    N.prototype.destroy = s.destroy,
    N.prototype._undestroy = s.undestroy,
    N.prototype._destroy = function(j, D) {
        D(j)
    }
    ,
    Fo
}
function Xn() {
    if (Vc)
        return zo;
    Vc = 1;
    var e = Object.keys || function(l) {
        var u = [];
        for (var d in l)
            u.push(d);
        return u
    }
    ;
    zo = c;
    var t = Jd()
      , n = Yd();
    Br(c, t);
    for (var r = e(n.prototype), i = 0; i < r.length; i++) {
        var o = r[i];
        c.prototype[o] || (c.prototype[o] = n.prototype[o])
    }
    function c(l) {
        if (!(this instanceof c))
            return new c(l);
        t.call(this, l),
        n.call(this, l),
        this.allowHalfOpen = !0,
        l && (l.readable === !1 && (this.readable = !1),
        l.writable === !1 && (this.writable = !1),
        l.allowHalfOpen === !1 && (this.allowHalfOpen = !1,
        this.once("end", s)))
    }
    function s() {
        this._writableState.ended || we.nextTick(a, this)
    }
    function a(l) {
        l.end()
    }
    return Object.defineProperty(c.prototype, "writableHighWaterMark", {
        enumerable: !1,
        get: function() {
            return this._writableState.highWaterMark
        }
    }),
    Object.defineProperty(c.prototype, "writableBuffer", {
        enumerable: !1,
        get: function() {
            return this._writableState && this._writableState.getBuffer()
        }
    }),
    Object.defineProperty(c.prototype, "writableLength", {
        enumerable: !1,
        get: function() {
            return this._writableState.length
        }
    }),
    Object.defineProperty(c.prototype, "destroyed", {
        enumerable: !1,
        get: function() {
            return this._readableState !== void 0 && this._writableState !== void 0 && this._readableState.destroyed && this._writableState.destroyed
        },
        set: function(l) {
            this._readableState !== void 0 && this._writableState !== void 0 && (this._readableState.destroyed = l,
            this._writableState.destroyed = l)
        }
    }),
    zo
}
var l1 = J.isEncoding || function(e) {
    switch (e && e.toLowerCase()) {
    case "hex":
    case "utf8":
    case "utf-8":
    case "ascii":
    case "binary":
    case "base64":
    case "ucs2":
    case "ucs-2":
    case "utf16le":
    case "utf-16le":
    case "raw":
        return !0;
    default:
        return !1
    }
}
;
function wi(e) {
    switch (this.encoding = (e || "utf8").toLowerCase().replace(/[-_]/, ""),
    function(t) {
        if (t && !l1(t))
            throw new Error("Unknown encoding: " + t)
    }(e),
    this.encoding) {
    case "utf8":
        this.surrogateSize = 3;
        break;
    case "ucs2":
    case "utf16le":
        this.surrogateSize = 2,
        this.detectIncompleteChar = d1;
        break;
    case "base64":
        this.surrogateSize = 3,
        this.detectIncompleteChar = f1;
        break;
    default:
        return void (this.write = u1)
    }
    this.charBuffer = new J(6),
    this.charReceived = 0,
    this.charLength = 0
}
function u1(e) {
    return e.toString(this.encoding)
}
function d1(e) {
    this.charReceived = e.length % 2,
    this.charLength = this.charReceived ? 2 : 0
}
function f1(e) {
    this.charReceived = e.length % 3,
    this.charLength = this.charReceived ? 3 : 0
}
wi.prototype.write = function(e) {
    for (var t = ""; this.charLength; ) {
        var n = e.length >= this.charLength - this.charReceived ? this.charLength - this.charReceived : e.length;
        if (e.copy(this.charBuffer, this.charReceived, 0, n),
        this.charReceived += n,
        this.charReceived < this.charLength)
            return "";
        if (e = e.slice(n, e.length),
        !((i = (t = this.charBuffer.slice(0, this.charLength).toString(this.encoding)).charCodeAt(t.length - 1)) >= 55296 && i <= 56319)) {
            if (this.charReceived = this.charLength = 0,
            e.length === 0)
                return t;
            break
        }
        this.charLength += this.surrogateSize,
        t = ""
    }
    this.detectIncompleteChar(e);
    var r = e.length;
    this.charLength && (e.copy(this.charBuffer, 0, e.length - this.charReceived, r),
    r -= this.charReceived);
    var i;
    if (r = (t += e.toString(this.encoding, 0, r)).length - 1,
    (i = t.charCodeAt(r)) >= 55296 && i <= 56319) {
        var o = this.surrogateSize;
        return this.charLength += o,
        this.charReceived += o,
        this.charBuffer.copy(this.charBuffer, o, 0, o),
        e.copy(this.charBuffer, 0, 0, o),
        t.substring(0, r)
    }
    return t
}
,
wi.prototype.detectIncompleteChar = function(e) {
    for (var t = e.length >= 3 ? 3 : e.length; t > 0; t--) {
        var n = e[e.length - t];
        if (t == 1 && n >> 5 == 6) {
            this.charLength = 2;
            break
        }
        if (t <= 2 && n >> 4 == 14) {
            this.charLength = 3;
            break
        }
        if (t <= 3 && n >> 3 == 30) {
            this.charLength = 4;
            break
        }
    }
    this.charReceived = t
}
,
wi.prototype.end = function(e) {
    var t = "";
    if (e && e.length && (t = this.write(e)),
    this.charReceived) {
        var n = this.charReceived
          , r = this.charBuffer
          , i = this.encoding;
        t += r.slice(0, n).toString(i)
    }
    return t
}
;
var Wc = Ir(Object.freeze({
    __proto__: null,
    StringDecoder: wi
}))
  , Gc = Tn.codes.ERR_STREAM_PREMATURE_CLOSE;
function h1() {}
var qo, Zc, Yc, Jc, Vo, Xc, ta = function e(t, n, r) {
    if (typeof n == "function")
        return e(t, null, n);
    n || (n = {}),
    r = function(g) {
        var m = !1;
        return function() {
            if (!m) {
                m = !0;
                for (var w = arguments.length, p = new Array(w), k = 0; k < w; k++)
                    p[k] = arguments[k];
                g.apply(this, p)
            }
        }
    }(r || h1);
    var i = n.readable || n.readable !== !1 && t.readable
      , o = n.writable || n.writable !== !1 && t.writable
      , c = function() {
        t.writable || a()
    }
      , s = t._writableState && t._writableState.finished
      , a = function() {
        o = !1,
        s = !0,
        i || r.call(t)
    }
      , l = t._readableState && t._readableState.endEmitted
      , u = function() {
        i = !1,
        l = !0,
        o || r.call(t)
    }
      , d = function(g) {
        r.call(t, g)
    }
      , f = function() {
        var g;
        return i && !l ? (t._readableState && t._readableState.ended || (g = new Gc),
        r.call(t, g)) : o && !s ? (t._writableState && t._writableState.ended || (g = new Gc),
        r.call(t, g)) : void 0
    }
      , h = function() {
        t.req.on("finish", a)
    };
    return function(g) {
        return g.setHeader && typeof g.abort == "function"
    }(t) ? (t.on("complete", a),
    t.on("abort", f),
    t.req ? h() : t.on("request", h)) : o && !t._writableState && (t.on("end", c),
    t.on("close", c)),
    t.on("end", u),
    t.on("finish", a),
    n.error !== !1 && t.on("error", d),
    t.on("close", f),
    function() {
        t.removeListener("complete", a),
        t.removeListener("abort", f),
        t.removeListener("request", h),
        t.req && t.req.removeListener("finish", a),
        t.removeListener("end", c),
        t.removeListener("close", c),
        t.removeListener("finish", a),
        t.removeListener("end", u),
        t.removeListener("error", d),
        t.removeListener("close", f)
    }
};
function p1() {
    if (Zc)
        return qo;
    var e;
    function t(m, w, p) {
        return (w = function(k) {
            var C = function(R, N) {
                if (typeof R != "object" || R === null)
                    return R;
                var U = R[Symbol.toPrimitive];
                if (U !== void 0) {
                    var W = U.call(R, N);
                    if (typeof W != "object")
                        return W;
                    throw new TypeError("@@toPrimitive must return a primitive value.")
                }
                return (N === "string" ? String : Number)(R)
            }(k, "string");
            return typeof C == "symbol" ? C : String(C)
        }(w))in m ? Object.defineProperty(m, w, {
            value: p,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }) : m[w] = p,
        m
    }
    Zc = 1;
    var n = ta
      , r = Symbol("lastResolve")
      , i = Symbol("lastReject")
      , o = Symbol("error")
      , c = Symbol("ended")
      , s = Symbol("lastPromise")
      , a = Symbol("handlePromise")
      , l = Symbol("stream");
    function u(m, w) {
        return {
            value: m,
            done: w
        }
    }
    function d(m) {
        var w = m[r];
        if (w !== null) {
            var p = m[l].read();
            p !== null && (m[s] = null,
            m[r] = null,
            m[i] = null,
            w(u(p, !1)))
        }
    }
    function f(m) {
        we.nextTick(d, m)
    }
    var h = Object.getPrototypeOf(function() {})
      , g = Object.setPrototypeOf((t(e = {
        get stream() {
            return this[l]
        },
        next: function() {
            var m = this
              , w = this[o];
            if (w !== null)
                return Promise.reject(w);
            if (this[c])
                return Promise.resolve(u(void 0, !0));
            if (this[l].destroyed)
                return new Promise(function(R, N) {
                    we.nextTick(function() {
                        m[o] ? N(m[o]) : R(u(void 0, !0))
                    })
                }
                );
            var p, k = this[s];
            if (k)
                p = new Promise(function(R, N) {
                    return function(U, W) {
                        R.then(function() {
                            N[c] ? U(u(void 0, !0)) : N[a](U, W)
                        }, W)
                    }
                }(k, this));
            else {
                var C = this[l].read();
                if (C !== null)
                    return Promise.resolve(u(C, !1));
                p = new Promise(this[a])
            }
            return this[s] = p,
            p
        }
    }, Symbol.asyncIterator, function() {
        return this
    }),
    t(e, "return", function() {
        var m = this;
        return new Promise(function(w, p) {
            m[l].destroy(null, function(k) {
                k ? p(k) : w(u(void 0, !0))
            })
        }
        )
    }),
    e), h);
    return qo = function(m) {
        var w, p = Object.create(g, (t(w = {}, l, {
            value: m,
            writable: !0
        }),
        t(w, r, {
            value: null,
            writable: !0
        }),
        t(w, i, {
            value: null,
            writable: !0
        }),
        t(w, o, {
            value: null,
            writable: !0
        }),
        t(w, c, {
            value: m._readableState.endEmitted,
            writable: !0
        }),
        t(w, a, {
            value: function(k, C) {
                var R = p[l].read();
                R ? (p[s] = null,
                p[r] = null,
                p[i] = null,
                k(u(R, !1))) : (p[r] = k,
                p[i] = C)
            },
            writable: !0
        }),
        w));
        return p[s] = null,
        n(m, function(k) {
            if (k && k.code !== "ERR_STREAM_PREMATURE_CLOSE") {
                var C = p[i];
                return C !== null && (p[s] = null,
                p[r] = null,
                p[i] = null,
                C(k)),
                void (p[o] = k)
            }
            var R = p[r];
            R !== null && (p[s] = null,
            p[r] = null,
            p[i] = null,
            R(u(void 0, !0))),
            p[c] = !0
        }),
        m.on("readable", f.bind(null, p)),
        p
    }
    ,
    qo
}
function Jd() {
    if (Xc)
        return Vo;
    var e;
    Xc = 1,
    Vo = N,
    N.ReadableState = R,
    Vs.EventEmitter;
    var t = function(b, v) {
        return b.listeners(v).length
    }, n = Dd(), r = Gs.Buffer, i = (pt !== void 0 ? pt : typeof window < "u" ? window : typeof self < "u" ? self : {}).Uint8Array || function() {}
    , o, c = Vd;
    o = c && c.debuglog ? c.debuglog("stream") : function() {}
    ;
    var s, a, l, u = s1(), d = Wd(), f = Zd().getHighWaterMark, h = Tn.codes, g = h.ERR_INVALID_ARG_TYPE, m = h.ERR_STREAM_PUSH_AFTER_EOF, w = h.ERR_METHOD_NOT_IMPLEMENTED, p = h.ERR_STREAM_UNSHIFT_AFTER_END_EVENT;
    Br(N, n);
    var k = d.errorOrDestroy
      , C = ["error", "close", "destroy", "pause", "resume"];
    function R(b, v, S) {
        e = e || Xn(),
        b = b || {},
        typeof S != "boolean" && (S = v instanceof e),
        this.objectMode = !!b.objectMode,
        S && (this.objectMode = this.objectMode || !!b.readableObjectMode),
        this.highWaterMark = f(this, b, "readableHighWaterMark", S),
        this.buffer = new u,
        this.length = 0,
        this.pipes = null,
        this.pipesCount = 0,
        this.flowing = null,
        this.ended = !1,
        this.endEmitted = !1,
        this.reading = !1,
        this.sync = !0,
        this.needReadable = !1,
        this.emittedReadable = !1,
        this.readableListening = !1,
        this.resumeScheduled = !1,
        this.paused = !0,
        this.emitClose = b.emitClose !== !1,
        this.autoDestroy = !!b.autoDestroy,
        this.destroyed = !1,
        this.defaultEncoding = b.defaultEncoding || "utf8",
        this.awaitDrain = 0,
        this.readingMore = !1,
        this.decoder = null,
        this.encoding = null,
        b.encoding && (s || (s = Wc.StringDecoder),
        this.decoder = new s(b.encoding),
        this.encoding = b.encoding)
    }
    function N(b) {
        if (e = e || Xn(),
        !(this instanceof N))
            return new N(b);
        var v = this instanceof e;
        this._readableState = new R(b,this,v),
        this.readable = !0,
        b && (typeof b.read == "function" && (this._read = b.read),
        typeof b.destroy == "function" && (this._destroy = b.destroy)),
        n.call(this)
    }
    function U(b, v, S, x, L) {
        o("readableAddChunk", v);
        var I, B = b._readableState;
        if (v === null)
            B.reading = !1,
            function(F, z) {
                if (o("onEofChunk"),
                !z.ended) {
                    if (z.decoder) {
                        var Y = z.decoder.end();
                        Y && Y.length && (z.buffer.push(Y),
                        z.length += z.objectMode ? 1 : Y.length)
                    }
                    z.ended = !0,
                    z.sync ? K(F) : (z.needReadable = !1,
                    z.emittedReadable || (z.emittedReadable = !0,
                    Z(F)))
                }
            }(b, B);
        else if (L || (I = function(F, z) {
            var Y;
            Q = z,
            r.isBuffer(Q) || Q instanceof i || typeof z == "string" || z === void 0 || F.objectMode || (Y = new g("chunk",["string", "Buffer", "Uint8Array"],z));
            var Q;
            return Y
        }(B, v)),
        I)
            k(b, I);
        else if (B.objectMode || v && v.length > 0)
            if (typeof v == "string" || B.objectMode || Object.getPrototypeOf(v) === r.prototype || (v = function(F) {
                return r.from(F)
            }(v)),
            x)
                B.endEmitted ? k(b, new p) : W(b, B, v, !0);
            else if (B.ended)
                k(b, new m);
            else {
                if (B.destroyed)
                    return !1;
                B.reading = !1,
                B.decoder && !S ? (v = B.decoder.write(v),
                B.objectMode || v.length !== 0 ? W(b, B, v, !1) : j(b, B)) : W(b, B, v, !1)
            }
        else
            x || (B.reading = !1,
            j(b, B));
        return !B.ended && (B.length < B.highWaterMark || B.length === 0)
    }
    function W(b, v, S, x) {
        v.flowing && v.length === 0 && !v.sync ? (v.awaitDrain = 0,
        b.emit("data", S)) : (v.length += v.objectMode ? 1 : S.length,
        x ? v.buffer.unshift(S) : v.buffer.push(S),
        v.needReadable && K(b)),
        j(b, v)
    }
    Object.defineProperty(N.prototype, "destroyed", {
        enumerable: !1,
        get: function() {
            return this._readableState !== void 0 && this._readableState.destroyed
        },
        set: function(b) {
            this._readableState && (this._readableState.destroyed = b)
        }
    }),
    N.prototype.destroy = d.destroy,
    N.prototype._undestroy = d.undestroy,
    N.prototype._destroy = function(b, v) {
        v(b)
    }
    ,
    N.prototype.push = function(b, v) {
        var S, x = this._readableState;
        return x.objectMode ? S = !0 : typeof b == "string" && ((v = v || x.defaultEncoding) !== x.encoding && (b = r.from(b, v),
        v = ""),
        S = !0),
        U(this, b, v, !1, S)
    }
    ,
    N.prototype.unshift = function(b) {
        return U(this, b, null, !0, !1)
    }
    ,
    N.prototype.isPaused = function() {
        return this._readableState.flowing === !1
    }
    ,
    N.prototype.setEncoding = function(b) {
        s || (s = Wc.StringDecoder);
        var v = new s(b);
        this._readableState.decoder = v,
        this._readableState.encoding = this._readableState.decoder.encoding;
        for (var S = this._readableState.buffer.head, x = ""; S !== null; )
            x += v.write(S.data),
            S = S.next;
        return this._readableState.buffer.clear(),
        x !== "" && this._readableState.buffer.push(x),
        this._readableState.length = x.length,
        this
    }
    ;
    var V = 1073741824;
    function H(b, v) {
        return b <= 0 || v.length === 0 && v.ended ? 0 : v.objectMode ? 1 : b != b ? v.flowing && v.length ? v.buffer.head.data.length : v.length : (b > v.highWaterMark && (v.highWaterMark = function(S) {
            return S >= V ? S = V : (S--,
            S |= S >>> 1,
            S |= S >>> 2,
            S |= S >>> 4,
            S |= S >>> 8,
            S |= S >>> 16,
            S++),
            S
        }(b)),
        b <= v.length ? b : v.ended ? v.length : (v.needReadable = !0,
        0))
    }
    function K(b) {
        var v = b._readableState;
        o("emitReadable", v.needReadable, v.emittedReadable),
        v.needReadable = !1,
        v.emittedReadable || (o("emitReadable", v.flowing),
        v.emittedReadable = !0,
        we.nextTick(Z, b))
    }
    function Z(b) {
        var v = b._readableState;
        o("emitReadable_", v.destroyed, v.length, v.ended),
        v.destroyed || !v.length && !v.ended || (b.emit("readable"),
        v.emittedReadable = !1),
        v.needReadable = !v.flowing && !v.ended && v.length <= v.highWaterMark,
        $(b)
    }
    function j(b, v) {
        v.readingMore || (v.readingMore = !0,
        we.nextTick(D, b, v))
    }
    function D(b, v) {
        for (; !v.reading && !v.ended && (v.length < v.highWaterMark || v.flowing && v.length === 0); ) {
            var S = v.length;
            if (o("maybeReadMore read 0"),
            b.read(0),
            S === v.length)
                break
        }
        v.readingMore = !1
    }
    function T(b) {
        var v = b._readableState;
        v.readableListening = b.listenerCount("readable") > 0,
        v.resumeScheduled && !v.paused ? v.flowing = !0 : b.listenerCount("data") > 0 && b.resume()
    }
    function _(b) {
        o("readable nexttick read 0"),
        b.read(0)
    }
    function P(b, v) {
        o("resume", v.reading),
        v.reading || b.read(0),
        v.resumeScheduled = !1,
        b.emit("resume"),
        $(b),
        v.flowing && !v.reading && b.read(0)
    }
    function $(b) {
        var v = b._readableState;
        for (o("flow", v.flowing); v.flowing && b.read() !== null; )
            ;
    }
    function y(b, v) {
        return v.length === 0 ? null : (v.objectMode ? S = v.buffer.shift() : !b || b >= v.length ? (S = v.decoder ? v.buffer.join("") : v.buffer.length === 1 ? v.buffer.first() : v.buffer.concat(v.length),
        v.buffer.clear()) : S = v.buffer.consume(b, v.decoder),
        S);
        var S
    }
    function E(b) {
        var v = b._readableState;
        o("endReadable", v.endEmitted),
        v.endEmitted || (v.ended = !0,
        we.nextTick(M, v, b))
    }
    function M(b, v) {
        if (o("endReadableNT", b.endEmitted, b.length),
        !b.endEmitted && b.length === 0 && (b.endEmitted = !0,
        v.readable = !1,
        v.emit("end"),
        b.autoDestroy)) {
            var S = v._writableState;
            (!S || S.autoDestroy && S.finished) && v.destroy()
        }
    }
    function A(b, v) {
        for (var S = 0, x = b.length; S < x; S++)
            if (b[S] === v)
                return S;
        return -1
    }
    return N.prototype.read = function(b) {
        o("read", b),
        b = parseInt(b, 10);
        var v = this._readableState
          , S = b;
        if (b !== 0 && (v.emittedReadable = !1),
        b === 0 && v.needReadable && ((v.highWaterMark !== 0 ? v.length >= v.highWaterMark : v.length > 0) || v.ended))
            return o("read: emitReadable", v.length, v.ended),
            v.length === 0 && v.ended ? E(this) : K(this),
            null;
        if ((b = H(b, v)) === 0 && v.ended)
            return v.length === 0 && E(this),
            null;
        var x, L = v.needReadable;
        return o("need readable", L),
        (v.length === 0 || v.length - b < v.highWaterMark) && o("length less than watermark", L = !0),
        v.ended || v.reading ? o("reading or ended", L = !1) : L && (o("do read"),
        v.reading = !0,
        v.sync = !0,
        v.length === 0 && (v.needReadable = !0),
        this._read(v.highWaterMark),
        v.sync = !1,
        v.reading || (b = H(S, v))),
        (x = b > 0 ? y(b, v) : null) === null ? (v.needReadable = v.length <= v.highWaterMark,
        b = 0) : (v.length -= b,
        v.awaitDrain = 0),
        v.length === 0 && (v.ended || (v.needReadable = !0),
        S !== b && v.ended && E(this)),
        x !== null && this.emit("data", x),
        x
    }
    ,
    N.prototype._read = function(b) {
        k(this, new w("_read()"))
    }
    ,
    N.prototype.pipe = function(b, v) {
        var S = this
          , x = this._readableState;
        switch (x.pipesCount) {
        case 0:
            x.pipes = b;
            break;
        case 1:
            x.pipes = [x.pipes, b];
            break;
        default:
            x.pipes.push(b)
        }
        x.pipesCount += 1,
        o("pipe count=%d opts=%j", x.pipesCount, v);
        var L = (!v || v.end !== !1) && b !== we.stdout && b !== we.stderr ? B : le;
        function I(re, ie) {
            o("onunpipe"),
            re === S && ie && ie.hasUnpiped === !1 && (ie.hasUnpiped = !0,
            o("cleanup"),
            b.removeListener("close", ne),
            b.removeListener("finish", se),
            b.removeListener("drain", F),
            b.removeListener("error", Q),
            b.removeListener("unpipe", I),
            S.removeListener("end", B),
            S.removeListener("end", le),
            S.removeListener("data", Y),
            z = !0,
            !x.awaitDrain || b._writableState && !b._writableState.needDrain || F())
        }
        function B() {
            o("onend"),
            b.end()
        }
        x.endEmitted ? we.nextTick(L) : S.once("end", L),
        b.on("unpipe", I);
        var F = function(re) {
            return function() {
                var ie = re._readableState;
                o("pipeOnDrain", ie.awaitDrain),
                ie.awaitDrain && ie.awaitDrain--,
                ie.awaitDrain === 0 && t(re, "data") && (ie.flowing = !0,
                $(re))
            }
        }(S);
        b.on("drain", F);
        var z = !1;
        function Y(re) {
            o("ondata");
            var ie = b.write(re);
            o("dest.write", ie),
            ie === !1 && ((x.pipesCount === 1 && x.pipes === b || x.pipesCount > 1 && A(x.pipes, b) !== -1) && !z && (o("false write response, pause", x.awaitDrain),
            x.awaitDrain++),
            S.pause())
        }
        function Q(re) {
            o("onerror", re),
            le(),
            b.removeListener("error", Q),
            t(b, "error") === 0 && k(b, re)
        }
        function ne() {
            b.removeListener("finish", se),
            le()
        }
        function se() {
            o("onfinish"),
            b.removeListener("close", ne),
            le()
        }
        function le() {
            o("unpipe"),
            S.unpipe(b)
        }
        return S.on("data", Y),
        function(re, ie, ce) {
            if (typeof re.prependListener == "function")
                return re.prependListener(ie, ce);
            re._events && re._events[ie] ? Array.isArray(re._events[ie]) ? re._events[ie].unshift(ce) : re._events[ie] = [ce, re._events[ie]] : re.on(ie, ce)
        }(b, "error", Q),
        b.once("close", ne),
        b.once("finish", se),
        b.emit("pipe", S),
        x.flowing || (o("pipe resume"),
        S.resume()),
        b
    }
    ,
    N.prototype.unpipe = function(b) {
        var v = this._readableState
          , S = {
            hasUnpiped: !1
        };
        if (v.pipesCount === 0)
            return this;
        if (v.pipesCount === 1)
            return b && b !== v.pipes || (b || (b = v.pipes),
            v.pipes = null,
            v.pipesCount = 0,
            v.flowing = !1,
            b && b.emit("unpipe", this, S)),
            this;
        if (!b) {
            var x = v.pipes
              , L = v.pipesCount;
            v.pipes = null,
            v.pipesCount = 0,
            v.flowing = !1;
            for (var I = 0; I < L; I++)
                x[I].emit("unpipe", this, {
                    hasUnpiped: !1
                });
            return this
        }
        var B = A(v.pipes, b);
        return B === -1 || (v.pipes.splice(B, 1),
        v.pipesCount -= 1,
        v.pipesCount === 1 && (v.pipes = v.pipes[0]),
        b.emit("unpipe", this, S)),
        this
    }
    ,
    N.prototype.on = function(b, v) {
        var S = n.prototype.on.call(this, b, v)
          , x = this._readableState;
        return b === "data" ? (x.readableListening = this.listenerCount("readable") > 0,
        x.flowing !== !1 && this.resume()) : b === "readable" && (x.endEmitted || x.readableListening || (x.readableListening = x.needReadable = !0,
        x.flowing = !1,
        x.emittedReadable = !1,
        o("on readable", x.length, x.reading),
        x.length ? K(this) : x.reading || we.nextTick(_, this))),
        S
    }
    ,
    N.prototype.addListener = N.prototype.on,
    N.prototype.removeListener = function(b, v) {
        var S = n.prototype.removeListener.call(this, b, v);
        return b === "readable" && we.nextTick(T, this),
        S
    }
    ,
    N.prototype.removeAllListeners = function(b) {
        var v = n.prototype.removeAllListeners.apply(this, arguments);
        return b !== "readable" && b !== void 0 || we.nextTick(T, this),
        v
    }
    ,
    N.prototype.resume = function() {
        var b = this._readableState;
        return b.flowing || (o("resume"),
        b.flowing = !b.readableListening,
        function(v, S) {
            S.resumeScheduled || (S.resumeScheduled = !0,
            we.nextTick(P, v, S))
        }(this, b)),
        b.paused = !1,
        this
    }
    ,
    N.prototype.pause = function() {
        return o("call pause flowing=%j", this._readableState.flowing),
        this._readableState.flowing !== !1 && (o("pause"),
        this._readableState.flowing = !1,
        this.emit("pause")),
        this._readableState.paused = !0,
        this
    }
    ,
    N.prototype.wrap = function(b) {
        var v = this
          , S = this._readableState
          , x = !1;
        for (var L in b.on("end", function() {
            if (o("wrapped end"),
            S.decoder && !S.ended) {
                var B = S.decoder.end();
                B && B.length && v.push(B)
            }
            v.push(null)
        }),
        b.on("data", function(B) {
            o("wrapped data"),
            S.decoder && (B = S.decoder.write(B)),
            S.objectMode && B == null || (S.objectMode || B && B.length) && (v.push(B) || (x = !0,
            b.pause()))
        }),
        b)
            this[L] === void 0 && typeof b[L] == "function" && (this[L] = function(B) {
                return function() {
                    return b[B].apply(b, arguments)
                }
            }(L));
        for (var I = 0; I < C.length; I++)
            b.on(C[I], this.emit.bind(this, C[I]));
        return this._read = function(B) {
            o("wrapped _read", B),
            x && (x = !1,
            b.resume())
        }
        ,
        this
    }
    ,
    typeof Symbol == "function" && (N.prototype[Symbol.asyncIterator] = function() {
        return a === void 0 && (a = p1()),
        a(this)
    }
    ),
    Object.defineProperty(N.prototype, "readableHighWaterMark", {
        enumerable: !1,
        get: function() {
            return this._readableState.highWaterMark
        }
    }),
    Object.defineProperty(N.prototype, "readableBuffer", {
        enumerable: !1,
        get: function() {
            return this._readableState && this._readableState.buffer
        }
    }),
    Object.defineProperty(N.prototype, "readableFlowing", {
        enumerable: !1,
        get: function() {
            return this._readableState.flowing
        },
        set: function(b) {
            this._readableState && (this._readableState.flowing = b)
        }
    }),
    N._fromList = y,
    Object.defineProperty(N.prototype, "readableLength", {
        enumerable: !1,
        get: function() {
            return this._readableState.length
        }
    }),
    typeof Symbol == "function" && (N.from = function(b, v) {
        return l === void 0 && (l = Jc ? Yc : (Jc = 1,
        Yc = function() {
            throw new Error("Readable.from is not available in the browser")
        }
        )),
        l(N, b, v)
    }
    ),
    Vo
}
var Xd = jt
  , io = Tn.codes
  , g1 = io.ERR_METHOD_NOT_IMPLEMENTED
  , m1 = io.ERR_MULTIPLE_CALLBACK
  , y1 = io.ERR_TRANSFORM_ALREADY_TRANSFORMING
  , v1 = io.ERR_TRANSFORM_WITH_LENGTH_0
  , Ei = Xn();
function b1(e, t) {
    var n = this._transformState;
    n.transforming = !1;
    var r = n.writecb;
    if (r === null)
        return this.emit("error", new m1);
    n.writechunk = null,
    n.writecb = null,
    t != null && this.push(t),
    r(e);
    var i = this._readableState;
    i.reading = !1,
    (i.needReadable || i.length < i.highWaterMark) && this._read(i.highWaterMark)
}
function jt(e) {
    if (!(this instanceof jt))
        return new jt(e);
    Ei.call(this, e),
    this._transformState = {
        afterTransform: b1.bind(this),
        needTransform: !1,
        transforming: !1,
        writecb: null,
        writechunk: null,
        writeencoding: null
    },
    this._readableState.needReadable = !0,
    this._readableState.sync = !1,
    e && (typeof e.transform == "function" && (this._transform = e.transform),
    typeof e.flush == "function" && (this._flush = e.flush)),
    this.on("prefinish", w1)
}
function w1() {
    var e = this;
    typeof this._flush != "function" || this._readableState.destroyed ? Qc(this, null, null) : this._flush(function(t, n) {
        Qc(e, t, n)
    })
}
function Qc(e, t, n) {
    if (t)
        return e.emit("error", t);
    if (n != null && e.push(n),
    e._writableState.length)
        throw new v1;
    if (e._transformState.transforming)
        throw new y1;
    return e.push(null)
}
Br(jt, Ei),
jt.prototype.push = function(e, t) {
    return this._transformState.needTransform = !1,
    Ei.prototype.push.call(this, e, t)
}
,
jt.prototype._transform = function(e, t, n) {
    n(new g1("_transform()"))
}
,
jt.prototype._write = function(e, t, n) {
    var r = this._transformState;
    if (r.writecb = n,
    r.writechunk = e,
    r.writeencoding = t,
    !r.transforming) {
        var i = this._readableState;
        (r.needTransform || i.needReadable || i.length < i.highWaterMark) && this._read(i.highWaterMark)
    }
}
,
jt.prototype._read = function(e) {
    var t = this._transformState;
    t.writechunk === null || t.transforming ? t.needTransform = !0 : (t.transforming = !0,
    this._transform(t.writechunk, t.writeencoding, t.afterTransform))
}
,
jt.prototype._destroy = function(e, t) {
    Ei.prototype._destroy.call(this, e, function(n) {
        t(n)
    })
}
;
var Wo, E1 = Lr, Qd = Xd;
function Lr(e) {
    if (!(this instanceof Lr))
        return new Lr(e);
    Qd.call(this, e)
}
Br(Lr, Qd),
Lr.prototype._transform = function(e, t, n) {
    n(null, e)
}
;
var ef = Tn.codes
  , C1 = ef.ERR_MISSING_ARGS
  , _1 = ef.ERR_STREAM_DESTROYED;
function el(e) {
    if (e)
        throw e
}
function tl(e) {
    e()
}
function S1(e, t) {
    return e.pipe(t)
}
var k1 = function() {
    for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
        t[n] = arguments[n];
    var r, i = function(c) {
        return c.length ? typeof c[c.length - 1] != "function" ? el : c.pop() : el
    }(t);
    if (Array.isArray(t[0]) && (t = t[0]),
    t.length < 2)
        throw new C1("streams");
    var o = t.map(function(c, s) {
        var a = s < t.length - 1;
        return function(l, u, d, f) {
            f = function(m) {
                var w = !1;
                return function() {
                    w || (w = !0,
                    m.apply(void 0, arguments))
                }
            }(f);
            var h = !1;
            l.on("close", function() {
                h = !0
            }),
            Wo === void 0 && (Wo = ta),
            Wo(l, {
                readable: u,
                writable: d
            }, function(m) {
                if (m)
                    return f(m);
                h = !0,
                f()
            });
            var g = !1;
            return function(m) {
                if (!h && !g)
                    return g = !0,
                    function(w) {
                        return w.setHeader && typeof w.abort == "function"
                    }(l) ? l.abort() : typeof l.destroy == "function" ? l.destroy() : void f(m || new _1("pipe"))
            }
        }(c, a, s > 0, function(l) {
            r || (r = l),
            l && o.forEach(tl),
            a || (o.forEach(tl),
            i(r))
        })
    });
    return t.reduce(S1)
};
(function(e, t) {
    (t = ws.exports = Jd()).Stream = t,
    t.Readable = t,
    t.Writable = Yd(),
    t.Duplex = Xn(),
    t.Transform = Xd,
    t.PassThrough = E1,
    t.finished = ta,
    t.pipeline = k1
}
)(0, ws.exports);
var Qn = ws.exports;
function x1(e={}) {
    const t = {}
      , n = new Qn.Duplex({
        objectMode: !0,
        read: () => {}
        ,
        write: function(o, c, s) {
            let a = null;
            try {
                o.id ? function(l) {
                    const {id: u} = l;
                    if (u === null)
                        return;
                    const d = t[u];
                    if (!d)
                        return void console.warn(`StreamMiddleware - Unknown response id "${u}"`);
                    delete t[u],
                    Object.assign(d.res, l),
                    setTimeout(d.end)
                }(o) : function(l) {
                    e?.retryOnMessage && l.method === e.retryOnMessage && Object.values(t).forEach( ({req: u, retryCount: d=0}) => {
                        if (!u.id)
                            return;
                        if (d >= 3)
                            throw new Error(`StreamMiddleware - Retry limit exceeded for request id "${u.id}"`);
                        const f = t[u.id];
                        f && (f.retryCount = d + 1),
                        i(u)
                    }
                    ),
                    r.emit("notification", l)
                }(o)
            } catch (l) {
                a = l
            }
            s(a)
        }
    })
      , r = new Ld;
    return {
        events: r,
        middleware: (o, c, s, a) => {
            t[o.id] = {
                req: o,
                res: c,
                next: s,
                end: a
            },
            i(o)
        }
        ,
        stream: n
    };
    function i(o) {
        n.push(o)
    }
}
var Fi = {}
  , Es = {
    exports: {}
}
  , M1 = function e(t, n) {
    if (t && n)
        return e(t)(n);
    if (typeof t != "function")
        throw new TypeError("need wrapper function");
    return Object.keys(t).forEach(function(i) {
        r[i] = t[i]
    }),
    r;
    function r() {
        for (var i = new Array(arguments.length), o = 0; o < i.length; o++)
            i[o] = arguments[o];
        var c = t.apply(this, i)
          , s = i[i.length - 1];
        return typeof c == "function" && c !== s && Object.keys(s).forEach(function(a) {
            c[a] = s[a]
        }),
        c
    }
}
  , nl = M1;
function oi(e) {
    var t = function() {
        return t.called ? t.value : (t.called = !0,
        t.value = e.apply(this, arguments))
    };
    return t.called = !1,
    t
}
function rl(e) {
    var t = function() {
        if (t.called)
            throw new Error(t.onceError);
        return t.called = !0,
        t.value = e.apply(this, arguments)
    }
      , n = e.name || "Function wrapped with `once`";
    return t.onceError = n + " shouldn't be called more than once",
    t.called = !1,
    t
}
Es.exports = nl(oi),
Es.exports.strict = nl(rl),
oi.proto = oi(function() {
    Object.defineProperty(Function.prototype, "once", {
        value: function() {
            return oi(this)
        },
        configurable: !0
    }),
    Object.defineProperty(Function.prototype, "onceStrict", {
        value: function() {
            return rl(this)
        },
        configurable: !0
    })
});
var A1 = Es.exports
  , zi = {};
Object.defineProperty(zi, "__esModule", {
    value: !0
}),
zi.Substream = void 0;
const L1 = Qn;
class T1 extends L1.Duplex {
    constructor({parent: t, name: n}) {
        super({
            objectMode: !0
        }),
        this._parent = t,
        this._name = n
    }
    _read() {}
    _write(t, n, r) {
        this._parent.push({
            name: this._name,
            data: t
        }),
        r()
    }
}
zi.Substream = T1;
var R1 = pt && pt.__importDefault || function(e) {
    return e && e.__esModule ? e : {
        default: e
    }
}
;
Object.defineProperty(Fi, "__esModule", {
    value: !0
}),
Fi.ObjectMultiplex = void 0;
const Go = Qn
  , P1 = R1(A1)
  , O1 = zi
  , il = Symbol("IGNORE_SUBSTREAM");
let I1 = class extends Go.Duplex {
    constructor(e={}) {
        super(Object.assign(Object.assign({}, e), {
            objectMode: !0
        })),
        this._substreams = {}
    }
    createStream(e) {
        if (this.destroyed)
            throw new Error(`ObjectMultiplex - parent stream for name "${e}" already destroyed`);
        if (this._readableState.ended || this._writableState.ended)
            throw new Error(`ObjectMultiplex - parent stream for name "${e}" already ended`);
        if (!e)
            throw new Error("ObjectMultiplex - name must not be empty");
        if (this._substreams[e])
            throw new Error(`ObjectMultiplex - Substream for name "${e}" already exists`);
        const t = new O1.Substream({
            parent: this,
            name: e
        });
        return this._substreams[e] = t,
        function(n, r) {
            const i = (0,
            P1.default)(r);
            (0,
            Go.finished)(n, {
                readable: !1
            }, i),
            (0,
            Go.finished)(n, {
                writable: !1
            }, i)
        }(this, n => t.destroy(n || void 0)),
        t
    }
    ignoreStream(e) {
        if (!e)
            throw new Error("ObjectMultiplex - name must not be empty");
        if (this._substreams[e])
            throw new Error(`ObjectMultiplex - Substream for name "${e}" already exists`);
        this._substreams[e] = il
    }
    _read() {}
    _write(e, t, n) {
        const {name: r, data: i} = e;
        if (!r)
            return console.warn(`ObjectMultiplex - malformed chunk without name "${e}"`),
            n();
        const o = this._substreams[r];
        return o ? (o !== il && o.push(i),
        n()) : (console.warn(`ObjectMultiplex - orphaned data for stream "${r}"`),
        n())
    }
}
;
Fi.ObjectMultiplex = I1;
var N1 = Qi(Fi.ObjectMultiplex);
const Ct = e => e !== null && typeof e == "object" && typeof e.pipe == "function";
Ct.writable = e => Ct(e) && e.writable !== !1 && typeof e._write == "function" && typeof e._writableState == "object",
Ct.readable = e => Ct(e) && e.readable !== !1 && typeof e._read == "function" && typeof e._readableState == "object",
Ct.duplex = e => Ct.writable(e) && Ct.readable(e),
Ct.transform = e => Ct.duplex(e) && typeof e._transform == "function";
var _t, D1 = Ct, B1 = class extends Q0 {
    constructor(e, {jsonRpcStreamName: t, logger: n=console, maxEventListeners: r=100, rpcMiddleware: i=[]}) {
        if (super({
            logger: n,
            maxEventListeners: r,
            rpcMiddleware: i
        }),
        !D1.duplex(e))
            throw new Error(Me.errors.invalidDuplexStream());
        this._handleStreamDisconnect = this._handleStreamDisconnect.bind(this);
        const o = new N1;
        Qn.pipeline(e, o, e, this._handleStreamDisconnect.bind(this, "MetaMask")),
        this._jsonRpcConnection = x1({
            retryOnMessage: "METAMASK_EXTENSION_CONNECT_CAN_RETRY"
        }),
        Qn.pipeline(this._jsonRpcConnection.stream, o.createStream(t), this._jsonRpcConnection.stream, this._handleStreamDisconnect.bind(this, "MetaMask RpcProvider")),
        this._rpcEngine.push(this._jsonRpcConnection.middleware),
        this._jsonRpcConnection.events.on("notification", c => {
            const {method: s, params: a} = c;
            s === "metamask_accountsChanged" ? this._handleAccountsChanged(a) : s === "metamask_unlockStateChanged" ? this._handleUnlockStateChanged(a) : s === "metamask_chainChanged" ? this._handleChainChanged(a) : Td.includes(s) ? this.emit("message", {
                type: s,
                data: a
            }) : s === "METAMASK_STREAM_FAILURE" && e.destroy(new Error(Me.errors.permanentlyDisconnected()))
        }
        )
    }
    async _initializeStateAsync() {
        let e;
        try {
            e = await this.request({
                method: "metamask_getProviderState"
            })
        } catch (t) {
            this._log.error("MetaMask: Failed to get initial state. Please report this bug.", t)
        }
        this._initializeState(e)
    }
    _handleStreamDisconnect(e, t) {
        let n = `MetaMask: Lost connection to "${e}".`;
        t?.stack && (n += `
${t.stack}`),
        this._log.warn(n),
        this.listenerCount("error") > 0 && this.emit("error", n),
        this._handleDisconnect(!1, t ? t.message : void 0)
    }
    _handleChainChanged({chainId: e, networkVersion: t}={}) {
        Rd(e) && (n => !!n && typeof n == "string")(t) ? t === "loading" ? this._handleDisconnect(!0) : super._handleChainChanged({
            chainId: e
        }) : this._log.error(Me.errors.invalidNetworkParams(), {
            chainId: e,
            networkVersion: t
        })
    }
}
, $1 = class extends B1 {
    constructor(e, {jsonRpcStreamName: t="metamask-provider", logger: n=console, maxEventListeners: r=100, shouldSendMetadata: i}={}) {
        if (super(e, {
            jsonRpcStreamName: t,
            logger: n,
            maxEventListeners: r,
            rpcMiddleware: q0(n)
        }),
        this._sentWarnings = {
            chainId: !1,
            networkVersion: !1,
            selectedAddress: !1,
            enable: !1,
            experimentalMethods: !1,
            send: !1,
            events: {
                close: !1,
                data: !1,
                networkChanged: !1,
                notification: !1
            }
        },
        bs(this, _t, void 0),
        this._initializeStateAsync(),
        $t(this, _t, null),
        this.isMetaMask = !0,
        this._sendSync = this._sendSync.bind(this),
        this.enable = this.enable.bind(this),
        this.send = this.send.bind(this),
        this.sendAsync = this.sendAsync.bind(this),
        this._warnOfDeprecation = this._warnOfDeprecation.bind(this),
        this._metamask = this._getExperimentalApi(),
        this._jsonRpcConnection.events.on("notification", o => {
            const {method: c} = o;
            Td.includes(c) && (this.emit("data", o),
            this.emit("notification", o.params.result))
        }
        ),
        i)
            if (document.readyState === "complete")
                Nc(this._rpcEngine, this._log);
            else {
                const o = () => {
                    Nc(this._rpcEngine, this._log),
                    window.removeEventListener("DOMContentLoaded", o)
                }
                ;
                window.addEventListener("DOMContentLoaded", o)
            }
    }
    get chainId() {
        return this._sentWarnings.chainId || (this._log.warn(Me.warnings.chainIdDeprecation),
        this._sentWarnings.chainId = !0),
        super.chainId
    }
    get networkVersion() {
        return this._sentWarnings.networkVersion || (this._log.warn(Me.warnings.networkVersionDeprecation),
        this._sentWarnings.networkVersion = !0),
        Mt(this, _t)
    }
    get selectedAddress() {
        return this._sentWarnings.selectedAddress || (this._log.warn(Me.warnings.selectedAddressDeprecation),
        this._sentWarnings.selectedAddress = !0),
        super.selectedAddress
    }
    sendAsync(e, t) {
        this._rpcRequest(e, t)
    }
    addListener(e, t) {
        return this._warnOfDeprecation(e),
        super.addListener(e, t)
    }
    on(e, t) {
        return this._warnOfDeprecation(e),
        super.on(e, t)
    }
    once(e, t) {
        return this._warnOfDeprecation(e),
        super.once(e, t)
    }
    prependListener(e, t) {
        return this._warnOfDeprecation(e),
        super.prependListener(e, t)
    }
    prependOnceListener(e, t) {
        return this._warnOfDeprecation(e),
        super.prependOnceListener(e, t)
    }
    _handleDisconnect(e, t) {
        super._handleDisconnect(e, t),
        Mt(this, _t) && !e && $t(this, _t, null)
    }
    _warnOfDeprecation(e) {
        this._sentWarnings?.events[e] === !1 && (this._log.warn(Me.warnings.events[e]),
        this._sentWarnings.events[e] = !0)
    }
    async enable() {
        return this._sentWarnings.enable || (this._log.warn(Me.warnings.enableDeprecation),
        this._sentWarnings.enable = !0),
        new Promise( (e, t) => {
            try {
                this._rpcRequest({
                    method: "eth_requestAccounts",
                    params: []
                }, bi(e, t))
            } catch (n) {
                t(n)
            }
        }
        )
    }
    send(e, t) {
        return this._sentWarnings.send || (this._log.warn(Me.warnings.sendDeprecation),
        this._sentWarnings.send = !0),
        typeof e != "string" || t && !Array.isArray(t) ? e && typeof e == "object" && typeof t == "function" ? this._rpcRequest(e, t) : this._sendSync(e) : new Promise( (n, r) => {
            try {
                this._rpcRequest({
                    method: e,
                    params: t
                }, bi(n, r, !1))
            } catch (i) {
                r(i)
            }
        }
        )
    }
    _sendSync(e) {
        let t;
        switch (e.method) {
        case "eth_accounts":
            t = this.selectedAddress ? [this.selectedAddress] : [];
            break;
        case "eth_coinbase":
            t = this.selectedAddress ?? null;
            break;
        case "eth_uninstallFilter":
            this._rpcRequest(e, Pd),
            t = !0;
            break;
        case "net_version":
            t = Mt(this, _t) ?? null;
            break;
        default:
            throw new Error(Me.errors.unsupportedSync(e.method))
        }
        return {
            id: e.id,
            jsonrpc: e.jsonrpc,
            result: t
        }
    }
    _getExperimentalApi() {
        return new Proxy({
            isUnlocked: async () => (this._state.initialized || await new Promise(e => {
                this.on("_initialized", () => e())
            }
            ),
            this._state.isUnlocked),
            requestBatch: async e => {
                if (!Array.isArray(e))
                    throw pr({
                        message: "Batch requests must be made with an array of request objects.",
                        data: e
                    });
                return new Promise( (t, n) => {
                    this._rpcRequest(e, bi(t, n))
                }
                )
            }
        },{
            get: (e, t, ...n) => (this._sentWarnings.experimentalMethods || (this._log.warn(Me.warnings.experimentalMethods),
            this._sentWarnings.experimentalMethods = !0),
            Reflect.get(e, t, ...n))
        })
    }
    _handleChainChanged({chainId: e, networkVersion: t}={}) {
        super._handleChainChanged({
            chainId: e,
            networkVersion: t
        }),
        this._state.isConnected && t !== Mt(this, _t) && ($t(this, _t, t),
        this._state.initialized && this.emit("networkChanged", Mt(this, _t)))
    }
}
;
_t = new WeakMap;
const G = Ve("MM_SDK");
G.color = "#FFAC1C";
var tf = {}
  , fn = {};
Object.defineProperty(fn, "__esModule", {
    value: !0
}),
fn.EthereumProviderError = fn.EthereumRpcError = void 0;
const j1 = _d;
class nf extends Error {
    constructor(t, n, r) {
        if (!Number.isInteger(t))
            throw new Error('"code" must be an integer.');
        if (!n || typeof n != "string")
            throw new Error('"message" must be a nonempty string.');
        super(n),
        this.code = t,
        r !== void 0 && (this.data = r)
    }
    serialize() {
        const t = {
            code: this.code,
            message: this.message
        };
        return this.data !== void 0 && (t.data = this.data),
        this.stack && (t.stack = this.stack),
        t
    }
    toString() {
        return j1.default(this.serialize(), K1, 2)
    }
}
fn.EthereumRpcError = nf;
function K1(e, t) {
    if (t !== "[Circular]")
        return t
}
fn.EthereumProviderError = class extends nf {
    constructor(e, t, n) {
        if (!function(r) {
            return Number.isInteger(r) && r >= 1e3 && r <= 4999
        }(e))
            throw new Error('"code" must be an integer such that: 1000 <= code <= 4999');
        super(e, t, n)
    }
}
;
var na = {}
  , an = {};
Object.defineProperty(an, "__esModule", {
    value: !0
}),
an.errorValues = an.errorCodes = void 0,
an.errorCodes = {
    rpc: {
        invalidInput: -32e3,
        resourceNotFound: -32001,
        resourceUnavailable: -32002,
        transactionRejected: -32003,
        methodNotSupported: -32004,
        limitExceeded: -32005,
        parse: -32700,
        invalidRequest: -32600,
        methodNotFound: -32601,
        invalidParams: -32602,
        internal: -32603
    },
    provider: {
        userRejectedRequest: 4001,
        unauthorized: 4100,
        unsupportedMethod: 4200,
        disconnected: 4900,
        chainDisconnected: 4901
    }
},
an.errorValues = {
    "-32700": {
        standard: "JSON RPC 2.0",
        message: "Invalid JSON was received by the server. An error occurred on the server while parsing the JSON text."
    },
    "-32600": {
        standard: "JSON RPC 2.0",
        message: "The JSON sent is not a valid Request object."
    },
    "-32601": {
        standard: "JSON RPC 2.0",
        message: "The method does not exist / is not available."
    },
    "-32602": {
        standard: "JSON RPC 2.0",
        message: "Invalid method parameter(s)."
    },
    "-32603": {
        standard: "JSON RPC 2.0",
        message: "Internal JSON-RPC error."
    },
    "-32000": {
        standard: "EIP-1474",
        message: "Invalid input."
    },
    "-32001": {
        standard: "EIP-1474",
        message: "Resource not found."
    },
    "-32002": {
        standard: "EIP-1474",
        message: "Resource unavailable."
    },
    "-32003": {
        standard: "EIP-1474",
        message: "Transaction rejected."
    },
    "-32004": {
        standard: "EIP-1474",
        message: "Method not supported."
    },
    "-32005": {
        standard: "EIP-1474",
        message: "Request limit exceeded."
    },
    4001: {
        standard: "EIP-1193",
        message: "User rejected the request."
    },
    4100: {
        standard: "EIP-1193",
        message: "The requested account and/or method has not been authorized by the user."
    },
    4200: {
        standard: "EIP-1193",
        message: "The requested method is not supported by this Ethereum provider."
    },
    4900: {
        standard: "EIP-1193",
        message: "The provider is disconnected from all chains."
    },
    4901: {
        standard: "EIP-1193",
        message: "The provider is disconnected from the specified chain."
    }
},
function(e) {
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.serializeError = e.isValidCode = e.getMessageFromCode = e.JSON_RPC_SERVER_ERROR_MESSAGE = void 0;
    const t = an
      , n = fn
      , r = t.errorCodes.rpc.internal
      , i = "Unspecified error message. This is a bug, please report it."
      , o = {
        code: r,
        message: c(r)
    };
    function c(d, f=i) {
        if (Number.isInteger(d)) {
            const h = d.toString();
            if (u(t.errorValues, h))
                return t.errorValues[h].message;
            if (a(d))
                return e.JSON_RPC_SERVER_ERROR_MESSAGE
        }
        return f
    }
    function s(d) {
        if (!Number.isInteger(d))
            return !1;
        const f = d.toString();
        return !!t.errorValues[f] || !!a(d)
    }
    function a(d) {
        return d >= -32099 && d <= -32e3
    }
    function l(d) {
        return d && typeof d == "object" && !Array.isArray(d) ? Object.assign({}, d) : d
    }
    function u(d, f) {
        return Object.prototype.hasOwnProperty.call(d, f)
    }
    e.JSON_RPC_SERVER_ERROR_MESSAGE = "Unspecified server error.",
    e.getMessageFromCode = c,
    e.isValidCode = s,
    e.serializeError = function(d, {fallbackError: f=o, shouldIncludeStack: h=!1}={}) {
        var g, m;
        if (!f || !Number.isInteger(f.code) || typeof f.message != "string")
            throw new Error("Must provide fallback error with integer number code and string message.");
        if (d instanceof n.EthereumRpcError)
            return d.serialize();
        const w = {};
        if (d && typeof d == "object" && !Array.isArray(d) && u(d, "code") && s(d.code)) {
            const k = d;
            w.code = k.code,
            k.message && typeof k.message == "string" ? (w.message = k.message,
            u(k, "data") && (w.data = k.data)) : (w.message = c(w.code),
            w.data = {
                originalError: l(d)
            })
        } else {
            w.code = f.code;
            const k = (g = d) === null || g === void 0 ? void 0 : g.message;
            w.message = k && typeof k == "string" ? k : f.message,
            w.data = {
                originalError: l(d)
            }
        }
        const p = (m = d) === null || m === void 0 ? void 0 : m.stack;
        return h && d && p && typeof p == "string" && (w.stack = p),
        w
    }
}(na);
var qi = {};
Object.defineProperty(qi, "__esModule", {
    value: !0
}),
qi.ethErrors = void 0;
const ra = fn
  , rf = na
  , $e = an;
function ct(e, t) {
    const [n,r] = of(t);
    return new ra.EthereumRpcError(e,n || rf.getMessageFromCode(e),r)
}
function ar(e, t) {
    const [n,r] = of(t);
    return new ra.EthereumProviderError(e,n || rf.getMessageFromCode(e),r)
}
function of(e) {
    if (e) {
        if (typeof e == "string")
            return [e];
        if (typeof e == "object" && !Array.isArray(e)) {
            const {message: t, data: n} = e;
            if (t && typeof t != "string")
                throw new Error("Must specify string message.");
            return [t || void 0, n]
        }
    }
    return []
}
qi.ethErrors = {
    rpc: {
        parse: e => ct($e.errorCodes.rpc.parse, e),
        invalidRequest: e => ct($e.errorCodes.rpc.invalidRequest, e),
        invalidParams: e => ct($e.errorCodes.rpc.invalidParams, e),
        methodNotFound: e => ct($e.errorCodes.rpc.methodNotFound, e),
        internal: e => ct($e.errorCodes.rpc.internal, e),
        server: e => {
            if (!e || typeof e != "object" || Array.isArray(e))
                throw new Error("Ethereum RPC Server errors must provide single object argument.");
            const {code: t} = e;
            if (!Number.isInteger(t) || t > -32005 || t < -32099)
                throw new Error('"code" must be an integer such that: -32099 <= code <= -32005');
            return ct(t, e)
        }
        ,
        invalidInput: e => ct($e.errorCodes.rpc.invalidInput, e),
        resourceNotFound: e => ct($e.errorCodes.rpc.resourceNotFound, e),
        resourceUnavailable: e => ct($e.errorCodes.rpc.resourceUnavailable, e),
        transactionRejected: e => ct($e.errorCodes.rpc.transactionRejected, e),
        methodNotSupported: e => ct($e.errorCodes.rpc.methodNotSupported, e),
        limitExceeded: e => ct($e.errorCodes.rpc.limitExceeded, e)
    },
    provider: {
        userRejectedRequest: e => ar($e.errorCodes.provider.userRejectedRequest, e),
        unauthorized: e => ar($e.errorCodes.provider.unauthorized, e),
        unsupportedMethod: e => ar($e.errorCodes.provider.unsupportedMethod, e),
        disconnected: e => ar($e.errorCodes.provider.disconnected, e),
        chainDisconnected: e => ar($e.errorCodes.provider.chainDisconnected, e),
        custom: e => {
            if (!e || typeof e != "object" || Array.isArray(e))
                throw new Error("Ethereum Provider custom errors must provide single object argument.");
            const {code: t, message: n, data: r} = e;
            if (!n || typeof n != "string")
                throw new Error('"message" must be a nonempty string');
            return new ra.EthereumProviderError(t,n,r)
        }
    }
},
function(e) {
    Object.defineProperty(e, "__esModule", {
        value: !0
    }),
    e.getMessageFromCode = e.serializeError = e.EthereumProviderError = e.EthereumRpcError = e.ethErrors = e.errorCodes = void 0;
    const t = fn;
    Object.defineProperty(e, "EthereumRpcError", {
        enumerable: !0,
        get: function() {
            return t.EthereumRpcError
        }
    }),
    Object.defineProperty(e, "EthereumProviderError", {
        enumerable: !0,
        get: function() {
            return t.EthereumProviderError
        }
    });
    const n = na;
    Object.defineProperty(e, "serializeError", {
        enumerable: !0,
        get: function() {
            return n.serializeError
        }
    }),
    Object.defineProperty(e, "getMessageFromCode", {
        enumerable: !0,
        get: function() {
            return n.getMessageFromCode
        }
    });
    const r = qi;
    Object.defineProperty(e, "ethErrors", {
        enumerable: !0,
        get: function() {
            return r.ethErrors
        }
    });
    const i = an;
    Object.defineProperty(e, "errorCodes", {
        enumerable: !0,
        get: function() {
            return i.errorCodes
        }
    })
}(tf);
var sf = {
    exports: {}
};
sf.exports = function(e) {
    var t = {};
    function n(r) {
        if (t[r])
            return t[r].exports;
        var i = t[r] = {
            i: r,
            l: !1,
            exports: {}
        };
        return e[r].call(i.exports, i, i.exports, n),
        i.l = !0,
        i.exports
    }
    return n.m = e,
    n.c = t,
    n.d = function(r, i, o) {
        n.o(r, i) || Object.defineProperty(r, i, {
            enumerable: !0,
            get: o
        })
    }
    ,
    n.r = function(r) {
        typeof Symbol < "u" && Symbol.toStringTag && Object.defineProperty(r, Symbol.toStringTag, {
            value: "Module"
        }),
        Object.defineProperty(r, "__esModule", {
            value: !0
        })
    }
    ,
    n.t = function(r, i) {
        if (1 & i && (r = n(r)),
        8 & i || 4 & i && typeof r == "object" && r && r.__esModule)
            return r;
        var o = Object.create(null);
        if (n.r(o),
        Object.defineProperty(o, "default", {
            enumerable: !0,
            value: r
        }),
        2 & i && typeof r != "string")
            for (var c in r)
                n.d(o, c, (function(s) {
                    return r[s]
                }
                ).bind(null, c));
        return o
    }
    ,
    n.n = function(r) {
        var i = r && r.__esModule ? function() {
            return r.default
        }
        : function() {
            return r
        }
        ;
        return n.d(i, "a", i),
        i
    }
    ,
    n.o = function(r, i) {
        return Object.prototype.hasOwnProperty.call(r, i)
    }
    ,
    n.p = "",
    n(n.s = 90)
}({
    17: function(e, t, n) {
        t.__esModule = !0,
        t.default = void 0;
        var r = n(18)
          , i = function() {
            function o() {}
            return o.getFirstMatch = function(c, s) {
                var a = s.match(c);
                return a && a.length > 0 && a[1] || ""
            }
            ,
            o.getSecondMatch = function(c, s) {
                var a = s.match(c);
                return a && a.length > 1 && a[2] || ""
            }
            ,
            o.matchAndReturnConst = function(c, s, a) {
                if (c.test(s))
                    return a
            }
            ,
            o.getWindowsVersionName = function(c) {
                switch (c) {
                case "NT":
                    return "NT";
                case "XP":
                case "NT 5.1":
                    return "XP";
                case "NT 5.0":
                    return "2000";
                case "NT 5.2":
                    return "2003";
                case "NT 6.0":
                    return "Vista";
                case "NT 6.1":
                    return "7";
                case "NT 6.2":
                    return "8";
                case "NT 6.3":
                    return "8.1";
                case "NT 10.0":
                    return "10";
                default:
                    return
                }
            }
            ,
            o.getMacOSVersionName = function(c) {
                var s = c.split(".").splice(0, 2).map(function(a) {
                    return parseInt(a, 10) || 0
                });
                if (s.push(0),
                s[0] === 10)
                    switch (s[1]) {
                    case 5:
                        return "Leopard";
                    case 6:
                        return "Snow Leopard";
                    case 7:
                        return "Lion";
                    case 8:
                        return "Mountain Lion";
                    case 9:
                        return "Mavericks";
                    case 10:
                        return "Yosemite";
                    case 11:
                        return "El Capitan";
                    case 12:
                        return "Sierra";
                    case 13:
                        return "High Sierra";
                    case 14:
                        return "Mojave";
                    case 15:
                        return "Catalina";
                    default:
                        return
                    }
            }
            ,
            o.getAndroidVersionName = function(c) {
                var s = c.split(".").splice(0, 2).map(function(a) {
                    return parseInt(a, 10) || 0
                });
                if (s.push(0),
                !(s[0] === 1 && s[1] < 5))
                    return s[0] === 1 && s[1] < 6 ? "Cupcake" : s[0] === 1 && s[1] >= 6 ? "Donut" : s[0] === 2 && s[1] < 2 ? "Eclair" : s[0] === 2 && s[1] === 2 ? "Froyo" : s[0] === 2 && s[1] > 2 ? "Gingerbread" : s[0] === 3 ? "Honeycomb" : s[0] === 4 && s[1] < 1 ? "Ice Cream Sandwich" : s[0] === 4 && s[1] < 4 ? "Jelly Bean" : s[0] === 4 && s[1] >= 4 ? "KitKat" : s[0] === 5 ? "Lollipop" : s[0] === 6 ? "Marshmallow" : s[0] === 7 ? "Nougat" : s[0] === 8 ? "Oreo" : s[0] === 9 ? "Pie" : void 0
            }
            ,
            o.getVersionPrecision = function(c) {
                return c.split(".").length
            }
            ,
            o.compareVersions = function(c, s, a) {
                a === void 0 && (a = !1);
                var l = o.getVersionPrecision(c)
                  , u = o.getVersionPrecision(s)
                  , d = Math.max(l, u)
                  , f = 0
                  , h = o.map([c, s], function(g) {
                    var m = d - o.getVersionPrecision(g)
                      , w = g + new Array(m + 1).join(".0");
                    return o.map(w.split("."), function(p) {
                        return new Array(20 - p.length).join("0") + p
                    }).reverse()
                });
                for (a && (f = d - Math.min(l, u)),
                d -= 1; d >= f; ) {
                    if (h[0][d] > h[1][d])
                        return 1;
                    if (h[0][d] === h[1][d]) {
                        if (d === f)
                            return 0;
                        d -= 1
                    } else if (h[0][d] < h[1][d])
                        return -1
                }
            }
            ,
            o.map = function(c, s) {
                var a, l = [];
                if (Array.prototype.map)
                    return Array.prototype.map.call(c, s);
                for (a = 0; a < c.length; a += 1)
                    l.push(s(c[a]));
                return l
            }
            ,
            o.find = function(c, s) {
                var a, l;
                if (Array.prototype.find)
                    return Array.prototype.find.call(c, s);
                for (a = 0,
                l = c.length; a < l; a += 1) {
                    var u = c[a];
                    if (s(u, a))
                        return u
                }
            }
            ,
            o.assign = function(c) {
                for (var s, a, l = c, u = arguments.length, d = new Array(u > 1 ? u - 1 : 0), f = 1; f < u; f++)
                    d[f - 1] = arguments[f];
                if (Object.assign)
                    return Object.assign.apply(Object, [c].concat(d));
                var h = function() {
                    var g = d[s];
                    typeof g == "object" && g !== null && Object.keys(g).forEach(function(m) {
                        l[m] = g[m]
                    })
                };
                for (s = 0,
                a = d.length; s < a; s += 1)
                    h();
                return c
            }
            ,
            o.getBrowserAlias = function(c) {
                return r.BROWSER_ALIASES_MAP[c]
            }
            ,
            o.getBrowserTypeByAlias = function(c) {
                return r.BROWSER_MAP[c] || ""
            }
            ,
            o
        }();
        t.default = i,
        e.exports = t.default
    },
    18: function(e, t, n) {
        t.__esModule = !0,
        t.ENGINE_MAP = t.OS_MAP = t.PLATFORMS_MAP = t.BROWSER_MAP = t.BROWSER_ALIASES_MAP = void 0,
        t.BROWSER_ALIASES_MAP = {
            "Amazon Silk": "amazon_silk",
            "Android Browser": "android",
            Bada: "bada",
            BlackBerry: "blackberry",
            Chrome: "chrome",
            Chromium: "chromium",
            Electron: "electron",
            Epiphany: "epiphany",
            Firefox: "firefox",
            Focus: "focus",
            Generic: "generic",
            "Google Search": "google_search",
            Googlebot: "googlebot",
            "Internet Explorer": "ie",
            "K-Meleon": "k_meleon",
            Maxthon: "maxthon",
            "Microsoft Edge": "edge",
            "MZ Browser": "mz",
            "NAVER Whale Browser": "naver",
            Opera: "opera",
            "Opera Coast": "opera_coast",
            PhantomJS: "phantomjs",
            Puffin: "puffin",
            QupZilla: "qupzilla",
            QQ: "qq",
            QQLite: "qqlite",
            Safari: "safari",
            Sailfish: "sailfish",
            "Samsung Internet for Android": "samsung_internet",
            SeaMonkey: "seamonkey",
            Sleipnir: "sleipnir",
            Swing: "swing",
            Tizen: "tizen",
            "UC Browser": "uc",
            Vivaldi: "vivaldi",
            "WebOS Browser": "webos",
            WeChat: "wechat",
            "Yandex Browser": "yandex",
            Roku: "roku"
        },
        t.BROWSER_MAP = {
            amazon_silk: "Amazon Silk",
            android: "Android Browser",
            bada: "Bada",
            blackberry: "BlackBerry",
            chrome: "Chrome",
            chromium: "Chromium",
            electron: "Electron",
            epiphany: "Epiphany",
            firefox: "Firefox",
            focus: "Focus",
            generic: "Generic",
            googlebot: "Googlebot",
            google_search: "Google Search",
            ie: "Internet Explorer",
            k_meleon: "K-Meleon",
            maxthon: "Maxthon",
            edge: "Microsoft Edge",
            mz: "MZ Browser",
            naver: "NAVER Whale Browser",
            opera: "Opera",
            opera_coast: "Opera Coast",
            phantomjs: "PhantomJS",
            puffin: "Puffin",
            qupzilla: "QupZilla",
            qq: "QQ Browser",
            qqlite: "QQ Browser Lite",
            safari: "Safari",
            sailfish: "Sailfish",
            samsung_internet: "Samsung Internet for Android",
            seamonkey: "SeaMonkey",
            sleipnir: "Sleipnir",
            swing: "Swing",
            tizen: "Tizen",
            uc: "UC Browser",
            vivaldi: "Vivaldi",
            webos: "WebOS Browser",
            wechat: "WeChat",
            yandex: "Yandex Browser"
        },
        t.PLATFORMS_MAP = {
            tablet: "tablet",
            mobile: "mobile",
            desktop: "desktop",
            tv: "tv"
        },
        t.OS_MAP = {
            WindowsPhone: "Windows Phone",
            Windows: "Windows",
            MacOS: "macOS",
            iOS: "iOS",
            Android: "Android",
            WebOS: "WebOS",
            BlackBerry: "BlackBerry",
            Bada: "Bada",
            Tizen: "Tizen",
            Linux: "Linux",
            ChromeOS: "Chrome OS",
            PlayStation4: "PlayStation 4",
            Roku: "Roku"
        },
        t.ENGINE_MAP = {
            EdgeHTML: "EdgeHTML",
            Blink: "Blink",
            Trident: "Trident",
            Presto: "Presto",
            Gecko: "Gecko",
            WebKit: "WebKit"
        }
    },
    90: function(e, t, n) {
        t.__esModule = !0,
        t.default = void 0;
        var r, i = (r = n(91)) && r.__esModule ? r : {
            default: r
        }, o = n(18);
        function c(a, l) {
            for (var u = 0; u < l.length; u++) {
                var d = l[u];
                d.enumerable = d.enumerable || !1,
                d.configurable = !0,
                "value"in d && (d.writable = !0),
                Object.defineProperty(a, d.key, d)
            }
        }
        var s = function() {
            function a() {}
            var l, u, d;
            return a.getParser = function(f, h) {
                if (h === void 0 && (h = !1),
                typeof f != "string")
                    throw new Error("UserAgent should be a string");
                return new i.default(f,h)
            }
            ,
            a.parse = function(f) {
                return new i.default(f).getResult()
            }
            ,
            l = a,
            d = [{
                key: "BROWSER_MAP",
                get: function() {
                    return o.BROWSER_MAP
                }
            }, {
                key: "ENGINE_MAP",
                get: function() {
                    return o.ENGINE_MAP
                }
            }, {
                key: "OS_MAP",
                get: function() {
                    return o.OS_MAP
                }
            }, {
                key: "PLATFORMS_MAP",
                get: function() {
                    return o.PLATFORMS_MAP
                }
            }],
            (u = null) && c(l.prototype, u),
            d && c(l, d),
            a
        }();
        t.default = s,
        e.exports = t.default
    },
    91: function(e, t, n) {
        t.__esModule = !0,
        t.default = void 0;
        var r = a(n(92))
          , i = a(n(93))
          , o = a(n(94))
          , c = a(n(95))
          , s = a(n(17));
        function a(u) {
            return u && u.__esModule ? u : {
                default: u
            }
        }
        var l = function() {
            function u(f, h) {
                if (h === void 0 && (h = !1),
                f == null || f === "")
                    throw new Error("UserAgent parameter can't be empty");
                this._ua = f,
                this.parsedResult = {},
                h !== !0 && this.parse()
            }
            var d = u.prototype;
            return d.getUA = function() {
                return this._ua
            }
            ,
            d.test = function(f) {
                return f.test(this._ua)
            }
            ,
            d.parseBrowser = function() {
                var f = this;
                this.parsedResult.browser = {};
                var h = s.default.find(r.default, function(g) {
                    if (typeof g.test == "function")
                        return g.test(f);
                    if (g.test instanceof Array)
                        return g.test.some(function(m) {
                            return f.test(m)
                        });
                    throw new Error("Browser's test function is not valid")
                });
                return h && (this.parsedResult.browser = h.describe(this.getUA())),
                this.parsedResult.browser
            }
            ,
            d.getBrowser = function() {
                return this.parsedResult.browser ? this.parsedResult.browser : this.parseBrowser()
            }
            ,
            d.getBrowserName = function(f) {
                return f ? String(this.getBrowser().name).toLowerCase() || "" : this.getBrowser().name || ""
            }
            ,
            d.getBrowserVersion = function() {
                return this.getBrowser().version
            }
            ,
            d.getOS = function() {
                return this.parsedResult.os ? this.parsedResult.os : this.parseOS()
            }
            ,
            d.parseOS = function() {
                var f = this;
                this.parsedResult.os = {};
                var h = s.default.find(i.default, function(g) {
                    if (typeof g.test == "function")
                        return g.test(f);
                    if (g.test instanceof Array)
                        return g.test.some(function(m) {
                            return f.test(m)
                        });
                    throw new Error("Browser's test function is not valid")
                });
                return h && (this.parsedResult.os = h.describe(this.getUA())),
                this.parsedResult.os
            }
            ,
            d.getOSName = function(f) {
                var h = this.getOS().name;
                return f ? String(h).toLowerCase() || "" : h || ""
            }
            ,
            d.getOSVersion = function() {
                return this.getOS().version
            }
            ,
            d.getPlatform = function() {
                return this.parsedResult.platform ? this.parsedResult.platform : this.parsePlatform()
            }
            ,
            d.getPlatformType = function(f) {
                f === void 0 && (f = !1);
                var h = this.getPlatform().type;
                return f ? String(h).toLowerCase() || "" : h || ""
            }
            ,
            d.parsePlatform = function() {
                var f = this;
                this.parsedResult.platform = {};
                var h = s.default.find(o.default, function(g) {
                    if (typeof g.test == "function")
                        return g.test(f);
                    if (g.test instanceof Array)
                        return g.test.some(function(m) {
                            return f.test(m)
                        });
                    throw new Error("Browser's test function is not valid")
                });
                return h && (this.parsedResult.platform = h.describe(this.getUA())),
                this.parsedResult.platform
            }
            ,
            d.getEngine = function() {
                return this.parsedResult.engine ? this.parsedResult.engine : this.parseEngine()
            }
            ,
            d.getEngineName = function(f) {
                return f ? String(this.getEngine().name).toLowerCase() || "" : this.getEngine().name || ""
            }
            ,
            d.parseEngine = function() {
                var f = this;
                this.parsedResult.engine = {};
                var h = s.default.find(c.default, function(g) {
                    if (typeof g.test == "function")
                        return g.test(f);
                    if (g.test instanceof Array)
                        return g.test.some(function(m) {
                            return f.test(m)
                        });
                    throw new Error("Browser's test function is not valid")
                });
                return h && (this.parsedResult.engine = h.describe(this.getUA())),
                this.parsedResult.engine
            }
            ,
            d.parse = function() {
                return this.parseBrowser(),
                this.parseOS(),
                this.parsePlatform(),
                this.parseEngine(),
                this
            }
            ,
            d.getResult = function() {
                return s.default.assign({}, this.parsedResult)
            }
            ,
            d.satisfies = function(f) {
                var h = this
                  , g = {}
                  , m = 0
                  , w = {}
                  , p = 0;
                if (Object.keys(f).forEach(function(H) {
                    var K = f[H];
                    typeof K == "string" ? (w[H] = K,
                    p += 1) : typeof K == "object" && (g[H] = K,
                    m += 1)
                }),
                m > 0) {
                    var k = Object.keys(g)
                      , C = s.default.find(k, function(H) {
                        return h.isOS(H)
                    });
                    if (C) {
                        var R = this.satisfies(g[C]);
                        if (R !== void 0)
                            return R
                    }
                    var N = s.default.find(k, function(H) {
                        return h.isPlatform(H)
                    });
                    if (N) {
                        var U = this.satisfies(g[N]);
                        if (U !== void 0)
                            return U
                    }
                }
                if (p > 0) {
                    var W = Object.keys(w)
                      , V = s.default.find(W, function(H) {
                        return h.isBrowser(H, !0)
                    });
                    if (V !== void 0)
                        return this.compareVersion(w[V])
                }
            }
            ,
            d.isBrowser = function(f, h) {
                h === void 0 && (h = !1);
                var g = this.getBrowserName().toLowerCase()
                  , m = f.toLowerCase()
                  , w = s.default.getBrowserTypeByAlias(m);
                return h && w && (m = w.toLowerCase()),
                m === g
            }
            ,
            d.compareVersion = function(f) {
                var h = [0]
                  , g = f
                  , m = !1
                  , w = this.getBrowserVersion();
                if (typeof w == "string")
                    return f[0] === ">" || f[0] === "<" ? (g = f.substr(1),
                    f[1] === "=" ? (m = !0,
                    g = f.substr(2)) : h = [],
                    f[0] === ">" ? h.push(1) : h.push(-1)) : f[0] === "=" ? g = f.substr(1) : f[0] === "~" && (m = !0,
                    g = f.substr(1)),
                    h.indexOf(s.default.compareVersions(w, g, m)) > -1
            }
            ,
            d.isOS = function(f) {
                return this.getOSName(!0) === String(f).toLowerCase()
            }
            ,
            d.isPlatform = function(f) {
                return this.getPlatformType(!0) === String(f).toLowerCase()
            }
            ,
            d.isEngine = function(f) {
                return this.getEngineName(!0) === String(f).toLowerCase()
            }
            ,
            d.is = function(f, h) {
                return h === void 0 && (h = !1),
                this.isBrowser(f, h) || this.isOS(f) || this.isPlatform(f)
            }
            ,
            d.some = function(f) {
                var h = this;
                return f === void 0 && (f = []),
                f.some(function(g) {
                    return h.is(g)
                })
            }
            ,
            u
        }();
        t.default = l,
        e.exports = t.default
    },
    92: function(e, t, n) {
        t.__esModule = !0,
        t.default = void 0;
        var r, i = (r = n(17)) && r.__esModule ? r : {
            default: r
        }, o = /version\/(\d+(\.?_?\d+)+)/i, c = [{
            test: [/googlebot/i],
            describe: function(s) {
                var a = {
                    name: "Googlebot"
                }
                  , l = i.default.getFirstMatch(/googlebot\/(\d+(\.\d+))/i, s) || i.default.getFirstMatch(o, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/opera/i],
            describe: function(s) {
                var a = {
                    name: "Opera"
                }
                  , l = i.default.getFirstMatch(o, s) || i.default.getFirstMatch(/(?:opera)[\s/](\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/opr\/|opios/i],
            describe: function(s) {
                var a = {
                    name: "Opera"
                }
                  , l = i.default.getFirstMatch(/(?:opr|opios)[\s/](\S+)/i, s) || i.default.getFirstMatch(o, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/SamsungBrowser/i],
            describe: function(s) {
                var a = {
                    name: "Samsung Internet for Android"
                }
                  , l = i.default.getFirstMatch(o, s) || i.default.getFirstMatch(/(?:SamsungBrowser)[\s/](\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/Whale/i],
            describe: function(s) {
                var a = {
                    name: "NAVER Whale Browser"
                }
                  , l = i.default.getFirstMatch(o, s) || i.default.getFirstMatch(/(?:whale)[\s/](\d+(?:\.\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/MZBrowser/i],
            describe: function(s) {
                var a = {
                    name: "MZ Browser"
                }
                  , l = i.default.getFirstMatch(/(?:MZBrowser)[\s/](\d+(?:\.\d+)+)/i, s) || i.default.getFirstMatch(o, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/focus/i],
            describe: function(s) {
                var a = {
                    name: "Focus"
                }
                  , l = i.default.getFirstMatch(/(?:focus)[\s/](\d+(?:\.\d+)+)/i, s) || i.default.getFirstMatch(o, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/swing/i],
            describe: function(s) {
                var a = {
                    name: "Swing"
                }
                  , l = i.default.getFirstMatch(/(?:swing)[\s/](\d+(?:\.\d+)+)/i, s) || i.default.getFirstMatch(o, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/coast/i],
            describe: function(s) {
                var a = {
                    name: "Opera Coast"
                }
                  , l = i.default.getFirstMatch(o, s) || i.default.getFirstMatch(/(?:coast)[\s/](\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/opt\/\d+(?:.?_?\d+)+/i],
            describe: function(s) {
                var a = {
                    name: "Opera Touch"
                }
                  , l = i.default.getFirstMatch(/(?:opt)[\s/](\d+(\.?_?\d+)+)/i, s) || i.default.getFirstMatch(o, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/yabrowser/i],
            describe: function(s) {
                var a = {
                    name: "Yandex Browser"
                }
                  , l = i.default.getFirstMatch(/(?:yabrowser)[\s/](\d+(\.?_?\d+)+)/i, s) || i.default.getFirstMatch(o, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/ucbrowser/i],
            describe: function(s) {
                var a = {
                    name: "UC Browser"
                }
                  , l = i.default.getFirstMatch(o, s) || i.default.getFirstMatch(/(?:ucbrowser)[\s/](\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/Maxthon|mxios/i],
            describe: function(s) {
                var a = {
                    name: "Maxthon"
                }
                  , l = i.default.getFirstMatch(o, s) || i.default.getFirstMatch(/(?:Maxthon|mxios)[\s/](\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/epiphany/i],
            describe: function(s) {
                var a = {
                    name: "Epiphany"
                }
                  , l = i.default.getFirstMatch(o, s) || i.default.getFirstMatch(/(?:epiphany)[\s/](\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/puffin/i],
            describe: function(s) {
                var a = {
                    name: "Puffin"
                }
                  , l = i.default.getFirstMatch(o, s) || i.default.getFirstMatch(/(?:puffin)[\s/](\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/sleipnir/i],
            describe: function(s) {
                var a = {
                    name: "Sleipnir"
                }
                  , l = i.default.getFirstMatch(o, s) || i.default.getFirstMatch(/(?:sleipnir)[\s/](\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/k-meleon/i],
            describe: function(s) {
                var a = {
                    name: "K-Meleon"
                }
                  , l = i.default.getFirstMatch(o, s) || i.default.getFirstMatch(/(?:k-meleon)[\s/](\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/micromessenger/i],
            describe: function(s) {
                var a = {
                    name: "WeChat"
                }
                  , l = i.default.getFirstMatch(/(?:micromessenger)[\s/](\d+(\.?_?\d+)+)/i, s) || i.default.getFirstMatch(o, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/qqbrowser/i],
            describe: function(s) {
                var a = {
                    name: /qqbrowserlite/i.test(s) ? "QQ Browser Lite" : "QQ Browser"
                }
                  , l = i.default.getFirstMatch(/(?:qqbrowserlite|qqbrowser)[/](\d+(\.?_?\d+)+)/i, s) || i.default.getFirstMatch(o, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/msie|trident/i],
            describe: function(s) {
                var a = {
                    name: "Internet Explorer"
                }
                  , l = i.default.getFirstMatch(/(?:msie |rv:)(\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/\sedg\//i],
            describe: function(s) {
                var a = {
                    name: "Microsoft Edge"
                }
                  , l = i.default.getFirstMatch(/\sedg\/(\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/edg([ea]|ios)/i],
            describe: function(s) {
                var a = {
                    name: "Microsoft Edge"
                }
                  , l = i.default.getSecondMatch(/edg([ea]|ios)\/(\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/vivaldi/i],
            describe: function(s) {
                var a = {
                    name: "Vivaldi"
                }
                  , l = i.default.getFirstMatch(/vivaldi\/(\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/seamonkey/i],
            describe: function(s) {
                var a = {
                    name: "SeaMonkey"
                }
                  , l = i.default.getFirstMatch(/seamonkey\/(\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/sailfish/i],
            describe: function(s) {
                var a = {
                    name: "Sailfish"
                }
                  , l = i.default.getFirstMatch(/sailfish\s?browser\/(\d+(\.\d+)?)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/silk/i],
            describe: function(s) {
                var a = {
                    name: "Amazon Silk"
                }
                  , l = i.default.getFirstMatch(/silk\/(\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/phantom/i],
            describe: function(s) {
                var a = {
                    name: "PhantomJS"
                }
                  , l = i.default.getFirstMatch(/phantomjs\/(\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/slimerjs/i],
            describe: function(s) {
                var a = {
                    name: "SlimerJS"
                }
                  , l = i.default.getFirstMatch(/slimerjs\/(\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/blackberry|\bbb\d+/i, /rim\stablet/i],
            describe: function(s) {
                var a = {
                    name: "BlackBerry"
                }
                  , l = i.default.getFirstMatch(o, s) || i.default.getFirstMatch(/blackberry[\d]+\/(\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/(web|hpw)[o0]s/i],
            describe: function(s) {
                var a = {
                    name: "WebOS Browser"
                }
                  , l = i.default.getFirstMatch(o, s) || i.default.getFirstMatch(/w(?:eb)?[o0]sbrowser\/(\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/bada/i],
            describe: function(s) {
                var a = {
                    name: "Bada"
                }
                  , l = i.default.getFirstMatch(/dolfin\/(\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/tizen/i],
            describe: function(s) {
                var a = {
                    name: "Tizen"
                }
                  , l = i.default.getFirstMatch(/(?:tizen\s?)?browser\/(\d+(\.?_?\d+)+)/i, s) || i.default.getFirstMatch(o, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/qupzilla/i],
            describe: function(s) {
                var a = {
                    name: "QupZilla"
                }
                  , l = i.default.getFirstMatch(/(?:qupzilla)[\s/](\d+(\.?_?\d+)+)/i, s) || i.default.getFirstMatch(o, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/firefox|iceweasel|fxios/i],
            describe: function(s) {
                var a = {
                    name: "Firefox"
                }
                  , l = i.default.getFirstMatch(/(?:firefox|iceweasel|fxios)[\s/](\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/electron/i],
            describe: function(s) {
                var a = {
                    name: "Electron"
                }
                  , l = i.default.getFirstMatch(/(?:electron)\/(\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/MiuiBrowser/i],
            describe: function(s) {
                var a = {
                    name: "Miui"
                }
                  , l = i.default.getFirstMatch(/(?:MiuiBrowser)[\s/](\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/chromium/i],
            describe: function(s) {
                var a = {
                    name: "Chromium"
                }
                  , l = i.default.getFirstMatch(/(?:chromium)[\s/](\d+(\.?_?\d+)+)/i, s) || i.default.getFirstMatch(o, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/chrome|crios|crmo/i],
            describe: function(s) {
                var a = {
                    name: "Chrome"
                }
                  , l = i.default.getFirstMatch(/(?:chrome|crios|crmo)\/(\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/GSA/i],
            describe: function(s) {
                var a = {
                    name: "Google Search"
                }
                  , l = i.default.getFirstMatch(/(?:GSA)\/(\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: function(s) {
                var a = !s.test(/like android/i)
                  , l = s.test(/android/i);
                return a && l
            },
            describe: function(s) {
                var a = {
                    name: "Android Browser"
                }
                  , l = i.default.getFirstMatch(o, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/playstation 4/i],
            describe: function(s) {
                var a = {
                    name: "PlayStation 4"
                }
                  , l = i.default.getFirstMatch(o, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/safari|applewebkit/i],
            describe: function(s) {
                var a = {
                    name: "Safari"
                }
                  , l = i.default.getFirstMatch(o, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/.*/i],
            describe: function(s) {
                var a = s.search("\\(") !== -1 ? /^(.*)\/(.*)[ \t]\((.*)/ : /^(.*)\/(.*) /;
                return {
                    name: i.default.getFirstMatch(a, s),
                    version: i.default.getSecondMatch(a, s)
                }
            }
        }];
        t.default = c,
        e.exports = t.default
    },
    93: function(e, t, n) {
        t.__esModule = !0,
        t.default = void 0;
        var r, i = (r = n(17)) && r.__esModule ? r : {
            default: r
        }, o = n(18), c = [{
            test: [/Roku\/DVP/],
            describe: function(s) {
                var a = i.default.getFirstMatch(/Roku\/DVP-(\d+\.\d+)/i, s);
                return {
                    name: o.OS_MAP.Roku,
                    version: a
                }
            }
        }, {
            test: [/windows phone/i],
            describe: function(s) {
                var a = i.default.getFirstMatch(/windows phone (?:os)?\s?(\d+(\.\d+)*)/i, s);
                return {
                    name: o.OS_MAP.WindowsPhone,
                    version: a
                }
            }
        }, {
            test: [/windows /i],
            describe: function(s) {
                var a = i.default.getFirstMatch(/Windows ((NT|XP)( \d\d?.\d)?)/i, s)
                  , l = i.default.getWindowsVersionName(a);
                return {
                    name: o.OS_MAP.Windows,
                    version: a,
                    versionName: l
                }
            }
        }, {
            test: [/Macintosh(.*?) FxiOS(.*?)\//],
            describe: function(s) {
                var a = {
                    name: o.OS_MAP.iOS
                }
                  , l = i.default.getSecondMatch(/(Version\/)(\d[\d.]+)/, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/macintosh/i],
            describe: function(s) {
                var a = i.default.getFirstMatch(/mac os x (\d+(\.?_?\d+)+)/i, s).replace(/[_\s]/g, ".")
                  , l = i.default.getMacOSVersionName(a)
                  , u = {
                    name: o.OS_MAP.MacOS,
                    version: a
                };
                return l && (u.versionName = l),
                u
            }
        }, {
            test: [/(ipod|iphone|ipad)/i],
            describe: function(s) {
                var a = i.default.getFirstMatch(/os (\d+([_\s]\d+)*) like mac os x/i, s).replace(/[_\s]/g, ".");
                return {
                    name: o.OS_MAP.iOS,
                    version: a
                }
            }
        }, {
            test: function(s) {
                var a = !s.test(/like android/i)
                  , l = s.test(/android/i);
                return a && l
            },
            describe: function(s) {
                var a = i.default.getFirstMatch(/android[\s/-](\d+(\.\d+)*)/i, s)
                  , l = i.default.getAndroidVersionName(a)
                  , u = {
                    name: o.OS_MAP.Android,
                    version: a
                };
                return l && (u.versionName = l),
                u
            }
        }, {
            test: [/(web|hpw)[o0]s/i],
            describe: function(s) {
                var a = i.default.getFirstMatch(/(?:web|hpw)[o0]s\/(\d+(\.\d+)*)/i, s)
                  , l = {
                    name: o.OS_MAP.WebOS
                };
                return a && a.length && (l.version = a),
                l
            }
        }, {
            test: [/blackberry|\bbb\d+/i, /rim\stablet/i],
            describe: function(s) {
                var a = i.default.getFirstMatch(/rim\stablet\sos\s(\d+(\.\d+)*)/i, s) || i.default.getFirstMatch(/blackberry\d+\/(\d+([_\s]\d+)*)/i, s) || i.default.getFirstMatch(/\bbb(\d+)/i, s);
                return {
                    name: o.OS_MAP.BlackBerry,
                    version: a
                }
            }
        }, {
            test: [/bada/i],
            describe: function(s) {
                var a = i.default.getFirstMatch(/bada\/(\d+(\.\d+)*)/i, s);
                return {
                    name: o.OS_MAP.Bada,
                    version: a
                }
            }
        }, {
            test: [/tizen/i],
            describe: function(s) {
                var a = i.default.getFirstMatch(/tizen[/\s](\d+(\.\d+)*)/i, s);
                return {
                    name: o.OS_MAP.Tizen,
                    version: a
                }
            }
        }, {
            test: [/linux/i],
            describe: function() {
                return {
                    name: o.OS_MAP.Linux
                }
            }
        }, {
            test: [/CrOS/],
            describe: function() {
                return {
                    name: o.OS_MAP.ChromeOS
                }
            }
        }, {
            test: [/PlayStation 4/],
            describe: function(s) {
                var a = i.default.getFirstMatch(/PlayStation 4[/\s](\d+(\.\d+)*)/i, s);
                return {
                    name: o.OS_MAP.PlayStation4,
                    version: a
                }
            }
        }];
        t.default = c,
        e.exports = t.default
    },
    94: function(e, t, n) {
        t.__esModule = !0,
        t.default = void 0;
        var r, i = (r = n(17)) && r.__esModule ? r : {
            default: r
        }, o = n(18), c = [{
            test: [/googlebot/i],
            describe: function() {
                return {
                    type: "bot",
                    vendor: "Google"
                }
            }
        }, {
            test: [/huawei/i],
            describe: function(s) {
                var a = i.default.getFirstMatch(/(can-l01)/i, s) && "Nova"
                  , l = {
                    type: o.PLATFORMS_MAP.mobile,
                    vendor: "Huawei"
                };
                return a && (l.model = a),
                l
            }
        }, {
            test: [/nexus\s*(?:7|8|9|10).*/i],
            describe: function() {
                return {
                    type: o.PLATFORMS_MAP.tablet,
                    vendor: "Nexus"
                }
            }
        }, {
            test: [/ipad/i],
            describe: function() {
                return {
                    type: o.PLATFORMS_MAP.tablet,
                    vendor: "Apple",
                    model: "iPad"
                }
            }
        }, {
            test: [/Macintosh(.*?) FxiOS(.*?)\//],
            describe: function() {
                return {
                    type: o.PLATFORMS_MAP.tablet,
                    vendor: "Apple",
                    model: "iPad"
                }
            }
        }, {
            test: [/kftt build/i],
            describe: function() {
                return {
                    type: o.PLATFORMS_MAP.tablet,
                    vendor: "Amazon",
                    model: "Kindle Fire HD 7"
                }
            }
        }, {
            test: [/silk/i],
            describe: function() {
                return {
                    type: o.PLATFORMS_MAP.tablet,
                    vendor: "Amazon"
                }
            }
        }, {
            test: [/tablet(?! pc)/i],
            describe: function() {
                return {
                    type: o.PLATFORMS_MAP.tablet
                }
            }
        }, {
            test: function(s) {
                var a = s.test(/ipod|iphone/i)
                  , l = s.test(/like (ipod|iphone)/i);
                return a && !l
            },
            describe: function(s) {
                var a = i.default.getFirstMatch(/(ipod|iphone)/i, s);
                return {
                    type: o.PLATFORMS_MAP.mobile,
                    vendor: "Apple",
                    model: a
                }
            }
        }, {
            test: [/nexus\s*[0-6].*/i, /galaxy nexus/i],
            describe: function() {
                return {
                    type: o.PLATFORMS_MAP.mobile,
                    vendor: "Nexus"
                }
            }
        }, {
            test: [/[^-]mobi/i],
            describe: function() {
                return {
                    type: o.PLATFORMS_MAP.mobile
                }
            }
        }, {
            test: function(s) {
                return s.getBrowserName(!0) === "blackberry"
            },
            describe: function() {
                return {
                    type: o.PLATFORMS_MAP.mobile,
                    vendor: "BlackBerry"
                }
            }
        }, {
            test: function(s) {
                return s.getBrowserName(!0) === "bada"
            },
            describe: function() {
                return {
                    type: o.PLATFORMS_MAP.mobile
                }
            }
        }, {
            test: function(s) {
                return s.getBrowserName() === "windows phone"
            },
            describe: function() {
                return {
                    type: o.PLATFORMS_MAP.mobile,
                    vendor: "Microsoft"
                }
            }
        }, {
            test: function(s) {
                var a = Number(String(s.getOSVersion()).split(".")[0]);
                return s.getOSName(!0) === "android" && a >= 3
            },
            describe: function() {
                return {
                    type: o.PLATFORMS_MAP.tablet
                }
            }
        }, {
            test: function(s) {
                return s.getOSName(!0) === "android"
            },
            describe: function() {
                return {
                    type: o.PLATFORMS_MAP.mobile
                }
            }
        }, {
            test: function(s) {
                return s.getOSName(!0) === "macos"
            },
            describe: function() {
                return {
                    type: o.PLATFORMS_MAP.desktop,
                    vendor: "Apple"
                }
            }
        }, {
            test: function(s) {
                return s.getOSName(!0) === "windows"
            },
            describe: function() {
                return {
                    type: o.PLATFORMS_MAP.desktop
                }
            }
        }, {
            test: function(s) {
                return s.getOSName(!0) === "linux"
            },
            describe: function() {
                return {
                    type: o.PLATFORMS_MAP.desktop
                }
            }
        }, {
            test: function(s) {
                return s.getOSName(!0) === "playstation 4"
            },
            describe: function() {
                return {
                    type: o.PLATFORMS_MAP.tv
                }
            }
        }, {
            test: function(s) {
                return s.getOSName(!0) === "roku"
            },
            describe: function() {
                return {
                    type: o.PLATFORMS_MAP.tv
                }
            }
        }];
        t.default = c,
        e.exports = t.default
    },
    95: function(e, t, n) {
        t.__esModule = !0,
        t.default = void 0;
        var r, i = (r = n(17)) && r.__esModule ? r : {
            default: r
        }, o = n(18), c = [{
            test: function(s) {
                return s.getBrowserName(!0) === "microsoft edge"
            },
            describe: function(s) {
                if (/\sedg\//i.test(s))
                    return {
                        name: o.ENGINE_MAP.Blink
                    };
                var a = i.default.getFirstMatch(/edge\/(\d+(\.?_?\d+)+)/i, s);
                return {
                    name: o.ENGINE_MAP.EdgeHTML,
                    version: a
                }
            }
        }, {
            test: [/trident/i],
            describe: function(s) {
                var a = {
                    name: o.ENGINE_MAP.Trident
                }
                  , l = i.default.getFirstMatch(/trident\/(\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: function(s) {
                return s.test(/presto/i)
            },
            describe: function(s) {
                var a = {
                    name: o.ENGINE_MAP.Presto
                }
                  , l = i.default.getFirstMatch(/presto\/(\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: function(s) {
                var a = s.test(/gecko/i)
                  , l = s.test(/like gecko/i);
                return a && !l
            },
            describe: function(s) {
                var a = {
                    name: o.ENGINE_MAP.Gecko
                }
                  , l = i.default.getFirstMatch(/gecko\/(\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }, {
            test: [/(apple)?webkit\/537\.36/i],
            describe: function() {
                return {
                    name: o.ENGINE_MAP.Blink
                }
            }
        }, {
            test: [/(apple)?webkit/i],
            describe: function(s) {
                var a = {
                    name: o.ENGINE_MAP.WebKit
                }
                  , l = i.default.getFirstMatch(/webkit\/(\d+(\.?_?\d+)+)/i, s);
                return l && (a.version = l),
                a
            }
        }];
        t.default = c,
        e.exports = t.default
    }
});
var af = Qi(sf.exports);
const Je = {
    Initialized: "initialized",
    DisplayURI: "display_uri",
    ProviderUpdate: "provider_update",
    ConnectWithResponse: "connectWithResponse",
    ConnectionStatus: "connection_status",
    ServiceStatus: "service_status"
};
class bt {
    constructor({shouldSetOnWindow: t, connectionStream: n, shouldSendMetadata: r=!1, shouldShimWeb3: i, sdkInstance: o}) {
        const c = new U1({
            connectionStream: n,
            shouldSendMetadata: r,
            shouldSetOnWindow: t,
            shouldShimWeb3: i,
            autoRequestAccounts: !1
        })
          , s = new Proxy(c,{
            deleteProperty: () => !0
        });
        if (this.provider = s,
        this.sdkInstance = o,
        t && typeof window < "u")
            try {
                a = c,
                window.ethereum = a,
                window.dispatchEvent(new Event("ethereum#initialized"))
            } catch (l) {
                G("[Ethereum] Unable to set global provider - window.ethereum may be read-only", l)
            }
        var a;
        if (i && typeof window < "u")
            try {
                (function(l, u=console) {
                    let d = !1
                      , f = !1;
                    if (!window.web3) {
                        const h = "__isMetaMaskShim__";
                        let g = {
                            currentProvider: l
                        };
                        Object.defineProperty(g, h, {
                            value: !0,
                            enumerable: !0,
                            configurable: !1,
                            writable: !1
                        }),
                        g = new Proxy(g,{
                            get: (m, w, ...p) => (w !== "currentProvider" || d ? w === "currentProvider" || w === h || f || (f = !0,
                            u.error("MetaMask no longer injects web3. For details, see: https://docs.metamask.io/guide/provider-migration.html#replacing-window-web3"),
                            l.request({
                                method: "metamask_logWeb3ShimUsage"
                            }).catch(k => {
                                u.debug("MetaMask: Failed to log web3 shim usage.", k)
                            }
                            )) : (d = !0,
                            u.warn("You are accessing the MetaMask window.web3.currentProvider shim. This property is deprecated; use window.ethereum instead. For details, see: https://docs.metamask.io/guide/provider-migration.html#replacing-window-web3")),
                            Reflect.get(m, w, ...p)),
                            set: (...m) => (u.warn("You are accessing the MetaMask window.web3 shim. This object is deprecated; use window.ethereum instead. For details, see: https://docs.metamask.io/guide/provider-migration.html#replacing-window-web3"),
                            Reflect.set(...m))
                        }),
                        Object.defineProperty(window, "web3", {
                            value: g,
                            enumerable: !1,
                            configurable: !0,
                            writable: !0
                        })
                    }
                }
                )(this.provider)
            } catch (l) {
                G("[Ethereum] Unable to shim web3 - window.web3 may be read-only", l)
            }
        this.provider.on("display_uri", l => {
            this.sdkInstance.emit(Je.DisplayURI, l)
        }
        ),
        this.provider.on("_initialized", () => {
            const l = {
                chainId: this.provider.getChainId(),
                isConnected: this.provider.isConnected(),
                isMetaMask: this.provider.isMetaMask,
                selectedAddress: this.provider.getSelectedAddress(),
                networkVersion: this.provider.getNetworkVersion()
            };
            this.sdkInstance.emit(Je.Initialized, l),
            G("[Ethereum: constructor()] provider initialized", l)
        }
        )
    }
    static init(t) {
        var n;
        return G("[Ethereum: init()] Initializing Ethereum service"),
        this.instance = new bt(t),
        (n = this.instance) === null || n === void 0 ? void 0 : n.provider
    }
    static destroy() {}
    static getInstance() {
        var t;
        if (!(!((t = this.instance) === null || t === void 0) && t.provider))
            throw new Error("Ethereum instance not intiialized - call Ethereum.factory first.");
        return this.instance
    }
    static getProvider() {
        var t;
        if (!(!((t = this.instance) === null || t === void 0) && t.provider))
            throw new Error("Ethereum instance not intiialized - call Ethereum.factory first.");
        return this.instance.provider
    }
}
class Tr {
    constructor({useDeepLink: t, preferredOpenLink: n, debug: r=!1}) {
        this.state = {
            platformType: void 0,
            useDeeplink: !1,
            preferredOpenLink: void 0,
            debug: !1
        },
        this.state.platformType = this.getPlatformType(),
        this.state.useDeeplink = t,
        this.state.preferredOpenLink = n,
        this.state.debug = r
    }
    openDeeplink(t, n, r) {
        return function(i, o, c, s) {
            const {state: a} = i;
            G(`[PlatfformManager: openDeeplink()] universalLink --> ${o}`),
            G(`[PlatfformManager: openDeeplink()] deepLink --> ${c}`);
            try {
                if (a.preferredOpenLink)
                    return void a.preferredOpenLink(a.useDeeplink ? c : o, s);
                if (G(`[PlatfformManager: openDeeplink()] open link now useDeepLink=${a.useDeeplink} link=${a.useDeeplink ? c : o}`),
                a.useDeeplink)
                    typeof window < "u" && (window.location.href = c);
                else if (typeof document < "u") {
                    const l = document.createElement("a");
                    l.href = o,
                    l.target = "_self",
                    l.rel = "noreferrer noopener",
                    l.click()
                }
            } catch (l) {
                console.log("[PlatfformManager: openDeeplink()] can't open link", l)
            }
        }(this, t, n, r)
    }
    isReactNative() {
        var t;
        return this.isNotBrowser() && typeof window < "u" && window?.navigator && ((t = window.navigator) === null || t === void 0 ? void 0 : t.product) === "ReactNative"
    }
    isMetaMaskInstalled() {
        return function() {
            const t = bt.getProvider() || window?.ethereum;
            return G(`[PlatfformManager: isMetaMaskInstalled()] isMetaMask=${t?.isMetaMask} isConnected=${t?.isConnected()}`),
            t?.isMetaMask && t?.isConnected()
        }()
    }
    isDesktopWeb() {
        return this.isBrowser() && !this.isMobileWeb()
    }
    isMobile() {
        var t, n;
        const r = af.parse(window.navigator.userAgent);
        return ((t = r?.platform) === null || t === void 0 ? void 0 : t.type) === "mobile" || ((n = r?.platform) === null || n === void 0 ? void 0 : n.type) === "tablet"
    }
    isSecure() {
        return this.isReactNative() || this.isMobileWeb()
    }
    isMetaMaskMobileWebView() {
        return typeof window < "u" && !!window.ReactNativeWebView && !!navigator.userAgent.endsWith("MetaMaskMobile")
    }
    isMobileWeb() {
        return this.state.platformType === Ue.MobileWeb
    }
    static isNotBrowser() {
        var t;
        return typeof window > "u" || !window?.navigator || We !== void 0 && ((t = We?.navigator) === null || t === void 0 ? void 0 : t.product) === "ReactNative" || navigator?.product === "ReactNative"
    }
    isNotBrowser() {
        return Tr.isNotBrowser()
    }
    static isBrowser() {
        return !this.isNotBrowser()
    }
    isBrowser() {
        return Tr.isBrowser()
    }
    isNodeJS() {
        return this.isNotBrowser() && !this.isReactNative()
    }
    isUseDeepLink() {
        return this.state.useDeeplink
    }
    getPlatformType() {
        return function(t) {
            const {state: n} = t;
            return n.platformType ? n.platformType : t.isReactNative() ? Ue.ReactNative : t.isNotBrowser() ? Ue.NonBrowser : t.isMetaMaskMobileWebView() ? Ue.MetaMaskMobileWebview : t.isMobile() ? Ue.MobileWeb : Ue.DesktopWeb
        }(this)
    }
}
const cf = e => X(void 0, void 0, void 0, function*() {
    if (Tr.isBrowser()) {
        const {StorageManagerWeb: n} = yield Promise.resolve().then(function() {
            return gp
        });
        return new n(e)
    }
    const t = {
        persistChannelConfig: () => X(void 0, void 0, void 0, function*() {}),
        getPersistedChannelConfig: () => X(void 0, void 0, void 0, function*() {}),
        persistAccounts: () => X(void 0, void 0, void 0, function*() {}),
        getCachedAccounts: () => X(void 0, void 0, void 0, function*() {
            return []
        }),
        persistChainId: () => X(void 0, void 0, void 0, function*() {}),
        getCachedChainId: () => X(void 0, void 0, void 0, function*() {}),
        terminate: () => X(void 0, void 0, void 0, function*() {})
    };
    return Promise.resolve(t)
});
class U1 extends $1 {
    constructor({connectionStream: t, shouldSendMetadata: n, autoRequestAccounts: r=!1}) {
        super(t, {
            logger: console,
            maxEventListeners: 100,
            shouldSendMetadata: n
        }),
        this.state = {
            accounts: null,
            autoRequestAccounts: !1,
            providerStateRequested: !1,
            chainId: "",
            networkVersion: ""
        },
        G(`[SDKProvider: constructor()] autoRequestAccounts=${r}`),
        this.state.autoRequestAccounts = r
    }
    forceInitializeState() {
        return X(this, void 0, void 0, function*() {
            return G(`[SDKProvider: forceInitializeState()] autoRequestAccounts=${this.state.autoRequestAccounts}`),
            this._initializeStateAsync()
        })
    }
    _setConnected() {
        G("[SDKProvider: _setConnected()] Setting connected state"),
        this._state.isConnected = !0
    }
    getState() {
        return this._state
    }
    getSDKProviderState() {
        return this.state
    }
    getSelectedAddress() {
        var t;
        const {accounts: n} = this._state;
        return n && n.length !== 0 ? ((t = n[0]) === null || t === void 0 ? void 0 : t.toLowerCase()) || "" : (G("[SDKProvider: getSelectedAddress] No accounts found"),
        null)
    }
    getChainId() {
        return this.state.chainId
    }
    getNetworkVersion() {
        return this.state.networkVersion
    }
    setSDKProviderState(t) {
        this.state = Object.assign(Object.assign({}, this.state), t)
    }
    handleAccountsChanged(t, n) {
        return this._handleAccountsChanged(t, n)
    }
    handleDisconnect({terminate: t=!1}) {
        (function({terminate: n=!1, instance: r}) {
            const {state: i} = r;
            G(`[SDKProvider: handleDisconnect()] cleaning up provider state terminate=${n}`, r),
            n && (r._state.accounts = null,
            r._state.isUnlocked = !1,
            r._state.isPermanentlyDisconnected = !0,
            r._state.initialized = !1),
            r._handleAccountsChanged([]),
            r._state.isConnected = !1,
            r.emit("disconnect", tf.ethErrors.provider.disconnected()),
            i.providerStateRequested = !1
        }
        )({
            terminate: t,
            instance: this
        })
    }
    _initializeStateAsync() {
        return X(this, void 0, void 0, function*() {
            return function(t) {
                var n, r;
                return X(this, void 0, void 0, function*() {
                    t.state === void 0 && (t.state = {
                        accounts: null,
                        autoRequestAccounts: !1,
                        providerStateRequested: !1,
                        chainId: ""
                    });
                    const {state: i} = t;
                    let o;
                    if (i.providerStateRequested)
                        G("[SDKProvider: initializeStateAsync()] initialization already in progress");
                    else {
                        let c;
                        i.providerStateRequested = !0;
                        let s = null
                          , a = !1
                          , l = !1;
                        const u = yield cf({
                            enabled: !0
                        });
                        if (u) {
                            const d = yield u.getPersistedChannelConfig({});
                            a = (n = d?.relayPersistence) !== null && n !== void 0 && n,
                            c = yield u.getCachedChainId();
                            const f = yield u.getCachedAccounts();
                            f.length > 0 && (s = f[0])
                        }
                        if (G(`[SDKProvider: initializeStateAsync()] relayPersistence=${a}`, {
                            relayPersistence: a,
                            cachedChainId: c,
                            cachedSelectedAddress: s
                        }),
                        a)
                            if (c && s)
                                o = {
                                    accounts: [s],
                                    chainId: c,
                                    isUnlocked: !1
                                },
                                l = !0;
                            else
                                try {
                                    o = yield t.request({
                                        method: "metamask_getProviderState"
                                    })
                                } catch (d) {
                                    return t._log.error("MetaMask: Failed to get initial state. Please report this bug.", d),
                                    void (i.providerStateRequested = !1)
                                }
                        if (((r = o?.accounts) === null || r === void 0 ? void 0 : r.length) === 0)
                            if (t.getSelectedAddress())
                                o.accounts = [t.getSelectedAddress()];
                            else {
                                G("[SDKProvider: initializeStateAsync()] Fetch accounts remotely.");
                                const d = yield t.request({
                                    method: "eth_requestAccounts",
                                    params: []
                                });
                                o.accounts = d
                            }
                        t._initializeState(o),
                        i.providerStateRequested = !1,
                        l && (t._state.isConnected = !0,
                        t.emit("connect", {
                            chainId: o?.chainId
                        }))
                    }
                })
            }(this)
        })
    }
    _initializeState(t) {
        return G("[SDKProvider: _initializeState()]", t),
        function(n, r, i) {
            return G("[SDKProvider: initializeState()] set state._initialized to false"),
            n._state.initialized = !1,
            r(i)
        }(this, super._initializeState.bind(this), t)
    }
    _handleChainChanged({chainId: t, networkVersion: n}={}) {
        this.state.chainId = t,
        this.state.networkVersion = n,
        function({instance: r, chainId: i, networkVersion: o, superHandleChainChanged: c}) {
            G(`[SDKProvider: handleChainChanged()] chainId=${i} networkVersion=${o}`);
            let s = o;
            o || (G("[SDKProvider: handleChainChanged()] forced network version to prevent provider error"),
            s = "1"),
            r._state.isConnected = !0,
            r.emit("connect", {
                chainId: i
            }),
            c({
                chainId: i,
                networkVersion: s
            })
        }({
            instance: this,
            chainId: t,
            networkVersion: n,
            superHandleChainChanged: super._handleChainChanged.bind(this)
        })
    }
}
var Rr, Rn = {
    name: "@metamask/sdk",
    version: "0.32.0",
    description: "",
    homepage: "https://github.com/MetaMask/metamask-sdk#readme",
    bugs: {
        url: "https://github.com/MetaMask/metamask-sdk/issues"
    },
    repository: {
        type: "git",
        url: "https://github.com/MetaMask/metamask-sdk",
        directory: "packages/sdk"
    },
    main: "dist/node/cjs/metamask-sdk.js",
    module: "dist/browser/es/metamask-sdk.js",
    browser: "dist/browser/es/metamask-sdk.js",
    unpkg: "dist/browser/umd/metamask-sdk.js",
    "react-native": "dist/react-native/es/metamask-sdk.js",
    types: "dist/types/src/index.d.ts",
    sideEffects: !1,
    files: ["/dist"],
    scripts: {
        "build:types": "tsc --project tsconfig.build.json --emitDeclarationOnly --outDir dist/types",
        build: "yarn build:types && rollup -c --bundleConfigAsCjs",
        "build:clean": "yarn clean && yarn build",
        "build:post-tsc": "echo 'N/A'",
        "build:pre-tsc": "echo 'N/A'",
        typecheck: "tsc --noEmit",
        clean: "rimraf ./dist",
        size: "node bundle-size && size-limit",
        lint: "yarn lint:eslint && yarn lint:misc --check",
        "lint:changelog": "../../scripts/validate-changelog.sh @metamask/sdk",
        "lint:eslint": "eslint . --cache --ext js,ts",
        "lint:fix": "yarn lint:eslint --fix && yarn lint:misc --write",
        "lint:misc": "prettier '**/*.json' '**/*.md' '!CHANGELOG.md' --ignore-path ../../.gitignore",
        prepack: "../../scripts/prepack.sh",
        "publish:preview": "yarn npm publish --tag preview",
        reset: "yarn clean && rimraf ./node_modules/",
        test: 'jest --testPathIgnorePatterns "/e2e/"',
        "test:coverage": 'jest --coverage --testPathIgnorePatterns "/e2e/"',
        "test:e2e": 'jest --testPathPattern "/e2e/"',
        "test:ci": 'jest --coverage --passWithNoTests --setupFilesAfterEnv ./jest-preload.js --testPathIgnorePatterns "/e2e/"',
        "test:dev": 'jest -c ./jest.config.ts --detectOpenHandles  --testPathIgnorePatterns "/e2e/"',
        watch: "rollup -c -w",
        dev: 'concurrently "tsc --watch" "rollup -c -w --bundleConfigAsCjs"',
        "build:dev": "yarn build:types && NODE_ENV=dev rollup -c --bundleConfigAsCjs"
    },
    dependencies: {
        "@babel/runtime": "^7.26.0",
        "@metamask/onboarding": "^1.0.1",
        "@metamask/providers": "16.1.0",
        "@metamask/sdk-communication-layer": "workspace:*",
        "@metamask/sdk-install-modal-web": "workspace:*",
        "@paulmillr/qr": "^0.2.1",
        bowser: "^2.9.0",
        "cross-fetch": "^4.0.0",
        debug: "^4.3.4",
        eciesjs: "^0.4.11",
        "eth-rpc-errors": "^4.0.3",
        eventemitter2: "^6.4.9",
        "obj-multiplex": "^1.0.0",
        pump: "^3.0.0",
        "readable-stream": "^3.6.2",
        "socket.io-client": "^4.5.1",
        tslib: "^2.6.0",
        util: "^0.12.4",
        uuid: "^8.3.2"
    },
    devDependencies: {
        "@jest/globals": "^29.3.1",
        "@lavamoat/allow-scripts": "^2.3.1",
        "@metamask/auto-changelog": "3.1.0",
        "@metamask/eslint-config": "^6.0.0",
        "@metamask/eslint-config-nodejs": "^6.0.0",
        "@metamask/eslint-config-typescript": "^6.0.0",
        "@react-native-async-storage/async-storage": "^1.19.6",
        "@rollup/plugin-alias": "^5.1.1",
        "@rollup/plugin-commonjs": "^25.0.7",
        "@rollup/plugin-json": "^6.0.0",
        "@rollup/plugin-node-resolve": "^15.0.2",
        "@rollup/plugin-replace": "^6.0.1",
        "@rollup/plugin-terser": "^0.4.1",
        "@size-limit/preset-big-lib": "^11.0.2",
        "@types/dom-screen-wake-lock": "^1.0.2",
        "@types/node": "^20.1.3",
        "@types/pump": "^1.1.1",
        "@types/qrcode-terminal": "^0.12.0",
        "@types/uuid": "^10.0.0",
        "@typescript-eslint/eslint-plugin": "^4.26.0",
        "@typescript-eslint/parser": "^4.26.0",
        "browserify-zlib": "^0.2.0",
        buffer: "^6.0.3",
        concurrently: "^9.1.2",
        "crypto-browserify": "^3.12.0",
        eslint: "^7.30.0",
        "eslint-config-prettier": "^8.3.0",
        "eslint-plugin-import": "^2.23.4",
        "eslint-plugin-jest": "^24.4.0",
        "eslint-plugin-jsdoc": "^36.1.0",
        "eslint-plugin-node": "^11.1.0",
        "eslint-plugin-prettier": "^3.4.0",
        "https-browserify": "^1.0.0",
        jest: "^29.3.1",
        "jest-environment-jsdom": "^29.3.1",
        prettier: "^2.3.0",
        process: "^0.11.10",
        rimraf: "^4.4.0",
        rollup: "^4.26.0",
        "rollup-plugin-analyzer": "^4.0.0",
        "rollup-plugin-jscc": "^2.0.0",
        "rollup-plugin-natives": "^0.7.5",
        "rollup-plugin-node-builtins": "^2.1.2",
        "rollup-plugin-polyfill-node": "^0.13.0",
        "rollup-plugin-sizes": "^1.0.6",
        "rollup-plugin-typescript2": "^0.31.2",
        "rollup-plugin-visualizer": "^5.12.0",
        "size-limit": "^11.0.2",
        "stream-browserify": "^3.0.0",
        "stream-http": "^3.2.0",
        "ts-jest": "^29.0.3",
        "ts-node": "^10.9.1",
        typescript: "^4.3.2",
        url: "^0.11.0",
        webpack: "^5.0.0"
    },
    publishConfig: {
        access: "public",
        registry: "https://registry.npmjs.org/"
    },
    lavamoat: {
        allowScripts: {
            "eciesjs>secp256k1": !1,
            "socket.io-client>engine.io-client>ws>bufferutil": !1,
            "socket.io-client>engine.io-client>ws>utf-8-validate": !1,
            "@metamask/sdk-communication-layer>bufferutil": !1,
            "@metamask/sdk-communication-layer>eciesjs>secp256k1": !1,
            "@metamask/sdk-communication-layer>utf-8-validate": !1
        }
    }
};
(function(e) {
    e.INPAGE = "metamask-inpage",
    e.CONTENT_SCRIPT = "metamask-contentscript",
    e.PROVIDER = "metamask-provider"
}
)(Rr || (Rr = {}));
const ol = "direct"
  , Pr = "https://metamask.app.link/connect"
  , Or = "metamask://connect"
  , sl = {
    NAME: "MetaMask",
    RDNS: ["io.metamask", "io.metamask.flask"]
}
  , H1 = /(?:^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[a-f0-9]{4}-[a-f0-9]{12}$)|(?:^0{8}-0{4}-0{4}-0{4}-0{12}$)/u
  , ue = {
    METAMASK_GETPROVIDERSTATE: "metamask_getProviderState",
    METAMASK_CONNECTSIGN: "metamask_connectSign",
    METAMASK_CONNECTWITH: "metamask_connectWith",
    METAMASK_OPEN: "metamask_open",
    METAMASK_BATCH: "metamask_batch",
    PERSONAL_SIGN: "personal_sign",
    WALLET_REQUESTPERMISSIONS: "wallet_requestPermissions",
    WALLET_REVOKEPERMISSIONS: "wallet_revokePermissions",
    WALLET_GETPERMISSIONS: "wallet_getPermissions",
    WALLET_WATCHASSET: "wallet_watchAsset",
    WALLET_ADDETHEREUMCHAIN: "wallet_addEthereumChain",
    WALLET_SWITCHETHETHEREUMCHAIN: "wallet_switchEthereumChain",
    ETH_REQUESTACCOUNTS: "eth_requestAccounts",
    ETH_ACCOUNTS: "eth_accounts",
    ETH_CHAINID: "eth_chainId",
    ETH_SENDTRANSACTION: "eth_sendTransaction",
    ETH_SIGNTYPEDDATA: "eth_signTypedData",
    ETH_SIGNTYPEDDATA_V3: "eth_signTypedData_v3",
    ETH_SIGNTYPEDDATA_V4: "eth_signTypedData_v4",
    ETH_SIGNTRANSACTION: "eth_signTransaction",
    ETH_SIGN: "eth_sign",
    PERSONAL_EC_RECOVER: "personal_ecRecover"
}
  , Vi = {
    [ue.ETH_REQUESTACCOUNTS]: !0,
    [ue.ETH_SENDTRANSACTION]: !0,
    [ue.ETH_SIGNTRANSACTION]: !0,
    [ue.ETH_SIGN]: !0,
    [ue.PERSONAL_SIGN]: !0,
    [ue.ETH_ACCOUNTS]: !1,
    [ue.ETH_CHAINID]: !1,
    [ue.PERSONAL_SIGN]: !0,
    [ue.ETH_SIGNTYPEDDATA]: !0,
    [ue.ETH_SIGNTYPEDDATA_V3]: !0,
    [ue.ETH_SIGNTYPEDDATA_V4]: !0,
    [ue.WALLET_REQUESTPERMISSIONS]: !0,
    [ue.WALLET_GETPERMISSIONS]: !0,
    [ue.WALLET_WATCHASSET]: !0,
    [ue.WALLET_ADDETHEREUMCHAIN]: !0,
    [ue.WALLET_SWITCHETHETHEREUMCHAIN]: !0,
    [ue.METAMASK_CONNECTSIGN]: !0,
    [ue.METAMASK_CONNECTWITH]: !0,
    [ue.PERSONAL_EC_RECOVER]: !0,
    [ue.METAMASK_BATCH]: !0,
    [ue.METAMASK_OPEN]: !0
}
  , F1 = Object.keys(Vi).map(e => e.toLowerCase())
  , lf = ["eth_signTypedData", "eth_signTypedData_v3", "eth_signTypedData_v4", "eth_sign"].map(e => e.toLowerCase())
  , Zo = ".sdk-comm"
  , Wi = "providerType"
  , Cs = ".MMSDK_cached_address"
  , _s = ".MMSDK_cached_chainId"
  , Et = {
    CHAIN_CHANGED: "chainChanged",
    ACCOUNTS_CHANGED: "accountsChanged",
    DISCONNECT: "disconnect",
    CONNECT: "connect",
    CONNECTED: "connected"
}
  , z1 = 1e6;
var Pt;
(function(e) {
    e.TERMINATE = "terminate",
    e.EXTENSION = "extension",
    e.INITIALIZED = "initialized"
}
)(Pt || (Pt = {}));
const q1 = typeof window < "u" && window.localStorage;
function V1({instance: e, msg: t}) {
    return X(this, void 0, void 0, function*() {
        if (e._initialized || (G("[MetaMaskSDK: connectAndSign()] provider not ready -- wait for init()"),
        yield e.init()),
        G(`[MetaMaskSDK: connectAndSign()] activeProvider=${e.activeProvider}`),
        !e.activeProvider)
            throw new Error("SDK state invalid -- undefined provider");
        const n = /^0x([0-9A-Fa-f]{2})*$/u.test(t) ? t : function(r) {
            let i;
            if (J !== void 0)
                i = J.from(r, "utf8").toString("hex");
            else if (typeof TextEncoder < "u") {
                const o = new TextEncoder().encode(r);
                i = Array.from(o).map(c => c.toString(16).padStart(2, "0")).join("")
            } else {
                if (typeof We != "object" || !("Buffer"in We))
                    throw new Error("Unable to convert string to hex: No available method.");
                i = We.Buffer.from(r, "utf8").toString("hex")
            }
            return `0x${i}`
        }(t);
        return e.activeProvider.request({
            method: ue.METAMASK_CONNECTWITH,
            params: [{
                method: ue.PERSONAL_SIGN,
                params: [n]
            }]
        })
    })
}
function al(e) {
    var t, n;
    return X(this, void 0, void 0, function*() {
        G("[MetaMaskSDK: connectWithExtensionProvider()] ", e),
        e.sdkProvider = e.activeProvider,
        e.activeProvider = window.extension,
        window.ethereum = window.extension;
        try {
            const r = yield(t = window.extension) === null || t === void 0 ? void 0 : t.request({
                method: "eth_requestAccounts"
            });
            G(`[MetaMaskSDK: connectWithExtensionProvider()] accounts=${r}`)
        } catch (r) {
            return void console.warn("[MetaMaskSDK: connectWithExtensionProvider()] can't request accounts error", r)
        }
        localStorage.setItem(Wi, "extension"),
        e.extensionActive = !0,
        e.emit(Je.ProviderUpdate, Pt.EXTENSION),
        e.options.enableAnalytics && ((n = e.analytics) === null || n === void 0 || n.send({
            event: Ae.SDK_USE_EXTENSION
        }))
    })
}
function Gi(e) {
    let t;
    if (J !== void 0)
        t = J.from(e, "utf8").toString("base64");
    else if (typeof btoa == "function")
        t = btoa(encodeURIComponent(e).replace(/%([0-9A-F]{2})/gu, (n, r) => String.fromCharCode(parseInt(r, 16))));
    else {
        if (typeof We != "object" || !("Buffer"in We))
            throw new Error("Unable to base64 encode: No available method.");
        t = We.Buffer.from(e, "utf8").toString("base64")
    }
    return t
}
function W1(e, t, n, r) {
    var i, o, c, s, a, l, u, d, f, h, g, m, w, p, k, C, R, N, U, W;
    return X(this, void 0, void 0, function*() {
        const V = (i = e.state.remote) === null || i === void 0 ? void 0 : i.isReady()
          , H = (o = e.state.remote) === null || o === void 0 ? void 0 : o.isConnected()
          , K = (c = e.state.remote) === null || c === void 0 ? void 0 : c.isPaused()
          , Z = bt.getProvider()
          , j = (s = e.state.remote) === null || s === void 0 ? void 0 : s.getChannelId()
          , D = (a = e.state.remote) === null || a === void 0 ? void 0 : a.isAuthorized()
          , {deeplinkProtocol: T} = e.state
          , {method: _, data: P, triggeredInstaller: $} = (A => {
            var b, v, S, x;
            let L;
            J.isBuffer(A) ? (L = A.toJSON(),
            L._isBuffer = !0) : L = A;
            const I = (b = L?.data) === null || b === void 0 ? void 0 : b.method;
            let B = !1;
            return typeof ((v = L?.data) === null || v === void 0 ? void 0 : v.params) == "object" && ((x = (S = L?.data) === null || S === void 0 ? void 0 : S.params) === null || x === void 0 ? void 0 : x.__triggeredInstaller) === !0 && (B = !0,
            L.data.params = L.data.params.wrappedParams),
            {
                method: I,
                data: L,
                triggeredInstaller: B
            }
        }
        )(t);
        if (G(`[RCPMS: write()] method='${_}' isRemoteReady=${V} channelId=${j} isSocketConnected=${H} isRemotePaused=${K} providerConnected=${Z.isConnected()}`, t),
        !j)
            return _ !== ue.METAMASK_GETPROVIDERSTATE && G(`[RCPMS: write()] ${_} --> channelId is undefined`),
            r(new Error("disconnected"));
        G(`[RCPMS: write()] remote.isPaused()=${(l = e.state.remote) === null || l === void 0 ? void 0 : l.isPaused()} authorized=${D} ready=${V} socketConnected=${H}`, t);
        const y = (u = e.state.platformManager) === null || u === void 0 ? void 0 : u.isSecure()
          , E = (f = (d = e.state.platformManager) === null || d === void 0 ? void 0 : d.isMobileWeb()) !== null && f !== void 0 && f
          , M = (g = (h = e.state.remote) === null || h === void 0 ? void 0 : h.hasDeeplinkProtocol()) !== null && g !== void 0 && g && E && D;
        try {
            if (!$) {
                const v = JSON.stringify(P?.data);
                if (v.length > z1)
                    return r(new Error(`Message size ${v.length} exceeds maximum allowed size of 1000000 bytes`));
                (m = e.state.remote) === null || m === void 0 || m.sendMessage(P?.data).then( () => {
                    G(`[RCPMS: _write()] ${_} sent successfully`)
                }
                ).catch(S => {
                    G("[RCPMS: _write()] error sending message", S)
                }
                )
            }
            if (!y)
                return G(`[RCPMS: _write()] unsecure platform for method ${_} -- return callback`),
                r();
            if ($)
                return G("[RCPMS: _write()] prevent deeplink -- installation completed separately."),
                r();
            const A = (k = (p = (w = e.state.remote) === null || w === void 0 ? void 0 : w.getKeyInfo()) === null || p === void 0 ? void 0 : p.ecies.public) !== null && k !== void 0 ? k : "";
            let b = encodeURI(`channelId=${j}&pubkey=${A}&comm=socket&t=d&v=2`);
            if (M) {
                const v = JSON.stringify(P?.data)
                  , S = (C = e.state.remote) === null || C === void 0 ? void 0 : C.encrypt(v);
                if (!S)
                    return G("[RCPMS: _write()] error encrypting message"),
                    r(new Error("RemoteCommunicationPostMessageStream - disconnected"));
                b += `&scheme=${T}&rpc=${Gi(S)}`
            }
            if (!(!((R = e.state.platformManager) === null || R === void 0) && R.isMetaMaskInstalled()))
                return G("[RCPMS: _write()] prevent deeplink until installation is completed."),
                r();
            Vi[_] ? (G(`[RCPMS: _write()] redirect link for '${_}' socketConnected=${H} connect?${b}`),
            (N = e.state.platformManager) === null || N === void 0 || N.openDeeplink(`${Pr}?${b}`, `${Or}?${b}`, "_self")) : !((U = e.state.remote) === null || U === void 0) && U.isPaused() ? (G(`[RCPMS: _write()] MM is PAUSED! deeplink with connect! targetMethod=${_}`),
            (W = e.state.platformManager) === null || W === void 0 || W.openDeeplink(`${Pr}?redirect=true&${b}`, `${Or}?redirect=true&${b}`, "_self")) : G(`[RCPMS: _write()] method ${_} doesn't need redirect.`)
        } catch (A) {
            return G("[RCPMS: _write()] error sending message", A),
            r(new Error("RemoteCommunicationPostMessageStream - disconnected"))
        }
        return r()
    })
}
class G1 extends Qn.Duplex {
    constructor({name: t, remote: n, deeplinkProtocol: r, platformManager: i}) {
        super({
            objectMode: !0
        }),
        this.state = {
            _name: null,
            remote: null,
            deeplinkProtocol: !1,
            platformManager: null
        },
        this.state._name = t,
        this.state.remote = n,
        this.state.deeplinkProtocol = r,
        this.state.platformManager = i,
        this._onMessage = this._onMessage.bind(this),
        this.state.remote.on(te.MESSAGE, this._onMessage)
    }
    _write(t, n, r) {
        return X(this, void 0, void 0, function*() {
            return W1(this, t, 0, r)
        })
    }
    _read() {}
    _onMessage(t) {
        return function(n, r) {
            try {
                if (G("[RCPMS: onMessage()] message", r),
                !r || typeof r != "object" || typeof r?.data != "object")
                    return;
                if (!r?.name)
                    return void G("[RCPMS: onMessage()] ignore message without name", r);
                if (r?.name !== Rr.PROVIDER)
                    return void G(`[RCPMS: onMessage()] ignore message with wrong name message=${r}`);
                if (J.isBuffer(r)) {
                    const i = J.from(r);
                    n.push(i)
                } else
                    n.push(r)
            } catch (i) {
                G(`[RCPMS: onMessage()] ignore message error err=${i}`)
            }
        }(this, t)
    }
    start() {}
}
let cl = 1;
const uf = e => new Promise(t => {
    setTimeout( () => {
        t(!0)
    }
    , e)
}
)
  , Z1 = ({checkInstallationOnAllCalls: e=!1, communicationLayerPreference: t, injectProvider: n, shouldShimWeb3: r, platformManager: i, installer: o, sdk: c, remoteConnection: s, debug: a}) => X(void 0, void 0, void 0, function*() {
    var l, u;
    const d = ( ({name: K, remoteConnection: Z}) => {
        if (!Z || !Z?.getConnector())
            throw new Error("Missing remote connection parameter");
        return new G1({
            name: K,
            remote: Z?.getConnector(),
            deeplinkProtocol: Z?.state.deeplinkProtocol,
            platformManager: Z?.getPlatformManager()
        })
    }
    )({
        name: Rr.INPAGE,
        target: Rr.CONTENT_SCRIPT,
        remoteConnection: s
    })
      , f = i.getPlatformType()
      , h = c.options.dappMetadata
      , g = `Sdk/Javascript SdkVersion/${Rn.version} Platform/${f} dApp/${(l = h.url) !== null && l !== void 0 ? l : h.name} dAppTitle/${h.name}`;
    let m = null
      , w = null;
    const p = (u = c.options.storage) === null || u === void 0 ? void 0 : u.storageManager;
    if (p) {
        try {
            const K = yield p.getCachedAccounts();
            K.length > 0 && (m = K[0])
        } catch (K) {
            console.error(`[initializeMobileProvider] failed to get cached addresses: ${K}`)
        }
        try {
            const K = yield p.getCachedChainId();
            K && (w = K)
        } catch (K) {
            console.error(`[initializeMobileProvider] failed to parse cached chainId: ${K}`)
        }
    }
    G(`[initializeMobileProvider] cachedAccountAddress: ${m}, cachedChainId: ${w}`);
    const k = !(!n || f === Ue.NonBrowser || f === Ue.ReactNative)
      , C = bt.init({
        shouldSetOnWindow: k,
        connectionStream: d,
        shouldShimWeb3: r,
        sdkInstance: c
    });
    let R = !1;
    const N = K => {
        R = K
    }
      , U = () => R
      , W = (K, Z, j, D) => X(void 0, void 0, void 0, function*() {
        var T, _, P, $, y, E, M, A, b;
        const v = bt.getProvider();
        if (R) {
            v.emit("display_uri", s?.state.qrcodeLink || ""),
            s?.showActiveModal();
            let Q = U();
            for (; Q; ) {
                const ne = U()
                  , se = s?.isAuthorized();
                Q = ne && !se,
                G(`[initializeMobileProvider: sendRequest()] waiting for initialization to complete - initializing: ${ne} authorized: ${se}`),
                yield uf(1e3)
            }
            return G("[initializeMobileProvider: sendRequest()] initial method completed -- prevent installation and call provider"),
            j(...Z)
        }
        const S = i.isMetaMaskInstalled()
          , x = s?.isConnected();
        let L = null
          , I = null
          , B = null;
        if (L = (T = v.getSelectedAddress()) !== null && T !== void 0 ? T : m,
        B = v.getChainId() || w,
        L && p && L !== m && p.persistAccounts([L]).catch(Q => {
            console.error(`[initializeMobileProvider] failed to persist account: ${Q}`)
        }
        ),
        B && (w = B,
        p && p.persistChainId(B).catch(Q => {
            console.error(`[initializeMobileProvider] failed to persist chainId: ${Q}`)
        }
        )),
        G("[initializeMobileProvider: sendRequest()]", {
            selectedAddress: L,
            chainId: B
        }),
        D && G(`[initializeMobileProvider: sendRequest()] method=${K} ongoing=${R} selectedAddress=${L} isInstalled=${S} checkInstallationOnAllCalls=${e} socketConnected=${x}`),
        L && K.toLowerCase() === ue.ETH_ACCOUNTS.toLowerCase())
            return [L];
        if (B && K.toLowerCase() === ue.ETH_CHAINID.toLowerCase())
            return B;
        const F = [ue.ETH_REQUESTACCOUNTS, ue.WALLET_REQUESTPERMISSIONS, ue.METAMASK_CONNECTSIGN, ue.METAMASK_CONNECTWITH]
          , z = !Vi[K]
          , Y = (_ = c.options.readonlyRPCMap) === null || _ === void 0 ? void 0 : _[B];
        if (Y && z)
            try {
                const Q = (P = Z?.[0]) === null || P === void 0 ? void 0 : P.params
                  , ne = yield( ({rpcEndpoint: se, method: le, sdkInfo: re, params: ie}) => X(void 0, void 0, void 0, function*() {
                    const ce = JSON.stringify({
                        jsonrpc: "2.0",
                        method: le,
                        params: ie,
                        id: (cl += 1,
                        cl)
                    })
                      , ae = {
                        Accept: "application/json",
                        "Content-Type": "application/json"
                    };
                    let ye;
                    se.includes("infura") && (ae["Metamask-Sdk-Info"] = re);
                    try {
                        ye = yield Bl(se, {
                            method: "POST",
                            headers: ae,
                            body: ce
                        })
                    } catch (ge) {
                        throw ge instanceof Error ? new Error(`Failed to fetch from RPC: ${ge.message}`) : new Error(`Failed to fetch from RPC: ${ge}`)
                    }
                    if (!ye.ok)
                        throw new Error(`Server responded with a status of ${ye.status}`);
                    return (yield ye.json()).result
                }))({
                    rpcEndpoint: Y,
                    sdkInfo: g,
                    method: K,
                    params: Q || []
                });
                return D && G(`initializeProvider::ReadOnlyRPCResponse ${ne}`),
                ne
            } catch (Q) {
                console.warn(`[initializeMobileProvider: sendRequest()] method=${K} readOnlyRPCRequest failed:`, Q)
            }
        if ((!S || S && !x) && K !== ue.METAMASK_GETPROVIDERSTATE) {
            const Q = (($ = Z?.[0]) === null || $ === void 0 ? void 0 : $.params) || [];
            if (F.indexOf(K) !== -1 || e) {
                N(!0);
                const ne = K === ue.METAMASK_CONNECTWITH
                  , se = `${Date.now()}`;
                try {
                    yield o.start({
                        wait: !1,
                        connectWith: ne ? {
                            method: K,
                            id: se,
                            params: Q
                        } : void 0
                    }),
                    yield new Promise( (le, re) => {
                        s?.isAuthorized() && (G("[initializeMobileProvider: sendRequest()] already authorized"),
                        le(!0)),
                        s?.getConnector().once(te.AUTHORIZED, () => {
                            le(!0)
                        }
                        ),
                        c.once(te.PROVIDER_UPDATE, ie => {
                            G(`[initializeMobileProvider: sendRequest()] PROVIDER_UPDATE --- remote provider request interupted type=${ie}`),
                            ie === Pt.EXTENSION ? re(te.PROVIDER_UPDATE) : re(new Error("Connection Terminated"))
                        }
                        )
                    }
                    )
                } catch (le) {
                    if (Pt.EXTENSION === le) {
                        if (G(`[initializeMobileProvider: sendRequest()] extension provider detect: re-create ${K} on the active provider`),
                        K.toLowerCase() === ue.METAMASK_CONNECTSIGN.toLowerCase()) {
                            const re = yield(y = c.getProvider()) === null || y === void 0 ? void 0 : y.request({
                                method: ue.ETH_REQUESTACCOUNTS,
                                params: []
                            });
                            if (!re.length)
                                throw new Error("SDK state invalid -- undefined accounts");
                            const ie = yield(E = c.getProvider()) === null || E === void 0 ? void 0 : E.request({
                                method: ue.PERSONAL_SIGN,
                                params: [Q[0], re[0]]
                            });
                            return c.emit(Je.ConnectWithResponse, ie),
                            ie
                        }
                        if (K.toLowerCase() === ue.METAMASK_CONNECTWITH.toLowerCase()) {
                            const [re] = Q
                              , ie = yield( ({method: ce, sdk: ae, params: ye}) => X(void 0, void 0, void 0, function*() {
                                var ge, de, me, ve;
                                if (!ae.isExtensionActive())
                                    throw new Error("SDK state invalid -- extension is not active");
                                G("[MetaMaskProvider: extensionConnectWithOverwrite()] Overwriting request method", ce, ye);
                                const Le = yield(ge = ae.getProvider()) === null || ge === void 0 ? void 0 : ge.request({
                                    method: ue.ETH_REQUESTACCOUNTS,
                                    params: []
                                });
                                if (!Le.length)
                                    throw new Error("SDK state invalid -- undefined accounts");
                                if (ce?.toLowerCase() === ue.PERSONAL_SIGN.toLowerCase()) {
                                    const st = {
                                        method: ce,
                                        params: [ye[0], Le[0]]
                                    };
                                    return yield(de = ae.getProvider()) === null || de === void 0 ? void 0 : de.request(st)
                                }
                                if (ce?.toLowerCase() === ue.ETH_SENDTRANSACTION.toLowerCase()) {
                                    const st = {
                                        method: ce,
                                        params: [Object.assign(Object.assign({}, ye[0]), {
                                            from: Le[0]
                                        })]
                                    };
                                    return yield(me = ae.getProvider()) === null || me === void 0 ? void 0 : me.request(st)
                                }
                                return lf.includes(ce.toLowerCase()) ? (console.warn(`MetaMaskSDK connectWith method=${ce} -- not handled by the extension -- call separately`),
                                Le) : yield(ve = ae.getProvider()) === null || ve === void 0 ? void 0 : ve.request({
                                    method: ce,
                                    params: ye
                                })
                            }))({
                                method: re.method,
                                sdk: c,
                                params: re.params
                            });
                            return c.emit(Je.ConnectWithResponse, ie),
                            ie
                        }
                        return G(`[initializeMobileProvider: sendRequest()] sending '${K}' on active provider`, Q),
                        yield(M = c.getProvider()) === null || M === void 0 ? void 0 : M.request({
                            method: K,
                            params: Q
                        })
                    }
                    throw le === te.REJECTED ? (s?.closeModal(),
                    (A = c.getProvider()) === null || A === void 0 || A.handleDisconnect({
                        terminate: !1
                    }),
                    Object.assign(new Error("User rejected connection"), {
                        code: 4001
                    })) : (G(`[initializeMobileProvider: sendRequest()] failed to start installer: ${le}`),
                    le)
                } finally {
                    N(!1)
                }
                if (K === ue.ETH_REQUESTACCOUNTS)
                    return I = yield new Promise(le => {
                        const re = setInterval( () => {
                            const {accounts: ie} = v.getState();
                            ie && (clearInterval(re),
                            le(ie))
                        }
                        , 100)
                    }
                    ),
                    G(`[initializeMobileProvider: sendRequest()] selectedAddress: ${L} --- SKIP rpc call`),
                    I;
                if (K === ue.METAMASK_CONNECTWITH)
                    try {
                        let le = 0;
                        const re = 5
                          , ie = ({resolve: ge, reject: de}) => {
                            le += 1;
                            const me = s?.getConnector().getRPCMethodTracker()
                              , ve = me?.[se];
                            return G(`TRACKER: update method ${se}`, ve),
                            ve?.result ? (G("[initializeMobileProvider: sendRequest()] found result", ve.result),
                            c.emit(Je.ConnectWithResponse, ve.result),
                            void ge(ve.result)) : ve?.error ? (G("[initializeMobileProvider: sendRequest()] found error", ve.error),
                            void de(ve.error)) : le >= re ? (G("[initializeMobileProvider: sendRequest()] max message count reached without result"),
                            void de(new Error("Max message count reached without result"))) : void G("[initializeMobileProvider: sendRequest()] not found yet, need to wait for next update")
                        }
                        ;
                        let ce, ae;
                        const ye = yield new Promise( (ge, de) => {
                            const me = s?.getConnector().getRPCMethodTracker();
                            G(`TRACKER: method ${se}`, me),
                            me?.[se].result ? (G("[initializeMobileProvider: sendRequest()] found result", me?.[se].result),
                            ge(me?.[se].result)) : me?.[se].error && (G("[initializeMobileProvider: sendRequest()] found error", me?.[se].error),
                            de(me?.[se].error)),
                            ae = () => ie({
                                resolve: ge,
                                reject: de
                            }),
                            ce = s?.getConnector().on(te.RPC_UPDATE, ae)
                        }
                        );
                        return ae && ce?.off(te.RPC_UPDATE, ae),
                        G("TRACKER: result", ye),
                        ye
                    } catch (le) {
                        throw G("[initializeMobileProvider: sendRequest()] error:", le),
                        le
                    }
                return Z[0] && typeof Z[0] == "object" && (Z[0].params = {
                    __triggeredInstaller: !0,
                    wrappedParams: Z[0].params
                }),
                j(...Z)
            }
            if (i.isSecure() && Vi[K])
                return j(...Z);
            if (c.isExtensionActive())
                return G(`[initializeMobileProvider: sendRequest()] EXTENSION active - redirect request '${K}' to it`, Z, Q),
                yield(b = c.getProvider()) === null || b === void 0 ? void 0 : b.request({
                    method: K,
                    params: Q
                });
            throw G(`[initializeMobileProvider: sendRequest()] method=${K} --- skip --- not connected/installed`),
            new Error("MetaMask is not connected/installed, please call eth_requestAccounts to connect first.")
        }
        try {
            const Q = yield j(...Z);
            if (G(`[initializeMobileProvider: sendRequest()] method=${K} rpcResponse`, Q),
            K === ue.WALLET_REQUESTPERMISSIONS) {
                const ne = Q.reduce( (se, le) => {
                    var re;
                    if (le.parentCapability === "eth_accounts") {
                        const ie = (re = le.caveats.find(ce => ce.type === "restrictReturnedAccounts")) === null || re === void 0 ? void 0 : re.value;
                        ie && se.push(...ie)
                    }
                    return se
                }
                , []);
                G("[initializeMobileProvider: sendRequest()] accountsToPersist:", ne),
                ne.length > 0 && (v.handleAccountsChanged(ne, !1),
                p?.persistAccounts(ne))
            }
            return Q
        } catch (Q) {
            throw console.error("[initializeMobileProvider: sendRequest()] error:", Q),
            Q
        }
    })
      , {request: V} = C;
    C.request = (...K) => X(void 0, void 0, void 0, function*() {
        return W(K?.[0].method, K, V, a)
    });
    const {send: H} = C;
    return C.send = (...K) => X(void 0, void 0, void 0, function*() {
        return W(K?.[0], K, H, a)
    }),
    G("[initializeMobileProvider: sendRequest()] metamaskStream.start()"),
    d.start(),
    C
});
function Y1(e) {
    var t, n, r, i;
    return X(this, void 0, void 0, function*() {
        const {options: o} = e
          , c = {
            communicationLayerPreference: (t = o.communicationLayerPreference) !== null && t !== void 0 ? t : xn.SOCKET,
            platformManager: e.platformManager,
            sdk: e,
            checkInstallationOnAllCalls: o.checkInstallationOnAllCalls,
            injectProvider: (n = o.injectProvider) === null || n === void 0 || n,
            shouldShimWeb3: (r = o.shouldShimWeb3) === null || r === void 0 || r,
            extensionOnly: (i = o.extensionOnly) === null || i === void 0 || i,
            installer: e.installer,
            remoteConnection: e.remoteConnection,
            debug: e.debug
        }
          , s = yield Z1(c);
        e.activeProvider = s,
        function(a) {
            var l, u, d, f;
            (u = (l = a.remoteConnection) === null || l === void 0 ? void 0 : l.getConnector()) === null || u === void 0 || u.on(Je.ConnectionStatus, h => {
                a.emit(Je.ConnectionStatus, h)
            }
            ),
            (f = (d = a.remoteConnection) === null || d === void 0 ? void 0 : d.getConnector()) === null || f === void 0 || f.on(Je.ServiceStatus, h => {
                a.emit(Je.ServiceStatus, h)
            }
            )
        }(e)
    })
}
const J1 = "sdk";
class X1 {
    constructor({serverUrl: t, enabled: n, originatorInfo: r}) {
        this.serverURL = Yn,
        this.serverURL = t,
        this.originatorInfo = r,
        this.enabled = n == null || n
    }
    send({event: t, params: n}) {
        if (!this.enabled)
            return;
        const r = Object.assign(Object.assign({
            id: J1,
            event: t,
            sdkVersion: Rn.version
        }, this.originatorInfo), {
            params: n
        });
        G(`[Analytics: send()] event: ${t}`, r),
        qt(r, this.serverURL).catch(i => {
            G(`[Analytics: send()] error: ${i}`)
        }
        )
    }
}
const Q1 = () => {
    if (typeof document > "u")
        return;
    let e;
    const t = document.getElementsByTagName("link");
    for (let n = 0; n < t.length; n++)
        t[n].getAttribute("rel") !== "icon" && t[n].getAttribute("rel") !== "shortcut icon" || (e = t[n].getAttribute("href"));
    return e
}
  , ep = 163400;
function ll(e) {
    var t, n, r;
    const {dappMetadata: i} = e
      , o = function({url: u, name: d}) {
        var f;
        const h = u + d
          , g = Gi(h);
        if (!localStorage)
            return "";
        let m = (f = localStorage.getItem(g)) !== null && f !== void 0 ? f : "";
        if (!m) {
            m = Rs();
            try {
                localStorage.setItem(g, m)
            } catch {
                return ""
            }
        }
        return m
    }({
        url: (t = i?.url) !== null && t !== void 0 ? t : "no_url",
        name: (n = i?.name) !== null && n !== void 0 ? n : "no_name"
    })
      , c = (r = e.platformManager) === null || r === void 0 ? void 0 : r.getPlatformType()
      , s = c === Ue.DesktopWeb
      , a = c === Ue.MetaMaskMobileWebview;
    let l = "N/A";
    return s ? l = "extension" : a && (l = "mobile"),
    {
        id: o,
        from: l
    }
}
const df = ({provider: e, sdkInstance: t}) => {
    if ("state"in e)
        throw new Error("INVALID EXTENSION PROVIDER");
    return new Proxy(e,{
        get: (n, r) => r === "request" ? function(i) {
            var o, c;
            return X(this, void 0, void 0, function*() {
                G("[wrapExtensionProvider()] Overwriting request method", i);
                const {method: s, params: a} = i
                  , l = F1.includes(s.toLowerCase())
                  , {id: u, from: d} = ll(t);
                if (l && ((o = t.analytics) === null || o === void 0 || o.send({
                    event: Ae.SDK_RPC_REQUEST,
                    params: {
                        method: s,
                        from: d,
                        id: u
                    }
                })),
                s === ue.METAMASK_BATCH && Array.isArray(a))
                    return ( ({target: h, args: g, trackEvent: m, sdkInstance: w}) => X(void 0, void 0, void 0, function*() {
                        var p, k;
                        if (g.method !== "metamask_batch")
                            throw new Error("Invalid usage");
                        const C = []
                          , R = (p = g?.params) !== null && p !== void 0 ? p : [];
                        for (const W of R) {
                            const V = yield h?.request({
                                method: W.method,
                                params: W.params
                            });
                            C.push(V)
                        }
                        const {id: N, from: U} = ll(w);
                        return m && ((k = w.analytics) === null || k === void 0 || k.send({
                            event: Ae.SDK_RPC_REQUEST_DONE,
                            params: {
                                method: g.method,
                                from: U,
                                id: N
                            }
                        })),
                        C
                    }))({
                        target: n,
                        args: i,
                        trackEvent: l,
                        sdkInstance: t
                    });
                if (s.toLowerCase() === ue.METAMASK_CONNECTSIGN.toLowerCase() && Array.isArray(a))
                    return ( ({target: h, params: g}) => X(void 0, void 0, void 0, function*() {
                        const m = yield h.request({
                            method: ue.ETH_REQUESTACCOUNTS,
                            params: []
                        });
                        if (!m.length)
                            throw new Error("SDK state invalid -- undefined accounts");
                        return yield h.request({
                            method: ue.PERSONAL_SIGN,
                            params: [g[0], m[0]]
                        })
                    }))({
                        target: n,
                        params: a
                    });
                if (s.toLowerCase() === ue.METAMASK_CONNECTWITH.toLowerCase() && Array.isArray(a))
                    return ( ({target: h, params: g}) => X(void 0, void 0, void 0, function*() {
                        const [m] = g
                          , w = m.method
                          , p = m.params
                          , k = yield h.request({
                            method: ue.ETH_REQUESTACCOUNTS,
                            params: []
                        });
                        if (!k.length)
                            throw new Error("SDK state invalid -- undefined accounts");
                        return w?.toLowerCase() === ue.PERSONAL_SIGN.toLowerCase() ? yield h.request({
                            method: w,
                            params: [p[0], k[0]]
                        }) : w?.toLowerCase() === ue.ETH_SENDTRANSACTION.toLowerCase() ? yield h.request({
                            method: w,
                            params: [Object.assign(Object.assign({}, p[0]), {
                                from: k[0]
                            })]
                        }) : lf.includes(w.toLowerCase()) ? (console.warn(`MetaMaskSDK connectWith method=${w} -- not handled by the extension -- call separately`),
                        k) : yield h.request({
                            method: w,
                            params: p
                        })
                    }))({
                        target: n,
                        params: a
                    });
                let f;
                try {
                    return f = yield n.request(i),
                    f
                } finally {
                    l && ((c = t.analytics) === null || c === void 0 || c.send({
                        event: Ae.SDK_RPC_REQUEST_DONE,
                        params: {
                            method: s,
                            from: d,
                            id: u
                        }
                    }))
                }
            })
        }
        : r === "getChainId" ? function() {
            return e.chainId
        }
        : r === "getNetworkVersion" ? function() {
            return e.networkVersion
        }
        : r === "getSelectedAddress" ? function() {
            return e.selectedAddress
        }
        : r === "isConnected" ? function() {
            return e._state.isConnected
        }
        : n[r]
    })
}
;
var Zi;
function tp({mustBeMetaMask: e, sdkInstance: t}) {
    return X(this, void 0, void 0, function*() {
        if (typeof window > "u")
            throw new Error("window not available");
        try {
            const n = yield new Promise( (r, i) => {
                const o = setTimeout( () => {
                    i(new Error("eip6963RequestProvider timed out"))
                }
                , 500);
                window.addEventListener(Zi.Announce, c => {
                    const s = c
                      , {detail: {info: a, provider: l}={}} = s
                      , {name: u, rdns: d, uuid: f} = a ?? {};
                    H1.test(f) && u.startsWith(sl.NAME) && sl.RDNS.includes(d) && (clearTimeout(o),
                    r(l))
                }
                ),
                window.dispatchEvent(new Event(Zi.Request))
            }
            );
            return df({
                provider: n,
                sdkInstance: t
            })
        } catch {
            throw new Error("Provider not found")
        }
    })
}
(function(e) {
    e.Announce = "eip6963:announceProvider",
    e.Request = "eip6963:requestProvider"
}
)(Zi || (Zi = {}));
const np = e => X(void 0, void 0, void 0, function*() {
    const {options: t} = e
      , {infuraAPIKey: n} = t;
    if (!n)
        return;
    const r = {
        "0x1": `https://mainnet.infura.io/v3/${n}`,
        "0x5": `https://goerli.infura.io/v3/${n}`,
        "0xaa36a7": `https://sepolia.infura.io/v3/${n}`,
        "0xe708": `https://linea-mainnet.infura.io/v3/${n}`,
        "0xe704": `https://linea-goerli.infura.io/v3/${n}`,
        "0x89": `https://polygon-mainnet.infura.io/v3/${n}`,
        "0x13881": `https://polygon-mumbai.infura.io/v3/${n}`,
        "0x45": `https://optimism-mainnet.infura.io/v3/${n}`,
        "0x1a4": `https://optimism-goerli.infura.io/v3/${n}`,
        "0xa4b1": `https://arbitrum-mainnet.infura.io/v3/${n}`,
        "0x66eed": `https://arbitrum-goerli.infura.io/v3/${n}`,
        "0x2a15c308d": `https://palm-mainnet.infura.io/v3/${n}`,
        "0x2a15c3083": `https://palm-testnet.infura.io/v3/${n}`,
        "0xa86a": `https://avalanche-mainnet.infura.io/v3/${n}`,
        "0xa869": `https://avalanche-fuji.infura.io/v3/${n}`,
        "0x4e454152": `https://aurora-mainnet.infura.io/v3/${n}`,
        "0x4e454153": `https://aurora-testnet.infura.io/v3/${n}`,
        "0x534e5f4d41494e": `https://starknet-mainnet.infura.io/v3/${n}`,
        "0x534e5f474f45524c49": `https://starknet-goerli.infura.io/v3/${n}`,
        "0x534e5f474f45524c4932": `https://starknet-goerli2.infura.io/v3/${n}`,
        "0xa4ec": `https://celo-mainnet.infura.io/v3/${n}`,
        "0xaef3": `https://celo-alfajores.infura.io/v3/${n}`
    };
    e.options.readonlyRPCMap ? e.options.readonlyRPCMap = Object.assign(Object.assign({}, e.options.readonlyRPCMap), r) : e.options.readonlyRPCMap = r
})
  , rp = e => X(void 0, void 0, void 0, function*() {
    const {options: t} = e
      , {readonlyRPCMap: n} = t;
    if (n)
        try {
            G("[MetaMaskSDK: setupReadOnlyRPCProviders()] Setting up Readonly RPC Providers", n),
            e.setReadOnlyRPCCalls(!0)
        } catch {
            throw new Error("Invalid Infura Settings")
        }
});
function ip(e, t, n, r) {
    return new (n || (n = Promise))(function(i, o) {
        function c(l) {
            try {
                a(r.next(l))
            } catch (u) {
                o(u)
            }
        }
        function s(l) {
            try {
                a(r.throw(l))
            } catch (u) {
                o(u)
            }
        }
        function a(l) {
            var u;
            l.done ? i(l.value) : (u = l.value,
            u instanceof n ? u : new n(function(d) {
                d(u)
            }
            )).then(c, s)
        }
        a((r = r.apply(e, [])).next())
    }
    )
}
function op(e, t) {
    var n, r, i, o, c = {
        label: 0,
        sent: function() {
            if (1 & i[0])
                throw i[1];
            return i[1]
        },
        trys: [],
        ops: []
    };
    return o = {
        next: s(0),
        throw: s(1),
        return: s(2)
    },
    typeof Symbol == "function" && (o[Symbol.iterator] = function() {
        return this
    }
    ),
    o;
    function s(a) {
        return function(l) {
            return function(u) {
                if (n)
                    throw new TypeError("Generator is already executing.");
                for (; c; )
                    try {
                        if (n = 1,
                        r && (i = 2 & u[0] ? r.return : u[0] ? r.throw || ((i = r.return) && i.call(r),
                        0) : r.next) && !(i = i.call(r, u[1])).done)
                            return i;
                        switch (r = 0,
                        i && (u = [2 & u[0], i.value]),
                        u[0]) {
                        case 0:
                        case 1:
                            i = u;
                            break;
                        case 4:
                            return c.label++,
                            {
                                value: u[1],
                                done: !1
                            };
                        case 5:
                            c.label++,
                            r = u[1],
                            u = [0];
                            continue;
                        case 7:
                            u = c.ops.pop(),
                            c.trys.pop();
                            continue;
                        default:
                            if (i = c.trys,
                            !((i = i.length > 0 && i[i.length - 1]) || u[0] !== 6 && u[0] !== 2)) {
                                c = 0;
                                continue
                            }
                            if (u[0] === 3 && (!i || u[1] > i[0] && u[1] < i[3])) {
                                c.label = u[1];
                                break
                            }
                            if (u[0] === 6 && c.label < i[1]) {
                                c.label = i[1],
                                i = u;
                                break
                            }
                            if (i && c.label < i[2]) {
                                c.label = i[2],
                                c.ops.push(u);
                                break
                            }
                            i[2] && c.ops.pop(),
                            c.trys.pop();
                            continue
                        }
                        u = t.call(e, c)
                    } catch (d) {
                        u = [6, d],
                        r = 0
                    } finally {
                        n = i = 0
                    }
                if (5 & u[0])
                    throw u[1];
                return {
                    value: u[0] ? u[1] : void 0,
                    done: !0
                }
            }([a, l])
        }
    }
}
var ul = "INSTALLED"
  , dl = "NOT_INSTALLED"
  , fl = "REGISTERED"
  , hl = "REGISTERING"
  , pl = "RELOADING"
  , gl = {
    CHROME: "https://chrome.google.com/webstore/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn",
    FIREFOX: "https://addons.mozilla.org/firefox/addon/ether-metamask/",
    DEFAULT: "https://metamask.io"
}
  , si = "REGISTRATION_IN_PROGRESS"
  , ml = "FORWARDER_ID"
  , sp = function() {
    function e(t) {
        var n = t === void 0 ? {} : t
          , r = n.forwarderOrigin
          , i = r === void 0 ? "https://fwd.metamask.io" : r
          , o = n.forwarderMode
          , c = o === void 0 ? e.FORWARDER_MODE.INJECT : o;
        this.forwarderOrigin = i,
        this.forwarderMode = c,
        this.state = e.isMetaMaskInstalled() ? ul : dl;
        var s = e._detectBrowser();
        this.downloadUrl = s ? gl[s] : gl.DEFAULT,
        this._onMessage = this._onMessage.bind(this),
        this._onMessageFromForwarder = this._onMessageFromForwarder.bind(this),
        this._openForwarder = this._openForwarder.bind(this),
        this._openDownloadPage = this._openDownloadPage.bind(this),
        this.startOnboarding = this.startOnboarding.bind(this),
        this.stopOnboarding = this.stopOnboarding.bind(this),
        window.addEventListener("message", this._onMessage),
        c === e.FORWARDER_MODE.INJECT && sessionStorage.getItem(si) === "true" && e._injectForwarder(this.forwarderOrigin)
    }
    return e.prototype._onMessage = function(t) {
        if (t.origin === this.forwarderOrigin)
            return t.data.type === "metamask:reload" ? this._onMessageFromForwarder(t) : void console.debug("Unknown message from '" + t.origin + "' with data " + JSON.stringify(t.data))
    }
    ,
    e.prototype._onMessageUnknownStateError = function(t) {
        throw new Error("Unknown state: '" + t + "'")
    }
    ,
    e.prototype._onMessageFromForwarder = function(t) {
        return ip(this, 0, void 0, function() {
            return op(this, function(n) {
                switch (n.label) {
                case 0:
                    switch (this.state) {
                    case pl:
                        return [3, 1];
                    case dl:
                        return [3, 2];
                    case ul:
                        return [3, 3];
                    case hl:
                        return [3, 5];
                    case fl:
                        return [3, 6]
                    }
                    return [3, 7];
                case 1:
                    return console.debug("Ignoring message while reloading"),
                    [3, 8];
                case 2:
                    return console.debug("Reloading now to register with MetaMask"),
                    this.state = pl,
                    location.reload(),
                    [3, 8];
                case 3:
                    return console.debug("Registering with MetaMask"),
                    this.state = hl,
                    [4, e._register()];
                case 4:
                    return n.sent(),
                    this.state = fl,
                    t.source.postMessage({
                        type: "metamask:registrationCompleted"
                    }, t.origin),
                    this.stopOnboarding(),
                    [3, 8];
                case 5:
                    return console.debug("Already registering - ignoring reload message"),
                    [3, 8];
                case 6:
                    return console.debug("Already registered - ignoring reload message"),
                    [3, 8];
                case 7:
                    this._onMessageUnknownStateError(this.state),
                    n.label = 8;
                case 8:
                    return [2]
                }
            })
        })
    }
    ,
    e.prototype.startOnboarding = function() {
        sessionStorage.setItem(si, "true"),
        this._openDownloadPage(),
        this._openForwarder()
    }
    ,
    e.prototype.stopOnboarding = function() {
        sessionStorage.getItem(si) === "true" && (this.forwarderMode === e.FORWARDER_MODE.INJECT && (console.debug("Removing forwarder"),
        e._removeForwarder()),
        sessionStorage.setItem(si, "false"))
    }
    ,
    e.prototype._openForwarder = function() {
        this.forwarderMode === e.FORWARDER_MODE.OPEN_TAB ? window.open(this.forwarderOrigin, "_blank") : e._injectForwarder(this.forwarderOrigin)
    }
    ,
    e.prototype._openDownloadPage = function() {
        window.open(this.downloadUrl, "_blank")
    }
    ,
    e.isMetaMaskInstalled = function() {
        return !!(window.ethereum && window.ethereum.isMetaMask)
    }
    ,
    e._register = function() {
        return window.ethereum.request({
            method: "wallet_registerOnboarding"
        })
    }
    ,
    e._injectForwarder = function(t) {
        var n = document.body
          , r = document.createElement("iframe");
        r.setAttribute("height", "0"),
        r.setAttribute("width", "0"),
        r.setAttribute("style", "display: none;"),
        r.setAttribute("src", t),
        r.setAttribute("id", ml),
        n.insertBefore(r, n.children[0])
    }
    ,
    e._removeForwarder = function() {
        var t;
        (t = document.getElementById(ml)) === null || t === void 0 || t.remove()
    }
    ,
    e._detectBrowser = function() {
        var t = af.parse(window.navigator.userAgent);
        return t.browser.name === "Firefox" ? "FIREFOX" : ["Chrome", "Chromium"].includes(t.browser.name || "") ? "CHROME" : null
    }
    ,
    e.FORWARDER_MODE = {
        INJECT: "INJECT",
        OPEN_TAB: "OPEN_TAB"
    },
    e
}();
function ap(e, {wait: t=!1}) {
    return X(this, void 0, void 0, function*() {
        return G(`[MetamaskInstaller: startInstaller()] wait=${t}`),
        t && (yield uf(1e3)),
        yield e.checkInstallation()
    })
}
class cp {
    constructor({remote: t, preferDesktop: n, platformManager: r, debug: i=!1}) {
        this.state = {
            isInstalling: !1,
            hasInstalled: !1,
            resendRequest: null,
            preferDesktop: !1,
            platformManager: null,
            remote: null,
            debug: !1,
            connectWith: void 0
        },
        this.state.remote = t,
        this.state.preferDesktop = n,
        this.state.platformManager = r,
        this.state.debug = i
    }
    startDesktopOnboarding() {
        return function() {
            return X(this, void 0, void 0, function*() {
                G("[MetamaskInstaller: startDesktopOnboarding() starting desktop onboarding"),
                window.ethereum && (window.ethereum = void 0),
                new sp().startOnboarding()
            })
        }()
    }
    redirectToProperInstall() {
        return X(this, void 0, void 0, function*() {
            return function(t) {
                var n, r;
                return X(this, void 0, void 0, function*() {
                    const {state: i} = t
                      , o = (n = i.platformManager) === null || n === void 0 ? void 0 : n.getPlatformType();
                    if (G(`[MetamaskInstaller: redirectToProperInstall()] platform=${o}`),
                    o === Ue.MetaMaskMobileWebview)
                        return !1;
                    i.isInstalling = !0;
                    try {
                        yield(r = i.remote) === null || r === void 0 ? void 0 : r.startConnection({
                            connectWith: i.connectWith
                        }),
                        i.isInstalling = !1,
                        i.hasInstalled = !0
                    } catch (c) {
                        throw i.isInstalling = !1,
                        c
                    }
                    return !0
                })
            }(this)
        })
    }
    checkInstallation() {
        return X(this, void 0, void 0, function*() {
            return function(t) {
                var n;
                return X(this, void 0, void 0, function*() {
                    const {state: r} = t
                      , i = (n = r.platformManager) === null || n === void 0 ? void 0 : n.isMetaMaskInstalled();
                    return G(`[MetamaskInstaller: checkInstallation()] isInstalled=${i}`),
                    !!i || (yield t.redirectToProperInstall())
                })
            }(this)
        })
    }
    start({wait: t=!1, connectWith: n}) {
        return X(this, void 0, void 0, function*() {
            this.state.connectWith = n,
            G(`[MetaMaskInstaller: start()] wait=${t}`, n),
            yield ap(this, {
                wait: t
            })
        })
    }
}
class ff {
    constructor({debug: t, sdkVersion: n}) {
        this.containers = {
            install: void 0,
            pending: void 0,
            select: void 0
        },
        this.defined = {
            install: !1,
            pending: !1,
            select: !1
        },
        this.debug = t != null && t,
        this.sdkVersion = n
    }
    loadComponent(t) {
        return X(this, void 0, void 0, function*() {
            if (!this.defined[t]) {
                this.defined[t] = !0;
                try {
                    const n = yield Promise.resolve().then(function() {
                        return Up
                    });
                    console.log("loader", n),
                    n.defineCustomElements()
                } catch (n) {
                    console.error(`Failed to load ${t} modal:`, n)
                }
            }
        })
    }
    renderInstallModal(t) {
        var n;
        return X(this, void 0, void 0, function*() {
            this.debug && console.debug("ModalLoader: renderInstallModal", t),
            this.containers.install = t.parentElement,
            yield this.loadComponent("install");
            const r = document.createElement("mm-install-modal");
            r.link = t.link,
            r.preferDesktop = t.preferDesktop,
            r.sdkVersion = (n = t.sdkVersion) !== null && n !== void 0 ? n : this.sdkVersion,
            r.addEventListener("close", ({detail: {shouldTerminate: i}}) => t.onClose(i)),
            r.addEventListener("startDesktopOnboarding", t.metaMaskInstaller.startDesktopOnboarding),
            r.addEventListener("trackAnalytics", i => {
                var o;
                return (o = t.onAnalyticsEvent) === null || o === void 0 ? void 0 : o.call(t, i.detail)
            }
            ),
            t.parentElement.appendChild(r)
        })
    }
    renderSelectModal(t) {
        var n;
        return X(this, void 0, void 0, function*() {
            this.containers.select = t.parentElement,
            yield this.loadComponent("select");
            const r = document.createElement("mm-select-modal");
            r.link = t.link,
            r.sdkVersion = (n = t.sdkVersion) !== null && n !== void 0 ? n : this.sdkVersion,
            r.preferDesktop = t.preferDesktop,
            r.addEventListener("close", ({detail: {shouldTerminate: i}}) => t.onClose(i)),
            r.addEventListener("connectWithExtension", t.connectWithExtension),
            t.parentElement.appendChild(r),
            setTimeout( () => this.updateQRCode(t.link), 100)
        })
    }
    renderPendingModal(t) {
        var n;
        return X(this, void 0, void 0, function*() {
            this.containers.pending = t.parentElement,
            yield this.loadComponent("pending");
            const r = document.createElement("mm-pending-modal");
            r.sdkVersion = (n = t.sdkVersion) !== null && n !== void 0 ? n : this.sdkVersion,
            r.displayOTP = t.displayOTP,
            r.addEventListener("close", t.onClose),
            r.addEventListener("updateOTPValue", ({detail: {otpValue: i}}) => t.updateOTPValue(i)),
            t.onDisconnect && r.addEventListener("disconnect", t.onDisconnect),
            t.parentElement.appendChild(r)
        })
    }
    updateOTPValue(t) {
        const n = () => {
            var r;
            const i = (r = this.containers.pending) === null || r === void 0 ? void 0 : r.querySelector("mm-pending-modal");
            return !!i && (i.otpCode = t,
            !0)
        }
        ;
        setTimeout( () => {
            n()
        }
        , 800)
    }
    updateQRCode(t) {
        var n, r;
        const i = (n = this.containers.install) === null || n === void 0 ? void 0 : n.querySelector("mm-install-modal");
        if (i)
            i.link = t;
        else {
            const o = (r = this.containers.select) === null || r === void 0 ? void 0 : r.querySelector("mm-select-modal");
            o && (o.link = t)
        }
    }
    unmount() {
        Object.entries(this.containers).forEach( ([t,n]) => {
            var r;
            (r = n?.parentNode) === null || r === void 0 || r.removeChild(n),
            this.containers[t] = void 0
        }
        )
    }
}
const lp = ({link: e, debug: t, installer: n, terminate: r, connectWithExtension: i, preferDesktop: o, onAnalyticsEvent: c}) => {
    let s = null
      , a = null;
    G("[UI: InstallModal-web: sdkWebInstallModal()] ################## Installing Modal #################"),
    G(`[UI: InstallModal-web: sdkWebInstallModal()] link=${e}`),
    G(`[UI: InstallModal-web: sdkWebInstallModal()] npx uri-scheme open "${e}" --ios`),
    G(`[UI: InstallModal-web: sdkWebInstallModal()] npx uri-scheme open "${e}" --android`),
    G(`[UI: InstallModal-web: sdkWebInstallModal()] adb shell am start -a android.intent.action.VIEW -d "${e}"`);
    const l = u => {
        var d;
        G("[UI: InstallModal-web: sdkWebInstallModal()] installModal-web unmounting install modal -- shouldTerminate:", u, a),
        a?.parentNode && ((d = a.parentNode) === null || d === void 0 || d.removeChild(a)),
        a = null,
        s = null,
        u === !0 && r?.()
    }
    ;
    return {
        mount: u => {
            if (G("[UI: InstallModal-web: sdkWebInstallModal()] installModal-web mounting install modal", a),
            a)
                return a.style.display = "block",
                void (s == null || s.updateQRCode(u));
            s = new ff({
                debug: t,
                sdkVersion: Rn.version
            }),
            a = document.createElement("div"),
            document.body.appendChild(a),
            window.extension ? s.renderSelectModal({
                parentElement: a,
                connectWithExtension: () => {
                    l(),
                    i?.()
                }
                ,
                onClose: l,
                link: e,
                preferDesktop: o != null && o
            }).catch(d => {
                console.error(d)
            }
            ) : s.renderInstallModal({
                parentElement: a,
                preferDesktop: o != null && o,
                link: e,
                metaMaskInstaller: n,
                onClose: l,
                onAnalyticsEvent: c
            }).catch(d => {
                console.error("[UI: InstallModal-web: sdkWebInstallModal()]", d)
            }
            )
        }
        ,
        unmount: l
    }
}
  , up = ({onDisconnect: e, debug: t}) => {
    let n = null
      , r = null;
    const i = () => {
        G("[UI: pendingModal-web: sdkWebPendingModal()] pendingModal-web unmount", n),
        n?.parentNode && n.parentNode.removeChild(n),
        n = null,
        r = null
    }
      , o = s => {
        G("[UI: pendingModal-web: sdkWebPendingModal()] pendingModal-web updateOTPValue", s),
        r && r.updateOTPValue(s)
    }
      , c = ({displayOTP: s}={
        displayOTP: !0
    }) => {
        G("[UI: pendingModal-web: sdkWebPendingModal()] pendingModal-web mount", n),
        n ? n.style.display = "block" : (r = new ff({
            debug: t,
            sdkVersion: Rn.version
        }),
        n = document.createElement("div"),
        document.body.appendChild(n),
        r.renderPendingModal({
            parentElement: n,
            onClose: i,
            onDisconnect: e,
            updateOTPValue: o,
            displayOTP: s
        }).catch(a => {
            console.error("[UI: pendingModal-web: sdkWebPendingModal()]", a)
        }
        ))
    }
    ;
    return c(),
    {
        mount: c,
        unmount: i,
        updateOTPValue: o
    }
}
;
function hf(e, t) {
    var n, r, i, o;
    e.connector || (G("[RemoteConnection: initializeConnector()] initialize connector"),
    e.connector = new h0({
        platformType: t.platformManager.getPlatformType(),
        communicationLayerPreference: t.communicationLayerPreference,
        transports: t.transports,
        dappMetadata: Object.assign(Object.assign({}, t.dappMetadata), {
            source: t._source
        }),
        analytics: t.enableAnalytics,
        communicationServerUrl: t.communicationServerUrl,
        sdkVersion: Rn.version,
        context: "dapp",
        ecies: t.ecies,
        storage: t.storage,
        logging: t.logging
    }),
    t.timer && (G("[RemoteConnection: initializeConnector()] reset background timer", t.timer),
    (r = (n = t.timer) === null || n === void 0 ? void 0 : n.stopBackgroundTimer) === null || r === void 0 || r.call(n),
    (o = (i = t.timer) === null || i === void 0 ? void 0 : i.runBackgroundTimer) === null || o === void 0 || o.call(i, () => !1, 1e4)))
}
function Ss(e) {
    e.listeners.forEach( ({event: t, handler: n}) => {
        var r;
        (r = e.connector) === null || r === void 0 || r.off(t, n)
    }
    ),
    e.listeners = []
}
function dp(e, t, n) {
    return X(this, void 0, void 0, function*() {
        return new Promise( (r, i) => {
            if (!e.connector)
                return void i(new Error("No connector available"));
            G("[RemoteConnection: connectWithModalInstaller()]", {
                state: e,
                options: t,
                linkParams: n
            });
            const o = `${e.useDeeplink ? Or : Pr}?${n}`;
            (function(c, s, a) {
                var l, u, d, f;
                c.installModal = (u = (l = s.modals).install) === null || u === void 0 ? void 0 : u.call(l, {
                    link: a,
                    preferDesktop: c.preferDesktop,
                    installer: s.getMetaMaskInstaller(),
                    terminate: () => {
                        G("[RemoteConnection: showInstallModal() => terminate()] terminate connection"),
                        s.sdk.terminate().catch(h => {
                            console.warn("[MMSDK] failed to terminate connection", h)
                        }
                        )
                    }
                    ,
                    debug: c.developerMode,
                    connectWithExtension: () => {
                        var h;
                        return (h = s.connectWithExtensionProvider) === null || h === void 0 || h.call(s),
                        !1
                    }
                    ,
                    onAnalyticsEvent: ({event: h, params: g}) => {
                        var m, w, p;
                        const k = Object.assign(Object.assign({}, g), {
                            sdkVersion: s.sdk.getVersion(),
                            dappId: (m = s.dappMetadata) === null || m === void 0 ? void 0 : m.name,
                            source: s._source,
                            url: (w = s.dappMetadata) === null || w === void 0 ? void 0 : w.url
                        });
                        (p = c.analytics) === null || p === void 0 || p.send({
                            event: h,
                            params: k
                        })
                    }
                }),
                (f = (d = c.installModal) === null || d === void 0 ? void 0 : d.mount) === null || f === void 0 || f.call(d, a)
            }
            )(e, t, o),
            t.sdk.once(te.PROVIDER_UPDATE, c => X(this, void 0, void 0, function*() {
                G("[RemoteConnection: connectWithModalInstaller()] once provider_update -- resolving startConnection promise"),
                c !== Pt.TERMINATE ? i(c) : i({
                    code: 4001,
                    message: "User rejected the request."
                })
            })),
            e.connector.once(te.AUTHORIZED, () => {
                r()
            }
            ),
            e.connector.once(te.REJECTED, () => {
                i(te.REJECTED)
            }
            ),
            e.connector.once(te.CLIENTS_READY, () => X(this, void 0, void 0, function*() {
                G("[RemoteConnection: connectWithModalInstaller()] once clients_ready -- resolving startConnection promise"),
                r()
            }))
        }
        )
    })
}
function pf(e, t) {
    function n(r, i) {
        var o;
        (o = e.connector) === null || o === void 0 || o.on(r, i),
        e.listeners.push({
            event: r,
            handler: i
        })
    }
    e.connector && (Ss(e),
    n(te.WALLET_INIT, ({accounts: r, chainId: i}) => X(this, void 0, void 0, function*() {
        G(`[RemoteConnection: setupListeners() => EventType.WALLET_INIT] 'wallet_init' accounts=${r} chainId=${i}`);
        const o = bt.getProvider();
        o._setConnected();
        const c = {
            accounts: r,
            chainId: i,
            isUnlocked: !1
        };
        o._initializeState(c),
        o.emit("chainChanged", i),
        o.emit("accountsChanged", r)
    })),
    n(te.AUTHORIZED, () => X(this, void 0, void 0, function*() {
        var r, i, o, c;
        try {
            G("[RemoteConnection: setupListeners() => EventType.AUTHORIZED] 'authorized' closing modals", e.pendingModal, e.installModal);
            const s = bt.getProvider();
            s._setConnected(),
            (i = (r = e.pendingModal) === null || r === void 0 ? void 0 : r.unmount) === null || i === void 0 || i.call(r),
            (c = (o = e.installModal) === null || o === void 0 ? void 0 : o.unmount) === null || c === void 0 || c.call(o, !1),
            e.otpAnswer = void 0,
            e.authorized = !0,
            G("[RemoteConnection: setupListeners() => EventType.AUTHORIZED] 'authorized' provider.state", s.getState()),
            yield s.forceInitializeState()
        } catch {}
    })),
    n(te.TERMINATE, () => {
        var r, i, o, c, s;
        (i = (r = e.pendingModal) === null || r === void 0 ? void 0 : r.unmount) === null || i === void 0 || i.call(r),
        (c = (o = e.installModal) === null || o === void 0 ? void 0 : o.unmount) === null || c === void 0 || c.call(o, !0),
        e.pendingModal = void 0,
        e.installModal = void 0,
        e.otpAnswer = void 0,
        (s = e.connector) === null || s === void 0 || s.disconnect({
            terminate: !0
        }),
        e.authorized = !1,
        bt.getProvider().handleDisconnect({
            terminate: !0
        }),
        Ss(e),
        G("[RemoteConnection: setupListeners()] All listeners cleaned up")
    }
    ))
}
function fp(e, t, {initialCheck: n, connectWith: r}={}) {
    var i, o, c, s, a, l, u, d, f, h, g, m, w, p, k, C, R, N, U;
    return X(this, void 0, void 0, function*() {
        try {
            if (hf(e, t),
            !e.connector)
                throw new Error("no connector defined");
            pf(e);
            const W = bt.getProvider();
            e.authorized = !1,
            W.emit("connecting");
            const V = yield(i = e.connector) === null || i === void 0 ? void 0 : i.originatorSessionConnect();
            G(`[RemoteConnection: startConnection()] after originatorSessionConnect initialCheck=${n}`, V);
            let H = (o = V?.channelId) !== null && o !== void 0 ? o : ""
              , K = (s = (c = e.connector.getKeyInfo()) === null || c === void 0 ? void 0 : c.ecies.public) !== null && s !== void 0 ? s : ""
              , Z = (l = (a = e.connector.getKeyInfo()) === null || a === void 0 ? void 0 : a.ecies.private) !== null && l !== void 0 ? l : "";
            if (n && !V)
                return Promise.resolve();
            if (!V && !n) {
                const x = yield e.connector.generateChannelIdConnect();
                H = (u = x.channelId) !== null && u !== void 0 ? u : "",
                K = (d = x.pubKey) !== null && d !== void 0 ? d : "",
                Z = (f = x.privKey) !== null && f !== void 0 ? f : "";
                const L = Date.now();
                (h = e.connector.state.storageManager) === null || h === void 0 || h.persistChannelConfig({
                    channelId: H,
                    localKey: Z,
                    lastActive: L,
                    validUntil: L + Jn
                })
            }
            if (n && V?.channelId)
                return !((g = e.connector) === null || g === void 0) && g.isConnected() || (G(`[RemoteConnection: startConnection()] reconnecting to channel initialCheck=${n}`, V),
                yield(m = e.connector) === null || m === void 0 ? void 0 : m.connectToChannel({
                    channelId: H
                })),
                Promise.resolve();
            V && !(!((w = e.connector) === null || w === void 0) && w.isConnected()) && (G("[RemoteConnection: startConnection()] reconnecting to channel", V),
            yield(p = e.connector) === null || p === void 0 ? void 0 : p.connectToChannel({
                channelId: H
            }));
            const j = !((k = e.platformManager) === null || k === void 0) && k.isSecure() ? "" : "&t=q"
              , D = Rn.version
              , {iconUrl: T, name: _, url: P, scheme: $} = t.dappMetadata || {}
              , y = (C = e.platformManager) === null || C === void 0 ? void 0 : C.getPlatformType();
            let E = "N/A";
            typeof window < "u" && window.location && window.location.hostname ? E = window.location.hostname : _ !== void 0 ? E = _ : P !== void 0 && (E = P);
            const M = {
                url: P ?? "",
                title: _ ?? "",
                icon: T,
                scheme: $ ?? "",
                apiVersion: D,
                dappId: E || P || "N/A",
                platform: y ?? "",
                source: (R = t._source) !== null && R !== void 0 ? R : ""
            }
              , A = Gi(JSON.stringify(M));
            let b = `channelId=${H}&v=2&comm=${(N = e.communicationLayerPreference) !== null && N !== void 0 ? N : ""}&pubkey=${K}${j}&originatorInfo=${A}`;
            if (r) {
                b += `&rpc=${Gi(JSON.stringify(r))}`;
                const x = e.connector.getRPCMethodTracker();
                x && (x[`${r.id}`] = Object.assign(Object.assign({}, r), {
                    id: `${r.id}`,
                    timestamp: Date.now()
                }))
            }
            const v = encodeURI(b)
              , S = `${e.useDeeplink ? Or : Pr}?${b}`;
            return e.qrcodeLink = S,
            e.developerMode && G(`[RemoteConnection: startConnection()] qrcodeLink=${v}`),
            W.emit("display_uri", S),
            !((U = e.platformManager) === null || U === void 0) && U.isSecure() ? (yield function(x, L) {
                var I, B;
                return X(this, void 0, void 0, function*() {
                    const F = `${Pr}?${L}`
                      , z = `${Or}?${L}`;
                    (B = (I = x.platformManager) === null || I === void 0 ? void 0 : I.openDeeplink) === null || B === void 0 || B.call(I, F, z, "_self")
                })
            }(e, v),
            new Promise( (x, L) => {
                var I, B, F;
                !((I = e.connector) === null || I === void 0) && I.isAuthorized() ? x() : ((B = e.connector) === null || B === void 0 || B.once(te.AUTHORIZED, () => {
                    x()
                }
                ),
                (F = e.connector) === null || F === void 0 || F.once(te.REJECTED, () => {
                    L(te.REJECTED)
                }
                ))
            }
            )) : dp(e, t, v)
        } catch (W) {
            throw console.error("[startConnection] error", W),
            W
        }
    })
}
class hp {
    constructor(t) {
        var n, r, i;
        this.state = {
            connector: void 0,
            qrcodeLink: void 0,
            analytics: void 0,
            developerMode: !1,
            authorized: !1,
            reconnection: !1,
            preferDesktop: !1,
            deeplinkProtocol: !1,
            listeners: [],
            communicationLayerPreference: void 0,
            platformManager: void 0,
            pendingModal: void 0,
            installModal: void 0,
            otpAnswer: void 0
        },
        this.options = t;
        const o = ((n = t.logging) === null || n === void 0 ? void 0 : n.developerMode) === !0 || ((r = t.logging) === null || r === void 0 ? void 0 : r.sdk) === !0;
        this.state.developerMode = o,
        this.state.analytics = t.analytics,
        this.state.preferDesktop = (i = t.preferDesktop) !== null && i !== void 0 && i,
        this.state.useDeeplink = t.sdk.options.useDeeplink,
        this.state.communicationLayerPreference = t.communicationLayerPreference,
        this.state.platformManager = t.platformManager,
        t.modals.install || (t.modals.install = lp),
        t.modals.otp || (t.modals.otp = up)
    }
    startConnection(t) {
        return X(this, void 0, void 0, function*() {
            return fp(this.state, this.options, t)
        })
    }
    initRemoteCommunication({sdkInstance: t}) {
        var n, r, i;
        return X(this, void 0, void 0, function*() {
            const o = yield(r = (n = t.options.storage) === null || n === void 0 ? void 0 : n.storageManager) === null || r === void 0 ? void 0 : r.getPersistedChannelConfig();
            if (!this.options.ecies) {
                const c = {
                    privateKey: o?.localKey
                };
                this.options.ecies = c
            }
            hf(this.state, this.options),
            yield(i = this.getConnector()) === null || i === void 0 ? void 0 : i.initFromDappStorage(),
            pf(this.state, this.options)
        })
    }
    showActiveModal() {
        return function(t) {
            var n, r, i, o;
            t.authorized ? G("[RemoteConnection: showActiveModal()] already authorized") : t.pendingModal ? (r = (n = t.pendingModal).mount) === null || r === void 0 || r.call(n) : t.installModal && ((o = (i = t.installModal).mount) === null || o === void 0 || o.call(i, t.qrcodeLink || ""))
        }(this.state)
    }
    closeModal() {
        var t, n, r, i;
        (n = (t = this.state.pendingModal) === null || t === void 0 ? void 0 : t.unmount) === null || n === void 0 || n.call(t),
        (i = (r = this.state.installModal) === null || r === void 0 ? void 0 : r.unmount) === null || i === void 0 || i.call(r, !1)
    }
    getUniversalLink() {
        if (!this.state.qrcodeLink)
            throw new Error("connection not started. run startConnection() first.");
        return this.state.qrcodeLink
    }
    getChannelConfig() {
        var t;
        return (t = this.state.connector) === null || t === void 0 ? void 0 : t.getChannelConfig()
    }
    getKeyInfo() {
        var t;
        return (t = this.state.connector) === null || t === void 0 ? void 0 : t.getKeyInfo()
    }
    getConnector() {
        if (!this.state.connector)
            throw new Error("invalid remote connector");
        return this.state.connector
    }
    getPlatformManager() {
        if (!this.state.platformManager)
            throw new Error("PlatformManager not available");
        return this.state.platformManager
    }
    isConnected() {
        var t;
        return ((t = this.state.connector) === null || t === void 0 ? void 0 : t.isReady()) || !1
    }
    isAuthorized() {
        var t;
        return ((t = this.state.connector) === null || t === void 0 ? void 0 : t.isAuthorized()) || !1
    }
    isPaused() {
        var t;
        return (t = this.state.connector) === null || t === void 0 ? void 0 : t.isPaused()
    }
    disconnect(t) {
        var n, r, i;
        G("[RemoteConnection: disconnect()]", t),
        t?.terminate && (bt.getProvider().handleDisconnect({
            terminate: !0
        }),
        (r = (n = this.state.pendingModal) === null || n === void 0 ? void 0 : n.unmount) === null || r === void 0 || r.call(n),
        this.state.otpAnswer = void 0),
        (i = this.state.connector) === null || i === void 0 || i.disconnect(t),
        function(o) {
            G("[RemoteConnection: cleanupConnector()] cleaning up connector"),
            o.connector && (Ss(o),
            o.connector.disconnect({
                terminate: !0
            }).catch(c => {
                G("[RemoteConnection: cleanupConnector()] error disconnecting connector", c)
            }
            ))
        }(this.state)
    }
}
function pp(e) {
    var t, n, r, i, o, c, s, a, l, u, d;
    return X(this, void 0, void 0, function*() {
        const {options: f} = e;
        if (f.logging = (t = f.logging) !== null && t !== void 0 ? t : {},
        f.communicationLayerPreference = (n = f.communicationLayerPreference) !== null && n !== void 0 ? n : xn.SOCKET,
        f.enableDebug !== void 0 && (Ve.enable("MM_SDK"),
        console.warn("enableDebug is removed. Please use enableAnalytics instead.")),
        f.enableAnalytics = (r = f.enableAnalytics) === null || r === void 0 || r,
        f.injectProvider = (i = f.injectProvider) === null || i === void 0 || i,
        f.shouldShimWeb3 = (o = f.shouldShimWeb3) === null || o === void 0 || o,
        f.extensionOnly = (c = f.extensionOnly) === null || c === void 0 || c,
        f.useDeeplink = (s = f.useDeeplink) === null || s === void 0 || s,
        f.storage = (a = f.storage) !== null && a !== void 0 ? a : {
            enabled: !0
        },
        f.headless) {
            Ve("[MetaMaskSDK: performSDKInitialization()] headless mode enabled");
            const k = () => {}
              , C = {
                install: () => ({
                    mount: k,
                    unmount: k
                })
            }
              , R = {
                installer: k
            };
            f.modals = C,
            f.ui = R
        }
        const h = ((l = f.logging) === null || l === void 0 ? void 0 : l.developerMode) === !0;
        e.debug = ((u = f.logging) === null || u === void 0 ? void 0 : u.sdk) || h,
        G("[MetaMaskSDK: performSDKInitialization()] options", e.options);
        const g = Object.assign({}, f.logging);
        h && (g.sdk = !0,
        g.eciesLayer = !0,
        g.keyExchangeLayer = !0,
        g.remoteLayer = !0,
        g.serviceLayer = !0,
        g.plaintext = !0),
        yield function(k) {
            var C;
            return X(this, void 0, void 0, function*() {
                const {options: R} = k;
                k.platformManager = new Tr({
                    useDeepLink: (C = R.useDeeplink) !== null && C !== void 0 && C,
                    preferredOpenLink: R.openDeeplink,
                    debug: k.debug
                })
            })
        }(e),
        yield function(k) {
            var C, R, N, U, W, V, H, K, Z;
            return X(this, void 0, void 0, function*() {
                const {options: j} = k
                  , D = (C = k.platformManager) === null || C === void 0 ? void 0 : C.getPlatformType();
                k.analytics = new X1({
                    serverUrl: (R = j.communicationServerUrl) !== null && R !== void 0 ? R : Yn,
                    enabled: j.enableAnalytics,
                    originatorInfo: {
                        url: (N = j.dappMetadata.url) !== null && N !== void 0 ? N : "",
                        title: (U = j.dappMetadata.name) !== null && U !== void 0 ? U : "",
                        dappId: typeof window > "u" || window.location === void 0 ? (K = (V = (W = j.dappMetadata) === null || W === void 0 ? void 0 : W.name) !== null && V !== void 0 ? V : (H = j.dappMetadata) === null || H === void 0 ? void 0 : H.url) !== null && K !== void 0 ? K : "N/A" : window.location.hostname,
                        platform: D ?? "",
                        source: (Z = j._source) !== null && Z !== void 0 ? Z : ""
                    }
                })
            })
        }(e),
        yield function(k) {
            var C;
            return X(this, void 0, void 0, function*() {
                const {options: R} = k;
                ((C = R.storage) === null || C === void 0 ? void 0 : C.enabled) !== !0 || R.storage.storageManager || (R.storage.storageManager = yield cf(R.storage))
            })
        }(e),
        yield function(k) {
            return X(this, void 0, void 0, function*() {
                const {options: C} = k
                  , R = /^(http|https):\/\/[^\s]*$/;
                if (C.dappMetadata) {
                    C.dappMetadata.iconUrl && !R.test(C.dappMetadata.iconUrl) && (console.warn("Invalid dappMetadata.iconUrl: URL must start with http:// or https://"),
                    C.dappMetadata.iconUrl = void 0),
                    C.dappMetadata.base64Icon && C.dappMetadata.base64Icon.length > ep && (console.warn("Invalid dappMetadata.base64Icon: Base64-encoded icon string length must be less than 163400 characters"),
                    C.dappMetadata.base64Icon = void 0),
                    C.dappMetadata.url && !R.test(C.dappMetadata.url) && console.warn("Invalid dappMetadata.url: URL must start with http:// or https://");
                    const N = Q1();
                    if (N && !C.dappMetadata.iconUrl && !C.dappMetadata.base64Icon) {
                        const U = `${window.location.protocol}//${window.location.host}${N}`;
                        C.dappMetadata.iconUrl = U
                    }
                }
                k.dappMetadata = C.dappMetadata
            })
        }(e),
        yield np(e),
        yield rp(e);
        const {metamaskBrowserExtension: m, preferExtension: w, shouldReturn: p} = yield function(k) {
            var C, R, N, U;
            return X(this, void 0, void 0, function*() {
                const {options: W} = k;
                let V, H = !1, K = !1;
                if (typeof window < "u" && window.ethereum && !(!((C = k.platformManager) === null || C === void 0) && C.isMetaMaskMobileWebView())) {
                    H = localStorage.getItem(Wi) === "extension";
                    try {
                        V = yield tp({
                            mustBeMetaMask: !0,
                            sdkInstance: k
                        }),
                        window.extension = V,
                        V.on(Et.CHAIN_CHANGED, Z => {
                            G(`[MetaMaskSDK: setupExtensionPreferences()] PROPAGATE chainChanged chainId=${Z}`),
                            k.sdkProvider && k.getMobileProvider().emit(Et.CHAIN_CHANGED, Z)
                        }
                        ),
                        V.on(Et.ACCOUNTS_CHANGED, Z => X(this, void 0, void 0, function*() {
                            var j;
                            G(`[MetaMaskSDK: setupExtensionPreferences()] PROPAGATE accountsChanged accounts=${Z}`);
                            const D = !!k.sdkProvider
                              , T = !!k.extensionActive;
                            if (D && k.getMobileProvider().emit(Et.ACCOUNTS_CHANGED, Z),
                            T && Z?.length === 0 && (yield(j = k.getProvider()) === null || j === void 0 ? void 0 : j.request({
                                method: ue.WALLET_GETPERMISSIONS,
                                params: []
                            })).length === 0)
                                try {
                                    yield k.terminate()
                                } catch (_) {
                                    G("[MetaMaskSDK: setupExtensionPreferences()] error terminating on permissions revoked", _)
                                }
                        })),
                        V.on(Et.DISCONNECT, Z => {
                            G(`[MetaMaskSDK: setupExtensionPreferences()] PROPAGATE disconnect error=${Z}`),
                            k.sdkProvider && k.getMobileProvider().emit(Et.DISCONNECT, Z)
                        }
                        ),
                        V.on(Et.CONNECT, Z => {
                            G(`[MetaMaskSDK: setupExtensionPreferences()] PROPAGATE connect args=${Z}`),
                            k.sdkProvider && k.getMobileProvider().emit(Et.CONNECT, Z)
                        }
                        ),
                        V.on(Et.CONNECTED, Z => {
                            G("[MetaMaskSDK: setupExtensionPreferences()] PROPAGATE connected", Z),
                            k.sdkProvider && k.getMobileProvider().emit(Et.CONNECTED, Z)
                        }
                        )
                    } catch {
                        window.extension = void 0
                    }
                } else
                    !((R = k.platformManager) === null || R === void 0) && R.isMetaMaskMobileWebView() && ((N = k.analytics) === null || N === void 0 || N.send({
                        event: Ae.SDK_USE_INAPP_BROWSER
                    }),
                    k.activeProvider = df({
                        provider: window.ethereum,
                        sdkInstance: k
                    }),
                    k._initialized = !0,
                    K = !0);
                return V && W.extensionOnly && (G("[MetaMaskSDK: setupExtensionPreferences()] EXTENSION ONLY --- prevent sdk initialization"),
                (U = k.analytics) === null || U === void 0 || U.send({
                    event: Ae.SDK_USE_EXTENSION
                }),
                k.activeProvider = V,
                k.extensionActive = !0,
                k.extension = V,
                k._initialized = !0,
                K = !0),
                {
                    preferExtension: H,
                    shouldReturn: K,
                    metamaskBrowserExtension: V
                }
            })
        }(e);
        if (p)
            G("[MetaMaskSDK: performSDKInitialization()] shouldReturn=true --- prevent sdk initialization");
        else {
            yield function(k, C) {
                var R, N, U, W, V;
                return X(this, void 0, void 0, function*() {
                    const {options: H} = k
                      , K = Object.assign({}, H.logging);
                    k.remoteConnection = new hp({
                        preferDesktop: (R = H.preferDesktop) !== null && R !== void 0 && R,
                        communicationLayerPreference: (N = H.communicationLayerPreference) !== null && N !== void 0 ? N : xn.SOCKET,
                        analytics: k.analytics,
                        dappMetadata: H.dappMetadata,
                        _source: H._source,
                        enableAnalytics: (U = H.enableAnalytics) === null || U === void 0 || U,
                        timer: H.timer,
                        sdk: k,
                        platformManager: k.platformManager,
                        transports: H.transports,
                        communicationServerUrl: H.communicationServerUrl,
                        storage: (W = H.storage) !== null && W !== void 0 ? W : {
                            enabled: !0
                        },
                        getMetaMaskInstaller: () => {
                            if (!k.installer)
                                throw new Error("Invalid SDK status -- installer not initialized");
                            return k.installer
                        }
                        ,
                        logging: K,
                        connectWithExtensionProvider: C === void 0 ? void 0 : () => al(k),
                        modals: Object.assign(Object.assign({}, H.modals), {
                            onPendingModalDisconnect: k.terminate.bind(k)
                        })
                    }),
                    yield k.remoteConnection.initRemoteCommunication({
                        sdkInstance: k
                    }),
                    k.installer = new cp({
                        remote: k.remoteConnection,
                        preferDesktop: (V = H.preferDesktop) !== null && V !== void 0 && V,
                        platformManager: k.platformManager,
                        debug: k.debug
                    })
                })
            }(e, m),
            yield Y1(e),
            yield function(k, C) {
                var R, N;
                return X(this, void 0, void 0, function*() {
                    const {options: U} = k;
                    C ? (G("[MetaMaskSDK: handleAutoAndExtensionConnections()] preferExtension is detected -- connect with it."),
                    (R = k.analytics) === null || R === void 0 || R.send({
                        event: Ae.SDK_EXTENSION_UTILIZED
                    }),
                    al(k).catch(W => {
                        console.warn("Can't connect with MetaMask extension...", W),
                        localStorage.removeItem(Wi)
                    }
                    )) : U.checkInstallationImmediately && (!((N = k.platformManager) === null || N === void 0) && N.isDesktopWeb() ? (G("[MetaMaskSDK: handleAutoAndExtensionConnections()] checkInstallationImmediately"),
                    k.connect().catch(W => {
                        G(`[MetaMaskSDK: handleAutoAndExtensionConnections()] checkInstallationImmediately --- IGNORED --- error on autoconnect _err=${W}`)
                    }
                    )) : console.warn("[handleAutoAndExtensionConnections()] checkInstallationImmediately --- IGNORED --- only for web desktop")),
                    k._initialized = !0
                })
            }(e, w);
            try {
                yield(d = e.remoteConnection) === null || d === void 0 ? void 0 : d.startConnection({
                    initialCheck: !0
                })
            } catch (k) {
                console.error("[MetaMaskSDK: setupRemoteConnectionAndInstaller()] Error while checking installation", k)
            }
            e.emit(Je.ProviderUpdate, Pt.INITIALIZED)
        }
    })
}
class r2 extends Vf {
    constructor(t={
        storage: {
            enabled: !0
        },
        injectProvider: !0,
        forceInjectProvider: !1,
        enableAnalytics: !0,
        shouldShimWeb3: !0,
        useDeeplink: !0,
        extensionOnly: !0,
        headless: !1,
        dappMetadata: {
            name: "",
            url: "",
            iconUrl: ""
        },
        _source: ol,
        i18nOptions: {
            enabled: !1
        }
    }) {
        var n, r, i;
        super(),
        this.extensionActive = !1,
        this._initialized = !1,
        this.sdkInitPromise = void 0,
        this.debug = !1,
        this.readonlyRPCCalls = !1,
        this.availableLanguages = ["en"],
        Ve.disable();
        const o = ((n = t.logging) === null || n === void 0 ? void 0 : n.developerMode) === !0;
        if ((!((r = t.logging) === null || r === void 0) && r.sdk || o) && Ve.enable("MM_SDK"),
        G("[MetaMaskSDK: constructor()]: begin."),
        this.setMaxListeners(50),
        !(!((i = t.dappMetadata) === null || i === void 0) && i.url)) {
            if (typeof window > "u" || typeof document > "u")
                throw new Error("You must provide dAppMetadata url");
            t.dappMetadata = Object.assign(Object.assign({}, t.dappMetadata), {
                url: `${window.location.protocol}//${window.location.host}`
            })
        }
        this.options = t,
        this.options._source || (t._source = ol),
        this.init().then( () => {
            G("[MetaMaskSDK: constructor()]: initialized successfully."),
            typeof window < "u" && (window.mmsdk = this)
        }
        ).catch(c => {
            console.error("[MetaMaskSDK: constructor()] error during initialization", c)
        }
        )
    }
    init() {
        return X(this, void 0, void 0, function*() {
            return function(t) {
                var n;
                return X(this, void 0, void 0, function*() {
                    if (typeof window < "u" && (!((n = window.mmsdk) === null || n === void 0) && n.isInitialized()))
                        return G("[MetaMaskSDK: initializeMetaMaskSDK()] already initialized"),
                        Promise.resolve(window.mmsdk);
                    if (t._initialized)
                        return G("[MetaMaskSDK: initializeMetaMaskSDK()] already initialized"),
                        t.sdkInitPromise;
                    if (t.sdkInitPromise)
                        return G("[MetaMaskSDK: initializeMetaMaskSDK()] already initializing"),
                        t.sdkInitPromise;
                    try {
                        t.sdkInitPromise = pp(t),
                        yield t.sdkInitPromise
                    } catch (r) {
                        throw console.error(r),
                        r
                    }
                    return t.sdkInitPromise
                })
            }(this)
        })
    }
    isExtensionActive() {
        return this.extensionActive
    }
    checkExtensionAvailability() {
        var t;
        return typeof window < "u" && !!(!((t = window.ethereum) === null || t === void 0) && t.isMetaMask)
    }
    connect() {
        return X(this, void 0, void 0, function*() {
            return function(t) {
                return X(this, void 0, void 0, function*() {
                    if (t._initialized || (G("[MetaMaskSDK: connect()] provider not ready -- wait for init()"),
                    yield t.init()),
                    G(`[MetaMaskSDK: connect()] isExtensionActive=${t.isExtensionActive()} activeProvider`, t.activeProvider),
                    !t.activeProvider)
                        throw new Error("SDK state invalid -- undefined provider");
                    const n = t.activeProvider.getSelectedAddress();
                    return n ? [n] : t.activeProvider.request({
                        method: ue.ETH_REQUESTACCOUNTS,
                        params: []
                    })
                })
            }(this)
        })
    }
    connectAndSign({msg: t}) {
        return X(this, void 0, void 0, function*() {
            return V1({
                instance: this,
                msg: t
            })
        })
    }
    connectWith(t) {
        return X(this, void 0, void 0, function*() {
            return function({instance: n, rpc: r}) {
                return X(this, void 0, void 0, function*() {
                    if (n._initialized || (G("[MetaMaskSDK: connectWith()] provider not ready -- wait for init()"),
                    yield n.init()),
                    G(`[MetaMaskSDK: connectWith()] method: ${r.method} rpc=${r}`),
                    !n.activeProvider)
                        throw new Error("SDK state invalid -- undefined provider");
                    return n.activeProvider.request({
                        method: ue.METAMASK_CONNECTWITH,
                        params: [r]
                    })
                })
            }({
                instance: this,
                rpc: t
            })
        })
    }
    resume() {
        return function(t) {
            var n, r, i;
            return X(this, void 0, void 0, function*() {
                if (!(!((r = (n = t.remoteConnection) === null || n === void 0 ? void 0 : n.getConnector()) === null || r === void 0) && r.isReady()))
                    return G("[MetaMaskSDK: resume()] channel is not ready -- starting connection"),
                    void ((i = t.remoteConnection) === null || i === void 0 || i.startConnection());
                G("[MetaMaskSDK: resume()] channel is ready")
            })
        }(this)
    }
    disconnect() {
        return console.warn("MetaMaskSDK.disconnect() is deprecated, use terminate()"),
        this.terminate()
    }
    isAuthorized() {
        var t;
        (t = this.remoteConnection) === null || t === void 0 || t.isAuthorized()
    }
    terminate() {
        return function(t) {
            var n, r, i;
            return X(this, void 0, void 0, function*() {
                if (!(!((n = t.platformManager) === null || n === void 0) && n.isMetaMaskMobileWebView())) {
                    if (q1 && (window.localStorage.removeItem(Wi),
                    window.localStorage.removeItem(_s),
                    window.localStorage.removeItem(Cs)),
                    t.extensionActive) {
                        try {
                            yield(r = t.activeProvider) === null || r === void 0 ? void 0 : r.request({
                                method: ue.WALLET_REVOKEPERMISSIONS,
                                params: [{
                                    eth_accounts: {}
                                }]
                            })
                        } catch (o) {
                            G("[MetaMaskSDK: terminate()] error revoking permissions", o)
                        }
                        return t.options.extensionOnly ? (t.emit(Je.ProviderUpdate, Pt.TERMINATE),
                        void G("[MetaMaskSDK: terminate()] extensionOnly --- prevent switching providers")) : (t.activeProvider = t.sdkProvider,
                        window.ethereum = t.activeProvider,
                        t.extensionActive = !1,
                        void t.emit(Je.ProviderUpdate, Pt.TERMINATE))
                    }
                    t.emit(Je.ProviderUpdate, Pt.TERMINATE),
                    G(`[MetaMaskSDK: terminate()] remoteConnection=${t.remoteConnection}`),
                    (i = t.remoteConnection) === null || i === void 0 || i.disconnect({
                        terminate: !0,
                        sendMessage: !0
                    })
                }
            })
        }(this)
    }
    isInitialized() {
        return this._initialized
    }
    setReadOnlyRPCCalls(t) {
        this.readonlyRPCCalls = t
    }
    hasReadOnlyRPCCalls() {
        return this.readonlyRPCCalls
    }
    getProvider() {
        if (this.activeProvider)
            return this.activeProvider;
        console.warn("MetaMaskSDK: No active provider found")
    }
    getMobileProvider() {
        if (!this.sdkProvider)
            throw new Error("SDK state invalid -- undefined mobile provider");
        return this.sdkProvider
    }
    getUniversalLink() {
        var t;
        const n = (t = this.remoteConnection) === null || t === void 0 ? void 0 : t.getUniversalLink();
        if (!n)
            throw new Error("No Universal Link available, please call eth_requestAccounts first.");
        return n
    }
    getChannelId() {
        var t, n;
        return (n = (t = this.remoteConnection) === null || t === void 0 ? void 0 : t.getChannelConfig()) === null || n === void 0 ? void 0 : n.channelId
    }
    getRPCHistory() {
        var t, n;
        return (n = (t = this.remoteConnection) === null || t === void 0 ? void 0 : t.getConnector()) === null || n === void 0 ? void 0 : n.getRPCMethodTracker()
    }
    getVersion() {
        return Rn.version
    }
    getWalletStatus() {
        var t, n;
        return (n = (t = this.remoteConnection) === null || t === void 0 ? void 0 : t.getConnector()) === null || n === void 0 ? void 0 : n.getConnectionStatus()
    }
    _getChannelConfig() {
        var t;
        return (t = this.remoteConnection) === null || t === void 0 ? void 0 : t.getChannelConfig()
    }
    _ping() {
        var t, n;
        (n = (t = this.remoteConnection) === null || t === void 0 ? void 0 : t.getConnector()) === null || n === void 0 || n.ping()
    }
    _keyCheck() {
        var t, n;
        (n = (t = this.remoteConnection) === null || t === void 0 ? void 0 : t.getConnector()) === null || n === void 0 || n.keyCheck()
    }
    _getServiceStatus() {
        var t, n;
        return (n = (t = this.remoteConnection) === null || t === void 0 ? void 0 : t.getConnector()) === null || n === void 0 ? void 0 : n.getServiceStatus()
    }
    _getRemoteConnection() {
        return this.remoteConnection
    }
    _getDappMetadata() {
        return this.dappMetadata
    }
    _getKeyInfo() {
        var t;
        return (t = this.remoteConnection) === null || t === void 0 ? void 0 : t.getKeyInfo()
    }
    _resetKeys() {
        var t, n;
        (n = (t = this.remoteConnection) === null || t === void 0 ? void 0 : t.getConnector()) === null || n === void 0 || n.resetKeys()
    }
    _getConnection() {
        return this.remoteConnection
    }
    emit(t, n) {
        return super.emit(t, n)
    }
    on(t, n) {
        return super.on(t, n)
    }
}
var gp = Object.freeze({
    __proto__: null,
    StorageManagerWeb: class {
        constructor({enabled: e}={
            enabled: !1
        }) {
            this.enabled = !1,
            this.enabled = e
        }
        persistChannelConfig(e) {
            return X(this, void 0, void 0, function*() {
                const t = JSON.stringify(e);
                G(`[StorageManagerWeb: persistChannelConfig()] enabled=${this.enabled}`, e),
                localStorage.setItem(Zo, t)
            })
        }
        getPersistedChannelConfig() {
            return X(this, void 0, void 0, function*() {
                let e;
                try {
                    if (G(`[StorageManagerWeb: getPersistedChannelConfig()] enabled=${this.enabled}`),
                    e = localStorage.getItem(Zo),
                    G("[StorageManagerWeb: getPersistedChannelConfig()]", e),
                    !e)
                        return;
                    const t = JSON.parse(e);
                    return G("[StorageManagerWeb: getPersistedChannelConfig()] channelConfig", t),
                    t
                } catch (t) {
                    return void console.error("[StorageManagerWeb: getPersistedChannelConfig()] Can't find existing channel config", t)
                }
            })
        }
        persistAccounts(e) {
            return X(this, void 0, void 0, function*() {
                G(`[StorageManagerWeb: persistAccounts()] enabled=${this.enabled}`, e);
                const t = JSON.stringify(e);
                localStorage.setItem(Cs, t)
            })
        }
        getCachedAccounts() {
            return X(this, void 0, void 0, function*() {
                try {
                    const e = localStorage.getItem(Cs);
                    return e ? JSON.parse(e) : []
                } catch (e) {
                    throw console.error("[StorageManagerWeb: getCachedAccounts()] Error reading cached accounts", e),
                    e
                }
            })
        }
        persistChainId(e) {
            return X(this, void 0, void 0, function*() {
                G(`[StorageManagerWeb: persistChainId()] enabled=${this.enabled}`, e),
                localStorage.setItem(_s, e)
            })
        }
        getCachedChainId() {
            return X(this, void 0, void 0, function*() {
                try {
                    const e = localStorage.getItem(_s);
                    return e ?? void 0
                } catch (e) {
                    throw console.error("[StorageManagerWeb: getCachedChainId()] Error reading cached chainId", e),
                    e
                }
            })
        }
        terminate() {
            return X(this, void 0, void 0, function*() {
                G(`[StorageManagerWeb: terminate()] enabled=${this.enabled}`),
                localStorage.removeItem(Zo)
            })
        }
    }
});
const mp = "hydrated"
  , yp = !1
  , vp = !0;
var bp = Object.defineProperty
  , ia = new WeakMap
  , dn = e => ia.get(e)
  , oa = (e, t) => ia.set(t.$lazyInstance$ = e, t)
  , yl = (e, t) => t in e
  , kn = (e, t) => (0,
console.error)(e, t)
  , Yo = new Map
  , Ci = new Map
  , gf = "slot-fb{display:contents}slot-fb[hidden]{display:none}"
  , oo = typeof window < "u" ? window : {}
  , Tt = oo.document || {
    head: {}
}
  , De = {
    $flags$: 0,
    $resourcesUrl$: "",
    jmp: e => e(),
    raf: e => requestAnimationFrame(e),
    ael: (e, t, n, r) => e.addEventListener(t, n, r),
    rel: (e, t, n, r) => e.removeEventListener(t, n, r),
    ce: (e, t) => new CustomEvent(e,t)
}
  , mf = ( () => {
    try {
        return new CSSStyleSheet,
        typeof new CSSStyleSheet().replaceSync == "function"
    } catch {}
    return !1
}
)()
  , ks = !1
  , vl = []
  , yf = []
  , wp = (e, t) => n => {
    e.push(n),
    ks || (ks = !0,
    4 & De.$flags$ ? sa(xs) : De.raf(xs))
}
  , bl = e => {
    for (let t = 0; t < e.length; t++)
        try {
            e[t](performance.now())
        } catch (n) {
            kn(n)
        }
    e.length = 0
}
  , xs = () => {
    bl(vl),
    bl(yf),
    (ks = vl.length > 0) && De.raf(xs)
}
  , sa = e => (t => Promise.resolve(t))().then(e)
  , Ep = wp(yf)
  , wl = {}
  , aa = e => (e = typeof e) == "object" || e === "function";
function vf(e) {
    var t, n, r;
    return (r = (n = (t = e.head) == null ? void 0 : t.querySelector('meta[name="csp-nonce"]')) == null ? void 0 : n.getAttribute("content")) != null ? r : void 0
}
( (e, t) => {
    for (var n in t)
        bp(e, n, {
            get: t[n],
            enumerable: !0
        })
}
)({}, {
    err: () => bf,
    map: () => Cp,
    ok: () => Ms,
    unwrap: () => _p,
    unwrapErr: () => Sp
});
var Ms = e => ({
    isOk: !0,
    isErr: !1,
    value: e
})
  , bf = e => ({
    isOk: !1,
    isErr: !0,
    value: e
});
function Cp(e, t) {
    if (e.isOk) {
        const n = t(e.value);
        return n instanceof Promise ? n.then(r => Ms(r)) : Ms(n)
    }
    if (e.isErr) {
        const n = e.value;
        return bf(n)
    }
    throw "should never get here"
}
var ca, _p = e => {
    if (e.isOk)
        return e.value;
    throw e.value
}
, Sp = e => {
    if (e.isErr)
        return e.value;
    throw e.value
}
, O = (e, t, ...n) => {
    let r = null
      , i = !1
      , o = !1;
    const c = []
      , s = l => {
        for (let u = 0; u < l.length; u++)
            r = l[u],
            Array.isArray(r) ? s(r) : r != null && typeof r != "boolean" && ((i = typeof e != "function" && !aa(r)) && (r = String(r)),
            i && o ? c[c.length - 1].$text$ += r : c.push(i ? Yi(null, r) : r),
            o = i)
    }
    ;
    if (s(n),
    t) {
        const l = t.className || t.class;
        l && (t.class = typeof l != "object" ? l : Object.keys(l).filter(u => l[u]).join(" "))
    }
    if (typeof e == "function")
        return e(t === null ? {} : t, c, xp);
    const a = Yi(e, null);
    return a.$attrs$ = t,
    c.length > 0 && (a.$children$ = c),
    a
}
, Yi = (e, t) => ({
    $flags$: 0,
    $tag$: e,
    $text$: t,
    $elm$: null,
    $children$: null,
    $attrs$: null
}), kp = {}, xp = {
    forEach: (e, t) => e.map(El).forEach(t),
    map: (e, t) => e.map(El).map(t).map(Mp)
}, El = e => ({
    vattrs: e.$attrs$,
    vchildren: e.$children$,
    vkey: e.$key$,
    vname: e.$name$,
    vtag: e.$tag$,
    vtext: e.$text$
}), Mp = e => {
    if (typeof e.vtag == "function") {
        const n = {
            ...e.vattrs
        };
        return e.vkey && (n.key = e.vkey),
        e.vname && (n.name = e.vname),
        O(e.vtag, n, ...e.vchildren || [])
    }
    const t = Yi(e.vtag, e.vtext);
    return t.$attrs$ = e.vattrs,
    t.$children$ = e.vchildren,
    t.$key$ = e.vkey,
    t.$name$ = e.vname,
    t
}
, so = e => dn(e).$hostElement$, hn = (e, t, n) => {
    const r = so(e);
    return {
        emit: i => wf(r, t, {
            bubbles: !0,
            composed: !0,
            cancelable: !0,
            detail: i
        })
    }
}
, wf = (e, t, n) => {
    const r = De.ce(t, n);
    return e.dispatchEvent(r),
    r
}
, Cl = new WeakMap, Ap = e => {
    const t = e.$cmpMeta$
      , n = e.$hostElement$
      , r = t.$flags$;
    t.$tagName$;
    const i = ( (o, c, s) => {
        var a;
        const l = Ef(c)
          , u = Ci.get(l);
        if (o = o.nodeType === 11 ? o : Tt,
        u)
            if (typeof u == "string") {
                o = o.head || o;
                let d, f = Cl.get(o);
                if (f || Cl.set(o, f = new Set),
                !f.has(l)) {
                    {
                        d = Tt.createElement("style"),
                        d.innerHTML = u;
                        const h = (a = De.$nonce$) != null ? a : vf(Tt);
                        if (h != null && d.setAttribute("nonce", h),
                        !(1 & c.$flags$))
                            if (o.nodeName === "HEAD") {
                                const g = o.querySelectorAll("link[rel=preconnect]")
                                  , m = g.length > 0 ? g[g.length - 1].nextSibling : o.querySelector("style");
                                o.insertBefore(d, m)
                            } else if ("host"in o)
                                if (mf) {
                                    const g = new CSSStyleSheet;
                                    g.replaceSync(u),
                                    o.adoptedStyleSheets = [g, ...o.adoptedStyleSheets]
                                } else {
                                    const g = o.querySelector("style");
                                    g ? g.innerHTML = u + g.innerHTML : o.prepend(d)
                                }
                            else
                                o.append(d);
                        1 & c.$flags$ && o.nodeName !== "HEAD" && o.insertBefore(d, null)
                    }
                    4 & c.$flags$ && (d.innerHTML += gf),
                    f && f.add(l)
                }
            } else
                o.adoptedStyleSheets.includes(u) || (o.adoptedStyleSheets = [...o.adoptedStyleSheets, u]);
        return l
    }
    )(n.shadowRoot ? n.shadowRoot : n.getRootNode(), t);
    10 & r && 2 & r && (n["s-sc"] = i,
    n.classList.add(i + "-h"))
}
, Ef = (e, t) => "sc-" + e.$tagName$, _l = (e, t, n, r, i, o) => {
    if (n !== r) {
        let c = yl(e, t)
          , s = t.toLowerCase();
        if (t === "class") {
            const a = e.classList
              , l = Sl(n)
              , u = Sl(r);
            a.remove(...l.filter(d => d && !u.includes(d))),
            a.add(...u.filter(d => d && !l.includes(d)))
        } else if (t === "style") {
            for (const a in n)
                r && r[a] != null || (a.includes("-") ? e.style.removeProperty(a) : e.style[a] = "");
            for (const a in r)
                n && r[a] === n[a] || (a.includes("-") ? e.style.setProperty(a, r[a]) : e.style[a] = r[a])
        } else if (c || t[0] !== "o" || t[1] !== "n") {
            const a = aa(r);
            if ((c || a && r !== null) && !i)
                try {
                    if (e.tagName.includes("-"))
                        e[t] = r;
                    else {
                        const l = r ?? "";
                        t === "list" ? c = !1 : n != null && e[t] == l || (typeof e.__lookupSetter__(t) == "function" ? e[t] = l : e.setAttribute(t, l))
                    }
                } catch {}
            r == null || r === !1 ? r === !1 && e.getAttribute(t) !== "" || e.removeAttribute(t) : (!c || 4 & o || i) && !a && (r = r === !0 ? "" : r,
            e.setAttribute(t, r))
        } else if (t = t[2] === "-" ? t.slice(3) : yl(oo, s) ? s.slice(2) : s[2] + t.slice(3),
        n || r) {
            const a = t.endsWith(Cf);
            t = t.replace(Tp, ""),
            n && De.rel(e, t, n, a),
            r && De.ael(e, t, r, a)
        }
    }
}
, Lp = /\s/, Sl = e => e ? e.split(Lp) : [], Cf = "Capture", Tp = new RegExp(Cf + "$"), _f = (e, t, n) => {
    const r = t.$elm$.nodeType === 11 && t.$elm$.host ? t.$elm$.host : t.$elm$
      , i = e && e.$attrs$ || wl
      , o = t.$attrs$ || wl;
    for (const c of kl(Object.keys(i)))
        c in o || _l(r, c, i[c], void 0, n, t.$flags$);
    for (const c of kl(Object.keys(o)))
        _l(r, c, i[c], o[c], n, t.$flags$)
}
;
function kl(e) {
    return e.includes("ref") ? [...e.filter(t => t !== "ref"), "ref"] : e
}
var ht = !1
  , la = (e, t, n, r) => {
    const i = t.$children$[n];
    let o, c, s = 0;
    if (i.$text$ !== null)
        o = i.$elm$ = Tt.createTextNode(i.$text$);
    else {
        if (ht || (ht = i.$tag$ === "svg"),
        o = i.$elm$ = Tt.createElementNS(ht ? "http://www.w3.org/2000/svg" : "http://www.w3.org/1999/xhtml", i.$tag$),
        ht && i.$tag$ === "foreignObject" && (ht = !1),
        _f(null, i, ht),
        o.getRootNode().querySelector("body"),
        i.$children$)
            for (s = 0; s < i.$children$.length; ++s)
                c = la(e, i, s),
                c && o.appendChild(c);
        i.$tag$ === "svg" ? ht = !1 : o.tagName === "foreignObject" && (ht = !0)
    }
    return o["s-hn"] = ca,
    o
}
  , xl = (e, t, n, r, i, o) => {
    let c, s = e;
    for (s.shadowRoot && s.tagName === ca && (s = s.shadowRoot); i <= o; ++i)
        r[i] && (c = la(null, n, i),
        c && (r[i].$elm$ = c,
        _i(s, c, t)))
}
  , Ml = (e, t, n) => {
    for (let r = t; r <= n; ++r) {
        const i = e[r];
        if (i) {
            const o = i.$elm$;
            o && o.remove()
        }
    }
}
  , ai = (e, t, n=!1) => e.$tag$ === t.$tag$
  , dr = (e, t, n=!1) => {
    const r = t.$elm$ = e.$elm$
      , i = e.$children$
      , o = t.$children$
      , c = t.$tag$
      , s = t.$text$;
    s === null ? (_f(e, t, ht = c === "svg" || c !== "foreignObject" && ht),
    i !== null && o !== null ? ( (a, l, u, d, f=!1) => {
        let h, g = 0, m = 0, w = l.length - 1, p = l[0], k = l[w], C = d.length - 1, R = d[0], N = d[C];
        for (; g <= w && m <= C; )
            p == null ? p = l[++g] : k == null ? k = l[--w] : R == null ? R = d[++m] : N == null ? N = d[--C] : ai(p, R, f) ? (dr(p, R, f),
            p = l[++g],
            R = d[++m]) : ai(k, N, f) ? (dr(k, N, f),
            k = l[--w],
            N = d[--C]) : ai(p, N, f) ? (dr(p, N, f),
            _i(a, p.$elm$, k.$elm$.nextSibling),
            p = l[++g],
            N = d[--C]) : ai(k, R, f) ? (dr(k, R, f),
            _i(a, k.$elm$, p.$elm$),
            k = l[--w],
            R = d[++m]) : (h = la(l && l[m], u, m),
            R = d[++m],
            h && _i(p.$elm$.parentNode, h, p.$elm$));
        g > w ? xl(a, d[C + 1] == null ? null : d[C + 1].$elm$, u, d, m, C) : m > C && Ml(l, g, w)
    }
    )(r, i, t, o, n) : o !== null ? (e.$text$ !== null && (r.textContent = ""),
    xl(r, null, t, o, 0, o.length - 1)) : !n && vp && i !== null && Ml(i, 0, i.length - 1),
    ht && c === "svg" && (ht = !1)) : e.$text$ !== s && (r.data = s)
}
  , _i = (e, t, n) => e?.insertBefore(t, n)
  , Rp = (e, t, n=!1) => {
    const r = e.$hostElement$
      , i = e.$cmpMeta$
      , o = e.$vnode$ || Yi(null, null)
      , c = (s = t) && s.$tag$ === kp ? t : O(null, null, t);
    var s;
    if (ca = r.tagName,
    n && c.$attrs$)
        for (const a of Object.keys(c.$attrs$))
            r.hasAttribute(a) && !["key", "ref", "style", "class"].includes(a) && (c.$attrs$[a] = r[a]);
    c.$tag$ = null,
    c.$flags$ |= 4,
    e.$vnode$ = c,
    c.$elm$ = o.$elm$ = r.shadowRoot || r,
    r["s-sc"],
    1 & i.$flags$,
    dr(o, c, n)
}
  , Sf = (e, t) => {
    t && !e.$onRenderResolve$ && t["s-p"] && t["s-p"].push(new Promise(n => e.$onRenderResolve$ = n))
}
  , ua = (e, t) => (e.$flags$ |= 16,
4 & e.$flags$ ? void (e.$flags$ |= 512) : (Sf(e, e.$ancestorComponent$),
Ep( () => Pp(e, t))))
  , Pp = (e, t) => {
    const n = e.$hostElement$;
    e.$cmpMeta$.$tagName$;
    const r = e.$lazyInstance$;
    if (!r)
        throw new Error(`Can't render component <${n.tagName.toLowerCase()} /> with invalid Stencil runtime! Make sure this imported component is compiled with a \`externalRuntime: true\` flag. For more information, please refer to https://stenciljs.com/docs/custom-elements#externalruntime`);
    return Op(void 0, () => Np(e, r, t))
}
  , Op = (e, t) => Ip(e) ? e.then(t).catch(n => {
    console.error(n),
    t()
}
) : t()
  , Ip = e => e instanceof Promise || e && e.then && typeof e.then == "function"
  , Np = async (e, t, n) => {
    var r;
    const i = e.$hostElement$;
    e.$cmpMeta$.$tagName$;
    const o = i["s-rc"];
    n && Ap(e),
    e.$cmpMeta$.$tagName$,
    Dp(e, t, i, n),
    o && (o.map(c => c()),
    i["s-rc"] = void 0);
    {
        const c = (r = i["s-p"]) != null ? r : []
          , s = () => Bp(e);
        c.length === 0 ? s() : (Promise.all(c).then(s),
        e.$flags$ |= 4,
        c.length = 0)
    }
}
  , Dp = (e, t, n, r) => {
    try {
        t = t.render(),
        e.$flags$ &= -17,
        e.$flags$ |= 2,
        Rp(e, t, r)
    } catch (i) {
        kn(i, e.$hostElement$)
    }
    return null
}
  , Bp = e => {
    e.$cmpMeta$.$tagName$;
    const t = e.$hostElement$
      , n = () => {}
      , r = e.$lazyInstance$
      , i = e.$ancestorComponent$;
    64 & e.$flags$ ? n() : (e.$flags$ |= 64,
    xf(t),
    da(r, "componentDidLoad"),
    e.$onReadyResolve$(t),
    i || kf()),
    e.$onRenderResolve$ && (e.$onRenderResolve$(),
    e.$onRenderResolve$ = void 0),
    512 & e.$flags$ && sa( () => ua(e, !1)),
    e.$flags$ &= -517
}
  , kf = e => {
    xf(Tt.documentElement),
    sa( () => wf(oo, "appload", {
        detail: {
            namespace: "sdk-install-modal-web"
        }
    }))
}
  , da = (e, t, n) => {
    if (e && e[t])
        try {
            return e[t](n)
        } catch (r) {
            kn(r)
        }
}
  , xf = e => {
    var t;
    return e.classList.add((t = mp) != null ? t : "hydrated")
}
  , $p = (e, t, n, r) => {
    const i = dn(e);
    if (!i)
        throw new Error(`Couldn't find host element for "${r.$tagName$}" as it is unknown to this Stencil runtime. This usually happens when integrating a 3rd party Stencil component with another Stencil component or application. Please reach out to the maintainers of the 3rd party Stencil component or report this on the Stencil Discord server (https://chat.stenciljs.com) or comment on this similar [GitHub issue](https://github.com/ionic-team/stencil/issues/5457).`);
    const o = i.$hostElement$
      , c = i.$instanceValues$.get(t)
      , s = i.$flags$
      , a = i.$lazyInstance$;
    var l, u;
    l = n,
    u = r.$members$[t][0],
    n = l == null || aa(l) ? l : 4 & u ? l !== "false" && (l === "" || !!l) : 1 & u ? String(l) : l;
    const d = Number.isNaN(c) && Number.isNaN(n);
    if ((!(8 & s) || c === void 0) && n !== c && !d && (i.$instanceValues$.set(t, n),
    a)) {
        if (r.$watchers$ && 128 & s) {
            const f = r.$watchers$[t];
            f && f.map(h => {
                try {
                    a[h](n, c, t)
                } catch (g) {
                    kn(g, o)
                }
            }
            )
        }
        (18 & s) == 2 && ua(i, !1)
    }
}
  , Mf = (e, t, n) => {
    var r, i;
    const o = e.prototype;
    if (t.$members$ || t.$watchers$ || e.watchers) {
        e.watchers && !t.$watchers$ && (t.$watchers$ = e.watchers);
        const c = Object.entries((r = t.$members$) != null ? r : {});
        if (c.map( ([s,[a]]) => {
            (31 & a || 2 & n && 32 & a) && Object.defineProperty(o, s, {
                get() {
                    return l = s,
                    dn(this).$instanceValues$.get(l);
                    var l
                },
                set(l) {
                    $p(this, s, l, t)
                },
                configurable: !0,
                enumerable: !0
            })
        }
        ),
        1 & n) {
            const s = new Map;
            o.attributeChangedCallback = function(a, l, u) {
                De.jmp( () => {
                    var d;
                    const f = s.get(a);
                    if (this.hasOwnProperty(f))
                        u = this[f],
                        delete this[f];
                    else {
                        if (o.hasOwnProperty(f) && typeof this[f] == "number" && this[f] == u)
                            return;
                        if (f == null) {
                            const h = dn(this)
                              , g = h?.$flags$;
                            if (g && !(8 & g) && 128 & g && u !== l) {
                                const m = h.$lazyInstance$
                                  , w = (d = t.$watchers$) == null ? void 0 : d[a];
                                w?.forEach(p => {
                                    m[p] != null && m[p].call(m, u, l, a)
                                }
                                )
                            }
                            return
                        }
                    }
                    this[f] = (u !== null || typeof this[f] != "boolean") && u
                }
                )
            }
            ,
            e.observedAttributes = Array.from(new Set([...Object.keys((i = t.$watchers$) != null ? i : {}), ...c.filter( ([a,l]) => 15 & l[0]).map( ([a,l]) => {
                const u = l[1] || a;
                return s.set(u, a),
                u
            }
            )]))
        }
    }
    return e
}
  , jp = async (e, t, n, r) => {
    let i;
    if ((32 & t.$flags$) == 0) {
        if (t.$flags$ |= 32,
        n.$lazyBundleId$) {
            const s = ( (a, l, u) => {
                const d = a.$tagName$.replace(/-/g, "_")
                  , f = a.$lazyBundleId$;
                if (!f)
                    return;
                const h = Yo.get(f);
                if (h)
                    return h[d];
                {
                    const g = m => (Yo.set(f, m),
                    m[d]);
                    if (f === "mm-install-modal_3")
                        return Promise.resolve().then(function() {
                            return e2
                        }).then(g, kn)
                }
                return Kf( () => import(`./${f}.entry.js`), []).then(g => (Yo.set(f, g),
                g[d]), kn)
            }
            )(n);
            if (s && "then"in s ? i = await s : i = s,
            !i)
                throw new Error(`Constructor for "${n.$tagName$}#${t.$modeName$}" was not found`);
            i.isProxied || (n.$watchers$ = i.watchers,
            Mf(i, n, 2),
            i.isProxied = !0),
            n.$tagName$,
            t.$flags$ |= 8;
            try {
                new i(t)
            } catch (a) {
                kn(a)
            }
            t.$flags$ &= -9,
            t.$flags$ |= 128,
            As(t.$lazyInstance$)
        } else {
            i = e.constructor;
            const s = e.localName;
            customElements.whenDefined(s).then( () => t.$flags$ |= 128)
        }
        if (i && i.style) {
            let s;
            typeof i.style == "string" && (s = i.style);
            const a = Ef(n);
            Ci.has(a) || (n.$tagName$,
            ( (l, u, d) => {
                let f = Ci.get(l);
                mf && d ? (f = f || new CSSStyleSheet,
                typeof f == "string" ? f = u : f.replaceSync(u)) : f = u,
                Ci.set(l, f)
            }
            )(a, s, !!(1 & n.$flags$)))
        }
    }
    const o = t.$ancestorComponent$
      , c = () => ua(t, !0);
    o && o["s-rc"] ? o["s-rc"].push(c) : c()
}
  , As = e => {
    da(e, "connectedCallback")
}
  , Al = e => {
    da(e, "disconnectedCallback")
}
  , Kp = (e, t={}) => {
    var n;
    const r = []
      , i = t.exclude || []
      , o = oo.customElements
      , c = Tt.head
      , s = c.querySelector("meta[charset]")
      , a = Tt.createElement("style")
      , l = [];
    let u, d = !0;
    Object.assign(De, t),
    De.$resourcesUrl$ = new URL(t.resourcesUrl || "./",Tt.baseURI).href;
    let f = !1;
    if (e.map(h => {
        h[1].map(g => {
            var m;
            const w = {
                $flags$: g[0],
                $tagName$: g[1],
                $members$: g[2],
                $listeners$: g[3]
            };
            4 & w.$flags$ && (f = !0),
            w.$members$ = g[2],
            w.$watchers$ = (m = g[4]) != null ? m : {};
            const p = w.$tagName$
              , k = class extends HTMLElement {
                constructor(C) {
                    if (super(C),
                    this.hasRegisteredEventListeners = !1,
                    ( (R, N) => {
                        const U = {
                            $flags$: 0,
                            $hostElement$: R,
                            $cmpMeta$: N,
                            $instanceValues$: new Map
                        };
                        U.$onReadyPromise$ = new Promise(W => U.$onReadyResolve$ = W),
                        R["s-p"] = [],
                        R["s-rc"] = [],
                        ia.set(R, U)
                    }
                    )(C = this, w),
                    1 & w.$flags$)
                        if (C.shadowRoot) {
                            if (C.shadowRoot.mode !== "open")
                                throw new Error(`Unable to re-use existing shadow root for ${w.$tagName$}! Mode is set to ${C.shadowRoot.mode} but Stencil only supports open shadow roots.`)
                        } else
                            C.attachShadow({
                                mode: "open"
                            })
                }
                connectedCallback() {
                    dn(this),
                    this.hasRegisteredEventListeners || (this.hasRegisteredEventListeners = !0),
                    u && (clearTimeout(u),
                    u = null),
                    d ? l.push(this) : De.jmp( () => (C => {
                        if ((1 & De.$flags$) == 0) {
                            const R = dn(C)
                              , N = R.$cmpMeta$;
                            if (N.$tagName$,
                            1 & R.$flags$)
                                R?.$lazyInstance$ ? As(R.$lazyInstance$) : R?.$onReadyPromise$ && R.$onReadyPromise$.then( () => As(R.$lazyInstance$));
                            else {
                                R.$flags$ |= 1;
                                {
                                    let U = C;
                                    for (; U = U.parentNode || U.host; )
                                        if (U["s-p"]) {
                                            Sf(R, R.$ancestorComponent$ = U);
                                            break
                                        }
                                }
                                N.$members$ && Object.entries(N.$members$).map( ([U,[W]]) => {
                                    if (31 & W && C.hasOwnProperty(U)) {
                                        const V = C[U];
                                        delete C[U],
                                        C[U] = V
                                    }
                                }
                                ),
                                jp(C, R, N)
                            }
                        }
                    }
                    )(this))
                }
                disconnectedCallback() {
                    De.jmp( () => (async C => {
                        if ((1 & De.$flags$) == 0) {
                            const R = dn(C);
                            R?.$lazyInstance$ ? Al(R.$lazyInstance$) : R?.$onReadyPromise$ && R.$onReadyPromise$.then( () => Al(R.$lazyInstance$))
                        }
                    }
                    )(this))
                }
                componentOnReady() {
                    return dn(this).$onReadyPromise$
                }
            }
            ;
            w.$lazyBundleId$ = h[0],
            i.includes(p) || o.get(p) || (r.push(p),
            o.define(p, Mf(k, w, 1)))
        }
        )
    }
    ),
    r.length > 0 && (f && (a.textContent += gf),
    a.textContent += r.sort() + "{visibility:hidden}.hydrated{visibility:inherit}",
    a.innerHTML.length)) {
        a.setAttribute("data-styles", "");
        const h = (n = De.$nonce$) != null ? n : vf(Tt);
        h != null && a.setAttribute("nonce", h),
        c.insertBefore(a, s ? s.nextSibling : c.firstChild)
    }
    d = !1,
    l.length ? l.map(h => h.connectedCallback()) : De.jmp( () => u = setTimeout(kf, 30))
}
;
(function() {
    if (typeof window < "u" && window.Reflect !== void 0 && window.customElements !== void 0) {
        var e = HTMLElement;
        window.HTMLElement = function() {
            return Reflect.construct(e, [], this.constructor)
        }
        ,
        HTMLElement.prototype = e.prototype,
        HTMLElement.prototype.constructor = HTMLElement,
        Object.setPrototypeOf(HTMLElement, e)
    }
}
)();
var Up = Object.freeze({
    __proto__: null,
    defineCustomElements: async (e, t) => {
        if (typeof window < "u")
            return await void 0,
            Kp([["mm-install-modal_3", [[1, "mm-install-modal", {
                link: [1],
                sdkVersion: [1, "sdk-version"],
                preferDesktop: [4, "prefer-desktop"],
                tab: [32],
                isDefaultTab: [32],
                translationsLoaded: [32]
            }, null, {
                preferDesktop: ["updatePreferDesktop"]
            }], [1, "mm-pending-modal", {
                displayOTP: [4, "display-o-t-p"],
                sdkVersion: [1, "sdk-version"],
                otpCode: [1, "otp-code"],
                translationsLoaded: [32]
            }], [1, "mm-select-modal", {
                link: [1],
                sdkVersion: [1, "sdk-version"],
                preferDesktop: [4, "prefer-desktop"],
                tab: [32],
                isDefaultTab: [32],
                translationsLoaded: [32]
            }, null, {
                preferDesktop: ["updatePreferDesktop"]
            }]]]], t)
    }
    ,
    setNonce: e => De.$nonce$ = e
});
const Hp = {
    fontFamily: "Roboto, sans-serif"
}
  , fa = ({className: e}, t) => O("div", {
    style: Hp,
    class: e
}, t)
  , Jo = ({Icon: e, text: t}) => O("div", {
    class: "flexContainer",
    style: {
        padding: "6",
        flexDirection: "row"
    }
}, O("div", {
    class: "flexItem1"
}, O(e, null)), O("div", {
    class: "flexItem11"
}, O("span", {
    style: {
        lineHeight: "2",
        color: "black"
    }
}, t)))
  , Fp = () => O("svg", {
    width: "20",
    height: "18",
    viewBox: "0 0 20 18",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
}, O("path", {
    d: "M20.0002 7.9702V10.0302C20.0002 10.5802 19.5602 11.0302 19.0002 11.0502H17.0402C15.9602 11.0502 14.9702 10.2602 14.8802 9.1802C14.8202 8.5502 15.0602 7.9602 15.4802 7.5502C15.8502 7.1702 16.3602 6.9502 16.9202 6.9502H19.0002C19.5602 6.9702 20.0002 7.4202 20.0002 7.9702Z",
    fill: "#037DD6"
}), O("path", {
    d: "M18.47 12.55H17.04C15.14 12.55 13.54 11.12 13.38 9.3C13.29 8.26 13.67 7.22 14.43 6.48C15.07 5.82 15.96 5.45 16.92 5.45H18.47C18.76 5.45 19 5.21 18.97 4.92C18.75 2.49 17.14 0.83 14.75 0.55C14.51 0.51 14.26 0.5 14 0.5H5C4.72 0.5 4.45 0.52 4.19 0.56C1.64 0.88 0 2.78 0 5.5V12.5C0 15.26 2.24 17.5 5 17.5H14C16.8 17.5 18.73 15.75 18.97 13.08C19 12.79 18.76 12.55 18.47 12.55ZM11 6.75H5C4.59 6.75 4.25 6.41 4.25 6C4.25 5.59 4.59 5.25 5 5.25H11C11.41 5.25 11.75 5.59 11.75 6C11.75 6.41 11.41 6.75 11 6.75Z",
    fill: "#037DD6"
}))
  , zp = () => O("svg", {
    width: "20",
    height: "18",
    viewBox: "0 0 20 18",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
}, O("path", {
    d: "M14.44 0.0999756C12.63 0.0999756 11.01 0.979976 10 2.32998C8.99 0.979976 7.37 0.0999756 5.56 0.0999756C2.49 0.0999756 0 2.59998 0 5.68998C0 6.87998 0.19 7.97998 0.52 8.99998C2.1 14 6.97 16.99 9.38 17.81C9.72 17.93 10.28 17.93 10.62 17.81C13.03 16.99 17.9 14 19.48 8.99998C19.81 7.97998 20 6.87998 20 5.68998C20 2.59998 17.51 0.0999756 14.44 0.0999756Z",
    fill: "#037DD6"
}))
  , qp = () => O("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 20 20",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
}, O("path", {
    d: "M16.28 7.53V6.28C16.28 3.58 15.63 0 10 0C4.37 0 3.72 3.58 3.72 6.28V7.53C0.92 7.88 0 9.3 0 12.79V14.65C0 18.75 1.25 20 5.35 20H14.65C18.75 20 20 18.75 20 14.65V12.79C20 9.3 19.08 7.88 16.28 7.53ZM10 16.74C8.33 16.74 6.98 15.38 6.98 13.72C6.98 12.05 8.34 10.7 10 10.7C11.66 10.7 13.02 12.06 13.02 13.72C13.02 15.39 11.67 16.74 10 16.74ZM5.35 7.44C5.27 7.44 5.2 7.44 5.12 7.44V6.28C5.12 3.35 5.95 1.4 10 1.4C14.05 1.4 14.88 3.35 14.88 6.28V7.45C14.8 7.45 14.73 7.45 14.65 7.45H5.35V7.44Z",
    fill: "#037DD6"
}))
  , Vp = () => O("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
}, O("path", {
    d: "M16.4405 8.8999C20.0405 9.2099 21.5105 11.0599 21.5105 15.1099V15.2399C21.5105 19.7099 19.7205 21.4999 15.2505 21.4999H8.74047C4.27047 21.4999 2.48047 19.7099 2.48047 15.2399V15.1099C2.48047 11.0899 3.93047 9.2399 7.47047 8.9099",
    stroke: "white",
    "stroke-width": "1.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M12 2V14.88",
    stroke: "white",
    "stroke-width": "1.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M15.3504 12.6499L12.0004 15.9999L8.65039 12.6499",
    stroke: "white",
    "stroke-width": "1.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}));
function ha({version: e}) {
    return O("div", {
        style: {
            textAlign: "center",
            color: "#BBC0C5",
            fontSize: "12"
        }
    }, "SDK Version ", e ? `v${e}` : "unknown")
}
const pa = () => O("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 16 16",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
}, O("rect", {
    width: "16",
    height: "16",
    fill: "white"
}), O("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M2.40554 2.40554C2.94627 1.86482 3.82296 1.86482 4.36369 2.40554L8 6.04186L11.6363 2.40554C12.177 1.86482 13.0537 1.86482 13.5945 2.40554C14.1352 2.94627 14.1352 3.82296 13.5945 4.36369L9.95814 8L13.5945 11.6363C14.1352 12.177 14.1352 13.0537 13.5945 13.5945C13.0537 14.1352 12.177 14.1352 11.6363 13.5945L8 9.95814L4.36369 13.5945C3.82296 14.1352 2.94627 14.1352 2.40554 13.5945C1.86482 13.0537 1.86482 12.177 2.40554 11.6363L6.04186 8L2.40554 4.36369C1.86482 3.82296 1.86482 2.94627 2.40554 2.40554Z",
    fill: "#BBC0C5"
}))
  , ga = () => O("svg", {
    width: "273",
    height: "51",
    viewBox: "0 0 273 51",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
}, O("path", {
    d: "M240.882 25.9263C239.472 24.997 237.916 24.3361 236.443 23.5101C235.489 22.9731 234.473 22.4982 233.643 21.8167C232.233 20.6602 232.524 18.3885 233.996 17.3973C236.112 15.993 239.617 16.7777 239.99 19.6483C239.99 19.7102 240.052 19.7515 240.114 19.7515H243.308C243.391 19.7515 243.454 19.6896 243.433 19.607C243.267 17.6244 242.5 15.9723 241.089 14.9191C239.741 13.9072 238.206 13.3702 236.568 13.3702C228.127 13.3702 227.359 22.271 231.901 25.0796C232.42 25.41 236.879 27.6404 238.455 28.611C240.032 29.5816 240.529 31.3576 239.845 32.7619C239.223 34.0423 237.605 34.9303 235.987 34.8271C234.224 34.7238 232.855 33.7738 232.378 32.2869C232.295 32.0185 232.254 31.5022 232.254 31.275C232.254 31.2131 232.192 31.1511 232.129 31.1511H228.666C228.604 31.1511 228.541 31.2131 228.541 31.275C228.541 33.7738 229.164 35.1575 230.864 36.4172C232.461 37.615 234.203 38.1106 236.008 38.1106C240.737 38.1106 243.184 35.4466 243.682 32.6793C244.117 29.974 243.308 27.5371 240.882 25.9263Z",
    fill: "#24292E"
}), O("path", {
    d: "M90.4943 13.8246H88.9595H87.2795C87.2173 13.8246 87.1758 13.8659 87.1551 13.9072L84.3137 23.2416C84.2722 23.3655 84.1063 23.3655 84.0648 23.2416L81.2234 13.9072C81.2026 13.8452 81.1612 13.8246 81.0989 13.8246H79.419H77.8842H75.8102C75.748 13.8246 75.6857 13.8865 75.6857 13.9485V37.7802C75.6857 37.8422 75.748 37.9041 75.8102 37.9041H79.2738C79.336 37.9041 79.3982 37.8422 79.3982 37.7802V19.6689C79.3982 19.5244 79.6056 19.5037 79.6471 19.6276L82.5093 29.024L82.7167 29.6849C82.7374 29.7468 82.7789 29.7675 82.8411 29.7675H85.4959C85.5581 29.7675 85.5996 29.7262 85.6203 29.6849L85.8277 29.024L88.6899 19.6276C88.7313 19.4831 88.9387 19.5244 88.9387 19.6689V37.7802C88.9387 37.8422 89.001 37.9041 89.0632 37.9041H92.5268C92.589 37.9041 92.6513 37.8422 92.6513 37.7802V13.9485C92.6513 13.8865 92.589 13.8246 92.5268 13.8246H90.4943Z",
    fill: "#24292E"
}), O("path", {
    d: "M187.849 13.8246C187.787 13.8246 187.745 13.8659 187.725 13.9072L184.883 23.2416C184.842 23.3655 184.676 23.3655 184.634 23.2416L181.793 13.9072C181.772 13.8452 181.731 13.8246 181.668 13.8246H176.4C176.338 13.8246 176.276 13.8865 176.276 13.9485V37.7802C176.276 37.8422 176.338 37.9041 176.4 37.9041H179.864C179.926 37.9041 179.988 37.8422 179.988 37.7802V19.6689C179.988 19.5244 180.196 19.5037 180.237 19.6276L183.099 29.024L183.307 29.6849C183.328 29.7468 183.369 29.7675 183.431 29.7675H186.086C186.148 29.7675 186.19 29.7262 186.211 29.6849L186.418 29.024L189.28 19.6276C189.322 19.4831 189.529 19.5244 189.529 19.6689V37.7802C189.529 37.8422 189.591 37.9041 189.653 37.9041H193.117C193.179 37.9041 193.241 37.8422 193.241 37.7802V13.9485C193.241 13.8865 193.179 13.8246 193.117 13.8246H187.849Z",
    fill: "#24292E"
}), O("path", {
    d: "M143.174 13.8246H136.724H133.261H126.81C126.748 13.8246 126.686 13.8865 126.686 13.9485V16.9223C126.686 16.9843 126.748 17.0462 126.81 17.0462H133.136V37.7802C133.136 37.8422 133.198 37.9041 133.261 37.9041H136.724C136.786 37.9041 136.849 37.8422 136.849 37.7802V17.0462H143.174C143.237 17.0462 143.299 16.9843 143.299 16.9223V13.9485C143.299 13.8865 143.257 13.8246 143.174 13.8246Z",
    fill: "#24292E"
}), O("path", {
    d: "M163.604 37.9041H166.756C166.839 37.9041 166.901 37.8215 166.881 37.7389L160.368 13.8245C160.347 13.7626 160.306 13.7419 160.244 13.7419H159.041H156.925H155.722C155.66 13.7419 155.619 13.7832 155.598 13.8245L149.085 37.7389C149.065 37.8215 149.127 37.9041 149.21 37.9041H152.362C152.425 37.9041 152.466 37.8628 152.487 37.8215L154.374 30.862C154.395 30.8 154.436 30.7794 154.499 30.7794H161.467C161.53 30.7794 161.571 30.8207 161.592 30.862L163.479 37.8215C163.5 37.8628 163.562 37.9041 163.604 37.9041ZM155.328 27.3719L157.859 18.0581C157.9 17.9342 158.066 17.9342 158.107 18.0581L160.638 27.3719C160.659 27.4545 160.596 27.5371 160.513 27.5371H155.453C155.37 27.5371 155.308 27.4545 155.328 27.3719Z",
    fill: "#24292E"
}), O("path", {
    d: "M217.362 37.9041H220.515C220.598 37.9041 220.66 37.8215 220.639 37.7389L214.127 13.8245C214.106 13.7626 214.065 13.7419 214.002 13.7419H212.8H210.684H209.481C209.419 13.7419 209.377 13.7832 209.357 13.8245L202.844 37.7389C202.823 37.8215 202.886 37.9041 202.969 37.9041H206.121C206.183 37.9041 206.225 37.8628 206.246 37.8215L208.133 30.862C208.154 30.8 208.195 30.7794 208.257 30.7794H215.226C215.288 30.7794 215.33 30.8207 215.351 30.862L217.238 37.8215C217.259 37.8628 217.3 37.9041 217.362 37.9041ZM209.087 27.3719L211.617 18.0581C211.659 17.9342 211.825 17.9342 211.866 18.0581L214.397 27.3719C214.417 27.4545 214.355 27.5371 214.272 27.5371H209.211C209.129 27.5371 209.066 27.4545 209.087 27.3719Z",
    fill: "#24292E"
}), O("path", {
    d: "M106.713 34.3727V26.9795C106.713 26.9176 106.775 26.8556 106.837 26.8556H116.067C116.129 26.8556 116.191 26.7936 116.191 26.7317V23.7579C116.191 23.6959 116.129 23.634 116.067 23.634H106.837C106.775 23.634 106.713 23.572 106.713 23.5101V17.1907C106.713 17.1288 106.775 17.0668 106.837 17.0668H117.332C117.394 17.0668 117.457 17.0049 117.457 16.9429V13.9691C117.457 13.9072 117.394 13.8452 117.332 13.8452H106.713H103.125C103.063 13.8452 103.001 13.9072 103.001 13.9691V17.0668V23.6546V26.8763V34.5173V37.7802C103.001 37.8422 103.063 37.9041 103.125 37.9041H106.713H117.768C117.83 37.9041 117.892 37.8422 117.892 37.7802V34.6412C117.892 34.5792 117.83 34.5173 117.768 34.5173H106.817C106.755 34.4966 106.713 34.4553 106.713 34.3727Z",
    fill: "#24292E"
}), O("path", {
    d: "M272.532 37.6976L260.544 25.3687C260.502 25.3274 260.502 25.2448 260.544 25.2035L271.329 14.0517C271.412 13.9691 271.349 13.8452 271.246 13.8452H266.828C266.787 13.8452 266.766 13.8659 266.745 13.8865L257.599 23.3449C257.516 23.4275 257.391 23.3655 257.391 23.2623V13.9691C257.391 13.9072 257.329 13.8452 257.267 13.8452H253.803C253.741 13.8452 253.679 13.9072 253.679 13.9691V37.8009C253.679 37.8628 253.741 37.9248 253.803 37.9248H257.267C257.329 37.9248 257.391 37.8628 257.391 37.8009V27.3099C257.391 27.2067 257.536 27.1447 257.599 27.2273L267.969 37.8835C267.989 37.9041 268.031 37.9248 268.052 37.9248H272.469C272.552 37.9041 272.615 37.7596 272.532 37.6976Z",
    fill: "#24292E"
}), O("path", {
    d: "M52.021 1L31.0526 16.4886L34.9517 7.36063L52.021 1Z",
    fill: "#E17726",
    stroke: "#E17726",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M3.65491 1L24.4366 16.6331L20.7241 7.36063L3.65491 1Z",
    fill: "#E27625",
    stroke: "#E27625",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M44.4716 36.9127L38.8925 45.4211L50.8389 48.7047L54.261 37.0986L44.4716 36.9127Z",
    fill: "#E27625",
    stroke: "#E27625",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M1.43555 37.0986L4.83695 48.7047L16.7626 45.4211L11.2042 36.9127L1.43555 37.0986Z",
    fill: "#E27625",
    stroke: "#E27625",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M16.1197 22.5395L12.8013 27.5371L24.6232 28.074L24.2292 15.3734L16.1197 22.5395Z",
    fill: "#E27625",
    stroke: "#E27625",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M39.5561 22.5394L31.3222 15.2288L31.0526 28.0739L42.8746 27.537L39.5561 22.5394Z",
    fill: "#E27625",
    stroke: "#E27625",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M16.7626 45.4212L23.918 41.9724L17.7582 37.1813L16.7626 45.4212Z",
    fill: "#E27625",
    stroke: "#E27625",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M31.7578 41.9724L38.8925 45.4212L37.9177 37.1813L31.7578 41.9724Z",
    fill: "#E27625",
    stroke: "#E27625",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M38.8923 45.4212L31.7577 41.9724L32.3384 46.5983L32.2762 48.5602L38.8923 45.4212Z",
    fill: "#D5BFB2",
    stroke: "#D5BFB2",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M16.7625 45.4212L23.3994 48.5602L23.3579 46.5983L23.9179 41.9724L16.7625 45.4212Z",
    fill: "#D5BFB2",
    stroke: "#D5BFB2",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M23.5239 34.1249L17.5922 32.3902L21.7818 30.4696L23.5239 34.1249Z",
    fill: "#233447",
    stroke: "#233447",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M32.1517 34.1249L33.8939 30.4696L38.1042 32.3902L32.1517 34.1249Z",
    fill: "#233447",
    stroke: "#233447",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M16.7626 45.4212L17.7996 36.9128L11.2042 37.0987L16.7626 45.4212Z",
    fill: "#CC6228",
    stroke: "#CC6228",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M37.8761 36.9128L38.8924 45.4212L44.4715 37.0987L37.8761 36.9128Z",
    fill: "#CC6228",
    stroke: "#CC6228",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M42.8745 27.5371L31.0526 28.074L32.1518 34.1249L33.894 30.4696L38.1042 32.3902L42.8745 27.5371Z",
    fill: "#CC6228",
    stroke: "#CC6228",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M17.5922 32.3902L21.7817 30.4696L23.5239 34.1249L24.6232 28.074L12.8012 27.5371L17.5922 32.3902Z",
    fill: "#CC6228",
    stroke: "#CC6228",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M12.8013 27.5371L17.7582 37.1813L17.5923 32.3902L12.8013 27.5371Z",
    fill: "#E27525",
    stroke: "#E27525",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M38.1044 32.3902L37.9177 37.1813L42.8746 27.5371L38.1044 32.3902Z",
    fill: "#E27525",
    stroke: "#E27525",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M24.6232 28.0741L23.524 34.125L24.9136 41.2703L25.2247 31.8533L24.6232 28.0741Z",
    fill: "#E27525",
    stroke: "#E27525",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M31.0526 28.0741L30.4719 31.8327L30.7623 41.2703L32.1519 34.125L31.0526 28.0741Z",
    fill: "#E27525",
    stroke: "#E27525",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M32.1519 34.1249L30.7623 41.2702L31.7578 41.9724L37.9177 37.1813L38.1043 32.3901L32.1519 34.1249Z",
    fill: "#F5841F",
    stroke: "#F5841F",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M17.5922 32.3901L17.7581 37.1813L23.918 41.9724L24.9135 41.2702L23.5239 34.1249L17.5922 32.3901Z",
    fill: "#F5841F",
    stroke: "#F5841F",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M32.2763 48.5602L32.3385 46.5983L31.7993 46.1439H23.8765L23.358 46.5983L23.3995 48.5602L16.7626 45.4211L19.0855 47.3211L23.7935 50.5633H31.8615L36.5903 47.3211L38.8924 45.4211L32.2763 48.5602Z",
    fill: "#C0AC9D",
    stroke: "#C0AC9D",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M31.7578 41.9724L30.7622 41.2703H24.9135L23.918 41.9724L23.358 46.5983L23.8765 46.144H31.7993L32.3385 46.5983L31.7578 41.9724Z",
    fill: "#24292E",
    stroke: "#24292E",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M52.9128 17.5005L54.6757 8.95079L52.021 1L31.7578 15.9723L39.5561 22.5394L50.5692 25.7404L52.9958 22.9111L51.938 22.147L53.618 20.6188L52.3321 19.6276L54.0121 18.3472L52.9128 17.5005Z",
    fill: "#763E1A",
    stroke: "#763E1A",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M1 8.95079L2.78366 17.5005L1.64295 18.3472L3.34365 19.6276L2.05775 20.6188L3.73771 22.147L2.67996 22.9111L5.10657 25.7404L16.1196 22.5394L23.918 15.9723L3.65475 1L1 8.95079Z",
    fill: "#763E1A",
    stroke: "#763E1A",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M50.5692 25.7404L39.5561 22.5394L42.8746 27.5371L37.9177 37.1813L44.4716 37.0987H54.261L50.5692 25.7404Z",
    fill: "#F5841F",
    stroke: "#F5841F",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M16.1196 22.5394L5.10651 25.7404L1.43549 37.0987H11.2041L17.7581 37.1813L12.8011 27.5371L16.1196 22.5394Z",
    fill: "#F5841F",
    stroke: "#F5841F",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M31.0526 28.0741L31.7578 15.9724L34.9518 7.36072H20.7239L23.9179 15.9724L24.6231 28.0741L24.8927 31.8739L24.9135 41.2703H30.7622L30.783 31.8739L31.0526 28.0741Z",
    fill: "#F5841F",
    stroke: "#F5841F",
    "stroke-width": "0.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}));
function vn(e, t) {
    return e.toString(2).padStart(t, "0")
}
function Ll(e, t) {
    const n = e % t;
    return n >= 0 ? n : t + n
}
function it(e, t) {
    return new Array(e).fill(t)
}
function Tl(...e) {
    let t = 0;
    for (const r of e)
        t = Math.max(t, r.length);
    const n = [];
    for (let r = 0; r < t; r++)
        for (const i of e)
            r >= i.length || n.push(i[r]);
    return new Uint8Array(n)
}
function Rl(e, t, n) {
    if (n < 0 || n + t.length > e.length)
        return !1;
    for (let r = 0; r < t.length; r++)
        if (t[r] !== e[n + r])
            return !1;
    return !0
}
function Pl(e) {
    return {
        has: t => e.includes(t),
        decode: t => {
            if (!Array.isArray(t) || t.length && typeof t[0] != "string")
                throw new Error("alphabet.decode input should be array of strings");
            return t.map(n => {
                if (typeof n != "string")
                    throw new Error(`alphabet.decode: not string element=${n}`);
                const r = e.indexOf(n);
                if (r === -1)
                    throw new Error(`Unknown letter: "${n}". Allowed: ${e}`);
                return r
            }
            )
        }
        ,
        encode: t => {
            if (!Array.isArray(t) || t.length && typeof t[0] != "number")
                throw new Error("alphabet.encode input should be an array of numbers");
            return t.map(n => {
                if (function(r) {
                    if (!Number.isSafeInteger(r))
                        throw new Error(`Wrong integer: ${r}`)
                }(n),
                n < 0 || n >= e.length)
                    throw new Error(`Digit index outside alphabet: ${n} (alphabet: ${e.length})`);
                return e[n]
            }
            )
        }
    }
}
class nt {
    static size(t, n) {
        if (typeof t == "number" && (t = {
            height: t,
            width: t
        }),
        !Number.isSafeInteger(t.height) && t.height !== 1 / 0)
            throw new Error(`Bitmap: wrong height=${t.height} (${typeof t.height})`);
        if (!Number.isSafeInteger(t.width) && t.width !== 1 / 0)
            throw new Error(`Bitmap: wrong width=${t.width} (${typeof t.width})`);
        return n !== void 0 && (t = {
            width: Math.min(t.width, n.width),
            height: Math.min(t.height, n.height)
        }),
        t
    }
    static fromString(t) {
        const n = (t = t.replace(/^\n+/g, "").replace(/\n+$/g, "")).split(`
`)
          , r = n.length
          , i = new Array(r);
        let o;
        for (const c of n) {
            const s = c.split("").map(a => {
                if (a === "X")
                    return !0;
                if (a === " ")
                    return !1;
                if (a !== "?")
                    throw new Error(`Bitmap.fromString: unknown symbol=${a}`)
            }
            );
            if (o && s.length !== o)
                throw new Error(`Bitmap.fromString different row sizes: width=${o} cur=${s.length}`);
            o = s.length,
            i.push(s)
        }
        return o || (o = 0),
        new nt({
            height: r,
            width: o
        },i)
    }
    constructor(t, n) {
        const {height: r, width: i} = nt.size(t);
        this.data = n || Array.from({
            length: r
        }, () => it(i, void 0)),
        this.height = r,
        this.width = i
    }
    point(t) {
        return this.data[t.y][t.x]
    }
    isInside(t) {
        return 0 <= t.x && t.x < this.width && 0 <= t.y && t.y < this.height
    }
    size(t) {
        if (!t)
            return {
                height: this.height,
                width: this.width
            };
        const {x: n, y: r} = this.xy(t);
        return {
            height: this.height - r,
            width: this.width - n
        }
    }
    xy(t) {
        if (typeof t == "number" && (t = {
            x: t,
            y: t
        }),
        !Number.isSafeInteger(t.x))
            throw new Error(`Bitmap: wrong x=${t.x}`);
        if (!Number.isSafeInteger(t.y))
            throw new Error(`Bitmap: wrong y=${t.y}`);
        return t.x = Ll(t.x, this.width),
        t.y = Ll(t.y, this.height),
        t
    }
    rect(t, n, r) {
        const {x: i, y: o} = this.xy(t)
          , {height: c, width: s} = nt.size(n, this.size({
            x: i,
            y: o
        }));
        for (let a = 0; a < c; a++)
            for (let l = 0; l < s; l++)
                this.data[o + a][i + l] = typeof r == "function" ? r({
                    x: l,
                    y: a
                }, this.data[o + a][i + l]) : r;
        return this
    }
    rectRead(t, n, r) {
        return this.rect(t, n, (i, o) => (r(i, o),
        o))
    }
    hLine(t, n, r) {
        return this.rect(t, {
            width: n,
            height: 1
        }, r)
    }
    vLine(t, n, r) {
        return this.rect(t, {
            width: 1,
            height: n
        }, r)
    }
    border(t=2, n) {
        const r = this.height + 2 * t
          , i = this.width + 2 * t
          , o = it(t, n)
          , c = Array.from({
            length: t
        }, () => it(i, n));
        return new nt({
            height: r,
            width: i
        },[...c, ...this.data.map(s => [...o, ...s, ...o]), ...c])
    }
    embed(t, n) {
        return this.rect(t, n.size(), ({x: r, y: i}) => n.data[i][r])
    }
    rectSlice(t, n=this.size()) {
        const r = new nt(nt.size(n, this.size(this.xy(t))));
        return this.rect(t, n, ({x: i, y: o}, c) => r.data[o][i] = c),
        r
    }
    inverse() {
        const {height: t, width: n} = this;
        return new nt({
            height: n,
            width: t
        }).rect({
            x: 0,
            y: 0
        }, 1 / 0, ({x: r, y: i}) => this.data[r][i])
    }
    scale(t) {
        if (!Number.isSafeInteger(t) || t > 1024)
            throw new Error(`Wrong scale factor: ${t}`);
        const {height: n, width: r} = this;
        return new nt({
            height: t * n,
            width: t * r
        }).rect({
            x: 0,
            y: 0
        }, 1 / 0, ({x: i, y: o}) => this.data[Math.floor(o / t)][Math.floor(i / t)])
    }
    clone() {
        return new nt(this.size()).rect({
            x: 0,
            y: 0
        }, this.size(), ({x: t, y: n}) => this.data[n][t])
    }
    assertDrawn() {
        this.rectRead(0, 1 / 0, (t, n) => {
            if (typeof n != "boolean")
                throw new Error("Invalid color type=" + typeof n)
        }
        )
    }
    toString() {
        return this.data.map(t => t.map(n => n === void 0 ? "?" : n ? "X" : " ").join("")).join(`
`)
    }
    toASCII() {
        const {height: t, width: n, data: r} = this;
        let i = "";
        for (let o = 0; o < t; o += 2) {
            for (let c = 0; c < n; c++) {
                const s = r[o][c]
                  , a = o + 1 >= t || r[o + 1][c];
                s || a ? !s && a ? i += "▀" : s && !a ? i += "▄" : s && a && (i += " ") : i += "█"
            }
            i += `
`
        }
        return i
    }
    toTerm() {
        const t = "\x1B[0m"
          , n = `\x1B[1;47m  ${t}`
          , r = `\x1B[40m  ${t}`;
        return this.data.map(i => i.map(o => o ? r : n).join("")).join(`
`)
    }
    toSVG() {
        let t = `<svg xmlns:svg="http://www.w3.org/2000/svg" viewBox="0 0 ${this.width} ${this.height}" version="1.1" xmlns="http://www.w3.org/2000/svg">`;
        return this.rectRead(0, 1 / 0, ({x: n, y: r}, i) => {
            i && (t += `<rect x="${n}" y="${r}" width="1" height="1" />`)
        }
        ),
        t += "</svg>",
        t
    }
    toGIF() {
        const t = s => [255 & s, s >>> 8 & 255]
          , n = [...t(this.width), ...t(this.height)]
          , r = [];
        this.rectRead(0, 1 / 0, (s, a) => r.push(+(a === !0)));
        const i = 126
          , o = [71, 73, 70, 56, 55, 97, ...n, 246, 0, 0, 255, 255, 255, ...it(381, 0), 44, 0, 0, 0, 0, ...n, 0, 7]
          , c = Math.floor(r.length / i);
        for (let s = 0; s < c; s++)
            o.push(127, 128, ...r.slice(i * s, i * (s + 1)).map(a => +a));
        return o.push(r.length % i + 1, 128, ...r.slice(c * i).map(s => +s)),
        o.push(1, 129, 0, 59),
        new Uint8Array(o)
    }
    toImage(t=!1) {
        const {height: n, width: r} = this.size()
          , i = new Uint8Array(n * r * (t ? 3 : 4));
        let o = 0;
        for (let c = 0; c < n; c++)
            for (let s = 0; s < r; s++) {
                const a = this.data[c][s] ? 0 : 255;
                i[o++] = a,
                i[o++] = a,
                i[o++] = a,
                t || (i[o++] = 255)
            }
        return {
            height: n,
            width: r,
            data: i
        }
    }
}
const Ol = ["low", "medium", "quartile", "high"]
  , Il = ["numeric", "alphanumeric", "byte", "kanji", "eci"]
  , Wp = [26, 44, 70, 100, 134, 172, 196, 242, 292, 346, 404, 466, 532, 581, 655, 733, 815, 901, 991, 1085, 1156, 1258, 1364, 1474, 1588, 1706, 1828, 1921, 2051, 2185, 2323, 2465, 2611, 2761, 2876, 3034, 3196, 3362, 3532, 3706]
  , Gp = {
    low: [7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
    medium: [10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
    quartile: [13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
    high: [17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
}
  , Zp = {
    low: [1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
    medium: [1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
    quartile: [1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
    high: [1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
}
  , He = {
    size: {
        encode: e => 21 + 4 * (e - 1),
        decode: e => (e - 17) / 4
    },
    sizeType: e => Math.floor((e + 7) / 17),
    alignmentPatterns(e) {
        if (e === 1)
            return [];
        const t = He.size.encode(e) - 6 - 1
          , n = t - 6
          , r = Math.ceil(n / 28);
        let i = Math.floor(n / r);
        i % 2 ? i += 1 : n % r * 2 >= r && (i += 2);
        const o = [6];
        for (let c = 1; c < r; c++)
            o.push(t - (r - c) * i);
        return o.push(t),
        o
    },
    ECCode: {
        low: 1,
        medium: 0,
        quartile: 3,
        high: 2
    },
    formatMask: 21522,
    formatBits(e, t) {
        const n = He.ECCode[e] << 3 | t;
        let r = n;
        for (let i = 0; i < 10; i++)
            r = r << 1 ^ 1335 * (r >> 9);
        return (n << 10 | r) ^ He.formatMask
    },
    versionBits(e) {
        let t = e;
        for (let n = 0; n < 12; n++)
            t = t << 1 ^ 7973 * (t >> 11);
        return e << 12 | t
    },
    alphabet: {
        numeric: Pl("0123456789"),
        alphanumerc: Pl("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:")
    },
    lengthBits: (e, t) => ({
        numeric: [10, 12, 14],
        alphanumeric: [9, 11, 13],
        byte: [8, 16, 16],
        kanji: [8, 10, 12],
        eci: [0, 0, 0]
    })[t][He.sizeType(e)],
    modeBits: {
        numeric: "0001",
        alphanumeric: "0010",
        byte: "0100",
        kanji: "1000",
        eci: "0111"
    },
    capacity(e, t) {
        const n = Wp[e - 1]
          , r = Gp[t][e - 1]
          , i = Zp[t][e - 1]
          , o = Math.floor(n / i) - r
          , c = i - n % i;
        return {
            words: r,
            numBlocks: i,
            shortBlocks: c,
            blockLen: o,
            capacity: 8 * (n - r * i),
            total: (r + o) * i + i - c
        }
    }
}
  , Ls = [ (e, t) => (e + t) % 2 == 0, (e, t) => t % 2 == 0, (e, t) => e % 3 == 0, (e, t) => (e + t) % 3 == 0, (e, t) => (Math.floor(t / 2) + Math.floor(e / 3)) % 2 == 0, (e, t) => e * t % 2 + e * t % 3 == 0, (e, t) => (e * t % 2 + e * t % 3) % 2 == 0, (e, t) => ((e + t) % 2 + e * t % 3) % 2 == 0]
  , oe = {
    tables: (e => {
        const t = it(256, 0)
          , n = it(256, 0);
        for (let r = 0, i = 1; r < 256; r++)
            t[r] = i,
            n[i] = r,
            i <<= 1,
            256 & i && (i ^= 285);
        return {
            exp: t,
            log: n
        }
    }
    )(),
    exp: e => oe.tables.exp[e],
    log(e) {
        if (e === 0)
            throw new Error(`GF.log: wrong arg=${e}`);
        return oe.tables.log[e] % 255
    },
    mul: (e, t) => e === 0 || t === 0 ? 0 : oe.tables.exp[(oe.tables.log[e] + oe.tables.log[t]) % 255],
    add: (e, t) => e ^ t,
    pow: (e, t) => oe.tables.exp[oe.tables.log[e] * t % 255],
    inv(e) {
        if (e === 0)
            throw new Error(`GF.inverse: wrong arg=${e}`);
        return oe.tables.exp[255 - oe.tables.log[e]]
    },
    polynomial(e) {
        if (e.length == 0)
            throw new Error("GF.polymomial: wrong length");
        if (e[0] !== 0)
            return e;
        let t = 0;
        for (; t < e.length - 1 && e[t] == 0; t++)
            ;
        return e.slice(t)
    },
    monomial(e, t) {
        if (e < 0)
            throw new Error(`GF.monomial: wrong degree=${e}`);
        if (t == 0)
            return [0];
        let n = it(e + 1, 0);
        return n[0] = t,
        oe.polynomial(n)
    },
    degree: e => e.length - 1,
    coefficient: (e, t) => e[oe.degree(e) - t],
    mulPoly(e, t) {
        if (e[0] === 0 || t[0] === 0)
            return [0];
        const n = it(e.length + t.length - 1, 0);
        for (let r = 0; r < e.length; r++)
            for (let i = 0; i < t.length; i++)
                n[r + i] = oe.add(n[r + i], oe.mul(e[r], t[i]));
        return oe.polynomial(n)
    },
    mulPolyScalar(e, t) {
        if (t == 0)
            return [0];
        if (t == 1)
            return e;
        const n = it(e.length, 0);
        for (let r = 0; r < e.length; r++)
            n[r] = oe.mul(e[r], t);
        return oe.polynomial(n)
    },
    mulPolyMonomial(e, t, n) {
        if (t < 0)
            throw new Error("GF.mulPolyMonomial: wrong degree");
        if (n == 0)
            return [0];
        const r = it(e.length + t, 0);
        for (let i = 0; i < e.length; i++)
            r[i] = oe.mul(e[i], n);
        return oe.polynomial(r)
    },
    addPoly(e, t) {
        if (e[0] === 0)
            return t;
        if (t[0] === 0)
            return e;
        let n = e
          , r = t;
        n.length > r.length && ([n,r] = [r, n]);
        let i = it(r.length, 0)
          , o = r.length - n.length
          , c = r.slice(0, o);
        for (let s = 0; s < c.length; s++)
            i[s] = c[s];
        for (let s = o; s < r.length; s++)
            i[s] = oe.add(n[s - o], r[s]);
        return oe.polynomial(i)
    },
    remainderPoly(e, t) {
        const n = Array.from(e);
        for (let r = 0; r < e.length - t.length + 1; r++) {
            const i = n[r];
            if (i !== 0)
                for (let o = 1; o < t.length; o++)
                    t[o] !== 0 && (n[r + o] = oe.add(n[r + o], oe.mul(t[o], i)))
        }
        return n.slice(e.length - t.length + 1, n.length)
    },
    divisorPoly(e) {
        let t = [1];
        for (let n = 0; n < e; n++)
            t = oe.mulPoly(t, [1, oe.pow(2, n)]);
        return t
    },
    evalPoly(e, t) {
        if (t == 0)
            return oe.coefficient(e, 0);
        let n = e[0];
        for (let r = 1; r < e.length; r++)
            n = oe.add(oe.mul(t, n), e[r]);
        return n
    },
    euclidian(e, t, n) {
        oe.degree(e) < oe.degree(t) && ([e,t] = [t, e]);
        let r = e
          , i = t
          , o = [0]
          , c = [1];
        for (; 2 * oe.degree(i) >= n; ) {
            let l = r
              , u = o;
            if (r = i,
            o = c,
            r[0] === 0)
                throw new Error("rLast[0] === 0");
            i = l;
            let d = [0];
            const f = oe.inv(r[0]);
            for (; oe.degree(i) >= oe.degree(r) && i[0] !== 0; ) {
                const h = oe.degree(i) - oe.degree(r)
                  , g = oe.mul(i[0], f);
                d = oe.addPoly(d, oe.monomial(h, g)),
                i = oe.addPoly(i, oe.mulPolyMonomial(r, h, g))
            }
            if (d = oe.mulPoly(d, o),
            c = oe.addPoly(d, u),
            oe.degree(i) >= oe.degree(r))
                throw new Error(`Division failed r: ${i}, rLast: ${r}`)
        }
        const s = oe.coefficient(c, 0);
        if (s == 0)
            throw new Error("sigmaTilde(0) was zero");
        const a = oe.inv(s);
        return [oe.mulPolyScalar(c, a), oe.mulPolyScalar(i, a)]
    }
};
function Yp(e, t) {
    const {words: n, shortBlocks: r, numBlocks: i, blockLen: o, total: c} = He.capacity(e, t)
      , s = (a = n,
    {
        encode(l) {
            const u = oe.divisorPoly(a)
              , d = Array.from(l);
            return d.push(...u.slice(0, -1).fill(0)),
            Uint8Array.from(oe.remainderPoly(d, u))
        },
        decode(l) {
            const u = l.slice()
              , d = oe.polynomial(Array.from(l));
            let f = it(a, 0)
              , h = !1;
            for (let C = 0; C < a; C++) {
                const R = oe.evalPoly(d, oe.exp(C));
                f[f.length - 1 - C] = R,
                R !== 0 && (h = !0)
            }
            if (!h)
                return u;
            f = oe.polynomial(f);
            const g = oe.monomial(a, 1)
              , [m,w] = oe.euclidian(g, f, a)
              , p = it(oe.degree(m), 0);
            let k = 0;
            for (let C = 1; C < 256 && k < p.length; C++)
                oe.evalPoly(m, C) === 0 && (p[k++] = oe.inv(C));
            if (k !== p.length)
                throw new Error("RS.decode: wrong errors number");
            for (let C = 0; C < p.length; C++) {
                const R = u.length - 1 - oe.log(p[C]);
                if (R < 0)
                    throw new Error("RS.decode: wrong error location");
                const N = oe.inv(p[C]);
                let U = 1;
                for (let W = 0; W < p.length; W++)
                    C !== W && (U = oe.mul(U, oe.add(1, oe.mul(p[W], N))));
                u[R] = oe.add(u[R], oe.mul(oe.evalPoly(w, N), oe.inv(U)))
            }
            return u
        }
    });
    var a;
    return {
        encode(l) {
            const u = []
              , d = [];
            for (let m = 0; m < i; m++) {
                const w = o + (m < r ? 0 : 1);
                u.push(l.subarray(0, w)),
                d.push(s.encode(l.subarray(0, w))),
                l = l.subarray(w)
            }
            const f = Tl(...u)
              , h = Tl(...d)
              , g = new Uint8Array(f.length + h.length);
            return g.set(f),
            g.set(h, f.length),
            g
        },
        decode(l) {
            if (l.length !== c)
                throw new Error(`interleave.decode: len(data)=${l.length}, total=${c}`);
            const u = [];
            for (let h = 0; h < i; h++) {
                const g = h < r;
                u.push(new Uint8Array(n + o + (g ? 0 : 1)))
            }
            let d = 0;
            for (let h = 0; h < o; h++)
                for (let g = 0; g < i; g++)
                    u[g][h] = l[d++];
            for (let h = r; h < i; h++)
                u[h][o] = l[d++];
            for (let h = o; h < o + n; h++)
                for (let g = 0; g < i; g++) {
                    const m = g < r;
                    u[g][h + (m ? 0 : 1)] = l[d++]
                }
            const f = [];
            for (const h of u)
                f.push(...Array.from(s.decode(h)).slice(0, -n));
            return Uint8Array.from(f)
        }
    }
}
function Nl(e, t, n, r) {
    let i = ""
      , o = n.length;
    if (r === "numeric") {
        const d = He.alphabet.numeric.decode(n.split(""))
          , f = d.length;
        for (let h = 0; h < f - 2; h += 3)
            i += vn(100 * d[h] + 10 * d[h + 1] + d[h + 2], 10);
        f % 3 == 1 ? i += vn(d[f - 1], 4) : f % 3 == 2 && (i += vn(10 * d[f - 2] + d[f - 1], 7))
    } else if (r === "alphanumeric") {
        const d = He.alphabet.alphanumerc.decode(n.split(""))
          , f = d.length;
        for (let h = 0; h < f - 1; h += 2)
            i += vn(45 * d[h] + d[h + 1], 11);
        f % 2 == 1 && (i += vn(d[f - 1], 6))
    } else {
        if (r !== "byte")
            throw new Error("encode: unsupported type");
        {
            const d = function(f) {
                if (typeof f != "string")
                    throw new Error("utf8ToBytes expected string, got " + typeof f);
                return new Uint8Array(new TextEncoder().encode(f))
            }(n);
            o = d.length,
            i = Array.from(d).map(f => vn(f, 8)).join("")
        }
    }
    const {capacity: c} = He.capacity(e, t)
      , s = vn(o, He.lengthBits(e, r));
    let a = He.modeBits[r] + s + i;
    if (a.length > c)
        throw new Error("Capacity overflow");
    a += "0".repeat(Math.min(4, Math.max(0, c - a.length))),
    a.length % 8 && (a += "0".repeat(8 - a.length % 8));
    const l = "1110110000010001";
    for (let d = 0; a.length !== c; d++)
        a += l[d % 16];
    const u = Uint8Array.from(a.match(/(.{8})/g).map(d => +`0b${d}`));
    return Yp(e, t).encode(u)
}
function Dl(e, t, n, r, i=!1) {
    const o = function(a, l, u, d=!1) {
        const f = He.size.encode(a);
        let h = new nt(f + 2);
        const g = new nt(3).rect(0, 3, !0).border(1, !1).border(1, !0).border(1, !1);
        h = h.embed(0, g).embed({
            x: -g.width,
            y: 0
        }, g).embed({
            x: 0,
            y: -g.height
        }, g),
        h = h.rectSlice(1, f);
        const m = new nt(1).rect(0, 1, !0).border(1, !1).border(1, !0)
          , w = He.alignmentPatterns(a);
        for (const p of w)
            for (const k of w)
                h.data[p][k] === void 0 && h.embed({
                    x: k - 2,
                    y: p - 2
                }, m);
        h = h.hLine({
            x: 0,
            y: 6
        }, 1 / 0, ({x: p}, k) => k === void 0 ? p % 2 == 0 : k).vLine({
            x: 6,
            y: 0
        }, 1 / 0, ({y: p}, k) => k === void 0 ? p % 2 == 0 : k);
        {
            const p = He.formatBits(l, u)
              , k = C => !d && (p >> C & 1) == 1;
            for (let C = 0; C < 6; C++)
                h.data[C][8] = k(C);
            for (let C = 6; C < 8; C++)
                h.data[C + 1][8] = k(C);
            for (let C = 8; C < 15; C++)
                h.data[f - 15 + C][8] = k(C);
            for (let C = 0; C < 8; C++)
                h.data[8][f - C - 1] = k(C);
            for (let C = 8; C < 9; C++)
                h.data[8][15 - C - 1 + 1] = k(C);
            for (let C = 9; C < 15; C++)
                h.data[8][15 - C - 1] = k(C);
            h.data[f - 8][8] = !d
        }
        if (a >= 7) {
            const p = He.versionBits(a);
            for (let k = 0; k < 18; k += 1) {
                const C = !d && (p >> k & 1) == 1
                  , R = Math.floor(k / 3)
                  , N = k % 3 + f - 8 - 3;
                h.data[R][N] = C,
                h.data[N][R] = C
            }
        }
        return h
    }(e, t, r, i);
    let c = 0;
    const s = 8 * n.length;
    if (function(a, l, u) {
        const d = a.height
          , f = Ls[l];
        let h = -1
          , g = d - 1;
        for (let m = d - 1; m > 0; m -= 2) {
            for (m == 6 && (m = 5); ; g += h) {
                for (let w = 0; w < 2; w += 1) {
                    const p = m - w;
                    a.data[g][p] === void 0 && u(p, g, f(p, g))
                }
                if (g + h < 0 || g + h >= d)
                    break
            }
            h = -h
        }
    }(o, r, (a, l, u) => {
        let d = !1;
        c < s && (d = (n[c >>> 3] >> (7 - c & 7) & 1) != 0,
        c++),
        o.data[l][a] = d !== u
    }
    ),
    c !== s)
        throw new Error("QR: bytes left after draw");
    return o
}
function Jp(e) {
    const t = e.inverse()
      , n = h => {
        let g = 0;
        for (let m, w = 0, p = 1; w < h.length; w++)
            m === h[w] && (p++,
            w !== h.length - 1) || (p >= 5 && (g += p - 5 + 3),
            m = h[w],
            p = 1);
        return g
    }
    ;
    let r = 0;
    e.data.forEach(h => r += n(h)),
    t.data.forEach(h => r += n(h));
    let i = 0
      , o = e.data;
    const c = e.width - 1
      , s = e.height - 1;
    for (let h = 0; h < c; h++)
        for (let g = 0; g < s; g++) {
            const m = h + 1
              , w = g + 1;
            o[h][g] === o[m][g] && o[m][g] === o[h][w] && o[m][g] === o[m][w] && (i += 3)
        }
    const a = h => {
        const g = [!0, !1, !0, !0, !0, !1, !0]
          , m = [!1, !1, !1, !1]
          , w = [...g, ...m]
          , p = [...m, ...g];
        let k = 0;
        for (let C = 0; C < h.length; C++)
            Rl(h, w, C) && (k += 40),
            Rl(h, p, C) && (k += 40);
        return k
    }
    ;
    let l = 0;
    for (const h of e.data)
        l += a(h);
    for (const h of t.data)
        l += a(h);
    let u = 0;
    e.rectRead(0, 1 / 0, (h, g) => u += g ? 1 : 0);
    const d = u / (e.height * e.width) * 100
      , f = 10 * Math.floor(Math.abs(d - 50) / 5);
    return r + i + l + f
}
function Af(e, t="raw", n={}) {
    const r = n.ecc !== void 0 ? n.ecc : "medium";
    (function(u) {
        if (!Ol.includes(u))
            throw new Error(`Invalid error correction mode=${u}. Expected: ${Ol}`)
    }
    )(r);
    const i = n.encoding !== void 0 ? n.encoding : function(u) {
        let d = "numeric";
        for (let f of u)
            if (!He.alphabet.numeric.has(f) && (d = "alphanumeric",
            !He.alphabet.alphanumerc.has(f)))
                return "byte";
        return d
    }(e);
    (function(u) {
        if (!Il.includes(u))
            throw new Error(`Encoding: invalid mode=${u}. Expected: ${Il}`);
        if (u === "kanji" || u === "eci")
            throw new Error(`Encoding: ${u} is not supported (yet?).`)
    }
    )(i),
    n.mask !== void 0 && function(u) {
        if (![0, 1, 2, 3, 4, 5, 6, 7].includes(u) || !Ls[u])
            throw new Error(`Invalid mask=${u}. Expected number [0..7]`)
    }(n.mask);
    let o, c = n.version, s = new Error("Unknown error");
    if (c !== void 0)
        (function(u) {
            if (!Number.isSafeInteger(u) || u < 1 || u > 40)
                throw new Error(`Invalid version=${u}. Expected number [1..40]`)
        }
        )(c),
        o = Nl(c, r, e, i);
    else
        for (let u = 1; u <= 40; u++)
            try {
                o = Nl(u, r, e, i),
                c = u;
                break
            } catch (d) {
                s = d
            }
    if (!c || !o)
        throw s;
    let a = function(u, d, f, h) {
        if (h === void 0) {
            const g = function() {
                let m, w = 1 / 0;
                return {
                    add(p, k) {
                        p >= w || (m = k,
                        w = p)
                    },
                    get: () => m,
                    score: () => w
                }
            }();
            for (let m = 0; m < Ls.length; m++)
                g.add(Jp(Dl(u, d, f, m, !0)), m);
            h = g.get()
        }
        if (h === void 0)
            throw new Error("Cannot find mask");
        return Dl(u, d, f, h)
    }(c, r, o, n.mask);
    a.assertDrawn();
    const l = n.border === void 0 ? 2 : n.border;
    if (!Number.isSafeInteger(l))
        throw new Error("Wrong border type=" + typeof l);
    if (a = a.border(l, !1),
    n.scale !== void 0 && (a = a.scale(n.scale)),
    t === "raw")
        return a.data;
    if (t === "ascii")
        return a.toASCII();
    if (t === "svg")
        return a.toSVG();
    if (t === "gif")
        return a.toGIF();
    if (t === "term")
        return a.toTerm();
    throw new Error(`Unknown output: ${t}`)
}
const Xo = {
    DESKTOP: "Desktop",
    MOBILE: "Mobile",
    META_MASK_MOBILE_APP: "MetaMask mobile app",
    SCAN_TO_CONNECT: "Scan to connect and sign with",
    CONNECT_WITH_EXTENSION: "Connect With MetaMask Extension",
    INSTALL_MODAL: {
        TRUSTED_BY_USERS: "Trusted by over 30 million users to buy, store, send and swap crypto securely",
        LEADING_CRYPTO_WALLET: "The leading crypto wallet & gateway to blockchain apps built on Ethereum Mainnet, Polygon, Optimism, and many other networks",
        CONTROL_DIGITAL_INTERACTIONS: "Puts you in control of your digital interactions by making power of cryptography more accessible",
        INSTALL_META_MASK_EXTENSION: "Install MetaMask Extension"
    },
    PENDING_MODAL: {
        OPEN_META_MASK_SELECT_CODE: "Please open the MetaMask wallet app and select the code on the screen OR disconnect",
        OPEN_META_MASK_CONTINUE: "Open the MetaMask app to continue with your session.",
        NUMBER_AFTER_OPEN_NOTICE: "If a number doesn't appear after opening MetaMask, please click disconnect and re-scan the QRCode.",
        DISCONNECT: "Disconnect"
    },
    SELECT_MODAL: {
        CRYPTO_TAKE_CONTROL_TEXT: "Take control of your crypto and explore the blockchain with the wallet trusted by over 30 million people worldwide"
    },
    META_MASK_MODAL: {
        ADDRESS_COPIED: "Address copied to clipboard!",
        DISCONNECT: "Disconnect",
        ACTIVE_NETWORK: "Active Network"
    }
};
class ma {
    constructor(t) {
        var n;
        this.translations = Xo,
        this.supportedLocales = ["es", "fr", "he", "it", "pt", "tr"],
        this.baseUrl = (n = t?.baseUrl) !== null && n !== void 0 ? n : "https://raw.githubusercontent.com/MetaMask/metamask-sdk/refs/heads/gh-pages/locales"
    }
    getBrowserLanguage() {
        if ((navigator.languages || [navigator.language]).some(n => n.toLowerCase().startsWith("en")))
            return "en";
        const t = navigator.language.toLowerCase().split("-")[0];
        return this.supportedLocales.includes(t) ? t : "en"
    }
    async init(t) {
        const n = this.getBrowserLanguage() || t.fallbackLng;
        await this.loadTranslations(n)
    }
    async loadTranslations(t) {
        const n = t.split("-")[0];
        if (n !== "en" && this.supportedLocales.includes(n))
            try {
                const r = `${this.baseUrl}/${n}.json`
                  , i = await fetch(r);
                if (!i.ok)
                    throw new Error(`HTTP error! status: ${i.status}`);
                this.translations = await i.json()
            } catch (r) {
                console.warn(`❌ Failed to load ${n} translations, falling back to English:`, r),
                this.translations = Xo
            }
        else
            this.translations = Xo
    }
    t(t) {
        return this.getNestedTranslation(t, this.translations) || t
    }
    getNestedTranslation(t, n) {
        const r = t.split(".");
        let i = n;
        for (const o of r) {
            if (typeof i != "object")
                return "";
            i = i[o]
        }
        return typeof i == "string" ? i : ""
    }
}
var br;
(function(e) {
    e.SDK_MODAL_VIEWED = "sdk_modal_viewed",
    e.SDK_MODAL_BUTTON_CLICKED = "sdk_modal_button_clicked",
    e.SDK_MODAL_TOGGLE_CHANGED = "sdk_modal_toggle_changed"
}
)(br || (br = {}));
const Lf = class {
    constructor(e) {
        oa(this, e),
        this.close = hn(this, "close"),
        this.startDesktopOnboarding = hn(this, "startDesktopOnboarding"),
        this.trackAnalytics = hn(this, "trackAnalytics"),
        this.link = void 0,
        this.sdkVersion = void 0,
        this.preferDesktop = void 0,
        this.tab = 1,
        this.isDefaultTab = !0,
        this.translationsLoaded = !1,
        this.onClose = this.onClose.bind(this),
        this.onStartDesktopOnboardingHandler = this.onStartDesktopOnboardingHandler.bind(this),
        this.setTab = this.setTab.bind(this),
        this.render = this.render.bind(this),
        this.setTab(this.preferDesktop ? 1 : 2),
        this.i18nInstance = new ma
    }
    componentDidLoad() {
        this.trackAnalytics.emit({
            event: br.SDK_MODAL_VIEWED,
            params: {
                extensionInstalled: !1,
                tab: this.tab === 1 ? "desktop" : "mobile"
            }
        })
    }
    async connectedCallback() {
        await this.i18nInstance.init({
            fallbackLng: "en"
        }),
        this.translationsLoaded = !0
    }
    updatePreferDesktop(e) {
        e ? this.setTab(1) : this.setTab(2)
    }
    onClose(e=!1) {
        this.close.emit({
            shouldTerminate: e
        })
    }
    onStartDesktopOnboardingHandler() {
        this.trackAnalytics.emit({
            event: br.SDK_MODAL_BUTTON_CLICKED,
            params: {
                button_type: "install_extension",
                tab: "desktop"
            }
        }),
        this.startDesktopOnboarding.emit()
    }
    setTab(e, t=!1) {
        t && this.trackAnalytics.emit({
            event: br.SDK_MODAL_TOGGLE_CHANGED,
            params: {
                toggle: this.tab === 1 ? "desktop_to_mobile" : "mobile_to_desktop"
            }
        }),
        this.tab = e,
        this.isDefaultTab = !1
    }
    render() {
        if (!this.translationsLoaded)
            return null;
        const e = r => this.i18nInstance.t(r)
          , t = this.isDefaultTab ? this.preferDesktop ? 1 : 2 : this.tab
          , n = Af(this.link, "svg", {
            ecc: "medium",
            scale: 2
        });
        return O(fa, {
            className: "install-model"
        }, O("div", {
            class: "backdrop",
            onClick: () => this.onClose(!0)
        }), O("div", {
            class: "modal"
        }, O("div", {
            class: "closeButtonContainer"
        }, O("div", {
            class: "right"
        }, O("span", {
            class: "closeButton",
            onClick: () => this.onClose(!0)
        }, O(pa, null)))), O("div", {
            class: "logoContainer"
        }, O(ga, null)), O("div", null, O("div", {
            class: "tabcontainer"
        }, O("div", {
            class: "flexContainer"
        }, O("div", {
            onClick: () => this.setTab(1, !0),
            class: "tab flexItem " + (t === 1 ? "tabactive" : "")
        }, e("DESKTOP")), O("div", {
            onClick: () => this.setTab(2, !0),
            class: "tab flexItem " + (t === 2 ? "tabactive" : "")
        }, e("MOBILE")))), O("div", {
            style: {
                display: t === 1 ? "none" : "block"
            }
        }, O("div", {
            class: "flexContainer"
        }, O("div", {
            class: "flexItem",
            style: {
                textAlign: "center",
                marginTop: "4"
            }
        }, n && O("div", {
            id: "sdk-mm-qrcode",
            class: "center",
            innerHTML: n
        }), O("div", {
            class: "connectMobileText"
        }, e("SCAN_TO_CONNECT"), " ", O("br", null), O("span", {
            class: "blue"
        }, O("b", null, e("META_MASK_MOBILE_APP"))))))), O("div", {
            style: {
                display: t === 2 ? "none" : "block"
            }
        }, O("div", {
            class: "item"
        }, O(Jo, {
            Icon: zp,
            text: e("INSTALL_MODAL.TRUSTED_BY_USERS")
        })), O("div", {
            class: "item"
        }, O(Jo, {
            Icon: Fp,
            text: e("INSTALL_MODAL.LEADING_CRYPTO_WALLET")
        })), O("div", {
            class: "item"
        }, O(Jo, {
            Icon: qp,
            text: e("INSTALL_MODAL.CONTROL_DIGITAL_INTERACTIONS")
        })), O("button", {
            class: "button",
            onClick: () => this.onStartDesktopOnboardingHandler()
        }, O(Vp, null), O("span", {
            class: "installExtensionText"
        }, e("INSTALL_MODAL.INSTALL_META_MASK_EXTENSION"))))), O(ha, {
            version: this.sdkVersion
        })))
    }
    get el() {
        return so(this)
    }
    static get watchers() {
        return {
            preferDesktop: ["updatePreferDesktop"]
        }
    }
}
;
Lf.style = `.flexContainer {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: row;
}

.flexItem {
    flex: 1;
    justify-content: center;
    align-items: center;
}

.flexItem11 {
    flex: 11;
    justify-content: center;
    align-items: center;
}

.flexItem1 {
    flex: 1;
    justify-content: center;
    align-items: center;
}

.tab {
    padding: 8px;
    cursor: pointer;
    background-color: #F2F4F6;
    font-size: 12px;
    text-align: center;
    color: #24292E;
}

.tabcontainer {
    padding: 4px;
    background-color: #F2F4F6;
    border-radius: 8px;
    margin-bottom: 30px;
    margin-top: 30px;
}

.tabactive {
    background-color: white;
    -webkit-transition: background-color 300ms linear;
    -ms-transition: background-color 300ms linear;
    transition: background-color 300ms linear;
    border-radius: 8px;
}

.item {
    font-size: 12px;
    margin-bottom: 16px;
    border-radius: 8px;
    padding: 10px;
    border: 2px #F2F4F6 solid;
    color: #24292E;
}

.extensionLabel {
    font-style: normal;
    font-weight: bold;
    font-size: 14px;
    text-align: cetner;
    color: #24272A;
}

.notice {
    font-size: 12px;
    margin-left: 10px;
    margin-right: 10px;
    color: grey;
}

.button {
    margin-top: 41.5px;
    margin-bottom: 20px;
    width: 100%;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    padding: 12px 20px;
    background: #037DD6;
    border-radius: 32px;
    color: white;
    border: 0;
    font-size: 14px;
    cursor: pointer;
}

.backdrop {
    visibility: visible;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    z-index: 99998;
    background: rgba(0, 0, 0, 0.87);
    opacity: 0.3;
}

.modal {
    visibility: visible;
    position: fixed;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 99999;
    background: white;
    padding: 20px;
    border-radius: 8px;
    top: 50%;
    max-width: 100%;
    width: 460px;
    min-width: 300px;
    box-shadow: rgba(0, 0, 0, 0.2) 0px 11px 15px -7px, rgba(0, 0, 0, 0.14) 0px 24px 38px 3px, rgba(0, 0, 0, 0.12) 0px 9px 46px 8px;
    -webkit-font-smoothing: antialiased;
}

.closeButton {
    color: #BBC0C5;
    cursor: pointer;
}

.logoContainer {
    margin-left: 24px;
    margin-right: 24px;
    margin-top: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.connectMobileText {
    font-size: 14px;
    color: black;
    margin-top: 28px;
    margin-bottom: 28px;
    line-height: 2;
}

.blue {
    color: #037DD6;
    font-weight: 700;
}

.installExtensionText {
    margin-left: 10px;
}

.center {
    display: flex;
    justify-content: center;
    align-items: center;
}

.right {
    display: flex;
    align-items: center;
    justify-content: right;
}

#sdk-mm-qrcode {
    svg {
        width: 50%;
    }
}`;
const Tf = class {
    constructor(e) {
        oa(this, e),
        this.close = hn(this, "close"),
        this.disconnect = hn(this, "disconnect"),
        this.updateOTPValue = hn(this, "updateOTPValue"),
        this.displayOTP = void 0,
        this.sdkVersion = void 0,
        this.otpCode = void 0,
        this.translationsLoaded = !1,
        this.i18nInstance = new ma
    }
    async connectedCallback() {
        await this.i18nInstance.init({
            fallbackLng: "en"
        }),
        this.translationsLoaded = !0
    }
    onClose() {
        this.close.emit()
    }
    onDisconnect() {
        this.disconnect.emit()
    }
    onUpdateOTPValueHandler(e) {
        this.updateOTPValue.emit({
            otpValue: e
        })
    }
    disconnectedCallback() {
        this.onClose()
    }
    render() {
        var e;
        if (!this.translationsLoaded)
            return null;
        const t = (e = this.displayOTP) === null || e === void 0 || e
          , n = this.sdkVersion
          , r = i => this.i18nInstance.t(i);
        return O(fa, {
            className: "pending-modal"
        }, O("div", {
            class: "backdrop",
            onClick: () => this.onClose()
        }), O("div", {
            class: "modal"
        }, O("div", {
            class: "closeButtonContainer"
        }, O("div", {
            class: "right"
        }, O("span", {
            class: "closeButton",
            onClick: () => this.onClose()
        }, O(pa, null)))), O("div", {
            class: "logoContainer"
        }, O(ga, null)), O("div", null, O("div", {
            class: "flexContainer",
            style: {
                flexDirection: "column",
                color: "black"
            }
        }, O("div", {
            class: "flexItem",
            style: {
                textAlign: "center",
                marginTop: "30px",
                marginBottom: "30px",
                fontSize: "16px"
            }
        }, r(t ? "PENDING_MODAL.OPEN_META_MASK_SELECT_CODE" : "PENDING_MODAL.OPEN_META_MASK_CONTINUE")), O("div", {
            id: "sdk-mm-otp-value",
            style: {
                padding: "10px",
                fontSize: "32px",
                display: this.otpCode ? "block" : "none"
            }
        }, this.otpCode), t && O("div", {
            class: "notice"
        }, "* ", r("PENDING_MODAL.NUMBER_AFTER_OPEN_NOTICE"))), O("div", {
            style: {
                marginTop: "20px"
            }
        }, O("button", {
            class: "button blue",
            style: {
                marginTop: "5px",
                color: "#0376C9",
                borderColor: "#0376C9",
                borderWidth: "1px",
                borderStyle: "solid",
                backgroundColor: "white"
            },
            onClick: () => this.onDisconnect()
        }, r("PENDING_MODAL.DISCONNECT")))), O(ha, {
            version: n
        })))
    }
    get el() {
        return so(this)
    }
}
;
Tf.style = `.flexContainer {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: row;
}

.flexItem {
    flex: 1;
    justify-content: center;
    align-items: center;
}

.flexItem11 {
    flex: 11;
    justify-content: center;
    align-items: center;
}

.flexItem1 {
    flex: 1;
    justify-content: center;
    align-items: center;
}

.tab {
    padding: 8px;
    cursor: pointer;
    background-color: #F2F4F6;
    font-size: 12px;
    text-align: center;
    color: #24292E;
}

.tabcontainer {
    padding: 4px;
    background-color: #F2F4F6;
    border-radius: 8px;
    margin-bottom: 30px;
    margin-top: 30px;
}

.tabactive {
    background-color: white;
    -webkit-transition: background-color 300ms linear;
    -ms-transition: background-color 300ms linear;
    transition: background-color 300ms linear;
    border-radius: 8px;
}

.item {
    font-size: 12px;
    margin-bottom: 16px;
    border-radius: 8px;
    padding: 10px;
    border: 2px #F2F4F6 solid;
    color: #24292E;
}

.extensionLabel {
    font-style: normal;
    font-weight: bold;
    font-size: 14px;
    text-align: cetner;
    color: #24272A;
}

.notice {
    font-size: 12px;
    margin-left: 10px;
    margin-right: 10px;
    color: grey;
}

.button {
    margin-top: 41.5px;
    margin-bottom: 20px;
    width: 100%;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    padding: 12px 20px;
    background: #037DD6;
    border-radius: 32px;
    color: white;
    border: 0;
    font-size: 14px;
    cursor: pointer;
}

.backdrop {
    visibility: visible;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    z-index: 99998;
    background: rgba(0, 0, 0, 0.87);
    opacity: 0.3;
}

.modal {
    visibility: visible;
    position: fixed;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 99999;
    background: white;
    padding: 20px;
    border-radius: 8px;
    top: 50%;
    max-width: 100%;
    width: 460px;
    min-width: 300px;
    box-shadow: rgba(0, 0, 0, 0.2) 0px 11px 15px -7px, rgba(0, 0, 0, 0.14) 0px 24px 38px 3px, rgba(0, 0, 0, 0.12) 0px 9px 46px 8px;
    -webkit-font-smoothing: antialiased;
}

.closeButton {
    color: #BBC0C5;
    cursor: pointer;
}

.logoContainer {
    margin-left: 24px;
    margin-right: 24px;
    margin-top: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.connectMobileText {
    font-size: 14px;
    color: black;
    margin-top: 28px;
    margin-bottom: 28px;
    line-height: 2;
}

.blue {
    color: #037DD6;
    font-weight: 700;
}

.installExtensionText {
    margin-left: 10px;
}

.center {
    display: flex;
    justify-content: center;
    align-items: center;
}

.right {
    display: flex;
    align-items: center;
    justify-content: right;
}

#sdk-mm-qrcode {
    svg {
        width: 50%;
    }
}`;
const Xp = () => O("svg", {
    width: "21",
    height: "15",
    viewBox: "0 0 21 15",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
}, O("path", {
    d: "M14.1364 14.9851C13.5909 14.9851 13.2273 14.5851 13.2273 13.9851C13.2273 13.3851 13.5909 12.9851 14.1364 12.9851C16.6818 12.9851 18.6818 10.7851 18.6818 7.98508C18.6818 5.18508 16.6818 2.98508 14.1364 2.98508C11.5909 2.98508 9.59091 5.18508 9.59091 7.98508C9.59091 8.58508 9.22727 8.98508 8.68182 8.98508C8.13636 8.98508 7.77273 8.58508 7.77273 7.98508C7.77273 4.08508 10.5909 0.985077 14.1364 0.985077C17.6818 0.985077 20.5 4.08508 20.5 7.98508C20.5 11.8851 17.6818 14.9851 14.1364 14.9851ZM6.68182 14.7851C3.22727 14.7851 0.5 11.6851 0.5 7.98508C0.5 4.28508 3.22727 1.18508 6.68182 1.18508C7.22727 1.18508 7.59091 1.58508 7.59091 2.18508C7.59091 2.78508 7.22727 3.18508 6.68182 3.18508C4.22727 3.18508 2.31818 5.38508 2.31818 7.98508C2.31818 10.5851 4.22727 12.7851 6.68182 12.7851C9.13636 12.7851 11.0455 10.6851 11.0455 7.98508C11.0455 7.38508 11.4091 6.98508 11.9545 6.98508C12.5 6.98508 12.8636 7.38508 12.8636 7.98508C12.7727 11.6851 10.0455 14.7851 6.68182 14.7851Z",
    fill: "white"
}))
  , Qp = () => O("svg", {
    width: "400",
    height: "300",
    viewBox: "0 0 467 300",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
}, O("path", {
    d: "M312.387 280.629C312.549 280.583 312.247 280.735 312.387 280.629L339.678 260.425C340.088 260.118 340.132 259.156 340.07 258.647C340.008 258.138 339.573 258.257 339.106 258.084L311.712 247.455C311.292 247.301 311.308 247.402 310.939 247.673C310.569 247.944 310.356 248.21 310.356 248.672L310.459 279.504C310.461 280.025 311.163 280.619 311.614 280.847C311.913 280.996 312.072 280.718 312.387 280.629ZM336.204 259.736L312.979 276.292L313.439 251.139L336.204 259.736Z",
    fill: "url(#paint0_linear_1356_14057)"
}), O("path", {
    d: "M324.639 260.342C324.358 259.547 323.485 258.91 322.707 259.215C319.6 260.432 318.17 262.313 317.287 264.066C316.482 265.665 316.197 267.482 314.188 268.269C312.178 269.055 310.763 268.663 309.162 268.007C307.406 267.287 305.504 266.182 302.397 267.399C299.289 268.616 297.859 270.497 296.976 272.25C296.171 273.849 295.697 274.886 293.685 275.673C291.675 276.459 290.261 276.067 288.659 275.411C286.903 274.691 284.999 273.587 281.894 274.803C278.789 276.019 277.549 278.681 276.666 280.434C275.861 282.034 275.386 283.07 273.374 283.857C272.596 284.161 271.931 285.055 272.211 285.849C272.492 286.644 273.365 287.281 274.143 286.977C277.25 285.76 278.68 283.879 279.563 282.125C280.368 280.526 280.65 278.71 282.662 277.923C284.672 277.136 286.087 277.528 287.688 278.184C289.444 278.904 291.348 280.009 294.453 278.793C297.561 277.576 298.991 275.695 299.874 273.941C300.679 272.342 301.153 271.306 303.165 270.519C305.175 269.732 306.589 270.124 308.191 270.78C309.947 271.5 311.849 272.605 314.956 271.388C318.063 270.172 319.301 267.511 320.184 265.757C320.989 264.158 321.466 263.121 323.476 262.335C324.254 262.032 324.919 261.137 324.639 260.342Z",
    fill: "url(#paint1_linear_1356_14057)"
}), O("path", {
    d: "M389.034 111.124C388.968 112.406 387.342 113.113 386.324 113.549C384.297 114.419 382.089 114.493 379.942 114.5C376.607 114.509 373.215 114.163 369.89 113.976C366.712 113.798 363.156 113.311 360.03 114.232C357.705 114.919 355.667 116.762 353.452 117.739C351.129 118.765 348.957 119.198 346.489 119.687C335.569 121.85 323.587 120.825 312.656 119.977C311.92 119.92 312.539 118.997 313.237 118.981C313.207 118.815 313.001 118.394 313.045 118.201C313.086 118.029 312.781 117.586 312.853 117.421C312.67 117.198 313.316 117.427 313.626 117.204C315.912 115.557 318.721 114.79 321.363 115.041C324.677 115.355 327.293 116.04 330.641 115.781C334.392 115.491 338.125 114.787 341.857 114.312C345.142 113.892 349.09 113.941 352.106 112.28C352.916 111.834 353.137 111.262 353.269 110.287C353.331 109.828 353.672 108.969 353.658 108.511C353.629 107.529 354.191 107.886 355.013 107.298C356.857 105.981 358.274 105.516 360.428 105.784C362.841 106.083 365.264 107.273 367.578 107.953C370.761 108.888 374.328 108.646 377.631 108.477C380.517 108.329 383.141 107.901 385.944 108.653C387.013 108.941 389.104 109.745 389.034 111.124Z",
    fill: "url(#paint2_linear_1356_14057)"
}), O("path", {
    d: "M278.118 85.4414C280.313 83.8186 283.302 83.9 285.853 83.2728C290.501 82.127 295.644 78.4476 300.549 79.1524C301.299 79.2595 300.904 81.0355 300.159 80.9295C300.131 80.9256 300.187 80.9333 300.159 80.9295C300.089 81.0185 299.516 81.1051 299.385 81.1463C294.999 82.515 292.895 87.5083 289.126 89.8598C287.799 90.688 286.771 90.8351 285.258 90.9441C283.515 91.0691 280.964 90.5775 279.269 90.1219C277.15 89.5532 275.965 87.034 278.118 85.4414Z",
    fill: "url(#paint3_linear_1356_14057)"
}), O("path", {
    d: "M122.567 166.093C113.597 172.832 104.535 179.836 99.517 190.092C98.5342 192.099 97.519 195.019 97.9533 197.204C98.9699 202.316 105.76 203.049 110.691 201.96C113.468 201.347 116.325 199.231 115.921 196.319C115.576 193.81 113.158 192.986 112.072 190.73C110.779 188.04 112.35 184.97 114.218 182.62C128.134 165.099 150.074 157.394 171.093 151.607C175.385 150.425 180.897 147.69 180.581 143.099C180.372 140.072 177.118 137.683 174.221 137.383C171.324 137.082 168.481 138.773 165.715 139.776C158.416 142.419 151.17 143.799 143.489 143.526C136.865 143.29 130.976 143.316 129.562 150.781C128.138 158.276 129.53 160.863 122.567 166.093Z",
    fill: "url(#paint4_linear_1356_14057)"
}), O("path", {
    d: "M79.1056 153.531C60.3932 164.378 43.7478 178.354 32.8214 197.415C30.3313 201.76 27.9216 206.554 27.1821 211.512C26.4448 216.47 27.7591 222.525 30.8133 226.337C34.908 231.446 41.6938 232.915 48.1811 233.125C50.7248 233.208 53.0035 233.066 55.3316 231.947C57.6602 230.83 59.7548 228.359 59.5978 225.742C59.3303 221.315 54.5491 219.665 50.9271 217.34C42.6566 212.037 40.4958 199.493 44.2381 190.032C47.9803 180.57 55.8228 173.173 63.2316 166.338C67.229 162.651 71.5194 158.372 76.777 157.522C79.9167 157.015 83.4706 157.589 86.6295 157.252C93.9004 156.479 99.64 151.404 105.588 146.912C115.048 139.765 126.045 134.283 137.501 132.093C141.913 131.248 146.293 130.493 149.682 127.831C151.37 126.507 150.803 123.567 148.726 123.93C138.542 125.713 128.652 131.135 119.142 134.758C105.627 139.914 91.7133 146.223 79.1056 153.531Z",
    fill: "url(#paint5_linear_1356_14057)"
}), O("path", {
    d: "M96.3677 117.321C96.0315 116.64 95.2914 116.612 94.6293 116.975C91.9858 118.417 91.5452 120.509 90.9466 122.178C90.4004 123.702 89.3647 124.67 87.6542 125.604C85.9437 126.538 85.0983 126.316 83.5956 125.91C81.9481 125.465 79.8603 125.424 77.2168 126.866C74.5734 128.309 74.1348 130.401 73.5341 132.07C72.9879 133.593 71.9522 134.562 70.2417 135.496C68.5313 136.43 67.6859 136.208 66.1832 135.801C64.5357 135.357 62.2569 134.538 59.6128 135.978C56.9694 137.42 56.5308 139.512 55.9301 141.181C55.3839 142.705 54.5398 144.454 52.8293 145.388C52.1667 145.748 52.1006 146.485 52.439 147.165C52.7752 147.845 53.5153 147.874 54.1773 147.511C56.8208 146.069 57.2594 143.977 57.86 142.307C58.4062 140.784 59.4419 139.815 61.1524 138.881C62.8629 137.948 63.7083 138.17 65.211 138.576C66.8585 139.021 68.9458 139.059 71.5898 137.619C74.2333 136.177 74.6718 134.085 75.2725 132.416C75.8187 130.892 76.8544 129.924 78.5649 128.99C80.2754 128.056 81.1207 128.278 82.6235 128.684C84.2709 129.129 86.5503 129.95 89.1938 128.507C91.8373 127.065 92.2779 124.973 92.8765 123.304C93.4227 121.78 94.2663 120.03 95.9773 119.098C96.6378 118.738 96.7039 118.001 96.3677 117.321Z",
    fill: "#FBC49D"
}), O("path", {
    d: "M391.827 164.699C392.04 164.639 392.39 164.573 392.6 164.481C393.87 163.921 395.363 162.429 395.893 161.051C396.421 159.673 396.237 158.321 395.712 156.931C394.629 154.061 391.777 152.62 389.155 153.775C386.531 154.931 384.962 158.455 386.042 161.325C387.038 163.963 389.369 165.392 391.827 164.699ZM394.166 157.367C394.529 158.332 394.52 159.751 394.156 160.706C393.792 161.662 393.1 162.534 392.218 162.921C390.398 163.723 388.338 162.878 387.589 160.889C387.226 159.925 387.234 158.506 387.599 157.55C387.963 156.594 388.654 155.723 389.536 155.336C391.356 154.534 393.416 155.376 394.166 157.367Z",
    fill: "#86E29B"
}), O("path", {
    d: "M62.7198 108.691C64.4912 108.191 66.6152 106.609 67.5596 104.824C68.4273 103.187 68.465 101.455 67.9609 99.7066C67.4547 97.9586 66.0792 96.5141 64.4963 95.6786C62.9135 94.843 61.2077 94.8578 59.4756 95.4255C57.7435 95.9933 56.2768 97.4364 55.409 99.074C53.6185 102.456 55.2032 106.494 58.4723 108.22C60.0142 109.035 61.1315 109.138 62.7198 108.691ZM60.6304 96.7682C61.819 96.4332 63.0232 96.8871 64.1048 97.4571C65.2463 98.0603 66.0495 98.8796 66.4145 100.142C66.7791 101.403 66.4488 103.299 65.8224 104.48C64.5299 106.919 61.2212 107.686 58.8638 106.441C56.5063 105.197 55.8538 101.858 57.1462 99.4185C57.7726 98.2375 58.6059 97.3957 59.8573 96.9862C59.9214 96.9635 60.5631 96.7872 60.6304 96.7682Z",
    fill: "#FFB0EB"
}), O("path", {
    d: "M77.0217 242.979C75.9542 243.28 75.1664 242.151 74.9029 241.074C74.6394 239.996 75 239.378 76.0676 239.077C77.1351 238.776 78.5053 238.907 78.7688 239.984C79.0323 241.061 78.0893 242.678 77.0217 242.979Z",
    fill: "url(#paint6_linear_1356_14057)"
}), O("path", {
    d: "M380.506 184.577C379.439 184.878 378.651 183.749 378.387 182.672C378.124 181.594 378.484 180.976 379.552 180.675C380.619 180.374 381.99 180.505 382.253 181.582C382.517 182.659 381.574 184.276 380.506 184.577Z",
    fill: "url(#paint7_linear_1356_14057)"
}), O("path", {
    d: "M348.82 246.969C347.752 247.27 346.382 247.14 346.119 246.063C345.855 244.985 346.798 243.369 347.866 243.068C348.933 242.767 349.721 243.896 349.985 244.973C350.248 246.05 349.888 246.669 348.82 246.969Z",
    fill: "url(#paint8_linear_1356_14057)"
}), O("path", {
    d: "M140.419 282.412C139.351 282.713 138.754 282.365 138.491 281.288C138.227 280.21 138.397 278.812 139.464 278.511C140.532 278.21 142.093 279.121 142.357 280.198C142.62 281.275 141.486 282.111 140.419 282.412Z",
    fill: "url(#paint9_linear_1356_14057)"
}), O("path", {
    d: "M121.462 101.679C120.395 101.979 119.798 101.631 119.534 100.554C119.271 99.4764 119.44 98.0779 120.508 97.777C121.575 97.4761 123.136 98.3868 123.4 99.4642C123.663 100.542 122.53 101.378 121.462 101.679Z",
    fill: "url(#paint10_linear_1356_14057)"
}), O("path", {
    d: "M370.749 159.005C369.682 159.306 368.311 159.175 368.048 158.098C367.784 157.021 368.727 155.404 369.795 155.103C370.863 154.802 371.65 155.931 371.914 157.008C372.177 158.086 371.817 158.704 370.749 159.005Z",
    fill: "url(#paint11_linear_1356_14057)"
}), O("path", {
    d: "M384.211 245.345C383.143 245.646 381.773 245.515 381.51 244.438C381.246 243.361 382.189 241.744 383.257 241.443C384.324 241.142 385.112 242.271 385.376 243.348C385.639 244.426 385.278 245.044 384.211 245.345Z",
    fill: "url(#paint12_linear_1356_14057)"
}), O("path", {
    d: "M364.771 41.3873C363.063 41.8687 361.337 40.8616 360.915 39.1378C360.493 37.414 361.536 35.6263 363.244 35.1449C364.953 34.6634 366.679 35.6706 367.101 37.3944C367.522 39.1182 366.479 40.9059 364.771 41.3873Z",
    fill: "url(#paint13_linear_1356_14057)"
}), O("path", {
    d: "M404.311 77.905C404.602 77.8231 404.875 77.9236 405.084 77.6871C405.437 77.2908 404.814 76.6385 404.703 76.1265L401.277 58.7418C401.149 58.163 400.687 57.5371 400.123 57.3991C399.558 57.2611 398.969 57.3812 398.576 57.835L385.784 73.1179C385.395 73.564 385.199 74.3453 385.393 74.8964C385.585 75.4481 385.978 76.1646 386.548 76.2391L403.538 78.123C403.744 78.1479 404.114 77.9607 404.311 77.905ZM398.948 62.7348L401.811 74.4394L389.841 72.8085L398.948 62.7348Z",
    fill: "#FFB0EB"
}), O("path", {
    d: "M97.5393 295.311C97.7108 295.263 97.4284 295.461 97.5393 295.311L108.785 280.464C108.975 280.211 108.718 279.972 108.594 279.684C108.47 279.396 108.124 279.917 107.821 279.902L88.5106 278.672C88.2101 278.659 87.895 278.62 87.7374 278.89C87.5798 279.159 87.7755 279.402 87.9283 279.67L96.5753 294.749C96.7102 294.99 97.2696 295.297 97.5393 295.311C97.6283 295.319 97.4556 295.335 97.5393 295.311ZM106.465 281.118L96.9667 292.97L90.6295 280.577L106.465 281.118Z",
    fill: "#86E29B"
}), O("path", {
    d: "M393.699 108.848C389.518 104.446 414.629 114.366 413.945 120.659C413.259 126.952 401.355 129.102 403.894 123.491C406.042 118.747 400.376 115.876 393.699 108.848Z",
    fill: "#FBC49D"
}), O("path", {
    d: "M139.414 115.959C139.434 115.953 139.392 115.965 139.414 115.959C141.963 115.2 143.436 111.976 142.717 109.189C142.37 107.839 141.526 107.199 140.408 106.504C139.289 105.808 138.171 105.449 136.933 105.815C135.698 106.182 134.85 107.033 134.222 108.247C133.595 109.461 133.282 111.234 133.63 112.585C133.978 113.935 134.821 114.574 135.94 115.27C137.04 115.952 138.199 116.301 139.414 115.959ZM137.315 107.375C138.222 107.12 139.005 106.994 139.825 107.502C140.661 108.02 140.912 108.618 141.171 109.625C141.708 111.704 140.935 113.834 139.032 114.398C138.11 114.675 137.356 114.791 136.522 114.272C135.686 113.753 135.436 113.155 135.176 112.149C134.917 111.142 134.718 109.714 135.186 108.81C135.654 107.905 136.394 107.649 137.315 107.375C137.329 107.371 137.299 107.38 137.315 107.375Z",
    fill: "#75C4FD"
}), O("path", {
    d: "M308.981 78.7519C310.052 78.4043 311.158 78.7096 312.265 78.6613C313.655 78.6006 314.936 78.517 316.323 78.3531C319.497 77.9795 322.798 77.4906 325.984 77.3012C329.309 77.1025 332.514 76.8551 335.836 77.0295C338.809 77.1842 342.163 77.3405 345.105 77.7558C352.129 78.7468 359.331 79.0578 366.347 80.1158C372.252 81.008 377.93 82.1319 383.722 83.5644C385.925 84.0054 388.267 85.0754 389.126 85.3792C389.421 85.4833 389.37 85.8347 389.317 86.1595C389.306 86.2271 389.353 86.1146 389.317 86.1595C388.269 87.414 386.564 86.8124 385.259 86.4677C384.406 86.241 381.488 85.9494 381.011 85.9957C380.14 86.0815 379.277 86.014 379.656 87.2114C380.122 88.6824 382.391 89.7375 383.704 90.2419C385.883 91.0803 388.771 91.2561 390.845 92.4015C392.968 92.821 395.425 93.5002 397.022 93.9986C402.83 95.8103 407.806 98.8678 413.033 102.002C415.503 103.482 417.829 104.764 419.973 106.72C421.647 108.248 423.771 109.882 424.595 112.091C425.113 113.482 424.451 115.471 422.848 115.085C420.353 114.488 419.638 111.665 418.227 109.714C415.003 105.251 410.067 102.067 405.118 100.06C402.64 99.0556 399.803 98.729 397.204 98.1176C394.411 97.4613 391.597 97.0442 388.707 97.1736C385.646 97.3097 382.846 97.5534 379.819 98.0078C377.027 98.4264 374.252 98.4441 371.514 97.8441C368.766 97.2421 366.276 96.7553 363.6 95.9021C361.662 95.2848 359.013 94.5583 357.232 93.5247C355.699 92.6339 355.631 91.2381 357.241 90.186C359.87 88.4656 362.778 89.8021 365.546 90.3497C365.561 90.3527 365.532 90.3468 365.546 90.3497C367.858 90.804 369.649 90.098 371.923 89.3884C372.489 89.2128 373.255 89.0482 373.47 88.953C374.383 88.5432 375.895 87.8227 375.407 86.7394C374.868 85.5457 372.659 84.8846 371.55 84.4891C369.74 83.8428 368.053 82.9215 366.147 82.6743C365.654 82.6095 365.109 83.1606 364.6 83.1097C363.36 83.1121 361.769 83.348 360.543 83.418C357.43 83.5916 354.583 83.6228 351.464 83.4719C348.714 83.3377 346.432 82.8542 343.741 82.3102C340.773 81.7101 337.52 81.5879 334.471 81.5839C331.393 81.5811 328.6 81.7214 325.583 82.4181C322.758 83.0702 319.757 83.6198 316.887 84.0326C314.698 84.3481 312.467 84.6054 310.319 84.2137C309.079 83.9871 306.994 83.3394 306.461 81.9635C305.846 80.3659 307.736 79.1556 308.981 78.7519Z",
    fill: "url(#paint14_linear_1356_14057)"
}), O("path", {
    d: "M242.269 242.95C242.295 242.947 242.244 242.955 242.269 242.95C244.934 242.606 247.53 241.858 250.2 241.574C253.133 241.264 256.006 240.56 258.906 239.982C263.26 239.117 268.026 238.52 272.254 237.097C274.429 236.365 276.067 235.298 278.251 234.592C280.361 233.909 283.058 233.12 285.216 232.652C289.317 231.764 293.049 231.66 297.016 230.198C301.109 228.69 305.088 226.673 308.819 224.409C312.645 222.086 316.282 219.769 320.622 218.62C322.381 218.154 323.919 218.219 325.65 218.886C327.016 219.413 327.739 220.337 327.196 221.79C326.557 223.504 324.659 224.7 323.131 225.423C320.854 226.5 319.53 227.184 317.134 227.927C314.619 228.707 311.888 229.24 309.395 230.083C308.226 230.947 307.17 232.522 306.105 233.501C303.996 235.441 301.666 237.03 298.945 237.996C292.934 240.129 286.354 238.602 280.183 239.056C279.661 239.095 279.162 239.442 278.635 239.487C275.592 240.135 272.2 240.63 269.156 241.294C264.546 242.299 260.456 243.409 255.808 244.179C251.971 244.814 243.815 245.854 243.815 245.854L242.074 245.505C240.575 245.281 240.751 243.152 242.269 242.95Z",
    fill: "url(#paint15_linear_1356_14057)"
}), O("path", {
    d: "M432.985 171.626C438.212 165.465 445.109 153.64 442.906 144.649C442.162 137.999 433.671 132.912 424.963 135.518C420.16 136.957 416.435 142.146 419.724 144.498C420.656 145.164 422.187 145.591 423.391 145.969C434.204 149.375 434.925 162.538 425.069 169.683C421.087 172.569 416.347 174.292 411.914 176.719C400.151 183.162 399.887 196.847 387.7 202.712C382.326 205.298 375.761 206.838 370.297 209.275C359.98 213.88 352.555 221.733 342.241 226.341C337.225 228.584 330.266 231.632 323.483 234.12C321.475 234.855 321.999 237.058 324.056 236.46C324.098 236.449 324.017 236.474 324.056 236.46C329.079 234.971 334.437 233.161 339.331 231.33C352.278 226.48 365.28 220.971 377.43 214.775C401.78 202.367 416.881 190.609 432.985 171.626Z",
    fill: "url(#paint16_linear_1356_14057)"
}), O("path", {
    d: "M343.644 241.104C348.002 234.144 357.126 232.455 364.343 231.134C368.176 230.431 372.406 229.878 376.137 228.662C380.691 227.175 384.558 224.095 388.327 221.077C389.452 220.177 391.204 218.466 392.393 217.436C393.185 216.748 393.644 216.026 394.33 215.225C396 213.275 399.599 209.812 401.687 208.16C403.263 206.914 407.779 204.758 408.259 207.986C408.611 210.359 406.379 213.087 404.961 214.747C402.224 217.953 398.998 221.079 395.475 223.243C391.749 225.531 387.701 227.439 383.674 229.051C381.672 229.853 379.519 230.073 377.486 230.785C376.001 231.307 374.486 232.236 373.037 232.866C371.034 233.738 368.99 234.28 367.041 235.38C364.436 236.849 361.782 238.783 359.108 240.105C356.331 241.477 353.823 242.691 350.791 243.27C348.6 243.687 345.501 243.641 343.836 241.884C343.526 241.554 343.389 241.51 343.644 241.104Z",
    fill: "url(#paint17_linear_1356_14057)"
}), O("path", {
    d: "M190.163 273.219C222.905 268.849 232.64 262.943 213.962 259.057C195.285 255.172 187.5 262.08 188.434 266.2C189.366 270.32 180.381 271.326 169.286 272.39C158.193 273.454 157.141 276.354 190.163 273.219Z",
    fill: "url(#paint18_linear_1356_14057)"
}), O("path", {
    d: "M295.952 95.4242L241.395 135.226L251.54 111.77L295.952 95.4242Z",
    fill: "#E17726",
    stroke: "#E17726",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M170.111 95.4242L224.181 135.598L214.522 111.77L170.111 95.4242Z",
    fill: "#E27625",
    stroke: "#E27625",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M276.309 187.712L261.793 209.576L292.876 218.014L301.78 188.189L276.309 187.712Z",
    fill: "#E27625",
    stroke: "#E27625",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M164.336 188.189L173.186 218.014L204.215 209.576L189.753 187.712L164.336 188.189Z",
    fill: "#E27625",
    stroke: "#E27625",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M202.542 150.776L193.908 163.618L224.667 164.998L223.642 132.36L202.542 150.776Z",
    fill: "#E27625",
    stroke: "#E27625",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M263.52 150.775L242.097 131.989L241.395 164.998L272.154 163.618L263.52 150.775Z",
    fill: "#E27625",
    stroke: "#E27625",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M204.215 209.576L222.832 200.714L206.805 188.402L204.215 209.576Z",
    fill: "#E27625",
    stroke: "#E27625",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M243.23 200.714L261.793 209.576L259.257 188.402L243.23 200.714Z",
    fill: "#E27625",
    stroke: "#E27625",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M261.793 209.576L243.23 200.714L244.741 212.601L244.579 217.643L261.793 209.576Z",
    fill: "#D5BFB2",
    stroke: "#D5BFB2",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M204.215 209.576L221.483 217.643L221.375 212.601L222.832 200.714L204.215 209.576Z",
    fill: "#D5BFB2",
    stroke: "#D5BFB2",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M221.807 180.547L206.373 176.09L217.274 171.154L221.807 180.547Z",
    fill: "#233447",
    stroke: "#233447",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M244.255 180.547L248.788 171.154L259.742 176.09L244.255 180.547Z",
    fill: "#233447",
    stroke: "#233447",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M204.215 209.576L206.913 187.712L189.753 188.189L204.215 209.576Z",
    fill: "#CC6228",
    stroke: "#CC6228",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M259.149 187.712L261.793 209.576L276.309 188.189L259.149 187.712Z",
    fill: "#CC6228",
    stroke: "#CC6228",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M272.154 163.618L241.395 164.998L244.255 180.547L248.788 171.154L259.742 176.09L272.154 163.618Z",
    fill: "#CC6228",
    stroke: "#CC6228",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M206.373 176.09L217.274 171.154L221.807 180.547L224.667 164.998L193.908 163.618L206.373 176.09Z",
    fill: "#CC6228",
    stroke: "#CC6228",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M193.908 163.618L206.805 188.402L206.373 176.09L193.908 163.618Z",
    fill: "#E27525",
    stroke: "#E27525",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M259.743 176.09L259.257 188.402L272.154 163.618L259.743 176.09Z",
    fill: "#E27525",
    stroke: "#E27525",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M224.667 164.998L221.807 180.548L225.422 198.909L226.232 174.71L224.667 164.998Z",
    fill: "#E27525",
    stroke: "#E27525",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M241.395 164.998L239.884 174.657L240.64 198.909L244.255 180.548L241.395 164.998Z",
    fill: "#E27525",
    stroke: "#E27525",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M244.255 180.547L240.64 198.909L243.23 200.714L259.257 188.402L259.743 176.09L244.255 180.547Z",
    fill: "#F5841F",
    stroke: "#F5841F",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M206.373 176.09L206.805 188.402L222.832 200.714L225.422 198.909L221.807 180.547L206.373 176.09Z",
    fill: "#F5841F",
    stroke: "#F5841F",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M244.579 217.643L244.741 212.601L243.338 211.434H222.724L221.375 212.601L221.483 217.643L204.215 209.576L210.259 214.459L222.508 222.791H243.5L255.803 214.459L261.793 209.576L244.579 217.643Z",
    fill: "#C0AC9D",
    stroke: "#C0AC9D",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M243.23 200.714L240.64 198.909H225.422L222.832 200.714L221.375 212.601L222.724 211.434H243.338L244.741 212.601L243.23 200.714Z",
    fill: "#161616",
    stroke: "#161616",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M298.272 137.827L302.859 115.856L295.952 95.4242L243.23 133.899L263.52 150.775L292.174 159.001L298.488 151.731L295.736 149.767L300.107 145.84L296.761 143.293L301.132 140.002L298.272 137.827Z",
    fill: "#763E1A",
    stroke: "#763E1A",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M163.203 115.856L167.844 137.827L164.876 140.002L169.301 143.293L165.955 145.84L170.326 149.767L167.574 151.731L173.888 159.001L202.542 150.775L222.832 133.899L170.11 95.4242L163.203 115.856Z",
    fill: "#763E1A",
    stroke: "#763E1A",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M292.175 159.001L263.52 150.775L272.154 163.618L259.257 188.402L276.309 188.189H301.78L292.175 159.001Z",
    fill: "#F5841F",
    stroke: "#F5841F",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M202.542 150.775L173.888 159.001L164.336 188.189H189.753L206.805 188.402L193.908 163.618L202.542 150.775Z",
    fill: "#F5841F",
    stroke: "#F5841F",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("path", {
    d: "M241.395 164.998L243.23 133.9L251.54 111.77H214.522L222.832 133.9L224.667 164.998L225.368 174.763L225.422 198.909H240.64L240.694 174.763L241.395 164.998Z",
    fill: "#F5841F",
    stroke: "#F5841F",
    "stroke-width": "0.94513",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}), O("defs", null, O("linearGradient", {
    id: "paint0_linear_1356_14057",
    x1: "335.991",
    y1: "250.487",
    x2: "303.873",
    y2: "266.801",
    gradientUnits: "userSpaceOnUse"
}, O("stop", {
    "stop-color": "#FFE466"
}), O("stop", {
    offset: "1",
    "stop-color": "#FFAFEA"
})), O("linearGradient", {
    id: "paint1_linear_1356_14057",
    x1: "276.993",
    y1: "303.722",
    x2: "205.254",
    y2: "401.574",
    gradientUnits: "userSpaceOnUse"
}, O("stop", {
    "stop-color": "#75C3FC"
}), O("stop", {
    offset: "0.0929",
    "stop-color": "#81C2F6"
}), O("stop", {
    offset: "1",
    "stop-color": "#F0B8BD"
})), O("linearGradient", {
    id: "paint2_linear_1356_14057",
    x1: "271.074",
    y1: "119.924",
    x2: "553.077",
    y2: "104.53",
    gradientUnits: "userSpaceOnUse"
}, O("stop", {
    "stop-color": "#FFE466"
}), O("stop", {
    offset: "1",
    "stop-color": "#FFAFEA"
})), O("linearGradient", {
    id: "paint3_linear_1356_14057",
    x1: "264.209",
    y1: "91.0943",
    x2: "357.834",
    y2: "72.8792",
    gradientUnits: "userSpaceOnUse"
}, O("stop", {
    "stop-color": "#FFE466"
}), O("stop", {
    offset: "1",
    "stop-color": "#FFAFEA"
})), O("linearGradient", {
    id: "paint4_linear_1356_14057",
    x1: "212.46",
    y1: "121.997",
    x2: "92.6119",
    y2: "183.406",
    gradientUnits: "userSpaceOnUse"
}, O("stop", {
    "stop-color": "#FFE466"
}), O("stop", {
    offset: "1",
    "stop-color": "#FFAFEA"
})), O("linearGradient", {
    id: "paint5_linear_1356_14057",
    x1: "23.0498",
    y1: "204.411",
    x2: "161.86",
    y2: "163.003",
    gradientUnits: "userSpaceOnUse"
}, O("stop", {
    "stop-color": "#75C3FC"
}), O("stop", {
    offset: "0.0929",
    "stop-color": "#81C2F6"
}), O("stop", {
    offset: "1",
    "stop-color": "#F0B8BD"
})), O("linearGradient", {
    id: "paint6_linear_1356_14057",
    x1: "78.8647",
    y1: "240.375",
    x2: "74.9655",
    y2: "241.328",
    gradientUnits: "userSpaceOnUse"
}, O("stop", {
    "stop-color": "#75C3FC"
}), O("stop", {
    offset: "1",
    "stop-color": "#75C3FC"
})), O("linearGradient", {
    id: "paint7_linear_1356_14057",
    x1: "382.349",
    y1: "181.971",
    x2: "378.45",
    y2: "182.925",
    gradientUnits: "userSpaceOnUse"
}, O("stop", {
    "stop-color": "#75C3FC"
}), O("stop", {
    offset: "1",
    "stop-color": "#75C3FC"
})), O("linearGradient", {
    id: "paint8_linear_1356_14057",
    x1: "349.889",
    y1: "244.583",
    x2: "345.99",
    y2: "245.537",
    gradientUnits: "userSpaceOnUse"
}, O("stop", {
    "stop-color": "#75C3FC"
}), O("stop", {
    offset: "1",
    "stop-color": "#75C3FC"
})), O("linearGradient", {
    id: "paint9_linear_1356_14057",
    x1: "142.262",
    y1: "279.808",
    x2: "138.362",
    y2: "280.762",
    gradientUnits: "userSpaceOnUse"
}, O("stop", {
    "stop-color": "#75C3FC"
}), O("stop", {
    offset: "1",
    "stop-color": "#75C3FC"
})), O("linearGradient", {
    id: "paint10_linear_1356_14057",
    x1: "123.305",
    y1: "99.0746",
    x2: "119.406",
    y2: "100.028",
    gradientUnits: "userSpaceOnUse"
}, O("stop", {
    "stop-color": "#75C3FC"
}), O("stop", {
    offset: "1",
    "stop-color": "#75C3FC"
})), O("linearGradient", {
    id: "paint11_linear_1356_14057",
    x1: "371.818",
    y1: "156.617",
    x2: "367.919",
    y2: "157.571",
    gradientUnits: "userSpaceOnUse"
}, O("stop", {
    "stop-color": "#75C3FC"
}), O("stop", {
    offset: "1",
    "stop-color": "#75C3FC"
})), O("linearGradient", {
    id: "paint12_linear_1356_14057",
    x1: "385.281",
    y1: "242.958",
    x2: "381.382",
    y2: "243.911",
    gradientUnits: "userSpaceOnUse"
}, O("stop", {
    "stop-color": "#75C3FC"
}), O("stop", {
    offset: "1",
    "stop-color": "#75C3FC"
})), O("linearGradient", {
    id: "paint13_linear_1356_14057",
    x1: "367.125",
    y1: "37.5052",
    x2: "360.843",
    y2: "38.8076",
    gradientUnits: "userSpaceOnUse"
}, O("stop", {
    "stop-color": "#75C3FC"
}), O("stop", {
    offset: "1",
    "stop-color": "#75C3FC"
})), O("linearGradient", {
    id: "paint14_linear_1356_14057",
    x1: "300.182",
    y1: "91.321",
    x2: "479.464",
    y2: "104.041",
    gradientUnits: "userSpaceOnUse"
}, O("stop", {
    "stop-color": "#FFE466"
}), O("stop", {
    offset: "1",
    "stop-color": "#FFAFEA"
})), O("linearGradient", {
    id: "paint15_linear_1356_14057",
    x1: "363.434",
    y1: "201.232",
    x2: "102.977",
    y2: "302.269",
    gradientUnits: "userSpaceOnUse"
}, O("stop", {
    "stop-color": "#FFE466"
}), O("stop", {
    offset: "1",
    "stop-color": "#FFAFEA"
})), O("linearGradient", {
    id: "paint16_linear_1356_14057",
    x1: "447.962",
    y1: "165.159",
    x2: "313.049",
    y2: "197.95",
    gradientUnits: "userSpaceOnUse"
}, O("stop", {
    "stop-color": "#75C3FC"
}), O("stop", {
    offset: "0.0929",
    "stop-color": "#81C2F6"
}), O("stop", {
    offset: "1",
    "stop-color": "#F0B8BD"
})), O("linearGradient", {
    id: "paint17_linear_1356_14057",
    x1: "410.211",
    y1: "215.859",
    x2: "341.378",
    y2: "232.788",
    gradientUnits: "userSpaceOnUse"
}, O("stop", {
    "stop-color": "#75C3FC"
}), O("stop", {
    offset: "0.0929",
    "stop-color": "#81C2F6"
}), O("stop", {
    offset: "1",
    "stop-color": "#F0B8BD"
})), O("linearGradient", {
    id: "paint18_linear_1356_14057",
    x1: "222.282",
    y1: "258.986",
    x2: "162.257",
    y2: "273.774",
    gradientUnits: "userSpaceOnUse"
}, O("stop", {
    "stop-color": "#FFE466"
}), O("stop", {
    offset: "1",
    "stop-color": "#FFAFEA"
}))))
  , Rf = class {
    constructor(e) {
        oa(this, e),
        this.close = hn(this, "close"),
        this.connectWithExtension = hn(this, "connectWithExtension"),
        this.link = void 0,
        this.sdkVersion = void 0,
        this.preferDesktop = void 0,
        this.tab = 1,
        this.isDefaultTab = !0,
        this.translationsLoaded = !1,
        this.i18nInstance = new ma,
        this.setTab(this.preferDesktop ? 1 : 2)
    }
    async connectedCallback() {
        await this.i18nInstance.init({
            fallbackLng: "en"
        }),
        this.translationsLoaded = !0
    }
    onClose(e=!1) {
        this.close.emit({
            shouldTerminate: e
        })
    }
    connectWithExtensionHandler() {
        this.connectWithExtension.emit()
    }
    setTab(e) {
        this.tab = e,
        this.isDefaultTab = !1
    }
    disconnectedCallback() {
        this.onClose()
    }
    updatePreferDesktop(e) {
        e ? this.setTab(1) : this.setTab(2)
    }
    render() {
        if (!this.translationsLoaded)
            return null;
        const e = i => this.i18nInstance.t(i)
          , t = this.sdkVersion
          , n = this.isDefaultTab ? this.preferDesktop ? 1 : 2 : this.tab
          , r = Af(this.link, "svg", {
            ecc: "medium",
            scale: 2
        });
        return O(fa, {
            className: "select-modal"
        }, O("div", {
            class: "backdrop",
            onClick: () => this.onClose(!0)
        }), O("div", {
            class: "modal"
        }, O("div", {
            class: "closeButtonContainer"
        }, O("div", {
            class: "right"
        }, O("span", {
            class: "closeButton",
            onClick: () => this.onClose(!0)
        }, O(pa, null)))), O("div", {
            class: "logoContainer"
        }, O(ga, null)), O("div", null, O("div", {
            class: "tabcontainer"
        }, O("div", {
            class: "flexContainer"
        }, O("div", {
            onClick: () => this.setTab(1),
            class: "tab flexItem " + (n === 1 ? "tabactive" : "")
        }, e("DESKTOP")), O("div", {
            onClick: () => this.setTab(2),
            class: "tab flexItem " + (n === 2 ? "tabactive" : "")
        }, e("MOBILE")))), O("div", {
            style: {
                display: n === 1 ? "none" : "block"
            }
        }, O("div", {
            class: "flexContainer"
        }, O("div", {
            class: "flexItem",
            style: {
                textAlign: "center",
                marginTop: "4"
            }
        }, O("div", {
            class: "center",
            id: "sdk-mm-qrcode",
            innerHTML: r
        }), O("div", {
            class: "connectMobileText"
        }, e("SCAN_TO_CONNECT"), O("br", null), O("span", {
            class: "blue"
        }, O("b", null, e("META_MASK_MOBILE_APP"))))))), O("div", {
            style: {
                display: n === 2 ? "none" : "block"
            }
        }, O("div", {
            style: {
                display: "flex",
                justifyContent: "center",
                height: "300",
                marginTop: "-20"
            }
        }, O(Qp, null)), O("div", {
            class: "extensionLabel"
        }, e("SELECT_MODAL.CRYPTO_TAKE_CONTROL_TEXT")), O("button", {
            class: "button",
            onClick: () => this.connectWithExtensionHandler()
        }, O(Xp, null), O("span", {
            class: "installExtensionText"
        }, e("CONNECT_WITH_EXTENSION"))))), O(ha, {
            version: t
        })))
    }
    get el() {
        return so(this)
    }
    static get watchers() {
        return {
            preferDesktop: ["updatePreferDesktop"]
        }
    }
}
;
Rf.style = `.flexContainer {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: row;
}

.flexItem {
    flex: 1;
    justify-content: center;
    align-items: center;
}

.flexItem11 {
    flex: 11;
    justify-content: center;
    align-items: center;
}

.flexItem1 {
    flex: 1;
    justify-content: center;
    align-items: center;
}

.tab {
    padding: 8px;
    cursor: pointer;
    background-color: #F2F4F6;
    font-size: 12px;
    text-align: center;
    color: #24292E;
}

.tabcontainer {
    padding: 4px;
    background-color: #F2F4F6;
    border-radius: 8px;
    margin-bottom: 30px;
    margin-top: 30px;
}

.tabactive {
    background-color: white;
    -webkit-transition: background-color 300ms linear;
    -ms-transition: background-color 300ms linear;
    transition: background-color 300ms linear;
    border-radius: 8px;
}

.item {
    font-size: 12px;
    margin-bottom: 16px;
    border-radius: 8px;
    padding: 10px;
    border: 2px #F2F4F6 solid;
    color: #24292E;
}

.extensionLabel {
    font-style: normal;
    font-weight: bold;
    font-size: 14px;
    text-align: cetner;
    color: #24272A;
}

.notice {
    font-size: 12px;
    margin-left: 10px;
    margin-right: 10px;
    color: grey;
}

.button {
    margin-top: 41.5px;
    margin-bottom: 20px;
    width: 100%;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    padding: 12px 20px;
    background: #037DD6;
    border-radius: 32px;
    color: white;
    border: 0;
    font-size: 14px;
    cursor: pointer;
}

.backdrop {
    visibility: visible;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    z-index: 99998;
    background: rgba(0, 0, 0, 0.87);
    opacity: 0.3;
}

.modal {
    visibility: visible;
    position: fixed;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 99999;
    background: white;
    padding: 20px;
    border-radius: 8px;
    top: 50%;
    max-width: 100%;
    width: 460px;
    min-width: 300px;
    box-shadow: rgba(0, 0, 0, 0.2) 0px 11px 15px -7px, rgba(0, 0, 0, 0.14) 0px 24px 38px 3px, rgba(0, 0, 0, 0.12) 0px 9px 46px 8px;
    -webkit-font-smoothing: antialiased;
}

.closeButton {
    color: #BBC0C5;
    cursor: pointer;
}

.logoContainer {
    margin-left: 24px;
    margin-right: 24px;
    margin-top: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.connectMobileText {
    font-size: 14px;
    color: black;
    margin-top: 28px;
    margin-bottom: 28px;
    line-height: 2;
}

.blue {
    color: #037DD6;
    font-weight: 700;
}

.installExtensionText {
    margin-left: 10px;
}

.center {
    display: flex;
    justify-content: center;
    align-items: center;
}

.right {
    display: flex;
    align-items: center;
    justify-content: right;
}

#sdk-mm-qrcode {
    svg {
        width: 50%;
    }
}`;
var e2 = Object.freeze({
    __proto__: null,
    mm_install_modal: Lf,
    mm_pending_modal: Tf,
    mm_select_modal: Rf
});
export {xn as CommunicationLayerPreference, Be as ConnectionStatus, Yn as DEFAULT_SERVER_URL, te as EventType, ke as MessageType, r2 as MetaMaskSDK, Je as MetaMaskSDKEvent, Pt as PROVIDER_UPDATE_TYPE, Ue as PlatformType, U1 as SDKProvider, r2 as default};
