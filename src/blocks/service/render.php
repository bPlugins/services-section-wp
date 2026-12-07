<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

$id = wp_unique_id('ssbService-');

// Sanitize the link attribute to prevent XSS via dangerous protocols
if ( isset( $attributes['link'] ) ) {
	$attributes['link'] = esc_url( $attributes['link'], wp_allowed_protocols() );
}

// Versions up to 1.4.8 saved the default hover image as a remote URL. The image now
// ships with the plugin; it is recognised by its unique file name and the view
// script resolves this token to the bundled file.
if ( isset( $attributes['hoverBG']['image']['url'] ) && is_string( $attributes['hoverBG']['image']['url'] ) && '/i6qCSdM.png' === substr( $attributes['hoverBG']['image']['url'], -12 ) ) {
	$attributes['hoverBG']['image']['url'] = 'ssb-default-hover-bg';
}
?>
<div <?php echo wp_kses_data( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr($id); ?>' data-attributes='<?php echo esc_attr(wp_json_encode($attributes)); ?>'></div>
