import { __ } from '@wordpress/i18n';
import {
	PanelBody,
	PanelRow,
	RangeControl,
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

		{/* --------------------------------- Card --------------------------------- */}
		<PanelBody className='bPlPanelBody' title={__('Card', 'services-section')} initialOpen={false}>
			<Background
				label={__('Background', 'services-section')}
				value={styles?.item?.bg}
				onChange={val => setStyle(val, 'item', 'bg')}
			/>

			<Background
				label={__('Hover Background', 'services-section')}
				value={styles?.item?.hoverBg}
				onChange={val => setStyle(val, 'item', 'hoverBg')}
			/>

			<BoxControl
				className='mt15'
				label={__('Padding', 'services-section')}
				values={styles?.item?.padding}
				onChange={val => setStyle(val, 'item', 'padding')}
			/>

			<BoxControl
				className='mt15'
				label={__('Border Radius', 'services-section')}
				values={styles?.item?.radius}
				onChange={val => setStyle(val, 'item', 'radius')}
			/>

			<Label className='mt15 mb5'>{__('Border', 'services-section')}</Label>
			<BorderControl
				value={styles?.item?.border}
				onChange={val => setStyle(val, 'item', 'border')}
				withSlider={true}
				__next40pxDefaultSize
			/>

			<ShadowControl
				className='mt20'
				label={__('Shadow', 'services-section')}
				value={styles?.item?.shadow}
				onChange={val => setStyle(val, 'item', 'shadow')}
			/>

			<ShadowControl
				label={__('Hover Shadow', 'services-section')}
				value={styles?.item?.hoverShadow}
				onChange={val => setStyle(val, 'item', 'hoverShadow')}
			/>

			<RangeControl
				className='mt15'
				label={__('Hover Lift (px)', 'services-section')}
				value={styles?.item?.hoverTranslateY}
				min={-50}
				max={50}
				step={1}
				onChange={val => setStyle(val ?? 0, 'item', 'hoverTranslateY')}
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

		{/* --------------------------------- Icon --------------------------------- */}
		{options?.isIcon && <PanelBody className='bPlPanelBody' title={__('Icon', 'services-section')} initialOpen={false}>
			<RangeControl
				label={__('Size (px)', 'services-section')}
				value={styles?.icon?.size}
				min={8}
				max={200}
				step={1}
				onChange={val => setStyle(val ?? 48, 'icon', 'size')}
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

			<BoxControl
				className='mt15'
				label={__('Padding', 'services-section')}
				values={styles?.icon?.padding}
				onChange={val => setStyle(val, 'icon', 'padding')}
			/>

			<BoxControl
				className='mt15'
				label={__('Border Radius', 'services-section')}
				values={styles?.icon?.radius}
				onChange={val => setStyle(val, 'icon', 'radius')}
			/>

			<BoxControl
				className='mt15'
				label={__('Margin', 'services-section')}
				values={styles?.icon?.margin}
				onChange={val => setStyle(val, 'icon', 'margin')}
			/>

			<RangeControl
				className='mt15'
				label={__('Hover Lift (px)', 'services-section')}
				value={styles?.icon?.hoverTranslateY}
				min={-50}
				max={50}
				step={1}
				onChange={val => setStyle(val ?? 0, 'icon', 'hoverTranslateY')}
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

		{/* ------------------------------ Accent Bar ------------------------------ */}
		{options?.isAccent && <PanelBody className='bPlPanelBody' title={__('Accent Bar', 'services-section')} initialOpen={false}>
			<UnitControl
				label={__('Width', 'services-section')}
				labelPosition='left'
				value={styles?.accent?.width}
				units={sizeUnits}
				onChange={val => setStyle(val, 'accent', 'width')}
			/>

			<UnitControl
				className='mt10'
				label={__('Hover Width', 'services-section')}
				labelPosition='left'
				value={styles?.accent?.hoverWidth}
				units={sizeUnits}
				onChange={val => setStyle(val, 'accent', 'hoverWidth')}
			/>

			<UnitControl
				className='mt10'
				label={__('Height', 'services-section')}
				labelPosition='left'
				value={styles?.accent?.height}
				units={sizeUnits}
				onChange={val => setStyle(val, 'accent', 'height')}
			/>

			<ColorControl
				className='mt15'
				label={__('Color', 'services-section')}
				value={styles?.accent?.color}
				onChange={val => setStyle(val, 'accent', 'color')}
			/>

			<ColorControl
				label={__('Hover Color', 'services-section')}
				value={styles?.accent?.hoverColor}
				onChange={val => setStyle(val, 'accent', 'hoverColor')}
			/>

			<BoxControl
				className='mt15'
				label={__('Border Radius', 'services-section')}
				values={styles?.accent?.radius}
				onChange={val => setStyle(val, 'accent', 'radius')}
			/>

			<BoxControl
				className='mt15'
				label={__('Margin', 'services-section')}
				values={styles?.accent?.margin}
				onChange={val => setStyle(val, 'accent', 'margin')}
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

			<Background
				label={__('Background', 'services-section')}
				value={styles?.button?.bg}
				onChange={val => setStyle(val, 'button', 'bg')}
			/>

			<ColorControl
				className='mt15'
				label={__('Hover Color', 'services-section')}
				value={styles?.button?.hoverColor}
				onChange={val => setStyle(val, 'button', 'hoverColor')}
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
