cc.Class({
    extends: cc.Component,
    properties: {
        isSoundOpen: {
            default: !0,
            visible: !1
        },
        audioSource: {
            type: cc.AudioSource,
            default: null
        },
        bgm1: {
            type: cc.AudioClip,
            default: null
        },
        bgm2: {
            type: cc.AudioClip,
            default: null
        },
        btn: {
            type: cc.AudioClip,
            default: null
        },
        clock: {
            type: cc.AudioClip,
            default: null
        },
        hit1: {
            type: cc.AudioClip,
            default: null
        },
        hit2: {
            type: cc.AudioClip,
            default: null
        },
        shoot: {
            type: cc.AudioClip,
            default: null
        },
        walk1: {
            type: cc.AudioClip,
            default: null
        },
        walk2: {
            type: cc.AudioClip,
            default: null
        },
        ballon: {
            type: cc.AudioClip,
            default: null
        },
        glass: {
            type: cc.AudioClip,
            default: null
        },
        clockId: {
            default: -1,
            visible: !1
        }
    },
    start: function() {},
    playBg: function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        this.audioSource.clip = this["bgm" + e], this.audioSource.loop = !0, this.isSoundOpen && this.audioSource.play()
    },
    playSound: function(e) {
        this.isSoundOpen && cc.audioEngine.playEffect(this[e], !1)
    },
    playClock: function() {
        if (this.isSoundOpen) {
            var e = function() {
                var e = cc.audioEngine.playEffect(this.clock, !1);
                this.clockId = e
            }.bind(this);
            e(), this.schedule(e, 4.056)
        }
    },
    stopClock: function() {
        -1 != this.clockId && cc.audioEngine.stopEffect(this.clockId), this.unscheduleAllCallbacks()
    },
    setSoundOpen: function(e) {
        this.isSoundOpen = e, cc.sys.localStorage.setItem("playerinfo_issoundopen", e ? "true" : "false"), e ? this.playBg() : this.audioSource.stop()
    }
})