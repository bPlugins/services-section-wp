import { __ } from '@wordpress/i18n';
import { TextControl, TextareaControl } from '@wordpress/components';

import { IconLibrary } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../utils/functions';

/**
 * Per-item settings, rendered by <ItemsPanel /> for each entry in `cards`.
 *
 * ItemsPanel passes { attributes, setAttributes, index, … } through untouched.
 */
const OneSetting = props => {
	const { attributes, setAttributes, index } = props;
	const { cards = [], options = {} } = attributes || {};
	const item = cards[index] || {};

	const setValue = (value, key) => setAttributes({ cards: updateData(cards, value, index, key) });

	return <>
		{/* Only the 'icon' indicator uses this; number/dot are generated. */}
		{'icon' === options?.indicator && <IconLibrary
			label={__('Icon', 'services-section')}
			value={item?.icon}
			onChange={val => setValue(val, 'icon')}
		/>}

		<TextControl
			className='mt10'
			label={__('Title', 'services-section')}
			placeholder={__('Step title…', 'services-section')}
			value={item?.title || ''}
			onChange={val => setValue(val, 'title')}
		/>

		<TextareaControl
			rows={3}
			label={__('Description', 'services-section')}
			placeholder={__('Step description…', 'services-section')}
			value={item?.description || ''}
			onChange={val => setValue(val, 'description')}
		/>

		<TextControl
			label={__('Link', 'services-section')}
			placeholder={__('https://example.com', 'services-section')}
			help={__('Leave empty for no link. Which element becomes clickable is set under General → Link.', 'services-section')}
			value={item?.link || ''}
			onChange={val => setValue(val, 'link')}
		/>
	</>;
};
export default OneSetting;
