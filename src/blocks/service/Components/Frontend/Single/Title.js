import { useEffect, useState } from "react";
import { sanitizeURL } from "../../../../../utils/sanitizeURL";
import { safeInlineHTML } from "../../../../../utils/safeInlineHTML";

const Title = ({ attributes }) => {
  const { isTitle, title, link, linkIn, isOpenInNewTab = false } = attributes;
  const [isEditor, setIsEditor] = useState(false);

  useEffect(() => {
    try {
      const wpSettings = wp?.data?.select('core/block-editor')?.getSettings();
      if (wpSettings !== undefined) {
        setIsEditor(true);
      }
    } catch (e) {
      setIsEditor(false);
    }
  }, []);

  if (!isTitle || !title) return null;

  const titleHTML = (
    <h3
      className="title"
      dangerouslySetInnerHTML={{ __html: safeInlineHTML(title) }}
    />
  );

  return (
    <>
      {linkIn === "title" && link && !isEditor ? (
        <a
          href={sanitizeURL(link)}
          target={isOpenInNewTab ? "_blank" : "_self"}
          rel={isOpenInNewTab ? "noopener noreferrer" : ""}
        >
          {titleHTML}
        </a>
      ) : (
        titleHTML
      )}
    </>
  );
};

export default Title;

