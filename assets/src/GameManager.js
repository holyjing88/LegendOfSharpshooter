var i = require('PlayerInfo'),
    lang = require('LanguageData'),
    a = function(e) {
        return "" == e || null == e
    };
	//电子邮件puhalskijsemen@gmail.com
//源码网站 开vpn全局模式打开 https://web3incubators.com/
//电报https://t.me/gamecode999
//网页客服 https://web3incubators.com/kefu.html




cc.Class({
    extends: cc.Component,
    properties: {
        canvas: {
            default: null,
            type: cc.Canvas
        },
        levelesInfo: {
            default: [],
            visible: !1
        },
        soundManager: {
            default: null,
            type: require('SoundManager')
        },
        gameView: {
            default: null,
            type: require('GameView')
        },
        startView: {
            default: null,
            type: require('StartView')
        },
        pauseView: {
            default: null,
            type: require('PauseView')
        },
        adView: {
            default: null,
            type: require('AdView1')
        },
        overView: {
            default: null,
            type: require('OverView')
        },
        shopView: {
            default: null,
            type: require('ShopView')
        },
        awardView: {
            default: null,
            type: require('AwardView')
        },
        gotSkinView: {
            default: null,
            type: require('GotSkinView')
        },
        rankView: {
            default: null,
            type: require('RankView')
        },
        isWeChat: {
            default: !1,
            visible: !1
        },
        sdkHelper: {
            default: null,
            type: require('SDKHelper')
        }
    },
    onLoad: function() {
        window.gameInstance = this, lang.bootstrap(function() {
            cc.loader.loadRes("conf/levelesInfo", function(e, t) {
                this.levelesInfo = t.json, this.startView.init()
            }.bind(this))
        }.bind(this)), this.initPlayerInfo()
    },
    start: function() {},
    initPlayerInfo: function() {
        a(cc.sys.localStorage.getItem("playerinfo_gold")) && cc.sys.localStorage.setItem("playerinfo_gold", i.gold), i.gold = parseInt(cc.sys.localStorage.getItem("playerinfo_gold")), a(cc.sys.localStorage.getItem("playerinfo_highscore")) && cc.sys.localStorage.setItem("playerinfo_highscore", i.highScore), i.highScore = parseInt(cc.sys.localStorage.getItem("playerinfo_highscore")), a(cc.sys.localStorage.getItem("playerinfo_skinlist")) && cc.sys.localStorage.setItem("playerinfo_skinlist", i.skinList), i.skinList = cc.sys.localStorage.getItem("playerinfo_skinlist"), a(cc.sys.localStorage.getItem("playerinfo_shoplist")) && cc.sys.localStorage.setItem("playerinfo_shoplist", i.shopList), i.shopList = cc.sys.localStorage.getItem("playerinfo_shoplist"), a(cc.sys.localStorage.getItem("playerinfo_useskin")) && cc.sys.localStorage.setItem("playerinfo_useskin", i.useSkin), i.useSkin = parseInt(cc.sys.localStorage.getItem("playerinfo_useskin")), a(cc.sys.localStorage.getItem("playerinfo_issoundopen")) && cc.sys.localStorage.setItem("playerinfo_issoundopen", i.isSoundOpen), i.isSoundOpen = cc.sys.localStorage.getItem("playerinfo_issoundopen"), a(cc.sys.localStorage.getItem("playerinfo_lastlevelindex")) && cc.sys.localStorage.setItem("playerinfo_lastlevelindex", i.lastLevelIndex), i.lastLevelIndex = parseInt(cc.sys.localStorage.getItem("playerinfo_lastlevelindex")), this.soundManager.setSoundOpen("true" == i.isSoundOpen)
    }
})