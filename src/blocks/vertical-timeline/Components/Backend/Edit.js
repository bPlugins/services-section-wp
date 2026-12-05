import { useBlockProps } from '@wordpress/block-editor';
import { withSelect } from '@wordpress/data';

import Settings from './Settings/Settings';
import RichTextComponent from './richText/RichText';
import Style from '../Common/Style';
import OneCard from '../Common/vertical-timeline/OneCard';

const Edit = props => {
	const { attributes, setAttributes, clientId, device } = props;

	return <>
		<Settings {...{ attributes, setAttributes, device }} />

		<div {...useBlockProps()}>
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
 */
export default withSelect(select => {
	const { getDeviceType } = select('core/editor');

	return {
		device: getDeviceType()?.toLowerCase()
	};
})(Edit);
