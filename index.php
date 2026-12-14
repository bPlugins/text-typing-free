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
 * License: GPLv3
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: text-typing
 *
 * @fs_premium_only /freemius
 * @fs_free_only, /freemius-lite
 */

// ABS PATH
if ( !defined( 'ABSPATH' ) ) { 
	exit; 
}

if(function_exists('ttb_fs')){
	ttb_fs()->set_basename(false, __FILE__);
}else{
// Constant
define( 'TTB_PLUGIN_VERSION', isset( $_SERVER['HTTP_HOST'] ) && 'localhost' === $_SERVER['HTTP_HOST'] ? time() : '2.2.6' );
define( 'TTB_DIR_URL', plugin_dir_url( __FILE__ ) );
define( 'TTB_DIR_PATH', plugin_dir_path( __FILE__ ) );

// Freemius Lite SDK bootstrap — defines the ttb_fs() helper.
require_once TTB_DIR_PATH . 'includes/fs-lite.php';
require_once __DIR__ . '/includes/plugin-links.php';
require_once __DIR__ . '/includes/block-category.php';

// Ready-made sections for the inserter.
require_once TTB_DIR_PATH . 'includes/patterns.php';

// One polite, dismissible review request (admins only, after a week).
require_once TTB_DIR_PATH . 'includes/review-notice.php';

// Black Friday sale: its facts, its submenu page, and its page container.
require_once TTB_DIR_PATH . 'includes/Deal.php';

// BFCM promotional banner and action link.
require_once TTB_DIR_PATH . 'includes/bfcm-notice.php';

// "Upgrade" submenu with the Freemius Plans and Pricing page.
require_once TTB_DIR_PATH . 'includes/Pricing.php';
new TTB\Pricing();

if ( ! function_exists( 'ttb_json_attr' ) ) {
	function ttb_json_attr( $data ) {
		return htmlspecialchars( (string) wp_json_encode( $data ), ENT_QUOTES, 'UTF-8', true );
	}
}

if( !class_exists( 'TTBPlugin' ) ) {
	class TTBPlugin {
		function __construct(){
			add_action( 'enqueue_block_assets', [$this, 'enqueueBlockAssets'] );
			add_action( 'init', [$this, 'onInit'] );

			// sub menu function hooks
			add_action('admin_menu', [$this, 'addSubmenu']);
			add_action('admin_head', [$this, 'highlightHelpDemoMenu']);
			add_action('admin_enqueue_scripts', [$this, 'adminEnqueueScripts']);

			// dashboard settings: delete data on uninstall
			add_action('wp_ajax_ttbSaveUninstallOption', [$this, 'ttbSaveUninstallOption']);

			// dashboard Blocks page: enable/disable individual blocks
			add_action('wp_ajax_ttbDisabledBlocks', [$this, 'ttbDisabledBlocks']);

			// Post Type function hooks 
			add_action('init', array($this, 'ttb_text_typing_post_type'));

			// shortcode type function hooks 
			add_shortcode('bpttb_text_typing', [$this, 'ttb_shortcode_handler']);
			// Old tag, kept so existing pages keep working.
			add_shortcode('text-typing', [$this, 'ttb_shortcode_handler']);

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
		function onActivation() {
			update_option( 'ttb_activation_redirect', true );
		}

		/**
		 * Redirect to the Help & Demos dashboard page once after activation.
		 */
		function maybeRedirectAfterActivation() {
			if ( ! get_option( 'ttb_activation_redirect', false ) ) {
				return;
			}

			delete_option( 'ttb_activation_redirect' );

			// Don't redirect on bulk activate or WP-CLI.
			// phpcs:ignore WordPress.Security.NonceVerification.Recommended
			$activate_multi = isset( $_GET['activate-multi'] ) ? sanitize_text_field( wp_unslash( $_GET['activate-multi'] ) ) : '';
			if ( wp_doing_ajax() || ( defined( 'WP_CLI' ) && WP_CLI ) || ! empty( $activate_multi ) ) {
				return;
			}

			// The Freemius opt-in screen hides this plugin's menu until it is answered, so the page below
			// would say "not allowed". Let Freemius show its opt-in first; it opens the first page after.
			if ( function_exists( 'ttb_fs' ) && ( method_exists( ttb_fs(), 'is_activation_mode' ) ? ttb_fs()->is_activation_mode() : ( ! get_option( 'text-typing-redirect', false ) || ( isset( $_GET['page'] ) && 'text-typing-free-opt-in' === sanitize_text_field( wp_unslash( $_GET['page'] ) ) ) ) ) ) {
				return;
			}

			wp_safe_redirect( admin_url( 'edit.php?post_type=text-typing&page=ttb_demo_page' ) );
			exit;
		}

		//manage column
		function textTypingManageColumns($defaults)
		{
			unset($defaults['date']);
			$defaults['shortcode'] = 'ShortCode';
			$defaults['date'] = 'Date';
			return $defaults;
		}

		// custom manage column
		function textTypingManageCustomColumns($column_name, $post_ID)
		{
			if ($column_name == 'shortcode') {
				echo '<div class="bPlAdminShortcode" id="bPlAdminShortcode-' . esc_attr($post_ID) . '">
			 <input value="[bpttb_text_typing id=' . esc_attr($post_ID) . ']" onclick="copyBPlAdminShortcode(\'' . esc_attr($post_ID) . '\')" readonly>
			 <span class="tooltip">Copy To Clipboard</span>
		 </div>';
			}
		}

		public function ttb_shortcode_handler($atts) {
				$post_id = isset($atts['id']) ? absint($atts['id']) : 0;
				if (!$post_id) {
					return '';
				}
				$post = get_post($post_id);
				if (!$post) {
					return '';
				}
				if (post_password_required($post)) {
					return get_the_password_form($post);
				}
				switch ($post->post_status) {
					case 'publish':
						return $this->displayContent($post);
					case 'private':
						if (current_user_can('read_private_posts')) {
							return $this->displayContent($post);
						}
						return '';
					case 'draft':
					case 'pending':
					case 'future':
						if (current_user_can('edit_post', $post_id)) {
							return $this->displayContent($post);
						}
						return '';
					default:
						return '';
				}
			}

			public function displayContent($post) {
				$blocks = parse_blocks($post->post_content);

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

				return wp_kses( render_block( $blocks[0] ), $allowed_html );
			}

			// Custom Post Type function calls
			function ttb_text_typing_post_type()
			{

				$menuIcon = '<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" height="3em" width="3em" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 4v3h5v12h3V7h5V4h-13zm19 5h-9v3h3v7h3v-7h3V9z"></path></svg>';

				register_post_type(
					'text-typing',
					array(
						'label' => 'Text Typing',
						'labels' => [
							'name' => 'Text Typing',
							'singular_name' => 'Text Typing',
							'menu_name' => 'Text Typing',
							'all_items' => 'ShortCode Generator',
							'add_new' => 'Add New ShortCode',
							'add_new_item' => 'Add New ShortCode',
							'edit_item' => 'Edit Animated',
							'not_found' => 'There is no please add one',
							'item_published' => 'Published',
							'item_updated' => 'Updated'
						],
						'public' => false,
						'show_ui' => true,
						'show_in_rest' => true,
						'menu_icon' =>  'data:image/svg+xml;base64,' . base64_encode($menuIcon),
						'template' => [['ttb/text-typing']],
						'template_lock' => 'all',
					)
				);
			}

			// Save the "delete data on uninstall" preference from the dashboard Settings page.
			function ttbSaveUninstallOption() {
				$nonce = isset( $_POST['nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['nonce'] ) ) : null;
				if ( ! wp_verify_nonce( $nonce, 'ttb_uninstall' ) ) {
					wp_send_json_error( [ 'message' => __( 'Invalid security token.', 'text-typing' ) ] );
				}

				if ( ! current_user_can( 'manage_options' ) ) {
					wp_send_json_error( [ 'message' => __( 'You do not have permission to perform this action.', 'text-typing' ) ] );
				}

				$enabled = isset( $_POST['enabled'] ) && ( 'true' === $_POST['enabled'] || true === $_POST['enabled'] || 1 == $_POST['enabled'] );
				update_option( 'ttb_delete_data_on_uninstall', $enabled );

				wp_send_json_success( [
					'enabled' => $enabled,
					'message' => __( 'Setting saved successfully.', 'text-typing' ),
				] );
			}

			// Persist the dashboard Blocks page enable/disable toggles.
			function ttbDisabledBlocks() {
				$nonce = isset( $_POST['_wpnonce'] ) ? sanitize_text_field( wp_unslash( $_POST['_wpnonce'] ) ) : '';
				if ( ! wp_verify_nonce( $nonce, 'ttb_disabled_blocks' ) ) {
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
					update_option( 'ttbDisabledBlocks', $data );
					wp_send_json_success( $data );
				}

				wp_send_json_success( get_option( 'ttbDisabledBlocks', [] ) );
			}

		function enqueueBlockAssets(){
			wp_register_script( 'typedJS', TTB_DIR_URL . 'public/js/typed.min.js', [], '2.0.12', true );
		}

		function onInit() {
			register_block_type( __DIR__ . '/build' );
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
					'Help & Demo',
					'Help & Demos',
					'manage_options',
					'ttb_demo_page',
					[$this, 'ttb_render_demo_page']
				);
			}

			function ttb_render_demo_page() {
				?>
				<div id="ttbDashboard"
						data-info="<?php echo esc_attr(wp_json_encode([
							'version'=>TTB_PLUGIN_VERSION,
							'adminUrl' => admin_url(),
							'uninstallNonce' => wp_create_nonce( 'ttb_uninstall' ),
							'deleteDataOnUninstall' => (bool) get_option( 'ttb_delete_data_on_uninstall', false ),
							'disabledBlocksNonce' => wp_create_nonce( 'ttb_disabled_blocks' ),
							'disabledBlocks' => get_option( 'ttbDisabledBlocks', [] )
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
					wp_enqueue_style('dashboard-post-css', TTB_DIR_URL . 'build/dashboard-post-css.css', [], TTB_PLUGIN_VERSION);
					wp_enqueue_script('dashboard-post-js', TTB_DIR_URL . 'build/dashboard-post-js.js', [], TTB_PLUGIN_VERSION, true);
				}


				// The dashboard page and the sale page under it (its slug starts with the dashboard slug)
				if (isset($screen->base) && false !== strpos($screen->base, 'text-typing_page_ttb_demo_page')) {
					wp_enqueue_script('ttb-dashboard-help', TTB_DIR_URL . 'build/dashboard.js', ['wp-element', 'wp-components', 'wp-api', 'wp-util'], TTB_PLUGIN_VERSION, true);
					wp_register_style( 'ttb-admin-fonts', TTB_DIR_URL . 'public/admin-fonts.css', [], TTB_PLUGIN_VERSION );
					wp_enqueue_style( 'ttb-dashboard-style', TTB_DIR_URL . 'build/dashboard.css', ['ttb-admin-fonts','wp-components','wp-edit-blocks','wp-block-editor'], TTB_PLUGIN_VERSION );
					wp_set_script_translations('ttb-dashboard-help', 'text-typing', TTB_DIR_PATH . 'languages');
				}
			}

		}
		new TTBPlugin();
	}
}
