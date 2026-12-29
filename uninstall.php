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

// Pro uses the same posts and options, and so does a second copy of this plugin.
// Keep everything while Pro or another plugin with this text domain is installed.
if ( ! function_exists( 'get_plugins' ) ) {
	require_once ABSPATH . 'wp-admin/includes/plugin.php';
}
foreach ( get_plugins() as $bpttb_file => $bpttb_data ) {
	if ( WP_UNINSTALL_PLUGIN !== $bpttb_file && ( 'text-typing-pro/index.php' === $bpttb_file || 'text-typing' === ( $bpttb_data['TextDomain'] ?? '' ) ) ) {
		return;
	}
}

/**
 * Delete this site's typing texts and settings, when its own setting says so.
 */
function bpttb_free_uninstall_site() {
	if ( ! get_option( 'bpttb_delete_data_on_uninstall', get_option( 'ttb_delete_data_on_uninstall', false ) ) ) {
		return;
	}

	$post_ids = get_posts( array(
		'post_type'   => 'text-typing',
		// 'any' alone leaves out trashed and auto-draft posts.
		'post_status' => array_values( get_post_stati() ),
		'numberposts' => -1,
		'fields'      => 'ids',
	) );
	foreach ( $post_ids as $post_id ) {
		wp_delete_post( $post_id, true ); // Force delete (bypass trash).
	}

	$options = array(
		'bpttb_delete_data_on_uninstall',
		'bpttb_google_fonts',
		'bpttb_review_state',
		'bpttb_activation_redirect',
		'bpttb_redirected_once',
		'bpttb_schema',
		'bpttb_sdk_cleanup_done',
		'bpttb_own_class_names',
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
	foreach ( $options as $option ) {
		delete_option( $option );
	}

	// Who closed the sale notice of 2.2.6.
	delete_metadata( 'user', 0, 'bpl_bfcm2026_text_typing_dismissed', '', true );
}

if ( is_multisite() ) {
	foreach ( get_sites( array( 'fields' => 'ids', 'number' => 0 ) ) as $bpttb_site_id ) {
		switch_to_blog( $bpttb_site_id );
		bpttb_free_uninstall_site();
		restore_current_blog();
	}
} else {
	bpttb_free_uninstall_site();
}
