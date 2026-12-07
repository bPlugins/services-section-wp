import { useState } from "react";

import "./ClipBoard.scss";

/**
 * Inline shortcode copier shown inside the `services_section` shortcode CPT.
 *
 * Every Services block renders this when `CPTType === 'services_section'`, so the
 * post's own `[services_section id=…]` is always one click away regardless of which
 * block the selector inserted. Markup and behaviour are unchanged from the copy that
 * used to live inside the `services` block — it was moved here so the Pro blocks can
 * share it instead of each carrying a duplicate.
 */
/**
 * `navigator.clipboard` only exists in a secure context, so on plain-HTTP sites
 * (local dev domains like `http://example.local`) it is undefined and the copy
 * silently fails. Fall back to the legacy `execCommand('copy')` flow, running it
 * against the button's own document so it also works inside the editor iframe.
 */
const writeToClipboard = async (text, doc) => {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      // Blocked by permissions policy — fall through to execCommand.
    }
  }

  const textarea = doc.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "-9999px";
  doc.body.appendChild(textarea);

  const selection = doc.getSelection();
  const previousRange = selection.rangeCount > 0 ? selection.getRangeAt(0) : null;

  textarea.select();
  textarea.setSelectionRange(0, textarea.value.length);

  let copied = false;
  try {
    copied = doc.execCommand("copy");
  } catch (err) {
    copied = false;
  }

  doc.body.removeChild(textarea);

  if (previousRange) {
    selection.removeAllRanges();
    selection.addRange(previousRange);
  }

  return copied;
};

const ClipBoard = ({ shortcode }) => {
  const [hasCopied, setHasCopied] = useState(false);

  const handleCopy = async (e) => {
    const copied = await writeToClipboard(shortcode, e.target.ownerDocument);

    if (!copied) {
      console.error("Failed to copy shortcode:", shortcode);
      return;
    }

    setHasCopied(true);
    setTimeout(() => setHasCopied(false), 2000);
  };

  return (
    <section className="clipBoard">
      <div className="clipBtnWrapper">
        <p>Copy this shortcode and paste it into your post, page, or text widget content</p>
        <button type="button" onClick={handleCopy}>
          {hasCopied ? "Copied Shortcode!" : shortcode}
        </button>
      </div>
    </section>
  );
};

export default ClipBoard;
