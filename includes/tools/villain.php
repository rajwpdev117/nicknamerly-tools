<?php
/**
 * Villain name generator: [villain_name_generator]
 */

defined( 'ABSPATH' ) || exit;

nknm_register_tool(
	'villain',
	array(
		'shortcode'        => 'villain_name_generator',
		'label'            => __( 'Generate Villain Names', 'nicknamerly-tools' ),
		'variants'         => false,
		'rich'             => true,
		'name_input'       => true,
		'name_label'       => __( 'Your name or a word (optional)', 'nicknamerly-tools' ),
		'name_placeholder' => __( 'e.g. Storm', 'nicknamerly-tools' ),
		'style_label'      => __( 'Villain type', 'nicknamerly-tools' ),
		'styles'           => array(
			'random'     => __( 'Any villain', 'nicknamerly-tools' ),
			'mastermind' => __( 'Mastermind', 'nicknamerly-tools' ),
			'darklord'   => __( 'Dark lord', 'nicknamerly-tools' ),
			'brute'      => __( 'Brute', 'nicknamerly-tools' ),
			'trickster'  => __( 'Trickster', 'nicknamerly-tools' ),
			'crimeboss'  => __( 'Crime boss', 'nicknamerly-tools' ),
			'super'      => __( 'Supervillain', 'nicknamerly-tools' ),
		),
		'genders_label'    => __( 'Gender', 'nicknamerly-tools' ),
		'genders'          => array(
			'any'    => __( 'Any', 'nicknamerly-tools' ),
			'female' => __( 'Female', 'nicknamerly-tools' ),
			'male'   => __( 'Male', 'nicknamerly-tools' ),
		),
		'examples'         => array(
			array( 'Doctor Vexley', '', 'Mastermind · Plans ten moves ahead and never raises their voice' ),
			array( 'Malgath the Undying', '', 'Dark lord · Rose from a grave no one remembers digging' ),
			array( 'Ironjaw', '', 'Brute · Settles every argument the short way' ),
			array( 'Madame Jinx', '', 'Trickster · Leaves a playing card at every scene' ),
			array( 'Silas "Velvet" Crane', '', 'Crime boss · Never touches the money and never gets caught' ),
			array( 'Baron Havoc', '', 'Supervillain · Blames the hero for the accident that changed them' ),
			array( 'The Watchmaker', '', 'Mastermind · Has a backup plan for the backup plan' ),
			array( 'Lady Zarissa', '', 'Dark lord · Bargained with something older than the gods' ),
			array( 'The Bulldozer', '', 'Brute · The one the mastermind sends when talking fails' ),
			array( 'The Grinning Magpie', '', 'Trickster · Steals things just to prove they can' ),
			array( 'The Velvet Glove', '', 'Crime boss · Pays everyone well, which is what scares them' ),
			array( 'Toxic Wraith', '', 'Supervillain · Turned a failed experiment into a weapon' ),
			array( 'Celeste Ashcroft, the Curator', '', 'Mastermind · Keeps a file on everyone who has ever said no' ),
			array( 'Kelrax, Lord of Ash', '', 'Dark lord · Their armies march only at night' ),
			array( 'Helga the Unbroken', '', 'Brute · Has never lost a fight and never started one fair' ),
			array( 'Mister Tock', '', 'Trickster · Never tells the same lie twice' ),
			array( 'The Dockside Queen', '', 'Crime boss · Owns half the docks and all of the judges' ),
			array( 'Countess Blight', '', 'Supervillain · Believes they are the real hero of the story' ),
			array( 'The Sunless Emperor', '', 'Dark lord · Wants the throne that was promised and then taken' ),
			array( 'Plague Sovereign', '', 'Supervillain · Holds the city hostage once a year, like clockwork' ),
		),
	)
);
