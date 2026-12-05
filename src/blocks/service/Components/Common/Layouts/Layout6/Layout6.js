import { childPrefix } from "../../../../../../utils/data";
import ServiceLink from "../../ServiceLink/ServiceLink";
import Icon from "../../Single/Icon";

const Layout6 = ({ attributes, children }) => {
  const { link, linkIn, isOpenInNewTab } = attributes;

  return (
    <div className={`${childPrefix}`}>
      <ServiceLink {...{ link, linkIn, isOpenInNewTab }} /> 
      
      <div className="bgLayer"></div>
      <div className="cardData">
        <Icon attributes={attributes} />
      </div>
      <div className="cardContent"> {children} </div>
      
    </div>
  );
};


export default Layout6;
