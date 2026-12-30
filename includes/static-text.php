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
 * Close tags left open in a text and drop closing tags that open nothing,
 * so the text cannot change what comes after it.
 *
 * @param string $html Text that went through wp_kses() with bpttb_free_inline_tags().
 * @return string
 */
function bpttb_free_close_tags( $html ) {
	$open = array();
	$html = preg_replace_callback( '#<!--.*?-->|<(/?)([a-z]+)[^<>]*>#is', static function ( $tag ) use ( &$open ) {
		// A comment.
		if ( ! isset( $tag[2] ) ) {
			return '';
		}
		$name = strtolower( $tag[2] );
		if ( 'br' === $name ) {
			return $tag[0];
		}
		if ( '' === $tag[1] ) {
			$open[] = $name;
			return $tag[0];
		}
		if ( ! in_array( $name, $open, true ) ) {
			return '';
		}
		// Tags opened inside this one close first.
		$inner = '';
		while ( end( $open ) !== $name ) {
			$inner .= '</' . array_pop( $open ) . '>';
		}
		array_pop( $open );
		return $inner . $tag[0];
	}, $html );
	return $html . ( $open ? '</' . implode( '></', array_reverse( $open ) ) . '>' : '' );
}

/**
 * Print the first typing line with its prefix and suffix, so the block has text without JavaScript.
 *
 * @param array $attributes Block attributes.
 */
function bpttb_free_print_static_text( $attributes ) {
	$parts = array( $attributes['prefixText'] ?? '', $attributes['typingContents'][0]['text'] ?? '', $attributes['suffixText'] ?? '' );
	$parts = array_filter( array_map( 'trim', array_filter( $parts, 'is_string' ) ), 'strlen' );
	// Each text is closed on its own. Brackets as entities: WordPress would run them as shortcodes.
	$parts = array_map( static function ( $text ) {
		return bpttb_free_close_tags( wp_kses( str_replace( array( '[', ']' ), array( '&#091;', '&#093;' ), $text ), bpttb_free_inline_tags() ) );
	}, $parts );
	$align = $attributes['textAlign'] ?? '';
	$style = bpttb_free_static_style( $attributes );
	if ( in_array( $align, array( 'left', 'center', 'right' ), true ) ) {
		$style .= "text-align:$align;";
	}

	printf(
		'<div class="bpttb-static" style="%1$s">%2$s</div>',
		esc_attr( $style ),
		wp_kses( implode( ' ', $parts ), bpttb_free_inline_tags() )
	);
}
