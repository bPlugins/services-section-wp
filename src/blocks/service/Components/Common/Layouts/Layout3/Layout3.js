import { childPrefix } from "../../../../../../utils/data";
import ServiceLink from "../../ServiceLink/ServiceLink";
import Icon from "../../Single/Icon";

const Layout3 = ({ attributes, children }) => {
  const { link, linkIn, isOpenInNewTab } = attributes;
  
  return (
    <div className={childPrefix}>
      <ServiceLink {...{ link, linkIn, isOpenInNewTab }} />

      <div className="content">
        <Icon attributes={attributes} />
        {children}
      </div>

      <span className="circle-before"></span>
    </div>
  );
};

export default Layout3;
