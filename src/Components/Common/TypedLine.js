import { useEffect, useRef } from 'react';
import { sanitizeTypedHtml } from '../../utils/sanitizeTypedHtml';

/**
 * The typing line of every theme that uses typed.js.
 *
 * @props attributes: the block's attributes
 * @props color: color of a line without its own; leave it out to keep the theme's color
 * @props cursorStyle: extra styles for the cursor
 * @props options: extra typed.js options
 * @props still: show the first line as plain text (reduced motion)
 */
const TypedLine = ({ attributes, color, cursorStyle, options, still, ...props }) => {
	const { typingContents, typeSpeed, startDelay, backSpeed, backDelay, isShuffle, isFadeOut, fadeOutDelay, isLoop, loopCount, isCursor, cursorChar } = attributes;
	const ref = useRef(null);

	useEffect(() => {
		if (still) return undefined;

		const typed = new window.Typed(ref.current, {
			strings: typingContents.map(({ text }) => sanitizeTypedHtml(text)),
			typeSpeed,
			startDelay,
			backSpeed,
			backDelay,
			shuffle: isShuffle,
			fadeOut: isFadeOut,
			fadeOutDelay,
			loop: isLoop,
			loopCount: 0 === loopCount ? Infinity : loopCount,
			showCursor: isCursor,
			cursorChar: sanitizeTypedHtml(cursorChar),
			autoInsertCss: false,
			contentType: 'html',
			preStringTyped: (pos, self) => {
				const line = typingContents[self?.sequence[pos]];
				if (!line || !color) return;
				self.el.style.color = line.color || color;
				if (isCursor && self.cursor) {
					Object.assign(self.cursor.style, { color: line.color || color }, cursorStyle);
				}
			},
			...options,
		});

		return () => typed.destroy();
	}, [still, color, typingContents, typeSpeed, startDelay, backSpeed, backDelay, isShuffle, isFadeOut, fadeOutDelay, isLoop, loopCount, isCursor, cursorChar]);

	if (still) {
		const { text, color: lineColor } = typingContents[0];
		return <span {...props} style={color ? { color: lineColor || color } : undefined} dangerouslySetInnerHTML={{ __html: sanitizeTypedHtml(text) }} />;
	}

	return <span {...props} ref={ref}></span>;
};

export default TypedLine;
