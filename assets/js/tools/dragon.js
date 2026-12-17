/* Nicknamerly — dragon name generator logic. Depends on nknm-core.js and dragon-data.js. Epic names are built from invented syllables, each with its own meaning; Cute names are a hand-picked list for pets and young dragons. */
(function () {
	'use strict';

	var NKNM = window.NKNM;
	var D = window.NKNM_DATA && window.NKNM_DATA.dragon;
	if (!NKNM || !D) return;

	var BAD = /sex|cum|fuc|fuk|dik|nig|fag|tit|cock|rape|anal|anus|slut|shit|porn|kkk|nazi|piss|poo/i;
	// Famous dragons from books, films, shows and games: keep generated names original.
	var TAKEN = /^(smaug|drogon|rhaegal|viserion|balerion|ancalagon|glaurung|alduin|paarthurnax|saphira|toothless|spyro|tiamat|bahamut|fafnir|nidhogg|falkor|mushu|norbert|shenron|deathwing|alexstrasza|ysera|malygos|onyxia|vermithrax|temeraire|glaedr|shruikan|draco|haku|meraxes|vhagar|syrax|caraxes|sunfyre|vermax|arrax|tyraxes|vermithor|dreamfyre|tessarion|seasmoke|silverwing|odahviing|aerith|mirmulnir|durnehviir|thorn)$/i;
	var ELEMENTS = ['fire', 'ice', 'storm', 'earth', 'shadow'];
	var CLUSTER = /[bcdfgjklmnpqrstvwxz]{3}/i;
	var LABEL = { fire: 'Fire', ice: 'Ice', storm: 'Storm', earth: 'Earth', shadow: 'Shadow', ancient: 'Ancient' };

	function initialOf(raw) {
		var m = String(raw || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[A-Za-z]/);
		return m ? m[0].toUpperCase() : '';
	}

	function startsWith(list, want, get) {
		if (!want) return list;
		var f = list.filter(function (p) { return get(p).charAt(0).toUpperCase() === want; });
		return f.length ? f : list;
	}

	function joins(a, b) {
		if (a.slice(-1).toLowerCase() === b.charAt(0).toLowerCase()) return false;
		if (/[aeiou]$/i.test(a) && /^[aeiouy]/i.test(b)) return false;
		return !CLUSTER.test(a + b);
	}

	// Every valid start + ending (or start + middle + ending for ancient dragons), worked out once per setting.
	var cache = {};
	function combos(el, sex, want, ancient) {
		var key = [el, sex, want, ancient ? 1 : 0].join('|');
		if (cache[key]) return cache[key];
		var starts = startsWith(D.s[el], want, function (p) { return p[0]; });
		var mids = ancient ? D.mid : [null];
		var out = [];
		starts.forEach(function (s) {
			mids.forEach(function (m) {
				D.e[sex].forEach(function (e) {
					var parts = m ? [s, m, e] : [s, e];
					for (var k = 1; k < parts.length; k++) if (!joins(parts[k - 1][0], parts[k][0])) return;
					var n = parts.map(function (p) { return p[0]; }).join('');
					if (/(.)\1\1|(..)\2/i.test(n) || BAD.test(n) || TAKEN.test(n)) return;
					out.push(parts);
				});
			});
		});
		cache[key] = out;
		return out;
	}

	function name(el, sex, want, ancient) {
		var list = combos(el, sex, want, ancient);
		if (!list.length) list = combos(el, sex, '', ancient);
		if (!list.length) return null;
		var parts = NKNM.pick(list);
		var n = parts.map(function (p) { return p[0]; }).join('');
		var pron = parts.map(function (p, j) { return j ? p[1].toLowerCase() : p[1]; }).join('-');
		var mean = ancient ? [parts[1][2], parts[0][2], parts[2][2]] : [parts[0][2], parts[1][2]];
		return { n: n, p: pron, m: '"' + mean.join('-') + '"' };
	}

	function title(el, sex, ancient) {
		var r = Math.random();
		if (ancient && r < 0.5) return ' ' + NKNM.pick(D.ancient);
		if (r < 0.75) return ' the ' + NKNM.pick(D.a[el]) + '-' + NKNM.pick(D.b);
		return ', ' + NKNM.pick(D.roles[sex]) + ' of ' + NKNM.pick(D.places[el]);
	}

	function cute(sex, want) {
		var list = D.cute;
		if (sex !== 'any') list = list.filter(function (c) { return c[1] === sex || c[1] === 'u'; });
		list = startsWith(list, want, function (c) { return c[0]; });
		var c = NKNM.pick(list);
		return { t: c[0], k: '', m: 'Cute · ' + c[2] };
	}

	// A new click starts a fresh batch; within a batch each dragon name appears once, whatever its title.
	var batchSeen = {};
	var lastCall = 0;
	function startBatchIfNew() {
		var now = Date.now();
		if (now - lastCall > 40) batchSeen = {};
		lastCall = now;
	}

	// With a starting letter, only use elements that have names starting with it.
	function elementsFor(want) {
		if (!want) return ELEMENTS;
		var f = ELEMENTS.filter(function (el) {
			return D.s[el].some(function (p) { return p[0].charAt(0).toUpperCase() === want; });
		});
		return f.length ? f : ELEMENTS;
	}

	NKNM.register('dragon', {
		generate: function (o) {
			var g = o.gender || 'any';
			var want = initialOf(o.name);
			var els = elementsFor(want);
			var style = o.style && o.style !== 'random' ? o.style : NKNM.pick(els.concat(['ancient']));
			if (style === 'cute') return cute(g === 'f' || g === 'm' ? g : 'any', want);
			startBatchIfNew();
			var ancient = style === 'ancient';
			var n, el, sex;
			for (var i = 0; i < 12; i++) {
				sex = g === 'f' || g === 'm' || g === 'u' ? g : NKNM.pick(['f', 'm', 'u']);
				el = ancient ? NKNM.pick(els) : style;
				n = name(el, sex, want, ancient);
				if (!n || !batchSeen[n.n]) break;
			}
			if (!n) return null;
			batchSeen[n.n] = true;
			var label = LABEL[ancient ? 'ancient' : el] + ' · ';
			var meta = label + n.n + ' (' + n.p + ') = ' + n.m;
			if (o.extra === 'name') return { t: n.n, k: '', m: label + 'Pronounced ' + n.p + ' · means ' + n.m };
			var t = n.n + title(el, sex, ancient);
			if (t.length > 40) t = n.n + ' the ' + NKNM.pick(D.a[el]) + '-' + NKNM.pick(D.b);
			return { t: t, k: '', m: meta };
		}
	});
})();
