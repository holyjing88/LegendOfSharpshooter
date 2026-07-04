var i = require('Utils'),
    a = require('PlayerInfo');
cc.Class({
    extends: cc.Component,
    properties: {
        body: {
            default: null,
            type: cc.Sprite
        },
        arm1: {
            default: null,
            type: cc.Sprite
        },
        arm2: {
            default: null,
            type: cc.Sprite
        },
        arm3: {
            default: null,
            type: cc.Sprite
        },
        bow: {
            default: null,
            type: cc.Node
        },
        bowStrings: {
            default: [],
            type: [cc.Node]
        },
        bowHeads: {
            default: [],
            type: [cc.Node]
        },
        hand: {
            default: null,
            type: cc.Node
        },
        arrow: {
            default: null,
            type: cc.Node
        },
        curArrow: {
            default: null,
            visible: !1
        },
        arrows: {
            default: [],
            visible: !1
        },
        rounds: {
            default: [],
            type: [cc.Node]
        },
        shootEnable: {
            default: !0,
            visible: !1
        },
        ui_skin: {
            default: null,
            type: cc.SpriteAtlas
        },
        shadow: {
            default: null,
            type: cc.Node
        },
        speedMutl: {
            default: 100,
            visible: !1
        }
    },
    start: function() {},
    update: function(e) {},
    updateSkin: function() {
        var e = [1, 2, 2, 4, 4, 1, 2, 2, 5, 3];
        this.body.spriteFrame = this.ui_skin.getSpriteFrame("game_p" + a.useSkin), this.arm3.spriteFrame = this.ui_skin.getSpriteFrame("game_arm_under" + e[a.useSkin - 1]), this.arm2.spriteFrame = this.ui_skin.getSpriteFrame("game_arm_on" + e[a.useSkin - 1])
    },
    putArrow: function() {
        if (null == this.curArrow || null == this.curArrow.node.parent || "arm2" != this.curArrow.node.parent.name) {
            var e = cc.instantiate(this.arrow);
            e.parent = this.arrow.parent, e.position = this.arrow.position, e.active = !0, e.zIndex = -1, this.curArrow = e.getComponent("Arrow")
        }
    },
    aim: function(e, t) {
        var pullX = t.x - e.x,
            pullY = t.y - e.y;
        this.force = Math.min(Math.sqrt(pullX * pullX + pullY * pullY) / 106, 1);
        var shotX = -pullX,
            shotY = -pullY,
            shotDeg = 180 * Math.atan2(shotY, shotX) / Math.PI;
        shotDeg > 60 && (shotDeg = 60), shotDeg < -30 && (shotDeg = -30), this.angle = shotDeg;
        var n = shotDeg <= 0 ? -shotDeg : 360 - shotDeg;
        this.arm1.node.parent.rotation = n, this.arm3.node.parent.rotation = n, this.arm2.node.x = 40 * -this.force, this.rounds[0].parent.active = !0, this.rounds[0].parent.position = cc.v2(70 + 30 * this.force, this.rounds[0].parent.position.y);
        for (var cDen = 60 * Math.max(this.force, 1e-4) * this.speedMutl * Math.cos(i.getRad(this.angle)), a = 0; a < this.rounds.length; ++a) {
            var s = this.rounds[a].parent.convertToWorldSpaceAR(cc.v2(0, 0)).x + 30 * a,
                c = (s - this.arrow.convertToWorldSpaceAR(cc.v2(0, 0)).x) / (Math.abs(cDen) < 1e-6 ? (cDen >= 0 ? 1e-6 : -1e-6) : cDen),
                o = this.arrow.convertToWorldSpaceAR(cc.v2(0, 0)).y + 60 * this.force * this.speedMutl * c * Math.sin(i.getRad(this.angle)) - 25 * c * c * 100;
            this.rounds[a].position = this.rounds[a].parent.convertToNodeSpaceAR(cc.v2(s, o))
        }
        for (var r = this.hand.convertToWorldSpaceAR(cc.v2(0, 0)), l = 0; l < 2; ++l) {
            var d = this.bowHeads[l].convertToWorldSpaceAR(cc.v2(0, 0));
            this.bowStrings[l].position = this.bow.convertToNodeSpaceAR(r), this.bowStrings[l].rotation = i.getS2TAngle(r.x, d.x, r.y, d.y, 1) - 90 - this.arm1.node.parent.rotation + 180 * l, this.bowStrings[l].scaleY = i.getDistance(r.x, d.x, r.y, d.y) / this.bowStrings[l].height
        }
    },
    shoot: function() {
        if (this.rounds[0].parent.active = !1, null != this.curArrow.node.parent && this.curArrow.node.parent.name == this.arrow.parent.name && this.shootEnable) {
            this.shootEnable = !1, gameInstance.soundManager.playSound("shoot");
            var e = this.curArrow.node.convertToWorldSpaceAR(cc.v2(0, 0)),
                tParent = this.node.parent;
            this.curArrow.node.parent = tParent, this.curArrow.node.position = tParent.convertToNodeSpaceAR(e), this.curArrow.node.rotation = this.arm1.node.parent.rotation, this.curArrow.node.zIndex = 1, this.curArrow.shoot(this.angle, this.force * this.speedMutl), this.resetArm(), this.arrows.push(this.curArrow), this.arm2.node.x = -8, 0 == gameInstance.gameView.modelType && (gameInstance.gameView.arrowNum--, gameInstance.gameView.updateArrow())
        }
    },
    jump: function() {
        this.node.runAction(cc.spawn(cc.sequence(cc.callFunc(function() {
            gameInstance.soundManager.playSound("walk1")
        }.bind(this)), cc.moveBy(.1, cc.v2(0, 40)).easing(cc.easeSineOut()), cc.moveBy(.1, cc.v2(0, -40)).easing(cc.easeSineIn()), cc.callFunc(function() {
            gameInstance.soundManager.playSound("walk1")
        }.bind(this)), cc.moveBy(.1, cc.v2(0, 30)).easing(cc.easeSineOut()), cc.moveBy(.1, cc.v2(0, -30)).easing(cc.easeSineIn()), cc.callFunc(function() {
            gameInstance.soundManager.playSound("walk1")
        }.bind(this)), cc.moveBy(.1, cc.v2(0, 20)).easing(cc.easeSineOut()), cc.moveBy(.1, cc.v2(0, -20)).easing(cc.easeSineIn())), cc.sequence(cc.moveBy(.6, cc.v2(200, 0)).easing(cc.easeQuadraticActionOut()), cc.moveBy(.4, cc.v2(-200, 0)).easing(cc.easeQuadraticActionOut())))), this.shadow.runAction(cc.sequence(cc.scaleTo(.1, .7).easing(cc.easeSineOut()), cc.scaleTo(.1, 1).easing(cc.easeSineIn()), cc.scaleTo(.1, .8).easing(cc.easeSineOut()), cc.scaleTo(.1, 1).easing(cc.easeSineIn()), cc.scaleTo(.1, .9).easing(cc.easeSineOut()), cc.scaleTo(.1, 1).easing(cc.easeSineIn())))
    },
    clearArrows: function() {
        for (var e = 0; e < this.arrows.length; ++e) this.arrows[e].clearSelf();
        this.arrows = []
    },
    resetArm: function() {
        this.angle = 0, this.force = 0;
        for (var e = 0; e < 2; ++e) this.bowStrings[e].position = cc.v2(-20, 0), this.bowStrings[e].rotation = 0, this.bowStrings[e].scaleY = 1
    },
    reset: function() {
        this.clearArrows(), null != this.curArrow && (this.curArrow.node.parent = null), this.resetArm(), this.arm1.node.parent.rotation = 0, this.arm2.node.x = 0, this.arm3.node.parent.rotation = 0, this.rounds[0].parent.active = !1, this.shootEnable = !0
    }
})