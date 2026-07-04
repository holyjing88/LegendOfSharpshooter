var i = require('Utils');
cc.Class({
    extends: cc.Component,
    properties: {
        boomPiecesArr: {
            default: [],
            type: [cc.Node]
        },
        type: {
            default: 0
        }
    },
    start: function() {
        this.boom()
    },
    boom: function() {
        if (0 == this.type) {
            var e = .2 + .1 * Math.random();
            this.node.runAction(cc.sequence(cc.delayTime(.7 * e), cc.fadeOut(.3 * e)));
            for (var t = 0; t < this.boomPiecesArr.length; t++) {
                var n = this.boomPiecesArr[t],
                    a = i.getS2TAngle(0, n.x, 0, n.y, 1);
                a += (Math.random() - .5) * Math.random() * 20;
                var s = 50 * Math.random() + 80,
                    c = n.x - Math.cos(i.getRad(a)) * s,
                    o = n.y + Math.sin(i.getRad(a)) * s;
                n.runAction(cc.spawn(cc.moveTo(e, cc.v2(c, o)).easing(cc.easeCircleActionOut()), cc.scaleTo(e, .1)))
            }
        } else {
            var r = .3 + .2 * Math.random();
            this.node.runAction(cc.sequence(cc.delayTime(.5 * r), cc.fadeOut(.5 * r)));
            for (t = 0; t < this.boomPiecesArr.length; t++) {
                n = this.boomPiecesArr[t];
                var l = i.getS2TAngle(0, n.x, 0, n.y, 1);
                l += (Math.random() - .5) * Math.random() * 20;
                var d = 10 * Math.random() + 40,
                    u = n.x - Math.cos(i.getRad(l)) * d,
                    h = n.y + Math.sin(i.getRad(l)) * d;
                n.runAction(cc.spawn(cc.moveTo(r, cc.v2(u, h)).easing(cc.easeCircleActionOut()), cc.moveBy(r, cc.v2(0, -200)).easing(cc.easeCubicActionIn()), cc.rotateBy(r, 2 * (Math.random() - .5) * (100 * Math.random() + 100)).easing(cc.easeCircleActionOut())))
            }
        }
    }
})