<?php
/**
 * Orc name generator: [orc_name_generator]
 */

defined( 'ABSPATH' ) || exit;

nknm_register_tool(
	'orc',
	array(
		'shortcode'        => 'orc_name_generator',
		'label'            => __( 'Generate Orc Names', 'nicknamerly-tools' ),
		'variants'         => false,
		'rich'             => true,
		'name_input'       => true,
		'name_label'       => __( 'Starting letter (optional)', 'nicknamerly-tools' ),
		'name_placeholder' => __( 'e.g. G', 'nicknamerly-tools' ),
		'style_label'      => __( 'Orc role', 'nicknamerly-tools' ),
		'styles'           => array(
			'random'    => __( 'Any orc', 'nicknamerly-tools' ),
			'warrior'   => __( 'Warrior', 'nicknamerly-tools' ),
			'warlord'   => __( 'Warlord', 'nicknamerly-tools' ),
			'shaman'    => __( 'Shaman', 'nicknamerly-tools' ),
			'berserker' => __( 'Berserker', 'nicknamerly-tools' ),
			'hunter'    => __( 'Hunter', 'nicknamerly-tools' ),
		),
		'genders_label'    => __( 'Gender', 'nicknamerly-tools' ),
		'genders'          => array(
			'any'    => __( 'Any', 'nicknamerly-tools' ),
			'female' => __( 'Female', 'nicknamerly-tools' ),
			'male'   => __( 'Male', 'nicknamerly-tools' ),
		),
		'extra_label'      => __( 'Format', 'nicknamerly-tools' ),
		'extra'            => array(
			'epithet' => __( 'Name + epithet', 'nicknamerly-tools' ),
			'clan'    => __( 'Name + clan', 'nicknamerly-tools' ),
			'name'    => __( 'Name only', 'nicknamerly-tools' ),
		),
		'examples'         => array(
			array( 'Ugra the Shieldbiter', '', 'Warrior · Ugra (UG-rah) = "blood-howl"' ),
			array( 'Ugya the Last-Standing', '', 'Warlord · Ugya (UG-yah) = "blood-wolf"' ),
			array( 'Kruthak the Root-Speaker', '', 'Shaman · Kruthak (KROO-thak) = "skull-slayer"' ),
			array( 'Narula the Howler', '', 'Berserker · Narula (NAR-oo-lah) = "fire-ember"' ),
			array( 'Hrukish the Long-Arrow', '', 'Hunter · Hrukish (HROOK-ish) = "boar-eye"' ),
			array( 'Hrukgor of the Stoneaxe Clan', '', 'Warrior · Hrukgor (HROOK-gor) = "boar-biter"' ),
			array( 'Rukga of the Warspear Clan', '', 'Warlord · Rukga (RUK-gah) = "fist-shield"' ),
			array( 'Narmar of the Goretusk Clan', '', 'Shaman · Narmar (NAR-mar) = "fire-lord"' ),
			array( 'Hrukra of the Blacktusk Clan', '', 'Berserker · Hrukra (HROOK-rah) = "boar-howl"' ),
			array( 'Ushnak of the Skullhammer Clan', '', 'Hunter · Ushnak (USH-nak) = "night-chief"' ),
			array( 'Krurog the Gore-Hand', '', 'Warrior · Krurog (KROO-rog) = "skull-hunter"' ),
			array( 'Hruksha the Bone-Throne', '', 'Warlord · Hruksha (HROOK-shah) = "boar-blade"' ),
			array( 'Gulrog the Ash-Eyed', '', 'Shaman · Gulrog (GOOL-rog) = "bone-hunter"' ),
			array( 'Lugnak the Axe-Mad', '', 'Berserker · Lugnak (LUG-nak) = "mud-chief"' ),
			array( 'Gorka the Far-Sight', '', 'Hunter · Gorka (GOR-kah) = "tusk-claw"' ),
			array( 'Drogma', '', 'Warrior · Pronounced DROG-mah · means "rage-mother"' ),
			array( 'Ugish', '', 'Warlord · Pronounced UG-ish · means "blood-eye"' ),
			array( 'Ushthak', '', 'Shaman · Pronounced USH-thak · means "night-slayer"' ),
			array( 'Ugash', '', 'Berserker · Pronounced UG-ash · means "blood-eater"' ),
			array( 'Thrakmar', '', 'Hunter · Pronounced THRAK-mar · means "war-lord"' ),
		),
	)
);
