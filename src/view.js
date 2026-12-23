import { createRoot } from 'react-dom';

import Style from './Components/Common/Style';
import StaticText from './Components/Common/StaticText';
import ThemeSwitch from './Components/Common/ThemeSwitch';
import './style.scss';
import { syncGoogleFonts } from './utils/googleFonts';
import { safeAttributes } from './utils/safeAttributes';

syncGoogleFonts();

document.addEventListener('DOMContentLoaded', () => {
	const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	document.querySelectorAll('.wp-block-ttb-text-typing').forEach(typingEl => {
		// A block that has already started has no data attribute left.
		if (!typingEl.dataset.attributes) {
			return;
		}

		// One broken block must not stop the others.
		try {
			const attributes = safeAttributes(JSON.parse(typingEl.dataset.attributes));

			createRoot(typingEl).render(<>
				<Style attributes={attributes} id={typingEl.id} />

				{reduceMotion ? <StaticText attributes={attributes} /> : <ThemeSwitch attributes={attributes} />}
			</>);

			typingEl.removeAttribute('data-attributes');
		} catch (error) {
			// Keep the static text that the server printed.
			typingEl.removeAttribute('data-attributes');
		}
	});
});
