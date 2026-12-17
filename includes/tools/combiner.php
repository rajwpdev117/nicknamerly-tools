<?php
/**
 * Name combiner: [name_combiner]
 * Blends 2 or 3 names and shows where each one was cut. Reuses the ship name
 * generator's blend rules and example pairs.
 */

defined( 'ABSPATH' ) || exit;

nknm_register_tool(
	'combiner',
	array(
		'shortcode'         => 'name_combiner',
		'label'             => __( 'Combine Names', 'nicknamerly-tools' ),
		'variants'          => false,
		'rich'              => true,
		'data'              => 'ship',
		'uses'              => array( 'ship' ),
		'name_input'        => true,
		'name_label'        => __( 'First name', 'nicknamerly-tools' ),
		'name_placeholder'  => __( 'e.g. Jessica', 'nicknamerly-tools' ),
		'name2_label'       => __( 'Second name', 'nicknamerly-tools' ),
		'name2_placeholder' => __( 'e.g. Michael', 'nicknamerly-tools' ),
		'name3_label'       => __( 'Third name (optional)', 'nicknamerly-tools' ),
		'name3_placeholder' => __( 'e.g. Ava', 'nicknamerly-tools' ),
		'style_label'       => __( 'How to combine', 'nicknamerly-tools' ),
		'styles'            => array(
			'blend'   => __( 'Best blends', 'nicknamerly-tools' ),
			'overlap' => __( 'Shared letters', 'nicknamerly-tools' ),
			'short'   => __( 'Short', 'nicknamerly-tools' ),
		),
		'extra_label'       => __( 'Made for', 'nicknamerly-tools' ),
		'extra'             => array(
			''         => __( 'Anything', 'nicknamerly-tools' ),
			'pet'      => __( 'A pet (7 letters or fewer)', 'nicknamerly-tools' ),
			'brand'    => __( 'A business or brand (5 to 9 letters)', 'nicknamerly-tools' ),
			'username' => __( 'A username (lowercase)', 'nicknamerly-tools' ),
		),
		'examples'          => array(
			array( 'Noren', '', 'Nor + en · from Nora + Ben' ),
			array( 'Avucas', '', 'Av + ucas · from Ava + Lucas' ),
			array( 'Zoeden', '', 'Zoe + den · from Zoe + Aiden' ),
			array( 'Haratt', '', 'Har + att · from Harper + Wyatt' ),
			array( 'Masoe', '', 'Mas + oe · from Mason + Chloe' ),
			array( 'Meyler', '', 'Me + yler · from Megan + Tyler' ),
			array( 'Racam', '', 'Rac + am · from Rachel + Adam' ),
			array( 'Layhan', '', 'Lay + han · from Layla + Nathan' ),
			array( 'Cannah', '', 'Ca + nnah · from Caleb + Hannah' ),
			array( 'Etia', '', 'Et + ia · from Ethan + Mia' ),
			array( 'Liwen', '', 'Li + wen · from Lily + Owen' ),
			array( 'Aidoe', '', 'Aid + oe · from Aiden + Zoe' ),
			array( 'Lima', '', 'Li + ma · from Liam + Emma' ),
			array( 'Jesichael', '', 'Jes + ichael · from Jessica + Michael' ),
			array( 'Adachel', '', 'Ad + achel · from Adam + Rachel' ),
			array( 'Dalie', '', 'Da + lie · from Daniel + Natalie' ),
			array( 'Datalie', '', 'Da + talie · from Daniel + Natalie' ),
			array( 'Ruback', '', 'Rub + ack · from Ruby + Jack' ),
			array( 'Mayaleo', '', 'Maya + leo · from Maya + Leo' ),
			array( 'Emiam', '', 'Em + iam · from Emma + Liam' ),
		),
	)
);
