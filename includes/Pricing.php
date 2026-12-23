<?php
namespace BPTTB;

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Green "Upgrade" link in the plugin's admin submenu. It opens the Pricing tab of the plugin's Help & Demos dashboard, so
 * there is only one pricing page to keep up to date.
 */
class Pricing {
    const PARENT_SLUG = 'edit.php?post_type=text-typing';
    const PRICING_URL = 'edit.php?post_type=text-typing&page=ttb_demo_page#/pricing';

    function __construct() {
        add_action( 'admin_menu', [ $this, 'addMenu' ], 20 );
        add_action( 'admin_enqueue_scripts', [ $this, 'menuStyle' ] );
    }

    function addMenu() {
        // No callback: WordPress then uses the slug itself as the link.
        add_submenu_page(
            self::PARENT_SLUG,
            __( 'Upgrade', 'text-typing' ),
            '<span class="bpttb-upgrade-menu">' . esc_html__( 'Upgrade', 'text-typing' ) . '&nbsp;&nbsp;&#x27A4;</span>',
            'manage_options',
            self::PRICING_URL
        );
    }

    /** Yellow-green for the "Upgrade" link. */
    function menuStyle() {
        wp_add_inline_style( 'admin-menu', '#adminmenu .bpttb-upgrade-menu{color:greenyellow;}' );
    }
}
