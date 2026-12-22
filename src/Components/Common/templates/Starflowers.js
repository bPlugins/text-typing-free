import { sanitizeTypedHtml } from '../../../utils/sanitizeTypedHtml';
import { useEffect, useRef, useState } from "react";
import { prefix } from "../../../utils/data";
import './themeStyles/StarFlower.css';

const colors = [
  { main: "#FBDB4A", shades: ["#FAE073", "#FCE790", "#FADD65", "#E4C650"] },
  { main: "#F3934A", shades: ["#F7B989", "#F9CDAA", "#DD8644", "#F39C59"] },
  { main: "#EB547D", shades: ["#EE7293", "#F191AB", "#D64D72", "#C04567"] },
  { main: "#9F6AA7", shades: ["#B084B6", "#C19FC7", "#916198", "#82588A"] },
  { main: "#5476B3", shades: ["#6382B9", "#829BC7", "#4D6CA3", "#3E5782"] },
  { main: "#2BB19B", shades: ["#4DBFAD", "#73CDBF", "#27A18D", "#1F8171"] },
  { main: "#70B984", shades: ["#7FBE90", "#98CBA6", "#68A87A", "#5E976E"] }
];

const shapes = ["■", "▲", "▼", "◆", "◢", "◣", "◤", "◥", "★"];

// Star Flower animates one letter at a time, so a typing line is split into
// letters (each remembering its <b>/<i>/... wrappers) and line breaks. The line
// goes through the same allowlist as the other themes first, so <br> and simple
// formatting work while anything else stays plain text.
const toLetterTokens = (text) => {
  const tokens = [];
  const walk = (node, wrappers) => {
    node.childNodes.forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        child.textContent.split("").forEach((char) => tokens.push({ char, wrappers }));
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        if ("BR" === child.tagName) {
          tokens.push({ br: true });
        } else {
          walk(child, [...wrappers, child.tagName]);
        }
      }
    });
  };
  const doc = new DOMParser().parseFromString(sanitizeTypedHtml(text), "text/html");
  walk(doc.body, []);
  return tokens;
};

// Re-create the <b>, <i>, ... wrappers around one letter (no attributes kept).
const wrapLetter = (letter, wrappers) =>
  wrappers.reduceRight((inner, tag) => {
    const wrapper = letter.ownerDocument.createElement(tag);
    wrapper.appendChild(inner);
    return wrapper;
  }, letter);

const Starflower = ({ attributes }) => {
  const { typingContents, textAlignment, themes = {}, color, prefixText, suffixText, backDelay, startDelay, loopCount, isLoop, isRandomColor = true, typeSpeed } = attributes;
  const { theme } = themes;

  const textRef = useRef(null);
  const offscreenTextRef = useRef(null);
  const lettersRef = useRef([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [completedLoops, setCompletedLoops] = useState(0);


  useEffect(() => {
    if (!typingContents || typingContents.length === 0) return;

    const timer = setTimeout(() => {
      animateFullText(typingContents[0].text);
    }, startDelay);

    return () => clearTimeout(timer);
  }, []);

  // currentIndex change হলে animate হবে
  useEffect(() => {
    if (!typingContents || typingContents.length === 0) return;
    if (currentIndex === 0 && completedLoops === 0) return;

    // ✅ Stop condition (loopCount != 0 হলে)
    if (!isLoop) return;
    if (loopCount !== 0 && completedLoops >= loopCount) return;

    animateFullText(typingContents[currentIndex].text);
  }, [currentIndex, completedLoops]);

  useEffect(() => {
    if (textAlignment && textRef.current) {
      textRef.current.style.textAlign = textAlignment;
    }
  }, [textAlignment]);

  const animateFullText = (text) => {
    if (!text || isAnimating) return;

    setIsAnimating(true);
    lettersRef.current = [];
    textRef.current.innerHTML = "";
    offscreenTextRef.current.innerHTML = "";

    const tokens = toLetterTokens(text);
    if (!tokens.length) {
      setIsAnimating(false);
      return;
    }
    let letterIndex = 0;

    tokens.forEach((token, i) => {
      setTimeout(() => {
        if (token.br) {
          textRef.current?.appendChild(document.createElement("br"));
          offscreenTextRef.current?.appendChild(document.createElement("br"));
        } else {
          const formattedChar = token.char === " " ? "\u00A0" : token.char;
          const letter = document.createElement("span");
          const oLetter = document.createElement("span");
          letter.textContent = formattedChar;
          oLetter.textContent = formattedChar;

          const colorValue = isRandomColor ? colors[letterIndex % colors.length] : color;
          letterIndex++;
          letter.style.color = colorValue.main;

          if (textRef.current) {
            textRef.current.appendChild(wrapLetter(letter, token.wrappers));
          }

          if (offscreenTextRef.current) {
            offscreenTextRef.current.appendChild(wrapLetter(oLetter, token.wrappers));
          }

          lettersRef.current.push({ onScreen: letter, offScreen: oLetter, char: formattedChar });

          animateLetterIn(letter);
        }

        if (i === tokens.length - 1) {
          setTimeout(() => {
            setIsAnimating(false);

            // ✅ Next Index
            if (currentIndex === typingContents.length - 1) {
              // এক রাউন্ড শেষ
              setCompletedLoops(prev => prev + 1);

              // Infinity হলে আবার 0
              if (loopCount === 0 || completedLoops + 1 < loopCount) {
                setCurrentIndex(0);
              }
            } else {
              // পরের index এ যাবে
              setCurrentIndex(prev => prev + 1);
            }

          }, backDelay);
        }
      }, i * typeSpeed);
    });
  };


  const animateLetterIn = (letter) => {
    const yOffset = (0.5 + Math.random() * 0.5) * 50;
    const rotation = -50 + Math.random() * 100;
    const inOut = "cubic-bezier(0.65, 0, 0.35, 1)";

    letter.animate(
      [{ scale: 0, opacity: 0 }, { scale: 1, opacity: 1 }],
      { duration: 400, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)", fill: "backwards" }
    );
    letter.animate(
      [
        { translate: "0 0", easing: inOut },
        { translate: `0 ${-yOffset}px`, easing: inOut },
        { translate: "0 0" }
      ],
      { duration: 400 }
    );
    letter.animate(
      [
        { rotate: "0deg", easing: inOut },
        { rotate: `${rotation}deg`, easing: inOut },
        { rotate: "0deg" }
      ],
      { duration: 400 }
    );

    generateConfetti(letter);
  };

  const generateConfetti = (letter) => {
    // Use the letter's OWN document/window so confetti works both on the
    // frontend and inside the editor iframe (WP 6.3+ iframes the canvas).
    // Referencing the global `document`/`window` here would append confetti to
    // the outer document while positioning it with iframe-relative coordinates.
    const ownerDoc = letter.ownerDocument;
    const ownerWin = ownerDoc.defaultView || window;

    for (let i = 0; i < 10 + Math.floor(Math.random() * 2); i++) {
      const confetti = ownerDoc.createElement("span");
      confetti.textContent = shapes[Math.floor(Math.random() * shapes.length)];
      confetti.style.position = "absolute";
      confetti.style.color = colors[Math.floor(Math.random() * colors.length)].main;
      confetti.style.fontSize = "25px";
      confetti.style.pointerEvents = "none";
      confetti.style.zIndex = "9999";
      confetti.classList.add('noornabi_shapes');

      ownerDoc.body.appendChild(confetti);

      const rect = letter.getBoundingClientRect();
      confetti.style.left = `${rect.left + rect.width / 2 + ownerWin.scrollX}px`;
      confetti.style.top = `${rect.top + rect.height / 2 + ownerWin.scrollY}px`;

      const xDirection = (Math.random() - 0.5) * 200;
      const yDirection = (Math.random() - 0.5) * 200;

      const animation = confetti.animate(
        [
          { transform: "translate(0, 0) scale(1)", opacity: 1 },
          { transform: `translate(${xDirection}px, ${yDirection}px) scale(0.5)`, opacity: 0 }
        ],
        { duration: 1000, easing: "cubic-bezier(0.5, 1, 0.89, 1)", fill: "forwards" }
      );
      animation.onfinish = () => confetti.remove();
    }
  };

  return (
    <div className={`${prefix} ${theme}`}>
      <div className="starFlower-inline">
        {prefixText && (
          <span className="prefixText" dangerouslySetInnerHTML={{ __html: sanitizeTypedHtml(prefixText) + " " }} />
        )}
        <span ref={offscreenTextRef} className="bpttb-offscreen-text offscreen-text" />
        <span ref={textRef} className="bpttb-textAnimate textAnimate" />
        {suffixText && (
          <span className="suffixText" style={{ marginTop: '5px' }} dangerouslySetInnerHTML={{ __html: " " + sanitizeTypedHtml(suffixText) }} />
        )}
      </div>
    </div>
  );
};

export default Starflower;
