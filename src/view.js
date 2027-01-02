import { Component } from 'react';
import { createRoot } from 'react-dom';

import Style from './Components/Common/Style';
import ThemeSwitch from './Components/Common/ThemeSwitch';
import './style.scss';
import { syncGoogleFonts } from './utils/googleFonts';
import { safeAttributes } from './utils/safeAttributes';

syncGoogleFonts();

const reduceMotion = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// Shows the plain text from the server when a block cannot be drawn.
class Fallback extends Component {
	constructor(props) {
		super(props);
		this.state = { failed: false };
	}

	static getDerivedStateFromError() {
		return { failed: true };
	}

	render() {
		return this.state.failed ? this.props.text : this.props.children;
	}
}

const start = () => {
	// Two blocks with one id would share their styles, so a repeated or missing id gets a new one.
	const usedIds = new Set();

	document.querySelectorAll('.wp-block-ttb-text-typing').forEach(typingEl => {
		// A block that has already started has no data attribute left.
		if (!typingEl.dataset.attributes) {
			return;
		}

		// Only an id that render.php printed may scope the styles. An id typed into block markup
		// could belong to another part of the page, and the styles would reach the blocks in there.
		if (!/^ttbTextTyping-\d+$/.test(typingEl.id) || usedIds.has(typingEl.id)) {
			typingEl.id = `ttbTextTyping-view-${usedIds.size + 1}`;
		}
		usedIds.add(typingEl.id);

		// One broken block must not stop the others.
		try {
			const attributes = safeAttributes(JSON.parse(typingEl.dataset.attributes));

			createRoot(typingEl).render(<Fallback text={typingEl.textContent.trim()}>
				<Style attributes={attributes} id={typingEl.id} />

				<ThemeSwitch attributes={attributes} still={reduceMotion} />
			</Fallback>);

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
