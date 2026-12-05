import { childPrefix } from "../../../../../../utils/data";
import ServiceLink from "../../ServiceLink/ServiceLink";
import Icon from "../../Single/Icon";
const Layout2 = ({ attributes, children }) => {
  const { link, linkIn, isOpenInNewTab } = attributes;
  
  return (
    <div className={childPrefix}>
      <ServiceLink {...{ link, linkIn, isOpenInNewTab }} />

      <div className="bgLayer"></div>

      <Icon attributes={attributes} />

      <div className="content">{children}</div>
    </div>
  );
};

export default Layout2;
