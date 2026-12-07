<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

$prefix  = 'ssbServices';
$id      = wp_unique_id( "$prefix-" );
$layout  = $attributes['layout'] ?? 'default';
$columns = wp_parse_args( $attributes['columns'] ?? [], [ 'desktop' => 3, 'tablet' => 2, 'mobile' => 1 ] );
?>
<div <?php echo wp_kses_data( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'>
	<div class='<?php echo esc_attr( $prefix ); ?>Style'></div>

	<div class='<?php echo esc_attr( $prefix ); ?> <?php echo esc_attr( $layout ); ?> columns-<?php echo esc_attr( $columns['desktop'] ); ?> columns-tablet-<?php echo esc_attr( $columns['tablet'] ); ?> columns-mobile-<?php echo esc_attr( $columns['mobile'] ); ?>'>
		<?php echo wp_kses_post( $content ); ?>
	</div>
</div>