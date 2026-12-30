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
if ( is_admin() && (int) get_option( 'bpttb_sdk_cleanup_done' ) < 2 ) {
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

/**
 * Freemius lite (2.2.6 and older) also left its own options. Remove this plugin's part. The
 * list goes as a whole, with the e-mail address and keys of the opt-in, when no other plugin
 * is in it. The site id (fs_lite_unique_id) stays, another plugin may still use it.
 */
function bpttb_free_forget_sdk_account() {
	// bpttb_schema is set after options.php has looked for these traces.
	if ( wp_doing_ajax() || (int) get_option( 'bpttb_schema' ) < 1 || (int) get_option( 'bpttb_sdk_cleanup_done' ) >= 2 ) {
		return;
	}
	delete_option( 'text-typing-redirect' );
	$accounts = get_option( 'fs_lite_accounts' );
	if ( is_array( $accounts ) ) {
		$kept = $accounts;
		foreach ( $kept as $key => $list ) {
			if ( is_array( $list ) ) {
				unset( $kept[ $key ]['text-typing'] );
			}
		}
		if ( empty( $kept['sites'] ) && empty( $kept['plugin_data'] ) && empty( $kept['admin_notices'] ) ) {
			delete_option( 'fs_lite_accounts' );
		} elseif ( $kept !== $accounts ) {
			update_option( 'fs_lite_accounts', $kept );
		}
	}
	update_option( 'bpttb_sdk_cleanup_done', 2, false );
}
// After options.php, which looks for traces of an older version first.
add_action( 'admin_init', 'bpttb_free_forget_sdk_account' );
