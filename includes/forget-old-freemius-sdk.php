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

if ( is_admin() ) {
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
