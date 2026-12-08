<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

$services_section_prefix  = 'ssbServices';
$services_section_id      = wp_unique_id( "$services_section_prefix-" );
$services_section_layout  = $attributes['layout'] ?? 'default';
$services_section_columns = wp_parse_args( $attributes['columns'] ?? [], [ 'desktop' => 3, 'tablet' => 2, 'mobile' => 1 ] );
?>
<div <?php echo wp_kses_data( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $services_section_id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'>
	<div class='<?php echo esc_attr( $services_section_prefix ); ?>Style'></div>

	<div class='<?php echo esc_attr( $services_section_prefix ); ?> <?php echo esc_attr( $services_section_layout ); ?> columns-<?php echo esc_attr( $services_section_columns['desktop'] ); ?> columns-tablet-<?php echo esc_attr( $services_section_columns['tablet'] ); ?> columns-mobile-<?php echo esc_attr( $services_section_columns['mobile'] ); ?>'>
		<?php echo wp_kses_post( $content ); ?>
	</div>
</div>