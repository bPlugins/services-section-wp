import { safeInlineHTML } from "../../../../../utils/safeInlineHTML";


const Desc = ({attributes}) => {
    const {  isDesc, desc } = attributes;
    
    return isDesc && desc && <p className='description' dangerouslySetInnerHTML={{ __html: safeInlineHTML(desc) }} />
}
export default Desc;