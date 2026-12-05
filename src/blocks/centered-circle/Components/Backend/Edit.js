import { useBlockProps } from '@wordpress/block-editor';
import { withSelect } from '@wordpress/data';

import Settings from './Settings/Settings';
import RichTextComponent from './richText/RichText';
import Style from '../Common/Style';
import OneCard from '../Common/centered-circle/OneCard';
import ClipBoard from '../../../../components/ClipBoard';

const Edit = props => {
	const { attributes, setAttributes, clientId, device, CPTType, currentPostId } = props;

	// Shown only inside the shortcode CPT, where this block IS the shortcode.
	const shortcode = `[services_section id=${currentPostId}]`;

	return <>
		<Settings {...{ attributes, setAttributes, device }} />

		<div {...useBlockProps()}>
			{CPTType === 'services_section' && <ClipBoard shortcode={shortcode} />}

			{/* isBackend dims responsively-hidden items instead of removing them. */}
			<Style attributes={attributes} id={`block-${clientId}`} isBackend={true} />

			<OneCard
				attributes={attributes}
				setAttributes={setAttributes}
				RichTextComponent={RichTextComponent}
			/>
		</div>
	</>;
};

/**
 * `device` follows the editor's own preview-device toggle, so the <Device />
 * buttons in the inspector and the responsive values stay in sync.
 *
 * The post id and type drive the shortcode copier, which only appears while editing
 * a `services_section` post.
 */
export default withSelect(select => {
	const { getDeviceType, getCurrentPostId, getCurrentPostType } = select('core/editor');

	return {
		device: getDeviceType()?.toLowerCase(),
		currentPostId: getCurrentPostId?.(),
		CPTType: getCurrentPostType?.()
	};
})(Edit);
