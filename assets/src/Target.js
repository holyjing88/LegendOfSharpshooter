require('Utils');
var i = require('PlayerInfo');
cc.Class({
    extends: cc.Component,
    properties: {
        head: {
            default: null,
            type: cc.Node
        },
        body: {
            default: null,
            type: cc.Node
        },
        body1: {
            default: null,
            type: cc.Node
        },
        bottom: {
            default: null,
            type: cc.Node
        },
        hit: {
            default: !1,
            visible: !1
        },
        speed: {
            default: 1,
            visible: !1
        },
        skinName: {
            default: [],
            visible: !1
        },
        bodyFrame: {
            default: null,
            visible: !1
        }
    },
    onLoad: function() {
        this.skinName = ["target1", "target_balloon", "target_glass", "target_wood"], this.bodyFrame = this.body.getComponent(cc.Sprite).spriteFrame
    },
    start: function() {},
    init: function(e, t) {
        this.body.height = e.height, this.body.scale = 1, this.index = t, this.moveY = e.moveY, this.moveDir = e.moveDir, this.speed = e.speed, this.penetratable = e.penetratable, this.awardGold = e.awardGold, this.awardArrow = e.awardArrow, this.awardTime = e.awardTime, this.skinType = e.skinType, this.mustShoot = e.mustShoot, this.updateSkin(), this.setHeadPos(), this.node.position = cc.v2(e.startX, this.node.position.y), this.body.parent.rotation = 0, this.node.zIndex = 6 - t, this.head.active = !0, this.body.active = !0, this.bottom.active = !0, "true" == e.movenable && this.move()
    },
    updateSkin: function() {
        var e = gameInstance.gameView.ui_main.getSpriteFrame(this.skinName[this.skinType - 1]);
        this.head.getComponent(cc.Sprite).spriteFrame = e, this.head.width = e._rect.width, this.head.height = e._rect.height, 2 == this.skinType ? (this.body.getComponent(cc.Sprite).spriteFrame = gameInstance.gameView.whiteFrame, this.body.width = 2, this.body1.active = !1) : (this.body.getComponent(cc.Sprite).spriteFrame = this.bodyFrame, this.body.width = this.bodyFrame._rect.width, this.body1.active = !0)
    },
    explode: function() {
        if (1 != this.skinType) {
            this.head.active = !1;
            var e = gameInstance.gameView,
                t = cc.instantiate(e.booms[this.skinType - 2].node);
            if (t.parent = this.head.parent, t.position = this.head.position, t.active = !0, 2 == this.skinType) {
                gameInstance.soundManager.playSound("ballon"), this.body.active = !1, this.bottom.active = !1;
                var n = this.head.convertToWorldSpaceAR(cc.v2(0, 0)),
                    a = Math.random() > .5,
                    s = cc.instantiate(a ? e.addArrowNo : e.addGoldNo);
                s.parent = e.node, s.position = e.node.convertToNodeSpaceAR(n), s.active = !0, s.scale = 1.2, s.runAction(cc.sequence(cc.scaleTo(.15, .8).easing(cc.easeQuadraticActionInOut()), cc.scaleTo(.15, 1.12).easing(cc.easeQuadraticActionInOut()), cc.scaleTo(.15, .88).easing(cc.easeQuadraticActionInOut()), cc.scaleTo(.15, 1.05).easing(cc.easeQuadraticActionInOut()), cc.scaleTo(.15, .95).easing(cc.easeQuadraticActionInOut()), cc.scaleTo(.15, 1).easing(cc.easeQuadraticActionIn()), cc.delayTime(.2), cc.fadeOut(.5))), a ? (s.getChildByName("label").getComponent(cc.Label).string = "" + this.awardArrow, gameInstance.gameView.arrowNum += this.awardArrow, gameInstance.gameView.updateArrow()) : (s.getChildByName("label").getComponent(cc.Label).string = "" + this.awardGold, i.gold += this.awardGold, cc.sys.localStorage.setItem("playerinfo_gold", i.gold), gameInstance.gameView.updateGold())
            } else 3 == this.skinType && gameInstance.soundManager.playSound("glass")
        }
    },
    playPart: function(e) {
        var t = cc.instantiate(gameInstance.gameView.particles[e].node);
        t.parent = this.head.parent, t.position = this.head.position, t.active = !0
    },
    move: function() {
        this.moving = !0, this.body.stopAllActions();
        var e = this.moveY / this.body.height;
        this.body.runAction(cc.sequence(cc.scaleTo(1 / this.speed, 1, 1 + this.moveDir * e).easing(cc.easeSineOut()), cc.callFunc(function() {
            this.body.runAction(cc.repeatForever(cc.sequence(cc.scaleTo(2 / this.speed, 1, 1 - this.moveDir * e).easing(cc.easeSineInOut()), cc.scaleTo(2 / this.speed, 1, 1 + this.moveDir * e).easing(cc.easeSineInOut()))))
        }.bind(this))))
    },
    pauseMove: function() {
        this.body.pauseAllActions()
    },
    resumeMove: function() {
        this.body.resumeAllActions()
    },
    stopMove: function() {
        this.moving = !1, this.body.stopAllActions()
    },
    update: function() {
        this.moving && this.setHeadPos()
    },
    updateMask: function() {
        var e = this.head.convertToWorldSpaceAR(cc.v2(0, 0)),
            t = gameInstance.gameView.targetsMask[this.index];
        t.position = t.parent.convertToNodeSpaceAR(e), t.active = !0
    },
    setHeadPos: function() {
        this.head.position = cc.v2(this.head.position.x, this.body.height * this.body.scaleY), this.body1.position = cc.v2(this.body1.position.x, this.head.position.y - this.head.height / 2)
    },
    rock: function() {
        this.rocking = !0, this.body.parent.runAction(cc.sequence(cc.rotateBy(.2, -2).easing(cc.easeSineOut()), cc.rotateBy(.2, 3.5).easing(cc.easeSineInOut()), cc.rotateBy(.2, -2.5).easing(cc.easeSineInOut()), cc.rotateBy(.2, 1.5).easing(cc.easeSineInOut()), cc.rotateBy(.2, -.5).easing(cc.easeSineIn()), cc.callFunc(function() {
            this.rocking = !1
        }.bind(this))))
    }
})