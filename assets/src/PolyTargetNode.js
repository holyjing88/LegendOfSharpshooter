require('Utils');
cc.Class({
    extends: cc.Component,
    properties: {
        length: {
            default: 450,
            visible: !1
        },
        index: {
            default: 0,
            visible: !1
        },
        skinName: {
            default: [],
            visible: !1
        }
    },
    onLoad: function() {
        this.skinName = ["target1", "target_balloon", "target_glass", "target_wood"]
    },
    start: function() {},
    init: function(e, t) {
        this.node.position = cc.v2(cc.v2(e.startX, e.startY)), this.speed = e.speed, this.penetratable = e.penetratable, this.awardGold = e.awardGold, this.awardArrow = e.awardArrow, this.awardTime = e.awardTime, this.skinType = e.skinType, this.mustShoot = e.mustShoot, this.index = t, this.node.zIndex = 10 - t, this.node.opacity = 255, this.updateSkin(), this.move()
    },
    updateSkin: function() {
        var e = gameInstance.gameView.ui_main.getSpriteFrame(this.skinName[this.skinType - 1]);
        this.node.getComponent(cc.Sprite).spriteFrame = e, this.node.width = e._rect.width, this.node.height = e._rect.height
    },
    explode: function() {
        if (1 != this.skinType) {
            this.node.active = !1;
            var e = gameInstance.gameView,
                t = cc.instantiate(e.booms[this.skinType - 2].node);
            if (t.parent = this.node.parent, t.position = this.node.position, t.active = !0, 2 == this.skinType) {
                gameInstance.soundManager.playSound("ballon");
                var n = this.node.convertToWorldSpaceAR(cc.v2(0, 0)),
                    i = Math.random() > .5,
                    a = cc.instantiate(i ? e.addArrowNo : e.addGoldNo);
                a.parent = e.node, a.position = e.node.convertToNodeSpaceAR(n), a.active = !0, a.scale = 1.2, a.runAction(cc.sequence(cc.scaleTo(.15, .8).easing(cc.easeQuadraticActionInOut()), cc.scaleTo(.15, 1.12).easing(cc.easeQuadraticActionInOut()), cc.scaleTo(.15, .88).easing(cc.easeQuadraticActionInOut()), cc.scaleTo(.15, 1.05).easing(cc.easeQuadraticActionInOut()), cc.scaleTo(.15, .95).easing(cc.easeQuadraticActionInOut()), cc.scaleTo(.15, 1).easing(cc.easeQuadraticActionIn()), cc.delayTime(.2), cc.fadeOut(.5))), i ? (a.getChildByName("label").getComponent(cc.Label).string = "" + this.awardArrow, gameInstance.gameView.arrowNum += this.awardArrow, gameInstance.gameView.updateArrow()) : (a.getChildByName("label").getComponent(cc.Label).string = "" + this.awardGold, playerInfo.gold += this.awardGold, cc.sys.localStorage.setItem("playerinfo_gold", playerInfo.gold), gameInstance.gameView.updateGold())
            } else 3 == this.skinType && gameInstance.soundManager.playSound("glass")
        }
    },
    playPart: function(e) {
        var t = cc.instantiate(gameInstance.gameView.particles[e].node);
        t.parent = this.node.parent, t.position = this.node.position, t.active = !0
    },
    move: function() {
        this.moving = !0, this.node.stopAllActions();
        var e = gameInstance.gameView.getCurLevelInfo(),
            t = gameInstance.gameView.getCurTargetsInfo();
        if (this.index == t.length - 1) {
            this.index = 0;
            var n = t[this.index];
            if (void 0 == n) return;
            2 != e.polyType ? this.node.runAction(cc.sequence(cc.moveTo(1 / this.speed, cc.v2(n.startX, n.startY)), cc.callFunc(function() {
                this.move()
            }.bind(this)))) : this.node.runAction(cc.sequence(cc.fadeOut(1 / this.speed / 4), cc.delayTime(1 / this.speed / 2), cc.moveTo(0, cc.v2(n.startX, n.startY)), cc.fadeIn(1 / this.speed / 4), cc.callFunc(function() {
                this.move()
            }.bind(this))))
        } else {
            this.index++;
            var i = t[this.index];
            if (void 0 == i) return;
            this.node.runAction(cc.sequence(cc.moveTo(1 / this.speed, cc.v2(i.startX, i.startY)), cc.callFunc(function() {
                this.move()
            }.bind(this))))
        }
    },
    stopMove: function() {
        this.moving = !1, this.node.stopAllActions()
    },
    pauseMove: function() {
        this.node.pauseAllActions()
    },
    resumeMove: function() {
        this.node.resumeAllActions()
    }
})