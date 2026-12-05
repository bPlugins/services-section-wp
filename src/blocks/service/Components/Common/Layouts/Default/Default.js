import { longArrowToRightIcon } from "../../../../../../utils/icons";
import { childPrefix } from "../../../../../../utils/data";
import Icon from "../../Single/Icon";
import ServiceLink from "../../ServiceLink/ServiceLink";
import { sanitizeURL } from "../../../../../../utils/sanitizeURL";

const Default = ({ attributes, children }) => {
  const { title, isLink = true, link, linkIn, isOpenInNewTab = false } = attributes;

  return (
    <div className={childPrefix}>
      <ServiceLink {...{ link, linkIn, isOpenInNewTab }} />

      <div className="bgLayer"></div>

      <Icon attributes={attributes} />

      {children}

      {isLink && "button" === linkIn && (
        <div className="link">
          {link ? (
            <a
              href={sanitizeURL(link)}
              target={isOpenInNewTab ? "_blank" : "_self"}
              rel={isOpenInNewTab ? "noopener noreferrer" : ""}
            >{longArrowToRightIcon(title)}</a>
          ) : (
            <a>{longArrowToRightIcon(title)}</a>
          )}
        </div>
      )}
    </div>
  );
};
export default Default;
