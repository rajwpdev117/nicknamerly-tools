<?php
/**
 * Permanent (301) redirects for wrong URLs that people or Google have found.
 * Only exact paths listed here are redirected; everything else is untouched.
 */

defined( 'ABSPATH' ) || exit;

add_action(
	'template_redirect',
	function () {
		if ( ! is_404() ) {
			return;
		}
		$map = array(
			// Linked from the "5 Discord Username Ideas" YouTube Short (found in GSC, 25 Dec 2026).
			'/discord-username-generator' => '/discord-usernames/',
		);
		$path = wp_parse_url( isset( $_SERVER['REQUEST_URI'] ) ? wp_unslash( $_SERVER['REQUEST_URI'] ) : '', PHP_URL_PATH );
		$path = untrailingslashit( strtolower( (string) $path ) );
		if ( isset( $map[ $path ] ) ) {
			wp_safe_redirect( home_url( $map[ $path ] ), 301, 'Nicknamerly Tools' );
			exit;
		}
	},
	1
);
