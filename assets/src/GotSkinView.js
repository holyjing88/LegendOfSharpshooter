require('PlayerInfo');
cc.Class({
    extends: cc.Component,
    properties: {
        skinSpr: {
            default: null,
            type: cc.Sprite
        },
        ui_skin: {
            default: null,
            type: cc.SpriteAtlas
        },
        btnShare: {
            default: null,
            type: cc.Node
        },
        fromType: {
            default: 1,
            visible: !1
        },
        light: {
            default: null,
            type: cc.Node
        }
    },
    start: function() {},
    init: function(e, t) {
        this.fromType = t, this.skinSpr.spriteFrame = this.ui_skin.getSpriteFrame("skin_p" + e), this.btnShare.stopAllActions(), this.btnShare.scale = 1, this.btnShare.runAction(cc.repeatForever(cc.sequence(cc.delayTime(.5), cc.scaleTo(.1, 1.2).easing(cc.easeQuadraticActionOut(3)), cc.scaleTo(.1, 1.1).easing(cc.easeQuadraticActionIn(3)), cc.scaleTo(.1, 1.2).easing(cc.easeQuadraticActionOut(3)), cc.scaleTo(.1, 1.1).easing(cc.easeQuadraticActionIn(3)), cc.delayTime(1.5)))), gameInstance.sdkHelper.showAd(0), this.light.stopAllActions(), this.light.runAction(cc.repeatForever(cc.rotateBy(5, 180)))
    },
    onBtnShare: function() {
        gameInstance.soundManager.playSound("btn"), gameInstance.sdkHelper.share("\u6709\u4e00\u79cd\u68a6\u60f3\u53eb\u300e\u79f0\u9738\u670b\u53cb\u5708\u300f\uff0c\u522b\u8ff7\u604b\u54e5\uff0c\u54e5\u53ea\u662f\u4e2a\u4f20\u8bf4\u3002", "https://miniarcher-1256660609.cos.ap-chengdu.myqcloud.com/share/archery.png", null, null)
    },
    onBtnClose: function() {
        gameInstance.soundManager.playSound("btn"), this.node.active = !1, 2 == this.fromType && (gameInstance.gameView.state = "running", gameInstance.soundManager.stopClock()), gameInstance.sdkHelper.showAd(0)
    }
})