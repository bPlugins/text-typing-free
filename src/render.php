<?php
if ( !defined( 'ABSPATH' ) ) { exit; }

$bpttb_id = wp_unique_id( 'ttbTextTyping-' );

// The icon address goes to the browser, so only safe schemes pass.
if ( isset( $attributes['iconList']['uploadIconUrl'] ) ) {
	$attributes['iconList']['uploadIconUrl'] = bpttb_free_safe_icon_url( $attributes['iconList']['uploadIconUrl'] );
}
// Saved by older versions, nothing reads them.
unset( $attributes['effects'], $attributes['content'], $attributes['repeat'] );
if ( is_array( $attributes['iconList'] ?? null ) ) {
	unset( $attributes['iconList']['size'] );
}
BPTTB_Free_Plugin::addBlockFlags( $block->block_type );
?>

<div
	<?php // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- get_block_wrapper_attributes() is properly escaped ?>
	<?php echo get_block_wrapper_attributes(); ?>
	id='<?php echo esc_attr( $bpttb_id ); ?>'
	<?php // Brackets as entities: WordPress runs shortcodes inside attributes too. ?>
	data-attributes='<?php echo esc_attr( str_replace( array( '[', ']' ), array( '&#091;', '&#093;' ), wp_json_encode( $attributes, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT ) ) ); ?>'
>
	<?php bpttb_free_print_static_text( $attributes ); ?>
</div>
