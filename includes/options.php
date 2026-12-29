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
 * Has this site never had an older version? Any trace of one, or of a typing block, means no.
 *
 * @return bool
 */
function bpttb_free_is_new_site() {
	$old_names = array_merge(
		array_values( bpttb_free_option_map() ),
		array( 'ttbDisabledBlocks', 'ttbUtils', 'ttb_activation_redirect', 'text-typing-redirect' )
	);
	foreach ( $old_names as $name ) {
		if ( null !== get_option( $name, null ) ) {
			return false;
		}
	}

	// The accounts of the old SDK, and blocks placed in a widget area.
	foreach ( array( 'fs_lite_accounts', 'fs_accounts', 'widget_block' ) as $name ) {
		if ( false !== strpos( (string) maybe_serialize( get_option( $name, '' ) ), 'text-typing' ) ) {
			return false;
		}
	}

	return ! get_posts( array(
		's'           => 'ttb/text-typing',
		'post_type'   => array_values( get_post_types() ),
		'post_status' => array_values( get_post_stati() ),
		'numberposts' => 1,
		'fields'      => 'ids',
	) );
}

/**
 * Copy old values to the new names, once. A new value is never overwritten.
 */
function bpttb_free_copy_old_options() {
	// Not on requests of visitors: they cannot see every post the check below looks for.
	if ( wp_doing_ajax() || ! is_user_logged_in() || (int) get_option( 'bpttb_schema', 0 ) >= 1 ) {
		return;
	}
	// The class names of older versions are printed only where someone's CSS may use them.
	if ( bpttb_free_is_new_site() ) {
		update_option( 'bpttb_own_class_names', 1 );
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
