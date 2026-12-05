import { escapeHTML } from "../../../../../../../bpl-tools/utils/common";


const Desc = ({attributes}) => {
    const {  isDesc, desc } = attributes;
    
    return isDesc && desc && <p className='description' dangerouslySetInnerHTML={{ __html: escapeHTML(desc) }} />
}
export default Desc;