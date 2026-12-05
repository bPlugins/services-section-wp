import { __ } from '@wordpress/i18n';
import { TextControl, TextareaControl } from '@wordpress/components';

import { IconLibrary } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../utils/functions';

/**
 * Per-card settings, rendered by <ItemsPanel /> for each entry in `cards`.
 *
 * ItemsPanel passes { attributes, setAttributes, index, … } through untouched.
 *
 * Only content is per card; the glow, icon tile and button styling are block-level,
 * matching how every element in this plugin family splits per-item content from
 * shared styling.
 */
const OneSetting = props => {
	const { attributes, setAttributes, index } = props;
	const { cards = [], options = {} } = attributes || {};
	const item = cards[index] || {};

	const setValue = (value, key) => setAttributes({ cards: updateData(cards, value, index, key) });

	return <>
		<IconLibrary
			label={__('Icon', 'services-section')}
			value={item?.icon}
			onChange={val => setValue(val, 'icon')}
		/>

		<TextControl
			className='mt10'
			label={__('Title', 'services-section')}
			placeholder={__('Card title…', 'services-section')}
			value={item?.title || ''}
			onChange={val => setValue(val, 'title')}
		/>

		<TextareaControl
			rows={3}
			label={__('Description', 'services-section')}
			placeholder={__('Card description…', 'services-section')}
			value={item?.description || ''}
			onChange={val => setValue(val, 'description')}
		/>

		{options?.isButton && <TextControl
			label={__('Button Label', 'services-section')}
			placeholder={__('Get started', 'services-section')}
			value={item?.btnText || ''}
			onChange={val => setValue(val, 'btnText')}
		/>}

		{/* Not gated on isButton: this one link also drives the icon and the title. */}
		<TextControl
			label={__('Link', 'services-section')}
			placeholder={__('https://example.com', 'services-section')}
			help={__('Leave empty for no link. Which element becomes clickable is set under General → Link. Supports absolute URLs, /relative paths, #anchors, mailto: and tel:.', 'services-section')}
			value={item?.link || ''}
			onChange={val => setValue(val, 'link')}
		/>
	</>;
};
export default OneSetting;
