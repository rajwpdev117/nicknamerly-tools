<?php
/**
 * Dragon name generator: [dragon_name_generator]
 */

defined( 'ABSPATH' ) || exit;

nknm_register_tool(
	'dragon',
	array(
		'shortcode'        => 'dragon_name_generator',
		'label'            => __( 'Generate Dragon Names', 'nicknamerly-tools' ),
		'variants'         => false,
		'rich'             => true,
		'name_input'       => true,
		'name_label'       => __( 'Starting letter (optional)', 'nicknamerly-tools' ),
		'name_placeholder' => __( 'e.g. V', 'nicknamerly-tools' ),
		'style_label'      => __( 'Dragon type', 'nicknamerly-tools' ),
		'styles'           => array(
			'random'  => __( 'Any dragon', 'nicknamerly-tools' ),
			'fire'    => __( 'Fire', 'nicknamerly-tools' ),
			'ice'     => __( 'Ice', 'nicknamerly-tools' ),
			'storm'   => __( 'Storm', 'nicknamerly-tools' ),
			'earth'   => __( 'Earth', 'nicknamerly-tools' ),
			'shadow'  => __( 'Shadow', 'nicknamerly-tools' ),
			'ancient' => __( 'Ancient', 'nicknamerly-tools' ),
			'cute'    => __( 'Cute', 'nicknamerly-tools' ),
		),
		'genders_label'    => __( 'Gender', 'nicknamerly-tools' ),
		'genders'          => array(
			'any' => __( 'Any', 'nicknamerly-tools' ),
			'f'   => __( 'Female', 'nicknamerly-tools' ),
			'm'   => __( 'Male', 'nicknamerly-tools' ),
			'u'   => __( 'Neutral', 'nicknamerly-tools' ),
		),
		'extra_label'      => __( 'Format', 'nicknamerly-tools' ),
		'extra'            => array(
			'title' => __( 'Name + title', 'nicknamerly-tools' ),
			'name'  => __( 'Name only', 'nicknamerly-tools' ),
		),
		'examples'         => array(
			array( 'Zaroth the Pyre-Maw', '', 'Fire · Zaroth (ZAR-oth) = "burning-fang"' ),
			array( 'Nyvak the Hail-Crown', '', 'Ice · Nyvak (NIV-ak) = "snow-scale"' ),
			array( 'Fulgyra, Terror of the Thunder Coast', '', 'Storm · Fulgyra (FULG-eer-ah) = "flash-wing"' ),
			array( 'Dunex the Stone-Horn', '', 'Earth · Dunex (DUN-eks) = "cave-maw"' ),
			array( 'Nocis the Gloom-Maw', '', 'Shadow · Nocis (NOK-iss) = "midnight-spirit"' ),
			array( 'Selmarex the Last Wyrm', '', 'Ancient · Selmarex (SEL-mar-eks) = "great-moon-maw"' ),
			array( 'Zarvor the Cinder-Claw', '', 'Fire · Zarvor (ZAR-vor) = "burning-devourer"' ),
			array( 'Borak the Glacier-Eye', '', 'Ice · Borak (BOR-ak) = "blizzard-scale"' ),
			array( 'Fulgae the Lightning-Horn', '', 'Storm · Fulgae (FULG-ay) = "flash-song"' ),
			array( 'Gornis the Mountain-Heart', '', 'Earth · Gornis (GORN-iss) = "granite-spirit"' ),
			array( 'Nyxrax the Shade-Claw', '', 'Shadow · Nyxrax (NIKS-raks) = "night-tyrant"' ),
			array( 'Nockadros the World-Eater', '', 'Ancient · Nockadros (NOK-kah-dros) = "endless-midnight-king"' ),
			array( 'Mango', '', 'Cute · bright orange and sunny' ),
			array( 'Peanut', '', 'Cute · small enough for a pocket' ),
			array( 'Kaelissa the Pyre-Horn', '', 'Fire · Kaelissa (KAYL-iss-ah) = "ember-queen"' ),
			array( 'Umbith the Dusk-Horn', '', 'Shadow · Umbith (UMB-ith) = "shadow-heart"' ),
			array( 'Borzenath the Sleeper Below', '', 'Ancient · Borzenath (BOR-zen-ath) = "elder-blizzard-breath"' ),
			array( 'Iskyra, Scourge of the Glacier Sea', '', 'Ice · Iskyra (ISK-eer-ah) = "ice-wing"' ),
			array( 'Fulgora the Lightning-Fang', '', 'Storm · Fulgora (FULG-or-ah) = "flash-crown"' ),
			array( 'Dunthor the Root-Fang', '', 'Earth · Dunthor (DUN-thor) = "cave-lord"' ),
		),
	)
);
