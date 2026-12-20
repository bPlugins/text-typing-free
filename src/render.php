<?php
if ( !defined( 'ABSPATH' ) ) { exit; }

$bpttb_id = wp_unique_id( 'ttbTextTyping-' );
?>

<div
	<?php // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- get_block_wrapper_attributes() is properly escaped ?>
	<?php echo get_block_wrapper_attributes(); ?>
	id='<?php echo esc_attr( $bpttb_id ); ?>'
	data-attributes='<?php echo bpttb_free_json_attr( $attributes ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- double-encoded by bpttb_free_json_attr(). ?>'
>
	<?php // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- cleaned by wp_kses() in bpttb_free_static_text().
	echo bpttb_free_static_text( $attributes ); ?>
</div>