import { sanitizeURL } from "../../../../../utils/sanitizeURL";

const Icon = ({attributes}) => {
    const {  isIcon, isUpIcon, icon, upIcon } = attributes;

return isIcon && <div className="icon">
      {isUpIcon ? (
        <img src={sanitizeURL(upIcon?.url)} alt={upIcon?.alt} />
      ) : (
        icon?.class && <><i className={icon?.class}></i></> 
      )}
    </div>
}
export default Icon;