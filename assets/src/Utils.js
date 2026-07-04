

module.exports = {
    getRad: function(e) {
        return e / 360 * Math.PI * 2
    },
    getDeg: function(e) {
        return e / (2 * Math.PI) * 360
    },
    getS2TAngle: function(e, t, n, i, a) {
        var s = 360 * Math.atan((n - i) / (e - t)) / (2 * Math.PI),
            c = 0;
        return e > t && n > i ? c = s : e < t && n != i ? c = 180 + s : e > t && n < i ? c = 360 + s : e > t && n == i ? c = 0 : e == t && n > i ? c = 90 : e < t && n == i ? c = 180 : e == t && n < i ? c = 270 : e == t && n == i && (c = 0), a > 0 ? 360 - c : -c
    },
    getDistance: function(e, t, n, i) {
        return Math.pow((e - t) * (e - t) + (n - i) * (n - i), .5)
    }
};