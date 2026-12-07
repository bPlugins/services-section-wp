<?php

namespace SSB;

if ( ! defined( 'ABSPATH' ) ) { exit; }

class AdminMenu  {
    function __construct() {
        add_action('admin_menu', [$this, 'ssb_add_demo_submenu']);
    }

    function ssb_add_demo_submenu(){
        add_submenu_page(
            'edit.php?post_type=services_section',
            __( 'Help & Demos', 'services-section' ),
            '<span style="color: #f18500; font-weight: 600;">' . esc_html__( 'Help & Demos', 'services-section' ) . '</span>',
            'manage_options',
            'ssb_demo_page',
            [$this, 'ssb_render_demo_page']
        );
    }

    function ssb_render_demo_page(){
        ?>
            <div
                id='ssbCurrentBplDashboard'
                data-info='<?php echo esc_attr( wp_json_encode( [
                    'version' => SSB_VERSION,
                    'adminUrl' => admin_url(),
                    'pluginUrl' => SSB_DIR_URL,
                    'deleteDataOnUninstall' => (bool) get_option( 'ssbDeleteDataOnUninstall', false ),
                    'uninstallNonce' => wp_create_nonce( 'ssb_save_uninstall_option' )
                ] ) ); ?>'
            ></div>
        <?php
    }

}