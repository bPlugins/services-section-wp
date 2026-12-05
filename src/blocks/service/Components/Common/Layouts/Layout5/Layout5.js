import { childPrefix } from "../../../../../../utils/data";
import ServiceLink from "../../ServiceLink/ServiceLink";
import Icon from "../../Single/Icon";

const Layout5 = ({ attributes, children }) => {
  const { link, linkIn, isOpenInNewTab } = attributes;
  
  return (
    <div className={`${childPrefix}`}>
      <ServiceLink {...{ link, linkIn, isOpenInNewTab }} />
      <div className="contentBox">
        <Icon attributes={attributes} />
        {children}
      </div>
    </div>
  );
};

export default Layout5;
