<?php
/**
 * Plugin Name: Text Typing - Block
 * Plugin URI: https://bplugins.com/
 * Description: Make your text in amazing typing effect.
 * Version: 2.2.6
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

// Do nothing while the Pro plugin is active, and switch this one off.
$bpttb_pro_active = ( static function ( $self ) {
	$pro    = array_diff( array( 'text-typing-pro/index.php', 'text-typing/index.php' ), array( $self ) );
	$active = (array) get_option( 'active_plugins', array() );
	if ( is_multisite() ) {
		$active = array_merge( $active, array_keys( (array) get_site_option( 'active_sitewide_plugins', array() ) ) );
	}
	return (bool) array_intersect( $pro, $active );
} )( plugin_basename( __FILE__ ) );

if ( $bpttb_pro_active ) {
	// Switched on a moment ago: remember it, so the page after WordPress's redirect can say so.
	add_action( 'activated_plugin', static function ( $plugin ) {
		if ( plugin_basename( __FILE__ ) === $plugin ) {
			set_transient( 'bpttb_just_activated', 1, MINUTE_IN_SECONDS );
		}
	} );

	$bpttb_just_activated = false;
	add_action( 'admin_init', static function () use ( &$bpttb_just_activated ) {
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
			? __( 'Text Typing - Block was not activated because its Pro version is active and already includes all of its features.', 'text-typing' )
			: __( 'Text Typing - Block was turned off because its Pro version is active and already includes all of its features.', 'text-typing' );
		echo '<div class="notice notice-warning is-dismissible"><p>' . esc_html( $message ) . '</p></div>';
	} );
	return;
}

// Constant
define( 'BPTTB_PLUGIN_VERSION', '2.2.6' );
define( 'BPTTB_DIR_URL', plugin_dir_url( __FILE__ ) );
define( 'BPTTB_DIR_PATH', plugin_dir_path( __FILE__ ) );

// Clears this plugin's old entry from the fs_active_plugins option.
require_once BPTTB_DIR_PATH . 'includes/options.php';
require_once BPTTB_DIR_PATH . 'includes/forget-old-freemius-sdk.php';
require_once __DIR__ . '/includes/plugin-links.php';
require_once __DIR__ . '/includes/block-category.php';

// Ready-made sections for the inserter.
require_once BPTTB_DIR_PATH . 'includes/patterns.php';

// One polite, dismissible review request (admins only, after a week).
require_once BPTTB_DIR_PATH . 'includes/review-notice.php';

// "Upgrade" submenu with the Plans and Pricing page.
require_once BPTTB_DIR_PATH . 'includes/Pricing.php';
new BPTTB\Pricing();

// Static text printed inside the block, so it shows without JavaScript.
function bpttb_free_static_text( $attributes ) {
	$allowed = array();
	foreach ( array( 'b', 'strong', 'i', 'em', 'u', 's', 'strike', 'del', 'mark', 'small', 'sub', 'sup', 'br', 'span' ) as $tag ) {
		$allowed[ $tag ] = array();
	}
	$lines = isset( $attributes['typingContents'] ) && is_array( $attributes['typingContents'] ) ? $attributes['typingContents'] : array();
	$first = isset( $lines[0]['text'] ) && is_string( $lines[0]['text'] ) ? $lines[0]['text'] : '';
	$parts = array(
		isset( $attributes['prefixText'] ) && is_string( $attributes['prefixText'] ) ? $attributes['prefixText'] : '',
		$first,
		isset( $attributes['suffixText'] ) && is_string( $attributes['suffixText'] ) ? $attributes['suffixText'] : '',
	);
	$parts = array_filter( array_map( 'trim', $parts ), 'strlen' );
	return wp_kses( implode( ' ', $parts ), $allowed );
}


function bpttb_free_json_attr( $data ) {
	return htmlspecialchars( (string) wp_json_encode( $data ), ENT_QUOTES, 'UTF-8', true );
}


class BPTTB_Free_Plugin {
	function __construct(){
		add_action( 'enqueue_block_assets', [$this, 'enqueueBlockAssets'] );
		add_action( 'init', [$this, 'onInit'] );

		// sub menu function hooks
		add_action('admin_menu', [$this, 'addSubmenu']);
		add_action('admin_head', [$this, 'highlightHelpDemoMenu']);
		add_action('admin_enqueue_scripts', [$this, 'adminEnqueueScripts']);

		// dashboard settings: delete data on uninstall
		add_action('wp_ajax_bpttbSaveUninstallOption', [$this, 'ttbSaveUninstallOption']);

		// dashboard settings: Google Fonts opt-in
		add_action('wp_ajax_bpttbSaveGoogleFonts', [$this, 'ttbSaveGoogleFonts']);

		// dashboard Blocks page: enable/disable individual blocks
		add_action('wp_ajax_bpttbDisabledBlocks', [$this, 'ttbDisabledBlocks']);

		// Post Type function hooks 
		add_action('init', array($this, 'ttb_text_typing_post_type'));

		// shortcode type function hooks 
		add_shortcode('bpttb_text_typing', [$this, 'ttb_shortcode_handler']);
		// Old tag, kept so existing pages keep working.
		if ( ! shortcode_exists( 'text-typing' ) ) {
			add_shortcode('text-typing', [$this, 'ttb_shortcode_handler']);
		}

		//manage column 
		add_filter('manage_text-typing_posts_columns', [$this, 'textTypingManageColumns'], 10);

		// Custom manage column
		add_action('manage_text-typing_posts_custom_column', [$this, 'textTypingManageCustomColumns'], 10, 2);

		// Redirect to the Help & Demo page on first activation.
		register_activation_hook( __FILE__, [ $this, 'onActivation' ] );
		add_action( 'admin_init', [ $this, 'maybeRedirectAfterActivation' ] );
	}

	/**
	 * Set a flag so we know a redirect is needed on the next admin page load.
	 */
	function onActivation( $network_wide = false ) {
		// Only the first single-site activation redirects.
		if ( $network_wide || ( defined( 'WP_CLI' ) && WP_CLI ) || bpttb_free_get_option( 'bpttb_redirected_once' ) ) {
			return;
		}
		update_option( 'bpttb_activation_redirect', true );
	}

	/**
	 * Redirect to the Help & Demos dashboard page once after activation.
	 */
	function maybeRedirectAfterActivation() {
		if ( ! get_option( 'bpttb_activation_redirect', false ) ) {
			return;
		}

		// Wait for a real admin page load, so a background request cannot use up the redirect.
		if ( wp_doing_ajax() || ! current_user_can( 'manage_options' ) || is_network_admin() ) {
			return;
		}

		delete_option( 'bpttb_activation_redirect' );
		update_option( 'bpttb_redirected_once', true );

		// Don't redirect on bulk activate or WP-CLI.
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended
		$activate_multi = isset( $_GET['activate-multi'] ) ? sanitize_text_field( wp_unslash( $_GET['activate-multi'] ) ) : '';
		if ( ( defined( 'WP_CLI' ) && WP_CLI ) || ! empty( $activate_multi ) ) {
			return;
		}

		wp_safe_redirect( admin_url( 'edit.php?post_type=text-typing&page=ttb_demo_page' ) );
		exit;
	}

	//manage column
	function textTypingManageColumns($defaults)
	{
		unset($defaults['date']);
		$defaults['shortcode'] = __( 'ShortCode', 'text-typing' );
		$defaults['date'] = __( 'Date', 'text-typing' );
		return $defaults;
	}

	// custom manage column
	function textTypingManageCustomColumns($column_name, $post_ID)
	{
		if ($column_name == 'shortcode') {
			echo '<div class="bpttb-admin-shortcode" id="bpttb-admin-shortcode-' . esc_attr($post_ID) . '">
		 <input value="[bpttb_text_typing id=' . esc_attr($post_ID) . ']" onclick="bpttbCopyShortcode(\'' . esc_attr($post_ID) . '\')" readonly>
		 <span class="bpttb-tooltip">' . esc_html__( 'Copy To Clipboard', 'text-typing' ) . '</span>
	 </div>';
		}
	}

	public function ttb_shortcode_handler($atts) {
			$post_id = isset($atts['id']) ? absint($atts['id']) : 0;
			if (!$post_id) {
				return '';
			}
			$post = get_post($post_id);
			if (!$post || 'text-typing' !== $post->post_type || 'publish' !== $post->post_status || post_password_required($post)) {
				return '';
			}
			return $this->displayContent($post);
		}

		public function displayContent($post) {
			$blocks = parse_blocks($post->post_content);
			$block = null;
			foreach ($blocks as $item) {
				if (isset($item['blockName']) && 'ttb/text-typing' === $item['blockName']) {
					$block = $item;
					break;
				}
			}
			if (!$block) {
				return '';
			}

			// The block's render.php already escapes all dynamic data (esc_attr).
			// Restrict the returned markup to the wrapper div + the data attribute
			// the front-end script reads, so shortcode output is explicitly escaped.
			$allowed_html = array(
				'div' => array(
					'class'           => true,
					'id'              => true,
					'style'           => true,
					'data-attributes' => true,
				),
			);
			foreach ( array( 'b', 'strong', 'i', 'em', 'u', 's', 'strike', 'del', 'mark', 'small', 'sub', 'sup', 'br', 'span' ) as $tag ) {
				$allowed_html[ $tag ] = array();
			}

			return wp_kses( render_block( $block ), $allowed_html );
		}

		// Custom Post Type function calls
		function ttb_text_typing_post_type()
		{

			$menuIcon = '<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" height="3em" width="3em" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 4v3h5v12h3V7h5V4h-13zm19 5h-9v3h3v7h3v-7h3V9z"></path></svg>';

			register_post_type(
				'text-typing',
				array(
					'label' => __( 'Text Typing', 'text-typing' ),
					'labels' => [
						'name' => __( 'Text Typing', 'text-typing' ),
						'singular_name' => __( 'Text Typing', 'text-typing' ),
						'menu_name' => __( 'Text Typing', 'text-typing' ),
						'all_items' => __( 'ShortCode Generator', 'text-typing' ),
						'add_new' => __( 'Add New ShortCode', 'text-typing' ),
						'add_new_item' => __( 'Add New ShortCode', 'text-typing' ),
						'edit_item' => __( 'Edit Animated', 'text-typing' ),
						'not_found' => __( 'There is no please add one', 'text-typing' ),
						'item_published' => __( 'Published', 'text-typing' ),
						'item_updated' => __( 'Updated', 'text-typing' )
					],
					'public' => false,
					'show_ui' => true,
					'show_in_rest' => true,
					'menu_icon' =>  'data:image/svg+xml;base64,' . base64_encode($menuIcon),
					'template' => [['ttb/text-typing']],
				)
			);
		}

		// Save the "delete data on uninstall" preference from the dashboard Settings page.
		function ttbSaveUninstallOption() {
			$nonce = isset( $_POST['nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['nonce'] ) ) : null;
			if ( ! wp_verify_nonce( $nonce, 'bpttb_uninstall' ) ) {
				wp_send_json_error( [ 'message' => __( 'Invalid security token.', 'text-typing' ) ] );
			}

			if ( ! current_user_can( 'manage_options' ) ) {
				wp_send_json_error( [ 'message' => __( 'You do not have permission to perform this action.', 'text-typing' ) ] );
			}

			$enabled = isset( $_POST['enabled'] ) && ( 'true' === $_POST['enabled'] || true === $_POST['enabled'] || 1 == $_POST['enabled'] );
			bpttb_free_update_option( 'bpttb_delete_data_on_uninstall', $enabled );

			wp_send_json_success( [
				'enabled' => $enabled,
				'message' => __( 'Setting saved successfully.', 'text-typing' ),
			] );
		}

		// Google Fonts stay off until the site owner turns them on in the dashboard Settings page.
		function ttbSaveGoogleFonts() {
			$nonce = isset( $_POST['nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['nonce'] ) ) : '';
			if ( ! wp_verify_nonce( $nonce, 'bpttb_google_fonts' ) ) {
				wp_send_json_error( [ 'message' => __( 'Invalid security token.', 'text-typing' ) ], 403 );
			}

			if ( ! current_user_can( 'manage_options' ) ) {
				wp_send_json_error( [ 'message' => __( 'You do not have permission to perform this action.', 'text-typing' ) ], 403 );
			}

			$enabled = isset( $_POST['enabled'] ) && 'true' === sanitize_text_field( wp_unslash( $_POST['enabled'] ) );
			bpttb_free_update_option( 'bpttb_google_fonts', $enabled );

			wp_send_json_success( [ 'enabled' => $enabled ] );
		}

		// Script that tells the block (editor and frontend) that Google Fonts may be loaded.
		public static function googleFontsFlag() {
			return bpttb_free_get_option( 'bpttb_google_fonts', false ) ? 'window.bpttbGoogleFonts=true;' : '';
		}

		// Persist the dashboard Blocks page enable/disable toggles.
		function ttbDisabledBlocks() {
			$nonce = isset( $_POST['_wpnonce'] ) ? sanitize_text_field( wp_unslash( $_POST['_wpnonce'] ) ) : '';
			if ( ! wp_verify_nonce( $nonce, 'bpttb_disabled_blocks' ) ) {
				wp_send_json_error( [ 'message' => __( 'Invalid security token.', 'text-typing' ) ], 403 );
			}

			if ( ! current_user_can( 'manage_options' ) ) {
				wp_send_json_error( [ 'message' => __( 'You do not have permission to perform this action.', 'text-typing' ) ], 403 );
			}

			// phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- decoded JSON, each element sanitized below.
			$raw  = isset( $_POST['data'] ) ? wp_unslash( $_POST['data'] ) : '';
			$data = is_string( $raw ) ? json_decode( $raw, true ) : null;

			if ( is_array( $data ) ) {
				$data = array_values( array_map( 'sanitize_text_field', $data ) );
				bpttb_free_update_option( 'bpttb_disabled_blocks', $data );
				wp_send_json_success( $data );
			}

			wp_send_json_success( bpttb_free_get_option( 'bpttb_disabled_blocks', [] ) );
		}

	function enqueueBlockAssets(){
		wp_register_script( 'typedJS', BPTTB_DIR_URL . 'public/js/typed.min.js', [], '2.0.12', true );
	}

	function onInit() {
		$block = register_block_type( __DIR__ . '/build' );
		$flag  = self::googleFontsFlag();
		if ( $block ) {
			// The editor also gets where the setting is, for the note in the Typography control.
			$editor = $flag;
			if ( current_user_can( 'manage_options' ) ) {
				$editor .= 'window.bpttbGoogleFontsUrl=' . wp_json_encode( admin_url( 'edit.php?post_type=text-typing&page=ttb_demo_page#/settings' ) ) . ';';
			}

			// Only editor screens and pages that load the block scripts get these.
			foreach ( array( array( $block->editor_script_handles, $editor ), array( $block->view_script_handles, $flag ) ) as list( $handles, $script ) ) {
				if ( ! empty( $handles[0] ) && $script ) {
					wp_add_inline_script( $handles[0], $script, 'before' );
				}
			}
		}
	}

	/**
	 * Color the "Help & Demos" submenu link so it stands out in the sidebar, the same
	 * treatment Image Gallery and Testimonials Block give theirs. One inline <style>
	 * since the sidebar persists across every admin screen.
	 */
	function highlightHelpDemoMenu() { ?>
		<style>
			#adminmenu a[href$="page=ttb_demo_page"],
			#adminmenu a[href$="page=ttb_demo_page"] *,
			#adminmenu a[href$="page=ttb_demo_page"]:hover,
			#adminmenu a[href$="page=ttb_demo_page"]:hover *,
			#adminmenu a[href$="page=ttb_demo_page"]:focus,
			#adminmenu a[href$="page=ttb_demo_page"]:focus *,
			#adminmenu li.current a[href$="page=ttb_demo_page"],
			#adminmenu li.current a[href$="page=ttb_demo_page"] * {
				color: #f18500 !important;
			}
		</style>
	<?php }

	function addSubmenu() {
			add_submenu_page(
				'edit.php?post_type=text-typing',
				__( 'Help & Demo', 'text-typing' ),
				__( 'Help & Demos', 'text-typing' ),
				'manage_options',
				'ttb_demo_page',
				[$this, 'ttb_render_demo_page']
			);
		}

		function ttb_render_demo_page() {
			?>
			<div id="bpttbDashboard"
					data-info="<?php echo esc_attr(wp_json_encode([
						'version'=>BPTTB_PLUGIN_VERSION,
						'adminUrl' => admin_url(),
						'logo' => BPTTB_DIR_URL . 'public/icon.svg',
						'uninstallNonce' => wp_create_nonce( 'bpttb_uninstall' ),
						'deleteDataOnUninstall' => (bool) bpttb_free_get_option( 'bpttb_delete_data_on_uninstall', false ),
						'googleFonts' => (bool) bpttb_free_get_option( 'bpttb_google_fonts', false ),
						'googleFontsNonce' => wp_create_nonce( 'bpttb_google_fonts' ),
						'disabledBlocksNonce' => wp_create_nonce( 'bpttb_disabled_blocks' ),
						'disabledBlocks' => bpttb_free_get_option( 'bpttb_disabled_blocks', [] )
					]))?>"
					>
			</div>
			<?php
	}

		function adminEnqueueScripts()
		{
			$screen = get_current_screen();

			if (isset($screen->post_type) && $screen->post_type === 'text-typing') {
				// dashboard shortcode copy function
				wp_enqueue_style('dashboard-post-css', BPTTB_DIR_URL . 'build/dashboard-post-css.css', [], BPTTB_PLUGIN_VERSION);
				$post_asset = include BPTTB_DIR_PATH . 'build/dashboard-post-js.asset.php';
				wp_enqueue_script('dashboard-post-js', BPTTB_DIR_URL . 'build/dashboard-post-js.js', $post_asset['dependencies'], $post_asset['version'], true);
			}

			// The dashboard page and the sale page under it (its slug starts with the dashboard slug)
			if (isset($screen->base) && false !== strpos($screen->base, 'text-typing_page_ttb_demo_page')) {
				// wp-util gives wp.ajax, which the Settings and Blocks pages use.
				$asset = include BPTTB_DIR_PATH . 'build/dashboard.asset.php';
				wp_enqueue_script('ttb-dashboard-help', BPTTB_DIR_URL . 'build/dashboard.js', array_merge($asset['dependencies'], ['wp-util']), $asset['version'], true);
				wp_register_style( 'ttb-admin-fonts', BPTTB_DIR_URL . 'public/admin-fonts.css', [], BPTTB_PLUGIN_VERSION );
				wp_enqueue_style( 'ttb-dashboard-style', BPTTB_DIR_URL . 'build/dashboard.css', ['ttb-admin-fonts','wp-components','wp-edit-blocks','wp-block-editor'], BPTTB_PLUGIN_VERSION );
				wp_set_script_translations('ttb-dashboard-help', 'text-typing', BPTTB_DIR_PATH . 'languages');
			}
		}

	}
	new BPTTB_Free_Plugin();

