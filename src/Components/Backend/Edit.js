import { useBlockProps } from '@wordpress/block-editor';
import { withSelect } from "@wordpress/data";
import { useEffect, useMemo, useState } from 'react';

import { tabController } from '../../../../bpl-tools/utils/functions';

import Style from '../Common/Style';
import ThemeSwitch from '../Common/ThemeSwitch';
import Settings from './Settings/Settings';

import { prefix } from '../../utils/data';
import { safeAttributes } from '../../utils/safeAttributes';
import CopyShortcode from './CopyShortcode';

const Edit = props => {
	const { attributes, setAttributes, clientId, isSelected, currentPostId, CTPType } = props;

	useEffect(() => tabController(), [isSelected]);
	const [device, setDevice] = useState('Desktop');

	const shortcode = `[text-typing id=${currentPostId}]`;
	const isBlockEditor = window?.wp?.blockEditor;

	const id = `${prefix}-${clientId}`;
	const safe = useMemo(() => safeAttributes(attributes), [attributes]);

	return <>
		<Settings attributes={safe} setAttributes={setAttributes} device={device} setDevice={setDevice} clientId={clientId} />

		<div {...useBlockProps()} id={id}>
			<Style attributes={safe} id={id} />

			{isBlockEditor && (CTPType === "text-typing") && <CopyShortcode shortcode={shortcode} />}

			<ThemeSwitch attributes={safe} />
		</div>
	</>;
};


export default withSelect((select) => {
	// The Widgets screen has no core/editor store.
	const editor = select('core/editor');
	const currentPostId = editor?.getCurrentPostId?.();
	const CTPType = editor?.getCurrentPostType?.();

	return {
		currentPostId,
		CTPType
	}
})(Edit);