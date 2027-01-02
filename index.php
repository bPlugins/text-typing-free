<?php
/**
 * Plugin Name: Text Typing – grab attention with animated typing headlines
 * Plugin URI: https://bplugins.com/
 * Description: Adds an animated typing effect to headings and text.
 * Version: 2.2.8
 * Requires at least: 6.5
 * Requires PHP: 7.4
 * Author: bPlugins
 * Author URI: https://bplugins.com/
 * License: GPLv3 or later
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: text-typing
 */

// ABS PATH
if ( !defined( 'ABSPATH' ) ) { 
	exit; 
}

// Do nothing while the Pro plugin or the normal copy of this plugin is active, and switch this one off.
$bpttb_pro_active = ( static function ( $self ) {
	$pro     = array_diff( array( 'text-typing-pro/index.php', 'text-typing/index.php' ), array( $self ) );
	// A Pro folder deleted by hand stays in the list of active plugins.
	$pro     = array_filter( $pro, static function ( $file ) {
		return file_exists( WP_PLUGIN_DIR . '/' . $file );
	} );
	$network = is_multisite() ? array_keys( (array) get_site_option( 'active_sitewide_plugins', array() ) ) : array();
	if ( array_intersect( $pro, $network ) ) {
		return 'off';
	}
	if ( array_intersect( $pro, (array) get_option( 'active_plugins', array() ) ) ) {
		// On for the whole network: stay out of the way here, the other sites still need it.
		return in_array( $self, $network, true ) ? 'skip' : 'off';
	}
	return '';
} )( plugin_basename( __FILE__ ) );

if ( 'skip' === $bpttb_pro_active ) {
	return;
}

if ( 'off' === $bpttb_pro_active ) {
	// Switched on a moment ago: remember it, so the page after WordPress's redirect can say so.
	add_action( 'activated_plugin', static function ( $plugin ) {
		if ( plugin_basename( __FILE__ ) === $plugin ) {
			set_transient( 'bpttb_just_activated', 1, MINUTE_IN_SECONDS );
		}
	} );

	$bpttb_just_activated = false;
	add_action( 'admin_init', static function () use ( &$bpttb_just_activated ) {
		// Wait for a real admin page, a background request would use up the notice.
		if ( wp_doing_ajax() ) {
			return;
		}
		// Only then would WordPress say "Plugin activated." for a plugin that switches itself off.
		if ( get_transient( 'bpttb_just_activated' ) ) {
			delete_transient( 'bpttb_just_activated' );
			$bpttb_just_activated = true;
			unset( $_GET['activate'] );
		}
		deactivate_plugins( plugin_basename( __FILE__ ), true );
	} );

	// Says why the plugin is not active. Shown once, on the request that switches it off.
	add_action( 'admin_notices', static function () use ( &$bpttb_just_activated ) {
		if ( ! current_user_can( 'activate_plugins' ) ) {
			return;
		}
		$message = $bpttb_just_activated
			? __( 'Text Typing was not activated because Text Typing Pro or another copy of Text Typing is active. Your typing blocks and shortcodes keep working.', 'text-typing' )
			: __( 'Text Typing was turned off because Text Typing Pro or another copy of Text Typing is active. Your typing blocks and shortcodes keep working.', 'text-typing' );
		echo '<div class="notice notice-warning is-dismissible"><p>' . esc_html( $message ) . '</p></div>';
	} );
	return;
}

// Another copy of this plugin is already running.
if ( defined( 'BPTTB_PLUGIN_VERSION' ) ) {
	return;
}

// Constant
define( 'BPTTB_PLUGIN_VERSION', '2.2.8' );
define( 'BPTTB_DIR_URL', plugin_dir_url( __FILE__ ) );
define( 'BPTTB_DIR_PATH', plugin_dir_path( __FILE__ ) );

require_once BPTTB_DIR_PATH . 'includes/options.php';
require_once BPTTB_DIR_PATH . 'includes/rest-controller.php';
require_once BPTTB_DIR_PATH . 'includes/forget-old-freemius-sdk.php';
require_once BPTTB_DIR_PATH . 'includes/static-text.php';
require_once __DIR__ . '/includes/plugin-links.php';
require_once __DIR__ . '/includes/block-category.php';

// Ready-made sections for the inserter.
require_once BPTTB_DIR_PATH . 'includes/patterns.php';

// One polite, dismissible review request (admins only, after a week).
require_once BPTTB_DIR_PATH . 'includes/review-notice.php';

// "Upgrade" submenu with the Plans and Pricing page.
require_once BPTTB_DIR_PATH . 'includes/Pricing.php';
new BPTTB\Pricing();

require_once BPTTB_DIR_PATH . 'includes/class-free-plugin.php';
