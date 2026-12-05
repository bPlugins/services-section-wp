import { childPrefix } from "../../../../../../utils/data";
import ServiceLink from "../../ServiceLink/ServiceLink";
import Icon from "../../Single/Icon";

const Layout7 = ({ attributes, children }) => {
  const { link, linkIn, isOpenInNewTab } = attributes;
  
  return (
    <div className={childPrefix}>
      <ServiceLink {...{ link, linkIn, isOpenInNewTab }} />
      <div className="bgLayer" />
        <Icon attributes={attributes} />
        {children}
    </div>
  );
};

export default Layout7;
