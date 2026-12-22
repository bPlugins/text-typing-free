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

$bpttb_is_delete_data = get_option( 'bpttb_delete_data_on_uninstall', null );
if ( null === $bpttb_is_delete_data ) {
	$bpttb_is_delete_data = get_option( 'ttb_delete_data_on_uninstall', false );
}

if ( ! $bpttb_is_delete_data ) {
	return;
}

// Pro uses the same posts and options, and so does a second copy of this plugin.
// Keep everything while another plugin with this text domain is installed, whatever its folder is called.
if ( ! function_exists( 'get_plugins' ) ) {
	require_once ABSPATH . 'wp-admin/includes/plugin.php';
}
foreach ( get_plugins() as $bpttb_file => $bpttb_data ) {
	if ( WP_UNINSTALL_PLUGIN !== $bpttb_file && in_array( $bpttb_data['TextDomain'] ?? '', array( 'text-typing' ), true ) ) {
		return;
	}
}

// 1. Delete all 'text-typing' custom post type posts and their meta/revisions.
$bpttb_post_ids = get_posts( array(
	'post_type'   => 'text-typing',
	// 'any' alone leaves out trashed and auto-draft posts.
	'post_status' => array_values( get_post_stati() ),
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
	'bpttb_delete_data_on_uninstall',
	'bpttb_google_fonts',
	'bpttb_disabled_blocks',
	'bpttb_review_state',
	'bpttb_activation_redirect',
	'bpttb_redirected_once',
	'bpttb_schema',
	'bpttb_sdk_cleanup_done',
	// Names used before the bpttb_ prefix.
	'ttb_delete_data_on_uninstall',
	'ttb_google_fonts',
	'ttbDisabledBlocks',
	'ttbUtils',
	'text-typing-redirect',
	'ttb_review_state',
	'ttb_activation_redirect',
	'ttb_redirected_once',
);

foreach ( $bpttb_options_to_delete as $bpttb_option ) {
	delete_option( $bpttb_option );
}
