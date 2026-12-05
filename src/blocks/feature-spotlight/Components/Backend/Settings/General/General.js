import { __ } from '@wordpress/i18n';
import {
	PanelBody,
	PanelRow,
	RangeControl,
	SelectControl,
	ToggleControl,
} from '@wordpress/components';

import { BButtonGroup, Device, IconLibrary, ItemsPanel, Label } from '../../../../../../../../bpl-tools/Components';
import OneSetting from '../../../Common/feature-spotlight/OneSetting';
import { updateData } from '../../../../utils/functions';
import { alignmentOptions, glowPositionOptions, linkOnOptions, newCard, titleTagOptions } from '../../../../utils/options';

const General = ({ attributes, setAttributes, device }) => {
	const { alignment, options = {}, styles = {} } = attributes || {};

	const setOption = (value, ...path) => setAttributes({ options: updateData(options, value, ...path) });
	const setStyle = (value, ...path) => setAttributes({ styles: updateData(styles, value, ...path) });

	return <>
		<PanelBody className='bPlPanelBody' title={__('Spotlight Cards', 'services-section')} initialOpen={true}>
			<ItemsPanel
				design='sortable'
				attributes={attributes}
				setAttributes={setAttributes}
				arrKey='cards'
				itemLabel={__('Tile', 'services-section')}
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

		<PanelBody className='bPlPanelBody' title={__('Corner Glow', 'services-section')} initialOpen={false}>
			<ToggleControl
				label={__('Show Glow', 'services-section')}
				checked={options?.isGlow}
				onChange={val => setOption(val, 'isGlow')}
				__nextHasNoMarginBottom
			/>

			{options?.isGlow && <>
				<SelectControl
					className='mt15'
					label={__('Position', 'services-section')}
					labelPosition='left'
					value={styles?.glow?.position}
					options={glowPositionOptions}
					onChange={val => setStyle(val, 'glow', 'position')}
				/>

				<RangeControl
					className='mt10'
					label={__('Size (px)', 'services-section')}
					value={styles?.glow?.size}
					min={40}
					max={600}
					step={1}
					onChange={val => setStyle(val ?? 200, 'glow', 'size')}
				/>

				<RangeControl
					className='mt15'
					label={__('Offset Outside Corner (px)', 'services-section')}
					help={__('Controls how far the circle extends beyond the corner, leaving only its inner quadrant visible.', 'services-section')}
					value={styles?.glow?.offset}
					min={0}
					max={400}
					step={1}
					onChange={val => setStyle(val ?? 80, 'glow', 'offset')}
				/> 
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

			{options?.isButton && <>
				<ToggleControl
					className='mt10'
					label={__('Show Button Arrow', 'services-section')}
					checked={options?.isBtnIcon}
					onChange={val => setOption(val, 'isBtnIcon')}
					__nextHasNoMarginBottom
				/>

				{options?.isBtnIcon && <IconLibrary
					label={__('Button Arrow', 'services-section')}
					value={options?.btnIcon}
					onChange={val => setOption(val, 'btnIcon')}
				/>}
			</>}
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

			<p className='selectHelp'>{__('Applies to every tile that has a Link set. Add links per tile under Tiles.', 'services-section')}</p>
		</PanelBody>

	</>;
};
export default General;
