//电子邮件puhalskijsemen@gmail.com
//源码网站 开vpn全局模式打开 https://web3incubators.com/
//电报https://t.me/gamecode999
//网页客服 https://web3incubators.com/kefu.html



cc.Class({
    extends: cc.Component,
    properties: {
        arrow: {
            default: null,
            type: cc.Node
        },
        time: {
            default: null,
            type: cc.Node
        },
        btnPlay: {
            default: null,
            type: cc.Node
        },
        btnSkip: {
            default: null,
            type: cc.Node
        }
    },
    init: function() {
        0 == gameInstance.gameView.modelType ? (this.arrow.active = !0, this.time.active = !1) : (this.arrow.active = !1, this.time.active = !0), this.btnPlay.stopAllActions(), this.btnSkip.stopAllActions(), this.btnSkip.opacity = 0, this.btnPlay.scale = 1, this.btnPlay.runAction(cc.repeatForever(cc.sequence(cc.delayTime(.1), cc.scaleTo(.1, 1.2).easing(cc.easeQuadraticActionOut(3)), cc.scaleTo(.1, 1.1).easing(cc.easeQuadraticActionIn(3)), cc.scaleTo(.1, 1.2).easing(cc.easeQuadraticActionOut(3)), cc.scaleTo(.1, 1.1).easing(cc.easeQuadraticActionIn(3)), cc.delayTime(2)))), this.scheduleOnce(function() {
            this.btnSkip.runAction(cc.fadeIn(.3))
        }.bind(this), 2)
    },
    onBtnPlay: function() {
        gameInstance.soundManager.playSound("btn"), gameInstance.sdkHelper.showAd(2, function(e) {
            "played" == e && (gameInstance.gameView.revive(), this.node.active = !1)
        }.bind(this))
    },
    onBtnSkip: function() {
        gameInstance.soundManager.playSound("btn"), this.node.active = !1, gameInstance.overView.node.active = !0, gameInstance.overView.init()
    },
    start: function() {}
})