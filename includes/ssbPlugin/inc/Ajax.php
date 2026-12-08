<?php

namespace ServicesSection;

if ( ! defined( 'ABSPATH' ) ) { exit; }

class Ajax {
    function __construct() {
        add_action( 'wp_ajax_services_section_save_uninstall_option', [ $this, 'saveUninstallOption' ] );
    }

    // Persist the dashboard "delete data on uninstall" toggle.
    // Contract matches bpl-tools/Admin/Settings: reads $_POST['nonce'] and $_POST['enabled'].
    function saveUninstallOption() {
        $nonce = sanitize_text_field( wp_unslash( $_POST['nonce'] ?? '' ) );

        if ( ! wp_verify_nonce( $nonce, 'services_section_save_uninstall_option' ) ) {
            wp_send_json_error( [ 'message' => __( 'Invalid security token.', 'services-section' ) ], 403 );
        }

        if ( ! current_user_can( 'manage_options' ) ) {
            wp_send_json_error( [ 'message' => __( 'You do not have permission to perform this action.', 'services-section' ) ], 403 );
        }

        $raw_enabled = isset( $_POST['enabled'] ) ? sanitize_text_field( wp_unslash( $_POST['enabled'] ) ) : '';
        $enabled     = ( 'true' === $raw_enabled || '1' === $raw_enabled );

        update_option( 'services_section_delete_data_on_uninstall', $enabled );
        // Up to 1.4.8 the setting was stored as 'ssbDeleteDataOnUninstall'; it now lives in the option above.
        delete_option( 'ssbDeleteDataOnUninstall' );

        wp_send_json_success( [
            'enabled' => $enabled,
            'message' => $enabled
                ? __( 'Data deletion enabled.', 'services-section' )
                : __( 'Data will be preserved on uninstall.', 'services-section' ),
        ] );
    }

}
