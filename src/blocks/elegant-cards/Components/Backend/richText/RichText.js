import { RichText } from '@wordpress/block-editor';


const RichTextComponent = ({ val, onChange, tagName, className, placeholder, allowedFormats }) => {
	return <RichText
		tagName={tagName}
		className={className}
		placeholder={placeholder}
		allowedFormats={allowedFormats}
		value={val}
		onChange={onChange}
	/>;
};
export default RichTextComponent;
