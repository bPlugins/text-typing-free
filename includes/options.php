<?php
/**
 * Plugin settings.
 *
 * Older versions saved them under ttb_ names. They now use bpttb_ names.
 * The old values are copied once and still read as a fallback, so no one loses a choice.
 * Saves also go to the old name, because the Pro plugin still reads it.
 *
 * @package TTB
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * New setting name => old setting name.
 *
 * @return string[]
 */
function bpttb_free_option_map() {
	return array(
		'bpttb_delete_data_on_uninstall' => 'ttb_delete_data_on_uninstall',
		'bpttb_google_fonts'             => 'ttb_google_fonts',
		'bpttb_disabled_blocks'          => 'ttbDisabledBlocks',
		'bpttb_review_state'             => 'ttb_review_state',
		'bpttb_redirected_once'          => 'ttb_redirected_once',
	);
}

/**
 * Read a setting: the new name first, then the old one.
 *
 * @param string $name    New setting name.
 * @param mixed  $default Value when neither is saved.
 * @return mixed
 */
function bpttb_free_get_option( $name, $default = false ) {
	$value = get_option( $name, null );
	if ( null !== $value ) {
		return $value;
	}
	$map = bpttb_free_option_map();
	return isset( $map[ $name ] ) ? get_option( $map[ $name ], $default ) : $default;
}

/**
 * Save a setting under the new name and the old one.
 *
 * @param string $name  New setting name.
 * @param mixed  $value Value to save.
 */
function bpttb_free_update_option( $name, $value ) {
	update_option( $name, $value );
	$map = bpttb_free_option_map();
	if ( isset( $map[ $name ] ) ) {
		update_option( $map[ $name ], $value );
	}
}

/**
 * Copy old values to the new names, once. A new value is never overwritten.
 */
function bpttb_free_copy_old_options() {
	if ( (int) get_option( 'bpttb_schema', 0 ) >= 1 ) {
		return;
	}
	foreach ( bpttb_free_option_map() as $new => $old ) {
		$value = get_option( $old, null );
		if ( null !== $value && null === get_option( $new, null ) ) {
			update_option( $new, $value, false );
		}
	}
	update_option( 'bpttb_schema', 1, false );
}
add_action( 'admin_init', 'bpttb_free_copy_old_options' );
