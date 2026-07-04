var i = require('Utils'),
    a = require('PlayerInfo');
cc.Class({
    extends: cc.Component,
    properties: {
        cloudies: {
            default: [],
            type: [cc.Node]
        },
        grasses1: {
            default: [],
            type: [cc.Node]
        },
        grasses2: {
            default: [],
            type: [cc.Node]
        },
        roads: {
            default: [],
            type: [cc.Node]
        },
        roadContents: {
            default: [],
            type: [cc.Node]
        },
        targets: {
            default: [],
            type: [require('Target')]
        },
        polyTargets: {
            default: [],
            type: [require('PolyTargetNode')]
        },
        polyLines: {
            default: [],
            type: [cc.Node]
        },
        polyStands: {
            default: [],
            type: [cc.Node]
        },
        targetsMask: {
            default: [],
            type: cc.Node
        },
        player: {
            default: null,
            type: require('Player')
        },
        goldLabel: {
            default: null,
            type: cc.Label
        },
        scoreLabel: {
            default: null,
            type: cc.Label
        },
        arrowLabel: {
            default: null,
            type: cc.Label
        },
        btnStart: {
            default: null,
            type: cc.Node
        },
        btnPause: {
            default: null,
            type: cc.Node
        },
        addArrow: {
            default: null,
            type: cc.Node
        },
        addTime: {
            default: null,
            type: cc.Node
        },
        addScores: {
            default: [],
            type: [cc.Node]
        },
        startPos: {
            default: cc.v2(0, 0),
            visible: !1
        },
        curIndex: {
            default: 0,
            visible: !1
        },
        abandonArrows: {
            default: [],
            visible: !1
        },
        modelType: {
            default: 1,
            visible: !1
        },
        score: {
            default: 0,
            visible: !1
        },
        levelIndex: {
            default: 0,
            visible: !1
        },
        curHitNum: {
            default: 0,
            visible: !1
        },
        state: {
            default: "idle",
            visible: !1
        },
        arrowNum: {
            default: 14,
            visible: !1
        },
        timeDown: {
            default: 30,
            visible: !1
        },
        levelBar: {
            default: null,
            type: require('LevelBar')
        },
        hand: {
            default: null,
            type: cc.Node
        },
        arrow: {
            default: null,
            type: cc.Node
        },
        ui_main: {
            default: null,
            type: cc.SpriteAtlas
        },
        clockIc: {
            default: null,
            type: cc.Node
        },
        arrowIc: {
            default: null,
            type: cc.Node
        },
        booms: {
            default: [],
            type: [require('Boom')]
        },
        particles: {
            default: [],
            type: [cc.ParticleSystem]
        },
        whiteFrame: {
            default: null,
            type: cc.SpriteFrame
        },
        lvProgress: {
            default: null,
            type: require('LvProgressBar')
        },
        firework: {
            default: null,
            type: cc.Node
        },
        fireworks: {
            default: [],
            visible: !1
        },
        ui_anim: {
            default: null,
            type: cc.SpriteAtlas
        },
        curLevelInfo: {
            default: [],
            visible: !1
        },
        reviveChance: {
            default: 1,
            visible: !1
        },
        goldIc: {
            default: null,
            type: cc.Node
        },
        addArrowNo: {
            default: null,
            type: cc.Node
        },
        addGoldNo: {
            default: null,
            type: cc.Node
        },
        startLevel: {
            default: 0,
            visible: !1
        },
        awarded: {
            default: !1,
            visible: !1
        }
    },
    onLoad: function() {
        var e = cc.view.getVisibleSize();
        if ((e.height / e.width).toFixed(3) > (1334 / 750).toFixed(3)) {
            var t = this.btnStart.parent.getComponent(cc.Widget);
            t.top = 220, t.updateAlignment()
        }
        this.infoTemp = [{
                parentNo: 1,
                selfNo: 1,
                hasBoss: "false",
                pivotX: 0,
                pivotY: 0,
                polyType: 0
            },
            [{
                startX: 0,
                startY: 0,
                height: 450,
                moveY: 100,
                moveDir: 1,
                speed: 1,
                awardGold: 1,
                awardArrow: 1,
                awardTime: 2,
                skinType: 1,
                mustShoot: "true",
                penetratable: "false",
                movenable: "false"
            }]
        ], this.init()
    },
    start: function() {},
    init: function() {
        var n = this;
        this._touchToCanvas = function(e) {
            return gameInstance.canvas.node.convertToNodeSpaceAR(e.getLocation())
        };
        this.node.on(cc.Node.EventType.TOUCH_START, function(e) {
            n.onMouseDown(e)
        }, this), this.node.on(cc.Node.EventType.TOUCH_MOVE, function(e) {
            n.onMouseMove(e)
        }, this), this.node.on(cc.Node.EventType.TOUCH_END, function(e) {
            n.onMouseUp(e)
        }, this), this.node.on(cc.Node.EventType.TOUCH_CANCEL, function(e) {
            n.onMouseUp(e)
        }, this);
        for (var e = 0; e < this.targetsMask.length; ++e) this.targetsMask[e].zIndex = this.targetsMask.length - e, 0 == e && (this.targetsMask[e].parent.parent.parent.zIndex = 2);
        this.player.updateSkin(), this.updateGold()
    },
    initLevel: function() {
        var e = this.genLevelInfo(),
            t = e[0],
            n = e[1];
        if (0 == t.polyType)
            for (var i = 0; i < n.length; ++i) this.targets[3 * this.curIndex + i].node.active = !0, this.targets[3 * this.curIndex + i].init(n[i], i);
        else {
            for (var a = 0; a < n.length; ++a) this.polyTargets[10 * this.curIndex + a].node.active = !0, this.polyTargets[10 * this.curIndex + a].init(n[a], a), this.drawLine(t, n, a);
            this.initStand(t)
        }
    },
    initStand: function(e) {
        var t = this.polyStands[this.curIndex];
        t.x = e.pivotX, t.height = e.pivotY - t.y, t.active = !0
    },
    drawLine: function(e, t, n) {
        if (2 != e.polyType || n != t.length - 1) {
            var a = t[n],
                s = n == t.length - 1 ? t[0] : t[n + 1],
                c = 25.74 + i.getDistance(a.startX, s.startX, a.startY, s.startY),
                o = gameInstance.gameView.polyLines[10 * this.curIndex + n];
            o.active = !0, o.position = cc.v2(a.startX, a.startY), o.height = c, o.anchorY = 12.87 / c, o.rotation = i.getS2TAngle(a.startX, s.startX, a.startY, s.startY, 1) - 90
        }
    },
    getCurLevelInfo: function() {
        return 0 == this.modelType ? gameInstance.levelesInfo[this.levelIndex > 59 ? this.randLevelIndex : this.levelIndex][0] : this.curLevelInfo[0]
    },
    getCurTargetsInfo: function() {
        return 0 == this.modelType ? gameInstance.levelesInfo[this.levelIndex > 59 ? this.randLevelIndex : this.levelIndex][1] : this.curLevelInfo[1]
    },
    genLevelInfo: function() {
        if (0 == this.modelType) {
            var e = this.levelIndex;
            return e > 59 && (e = parseInt(60 * Math.random()), this.randLevelIndex = e), gameInstance.levelesInfo[e]
        }
        var t = this.infoTemp,
            n = t[0],
            i = t[1];
        return n.parentNo = parseInt(this.levelIndex / 5) + 1, n.selfNo = this.levelIndex % 5 + 1, this.curLevelInfo.push(n), i[0].height = 500 * Math.random() + 250, i[0].startX = 240 * (Math.random() - .5), this.curLevelInfo.push(i), this.curLevelInfo
    },
    getCurMustShoot: function() {
        for (var e = 0, t = this.getCurTargetsInfo(), n = 0; n < t.length; ++n) "true" == t[n].mustShoot && e++;
        return e
    },
    update: function(e) {
        for (var t = 0; t < this.cloudies.length; ++t) this.cloudies[t].position = cc.v2(this.cloudies[t].position.x - 1, 0), this.cloudies[t].position.x < -this.node.width && (this.cloudies[t].position = cc.v2(this.node.width, 0))
    },
    startGame: function(e) {
        switch (this.modelType = e, e) {
            case 0:
                this.arrowNum = a.maxArrow, this.updateArrow(), this.arrowIc.active = !0, this.clockIc.active = !1;
                break;
            case 1:
                this.timeDown = a.timeLimit, this.arrowLabel.string = "" + this.timeDown, this.schedule(this.timeLoop, 1), gameInstance.soundManager.playClock(), this.arrowIc.active = !1, this.clockIc.active = !0
        }
        this.arrowLabel.node.parent.active = !0, this.scoreLabel.node.active = !0, this.btnPause.active = !0, this.levelIndex = 0 == this.modelType ? 5 * parseInt(a.lastLevelIndex / 5) : 0;
        for (var t = 0; t < 2; ++t) {
            this.targets[3 * t].node.parent.x = 215 + 828 * t, this.polyTargets[10 * t].node.parent.x = 215 + 828 * t
        }
        this.initLevel(this.levelIndex), this.lvProgress.init(this.levelIndex), this.lvProgress.node.active = 0 == this.modelType, this.playHand(), this.startLevel = this.levelIndex, this.state = "running"
    },
    playHand: function() {
        this.hand.stopAllActions(), this.arrow.stopAllActions(), this.hand.active = !0, this.hand.position = cc.v2(110, 190), this.hand.scale = 1.2, this.hand.runAction(cc.repeatForever(cc.sequence(cc.scaleTo(.2, 1), cc.callFunc(function() {
            this.arrow.active = !0, this.arrow.rotation = 0, this.arrow.scaleX = 0, this.arrow.runAction(cc.scaleTo(.5, 1))
        }.bind(this)), cc.moveBy(.5, cc.v2(-200, 0)), cc.delayTime(.3), cc.callFunc(function() {
            this.arrow.runAction(cc.rotateTo(.5, -30).easing(cc.easeSineOut()))
        }.bind(this)), cc.moveBy(.5, cc.v2(0, 200)).easing(cc.easeSineOut()), cc.callFunc(function() {
            this.arrow.runAction(cc.rotateTo(.5, 30).easing(cc.easeSineInOut()))
        }.bind(this)), cc.moveBy(1, cc.v2(0, -400)).easing(cc.easeSineInOut()), cc.delayTime(.3), cc.callFunc(function() {
            this.arrow.runAction(cc.scaleTo(.2, 0, 1))
        }.bind(this)), cc.scaleTo(.2, 1.2), cc.delayTime(1), cc.moveBy(.5, cc.v2(200, 200)))))
    },
    stopHand: function() {
        this.hand.active = !1, this.arrow.active = !1, this.hand.stopAllActions(), this.arrow.stopAllActions()
    },
    timeLoop: function() {
        "running" == this.state && (this.timeDown--, this.arrowLabel.string = "" + this.timeDown, 0 == this.timeDown && (this.gameOver(), this.unschedule(this.timeLoop), gameInstance.soundManager.stopClock()))
    },
    gameOver: function() {
        if (this.state = "over", 0 == this.reviveChance) return gameInstance.overView.node.active = !0, void gameInstance.overView.init();
        this.reviveChance--, gameInstance.adView.node.active = !0, gameInstance.adView.init(), this.pauseTargets()
    },
    revive: function() {
        0 == this.modelType ? (this.arrowNum += 5, this.updateArrow()) : (this.timeDown += 15, this.arrowLabel.string = "" + this.timeDown, this.schedule(this.timeLoop, 1), gameInstance.soundManager.playClock()), this.state = "running", this.resumeTargets()
    },
    pauseTargets: function() {
        for (var e = 3 * this.curIndex; e < 3 * this.curIndex + 3; ++e) this.targets[e].pauseMove();
        for (var t = 10 * this.curIndex; t < 10 * this.curIndex + 10; ++t) this.polyTargets[t].pauseMove()
    },
    resumeTargets: function() {
        for (var e = 3 * this.curIndex; e < 3 * this.curIndex + 3; ++e) this.targets[e].resumeMove();
        for (var t = 10 * this.curIndex; t < 10 * this.curIndex + 10; ++t) this.polyTargets[t].resumeMove()
    },
    onBtnStart: function() {
        gameInstance.soundManager.playSound("btn"), this.state = "running", gameInstance.pauseView.node.active = !1, this.btnStart.active = !1, this.btnPause.active = !0, this.resumeTargets(), 1 == this.modelType && gameInstance.soundManager.playClock()
    },
    onBtnPause: function() {
        gameInstance.soundManager.playSound("btn"), this.player.shootEnable && !this.moving && (1 == this.modelType && this.timeDown <= 1 || (this.state = "pause", gameInstance.pauseView.node.active = !0, this.btnStart.active = !0, this.btnPause.active = !1, this.pauseTargets(), gameInstance.soundManager.stopClock()))
    },
    onMouseDown: function(e) {
        "running" == this.state && (this.stopHand(), this.player.putArrow(), this.startPos = this._touchToCanvas(e))
    },
    onMouseMove: function(e) {
        if ("running" == this.state) {
            var t = this._touchToCanvas(e);
            this.player.aim(this.startPos, t)
        }
    },
    onMouseUp: function(e) {
        if (!this.moving && "running" == this.state) {
            var t = this._touchToCanvas(e);
            i.getDistance(t.x, this.startPos.x, t.y, this.startPos.y) < 1 || this.player.shoot()
        }
    },
    updateLevelIndex: function() {
        this.levelIndex++
    },
    move: function() {
        var e = this;
        if (!this.moving) {
            this.moving = !0, this.player.jump();
            for (var t = function(t) {
                    var n = e.grasses1[t];
                    n.runAction(cc.sequence(cc.moveBy(1, cc.v2(.2 * -e.node.width, 0)).easing(cc.easeQuadraticActionInOut(1.5)), cc.callFunc(function() {
                        n.position.x < 10 - this.node.width && (n.position = cc.v2(this.node.width, 0)), this.moving = !1
                    }.bind(e))))
                }, n = 0; n < this.grasses1.length; ++n) t(n);
            var i = function(t) {
                var n = e.grasses2[t];
                n.runAction(cc.sequence(cc.moveBy(1, cc.v2(.1 * -e.node.width, 0)).easing(cc.easeQuadraticActionInOut(1.5)), cc.callFunc(function() {
                    n.position.x < 10 - this.node.width && (n.position = cc.v2(this.node.width, 0))
                }.bind(e))))
            };
            for (n = 0; n < this.grasses2.length; ++n) i(n);
            var s = function(t) {
                var n = e.roads[t];
                n.runAction(cc.sequence(cc.moveBy(1, cc.v2(-e.node.width, 0)).easing(cc.easeQuadraticActionInOut(1.5)), cc.callFunc(function() {
                    n.position.x < 10 - this.node.width && (n.position = cc.v2(this.node.width, 0))
                }.bind(e))))
            };
            for (n = 0; n < this.roads.length; ++n) s(n);
            var c = function(t) {
                var n = e.roadContents[t];
                n.runAction(cc.sequence(cc.moveBy(1, cc.v2(-e.node.width, 0)).easing(cc.easeQuadraticActionInOut(1.5)), cc.callFunc(function() {
                    n.position.x < 10 - this.node.width && (n.position = cc.v2(this.node.width, 0), this.player.clearArrows())
                }.bind(e))))
            };
            for (n = 0; n < this.roadContents.length; ++n) c(n);
            if (this.curHitNum = 0, this.curIndex = 0 == this.curIndex ? 1 : 0, this.updateLevelIndex(), 0 == this.modelType && (a.lastLevelIndex = this.levelIndex, cc.sys.localStorage.setItem("playerinfo_lastlevelindex", a.lastLevelIndex)), "running" == this.state && !this.awarded && this.levelIndex >= this.startLevel + 10 && Math.random() < .33) {
                var o = gameInstance.awardView.init();
                gameInstance.awardView.node.active = o, o && (this.state = "pause"), gameInstance.soundManager.stopClock(), this.awarded = !0
            }
            this.initLevel(this.levelIndex), this.lvProgress.updateProgress();
            var r = function(t) {
                var n = e.targets[3 * t].node.parent;
                n.runAction(cc.sequence(cc.moveBy(1, cc.v2(-e.node.width, 0)).easing(cc.easeQuadraticActionInOut(1.5)), cc.callFunc(function() {
                    if (n.position.x < 215 - this.node.width + 10) {
                        n.position = cc.v2(215 + this.node.width, n.position.y);
                        for (var e = 3 * t; e < 3 * t + 3; ++e) this.targets[e].node.active = !1, this.targets[e].hit = !1, this.targets[e].stopMove()
                    }
                }.bind(e))));
                var i = e.polyTargets[10 * t].node.parent;
                i.runAction(cc.sequence(cc.moveBy(1, cc.v2(-e.node.width, 0)).easing(cc.easeQuadraticActionInOut(1.5)), cc.callFunc(function() {
                    if (i.position.x < 215 - this.node.width + 10) {
                        i.position = cc.v2(215 + this.node.width, i.position.y);
                        for (var e = 10 * t; e < 10 * t + 10; ++e) this.polyTargets[e].node.active = !1, this.polyTargets[e].hit = !1, this.polyTargets[e].stopMove(), this.polyLines[e].active = !1;
                        this.polyStands[t].active = !1
                    }
                }.bind(e))))
            };
            for (n = 0; n < 2; ++n) r(n)
        }
    },
    addScore: function(e, t) {
        var n = 0,
            i = null == t.head ? t.node : t.head;
        if (30 == e) {
            n = 2, a.gold += t.awardGold, cc.sys.localStorage.setItem("playerinfo_gold", a.gold), this.updateGold(), this.addLife(t);
            var s = cc.instantiate(this.goldIc),
                c = i.convertToWorldSpaceAR(cc.v2(-60, 160, 0));
            s.position = cc.v2(c.x - this.node.width / 2, c.y - cc.view.getVisibleSize().height / 2 - 100), s.parent = this.node, s.active = !0, s.runAction(cc.sequence(cc.delayTime(0), cc.spawn(cc.moveBy(.5, cc.v2(-100, 0)), cc.sequence(cc.moveBy(.2, cc.v2(0, 50)).easing(cc.easeQuadraticActionOut()), cc.moveBy(.3, cc.v2(0, -100)).easing(cc.easeQuadraticActionIn())), cc.fadeOut(.5))))
        } else 20 == e && (n = 1);
        var o = cc.instantiate(this.addScores[n]),
            r = i.convertToWorldSpaceAR(cc.v2(0, 0));
        o.position = cc.v2(r.x - this.node.width / 2, r.y - cc.view.getVisibleSize().height / 2 - 100), o.parent = this.node, o.active = !0, o.scale = 1.2, o.runAction(cc.sequence(cc.scaleTo(.15, .8).easing(cc.easeQuadraticActionInOut()), cc.scaleTo(.15, 1.12).easing(cc.easeQuadraticActionInOut()), cc.scaleTo(.15, .88).easing(cc.easeQuadraticActionInOut()), cc.scaleTo(.15, 1.05).easing(cc.easeQuadraticActionInOut()), cc.scaleTo(.15, .95).easing(cc.easeQuadraticActionInOut()), cc.scaleTo(.15, 1).easing(cc.easeQuadraticActionIn()), cc.delayTime(.2), cc.fadeOut(.5))), this.score += e, this.scoreLabel.string = "" + this.score, this.score > a.highScore && (a.highScore = this.score, cc.sys.localStorage.setItem("playerinfo_highscore", a.highScore), gameInstance.sdkHelper.uploadScore("" + this.score))
    },
    addLife: function(e) {
        var t = cc.instantiate(0 == this.modelType ? this.addArrow : this.addTime);
        t.position = this.addArrow.position, t.parent = this.addArrow.parent, t.active = !0, t.scale = 1.2, t.runAction(cc.sequence(cc.scaleTo(.15, .8).easing(cc.easeQuadraticActionInOut()), cc.scaleTo(.15, 1.12).easing(cc.easeQuadraticActionInOut()), cc.scaleTo(.15, .88).easing(cc.easeQuadraticActionInOut()), cc.scaleTo(.15, 1.05).easing(cc.easeQuadraticActionInOut()), cc.scaleTo(.15, .95).easing(cc.easeQuadraticActionInOut()), cc.scaleTo(.15, 1).easing(cc.easeQuadraticActionIn()), cc.delayTime(.2), cc.fadeOut(.5))), 0 == this.modelType ? (this.arrowNum += e.awardArrow, this.updateArrow()) : (this.timeDown += e.awardTime, this.arrowLabel.string = "" + this.timeDown)
    },
    updateGold: function() {
        this.goldLabel.string = "" + a.gold
    },
    updateArrow: function() {
        this.arrowLabel.string = "" + this.arrowNum
    },
    resetTargets: function() {
        for (var e = 0; e < this.targets.length; ++e) this.targets[e].node.active = !1, this.targets[e].hit = !1, this.targets[e].stopMove();
        for (var t = 0; t < this.polyTargets.length; ++t) this.polyTargets[t].node.active = !1, this.polyTargets[t].hit = !1, this.polyTargets[t].stopMove()
    },
    reset: function() {
        this.awarded = !1, this.startLevel = 0, this.curIndex = 0, this.levelIndex = 0, this.score = 0, this.arrowNum = 14, this.timeDown = 30, this.reviveChance = 1, this.curHitNum = 0, this.scoreLabel.string = "0", this.arrowLabel.node.parent.active = !1, this.scoreLabel.node.active = !1, this.btnStart.active = !1, this.btnPause.active = !1, this.curLevelInfo = [], this.player.reset(), this.moving = !1, this.lvProgress.reset(), this.lvProgress.node.active = !1, this.resetTargets(), this.stopHand(), this.unschedule(this.timeLoop), gameInstance.soundManager.stopClock(), this.targets[0].node.parent.position = cc.v2(215, this.targets[0].node.parent.position.y), this.targets[3].node.parent.position = cc.v2(1043, this.targets[0].node.parent.position.y), this.polyTargets[0].node.parent.position = cc.v2(215, this.polyTargets[0].node.parent.position.y), this.polyTargets[10].node.parent.position = cc.v2(1043, this.polyTargets[0].node.parent.position.y)
    },
    showBoomFire: function() {
        for (var e = 0; e < 30; e++) this.scheduleOnce(function() {
            var e = this.getFirework();
            e.position = cc.v2(424, cc.view.getVisibleSize().height / 2), e.active = !0, e.parent = this.node;
            var t = 1080 * Math.random() - 540,
                n = .5 * Math.random() + .5;
            Math.random();
            e.runAction(cc.spawn(cc.moveTo(n, cc.v2(t, 1080 * Math.random() - 360)), cc.rotateTo(n, 90), cc.sequence(cc.delayTime(.7 * n), cc.fadeTo(.3 * n, 0))))
        }.bind(this), .01 * e);
        for (var t = 0; t < 30; t++) this.scheduleOnce(function() {
            var e = this.getFirework();
            e.position = cc.v2(-424, cc.view.getVisibleSize().height / 2), e.active = !0, e.parent = this.node;
            var t = 1080 * Math.random() - 540,
                n = .5 * Math.random() + .5;
            Math.random();
            e.runAction(cc.spawn(cc.moveTo(n, cc.v2(t, 1080 * Math.random() - 360)), cc.rotateTo(n, 90), cc.sequence(cc.delayTime(.7 * n), cc.fadeTo(.3 * n, 0))))
        }.bind(this), .01 * t)
    },
    showFirework: function() {
        for (var e = 0; e < 5; e++) this.scheduleOnce(function() {
            var e = this.getFirework();
            e.active = !0, e.parent = this.node, e.position = cc.v2(1080 * Math.random() - 540, 40 * Math.random() + 900), e.runAction(cc.sequence(cc.spawn(cc.rotateBy(3, 150), cc.moveTo(3, cc.v2(e.position.x, -1200))), cc.callFunc(function() {
                e.active = !1, e.parent = null, this.fireworks.push(e)
            }.bind(this))))
        }.bind(this), .5 * e)
    },
    getFirework: function() {
        if (this.fireworks.length <= 0) {
            var e = cc.instantiate(this.firework);
            e.zIndex = 10, this.fireworks.push(e);
            var t = parseInt(10 * Math.random() + 1);
            this.firework.getComponent(cc.Sprite).spriteFrame = this.ui_anim.getSpriteFrame("ribbon" + (t + 1))
        }
        return this.fireworks.pop()
    }
})