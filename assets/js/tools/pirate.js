/* Nicknamerly — pirate name generator logic. Depends on nknm-core.js and pirate-data.js. Each name carries the story of how the pirate earned the nickname; ship names come with the kind of ship and one legend about it. */
(function () {
	'use strict';

	var NKNM = window.NKNM;
	var D = window.NKNM_DATA && window.NKNM_DATA.pirate;
	if (!NKNM || !D) return;

	var BAD = /sex|cum|fuc|fuk|dik|nig|fag|tit|cock|rape|anal|anus|slut|shit|porn|kkk|nazi|piss|poo/i;
	// Real and famous fictional pirates and ships: keep generated names original.
	var TAKEN = /blackbeard|calico jack|black bart|jack sparrow|long john silver|captain hook|barbossa|davy jones|captain kidd|redbeard|anne bonny|mary read|captain morgan|grace o'malley|black pearl|flying dutchman|queen anne's revenge|royal fortune|hispaniola|jolly roger|captain flint|whydah/i;
	var ROLES = ['captain', 'mate', 'crew'];
	var LABEL = { captain: 'Captain', mate: 'First mate', crew: 'Crew', funny: 'Funny', ship: 'Ship' };

	function word(raw) {
		var s = String(raw || '').replace(/[^A-Za-z'-]/g, ' ').trim().split(/\s+/)[0] || '';
		s = s.replace(/^['-]+|['-]+$/g, '');
		return s.length > 1 ? NKNM.cap(s.toLowerCase()).slice(0, 14) : '';
	}

	// Shuffled bags, fresh for each click, so a batch repeats no nickname (and no story) until all are used.
	var bags = {};
	var batchSeen = {};
	var prevSeen = {};
	var lastCall = 0;
	function startBatchIfNew() {
		var now = Date.now();
		if (now - lastCall > 40) { bags = {}; prevSeen = batchSeen; batchSeen = {}; }
		lastCall = now;
	}
	function shuffled(list) {
		var b = list.slice();
		for (var i = b.length - 1; i > 0; i--) {
			var j = Math.floor(Math.random() * (i + 1));
			var t = b[i]; b[i] = b[j]; b[j] = t;
		}
		return b;
	}
	// Everything taken from a bag for the current attempt, so a rejected name can hand it back.
	var taken = [];
	function giveBack() {
		taken.forEach(function (t) { if (bags[t[0]]) bags[t[0]].unshift(t[1]); });
		taken = [];
	}
	function deal(key, list) {
		if (!bags[key] || !bags[key].length) bags[key] = shuffled(list);
		var v = bags[key].pop();
		taken.push([key, v]);
		return v;
	}

	function fits(sex) { return function (n) { return n[1] === 'u' || n[1] === sex; }; }

	// One shared bag per nickname kind; take the next one that fits the gender.
	function nick(kind, sex) {
		for (var round = 0; round < 2; round++) {
			if (!bags[kind] || !bags[kind].length) bags[kind] = shuffled(D[kind]);
			var bag = bags[kind];
			for (var i = bag.length - 1; i >= 0; i--) {
				if (fits(sex)(bag[i])) { var v = bag.splice(i, 1)[0]; taken.push([kind, v]); return v; }
			}
			bags[kind] = [];
		}
		return NKNM.pick(D[kind].filter(fits(sex)));
	}

	// "Ned Saltbeard", "Ned the Gull" or Ned "Grin"
	function withNoun(first, n) {
		if (/^the /.test(n)) return first + ' ' + n;
		if (/^[A-Z][a-z]+(beard|crow|hand|water|walker|brand|breaker)$/.test(n)) return first + ' ' + n;
		return first + ' "' + n + '"';
	}

	var MAKE = {
		captain: function (sex, kw) {
			var first = kw || NKNM.pick(D.first[sex]);
			var r = Math.random();
			if (r < 0.4) { var n = nick('noun', sex); return [first + ' "' + n[0].replace(/^the /, '') + '" ' + NKNM.pick(D.last), n[2]]; }
			if (r < 0.65) { var a = nick('noun', sex); return ['Captain ' + (kw ? first + ' ' : '') + a[0].replace(/^the /, ''), a[2]]; }
			var p = nick('pre', sex);
			return ['Captain ' + p[0] + ' ' + first + (kw ? '' : ' ' + NKNM.pick(D.last)), p[2]];
		},
		mate: function (sex, kw) {
			var first = kw || NKNM.pick(D.first[sex]);
			var r = Math.random();
			if (r < 0.5) { var p = nick('pre', sex); return ['First Mate ' + p[0] + ' ' + first, p[2]]; }
			var n = nick('noun', sex);
			return [first + ' "' + n[0].replace(/^the /, '') + '" ' + NKNM.pick(D.last), n[2]];
		},
		crew: function (sex, kw) {
			var first = kw || NKNM.pick(D.first[sex]);
			if (Math.random() < 0.6) { var p = nick('pre', sex); return [p[0] + ' ' + first, p[2]]; }
			var n = nick('noun', sex);
			return [withNoun(first, n[0]), n[2]];
		},
		funny: function (sex, kw) {
			var f = deal('funny', D.funny) || NKNM.pick(D.funny);
			var first = kw;
			if (!first) {
				var pool = D.funnyFirst.filter(function (n) { return (n[1] === sex) && n[0].charAt(0) === f[0].charAt(0); });
				if (!pool.length) pool = D.funnyFirst.filter(function (n) { return n[0].charAt(0) === f[0].charAt(0); });
				first = (pool.length ? NKNM.pick(pool) : NKNM.pick(D.funnyFirst))[0];
			}
			return [(Math.random() < 0.3 ? 'Captain ' : '') + f[0] + ' ' + first, f[1]];
		},
		ship: function (sex, kw) {
			var s = D.ship;
			var r = Math.random();
			var name;
			if (kw && r < 0.5) name = kw + '\'s ' + NKNM.pick(s.noun);
			else if (r < 0.6) name = 'The ' + NKNM.pick(s.adj) + ' ' + NKNM.pick(s.noun);
			else name = 'The ' + NKNM.pick(s.own);
			return [name, null]; // the legend is dealt only once the name is kept

		}
	};

	function shipLegend() {
		var type = NKNM.pick(D.ship.types);
		return (/^[aeiou]/.test(type) ? 'An ' : 'A ') + type + ' that ' + deal('ship', D.ship.hooks);
	}

	NKNM.register('pirate', {
		generate: function (o) {
			startBatchIfNew();
			var role = o.style && o.style !== 'random' ? o.style : NKNM.pick(ROLES.concat(['funny', 'ship']));
			var g = o.gender;
			var kw = word(o.name);
			var out = null;
			for (var i = 0; i < 30; i++) {
				if (i) giveBack();
				taken = [];
				var sex = g === 'female' ? 'f' : g === 'male' ? 'm' : NKNM.pick(['f', 'm']);
				var r = MAKE[role](sex, kw);
				var t = r[0];
				if (!t || t.length > 40) continue;
				var plain = kw ? t.replace(kw, '') : t;
				if (BAD.test(plain) || TAKEN.test(t)) continue;
				out = r;
				var key = t.toLowerCase();
				if (batchSeen[key] || prevSeen[key]) continue;
				batchSeen[key] = true;
				break;
			}
			if (!out) return null;
			return { t: out[0], k: '', m: LABEL[role] + ' · ' + (out[1] === null ? shipLegend() : out[1]) };
		}
	});
})();
