//电子邮件puhalskijsemen@gmail.com
//源码网站 开vpn全局模式打开 https://web3incubators.com/
//电报https://t.me/gamecode999
//网页客服 https://web3incubators.com/kefu.html




cc.Class({
    extends: cc.Component,
    properties: {
        boxes: {
            default: [],
            type: [cc.Sprite]
        },
        bosses: {
            default: [],
            type: [cc.Node]
        },
        bgs: {
            default: [],
            type: [cc.Node]
        },
        labeles: {
            default: [],
            type: [cc.Label]
        }
    },
    start: function() {},
    init: function() {
        for (var e = 0; e < this.boxes.length; ++e)
            if (this.boxes[e].index = e, e < 3) this.boxes[e].node.active = !1;
            else {
                var t = gameInstance.levelesInfo[e - 3][0];
                this.boxes[e].enabled = 3 == e, this.bosses[e].active = "true" == t.hasBoss, this.bgs[e].active = !0, this.labeles[e].string = t.parentNo + "-" + t.selfNo
            }
    },
    move: function() {
        for (var e = [-255, -175, -95, 0, 95, 175], t = 0; t < this.boxes.length; ++t) {
            var n = this.boxes[t],
                i = n.index;
            if (--i < 0) {
                i = 5, n.node.x = 270, n.node.active = !0;
                var a = gameInstance.gameView.levelIndex,
                    s = gameInstance.levelesInfo[a + 2][0];
                this.bosses[t].active = "true" == s.hasBoss, this.bgs[t].active = !0, this.labeles[t].string = s.parentNo + "-" + s.selfNo, n.node.runAction(cc.moveTo(.3, cc.v2(175, 0))).easing(cc.easeQuinticActionOut())
            } else n.enabled = 3 == i, n.node.runAction(cc.spawn(cc.moveTo(.3, cc.v2(e[i], 0)).easing(cc.easeQuinticActionOut()), cc.scaleTo(.2, 3 == i ? 1 : .75)));
            n.index = i
        }
    },
    reset: function() {
        for (var e = [-255, -175, -95, 0, 95, 175], t = 0; t < this.boxes.length; ++t) this.boxes[t].node.x = e[t], this.boxes[t].node.scale = 2 == t ? 1 : .75
    }
})