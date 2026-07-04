var i = require('PlayerInfo');
cc.Class({
    extends: cc.Component,
    properties: {
        new: {
            default: null,
            type: cc.Node
        },
        skinSpr: {
            default: null,
            type: cc.Sprite
        },
        index: {
            default: 0,
            visible: !1
        },
        ui_skin: {
            default: null,
            type: cc.SpriteAtlas
        },
        btnPlay: {
            default: null,
            type: cc.Node
        }
    },
    start: function() {},
    init: function() {
        for (var e = JSON.parse(i.skinList), t = JSON.parse(i.shopList), n = 0, a = 0; a < e.length; ++a) 1 == e[a] && n++;
        if (n == e.length) return !1;
        for (;;) {
            var s = parseInt(9 * Math.random());
            if (1 != e[t[s] - 1]) {
                this.skinSpr.spriteFrame = this.ui_skin.getSpriteFrame("skin_p" + t[s]), this.index = s;
                break
            }
        }
        return this.btnPlay.stopAllActions(), this.btnPlay.scale = 1, this.btnPlay.runAction(cc.repeatForever(cc.sequence(cc.delayTime(.1), cc.scaleTo(.1, 1.2).easing(cc.easeQuadraticActionOut(3)), cc.scaleTo(.1, 1.1).easing(cc.easeQuadraticActionIn(3)), cc.scaleTo(.1, 1.2).easing(cc.easeQuadraticActionOut(3)), cc.scaleTo(.1, 1.1).easing(cc.easeQuadraticActionIn(3)), cc.delayTime(2)))), !0
    },
    onBtnPlay: function() {
        gameInstance.soundManager.playSound("btn"), gameInstance.sdkHelper.showAd(2, function(e) {
            if ("played" == e) {
                var t = JSON.parse(i.skinList),
                    n = JSON.parse(i.shopList);
                t[n[this.index] - 1] = 1, i.skinList = JSON.stringify(t), cc.sys.localStorage.setItem("playerinfo_skinlist", i.skinList);
                var a = i.useSkin;
                i.useSkin = n[this.index], cc.sys.localStorage.setItem("playerinfo_useskin", i.useSkin), n[this.index] = a, i.shopList = JSON.stringify(n), cc.sys.localStorage.setItem("playerinfo_shoplist", i.shopList), gameInstance.gameView.player.updateSkin(), gameInstance.startView.updateSkinNum(), gameInstance.gotSkinView.node.active = !0, gameInstance.gotSkinView.init(n[this.index], 2), this.node.active = !1
            }
        }.bind(this))
    },
    onBtnClose: function() {
        gameInstance.soundManager.playSound("btn"), this.node.active = !1, gameInstance.gameView.state = "running"
    }
})