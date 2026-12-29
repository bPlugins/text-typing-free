import { __ } from '@wordpress/i18n';

// Shown on the device buttons. The editor itself needs the English names.
export const deviceText = (name) =>
	({ desktop: __('Desktop', 'text-typing'), tablet: __('Tablet', 'text-typing'), mobile: __('Mobile', 'text-typing') })[name];
