<?php
/**
 * Older versions listed this plugin's bundled SDK in the fs_active_plugins option.
 * The SDK is gone now, so another Freemius plugin that still picks that path as the
 * newest SDK would stop with a fatal error. Remove the old entry once, in the admin.
 *
 * @package TTB
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Runs once, then this option stops every later admin request from touching the database.
if ( is_admin() && ! get_option( 'bpttb_sdk_cleanup_done' ) ) {
	global $fs_active_plugins;
	$bpttb_sdk_path = plugin_basename( BPTTB_DIR_PATH . 'freemius-lite' );
	$bpttb_fs       = is_object( $fs_active_plugins ) ? $fs_active_plugins : get_option( 'fs_active_plugins' );
	if ( is_object( $bpttb_fs ) && isset( $bpttb_fs->plugins[ $bpttb_sdk_path ] ) ) {
		unset( $bpttb_fs->plugins[ $bpttb_sdk_path ] );
		if ( isset( $bpttb_fs->newest->sdk_path ) && $bpttb_sdk_path === $bpttb_fs->newest->sdk_path ) {
			unset( $bpttb_fs->newest );
		}
		update_option( 'fs_active_plugins', $bpttb_fs );
	}
	unset( $bpttb_sdk_path, $bpttb_fs );
}

// Freemius lite (2.2.6 and older) also left its own options. Remove this plugin's
// part only; the shared account list goes when no other plugin has data in it. The site id
// (fs_lite_unique_id) stays, because another plugin with the old SDK may still use it.
if ( is_admin() && ! get_option( 'bpttb_sdk_cleanup_done' ) ) {
	delete_option( 'text-typing-redirect' );
	$bpttb_accounts = get_option( 'fs_lite_accounts' );
	if ( is_array( $bpttb_accounts ) ) {
		$bpttb_changed = false;
		foreach ( $bpttb_accounts as $bpttb_key => $bpttb_list ) {
			if ( is_array( $bpttb_list ) && array_key_exists( 'text-typing', $bpttb_list ) ) {
				unset( $bpttb_accounts[ $bpttb_key ]['text-typing'] );
				$bpttb_changed = true;
			}
		}
		if ( $bpttb_changed ) {
			if ( array_filter( $bpttb_accounts ) ) {
				update_option( 'fs_lite_accounts', $bpttb_accounts );
			} else {
				delete_option( 'fs_lite_accounts' );
			}
		}
	}
	unset( $bpttb_accounts, $bpttb_changed, $bpttb_key, $bpttb_list );
	update_option( 'bpttb_sdk_cleanup_done', 1, false );
}
