<?php
/**
 * Pirate name generator: [pirate_name_generator]
 */

defined( 'ABSPATH' ) || exit;

nknm_register_tool(
	'pirate',
	array(
		'shortcode'        => 'pirate_name_generator',
		'label'            => __( 'Generate Pirate Names', 'nicknamerly-tools' ),
		'variants'         => false,
		'rich'             => true,
		'name_input'       => true,
		'name_label'       => __( 'Your name (optional)', 'nicknamerly-tools' ),
		'name_placeholder' => __( 'e.g. Sam', 'nicknamerly-tools' ),
		'style_label'      => __( 'Pirate type', 'nicknamerly-tools' ),
		'styles'           => array(
			'random'  => __( 'Any pirate', 'nicknamerly-tools' ),
			'captain' => __( 'Captain', 'nicknamerly-tools' ),
			'mate'    => __( 'First mate', 'nicknamerly-tools' ),
			'crew'    => __( 'Crew', 'nicknamerly-tools' ),
			'funny'   => __( 'Funny', 'nicknamerly-tools' ),
			'ship'    => __( 'Ship names', 'nicknamerly-tools' ),
		),
		'genders_label'    => __( 'Gender', 'nicknamerly-tools' ),
		'genders'          => array(
			'any'    => __( 'Any', 'nicknamerly-tools' ),
			'female' => __( 'Female', 'nicknamerly-tools' ),
			'male'   => __( 'Male', 'nicknamerly-tools' ),
		),
		'examples'         => array(
			array( 'Captain Cannonball Rose Gale', '', 'Captain · Has the loudest voice on the ship' ),
			array( 'Tobias "Grin" Rook', '', 'First mate · Smiles while raising the black flag' ),
			array( 'Rusty Silas', '', 'Crew · The hook has seen better days' ),
			array( 'Crusty Cora', '', 'Funny · Has not changed socks since the last voyage' ),
			array( 'The Ragged Gull', '', 'Ship · A brig that has sails patched with stolen flags' ),
			array( 'Captain Powder', '', 'Captain · Handles the gunpowder and lights the fuse' ),
			array( 'Silas "Silverhand" Thorne', '', 'First mate · Wears a silver glove and never says why' ),
			array( 'Ruby "Gunner"', '', 'Crew · Can hit a ship from a mile away' ),
			array( 'Kelp-Breath Ken', '', 'Funny · Eats seaweed for breakfast' ),
			array( 'The Golden Tempest', '', 'Ship · A brig that hides its cannons behind painted shutters' ),
			array( 'Captain Smoke', '', 'Captain · Vanishes before the navy ever arrives' ),
			array( 'Clara "Shark" Cutter', '', 'First mate · Never lets go of a prize once it is spotted' ),
			array( 'Thomas Saltbeard', '', 'Crew · Beard so stiff with sea salt it crackles' ),
			array( 'Mumbling Mabel', '', 'Funny · Gives orders nobody can understand' ),
			array( 'The Silent Corsair', '', 'Ship · A schooner that was won in a game of dice' ),
			array( 'Captain Stinky Bess Dunmore', '', 'Captain · Has not had a bath since the last port' ),
			array( 'Gold-Tooth Bess', '', 'Crew · Wears a piece of the first treasure ever found' ),
			array( 'Lumpy Lou', '', 'Funny · Sleeps in a hammock full of coconuts' ),
			array( 'The Black Dagger', '', 'Ship · A brig that has sunk eleven ships and lost none' ),
			array( 'Hester "Ledger" Fletcher', '', 'First mate · Counts every coin twice' ),
		),
	)
);
