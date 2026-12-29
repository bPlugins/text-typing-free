<?php
/**
 * The text and icon address printed by the block's render.php.
 *
 * @package TTB
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Inline tags allowed in the static text.
function bpttb_free_inline_tags() {
	$tags = array( 'b', 'strong', 'i', 'em', 'u', 's', 'strike', 'del', 'mark', 'small', 'sub', 'sup', 'br', 'span' );
	return array_fill_keys( $tags, array() );
}

// Icon addresses: web addresses, relative paths and image data URIs only.
function bpttb_free_safe_icon_url( $url ) {
	if ( ! is_string( $url ) ) {
		return '';
	}
	$check = preg_replace( '/[\x00-\x20]/', '', $url );
	if ( preg_match( '/^([a-z][a-z0-9+.\-]*):/i', $check, $scheme ) ) {
		$name = strtolower( $scheme[1] );
		if ( ! in_array( $name, array( 'http', 'https' ), true ) && ! ( 'data' === $name && 0 === stripos( $check, 'data:image/' ) ) ) {
			return '';
		}
	}
	return $url;
}

/**
 * Font sizes of the typing text, so it does not jump when the script takes over.
 *
 * @param array $attributes Block attributes.
 * @return string CSS variables for a style attribute.
 */
function bpttb_free_static_style( $attributes ) {
	$sizes = $attributes['typingContentsTypo']['fontSize'] ?? array();
	$style = '';
	$size  = '';
	foreach ( array( 'desktop', 'tablet', 'mobile' ) as $device ) {
		$value = is_array( $sizes ) ? ( $sizes[ $device ] ?? '' ) : $sizes;
		if ( is_int( $value ) || is_float( $value ) ) {
			$value .= 'px';
		}
		if ( is_string( $value ) && preg_match( '/^\d*\.?\d+(px|em|rem|%|vh|vw)$/', $value ) ) {
			$size = $value;
		}
		if ( '' !== $size ) {
			$style .= "--bpttb-size-$device:$size;";
		}
	}
	return $style;
}

/**
 * Print the first typing line with its prefix and suffix, so the block has text without JavaScript.
 *
 * @param array $attributes Block attributes.
 */
function bpttb_free_print_static_text( $attributes ) {
	$parts = array( $attributes['prefixText'] ?? '', $attributes['typingContents'][0]['text'] ?? '', $attributes['suffixText'] ?? '' );
	$parts = array_filter( array_map( 'trim', array_filter( $parts, 'is_string' ) ), 'strlen' );
	$align = $attributes['textAlign'] ?? '';
	$style = bpttb_free_static_style( $attributes );
	if ( in_array( $align, array( 'left', 'center', 'right' ), true ) ) {
		$style .= "text-align:$align;";
	}

	// Brackets as entities: WordPress would run them as shortcodes.
	printf(
		'<div class="bpttb-static" style="%1$s">%2$s</div>',
		esc_attr( $style ),
		wp_kses( str_replace( array( '[', ']' ), array( '&#091;', '&#093;' ), implode( ' ', $parts ) ), bpttb_free_inline_tags() )
	);
}
