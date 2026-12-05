import { __ } from '@wordpress/i18n';
import {
	PanelBody,
	PanelRow,
	RangeControl,
	SelectControl,
	ToggleControl,
} from '@wordpress/components';

import { BButtonGroup, Device, ItemsPanel, Label } from '../../../../../../../../bpl-tools/Components';
import OneSetting from '../../../Common/ribbon-cards/OneSetting';
import { updateData } from '../../../../utils/functions';
import { alignmentOptions, linkOnOptions, newCard, ribbonPositionOptions, titleTagOptions } from '../../../../utils/options';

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

			<PanelRow className='mt20 mb5'>
				<Label className=''>{__('Container Width', 'services-section')}</Label>
				<Device />
			</PanelRow>
		

			<BButtonGroup
				className='mt20'
				label={__('Content', 'services-section')}
				value={alignment}
				options={alignmentOptions}
				isIcon={true}
				onChange={val => setAttributes({ alignment: val })}
			/>
		</PanelBody>

		<PanelBody className='bPlPanelBody' title={__('Ribbon', 'services-section')} initialOpen={false}>
			<ToggleControl
				label={__('Show Ribbon', 'services-section')}
				checked={options?.isRibbon}
				onChange={val => setOption(val, 'isRibbon')}
				__nextHasNoMarginBottom
			/>

			{options?.isRibbon && <>
				<SelectControl
					className='mt15'
					label={__('Position', 'services-section')}
					labelPosition='left'
					value={styles?.ribbon?.position}
					options={ribbonPositionOptions}
					onChange={val => setStyle(val, 'ribbon', 'position')}
				/>

				<RangeControl
					className='mt10'
					label={__('Width (px)', 'services-section')}
					help={__('Length of the band. It must overshoot the corner to stay clipped into a fold.', 'services-section')}
					value={styles?.ribbon?.width}
					min={40}
					max={400}
					step={1}
					onChange={val => setStyle(val ?? 130, 'ribbon', 'width')}
				/>

				<RangeControl
					className='mt15'
					label={__('Thickness (px)', 'services-section')}
					value={styles?.ribbon?.size}
					min={12}
					max={120}
					step={1}
					onChange={val => setStyle(val ?? 30, 'ribbon', 'size')}
				/>

				<RangeControl
					className='mt15'
					label={__('Distance From Corner (px)', 'services-section')}
					value={styles?.ribbon?.offset}
					min={0}
					max={160}
					step={1}
					onChange={val => setStyle(val ?? 16, 'ribbon', 'offset')}
				/>

				<RangeControl
					className='mt15'
					label={__('Angle (deg)', 'services-section')}
					value={styles?.ribbon?.angle}
					min={0}
					max={90}
					step={1}
					onChange={val => setStyle(val ?? 45, 'ribbon', 'angle')}
				/>

				<p className='selectHelp'>{__('45° runs the band corner to corner. The label of each card is set per card, under Cards.', 'services-section')}</p>
			</>}
		</PanelBody>

		<PanelBody className='bPlPanelBody' title={__('Elements', 'services-section')} initialOpen={false}>
			<ToggleControl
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

			<p className='selectHelp'>{__('The original layout has no button, so it starts hidden. Turn it on to add a labelled call to action to every card.', 'services-section')}</p>
		</PanelBody>

		<PanelBody className='bPlPanelBody' title={__('Link', 'services-section')} initialOpen={false}>
			<SelectControl
				label={__('Clickable Element', 'services-section')}
				help={__('The button, when shown, is always clickable.', 'services-section')}
				value={options?.linkOn}
				options={linkOnOptions}
				onChange={val => setOption(val, 'linkOn')}
			/>

			<ToggleControl
				className='mt15'
				label={__('Open in New Tab', 'services-section')}
				checked={options?.openInNewTab}
				onChange={val => setOption(val, 'openInNewTab')}
				__nextHasNoMarginBottom
			/>

			<p className='selectHelp'>{__('Applies to every card that has a Link set. Add links per card under Cards.', 'services-section')}</p>
		</PanelBody>
	</>;
};
export default General;
