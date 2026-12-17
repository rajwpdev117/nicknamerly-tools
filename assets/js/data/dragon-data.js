/* Nicknamerly — dragon name generator word parts. Invented syllables with their own English meanings (not taken from any book, film, game or other site). Each part is "spelling|pronunciation|meaning". s = name starts per element, e = endings by gender (f/m/u), mid = middle syllables for ancient names, a = title first halves per element, b = title second halves, places = "of" titles per element, cute = "name|gender|meaning". */
window.NKNM_DATA = window.NKNM_DATA || {};
(function () {
	var w = function (s) { return s.split(' ').map(function (x) { return x.split('|'); }); };
	var x = function (s) { return s.split(';').map(function (y) { return y.split('|'); }); };
	window.NKNM_DATA.dragon = {
		s: {
			fire: w('Pyr|PEER|fire Kael|KAYL|ember Sorn|SORN|blaze Brim|BRIM|brimstone Cind|SIND|cinder Vul|VUL|furnace Ignar|IG-nar|flame Rhyx|RIKS|scorch Tor|TOR|pyre Zar|ZAR|burning'),
			ice: w('Kryo|KRY-oh|frost Nyv|NIV|snow Isk|ISK|ice Hael|HAYL|hail Vint|VINT|winter Glas|GLAS|glacier Skad|SKAD|cold Rim|RIM|rime Fros|FROS|freeze Bor|BOR|blizzard'),
			storm: w('Thun|THUN|thunder Aer|AIR|sky Volt|VOLT|lightning Tem|TEM|tempest Gal|GAL|gale Nim|NIM|cloud Ras|RAS|rain Fulg|FULG|flash Kel|KEL|wind Bront|BRONT|thunderclap'),
			earth: w('Ter|TER|earth Grak|GRAK|stone Mor|MOR|mountain Fer|FER|iron Ul|OOL|deep Gorn|GORN|granite Bryn|BRIN|hill Dun|DUN|cave Ost|OST|bone Silv|SILV|forest'),
			shadow: w('Nyx|NIKS|night Umb|UMB|shadow Mal|MAL|dread Vos|VOS|void Kor|KOR|dark Morg|MORG|gloom Sel|SEL|moon Esk|ESK|dusk Drav|DRAV|shade Noc|NOK|midnight')
		},
		e: {
			f: w('yra|EER-ah|wing issa|ISS-ah|queen ae|ay|song ith|ith|heart ora|OR-ah|crown ys|iss|eye wyn|win|dawn ela|EL-ah|grace'),
			m: w('rax|raks|tyrant thor|thor|lord gar|gar|claw vor|vor|devourer oth|oth|fang dros|dros|king grim|grim|terror ak|ak|scale'),
			u: w('on|on|born yx|iks|talon ex|eks|maw or|or|hoard ath|ath|breath is|iss|spirit')
		},
		mid: w('ma|mah|great mar|mar|great tha|thah|old thal|thal|old ri|ree|first rin|rin|first ka|kah|endless kas|kas|endless lo|loh|high lor|lor|high ze|zeh|elder zen|zen|elder'),
		a: {
			fire: 'Ash Cinder Ember Flame Smoke Pyre'.split(' '),
			ice: 'Frost Rime Snow Hail Glacier Winter'.split(' '),
			storm: 'Thunder Storm Gale Lightning Cloud Rain'.split(' '),
			earth: 'Stone Iron Moss Mountain Granite Root'.split(' '),
			shadow: 'Shadow Night Dusk Void Gloom Shade'.split(' ')
		},
		b: 'Wing Scale Fang Claw Heart Eye Tail Crown Maw Horn'.split(' '),
		roles: { f: 'Queen Keeper Terror Guardian Scourge Watcher'.split(' '), m: 'Lord Keeper Terror Guardian Scourge Watcher'.split(' '), u: 'Ruler Keeper Terror Guardian Scourge Watcher'.split(' ') },
		places: {
			fire: ['the Burning Peaks', 'the Ember Wastes', 'the Red Mountain', 'the Smoking Isles'],
			ice: ['the Frozen North', 'the White Peaks', 'the Glacier Sea', 'the Long Winter'],
			storm: ['the High Skies', 'the Thunder Coast', 'the Endless Clouds', 'the Storm Cliffs'],
			earth: ['the Deep Caves', 'the Iron Hills', 'the Old Forest', 'the Stone Halls'],
			shadow: ['the Dark Hollows', 'the Moonless Sea', 'the Night Vale', 'the Silent Crypts']
		},
		ancient: ['the Eldest', 'the Undying', 'the World-Eater', 'the Ageless', 'the Sleeper Below', 'the Old Wyrm', 'the Last Wyrm', 'the Eternal', 'the Star-Born', 'the Firstborn'],
		cute: x('Ember|u|a little glowing coal;Pebble|u|small, round and tough;Mochi|u|soft, round and sweet;Nugget|u|tiny and golden;Sparky|u|always ready to light up;Smokey|u|puffs a little when happy;Ziggy|u|zigzags everywhere;Pip|u|tiny but brave;Sprout|u|growing a little every day;Noodle|u|long and wiggly tail;Pickles|u|green and a little sour;Biscuit|u|warm and golden brown;Toast|u|always warm;Gizmo|u|curious about everything;Fig|u|small and sweet;Cricket|u|always ready for a snack;Bean|u|small and full of energy;Waffles|u|crispy little scales;Peanut|u|small enough for a pocket;Kiwi|u|green and full of fun;Mango|u|bright orange and sunny;Sunny|u|loves the heat lamp;Cinder|u|small but fiery;Basil|m|green and fresh;Rex|m|a tiny king;Spike|m|spiky and proud;Bruno|m|a gentle little brute;Ollie|m|friendly and cheerful;Rocky|m|tough as a stone;Gus|m|big belly, bigger heart;Ruby|f|red and precious;Clementine|f|a little orange sunshine;Pearl|f|pale and precious;Daisy|f|sunny and sweet;Luna|f|wide awake at night;Willow|f|calm and graceful;Penny|f|copper-colored and lucky;Hazel|f|warm brown eyes;Saffron|f|golden yellow;Maple|f|sweet and warm-colored')
	};
})();
