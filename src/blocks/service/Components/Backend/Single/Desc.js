import { __ } from "@wordpress/i18n";
import { RichText } from "@wordpress/block-editor";

const Desc = ({attributes,setAttributes}) => {
    const {  isDesc, desc } = attributes;
    
    return isDesc && <RichText
        className="description"
        tagName="p"
        value={desc}
        onChange={(val) => setAttributes({ desc: val })}
        placeholder={__("Service Description", "services-section")}
        inlineToolbar
    />
}
export default Desc;