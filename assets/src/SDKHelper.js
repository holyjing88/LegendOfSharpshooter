cc.Class({
    extends: cc.Component,
    properties: {
        adCallback: {
            default: null,
            visible: !1
        }
    },
    onLoad: function() {},
    start: function() {
        this.onShare("\u6709\u4e00\u79cd\u68a6\u60f3\u53eb\u300e\u79f0\u9738\u670b\u53cb\u5708\u300f\uff0c\u522b\u8ff7\u604b\u54e5\uff0c\u54e5\u53ea\u662f\u4e2a\u4f20\u8bf4\u3002", "https://miniarcher-1256660609.cos.ap-chengdu.myqcloud.com/share/archery.png", null, null)
    },
    onShare: function(e, t, n, i) {
        gameInstance.isWeChat && (wx.showShareMenu({
            withShareTicket: !0
        }), wx.onShareAppMessage(function() {
            return {
                title: e,
                imageUrl: t || canvas.toTempFilePathSync({
                    destWith: 500,
                    destHeight: 400
                }),
                query: n,
                imageUrlId: i,
                success: function() {
                    console.log("\u5206\u4eab\u6210\u529f")
                },
                complete: function() {
                    console.log("\u5206\u4eab\u5931\u8d25")
                }
            }
        }))
    },
    uploadScore: function(e) {
        gameInstance.isWeChat && wx.setUserCloudStorage({
            KVDataList: [{
                key: "score",
                value: e
            }],
            success: function(e) {
                console.log(e)
            },
            complete: function(e) {
                console.log(e)
            }
        })
    },
    showRank: function() {
        gameInstance.isWeChat && wx.getOpenDataContext().postMessage({
            msg: "display"
        })
    },
    share: function(e, t, n, i) {
        gameInstance.isWeChat ? wx.shareAppMessage({
            title: e,
            imageUrl: t || canvas.toTempFilePathSync({
                destWith: 500,
                destHeight: 400
            }),
            query: n,
            imageUrlId: i,
            success: function() {
                console.log("\u5206\u4eab\u6210\u529f")
            },
            complete: function() {
                console.log("\u5206\u4eab\u5931\u8d25")
            }
        }) : cc.sys.isNative && cc.sys.os == cc.sys.OS_ANDROID ? jsb.reflection.callStaticMethod("org/cocos2dx/javascript/AppActivity", "showAd", "(I)V", type) : cc.sys.isNative && (cc.sys.os, cc.sys.OS_IOS)
    },
    showAd: function(e, t) {
        this.adCallback = t, gameInstance.isWeChat || (cc.sys.isNative && cc.sys.os == cc.sys.OS_ANDROID ? jsb.reflection.callStaticMethod("org/cocos2dx/javascript/AppActivity", "showAd", "(I)V", e) : cc.sys.isNative && cc.sys.os == cc.sys.OS_IOS || this.onAdCallback("played"))
    },
    onAdCallback: function(e) {
        console.log("onAdCallback, status: " + e), null != this.adCallback && this.adCallback(e), this.adCallback = null
    }
})