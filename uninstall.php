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
// WP_UNINSTALL_PLUGIN names only the first plugin of a bulk delete, so this copy is known by its folder.
// A copy deleted a moment ago can still be in the list, so its file is checked too.
foreach ( get_plugins() as $bpttb_file => $bpttb_data ) {
	if ( basename( __DIR__ ) === dirname( $bpttb_file ) || ! file_exists( WP_PLUGIN_DIR . '/' . $bpttb_file ) ) {
		continue;
	}
	if ( 'text-typing-pro/index.php' === $bpttb_file || 'text-typing' === ( $bpttb_data['TextDomain'] ?? '' ) ) {
		return;
	}
}

// Deletes this site's typing texts and settings, when its own setting says so.
// Not a named function: two copies deleted in one request would declare it twice.
$bpttb_uninstall_site = static function () {
	if ( ! get_option( 'bpttb_delete_data_on_uninstall', get_option( 'ttb_delete_data_on_uninstall', false ) ) ) {
		return false;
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

	return true;
};

$bpttb_cleaned = true;
if ( is_multisite() ) {
	foreach ( get_sites( array( 'fields' => 'ids', 'number' => 0 ) ) as $bpttb_site_id ) {
		switch_to_blog( $bpttb_site_id );
		$bpttb_cleaned = $bpttb_uninstall_site() && $bpttb_cleaned;
		restore_current_blog();
	}
} else {
	$bpttb_cleaned = $bpttb_uninstall_site();
}

// Who closed the sale notice of 2.2.6. Users belong to the whole network, so only when no site keeps its data.
if ( $bpttb_cleaned ) {
	delete_metadata( 'user', 0, 'bpl_bfcm2026_text_typing_dismissed', '', true );
}
