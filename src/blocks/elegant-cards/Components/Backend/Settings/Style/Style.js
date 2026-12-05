import { __ } from '@wordpress/i18n';
import {
	PanelBody,
	PanelRow,
	RangeControl,
	SelectControl,
	BorderControl as StableBorderControl,
	BorderBoxControl as StableBorderBoxControl,
	__experimentalBorderControl as ExperimentalBorderControl,
	__experimentalBorderBoxControl as ExperimentalBorderBoxControl,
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

const BorderControl = StableBorderControl || ExperimentalBorderControl;
const BorderBoxControl = StableBorderBoxControl || ExperimentalBorderBoxControl;

const Style = ({ attributes, setAttributes, device }) => {
	const { options = {}, styles = {} } = attributes || {};

	const setStyle = (value, ...path) => setAttributes({ styles: updateData(styles, value, ...path) });

	const sizeUnits = [pxUnit(), perUnit(), emUnit(), remUnit()];

	return <>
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
				<Label className=''>{__('Section Margin', 'services-section')}</Label>
				<Device />
			</PanelRow>
			<BoxControl
				values={styles?.margin?.[device]}
				onChange={val => setStyle(val, 'margin', device)}
			/>
		</PanelBody>

		<PanelBody className='bPlPanelBody' title={__('Animation', 'services-section')} initialOpen={false}>
			<RangeControl
				label={__('Transition Duration (ms)', 'services-section')}
				help={__('Card lift, shadow and every colour transition.', 'services-section')}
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

		{options?.isHeader && <PanelBody className='bPlPanelBody' title={__('Section Header', 'services-section')} initialOpen={false}>
			<PanelRow className='mb5'>
				<Label className=''>{__('Margin', 'services-section')}</Label>
				<Device />
			</PanelRow>
			<BoxControl
				values={styles?.head?.margin?.[device]}
				onChange={val => setStyle(val, 'head', 'margin', device)}
			/>
			<p className='selectHelp'>{__('Left / right set to “auto” keeps the header centred in the section.', 'services-section')}</p>
		</PanelBody>}

		{options?.isHeader && options?.isEyebrow && <PanelBody className='bPlPanelBody' title={__('Eyebrow', 'services-section')} initialOpen={false}>
			<Typography
				label={__('Typography', 'services-section')}
				value={styles?.eyebrow?.typo}
				onChange={val => setStyle(val, 'eyebrow', 'typo')}
			/>

			<ColorControl
				className='mt15'
				label={__('Color', 'services-section')}
				value={styles?.eyebrow?.color}
				onChange={val => setStyle(val, 'eyebrow', 'color')}
			/>

			<BoxControl
				className='mt15'
				label={__('Margin', 'services-section')}
				values={styles?.eyebrow?.margin}
				onChange={val => setStyle(val, 'eyebrow', 'margin')}
			/>
		</PanelBody>}

		{options?.isHeader && options?.isHeading && <PanelBody className='bPlPanelBody' title={__('Heading', 'services-section')} initialOpen={false}>
			<Typography
				label={__('Typography', 'services-section')}
				help={__('Leave Font Family as Default to keep the editorial serif stack.', 'services-section')}
				value={styles?.heading?.typo}
				onChange={val => setStyle(val, 'heading', 'typo')}
			/>

			<ColorControl
				className='mt15'
				label={__('Color', 'services-section')}
				value={styles?.heading?.color}
				onChange={val => setStyle(val, 'heading', 'color')}
			/>

			<BoxControl
				className='mt15'
				label={__('Margin', 'services-section')}
				values={styles?.heading?.margin}
				onChange={val => setStyle(val, 'heading', 'margin')}
			/>
		</PanelBody>}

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
				label={__('Max Width', 'services-section')}
				labelPosition='left'
				value={styles?.card?.maxWidth}
				units={sizeUnits}
				onChange={val => setStyle(val, 'card', 'maxWidth')}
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

		{options?.isIcon && <PanelBody className='bPlPanelBody' title={__('Icon', 'services-section')} initialOpen={false}>
			<RangeControl
				label={__('Ring Size (px)', 'services-section')}
				value={styles?.icon?.size}
				min={16}
				max={220}
				step={1}
				onChange={val => setStyle(val ?? 70, 'icon', 'size')}
			/>

			<RangeControl
				className='mt15'
				label={__('Icon Size (px)', 'services-section')}
				value={styles?.icon?.iconSize}
				min={8}
				max={160}
				step={1}
				onChange={val => setStyle(val ?? 30, 'icon', 'iconSize')}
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
				label={__('Padding', 'services-section')}
				help={__('Eats inward, so the ring keeps its Ring Size.', 'services-section')}
				values={styles?.icon?.padding}
				onChange={val => setStyle(val, 'icon', 'padding')}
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

		{options?.isTitle && <PanelBody className='bPlPanelBody' title={__('Title', 'services-section')} initialOpen={false}>
			<Typography
				label={__('Typography', 'services-section')}
				help={__('Leave Font Family as Default to keep the editorial serif stack.', 'services-section')}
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
			<BorderBoxControl
				value={styles?.button?.border}
				onChange={val => setStyle(val, 'button', 'border')}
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
