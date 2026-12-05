import { __ } from '@wordpress/i18n';
import {
	PanelBody,
	PanelRow,
	RangeControl,
	SelectControl,
	TextControl,
	TextareaControl,
	ToggleControl,
	__experimentalUnitControl as UnitControl
} from '@wordpress/components';

import { BButtonGroup, Device, ItemsPanel, Label } from '../../../../../../../../bpl-tools/Components';
import { emUnit, perUnit, pxUnit, remUnit, vwUnit } from '../../../../../../../../bpl-tools/utils/options';
import OneSetting from '../../../Common/elegant-cards/OneSetting';
import { updateData } from '../../../../utils/functions';
import { alignmentOptions, headingTagOptions, newCard, titleTagOptions } from '../../../../utils/options';

const General = ({ attributes, setAttributes, device }) => {
	const { alignment, header = {}, options = {}, styles = {} } = attributes || {};

	const setHeader = (value, ...path) => setAttributes({ header: updateData(header, value, ...path) });
	const setOption = (value, ...path) => setAttributes({ options: updateData(options, value, ...path) });
	const setStyle = (value, ...path) => setAttributes({ styles: updateData(styles, value, ...path) });

	return <>
		<PanelBody className='bPlPanelBody' title={__('Section Header', 'services-section')} initialOpen={true}>
			<ToggleControl
				label={__('Show Header', 'services-section')}
				checked={options?.isHeader}
				onChange={val => setOption(val, 'isHeader')}
				__nextHasNoMarginBottom
			/>

			{options?.isHeader && <>
				<ToggleControl
					className='mt15'
					label={__('Show Eyebrow', 'services-section')}
					checked={options?.isEyebrow}
					onChange={val => setOption(val, 'isEyebrow')}
					__nextHasNoMarginBottom
				/>

				{options?.isEyebrow && <TextControl
				
					className='mt15'
					label={__('Eyebrow', 'services-section')}
					placeholder={__('What We Offer', 'services-section')}
					value={header?.eyebrow || ''}
					onChange={val => setHeader(val, 'eyebrow')}
				/>}

				<ToggleControl
					className='mt15'
					label={__('Show Heading', 'services-section')}
					checked={options?.isHeading}
					onChange={val => setOption(val, 'isHeading')}
					__nextHasNoMarginBottom
				/>

				{options?.isHeading && <>
					<TextareaControl
						className='mt15'
						rows={2}
						label={__('Heading', 'services-section')}
						placeholder={__('Crafted services for discerning brands', 'services-section')}
						value={header?.heading || ''}
						onChange={val => setHeader(val, 'heading')}
					/>

					<SelectControl className="mt15"
						label={__('Heading Tag', 'services-section')}
						labelPosition='left'
						value={options?.headingTag}
						options={headingTagOptions}
						onChange={val => setOption(val, 'headingTag')}
					/>
				</>}

				<PanelRow className='mt20 mb5'>
					<Label className=''>{__('Header Max Width', 'services-section')}</Label>
					<Device />
				</PanelRow>
				<UnitControl
					value={styles?.head?.maxWidth?.[device]}
					units={[pxUnit(620), perUnit(100), remUnit(39), emUnit(39), vwUnit(100)]}
					onChange={val => setStyle(val, 'head', 'maxWidth', device)}
				/>

				<BButtonGroup
					className='mt20'
					label={__('Alignment', 'services-section')}
					value={styles?.head?.alignment}
					options={alignmentOptions}
					isIcon={true}
					onChange={val => setStyle(val, 'head', 'alignment')}
				/>
			</>}
		</PanelBody>

		<PanelBody className='bPlPanelBody' title={__('Cards', 'services-section')} initialOpen={false}>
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
				label={__('Alignment', 'services-section')}
				value={alignment}
				options={alignmentOptions}
				isIcon={true}
				onChange={val => setAttributes({ alignment: val })}
			/>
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

			{options?.isButton && <ToggleControl
				className='mt10'
				label={__('Open in New Tab', 'services-section')}
				checked={options?.openInNewTab}
				onChange={val => setOption(val, 'openInNewTab')}
				__nextHasNoMarginBottom
			/>}
		</PanelBody>
 
	</>
};
export default General;
