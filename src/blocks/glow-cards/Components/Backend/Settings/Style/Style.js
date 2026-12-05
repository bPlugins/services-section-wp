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
import { easingOptions } from '../../../../utils/options';

/** `BorderControl` graduated out of __experimental — support both WP versions. */
const BorderControl = StableBorderControl || ExperimentalBorderControl;

const Style = ({ attributes, setAttributes, device }) => {
	const { options = {}, styles = {} } = attributes || {};

	const setStyle = (value, ...path) => setAttributes({ styles: updateData(styles, value, ...path) });

	const sizeUnits = [pxUnit(), perUnit(), emUnit(), remUnit()];

	return <>
		{/* ------------------------------- Container ------------------------------ */}
		<PanelBody className='bPlPanelBody' title={__('Container', 'services-section')} initialOpen={true}>
			<Background
				label={__('Background', 'services-section')}
				value={styles?.bg}
				onChange={val => setStyle(val, 'bg')}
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
		</PanelBody>

		{/* ------------------------------- Animation ------------------------------ */}
		<PanelBody className='bPlPanelBody' title={__('Animation', 'services-section')} initialOpen={false}>
			<RangeControl
				label={__('Transition Duration (ms)', 'services-section')}
				help={__('Card lift, colours and the arrow slide.', 'services-section')}
				value={styles?.transition}
				min={0}
				max={2000}
				step={10}
				onChange={val => setStyle(val ?? 0, 'transition')}
			/>

			<SelectControl
				className='mt15'
				label={__('Easing', 'services-section')}
				labelPosition='left'
				value={styles?.easing}
				options={easingOptions}
				onChange={val => setStyle(val, 'easing')}
			/>
		</PanelBody>

		{/* --------------------------------- Glow --------------------------------- */}
		{options?.isGlow && <PanelBody className='bPlPanelBody' title={__('Glow', 'services-section')} initialOpen={false}>
			<ColorControl
				label={__('Color', 'services-section')}
				help={__('Use the picker’s alpha to soften the light at source.', 'services-section')}
				value={styles?.glow?.color}
				onChange={val => setStyle(val, 'glow', 'color')}
			/>

			<RangeControl
				className='mt15'
				label={__('Intensity', 'services-section')}
				help={__('Opacity at rest. The original starts fully hidden.', 'services-section')}
				value={styles?.glow?.opacity}
				min={0}
				max={1}
				step={0.01}
				onChange={val => setStyle(val ?? 0, 'glow', 'opacity')}
			/>

			<RangeControl
				className='mt15'
				label={__('Hover Intensity', 'services-section')}
				value={styles?.glow?.hoverOpacity}
				min={0}
				max={1}
				step={0.01}
				onChange={val => setStyle(val ?? 0, 'glow', 'hoverOpacity')}
			/>

			<RangeControl
				className='mt15'
				label={__('Spread (%)', 'services-section')}
				help={__('Where the light fades to transparent.', 'services-section')}
				value={styles?.glow?.spread}
				min={0}
				max={100}
				step={1}
				onChange={val => setStyle(val ?? 70, 'glow', 'spread')}
			/>

			<RangeControl
				className='mt15'
				label={__('Size (px)', 'services-section')}
				value={styles?.glow?.size}
				min={20}
				max={600}
				step={1}
				onChange={val => setStyle(val ?? 160, 'glow', 'size')}
			/>

			<RangeControl
				className='mt15'
				label={__('Offset X (px)', 'services-section')}
				help={__('Measured from the card’s right edge; negative pushes it outside.', 'services-section')}
				value={styles?.glow?.offsetX}
				min={-400}
				max={400}
				step={1}
				onChange={val => setStyle(val ?? 0, 'glow', 'offsetX')}
			/>

			<RangeControl
				className='mt15'
				label={__('Offset Y (px)', 'services-section')}
				help={__('Measured from the card’s top edge.', 'services-section')}
				value={styles?.glow?.offsetY}
				min={-400}
				max={400}
				step={1}
				onChange={val => setStyle(val ?? 0, 'glow', 'offsetY')}
			/>

			<BoxControl
				className='mt15'
				label={__('Border Radius', 'services-section')}
				values={styles?.glow?.radius}
				onChange={val => setStyle(val, 'glow', 'radius')}
			/>

			<RangeControl
				className='mt15'
				label={__('Fade Duration (ms)', 'services-section')}
				value={styles?.glow?.transition}
				min={0}
				max={3000}
				step={10}
				onChange={val => setStyle(val ?? 0, 'glow', 'transition')}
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

			<UnitControl
				className='mt15'
				label={__('Min Height', 'services-section')}
				labelPosition='left'
				value={styles?.card?.minHeight}
				units={sizeUnits}
				onChange={val => setStyle(val, 'card', 'minHeight')}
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
				label={__('Hover Lift (px)', 'services-section')}
				value={styles?.card?.hoverTranslateY}
				min={-50}
				max={50}
				step={1}
				onChange={val => setStyle(val ?? 0, 'card', 'hoverTranslateY')}
			/>
		</PanelBody>

		{/* --------------------------------- Icon ---------------------------------- */}
		{options?.isIcon && <PanelBody className='bPlPanelBody' title={__('Icon', 'services-section')} initialOpen={false}>
			<RangeControl
				label={__('Tile Size (px)', 'services-section')}
				value={styles?.icon?.size}
				min={16}
				max={200}
				step={1}
				onChange={val => setStyle(val ?? 56, 'icon', 'size')}
			/>

			<RangeControl
				className='mt15'
				label={__('Icon Size (px)', 'services-section')}
				value={styles?.icon?.iconSize}
				min={8}
				max={160}
				step={1}
				onChange={val => setStyle(val ?? 28, 'icon', 'iconSize')}
			/>

			<ColorControl
				className='mt15'
				label={__('Color', 'services-section')}
				value={styles?.icon?.color}
				onChange={val => setStyle(val, 'icon', 'color')}
			/>

			<ColorControl
				label={__('Hover Color', 'services-section')}
				value={styles?.icon?.hoverColor}
				onChange={val => setStyle(val, 'icon', 'hoverColor')}
			/>

			<Background
				label={__('Background', 'services-section')}
				value={styles?.icon?.bg}
				onChange={val => setStyle(val, 'icon', 'bg')}
			/>

			<Background
				label={__('Hover Background', 'services-section')}
				value={styles?.icon?.hoverBg}
				onChange={val => setStyle(val, 'icon', 'hoverBg')}
			/>

			<BoxControl
				className='mt15'
				label={__('Border Radius', 'services-section')}
				values={styles?.icon?.radius}
				onChange={val => setStyle(val, 'icon', 'radius')}
			/>

			<Label className='mt15 mb5'>{__('Border', 'services-section')}</Label>
			<BorderControl
				value={styles?.icon?.border}
				onChange={val => setStyle(val, 'icon', 'border')}
				withSlider={true}
				__next40pxDefaultSize
			/>

			<ColorControl
				className='mt15'
				label={__('Hover Border Color', 'services-section')}
				value={styles?.icon?.hoverBorderColor}
				onChange={val => setStyle(val, 'icon', 'hoverBorderColor')}
			/>

			<BoxControl
				className='mt15'
				label={__('Padding', 'services-section')}
				help={__('Eats inward, so the tile keeps its Tile Size.', 'services-section')}
				values={styles?.icon?.padding}
				onChange={val => setStyle(val, 'icon', 'padding')}
			/>

			<BoxControl
				className='mt15'
				label={__('Margin', 'services-section')}
				values={styles?.icon?.margin}
				onChange={val => setStyle(val, 'icon', 'margin')}
			/>

			<ShadowControl
				className='mt20'
				label={__('Shadow', 'services-section')}
				value={styles?.icon?.shadow}
				onChange={val => setStyle(val, 'icon', 'shadow')}
			/>

			<RangeControl
				className='mt15'
				label={__('Hover Rotation (deg)', 'services-section')}
				value={styles?.icon?.hoverRotate}
				min={-360}
				max={360}
				step={1}
				onChange={val => setStyle(val ?? 0, 'icon', 'hoverRotate')}
			/>

			<RangeControl
				className='mt15'
				label={__('Hover Scale', 'services-section')}
				value={styles?.icon?.hoverScale}
				min={0.5}
				max={2}
				step={0.01}
				onChange={val => setStyle(val ?? 1, 'icon', 'hoverScale')}
			/>
		</PanelBody>}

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

		{/* -------------------------------- Button -------------------------------- */}
		{options?.isButton && <PanelBody className='bPlPanelBody' title={__('Button', 'services-section')} initialOpen={false}>
			<Typography
				label={__('Typography', 'services-section')}
				value={styles?.button?.typo}
				onChange={val => setStyle(val, 'button', 'typo')}
			/>

			<ColorControl
				className='mt15'
				label={__('Color', 'services-section')}
				value={styles?.button?.color}
				onChange={val => setStyle(val, 'button', 'color')}
			/>

			<ColorControl
				label={__('Hover Color', 'services-section')}
				value={styles?.button?.hoverColor}
				onChange={val => setStyle(val, 'button', 'hoverColor')}
			/>

			<Background
				label={__('Background', 'services-section')}
				value={styles?.button?.bg}
				onChange={val => setStyle(val, 'button', 'bg')}
			/>

			<Background
				label={__('Hover Background', 'services-section')}
				value={styles?.button?.hoverBg}
				onChange={val => setStyle(val, 'button', 'hoverBg')}
			/>

			{options?.isBtnIcon && <>
				<RangeControl
					className='mt15'
					label={__('Arrow Size (px)', 'services-section')}
					value={styles?.button?.iconSize}
					min={6}
					max={80}
					step={1}
					onChange={val => setStyle(val ?? 15, 'button', 'iconSize')}
				/>

				<RangeControl
					className='mt15'
					label={__('Label / Arrow Gap (px)', 'services-section')}
					value={styles?.button?.iconGap}
					min={0}
					max={60}
					step={1}
					onChange={val => setStyle(val ?? 0, 'button', 'iconGap')}
				/>

				<RangeControl
					className='mt15'
					label={__('Arrow Hover Slide (px)', 'services-section')}
					value={styles?.button?.iconTranslateX}
					min={-40}
					max={40}
					step={1}
					onChange={val => setStyle(val ?? 0, 'button', 'iconTranslateX')}
				/>
			</>}

			<BoxControl
				className='mt15'
				label={__('Padding', 'services-section')}
				values={styles?.button?.padding}
				onChange={val => setStyle(val, 'button', 'padding')}
			/>

			<BoxControl
				className='mt15'
				label={__('Border Radius', 'services-section')}
				values={styles?.button?.radius}
				onChange={val => setStyle(val, 'button', 'radius')}
			/>

			<Label className='mt15 mb5'>{__('Border', 'services-section')}</Label>
			<BorderControl
				value={styles?.button?.border}
				onChange={val => setStyle(val, 'button', 'border')}
				withSlider={true}
				__next40pxDefaultSize
			/>

			<ColorControl
				className='mt15'
				label={__('Hover Border Color', 'services-section')}
				value={styles?.button?.hoverBorderColor}
				onChange={val => setStyle(val, 'button', 'hoverBorderColor')}
			/>

			<BoxControl
				className='mt15'
				label={__('Margin', 'services-section')}
				values={styles?.button?.margin}
				onChange={val => setStyle(val, 'button', 'margin')}
			/>
		</PanelBody>}
	</>;
};
export default Style;
