import { registerBlockType } from '@wordpress/blocks';

import './editor.scss';
import metadata from './block.json';
import Edit from './Components/Backend/Edit';
import { typingIcon } from './utils/icons';
import { syncGoogleFonts } from './utils/googleFonts';

syncGoogleFonts();

registerBlockType(metadata, {
	icon: typingIcon,

	edit: Edit,

	save: () => null
});