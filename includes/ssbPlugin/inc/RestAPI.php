<?php

namespace SSB;

if ( ! defined( 'ABSPATH' ) ) { exit; }

class RestAPI {
    function __construct() {
        add_action('wp_ajax_ssbSaveUninstallOption', [$this, 'ssbSaveUninstallOption']);
    }

    // Persist the dashboard "delete data on uninstall" toggle.
    // Contract matches bpl-tools/Admin/Settings: reads $_POST['nonce'] and $_POST['enabled'].
    function ssbSaveUninstallOption(){
        $nonce = sanitize_text_field( wp_unslash( $_POST['nonce'] ?? '' ) );

        if ( ! wp_verify_nonce( $nonce, 'ssb_save_uninstall_option' ) ) {
            wp_send_json_error( [ 'message' => __( 'Invalid security token.', 'services-section' ) ], 403 );
        }

        if ( ! current_user_can( 'manage_options' ) ) {
            wp_send_json_error( [ 'message' => __( 'You do not have permission to perform this action.', 'services-section' ) ], 403 );
        }

        $raw_enabled = isset( $_POST['enabled'] ) ? sanitize_text_field( wp_unslash( $_POST['enabled'] ) ) : '';
        $enabled     = ( 'true' === $raw_enabled || '1' === $raw_enabled );

        update_option( 'ssbDeleteDataOnUninstall', $enabled );

        wp_send_json_success( [
            'enabled' => $enabled,
            'message' => $enabled
                ? __( 'Data deletion enabled.', 'services-section' )
                : __( 'Data will be preserved on uninstall.', 'services-section' ),
        ] );
    }

}
