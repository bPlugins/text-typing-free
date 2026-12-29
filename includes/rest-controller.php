<?php
/**
 * REST routes of the ShortCode Generator items.
 *
 * @package TTB
 */

namespace BPTTB;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * The editor needs these routes. Visitors do not, so reading asks for a user who can write posts.
 */
class Rest_Controller extends \WP_REST_Posts_Controller {
	public function get_items_permissions_check( $request ) {
		return $this->can_read() ? parent::get_items_permissions_check( $request ) : $this->refuse();
	}

	public function get_item_permissions_check( $request ) {
		return $this->can_read() ? parent::get_item_permissions_check( $request ) : $this->refuse();
	}

	private function can_read() {
		return current_user_can( 'edit_posts' );
	}

	private function refuse() {
		return new \WP_Error( 'rest_forbidden', __( 'You do not have permission to perform this action.', 'text-typing' ), array( 'status' => rest_authorization_required_code() ) );
	}
}
