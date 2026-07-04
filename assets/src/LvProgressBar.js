cc.Class({
    extends: cc.Component,
    properties: {
        items: {
            default: [],
            type: [require('LvProgressItem')]
        },
        curIndex: {
            default: 0,
            visible: !1
        },
        buleCircle: {
            default: null,
            type: cc.SpriteFrame
        },
        yelloCircle: {
            default: null,
            type: cc.SpriteFrame
        },
        buleRect: {
            default: null,
            type: cc.SpriteFrame
        },
        yelloRect: {
            default: null,
            type: cc.SpriteFrame
        }
    },
    start: function() {},
    init: function(e) {
        for (var t = parseInt(e / 5), n = 0; n < 3; ++n) {
            var i = this.items[n];
            i.labeles[0].string = "" + (n + 1 + t), i.node.zIndex = n, this.items[n].node.getComponent(cc.Sprite).enabled = 0 == n
        }
    },
    updateProgress: function() {
        var e = gameInstance.gameView.levelIndex % 5;
        if (0 == e) {
            this.items[this.curIndex].boxes[4].spriteFrame = this.yelloRect, this.curIndex++, this.curIndex > 2 && (this.curIndex = 0), this.move()
        } else {
            var t = this.items[this.curIndex];
            t.boxes[0].spriteFrame = this.yelloCircle;
            for (var n = 1; n < e; ++n) t.boxes[n].spriteFrame = this.yelloRect
        }
    },
    move: function() {
        for (var e = this, t = function(t) {
                var n = e.items[t];
                n.node.getComponent(cc.Sprite).enabled = !0, n.node.runAction(cc.sequence(cc.moveBy(.5, cc.v2(-302, 0)).easing(cc.easeQuadraticActionOut()), cc.callFunc(function() {
                    if (n.node.x < -150) {
                        var e = gameInstance.gameView.levelIndex;
                        n.node.x = 604;
                        var i = parseInt(e / 5);
                        n.labeles[0].string = i + 3 + "", n.boxes[0].spriteFrame = this.buleCircle, n.node.zIndex = i + 2;
                        for (var a = 1; a < n.boxes.length; ++a) n.boxes[a].spriteFrame = this.buleRect
                    }
                    n.node.getComponent(cc.Sprite).enabled = this.curIndex == t
                }.bind(e))))
            }, n = 0; n < this.items.length; ++n) t(n)
    },
    reset: function() {
        this.curIndex = 0;
        for (var e = 0; e < this.items.length; ++e) {
            var t = this.items[e];
            t.node.x = 302 * e, t.boxes[0].spriteFrame = this.buleCircle;
            for (var n = 1; n < t.boxes.length; ++n) t.boxes[n].spriteFrame = this.buleRect
        }
    }
})