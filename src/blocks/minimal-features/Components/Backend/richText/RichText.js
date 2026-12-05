import { RichText } from '@wordpress/block-editor';

/**
 * Thin adapter so OneCard can stay agnostic of @wordpress/block-editor.
 *
 * `val` (not `value`) mirrors the info-cards convention and keeps the prop from
 * colliding with the DOM `value` attribute when the tagName is an input-like tag.
 */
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
