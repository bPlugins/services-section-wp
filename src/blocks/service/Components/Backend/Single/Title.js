import { __ } from "@wordpress/i18n";
import { RichText } from "@wordpress/block-editor";

const Title = ({attributes,setAttributes}) => {
    const { isTitle, title } = attributes;
    
    return isTitle && <RichText
        className="title"
        tagName="h3"
        value={title}
        onChange={(val) => setAttributes({ title: val })}
        placeholder={__("Service Title", "services-section")}
        inlineToolbar
    />
}
export default Title;