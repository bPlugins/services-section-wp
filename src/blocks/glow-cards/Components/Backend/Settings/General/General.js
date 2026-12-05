import { __ } from '@wordpress/i18n';
import {
	PanelBody,
	PanelRow,
	RangeControl,
	SelectControl,
	ToggleControl,
} from '@wordpress/components';

import { BButtonGroup, Device, IconLibrary, ItemsPanel, Label } from '../../../../../../../../bpl-tools/Components';
import OneSetting from '../../../Common/glow-cards/OneSetting';
import { updateData } from '../../../../utils/functions';
import { alignmentOptions, newCard, titleTagOptions } from '../../../../utils/options';

const General = ({ attributes, setAttributes, device }) => {
	const { alignment, options = {}, styles = {} } = attributes || {};

	const setOption = (value, ...path) => setAttributes({ options: updateData(options, value, ...path) });
	const setStyle = (value, ...path) => setAttributes({ styles: updateData(styles, value, ...path) });

	return <>
		<PanelBody className='bPlPanelBody' title={__('Cards', 'services-section')} initialOpen={true}>
			<ItemsPanel
				design='sortable'
				attributes={attributes}
				setAttributes={setAttributes}
				arrKey='cards'
				itemLabel={__('Card', 'services-section')}
				title='title'
				newItem={newCard}
				ItemSettings={OneSetting}
			/>
		</PanelBody>

		<PanelBody className='bPlPanelBody' title={__('Layout', 'services-section')} initialOpen={false}>
			<PanelRow>
				<Label className=''>{__('Columns', 'services-section')}</Label>
				<Device />
			</PanelRow>
			<RangeControl
				value={styles?.columns?.[device]}
				min={1}
				max={6}
				step={1}
				onChange={val => setStyle(val || 1, 'columns', device)}
			/>

			<PanelRow className='mt15'>
				<Label className=''>{__('Column Gap', 'services-section')}</Label>
				<Device />
			</PanelRow>
			<RangeControl
				value={styles?.columnGap?.[device]}
				min={0}
				max={200}
				step={1}
				onChange={val => setStyle(val ?? 0, 'columnGap', device)}
			/>

			<PanelRow className='mt15'>
				<Label className=''>{__('Row Gap', 'services-section')}</Label>
				<Device />
			</PanelRow>
			<RangeControl
				value={styles?.rowGap?.[device]}
				min={0}
				max={200}
				step={1}
				onChange={val => setStyle(val ?? 0, 'rowGap', device)}
			/>

		

			<BButtonGroup
				className='mt20'
				label={__('Content', 'services-section')}
				value={alignment}
				options={alignmentOptions}
				isIcon={true}
				onChange={val => setAttributes({ alignment: val })}
			/>
		</PanelBody>

		<PanelBody className='bPlPanelBody' title={__('Elements', 'services-section')} initialOpen={false}>
			<ToggleControl
				label={__('Show Glow', 'services-section')}
				help={__('The corner light that fades in on hover.', 'services-section')}
				checked={options?.isGlow}
				onChange={val => setOption(val, 'isGlow')}
				__nextHasNoMarginBottom
			/>

			<ToggleControl
				className='mt10'
				label={__('Show Icon', 'services-section')}
				checked={options?.isIcon}
				onChange={val => setOption(val, 'isIcon')}
				__nextHasNoMarginBottom
			/>

			<ToggleControl
				className='mt10'
				label={__('Show Title', 'services-section')}
				checked={options?.isTitle}
				onChange={val => setOption(val, 'isTitle')}
				__nextHasNoMarginBottom
			/>

			{options?.isTitle && <SelectControl
				className='mt10'
				label={__('Title Tag', 'services-section')}
				labelPosition='left'
				value={options?.titleTag}
				options={titleTagOptions}
				onChange={val => setOption(val, 'titleTag')}
			/>}

			<ToggleControl
				className='mt10'
				label={__('Show Description', 'services-section')}
				checked={options?.isDescription}
				onChange={val => setOption(val, 'isDescription')}
				__nextHasNoMarginBottom
			/>

			<ToggleControl
				className='mt10'
				label={__('Show Button', 'services-section')}
				checked={options?.isButton}
				onChange={val => setOption(val, 'isButton')}
				__nextHasNoMarginBottom
			/>
		</PanelBody>

		{options?.isButton && <PanelBody className='bPlPanelBody' title={__('Button', 'services-section')} initialOpen={false}>
			<ToggleControl
				label={__('Show Arrow Icon', 'services-section')}
				checked={options?.isBtnIcon}
				onChange={val => setOption(val, 'isBtnIcon')}
				__nextHasNoMarginBottom
			/>

			{options?.isBtnIcon && <IconLibrary
				className='mt10'
				label={__('Arrow Icon', 'services-section')}
				value={options?.btnIcon}
				onChange={val => setOption(val, 'btnIcon')}
			/>}

			<ToggleControl
				className='mt15'
				label={__('Open in New Tab', 'services-section')}
				checked={options?.openInNewTab}
				onChange={val => setOption(val, 'openInNewTab')}
				__nextHasNoMarginBottom
			/>

			<p className='selectHelp'>{__('Set each card’s label and link under Cards.', 'services-section')}</p>
		</PanelBody>}

	</>;
};
export default General;
