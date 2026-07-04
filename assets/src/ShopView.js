var i = require('PlayerInfo');
cc.Class({
    extends: cc.Component,
    properties: {
        items: {
            default: [],
            type: [require('ShopItem')]
        },
        curSpr: {
            default: null,
            type: cc.Sprite
        },
        ui_skin: {
            default: null,
            type: cc.SpriteAtlas
        },
        goldLabel: {
            default: null,
            type: cc.Label
        }
    },
    start: function() {
        var e = cc.view.getVisibleSize();
        if ((e.height / e.width).toFixed(3) > (1334 / 750).toFixed(3)) {
            var t = this.goldLabel.node.parent.parent.getComponent(cc.Widget);
            t.top = 225, t.updateAlignment()
        }
    },
    init: function() {
        for (var e = JSON.parse(i.skinList), t = JSON.parse(i.shopList), n = 0; n < this.items.length; ++n) {
            var a = this.items[n],
                s = this.ui_skin.getSpriteFrame("skin_p" + t[n]);
            null != s && (a.selfSpr.spriteFrame = s), a.skinNo = t[n], a.selfSpr.node.color = 1 == e[t[n] - 1] ? cc.color(255, 255, 255) : cc.color(140, 140, 140)
        }
        var c = this.ui_skin.getSpriteFrame("skin_p" + i.useSkin);
        null != c && (this.curSpr.spriteFrame = c), this.curSpr.node.color = cc.color(255, 255, 255), this.goldLabel.string = i.gold + ""
    },
    onClickItem: function(e, t) {
        gameInstance.soundManager.playSound("btn");
        var n = JSON.parse(i.skinList),
            a = JSON.parse(i.shopList),
            s = JSON.parse(t),
            c = i.useSkin;
        if (0 != n[a[s] - 1]) {
            i.useSkin = this.items[s].skinNo, a[s] = c, i.shopList = JSON.stringify(a), this.items[s].skinNo = c;
            var o = this.ui_skin.getSpriteFrame("skin_p" + c),
                r = this.ui_skin.getSpriteFrame("skin_p" + i.useSkin);
            null != o && (this.items[s].selfSpr.spriteFrame = o), null != r && (this.curSpr.spriteFrame = r), this.items[s].selfSpr.node.color = cc.color(255, 255, 255), gameInstance.gameView.player.updateSkin(), cc.sys.localStorage.setItem("playerinfo_useskin", i.useSkin), cc.sys.localStorage.setItem("playerinfo_shoplist", i.shopList)
        }
    },
    onBtnUnlock: function() {
        if (gameInstance.soundManager.playSound("btn"), !(i.gold < 30)) {
            for (var e = JSON.parse(i.skinList), t = JSON.parse(i.shopList), n = 0, a = 0; a < e.length; ++a) 1 == e[a] && n++;
            if (n != e.length) {
                var s = Math.max(.3 * (10 - n) / 9, .2),
                    c = -1,
                    o = function() {
                        var a = this,
                            r = function() {
                                var r = parseInt(9 * Math.random());
                                return 1 == e[t[r] - 1] || n < 9 && r == c ? "continue" : (a.items[r].selfSpr.node.scale = 1, a.items[r].selfSpr.node.stopAllActions(), a.items[r].selfSpr.node.runAction(cc.sequence(cc.scaleTo(.1, 1.2).easing(cc.easeQuadraticActionOut()), cc.scaleTo(.1, 1).easing(cc.easeQuadraticActionIn()))), 9 == n || s < .15 ? (e[t[r] - 1] = 1, a.items[r].selfSpr.node.color = cc.color(255, 255, 255), i.skinList = JSON.stringify(e), cc.sys.localStorage.setItem("playerinfo_skinlist", i.skinList), i.gold -= 30, cc.sys.localStorage.setItem("playerinfo_gold", i.gold), gameInstance.startView.updateSkinNum(), gameInstance.gameView.updateGold(), a.goldLabel.string = "" + i.gold, setTimeout(function() {
                                    gameInstance.gotSkinView.node.active = !0, gameInstance.gotSkinView.init(t[r], 1)
                                }, .2), "break") : (setTimeout(o, 1e3 * s), s -= .01, c = r, "break"))
                            };
                        e: for (;;) {
                            switch (r()) {
                                case "continue":
                                    continue;
                                case "break":
                                    break e
                            }
                        }
                    }.bind(this);
                o()
            }
        }
    },
    onBtnPlayAd: function() {
        gameInstance.soundManager.playSound("btn"), gameInstance.sdkHelper.showAd(2, function(e) {
            "played" == e && (i.gold += 10, cc.sys.localStorage.setItem("playerinfo_gold", i.gold), gameInstance.gameView.updateGold(), this.goldLabel.string = i.gold + "")
        }.bind(this))
    },
    onBtnExit: function() {
        gameInstance.soundManager.playSound("btn"), this.node.active = !1, Math.random() < .3 && gameInstance.sdkHelper.showAd(1)
    }
})