import { __ } from '@wordpress/i18n';
import { TextControl, TextareaControl } from '@wordpress/components';

import { IconLibrary } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../utils/functions';

/**
 * Per-card settings, rendered by <ItemsPanel /> for each item in `cards`.
 *
 * ItemsPanel passes { attributes, setAttributes, index, … } through untouched.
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
			placeholder={__('Feature title…', 'services-section')}
			value={item?.title || ''}
			onChange={val => setValue(val, 'title')}
		/>

		<TextareaControl
			rows={3}
			label={__('Description', 'services-section')}
			placeholder={__('Feature description…', 'services-section')}
			value={item?.description || ''}
			onChange={val => setValue(val, 'description')}
		/>

		{options?.isButton && <TextControl
			label={__('Button Label', 'services-section')}
			placeholder={__('Learn More', 'services-section')}
			value={item?.btnText || ''}
			onChange={val => setValue(val, 'btnText')}
		/>}

		{(options?.isButton || options?.clickOnCard) && <TextControl
			label={__('Link', 'services-section')}
			placeholder={__('https://example.com', 'services-section')}
			help={__('Supports absolute URLs, /relative paths, #anchors, mailto: and tel:.', 'services-section')}
			value={item?.link || ''}
			onChange={val => setValue(val, 'link')}
		/>}
	</>;
};
export default OneSetting;
