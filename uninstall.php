<?php
/**
 * Runs when the plugin is deleted from Plugins > Installed Plugins (WordPress loads this file instead of the plugin).
 *
 * Deletes the plugin's data only when "Delete data on uninstall" is turned on in Help & Demos > Settings.
 * Nothing is deleted when the setting is off (the default), so existing users keep their data as before.
 *
 * @package ServicesSection
 */

if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

/**
 * Delete this plugin's data on the current site.
 */
function services_section_uninstall_delete_site_data() {
	// The setting was stored as 'ssbDeleteDataOnUninstall' up to 1.4.8; that value counts until it is saved again.
	if ( ! get_option( 'services_section_delete_data_on_uninstall', get_option( 'ssbDeleteDataOnUninstall', false ) ) ) {
		return;
	}

	// Saved shortcodes (custom post type "services_section"), with their meta and revisions.
	// Every status, including trash and auto-draft (which 'any' would skip).
	$services_section_post_ids = get_posts(
		array(
			'post_type'   => 'services_section',
			'post_status' => array_keys( get_post_stati() ),
			'numberposts' => -1,
			'fields'      => 'ids',
		)
	);
	foreach ( $services_section_post_ids as $services_section_post_id ) {
		wp_delete_post( $services_section_post_id, true );
	}

	// Plugin options (including ones older versions stored).
	$services_section_options = array(
		'services_section_delete_data_on_uninstall',
		'ssbDeleteDataOnUninstall',
		'ssbBlocks',
		'ssbUtils',
	);
	foreach ( $services_section_options as $services_section_option ) {
		delete_option( $services_section_option );
	}
}

// The Pro version uses the same post type and options: keep the data while it is installed.
// The Pro plugin folder sits next to this one (dirname( __DIR__ ) is the plugins directory).
if ( ! file_exists( dirname( __DIR__ ) . '/services-section-pro/plugin.php' ) ) {
	if ( is_multisite() ) {
		$services_section_site_ids = get_sites(
			array(
				'fields' => 'ids',
				'number' => 0,
			)
		);
		foreach ( $services_section_site_ids as $services_section_site_id ) {
			switch_to_blog( $services_section_site_id );
			services_section_uninstall_delete_site_data();
			restore_current_blog();
		}
	} else {
		services_section_uninstall_delete_site_data();
	}
}
