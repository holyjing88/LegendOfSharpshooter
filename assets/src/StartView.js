var i = require('PlayerInfo'),
    lang = require('LanguageData');
cc.Class({
    extends: cc.Component,
    properties: {
        skinLabel: {
            default: null,
            type: cc.Label
        },
        settingContent: {
            default: null,
            type: cc.Node
        },
        settingOpen: {
            default: !1,
            visible: !1
        },
        btnSoundClose: {
            default: null,
            type: cc.Node
        },
        btnSoundOpen: {
            default: null,
            type: cc.Node
        }
    },
    start: function() {
        var e = cc.view.getVisibleSize();
        if ((e.height / e.width).toFixed(3) > (1334 / 750).toFixed(3)) {
            var t = this.settingContent.parent.parent.getComponent(cc.Widget);
            t.top = 210, t.updateAlignment()
        }
    },
    init: function() {
        this.ensureLanguageRow(), this.updateSkinNum(), this.updateSoundBtn(), this.applyLanguageLabels()
    },
    applyLanguageLabels: function() {
        var e = this.skinLabel && this.skinLabel.node && this.skinLabel.node.parent && this.skinLabel.node.parent.getComponentInChildren(cc.Label);
        e && e !== this.skinLabel && lang.t("skin") && (e.string = lang.t("skin"))
    },
    ensureLanguageRow: function() {
        if (this._langRow && this._langRow.isValid) return this.refreshLanguageUi();
        if (!this.settingContent) return;
        var e = new cc.Node("languageRow");
        e.parent = this.settingContent, e.setPosition(0, -70), this._langBtnMap = {};
        var t = this,
            n = function(n, i, a, s, c) {
                var o = new cc.Node(n);
                o.parent = i, o.setPosition(a, 0), o.setContentSize(100, 48);
                var r = o.addComponent(cc.Label);
                r.fontSize = 22, r.lineHeight = 26, r.string = s, o.addComponent(cc.Button), o.on("click", function() {
                    gameInstance.soundManager.playSound("btn"), lang.setLocale(c), t.applyLanguageLabels(), t.refreshLanguageUi()
                }, t), t._langBtnMap[n] = r
            };
        n("langZhBtn", e, -110, "中文", "zh-CN"), n("langEnBtn", e, 0, "English", "en-US"), n("langUrBtn", e, 110, "اردو", "ur-PK"), this._langRow = e, this.refreshLanguageUi()
    },
    refreshLanguageUi: function() {
        if (!this._langBtnMap) return;
        var e = lang.getLocale();
        this._langBtnMap.langZhBtn && (this._langBtnMap.langZhBtn.node.color = "zh-CN" === e ? cc.color(255, 176, 56) : cc.color(255, 255, 255)), this._langBtnMap.langEnBtn && (this._langBtnMap.langEnBtn.node.color = "en-US" === e ? cc.color(255, 176, 56) : cc.color(255, 255, 255)), this._langBtnMap.langUrBtn && (this._langBtnMap.langUrBtn.node.color = "ur-PK" === e ? cc.color(255, 176, 56) : cc.color(255, 255, 255))
    },
    updateSkinNum: function() {
        for (var e = JSON.parse(i.skinList), t = 0, n = 0; n < e.length; ++n) 1 == e[n] && t++;
        this.skinLabel.string = t + "/10"
    },
    onBtnSetting: function() {
        gameInstance.soundManager.playSound("btn"), this.settingOpen || (this.settingContent.active = !0), this.ensureLanguageRow(), this.settingContent.stopAllActions(), this.settingContent.runAction(cc.sequence(cc.moveTo(.3, cc.v2(0, this.settingOpen ? 200 : 0)).easing(cc.easeQuadraticActionOut()), cc.callFunc(function() {
            this.settingOpen = !this.settingOpen, this.settingOpen || (this.settingContent.active = !1)
        }.bind(this))))
    },
    onBtnSound: function() {
        gameInstance.soundManager.playSound("btn"), gameInstance.soundManager.setSoundOpen(!gameInstance.soundManager.isSoundOpen), this.updateSoundBtn()
    },
    updateSoundBtn: function() {
        this.btnSoundClose.active = gameInstance.soundManager.isSoundOpen, this.btnSoundOpen.active = !gameInstance.soundManager.isSoundOpen
    },
    onBtnLock: function() {
        gameInstance.soundManager.playSound("btn")
    },
    onBtnStart: function(e, t) {
        var n = JSON.parse(t);
        n > 1 || (gameInstance.soundManager.playSound("btn"), gameInstance.gameView.startGame(n), this.node.active = !1)
    },
    onBtnShop: function() {
        gameInstance.soundManager.playSound("btn"), gameInstance.shopView.node.active = !0, gameInstance.shopView.init()
    },
    onBtnRank: function() {
        gameInstance.soundManager.playSound("btn"), this.onRankCallback()
    },
    onRankCallback: function() {
        this.node.active = !1, gameInstance.rankView.node.active = !0, gameInstance.rankView.init()
    }
})
