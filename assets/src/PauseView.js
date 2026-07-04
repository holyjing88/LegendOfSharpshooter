cc.Class({
    extends: cc.Component,
    properties: {},
    start: function() {},
    onBtnContinue: function() {
        gameInstance.soundManager.playSound("btn"), gameInstance.gameView.onBtnStart()
    },
    onBtnReturn: function() {
        gameInstance.soundManager.playSound("btn"), this.node.active = !1, gameInstance.gameView.reset(), gameInstance.startView.node.active = !0, gameInstance.startView.init()
    }
})