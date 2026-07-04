
var i = require('polyglot.min'),
    a = null,
    LOCALE_KEY = "app_locale";

function flatten(e, t, n) {
    t = t || "";
    n = n || {};
    if (null == e) return n;
    if ("object" != typeof e) {
        n[t.replace(/^\./, "")] = e;
        return n;
    }
    for (var r in e) flatten(e[r], t ? t + "." + r : r, n);
    return n;
}

function s(e) {
    return window.i18n.languages[e]
}

function c(e) {
    e && (a ? a.replace(e) : a = new i({
        phrases: e,
        allowMissing: !0
    }))
}

function getSavedLocale() {
    try {
        var e = cc.sys.localStorage.getItem(LOCALE_KEY);
        if ("zh-CN" === e || "en-US" === e || "ur-PK" === e) return e;
        if ("zh" === e) return "zh-CN";
        if ("en" === e) return "en-US";
        if ("ur" === e) return "ur-PK";
    } catch (t) {}
    return null
}

function detectLocale() {
    try {
        var e = cc.sys.language,
            t = cc.sys.languageCode || "";
        if ("zh" === e) return "zh-CN";
        if ("ur" === e || -1 != t.indexOf("ur") || -1 != t.indexOf("pk")) return "ur-PK";
    } catch (n) {}
    return "en-US"
}

function saveLocale(e) {
    try {
        cc.sys.localStorage.setItem(LOCALE_KEY, e)
    } catch (t) {}
}

window.i18n || (window.i18n = {
    languages: {},
    curLang: ""
})

module.exports = {
    init: function(e) {
        if (e !== window.i18n.curLang) {
            var t = s(e) || {};
            window.i18n.curLang = e, c(t), this.inst = a
        }
    },
    bootstrap: function(e) {
        var t = this,
            n = ["zh-CN", "en-US", "ur-PK"],
            r = 0,
            o = getSavedLocale() || detectLocale();
        n.forEach(function(i) {
            cc.loader.loadRes("i18n/" + i, cc.JsonAsset, function(a, s) {
                r++;
                if (!a && s && s.json) window.i18n.languages[i] = flatten(s.json);
                if (r >= n.length) {
                    window.i18n.languages[o] || (o = "zh-CN");
                    t.init(o), e && e()
                }
            })
        })
    },
    setLocale: function(e) {
        saveLocale(e), this.init(e), this.updateSceneRenderers()
    },
    getLocale: function() {
        return window.i18n.curLang || "zh-CN"
    },
    t: function(e, t) {
        if (a) return a.t(e, t)
    },
    inst: a,
    updateSceneRenderers: function() {
        for (var e = cc.director.getScene().children, t = [], n = 0; n < e.length; ++n) {
            var i = e[n].getComponentsInChildren("LocalizedLabel");
            Array.prototype.push.apply(t, i)
        }
        for (var a = 0; a < t.length; ++a) {
            var s = t[a];
            s.node.active && s.updateLabel()
        }
        for (var c = [], o = 0; o < e.length; ++o) {
            var r = e[o].getComponentsInChildren("LocalizedSprite");
            Array.prototype.push.apply(c, r)
        }
        for (var l = 0; l < c.length; ++l) {
            var d = c[l];
            d.node.active && d.updateSprite(window.i18n.curLang)
        }
    }
}
