var i = require('Utils');
require('PlayerInfo');
cc.Class({
    extends: cc.Component,
    properties: {
        moving: {
            default: !1,
            visible: !1
        },
        speed: {
            default: 0,
            visible: !1
        },
        gravity: {
            default: -10,
            visible: !1
        },
        time: {
            default: 0,
            visible: !1
        },
        startPos: {
            default: cc.v2(0, 0),
            visible: !1
        },
        anchor: {
            default: null,
            type: cc.Node
        },
        anchor1: {
            default: null,
            type: cc.Node
        },
        hitX: {
            default: null,
            type: cc.Node
        },
        hitXs: {
            default: [],
            type: [cc.Node]
        }
    },
    onLoad: function() {
        this.gravity = -50
    },
    start: function() {},
    update: function(e) {},
    phyUpdate: function() {
        if (this.moving) {
            this.time += .01;
            var e = this.node.position;
            this.node.position = cc.v2(this.startPos.x + 60 * this.speed * this.time * Math.cos(i.getRad(this.angle)), this.startPos.y + 60 * this.speed * this.time * Math.sin(i.getRad(this.angle)) + .5 * this.gravity * this.time * this.time * 100);
            var t = i.getS2TAngle(this.node.position.x, e.x, this.node.position.y, e.y, 1);
            this.node.rotation = t;
            var n = this.anchor.convertToWorldSpaceAR(cc.v2(0, 0));
            if (this.node.position.x > 400 && (gameInstance.gameView.player.shootEnable = !0), this.node.position.x > 500) this.moving = !1, this.node.parent = null, 0 == gameInstance.gameView.arrowNum && gameInstance.gameView.gameOver();
            else if (n.y - gameInstance.canvas.node.height / 2 < -250) {
                this.moving = !1;
                var a = gameInstance.gameView.roadContents[gameInstance.gameView.curIndex];
                this.node.parent = a, this.node.position = a.convertToNodeSpaceAR(n), this.node.anchorX = 1, this.ground(), gameInstance.gameView.player.shootEnable = !0, 0 == gameInstance.gameView.arrowNum && gameInstance.gameView.gameOver()
            }
            for (var s = gameInstance.gameView.getCurLevelInfo(), c = gameInstance.gameView.getCurTargetsInfo(), o = 0 != s.polyType ? 10 : 3, r = 0; r < c.length; ++r) {
                var l = (0 != s.polyType ? gameInstance.gameView.polyTargets : gameInstance.gameView.targets)[gameInstance.gameView.curIndex * o + r];
                if (l.node.active) {
                    var d = 0 != s.polyType ? l.node : l.head,
                        u = d.convertToWorldSpaceAR(cc.v2(0, 0)),
                        h = this.anchor1.convertToWorldSpaceAR(cc.v2(0, 0)),
                        p = d.height;
                    if (n.x > u.x - 40 && h.x < u.x - 40 && n.y > u.y - p / 2 && n.y < u.y + p / 2) {
                        var g = cc.instantiate(this.hitX);
                        g.parent = d, g.position = d.convertToNodeSpaceAR(n);
                        var m = (-3 - g.x) * Math.tan(i.getRad(360 - this.node.rotation));
                        if (g.position = cc.v2(-3, g.y + m), g.active = !0, this.hitXs.push(g), "false" == l.penetratable ? (this.moving = !1, this.node.parent = d, this.node.position = g.position, this.node.anchorX = 1, this.rock(), 0 == s.polyType && l.rock(), gameInstance.soundManager.playSound("hit2")) : l.hit || l.explode(), !l.hit) {
                            if ("true" == l.mustShoot) {
                                var f = 10,
                                    v = Math.abs(g.y),
                                    y = 2;
                                v < p / 7 * .5 ? (f = 30, y = 0, gameInstance.soundManager.playSound("hit1")) : v < p / 7 * 1.5 ? (f = 20, y = 1) : v < p / 7 * 2.5 && (f = 10), l.hit = !0, gameInstance.gameView.curHitNum++, "true" == l.penetratable && gameInstance.gameView.curHitNum == gameInstance.gameView.getCurMustShoot() && gameInstance.gameView.move(), 2 != l.skinType && gameInstance.gameView.addScore(f, l), l.playPart(y), 0 == y && gameInstance.gameView.showBoomFire()
                            }
                            l.hit = !0
                        }
                    }
                }
            }
        } else this.unschedule(this.phyUpdate, this)
    },
    shoot: function(e, t) {
        this.angle = e, this.speed = t, this.startPos = this.node.position, this.moving = !0, this.schedule(this.phyUpdate, .01)
    },
    rock: function() {
        this.node.runAction(cc.sequence(cc.rotateBy(.2, 10).easing(cc.easeSineOut()), cc.rotateBy(.2, -17.5).easing(cc.easeSineInOut()), cc.rotateBy(.2, 12.5).easing(cc.easeSineInOut()), cc.rotateBy(.2, -7.5).easing(cc.easeSineInOut()), cc.rotateBy(.2, 2.5).easing(cc.easeSineIn()), cc.callFunc(function() {
            0 == gameInstance.gameView.arrowNum && gameInstance.gameView.gameOver(), gameInstance.gameView.curHitNum == gameInstance.gameView.getCurMustShoot() && gameInstance.gameView.move(), gameInstance.gameView.player.shootEnable = !0
        }.bind(this))))
    },
    ground: function() {
        this.node.runAction(cc.spawn(cc.rotateTo(.75, 0).easing(cc.easeBounceOut()), cc.moveBy(.75, cc.v2(400 * Math.cos(i.getRad(this.node.rotation)), 0))))
    },
    clearSelf: function() {
        this.node.parent = null;
        for (var e = 0; e < this.hitXs.length; ++e) this.hitXs[e].parent = null;
        this.hitXs = []
    }
})