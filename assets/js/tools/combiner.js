/* Nicknamerly — name combiner. Blends 2 or 3 names and shows where each one was cut.
 * Reuses the ship name generator's blend rules (NKNM.shipKit from ship.js). */
(function () {
	'use strict';

	var NKNM = window.NKNM;
	if (!NKNM || !NKNM.shipKit) return;
	var K = NKNM.shipKit;
	var JOINS = ['ia', 'io', 'ea', 'ie', 'ou', 'ai', 'ay', 'oe', 'ue', 'ey', 'ua', 'eo', 'oa'];

	/** Can the letter x be followed by y at a join without a hard-to-say cluster? */
	function joinOk(x, y) {
		if (!x || !y) return false;
		if (!K.isV(x) && !K.isV(y)) return K.CLUSTERS.indexOf(x + y) !== -1;
		if (K.isV(x) && K.isV(y)) return JOINS.indexOf(x + y) !== -1;
		return true;
	}

	function echoed(w) {
		var h = w.length / 2;
		return w.length % 2 === 0 && w.slice(0, h).toLowerCase() === w.slice(h).toLowerCase();
	}

	function sayable(w) {
		if (K.BAD.test(w) || echoed(w)) return false;
		var r = K.runLen(w);
		return r.same <= 2 && r.c <= 2 && r.v <= 2 && /[aeiouy]/.test(w);
	}

	function lenScore(n) {
		if (n >= 5 && n <= 8) return 3;
		if (n === 4 || n === 9) return 1;
		return n > 9 ? -2 : -1;
	}

	/** Two names: start of one + end of the other (both orders), from the ship rules. */
	function pairBlends(a, b) {
		return K.blends(a, b).map(function (o) {
			return { t: o.name, s: o.score, parts: [[a, o.pre], [b, o.suf]] };
		}).concat(K.blends(b, a).map(function (o) {
			return { t: o.name, s: o.score, parts: [[b, o.pre], [a, o.suf]] };
		}));
	}

	/** Two names that share 2+ letters: join them on the shared letters (Daniel + Ella -> Daniella). */
	function overlaps(a, b) {
		var out = [];
		var A = a.toLowerCase(), B = b.toLowerCase();
		[[a, A, b, B], [b, B, a, A]].forEach(function (p) {
			var x = p[1], y = p[3];
			for (var i = 1; i < x.length - 1; i++) {
				for (var j = 0; j < y.length - 1; j++) {
					var k = 0;
					while (i + k < x.length && j + k < y.length && x.charAt(i + k) === y.charAt(j + k)) k++;
					if (k < 2) continue;
					var w = x.slice(0, i) + y.slice(j);
					if (w === x || w === y || w.length < 4 || w.length > 10 || !sayable(w)) continue;
					var s = 3 + Math.min(k, 3) + lenScore(w.length);
					out.push({ t: NKNM.cap(w), s: s, parts: [[p[0], x.slice(0, i + k)], [p[2], y.slice(j)]] });
				}
			}
		});
		return out;
	}

	/** Three names: start of the first + first syllable of the second + end of the third (all orders). */
	function triples(names) {
		var out = [];
		var orders = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
		orders.forEach(function (ord) {
			var a = names[ord[0]], b = names[ord[1]], c = names[ord[2]];
			var A = a.toLowerCase(), B = b.toLowerCase(), C = c.toLowerCase();
			var cA = K.cuts(A), cB = K.cuts(B), cC = K.cuts(C);
			var mid = B.slice(0, cB.filter(function (x) { return /[aeiouy]/.test(B.slice(0, x)); })[0] || Math.min(3, B.length));
			if (mid.length < 2 || mid.length > 4) return;
			cA.forEach(function (i) {
				if (i < 2 || !/[aeiouy]/.test(A.slice(0, i))) return;
				cC.forEach(function (j) {
					var pre = A.slice(0, i), suf = C.slice(j);
					var w = pre + mid + suf;
					if (w.length < 6 || w.length > 10) return;
					if (!joinOk(pre.slice(-1), mid.charAt(0)) || !joinOk(mid.slice(-1), suf.charAt(0)) || !sayable(w)) return;
					var s = 4 + lenScore(w.length) + (K.isV(pre.slice(-1)) !== K.isV(mid.charAt(0)) ? 1 : 0) + (K.isV(mid.slice(-1)) !== K.isV(suf.charAt(0)) ? 1 : 0);
					out.push({ t: NKNM.cap(w), s: s, parts: [[a, pre], [b, mid], [c, suf]] });
				});
			});
		});
		return out;
	}

	function shape(list, purpose) {
		return list.map(function (o) {
			var t = o.t;
			if (purpose === 'username') t = t.toLowerCase();
			return { t: t, s: o.s, parts: o.parts };
		}).filter(function (o) {
			var n = o.t.length;
			if (purpose === 'pet') return n <= 7;
			if (purpose === 'brand') return n >= 5 && n <= 9;
			return true;
		});
	}

	function build(names, style, purpose) {
		var list = [];
		var pairs = [];
		for (var i = 0; i < names.length; i++) for (var j = i + 1; j < names.length; j++) pairs.push([names[i], names[j]]);
		if (style === 'overlap') {
			pairs.forEach(function (p) { list = list.concat(overlaps(p[0], p[1]).map(function (o) { o.s += 10; return o; })); });
			// Few names share letters: follow the shared-letter joins with the best ordinary blends.
			if (list.length < 8) pairs.forEach(function (p) { list = list.concat(pairBlends(p[0], p[1])); });
		} else {
			if (names.length === 3) list = list.concat(triples(names).map(function (o) { o.s += 4; return o; }));
			if (names.length === 2 || style !== 'blend' || list.length < 12) pairs.forEach(function (p) { list = list.concat(pairBlends(p[0], p[1])); });
			if (style === 'short') list = list.filter(function (o) { return o.t.length <= 6; });
		}
		list = shape(list, purpose).filter(function (o) { return !echoed(o.t); });
		if (!list.length) {
			// Very short or very similar names leave no clean blend: join them whole instead.
			pairs.forEach(function (p) {
				list.push({ t: p[0] + p[1].toLowerCase(), s: 0, parts: [[p[0], p[0]], [p[1], p[1]]] });
				list.push({ t: p[1] + p[0].toLowerCase(), s: 0, parts: [[p[1], p[1]], [p[0], p[0]]] });
			});
			if (names.length === 3) list.push({ t: names[0] + names[1].toLowerCase() + names[2].toLowerCase(), s: 0, parts: names.map(function (n) { return [n, n]; }) });
			list = shape(list, purpose === 'username' ? 'username' : '');
		}
		var seen = {}, uniq = [];
		list.forEach(function (o) {
			var k = o.t.toLowerCase();
			if (seen[k]) { if (o.s > seen[k].s) { seen[k].s = o.s; seen[k].parts = o.parts; } return; }
			seen[k] = o;
			uniq.push(o);
		});
		uniq.sort(function (p, q) { return q.s - p.s || p.t.length - q.t.length; });
		return uniq;
	}

	function meta(o) {
		var used = o.parts.map(function (p, i) { return i ? p[1].toLowerCase() : NKNM.cap(p[1]); }).join(' + ');
		var from = o.parts.map(function (p) { return p[0]; }).join(' + ');
		return used + ' · from ' + from;
	}

	function inputNames(o) {
		var list = [o.name, o.name2, o.name3].map(K.firstWord).filter(function (x) { return x && x.length >= 2; });
		var seen = {};
		list = list.filter(function (x) { var k = x.toLowerCase(); if (seen[k]) return false; seen[k] = true; return true; });
		return list;
	}

	// Results are dealt best-first: easiest to say at the top, then the next best on "Generate more".
	var state = { key: '', list: [], i: 0 };

	NKNM.register('combiner', {
		generate: function (o) {
			var names = inputNames(o);
			var random = names.length === 0;
			if (names.length < 2) {
				var pr = NKNM.pick(K.pairs);
				names = names.length ? [names[0], pr[0] === names[0] ? pr[1] : pr[0]] : [pr[0], pr[1]];
			}
			var style = o.style || 'blend';
			var purpose = o.extra || '';
			if (random) {
				// No names typed: show a spread of example blends from random pairs.
				var l = build(names, style, purpose);
				if (!l.length) return null;
				var top = l[Math.floor(Math.random() * Math.min(3, l.length))];
				return { t: top.t, k: '', m: meta(top) };
			}
			var key = names.join('|') + '|' + style + '|' + purpose;
			if (state.key !== key) state = { key: key, list: build(names, style, purpose), i: 0 };
			if (!state.list.length) return null;
			var pick = state.list[state.i % state.list.length];
			state.i++;
			return { t: pick.t, k: '', m: meta(pick) };
		}
	});
})();
