import { __ } from '@wordpress/i18n';
import {
	PanelBody,
	PanelRow,
	RangeControl,
	SelectControl,
	BorderControl as StableBorderControl,
	__experimentalBorderControl as ExperimentalBorderControl,
	__experimentalUnitControl as UnitControl
} from '@wordpress/components';

import {
	Background,
	BoxControl,
	ColorControl,
	Device,
	Label,
	ShadowControl,
	Typography
} from '../../../../../../../../bpl-tools/Components';
import { emUnit, perUnit, pxUnit, remUnit } from '../../../../../../../../bpl-tools/utils/options';
import { updateData } from '../../../../utils/functions';
import { lineStyleOptions } from '../../../../utils/options';

const BorderControl = StableBorderControl || ExperimentalBorderControl;

const Style = ({ attributes, setAttributes, device }) => {
	const { options = {}, styles = {} } = attributes || {};

	const setStyle = (value, ...path) => setAttributes({ styles: updateData(styles, value, ...path) });

	const sizeUnits = [pxUnit(), perUnit(), emUnit(), remUnit()];
	const isGradientLine = 'gradient' === (styles?.line?.style || 'gradient');

	return <>
		{/* ------------------------------- Container ------------------------------ */}
		<PanelBody className='bPlPanelBody' title={__('Container', 'services-section')} initialOpen={true}>
			<Background
				label={__('Background', 'services-section')}
				value={styles?.bg}
				onChange={val => setStyle(val, 'bg')}
			/>

			<ColorControl
				className='mt15'
				label={__('Base Text Color', 'services-section')}
				value={styles?.color}
				onChange={val => setStyle(val, 'color')}
			/>

			<PanelRow className='mt20 mb5'>
				<Label className=''>{__('Padding', 'services-section')}</Label>
				<Device />
			</PanelRow>
			<BoxControl
				values={styles?.padding?.[device]}
				onChange={val => setStyle(val, 'padding', device)}
			/>

			<PanelRow className='mt20 mb5'>
				<Label className=''>{__('Margin', 'services-section')}</Label>
				<Device />
			</PanelRow>
			<BoxControl
				values={styles?.margin?.[device]}
				onChange={val => setStyle(val, 'margin', device)}
			/>

			<RangeControl
				className='mt15'
				label={__('Transition Duration (ms)', 'services-section')}
				value={styles?.transition}
				min={0}
				max={2000}
				step={10}
				onChange={val => setStyle(val ?? 0, 'transition')}
			/>
		</PanelBody>

		{/* ----------------------------- Timeline Line ---------------------------- */}
		{options?.isLine && <PanelBody className='bPlPanelBody' title={__('Timeline Line', 'services-section')} initialOpen={false}>
			<SelectControl
				label={__('Style', 'services-section')}
				labelPosition='left'
				value={styles?.line?.style}
				options={lineStyleOptions}
				onChange={val => setStyle(val, 'line', 'style')}
			/>

			<UnitControl
				className='mt15'
				label={__('Width', 'services-section')}
				labelPosition='left'
				help={__('The line stays centred under the indicator at any width.', 'services-section')}
				value={styles?.line?.width}
				units={sizeUnits}
				onChange={val => setStyle(val, 'line', 'width')}
			/>

			<UnitControl
				className='mt15'
				label={__('Top / Bottom Inset', 'services-section')}
				labelPosition='left'
				value={styles?.line?.inset}
				units={sizeUnits}
				onChange={val => setStyle(val, 'line', 'inset')}
			/>

			{isGradientLine ?
				<Background
					label={__('Fill', 'services-section')}
					value={styles?.line?.bg}
					onChange={val => setStyle(val, 'line', 'bg')}
				/> :
				<ColorControl
					className='mt15'
					label={__('Color', 'services-section')}
					value={styles?.line?.color}
					onChange={val => setStyle(val, 'line', 'color')}
				/>
			}
		</PanelBody>}

		{/* ------------------------------- Indicator ------------------------------ */}
		{options?.isIndicator && <PanelBody className='bPlPanelBody' title={__('Indicator', 'services-section')} initialOpen={false}>
			<RangeControl
				label={__('Circle Size (px)', 'services-section')}
				value={styles?.indicator?.size}
				min={16}
				max={200}
				step={1}
				onChange={val => setStyle(val ?? 56, 'indicator', 'size')}
			/>

			{'icon' === options?.indicator && <RangeControl
				className='mt15'
				label={__('Icon Size (px)', 'services-section')}
				value={styles?.indicator?.iconSize}
				min={8}
				max={160}
				step={1}
				onChange={val => setStyle(val ?? 26, 'indicator', 'iconSize')}
			/>}

			{'dot' === options?.indicator && <RangeControl
				className='mt15'
				label={__('Dot Size (px)', 'services-section')}
				value={styles?.indicator?.dotSize}
				min={2}
				max={120}
				step={1}
				onChange={val => setStyle(val ?? 14, 'indicator', 'dotSize')}
			/>}

			{'number' === options?.indicator && <Typography
				label={__('Number Typography', 'services-section')}
				value={styles?.indicator?.numberTypo}
				onChange={val => setStyle(val, 'indicator', 'numberTypo')}
			/>}

			<ColorControl
				className='mt15'
				label={__('Color', 'services-section')}
				help={__('Also fills the dot indicator.', 'services-section')}
				value={styles?.indicator?.color}
				onChange={val => setStyle(val, 'indicator', 'color')}
			/>

			<ColorControl
				label={__('Hover Color', 'services-section')}
				value={styles?.indicator?.hoverColor}
				onChange={val => setStyle(val, 'indicator', 'hoverColor')}
			/>

			<Background
				label={__('Background', 'services-section')}
				value={styles?.indicator?.bg}
				onChange={val => setStyle(val, 'indicator', 'bg')}
			/>

			<Background
				label={__('Hover Background', 'services-section')}
				value={styles?.indicator?.hoverBg}
				onChange={val => setStyle(val, 'indicator', 'hoverBg')}
			/>

			<BoxControl
				className='mt15'
				label={__('Border Radius', 'services-section')}
				values={styles?.indicator?.radius}
				onChange={val => setStyle(val, 'indicator', 'radius')}
			/>

			<Label className='mt15 mb5'>{__('Border', 'services-section')}</Label>
			<BorderControl
				value={styles?.indicator?.border}
				onChange={val => setStyle(val, 'indicator', 'border')}
				withSlider={true}
				__next40pxDefaultSize
			/>

			<ColorControl
				className='mt15'
				label={__('Hover Border Color', 'services-section')}
				value={styles?.indicator?.hoverBorderColor}
				onChange={val => setStyle(val, 'indicator', 'hoverBorderColor')}
			/>

			<ShadowControl
				className='mt20'
				label={__('Shadow', 'services-section')}
				value={styles?.indicator?.shadow}
				onChange={val => setStyle(val, 'indicator', 'shadow')}
			/>
		</PanelBody>}

		{/* --------------------------------- Card --------------------------------- */}
		<PanelBody className='bPlPanelBody' title={__('Card', 'services-section')} initialOpen={false}>
			<Background
				label={__('Background', 'services-section')}
				value={styles?.card?.bg}
				onChange={val => setStyle(val, 'card', 'bg')}
			/>

			<Background
				label={__('Hover Background', 'services-section')}
				value={styles?.card?.hoverBg}
				onChange={val => setStyle(val, 'card', 'hoverBg')}
			/>

			<BoxControl
				className='mt15'
				label={__('Padding', 'services-section')}
				values={styles?.card?.padding}
				onChange={val => setStyle(val, 'card', 'padding')}
			/>

			<BoxControl
				className='mt15'
				label={__('Margin', 'services-section')}
				values={styles?.card?.margin}
				onChange={val => setStyle(val, 'card', 'margin')}
			/>

			<BoxControl
				className='mt15'
				label={__('Border Radius', 'services-section')}
				values={styles?.card?.radius}
				onChange={val => setStyle(val, 'card', 'radius')}
			/>

			<Label className='mt15 mb5'>{__('Border', 'services-section')}</Label>
			<BorderControl
				value={styles?.card?.border}
				onChange={val => setStyle(val, 'card', 'border')}
				withSlider={true}
				__next40pxDefaultSize
			/>

			<ColorControl
				className='mt15'
				label={__('Hover Border Color', 'services-section')}
				value={styles?.card?.hoverBorderColor}
				onChange={val => setStyle(val, 'card', 'hoverBorderColor')}
			/>

			<ShadowControl
				className='mt20'
				label={__('Shadow', 'services-section')}
				value={styles?.card?.shadow}
				onChange={val => setStyle(val, 'card', 'shadow')}
			/>

			<ShadowControl
				label={__('Hover Shadow', 'services-section')}
				value={styles?.card?.hoverShadow}
				onChange={val => setStyle(val, 'card', 'hoverShadow')}
			/>

			<RangeControl
				className='mt15'
				label={__('Hover Slide X (px)', 'services-section')}
				value={styles?.card?.hoverTranslateX}
				min={-50}
				max={50}
				step={1}
				onChange={val => setStyle(val ?? 0, 'card', 'hoverTranslateX')}
			/>
		</PanelBody>

		{/* --------------------------------- Title -------------------------------- */}
		{options?.isTitle && <PanelBody className='bPlPanelBody' title={__('Title', 'services-section')} initialOpen={false}>
			<Typography
				label={__('Typography', 'services-section')}
				value={styles?.title?.typo}
				onChange={val => setStyle(val, 'title', 'typo')}
			/>

			<ColorControl
				className='mt15'
				label={__('Color', 'services-section')}
				value={styles?.title?.color}
				onChange={val => setStyle(val, 'title', 'color')}
			/>

			<ColorControl
				label={__('Hover Color', 'services-section')}
				value={styles?.title?.hoverColor}
				onChange={val => setStyle(val, 'title', 'hoverColor')}
			/>

			<BoxControl
				className='mt15'
				label={__('Margin', 'services-section')}
				values={styles?.title?.margin}
				onChange={val => setStyle(val, 'title', 'margin')}
			/>
		</PanelBody>}

		{/* ------------------------------ Description ----------------------------- */}
		{options?.isDescription && <PanelBody className='bPlPanelBody' title={__('Description', 'services-section')} initialOpen={false}>
			<Typography
				label={__('Typography', 'services-section')}
				value={styles?.description?.typo}
				onChange={val => setStyle(val, 'description', 'typo')}
			/>

			<ColorControl
				className='mt15'
				label={__('Color', 'services-section')}
				value={styles?.description?.color}
				onChange={val => setStyle(val, 'description', 'color')}
			/>

			<BoxControl
				className='mt15'
				label={__('Margin', 'services-section')}
				values={styles?.description?.margin}
				onChange={val => setStyle(val, 'description', 'margin')}
			/>
		</PanelBody>}
	</>;
};
export default Style;
