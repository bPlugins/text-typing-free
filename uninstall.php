<?php
/**
 * Uninstall handler for Text Typing - Block (Free).
 *
 * Cleans up plugin data when the plugin is deleted from the admin.
 * Only runs if the user has opted in via the dashboard "Delete data on uninstall" setting.
 *
 * @package TTB
 */

// Exit if not called by WordPress.
if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

$bpttb_is_delete_data = get_option( 'ttb_delete_data_on_uninstall', false );

if ( ! $bpttb_is_delete_data ) {
	return;
}

// The Pro plugin uses the same posts and options. Keep them while it is installed.
if ( file_exists( WP_PLUGIN_DIR . '/text-typing-pro/index.php' ) ) {
	return;
}

// 1. Delete all 'text-typing' custom post type posts and their meta/revisions.
$bpttb_post_ids = get_posts( array(
	'post_type'   => 'text-typing',
	'post_status' => 'any',
	'numberposts' => -1,
	'fields'      => 'ids',
) );

if ( ! empty( $bpttb_post_ids ) ) {
	foreach ( $bpttb_post_ids as $bpttb_post_id ) {
		wp_delete_post( $bpttb_post_id, true ); // Force delete (bypass trash).
	}
}

// 2. Delete plugin options.
$bpttb_options_to_delete = array(
	'ttb_delete_data_on_uninstall',
	'ttb_google_fonts',
	'ttbUtils',
	'ttb_review_state',
);

foreach ( $bpttb_options_to_delete as $bpttb_option ) {
	delete_option( $bpttb_option );
}
