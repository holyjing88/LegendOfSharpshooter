cc.Class({
    extends: cc.Component,
    properties: {},
    start: function() {},
    init: function() {
        gameInstance.gameView.goldLabel.node.parent.active = !1, gameInstance.sdkHelper.showRank()
    },
    onBtnChallenge: function() {
        gameInstance.soundManager.playSound("btn"), gameInstance.gameView.goldLabel.node.parent.active = !1, gameInstance.sdkHelper.share("\u6709\u4e00\u79cd\u68a6\u60f3\u53eb\u300e\u79f0\u9738\u670b\u53cb\u5708\u300f\uff0c\u522b\u8ff7\u604b\u54e5\uff0c\u54e5\u53ea\u662f\u4e2a\u4f20\u8bf4\u3002", "https://miniarcher-1256660609.cos.ap-chengdu.myqcloud.com/share/archery.png", null, null)
    },
    onBtnClose: function() {
        gameInstance.soundManager.playSound("btn"), this.node.active = !1, gameInstance.startView.node.active = !0, gameInstance.gameView.goldLabel.node.parent.active = !0
    }
})