/* Nicknamerly — orc name generator word parts. Invented syllables with their own English meanings (not taken from any book, film, game or other site). s = name starts, e = endings by gender (f/m), each "spelling|pronunciation|meaning"; ep = epithets per role; c1/c2 = clan-name halves. */
window.NKNM_DATA = window.NKNM_DATA || {};
(function () {
	var w = function (s) { return s.split(' ').map(function (x) { return x.split('|'); }); };
	window.NKNM_DATA.orc = {
		s: w('Grak|GRAK|stone Ug|UG|blood Mog|MOG|iron Thrak|THRAK|war Zug|ZUG|axe Gor|GOR|tusk Kru|KROO|skull Drog|DROG|rage Bur|BUR|bear Shak|SHAK|spear Ruk|RUK|fist Nar|NAR|fire Skar|SKAR|scar Ush|USH|night Krag|KRAG|cliff Gul|GOOL|bone Vrak|VRAK|thunder Lug|LUG|mud Dur|DOOR|strong Hruk|HROOK|boar'),
		e: {
			f: w('sha|shah|blade ka|kah|claw ra|rah|howl ga|gah|shield ish|ish|eye ma|mah|mother ya|yah|wolf ula|OO-lah|ember'),
			m: w('ok|ok|breaker ug|ug|crusher ash|ash|eater mar|mar|lord thak|thak|slayer rog|rog|hunter nak|nak|chief gor|gor|biter')
		},
		ep: {
			warrior: 'Skullsplitter Ironhide Bonebreaker Shieldbiter Axe-Hand Blood-Fist Gutripper Stonejaw Red-Axe Scarback Tusk-Breaker Grim-Blade Gore-Hand Iron-Tusk Skull-Taker Steel-Hide Wall-Breaker Bone-Axe Battle-Born Cleaver'.split(' '),
			warlord: 'Conqueror Unbowed Many-Scarred Worldburner Iron-Crowned Kingslayer Warmaker Bone-Throne Unbroken Ash-Crowned Bloodcrown Tribe-Uniter Iron-Will Feared Black-Banner Throne-Taker Horde-Breaker Flame-Banner Last-Standing Red-Banner'.split(' '),
			shaman: 'Spirit-Talker Bone-Seer Stormcaller Ash-Eyed Moon-Howler Smoke-Reader Grave-Singer Thunder-Tongue Root-Speaker Star-Gazer Bone-Caller Mist-Walker Fire-Dreamer Spirit-Binder Wind-Speaker Rune-Carver Blood-Seer Ghost-Eye Rain-Bringer Ancestor-Voice'.split(' '),
			berserker: 'Red-Rage Mad-Eye Unchained Howler Blood-Drunk Wild-Tusk Frenzied Foam-Mouth Never-Still Bear-Shirt Skull-Basher Axe-Mad Rage-Born Scream-Mouth Blood-Howl Iron-Mad Wolf-Heart Bone-Gnasher Storm-Rage Pain-Laugher'.split(' '),
			hunter: 'Wolf-Rider Tracker Boar-Slayer Quiet-Step Spear-Thrower Night-Stalker Swift-Foot Scent-Taker Long-Arrow Trap-Maker Beast-Caller Shadow-Track Bow-Hand Silent-Spear Fang-Collector Moon-Hunter Bear-Stalker Keen-Nose Snare-Setter Far-Sight'.split(' ')
		},
		c1: 'Blood Iron Bone Skull Black Red Broken Grim Storm War Ash Rot Gore Night Stone'.split(' '),
		c2: 'tusk fang axe fist maw skull blade claw eye hammer jaw spear'.split(' ')
	};
})();
