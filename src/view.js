import { createRoot } from 'react-dom';

import Style from './Components/Common/Style';
import StaticText from './Components/Common/StaticText';
import ThemeSwitch from './Components/Common/ThemeSwitch';
import './style.scss';
import { syncGoogleFonts } from './utils/googleFonts';
import { safeAttributes } from './utils/safeAttributes';

syncGoogleFonts();

const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const start = () => {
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
};

// A speed plugin may load the scripts late or in another order, so wait for the typing
// library (up to 10 seconds). Until then the static text from the server stays.
const startWhenReady = (tries = 100) => {
	if (window.Typed || reduceMotion) {
		start();
	} else if (tries) {
		setTimeout(() => startWhenReady(tries - 1), 100);
	}
};

if ('loading' === document.readyState) {
	document.addEventListener('DOMContentLoaded', () => startWhenReady());
} else {
	startWhenReady();
}
