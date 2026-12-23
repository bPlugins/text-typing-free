<?php
if ( !defined( 'ABSPATH' ) ) { exit; }

$bpttb_id = wp_unique_id( 'ttbTextTyping-' );

// The icon address goes to the browser, so only safe schemes pass.
if ( isset( $attributes['iconList']['uploadIconUrl'] ) ) {
	$attributes['iconList']['uploadIconUrl'] = bpttb_free_safe_icon_url( $attributes['iconList']['uploadIconUrl'] );
}
?>

<div
	<?php // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- get_block_wrapper_attributes() is properly escaped ?>
	<?php echo get_block_wrapper_attributes(); ?>
	id='<?php echo esc_attr( $bpttb_id ); ?>'
	data-attributes='<?php echo esc_attr( wp_json_encode( $attributes, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT ) ); ?>'
>
	<?php echo wp_kses( bpttb_free_static_text( $attributes ), bpttb_free_inline_tags() ); ?>
</div>