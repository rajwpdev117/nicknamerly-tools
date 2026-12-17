/* Nicknamerly — villain name generator logic. Depends on nknm-core.js and villain-data.js. Each name comes with its archetype and a one-line villain hook. */
(function () {
	'use strict';

	var NKNM = window.NKNM;
	var D = window.NKNM_DATA && window.NKNM_DATA.villain;
	if (!NKNM || !D) return;

	var BAD = /sex|cum|fuc|fuk|dik|nig|fag|tit|cock|rape|anal|anus|slut|shit|porn|kkk|nazi|piss|poo/i;
	// Well-known villains from comics, films and games: keep generated names original.
	var TAKEN = /\b(joker|riddler|penguin|scarecrow|bane|doom|venom|carnage|thanos|magneto|sinestro|darkseid|mysterio|vulture|sandman|electro|ultron|loki|hela|galactus|apocalypse|mystique|harley|catwoman|deathstroke|brainiac|kingpin|goblin|octopus|juggernaut|mandarin|maleficent|voldemort|sauron|vader|palpatine|jafar|ursula|moriarty|pennywise|eclipso|zod|bizarro|hush|freeze|whiplash|abomination|sabretooth|dormammu|bullseye|taskmaster)\b|black (widow|mamba|manta|mask|adam|cat|knight)|grim reaper|lady death|shadow king|white witch|night king|lich king|witch-king|crimson king|pale king|nameless king|queen of hearts|red skull|two-face|poison ivy|killer frost|captain cold|doctor (light|poison|octopus)/i;
	var KINDS = ['mastermind', 'darklord', 'brute', 'trickster', 'crimeboss', 'super'];

	function word(raw) {
		var s = String(raw || '').replace(/[^A-Za-z'-]/g, ' ').trim().split(/\s+/)[0] || '';
		s = s.replace(/^['-]+|['-]+$/g, '');
		return s.length > 1 ? NKNM.cap(s.toLowerCase()).slice(0, 14) : '';
	}

	function P(list) { return NKNM.pick(list); }

	function first(sex) { return P(D.first[sex]); }

	function darkName(sex) {
		var d = D.darklord;
		for (var i = 0; i < 20; i++) {
			var s = P(d.s), e = P(d.e[sex]);
			if (s.slice(-1).toLowerCase() === e.charAt(0)) continue;
			return s + e;
		}
		return P(d.s) + P(d.e[sex]);
	}

	var MAKE = {
		mastermind: function (sex, kw) {
			var d = D.mastermind;
			var r = Math.random();
			var name = kw || first(sex);
			if (r < 0.3) return P(d.t[sex]) + ' ' + (kw || P(D.last));
			if (r < 0.55) return kw ? kw + ', the ' + P(d.e) : 'The ' + P(d.e);
			if (r < 0.8) return name + ' ' + P(D.last) + ', the ' + P(d.e);
			return P(d.t[sex]) + ' ' + name + ' ' + P(D.last);
		},
		darklord: function (sex, kw) {
			var d = D.darklord;
			var name = kw || darkName(sex);
			var r = Math.random();
			if (r < 0.28) return name + ' the ' + P(d.ep);
			if (r < 0.5) return name + ', ' + (sex === 'f' ? 'Queen' : 'Lord') + ' of ' + P(d.of);
			if (r < 0.72) return P(d.t[sex]) + ' ' + name;
			if (kw) return P(d.t[sex]) + ' ' + name + ' the ' + P(d.ep);
			return 'The ' + P(d.adj) + ' ' + P(d.rule[sex]);
		},
		brute: function (sex, kw) {
			var d = D.brute;
			var r = Math.random();
			var a = P(d.a), b = P(d.b);
			var compound = a + b;
			if (kw) {
				if (r < 0.35) return kw + ' the ' + P(d.ep);
				if (r < 0.65) return compound + ' ' + kw;
				return kw + ' "' + compound + '"';
			}
			if (r < 0.4) return compound;
			if (r < 0.65) return 'The ' + P(d.the).replace('-', ' ');
			if (r < 0.85) return P(d.first[sex]) + ' the ' + P(d.ep);
			return P(d.first[sex]) + ' "' + compound + '"';
		},
		trickster: function (sex, kw) {
			var d = D.trickster;
			var r = Math.random();
			if (kw) {
				if (r < 0.2) return P(d.t[sex]) + ' ' + kw;
				if (r < 0.4) return P(d.t[sex]) + ' ' + kw + ' the ' + P(d.ep);
				if (r < 0.6) return kw + ' the ' + P(d.ep);
				if (r < 0.8) return kw + ' the ' + P(d.the);
				return 'The ' + P(d.adj) + ' ' + kw;
			}
			if (r < 0.32) return P(d.t[sex]) + ' ' + P(d.n);
			if (r < 0.55) return 'The ' + P(d.the);
			if (r < 0.8) return 'The ' + P(d.adj) + ' ' + P(d.noun);
			return first(sex) + ' the ' + P(d.ep);
		},
		crimeboss: function (sex, kw) {
			var d = D.crimeboss;
			var r = Math.random();
			var name = kw || first(sex);
			if (r < 0.4 || kw) {
				if (kw && r > 0.75) return 'The ' + P(d.city) + ' ' + P(d.rule[sex]) + ', ' + kw;
				return name + ' "' + P(d.nick) + '" ' + P(D.last);
			}
			if (r < 0.65) return 'The ' + P(d.hand) + ' ' + P(d.obj);
			if (r < 0.85) return 'The ' + P(d.city) + ' ' + P(d.rule[sex]);
			return name + ' ' + P(D.last) + ', the ' + P(d.hand) + ' ' + P(d.obj);
		},
		super: function (sex, kw) {
			var d = D.super;
			var r = Math.random();
			if (kw) {
				if (r < 0.25) return P(d.adj) + ' ' + kw;
				if (r < 0.45) return P(d.t[sex]) + ' ' + kw;
				if (r < 0.65) return kw + ' ' + P(Math.random() < 0.5 ? d.suf.any : d.suf[sex]);
				if (r < 0.85) return kw + ' ' + P(d.n);
				return P(d.t[sex]) + ' ' + kw + ' ' + P(d.n);
			}
			var n = P(d.n);
			if (r < 0.3) return P(d.adj) + ' ' + n;
			if (r < 0.58) return P(d.t[sex]) + ' ' + n;
			if (r < 0.78) return n + ' ' + P(Math.random() < 0.5 ? d.suf.any : d.suf[sex]);
			return n;
		}
	};

	// Hooks are dealt from a shuffled bag per archetype. A new click starts fresh bags, and names the core
	// would drop (already dealt in this batch, or shown in the last one) are skipped before they take a hook,
	// so a batch of 20 shows 20 different hooks.
	var bags = {};
	var batchSeen = {};
	var prevSeen = {};
	var lastCall = 0;
	function startBatchIfNew() {
		var now = Date.now();
		if (now - lastCall > 40) { bags = {}; prevSeen = batchSeen; batchSeen = {}; }
		lastCall = now;
	}
	function hook(kind) {
		if (!bags[kind] || !bags[kind].length) {
			bags[kind] = D.hooks[kind].slice();
			for (var i = bags[kind].length - 1; i > 0; i--) {
				var j = Math.floor(Math.random() * (i + 1));
				var t = bags[kind][i]; bags[kind][i] = bags[kind][j]; bags[kind][j] = t;
			}
		}
		return bags[kind].pop();
	}

	function echoed(name) {
		var parts = name.replace(/^The /, '').replace(/[",]/g, '').toLowerCase().split(/[\s-]+/);
		var seen = {};
		for (var i = 0; i < parts.length; i++) {
			if (parts[i] === 'the' || parts[i] === 'of') continue;
			if (seen[parts[i]]) return true;
			seen[parts[i]] = true;
		}
		return false;
	}

	NKNM.register('villain', {
		generate: function (o) {
			var kind = o.style && o.style !== 'random' ? o.style : P(KINDS);
			var g = o.gender;
			var kw = word(o.name);
			startBatchIfNew();
			var spare = '';
			for (var i = 0; i < 40; i++) {
				var sex = g === 'female' ? 'f' : g === 'male' ? 'm' : P(['f', 'm']);
				var name = MAKE[kind](sex, kw);
				if (!name || name.length > 40 || echoed(name)) continue;
				if (BAD.test(name.replace(kw, '')) || TAKEN.test(name.replace(kw, ''))) continue;
				var key = name.toLowerCase();
				spare = name;
				if (batchSeen[key] || prevSeen[key]) continue;
				batchSeen[key] = true;
				return { t: name, k: '', m: D.label[kind] + ' · ' + hook(kind) };
			}
			// tiny pools (a short word with one archetype): let the core decide on repeats
			return spare ? { t: spare, k: '', m: D.label[kind] + ' · ' + hook(kind) } : null;
		}
	});
})();
