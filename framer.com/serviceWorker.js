"use strict";
(() => {
    var Ne = Object.create;
    var ae = Object.defineProperty;
    var Be = Object.getOwnPropertyDescriptor;
    var Fe = Object.getOwnPropertyNames;
    var _e = Object.getPrototypeOf,
        je = Object.prototype.hasOwnProperty;
    var We = (r, e) => () => (e || r((e = {
        exports: {}
    }).exports, e), e.exports);
    var Ue = (r, e, t, n) => {
        if (e && typeof e == "object" || typeof e == "function")
            for (let i of Fe(e)) !je.call(r, i) && i !== t && ae(r, i, {
                get: () => e[i],
                enumerable: !(n = Be(e, i)) || n.enumerable
            });
        return r
    };
    var $e = (r, e, t) => (t = r != null ? Ne(_e(r)) : {}, Ue(e || !r || !r.__esModule ? ae(t, "default", {
        value: r,
        enumerable: !0
    }) : t, r));
    var ce = We((K, q) => {
        (function(r, e) {
            typeof K == "object" && typeof q < "u" ? q.exports = e() : typeof define == "function" && define.amd ? define(e) : (r = r || self)["tiny-lru"] = e()
        })(K, function() {
            "use strict";
            class r {
                constructor(t = 0, n = 0) {
                    this.first = null, this.items = Object.create(null), this.last = null, this.max = t, this.size = 0, this.ttl = n
                }
                has(t) {
                    return t in this.items
                }
                clear() {
                    return this.first = null, this.items = Object.create(null), this.last = null, this.size = 0, this
                }
                delete(t) {
                    if (this.has(t)) {
                        let n = this.items[t];
                        delete this.items[t], this.size--, n.prev !== null && (n.prev.next = n.next), n.next !== null && (n.next.prev = n.prev), this.first === n && (this.first = n.next), this.last === n && (this.last = n.prev)
                    }
                    return this
                }
                evict() {
                    let t = this.first;
                    return delete this.items[t.key], this.first = t.next, this.first.prev = null, this.size--, this
                }
                get(t) {
                    let n;
                    if (this.has(t)) {
                        let i = this.items[t];
                        this.ttl > 0 && i.expiry <= new Date().getTime() ? this.delete(t) : (n = i.value, this.set(t, n, !0))
                    }
                    return n
                }
                keys() {
                    return Object.keys(this.items)
                }
                set(t, n, i = !1) {
                    let o;
                    if (i || this.has(t)) {
                        if (o = this.items[t], o.value = n, i === !1 && (o.expiry = this.ttl > 0 ? new Date().getTime() + this.ttl : this.ttl), this.last !== o) {
                            let s = this.last,
                                p = o.next,
                                h = o.prev;
                            this.first === o && (this.first = o.next), o.next = null, o.prev = this.last, s.next = o, h !== null && (h.next = p), p !== null && (p.prev = h)
                        }
                    } else this.max > 0 && this.size === this.max && this.evict(), o = this.items[t] = {
                        expiry: this.ttl > 0 ? new Date().getTime() + this.ttl : this.ttl,
                        key: t,
                        prev: this.last,
                        next: null,
                        value: n
                    }, ++this.size == 1 ? this.first = o : this.last.next = o;
                    return this.last = o, this
                }
            }
            return function(e = 1e3, t = 0) {
                if (isNaN(e) || e < 0) throw new TypeError("Invalid max value");
                if (isNaN(t) || t < 0) throw new TypeError("Invalid ttl value");
                return new r(e, t)
            }
        })
    });

    function le() {
        return ["/web/v2/dashboard/metadata"]
    }
    var Pe = $e(ce());

    function g(r, e) {
        r.waitUntil(e)
    }

    function T(r, ...e) {
        if (r) return;
        let t = Error("Assertion Error" + (e.length > 0 ? ": " + e.join(" ") : ""));
        if (t.stack) try {
            let n = t.stack.split(`
`);
            n[1] ? .includes("assert") ? (n.splice(1, 1), t.stack = n.join(`
`)) : n[0] ? .includes("assert") && (n.splice(0, 1), t.stack = n.join(`
`))
        } catch {}
        throw t
    }
    var Ft = Symbol("missing");
    var jt = Object.freeze([]);
    var de;

    function ue({
        error: r,
        tags: e,
        extras: t,
        critical: n,
        caller: i
    }) {
        T(de, "Set up an error callback with setErrorReporter, or configure Sentry with initializeEnvironment");
        let o = G(r, i);
        return de({
            error: o,
            tags: { ...o.tags,
                ...e
            },
            extras: { ...o.extras,
                ...t
            },
            critical: !!n
        }), o
    }

    function G(r, e = G) {
        return r instanceof Error ? r : new H(r, e)
    }
    var H = class extends Error {
        constructor(e, t) {
            let n = e ? JSON.stringify(e) : "No error message provided";
            if (super(n), this.message = n, t && Error.captureStackTrace) Error.captureStackTrace(this, t);
            else try {
                throw new Error
            } catch (i) {
                this.stack = i.stack
            }
        }
    };
    var v = typeof window < "u" ? window.location.hostname : void 0,
        fe = !!(v && ["web.framerlocal.com", "localhost", "127.0.0.1", "[::1]"].includes(v)),
        Y = (() => {
            if (!v) return;
            if (fe) return {
                main: v,
                previewLink: void 0
            };
            let r = /^(([^.]+\.)?beta\.)?((?:development\.)?framer\.com)$/u,
                e = v.match(r);
            if (!(!e || !e[3])) return {
                previewLink: e[2] && e[0],
                main: e[3]
            }
        })(),
        pe = {
            hosts: Y,
            isDevelopment: Y ? .main === "development.framer.com",
            isProduction: Y ? .main === "framer.com",
            isLocal: fe
        };
    var O;

    function D() {
        return typeof window > "u" ? {} : O || (O = Ve(), O)
    }

    function Ve() {
        let r = window.location,
            e = window ? .bootstrap ? .services;
        if (e) return e;
        let t;
        try {
            if (t = window.top.location.origin, e = window.top ? .bootstrap ? .services, e) return e
        } catch {}
        if (t && t !== r.origin) throw Error(`Unexpectedly embedded by ${t} (expected ${r.origin})`);
        if (r.origin.endsWith("framer.com") || r.origin.endsWith("framer.dev")) throw Error("ServiceMap data was not provided in document");
        try {
            let n = new URLSearchParams(r.search).get("services") || new URLSearchParams(r.hash.substring(1)).get("services");
            n && (e = JSON.parse(n))
        } catch {}
        if (e && typeof e == "object" && e.api) return e;
        throw Error("ServiceMap requested but not available")
    }

    function S(r, e = 0, t = new Set) {
        if (r === null) return r;
        if (typeof r == "function") return `[Function: ${r.name??"unknown"}]`;
        if (typeof r != "object") return r;
        if (r instanceof Error) return `[${r.toString()}]`;
        if (t.has(r)) return "[Circular]";
        if (e > 2) return "...";
        t.add(r);
        try {
            if ("toJSON" in r && typeof r.toJSON == "function") return S(r.toJSON(), e + 1, t);
            if (Array.isArray(r)) return r.map(n => S(n, e + 1, t));
            if (Object.getPrototypeOf(r) !== Object.prototype) return `[Object: ${"__class"in r&&r.__class||r.constructor?.name}]`; {
                let n = {};
                for (let [i, o] of Object.entries(r)) n[i] = S(o, e + 1, t);
                return n
            }
        } catch (n) {
            return `[Throws: ${n instanceof Error?n.message:n}]`
        } finally {
            t.delete(r)
        }
    }
    var Ke = ["trace", "debug", "info", "warn", "error"],
        qe = [":trace", ":debug", ":info", ":warn", ":error"];

    function ge(r, e) {
        let t = [];
        for (let n of r.split(/[ ,]/u)) {
            let i = n.trim();
            if (i.length === 0) continue;
            let o = 1,
                s = !1;
            i.startsWith("-") && (i = i.slice(1), o = 3, s = !0);
            for (let x = 0; x <= 4; x++) {
                let A = qe[x];
                if (A && i.endsWith(A)) {
                    o = x, s && (o += 1), i = i.slice(0, i.length - A.length), i.length === 0 && (i = "*");
                    break
                }
            }
            let p = new RegExp("^" + Ze(i).replace(/\\\*/gu, ".*") + "$"),
                h = 0;
            for (let x of e) x.id.match(p) && (x.level = o, ++h);
            h === 0 && t.push(n)
        }
        return t
    }
    var L = class r {
            constructor(e, t, n) {
                this.logger = e;
                this.level = t;
                this.parts = n;
                this.id = r.nextId++, this.time = Date.now()
            }
            static nextId = 0;
            id;
            time;
            stringPrefix;
            toMessage() {
                if (this.stringPrefix) return this.parts;
                let e = [new Date(this.time).toISOString().substr(-14, 14), Ke[this.level] + ": [" + this.logger.id + "]"],
                    t = 0;
                for (; t < this.parts.length; t++) {
                    let n = this.parts[t];
                    if (typeof n == "string") {
                        e.push(n);
                        continue
                    }
                    break
                }
                return this.stringPrefix = e.join(" "), this.parts.splice(0, t, this.stringPrefix), this.parts
            }
            toString() {
                return this.toMessage().map(e => {
                    let t = typeof e;
                    if (t === "string") return e;
                    if (t === "function") return `[Function: ${e.name??"unknown"}]`;
                    if (e instanceof Error) return e.stack ? ? e.toString();
                    let n = JSON.stringify(S(e));
                    return n ? .length > 253 ? n.slice(0, 250) + "..." : n
                }).join(" ")
            }
        },
        m = "*:app:info,app:info",
        me = typeof process < "u" && !!process.kill,
        He = me && !!process.env.CI;
    He ? m = "-:warn" : me && (m = "");
    try {
        typeof window < "u" && window.localStorage && (m = window.localStorage.logLevel || m)
    } catch {}
    try {
        typeof process < "u" && (m = process.env.DEBUG || m)
    } catch {}
    try {
        typeof window < "u" && Object.assign(window, {
            setLogLevel: we
        })
    } catch {}
    try {
        typeof window < "u" && window.postMessage && window.top === window && window.addEventListener("message", r => {
            if (!r.data || typeof r.data != "object") return;
            let {
                loggerId: e,
                level: t,
                parts: n,
                printed: i
            } = r.data;
            if (typeof e != "string" || !Array.isArray(n) || n.length < 1 || typeof t != "number") return;
            let o = M(e);
            if (t < 0 || t > 5) return;
            n[0] = n[0].replace("[", "*[");
            let s = new L(o, t, n);
            s.stringPrefix = n[0], y.push(s), !i && (o.level > t || console ? .log(...s.toMessage()))
        })
    } catch {}
    var Q;
    try {
        typeof window < "u" && window.postMessage && window.top !== window && (Q = r => {
            try {
                let e = r.toMessage().map(s => S(s)),
                    t = r.logger,
                    n = r.level,
                    i = t.level <= r.level,
                    o = {
                        loggerId: t.id,
                        level: n,
                        parts: e,
                        printed: i
                    };
                window.top ? .postMessage(o, D().app)
            } catch {}
        })
    } catch {}
    var J = {},
        y = [],
        xe = 1e3;

    function w(r, e, t) {
        let n = new L(r, e, t);
        for (y.push(n), Q ? .(n); y.length > xe;) y.shift();
        return n
    }

    function ye(r) {
        return typeof r == "number" && (xe = r), y
    }
    var Ge = /\/(?<filename>[^/.]+)(?=\.(?:debug\.)?html$)/u,
        he;

    function Ye() {
        if (!(typeof window > "u" || !window.location)) return he ? ? = Ge.exec(window.location.pathname) ? .groups ? .filename, he
    }

    function M(r) {
        let e = Ye();
        r = (e ? e + ":" : "") + r;
        let t = J[r];
        if (t) return t;
        let n = new N(r);
        return J[r] = n, ge(m, [n]), Q ? .(new L(n, -1, [])), n
    }

    function we(r, e = !0) {
        try {
            typeof window < "u" && window.localStorage && (window.localStorage.logLevel = r)
        } catch {}
        let t = m;
        m = r;
        let n = Object.values(J);
        for (let o of n) o.level = 3;
        let i = ge(r, n);
        if (i.length > 0 && console ? .warn("Some log level specs matched no loggers:", i), e && y.length > 0) {
            console ? .log("--- LOG REPLAY ---");
            for (let o of y) o.logger.level > o.level || (o.level >= 3 ? console ? .warn(...o.toMessage()) : console ? .log(...o.toMessage()));
            console ? .log("--- END OF LOG REPLAY ---")
        }
        return t
    }
    var Je = r => {
            let e = { ...r,
                logs: ye().slice(-50).map(t => t.toString().slice(0, 600)).join(`
`)
            };
            return r.logs && console ? .warn("extras.logs is reserved for log replay buffer, use another key"), e
        },
        N = class {
            constructor(e, t) {
                this.id = e;
                this.errorIsCritical = t ? ? (e === "fatal" || e.endsWith(":fatal"))
            }
            level = 3;
            didLog = {};
            errorIsCritical;
            extend(e) {
                let t = this.id + ":" + e;
                return M(t)
            }
            getBufferedMessages() {
                return y.filter(e => e.logger === this)
            }
            setLevel(e) {
                let t = this.level;
                return this.level = e, t
            }
            isLoggingTraceMessages() {
                return this.level >= 0
            }
            trace = (...e) => {
                if (this.level > 0) return;
                let t = w(this, 0, e);
                console ? .log(...t.toMessage())
            };
            debug = (...e) => {
                let t = w(this, 1, e);
                this.level > 1 || console ? .log(...t.toMessage())
            };
            info = (...e) => {
                let t = w(this, 2, e);
                this.level > 2 || console ? .info(...t.toMessage())
            };
            warn = (...e) => {
                let t = w(this, 3, e);
                this.level > 3 || console ? .warn(...t.toMessage())
            };
            warnOncePerMinute = (e, ...t) => {
                let n = this.didLog[e];
                if (n && n > Date.now()) return;
                this.didLog[e] = Date.now() + 1e3 * 60, t.unshift(e);
                let i = w(this, 3, t);
                this.level > 3 || console ? .warn(...i.toMessage())
            };
            error = (...e) => {
                let t = w(this, 4, e);
                this.level > 4 || console ? .error(...t.toMessage())
            };
            errorOncePerMinute = (e, ...t) => {
                let n = this.didLog[e];
                if (n && n > Date.now()) return;
                this.didLog[e] = Date.now() + 1e3 * 60, t.unshift(e);
                let i = w(this, 4, t);
                this.level > 4 || console ? .error(...i.toMessage())
            };
            reportError = (e, t, n, i) => {
                t = Je(t ? ? {});
                let o = ue({
                    caller: this.reportError,
                    error: e,
                    tags: { ...n,
                        handler: "logger",
                        where: this.id
                    },
                    extras: t,
                    critical: i ? ? this.errorIsCritical
                });
                t ? this.error(o, t) : this.error(o)
            };
            reportErrorOncePerMinute = (e, t) => {
                if (!Qe(e)) return;
                let n = this.didLog[e.message];
                n && n > Date.now() || (this.didLog[e.message] = Date.now() + 1e3 * 60, this.reportError(e, t))
            };
            reportCriticalError = (e, t, n) => this.reportError(e, t, n, !0)
        };

    function Qe(r) {
        return Object.prototype.hasOwnProperty.call(r, "message")
    }

    function Ze(r) {
        return r.replace(/[/\-\\^$*+?.()|[\]{}]/gu, "\\$&")
    }
    var Xe = Symbol("Mixed");
    var Me = "dependencies",
        Ee = "config",
        Z = `${Ee}/${Me}`,
        tt = `${Z}/importMap.json`,
        rt = `${Z}/dependencies.json`;
    var be;
    (Et => {
        function r(l, ...a) {
            return l.concat(a)
        }
        Et.push = r;

        function e(l) {
            return l.slice(0, -1)
        }
        Et.pop = e;

        function t(l, ...a) {
            return a.concat(l)
        }
        Et.unshift = t;

        function n(l, a, ...c) {
            let u = l.length;
            if (a < 0 || a > u) throw Error("index out of range: " + a);
            let d = l.slice();
            return d.splice(a, 0, ...c), d
        }
        Et.insert = n;

        function i(l, a, c) {
            let u = l.length;
            if (a < 0 || a >= u) throw Error("index out of range: " + a);
            let d = Array.isArray(c) ? c : [c],
                k = l.slice();
            return k.splice(a, 1, ...d), k
        }
        Et.replace = i;

        function o(l, a) {
            let c = l.length;
            if (a < 0 || a >= c) throw Error("index out of range: " + a);
            let u = l.slice();
            return u.splice(a, 1), u
        }
        Et.remove = o;

        function s(l, a, c) {
            let u = l.length;
            if (a < 0 || a >= u) throw Error("from index out of range: " + a);
            if (c < 0 || c >= u) throw Error("to index out of range: " + c);
            let d = l.slice();
            if (c === a) return d;
            let k = d[a];
            return a < c ? (d.splice(c + 1, 0, k), d.splice(a, 1)) : (d.splice(a, 1), d.splice(c, 0, k)), d
        }
        Et.move = s;

        function p(l, a) {
            let c = [],
                u = Math.min(l.length, a.length);
            for (let d = 0; d < u; d++) c.push([l[d], a[d]]);
            return c
        }
        Et.zip = p;

        function h(l, a, c) {
            let u = l.slice(),
                d = u[a];
            return d === void 0 || (u[a] = c(d)), u
        }
        Et.update = h;

        function x(l) {
            return Array.from(new Set(l))
        }
        Et.unique = x;

        function A(l, ...a) {
            return Array.from(new Set([...l, ...a.flat()]))
        }
        Et.union = A;

        function Mt(l, a) {
            return l.filter(a)
        }
        Et.filter = Mt
    })(be || = {});
    var nt = Object.prototype.hasOwnProperty;

    function it(r, e) {
        return nt.call(r, e)
    }
    var Ie;
    (n => {
        function r(i, o) {
            for (let s of Object.keys(i)) it(o, s) || delete i[s];
            for (let s of Object.keys(o)) i[s] === void 0 && (i[s] = o[s]);
            return Object.setPrototypeOf(i, Object.getPrototypeOf(o)), i
        }
        n.morphUsingTemplate = r;

        function e(i, o) {
            o && Object.assign(i, o)
        }
        n.writeOnce = e;

        function t(i, o) {
            return Object.assign(Object.create(Object.getPrototypeOf(i)), i, o)
        }
        n.update = t
    })(Ie || = {});
    var ke;
    (i => {
        function r(o, ...s) {
            return new Set([...o, ...s])
        }
        i.add = r;

        function e(o, ...s) {
            let p = new Set(o);
            for (let h of s) p.delete(h);
            return p
        }
        i.remove = e;

        function t(...o) {
            let s = new Set;
            for (let p of o)
                for (let h of p) s.add(h);
            return s
        }
        i.union = t;

        function n(o, s) {
            return o.has(s) ? i.remove(o, s) : i.add(o, s)
        }
        i.toggle = n
    })(ke || = {});
    var Te;
    (t => {
        function r(n, i, o) {
            let s = new Map(n);
            return s.set(i, o), s
        }
        t.set = r;

        function e(n, i) {
            let o = new Map(n);
            return o.delete(i), o
        }
        t.remove = e
    })(Te || = {});
    var B = class extends Promise {
        _state = "initial";
        resolve;
        reject;
        get state() {
            return this._state
        }
        pending() {
            return this._state = "pending", this
        }
        isResolved() {
            return this._state === "fulfilled" || this._state === "rejected"
        }
        constructor() {
            let e, t;
            super((n, i) => {
                e = n, t = i
            }), this.resolve = n => {
                this._state = "fulfilled", e(n)
            }, this.reject = n => {
                this._state = "rejected", t(n)
            }
        }
    };
    B.prototype.constructor = Promise;
    var ot = !1,
        st = !1,
        at = !1;
    typeof window < "u" && window.scheduler && (ot = "yield" in window.scheduler, st = "postTask" in window.scheduler, at = "isInputPending" in window.scheduler);
    var gr = M("task-queue");

    function lt() {
        var r = !navigator.userAgentData && /Safari\//.test(navigator.userAgent) && !/Chrom(e|ium)\//.test(navigator.userAgent);
        if (!r || !indexedDB.databases) return Promise.resolve();
        var e;
        return new Promise(function(t) {
            var n = function() {
                return indexedDB.databases().finally(t)
            };
            e = setInterval(n, 100), n()
        }).finally(function() {
            return clearInterval(e)
        })
    }
    var ve = lt;

    function F(r) {
        return new Promise((e, t) => {
            r.oncomplete = r.onsuccess = () => e(r.result), r.onabort = r.onerror = () => t(r.error)
        })
    }

    function Se(r, e, t) {
        let n = indexedDB.open(r, t);
        return n.onupgradeneeded = () => n.result.createObjectStore(e), F(n)
    }

    function ct(r, e) {
        let t = ve().then(() => Se(r, e)).then(n => n.objectStoreNames.contains(e) ? n : (n.close(), Se(r, e, n.version + 1)));
        return (n, i) => t.then(o => i(o.transaction(e, n).objectStore(e)))
    }
    var X;

    function ee() {
        return X || (X = ct("keyval-store", "keyval")), X
    }

    function _(r, e = ee()) {
        return e("readonly", t => F(t.get(r)))
    }

    function j(r, e, t = ee()) {
        return t("readwrite", n => (n.put(e, r), F(n.transaction)))
    }

    function W(r, e = ee()) {
        return e("readwrite", t => (t.delete(r), F(t.transaction)))
    }
    var $ = class r extends Error {
            message;
            code;
            data;
            isTemporary;
            ref;
            status;
            skipSentry;
            constructor({
                message: e,
                code: t,
                data: n = {},
                isTemporary: i,
                ref: o,
                status: s,
                skipSentry: p,
                cause: h
            }) {
                super(), Error.captureStackTrace && Error.captureStackTrace(this, r), this.message = e, this.code = t, this.data = n, this.isTemporary = !0, this.ref = o, this.status = s, this.skipSentry = !!p, this.cause = h, i !== void 0 ? this.isTemporary = i : s && (this.isTemporary = s !== U.BadRequest)
            }
            toString() {
                return this.message
            }
            isUnauthorized() {
                return this.status === U.Unauthorized
            }
            isNotFound() {
                return this.status === U.NotFound
            }
            isForbidden() {
                return this.status === U.Forbidden
            }
            isClientError() {
                return this.status && this.status >= 400 && this.status < 500
            }
            isServerError() {
                return this.status && this.status >= 500
            }
        },
        U = {
            Ok: 200,
            BadRequest: 400,
            Unauthorized: 401,
            PaymentDeclined: 402,
            Forbidden: 403,
            NotFound: 404,
            Conflict: 409
        };
    var f = M("accessTokenRefresher"),
        dt = 401,
        te = "access_token",
        re = "access_token.embed",
        C = class {
            _accessToken;
            _accessTokenExpiry;
            _accessTokenStorageKey;
            timer = null;
            url;
            RefreshWindow = 90 * 1e3;
            accessTokenWaitList = [];
            retryAttempt = 0;
            MaxRetryDelay = 60 * 1e3;
            BaseRetryDelay = 1e3;
            isUnauthorized = !1;
            hasStarted = !1;
            isEmbeddedCrossOrigin = !1;
            constructor(e) {
                this.url = `${e}/auth/web/access-token`;
                try {
                    typeof window < "u" && window.top ? .location.href
                } catch {
                    this.isEmbeddedCrossOrigin = !0
                }
            }
            async start() {
                if (this.hasStarted) return;
                this.hasStarted = !0;
                let e = await this.loadAccessTokenFromStorage(te);
                if (this.isEmbeddedCrossOrigin) {
                    let t = await this.loadAccessTokenFromStorage(re);
                    e && t ? e = e.expiry > t.expiry ? e : t : e = e || t
                }
                if (e) {
                    let {
                        accessToken: t,
                        expiry: n,
                        storageKey: i
                    } = e;
                    this.setToken(t, n, i), this.scheduleRefreshAt(new Date(n.getTime() - this.RefreshWindow))
                } else await this.refreshAccessTokenAndScheduleNextRefresh()
            }
            registerForNewToken(e) {
                f.debug("Adding waiter for new token"), this.accessTokenWaitList.push(e)
            }
            flushWaitList() {
                let e = this.accessTokenWaitList;
                this.accessTokenWaitList = [], f.debug("Flushing waitlist, contains", e.length, "waiters");
                for (let t of e) t(this._accessToken)
            }
            isUnauthorizedResponse(e) {
                return e.status === dt
            }
            handleServerError = e => {
                if (!this.isUnauthorizedResponse(e)) throw f.debug("Error response status:", e.status, "with text:", e.statusText), this.retryWithBackoff(), new $({
                    status: e.status,
                    message: e.statusText
                })
            };
            async refreshAccessTokenAndScheduleNextRefresh() {
                f.debug("Renewing access token"), this.hasStarted || (this.hasStarted = !0);
                let e;
                try {
                    e = await fetch(this.url, {
                        credentials: "include"
                    })
                } catch {
                    f.error("Connection error, retrying\u2026"), this.retryWithBackoff();
                    return
                }
                if (!e.ok) {
                    this.handleServerError(e), this.isUnauthorizedResponse(e) && (f.debug("Turning on unauthorized mode"), this.isUnauthorized = !0, this.flushWaitList());
                    return
                }
                f.debug("Received access token"), this.retryAttempt = 0;
                let t = await e.json(),
                    {
                        accessToken: n
                    } = t,
                    i;
                if (t.expiresInSeconds ? (i = Date.now() + t.expiresInSeconds * 1e3, f.debug("Received expiry seconds:", t.expiresInSeconds)) : i = t.expiresAt, !n) {
                    f.error("Unable to authenticate client"), this.retryWithBackoff();
                    return
                }
                let o = new Date(i);
                if (Number.isNaN(o.getTime())) {
                    f.error("Access Token expiry date is invalid"), this.retryWithBackoff();
                    return
                }
                this.setToken(n, o, this.isEmbeddedCrossOrigin ? re : te), this.scheduleRefreshAt(new Date(o.getTime() - this.RefreshWindow))
            }
            setToken(e, t, n) {
                f.debug("Setting acccess token"), this._accessToken = e, this._accessTokenExpiry = t, this._accessTokenStorageKey = n, this.flushWaitList(), this.saveAccessTokenInStorage(n, {
                    accessToken: e,
                    expiresAt: t.toISOString()
                })
            }
            clearRefreshTimer() {
                this.timer && (f.debug("Clearing refresh timer"), clearTimeout(this.timer), this.timer = null)
            }
            retryWithBackoff() {
                this.clearRefreshTimer(), this.retryAttempt += 1;
                let e = Math.floor(Math.random() * Math.min(this.MaxRetryDelay, this.BaseRetryDelay * Math.pow(2, this.retryAttempt)));
                f.debug("Retrying after", e), this.scheduleRefreshAfter(e)
            }
            scheduleRefreshAfter(e) {
                this.clearRefreshTimer(), this.timer = setTimeout(() => this.refreshAccessTokenAndScheduleNextRefresh(), e)
            }
            scheduleRefreshAt(e) {
                let t = e.getTime() - new Date().getTime();
                if (t <= 0) throw new Error("Refresh time is not valid");
                this.scheduleRefreshAfter(t)
            }
            async saveAccessTokenInStorage(e, t) {
                try {
                    await j(e, t)
                } catch (n) {
                    f.debug("Error in storing access token", n)
                }
            }
            async loadAccessTokenFromStorage(e) {
                try {
                    let t = await _(e);
                    if (!t) return null;
                    let {
                        accessToken: n,
                        expiresAt: i
                    } = t, o = new Date(i);
                    return o.getTime() - new Date().getTime() <= this.RefreshWindow ? null : {
                        accessToken: n,
                        expiry: o,
                        storageKey: e
                    }
                } catch (t) {
                    return f.warn("Warning: failed to read the access token from IndexedDB (via idb-keyval):", t), null
                }
            }
            hasAccessTokenExpired() {
                return this._accessTokenExpiry ? new Date >= this._accessTokenExpiry : !1
            }
            isAccessTokenValid() {
                return this._accessToken && !this.isUnauthorized && !this.hasAccessTokenExpired()
            }
            async getAccessToken() {
                if (this.isUnauthorized) return Promise.resolve(void 0);
                if (this.isAccessTokenValid()) return Promise.resolve(this._accessToken);
                let e = new Promise(t => this.registerForNewToken(t));
                return this.hasAccessTokenExpired() && await this.discardAccessToken(!0), this.hasStarted || await this.start(), e
            }
            async getAuthorizationHeaderValue() {
                let e = await this.getAccessToken();
                if (e) return `Bearer ${e}`
            }
            async stopAuthentication() {
                try {
                    await this.discardAccessToken(!1), this.hasStarted = !1, await W(te), await W(re)
                } catch {}
            }
            async discardAccessToken(e = !1) {
                try {
                    f.debug("Discarding access token with renewal", e), this.clearRefreshTimer(), this._accessToken = void 0, this._accessTokenExpiry = void 0, this._accessTokenStorageKey && await W(this._accessTokenStorageKey), this._accessTokenStorageKey = void 0, e && !this.isUnauthorized && this.scheduleRefreshAfter(0)
                } catch {}
            }
            async withAuthorizationHeader(e) {
                let t = await this.getAuthorizationHeaderValue();
                return t && (e.headers = new Headers(e.headers), e.headers.set("authorization", t)), e
            }
        };
    var z;
    E();
    async function E() {
        if (!z) try {
            z = await _("apiBaseURL")
        } catch (r) {
            console.log("Unable to get apiBaseURL from IndexedDB", r)
        }
        return z
    }
    async function Re(r) {
        z = r, await j("apiBaseURL", r)
    }
    var b;
    ne();
    async function ne() {
        let r = await E();
        r && (b = new C(r))
    }
    var ut = 100,
        ft = 2 * 60 * 1e3,
        ie = (0, Pe.default)(ut, ft);
    async function pt(r, e) {
        try {
            return await r.responsePromise
        } catch (t) {
            return console.error(`The prefetch request failed for some reason. Maybe the prefetching implementation got outdated, and we\u2019re sending incorrect requests?

`, t), fetch(e)
        }
    }
    async function ht() {
        if (!b) return;
        let r = await E();
        if (!r) throw new Error("The service worker has the access token but doesn\u2019t have the API server. This isn\u2019t supposed to happen because accessTokenRefresher also depends on the API server.");
        let e = await b.withAuthorizationHeader({
                mode: "cors",
                credentials: "include",
                redirect: "error"
            }),
            t = gt(r, ...le());
        return {
            dashboard: {
                url: t,
                responsePromise: fetch(t, e)
            }
        }
    }

    function gt(r, e, t) {
        let n = new URL(e, r);
        return t && (n.search = `?${new URLSearchParams(t)}`), n.href
    }

    function mt(r) {
        let e = new URL(r).pathname;
        return e === "/projects" || e === "/projects/" || e.startsWith("/projects/folder")
    }
    var R = {
        fetch(r) {
            let e = r.clientId || r.resultingClientId;
            if (!e) return;
            if (r.request.mode === "navigate" && mt(r.request.url)) {
                g(r, ht().then(n => {
                    n && ie.set(e, n.dashboard)
                }));
                return
            }
            let t = ie.get(e);
            if (t && r.request.url === t.url) {
                r.respondWith(pt(t, r.request)), ie.delete(e);
                return
            }
        },
        message(r) {
            let e = r.data;
            if (e.type === "refreshApiServer") {
                let t = e.payload.api;
                r.waitUntil(E().then(n => {
                    if (n !== t) return Re(t).then(() => ne())
                }))
            }
            e.type === "signOut" && b && r.waitUntil(b.stopAuthentication())
        }
    };
    var oe = "/s/offline-COW44ZFL.html";
    var V = "service-worker",
        De = ["https://app.framerstatic.com/service-worker-assets/Inter-Regular.a3742754.woff2?src=offline", "https://app.framerstatic.com/service-worker-assets/Inter-Bold.ba58d2af.woff2?src=offline"],
        se = [oe, ...De];

    function Ae(r, e) {
        return e.findIndex(t => r.endsWith(t)) !== -1
    }
    async function Oe({
        force: r
    } = {}) {
        let e = await caches.open(V);
        if (r) return e.addAll(se);
        let t = async n => {
            if (!await e.match(n)) return e.add(n)
        };
        await Promise.all(se.map(n => t(n)))
    }
    async function yt(r) {
        try {
            return await fetch(r.request, {
                referrer: r.request.referrer
            })
        } catch (e) {
            console.error(`Unable to load ${r.request.url}`, e);
            let t = e instanceof TypeError,
                n = e instanceof DOMException && e.name === "NetworkError";
            if (!(t || n)) throw e;
            return await (await caches.open(V)).match(oe)
        }
    }

    function wt(r) {
        let t = new URL(r).pathname;
        return t.startsWith("/projects") || t.startsWith("/share")
    }
    var P = {
        install(r) {
            g(r, Oe({
                force: !0
            }))
        },
        activate(r) {
            g(r, (async () => {
                let t = await caches.open(V),
                    n = await t.keys();
                await Promise.all(n.map(i => {
                    if (!Ae(i.url, se)) return t.delete(i)
                }))
            })())
        },
        fetch(r) {
            if (r.request.mode === "navigate" && wt(r.request.url)) r.respondWith(yt(r)), g(r, Oe().catch(e => {
                console.warn("Unable to re-cache the offline page", e)
            }));
            else if (Ae(r.request.url, De)) {
                let e = caches.open(V).then(t => t.match(r.request));
                r.respondWith(e)
            }
        }
    };
    var I = self;
    I.addEventListener("install", function(r) {
        P.install ? .(r), R.install ? .(r), g(r, I.skipWaiting())
    });
    I.addEventListener("activate", function(r) {
        P.activate ? .(r), R.activate ? .(r), g(r, I.registration.navigationPreload ? .disable() ? ? Promise.resolve())
    });
    I.addEventListener("fetch", function(r) {
        P.fetch ? .(r), R.fetch ? .(r)
    });
    I.addEventListener("message", function(r) {
        P.message ? .(r), R.message ? .(r)
    });
})();