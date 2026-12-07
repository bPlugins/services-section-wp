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
function ssb_uninstall_delete_site_data() {
	if ( ! get_option( 'ssbDeleteDataOnUninstall', false ) ) {
		return;
	}

	// Saved shortcodes (custom post type "services_section"), with their meta and revisions.
	// Every status, including trash and auto-draft (which 'any' would skip).
	$ssb_post_ids = get_posts(
		array(
			'post_type'   => 'services_section',
			'post_status' => array_keys( get_post_stati() ),
			'numberposts' => -1,
			'fields'      => 'ids',
		)
	);
	foreach ( $ssb_post_ids as $ssb_post_id ) {
		wp_delete_post( $ssb_post_id, true );
	}

	// Plugin options (including ones older versions stored).
	$ssb_options = array(
		'ssbDeleteDataOnUninstall',
		'ssbBlocks',
		'ssbUtils',
	);
	foreach ( $ssb_options as $ssb_option ) {
		delete_option( $ssb_option );
	}
}

// The Pro version uses the same post type and options: keep the data while it is installed.
// The Pro plugin folder sits next to this one (dirname( __DIR__ ) is the plugins directory).
if ( ! file_exists( dirname( __DIR__ ) . '/services-section-pro/plugin.php' ) ) {
	if ( is_multisite() ) {
		$ssb_site_ids = get_sites(
			array(
				'fields' => 'ids',
				'number' => 0,
			)
		);
		foreach ( $ssb_site_ids as $ssb_site_id ) {
			switch_to_blog( $ssb_site_id );
			ssb_uninstall_delete_site_data();
			restore_current_blog();
		}
	} else {
		ssb_uninstall_delete_site_data();
	}
}
