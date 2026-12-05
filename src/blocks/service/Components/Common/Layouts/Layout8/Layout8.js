import { childPrefix } from "../../../../../../utils/data";
import ServiceLink from "../../ServiceLink/ServiceLink";
import Icon from "../../Single/Icon";

const Layout8 = ({ attributes, children }) => {
  const { link, linkIn, isOpenInNewTab } = attributes;
  
  return (
    <div className={`${childPrefix}`}>
      <ServiceLink {...{ link, linkIn, isOpenInNewTab }} />
      <div className="bgLayer" />
      <div className="border" />
      <Icon attributes={attributes} />
      {children}
    </div>
  );
};

export default Layout8;
