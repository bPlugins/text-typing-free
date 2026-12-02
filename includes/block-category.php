<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Group the block in its own inserter category instead of the shared "widgets" one.
add_filter( 'block_categories_all', function ( $categories ) {
	foreach ( $categories as $category ) {
		if ( isset( $category['slug'] ) && 'texttyping' === $category['slug'] ) {
			return $categories;
		}
	}
	array_unshift( $categories, [
		'slug'  => 'texttyping',
		'title' => __( 'Text Typing', 'text-typing' ),
		'icon'  => 'categories-icon dashicons dashicons-editor-textcolor',
	] );
	return $categories;
} );
