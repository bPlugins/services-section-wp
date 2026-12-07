<?php
/**
 * Plugin Name: Services Section - Block
 * Plugin URI:  https://bplugins.com/products/services-section/
 * Description: Use Services Section Block to provide services of your business to clients with customizable settings.
 * Version: 1.5.0
 * Requires at least: 6.5
 * Requires PHP: 7.4
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * License: GPLv3 or later
 * License URI: https://www.gnu.org/licenses/gpl-3.0.html
 * Text Domain: services-section
 */

if ( !defined( 'ABSPATH' ) ) { exit; }

// When Services Section Pro is active it replaces this free plugin, so the free code does not load.
if ( ! ( in_array( 'services-section-pro/plugin.php', (array) get_option( 'active_plugins', [] ), true ) || ( is_multisite() && array_key_exists( 'services-section-pro/plugin.php', (array) get_site_option( 'active_sitewide_plugins', [] ) ) ) ) ) {
	define( 'SSB_VERSION', isset( $_SERVER['HTTP_HOST'] ) && 'localhost' === sanitize_text_field( wp_unslash( $_SERVER['HTTP_HOST'] ) ) ? time() : '1.5.0' );
	define( 'SSB_DIR_URL', plugin_dir_url( __FILE__ ) );
	define( 'SSB_DIR_PATH', plugin_dir_path( __FILE__ ) );

	require_once SSB_DIR_PATH . 'includes/ssbPlugin/plugin.php';

	add_filter( 'plugin_action_links_' . plugin_basename(__FILE__), function( $links ) {
		$help_link = '<a href="' . esc_url( admin_url( 'edit.php?post_type=services_section&page=ssb_demo_page' ) ) . '" style="color:#FF7A00;font-weight:bold;">' . esc_html__( 'Help & Demos', 'services-section' ) . '</a>';

		$links[] = $help_link;

		return $links;
	} );

	if ( ! function_exists( 'ssbPluginActionLinks' ) ) {
		function ssbPluginActionLinks( $links, $file ) {
			if ( plugin_basename( __FILE__ ) !== $file ) {
				return $links;
			}

			$goProLink = 'https://bplugins.com/products/services-section/pricing/?utm_source=admin&utm_medium=plugins';

			$links['ssb-go-pro'] = sprintf(
				'<a href="%s" target="_blank" rel="noopener noreferrer" style="%s">%s</a>',
				esc_url( $goProLink ),
				'color:#d63638;font-weight:bold;',
				esc_html__( 'Upgrade to Pro', 'services-section' )
			);

			return $links;
		}
	}

	add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), 'ssbPluginActionLinks', 10, 2 );
}




