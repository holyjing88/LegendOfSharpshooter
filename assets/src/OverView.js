//电子邮件puhalskijsemen@gmail.com
//源码网站 开vpn全局模式打开 https://web3incubators.com/
//电报https://t.me/gamecode999
//网页客服 https://web3incubators.com/kefu.html




var i = require('PlayerInfo');
cc.Class({
    extends: cc.Component,
    properties: {
        scoreLabel: {
            default: null,
            type: cc.Label
        },
        higScoreLabel: {
            default: null,
            type: cc.Label
        },
        noArrow: {
            default: null,
            type: cc.Node
        },
        noTime: {
            default: null,
            type: cc.Node
        }
    },
    start: function() {},
    init: function() {
        this.scoreLabel.string = "" + gameInstance.gameView.score, this.higScoreLabel.string = "" + i.highScore, 0 == gameInstance.gameView.modelType ? (this.noArrow.active = !0, this.noTime.active = !1) : 1 == gameInstance.gameView.modelType && (this.noArrow.active = !1, this.noTime.active = !0);
        var e = 0 == gameInstance.gameView.modelType ? this.noArrow : this.noTime;
        e.stopAllActions(), e.runAction(cc.sequence(cc.scaleTo(.1, .9).easing(cc.easeSineOut()), cc.callFunc(function() {
            e.runAction(cc.repeatForever(cc.sequence(cc.scaleTo(.2, 1.1).easing(cc.easeSineInOut()), cc.scaleTo(.2, .9).easing(cc.easeSineInOut()))))
        }.bind(this)))), gameInstance.sdkHelper.showAd(0)
    },
    onBtnHome: function() {
        gameInstance.soundManager.playSound("btn"), this.node.active = !1, gameInstance.gameView.reset(), gameInstance.startView.node.active = !0, gameInstance.startView.init(), gameInstance.sdkHelper.showAd(0)
    },
    onBtnShare: function() {
        gameInstance.soundManager.playSound("btn"), gameInstance.sdkHelper.share("\u6709\u4e00\u79cd\u68a6\u60f3\u53eb\u300e\u79f0\u9738\u670b\u53cb\u5708\u300f\uff0c\u522b\u8ff7\u604b\u54e5\uff0c\u54e5\u53ea\u662f\u4e2a\u4f20\u8bf4\u3002", "https://miniarcher-1256660609.cos.ap-chengdu.myqcloud.com/share/archery.png", null, null)
    }
})