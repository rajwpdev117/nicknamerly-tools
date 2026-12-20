/* Nicknamerly — orc name generator logic. Depends on nknm-core.js and orc-data.js. Names are built from invented syllables, each with its own meaning, and come with a role epithet or a clan. */
(function () {
	'use strict';

	var NKNM = window.NKNM;
	var D = window.NKNM_DATA && window.NKNM_DATA.orc;
	if (!NKNM || !D) return;

	var BAD = /sex|cum|fuc|fuk|dik|nig|fag|tit|cock|rape|anal|anus|slut|shit|porn|kkk|nazi|piss|poo/i;
	// Famous orcs from books, films and games: keep generated names original.
	var TAKEN = /^(thrall|grom|durotan|orgrim|garrosh|guldan|nerzhul|kilrogg|saurfang|rexxar|drekthar|kargath|azog|bolg|gothmog|shagrat|gorbag|grishnakh|lurtz|ugluk|snaga|grimgor|gazghkull|ghazghkull|ratbag|mauhur|muzgash|ogrim|dur)$/i;
	var TAKEN_CLAN = /^(burning ?blade|laughing ?skull|shattered ?hand|black ?fist|bleeding ?hollow|bloodaxe|redskull)$/i;
	var ROLES = ['warrior', 'warlord', 'shaman', 'berserker', 'hunter'];
	var LABEL = { warrior: 'Warrior', warlord: 'Warlord', shaman: 'Shaman', berserker: 'Berserker', hunter: 'Hunter' };
	var CLUSTER = /[bcdfgjklmnpqrstvwxz]{3}/i;

	function initialOf(raw) {
		var m = String(raw || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[A-Za-z]/);
		return m ? m[0].toUpperCase() : '';
	}

	function joins(a, b) {
		if (a.slice(-1).toLowerCase() === b.charAt(0).toLowerCase()) return false;
		if (/[aeiou]$/i.test(a) && /^[aeiouy]/i.test(b)) return false;
		return !CLUSTER.test(a + b);
	}

	// Every valid start + ending, worked out once per gender and letter.
	var cache = {};
	function combos(sex, want) {
		var key = sex + '|' + want;
		if (cache[key]) return cache[key];
		var starts = D.s;
		if (want) {
			var f = starts.filter(function (p) { return p[0].charAt(0).toUpperCase() === want; });
			if (f.length) starts = f;
		}
		var out = [];
		starts.forEach(function (s) {
			D.e[sex].forEach(function (e) {
				if (!joins(s[0], e[0])) return;
				var n = s[0] + e[0];
				if (/(.)\1\1|(..)\2/i.test(n) || BAD.test(n) || TAKEN.test(n)) return;
				out.push([s, e]);
			});
		});
		cache[key] = out;
		return out;
	}

	function clan() {
		for (var i = 0; i < 20; i++) {
			var a = NKNM.pick(D.c1), b = NKNM.pick(D.c2);
			if (a.toLowerCase() === b || a.slice(-1).toLowerCase() === b.charAt(0)) continue;
			var c = a + b;
			if (TAKEN_CLAN.test(c) || batchClans[c]) continue;
			batchClans[c] = true;
			return c;
		}
		return 'Ironfang';
	}

	// A new click starts a fresh batch; within a batch each orc name appears once, whatever its epithet.
	// Epithets come from a shuffled bag per role, so a batch repeats none until all ten are used.
	var batchSeen = {};
	var batchClans = {};
	var bags = {};
	var lastCall = 0;
	function startBatchIfNew() {
		var now = Date.now();
		if (now - lastCall > 40) { batchSeen = {}; batchClans = {}; bags = {}; }
		lastCall = now;
	}
	function epithet(role) {
		if (!bags[role] || !bags[role].length) {
			var b = D.ep[role].slice();
			for (var i = b.length - 1; i > 0; i--) {
				var j = Math.floor(Math.random() * (i + 1));
				var t = b[i]; b[i] = b[j]; b[j] = t;
			}
			bags[role] = b;
		}
		return bags[role].pop();
	}

	NKNM.register('orc', {
		generate: function (o) {
			startBatchIfNew();
			var role = o.style && o.style !== 'random' ? o.style : NKNM.pick(ROLES);
			var g = o.gender;
			var want = initialOf(o.name);
			var parts, sex;
			for (var i = 0; i < 12; i++) {
				sex = g === 'female' ? 'f' : g === 'male' ? 'm' : NKNM.pick(['f', 'm']);
				var list = combos(sex, want);
				if (!list.length) list = combos(sex, '');
				parts = NKNM.pick(list);
				if (!batchSeen[parts[0][0] + parts[1][0]]) break;
			}
			var n = parts[0][0] + parts[1][0];
			batchSeen[n] = true;
			var pron = parts[0][1] + '-' + parts[1][1].toLowerCase();
			var mean = '"' + parts[0][2] + '-' + parts[1][2] + '"';
			var label = LABEL[role] + ' · ';
			if (o.extra === 'name') return { t: n, k: '', m: label + 'Pronounced ' + pron + ' · means ' + mean };
			var meta = label + n + ' (' + pron + ') = ' + mean;
			if (o.extra === 'clan') return { t: n + ' of the ' + clan() + ' Clan', k: '', m: meta };
			return { t: n + ' the ' + epithet(role), k: '', m: meta };
		}
	});
})();
