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

			<RangeControl
				className='mt15'
				label={__('Transition Duration (ms)', 'services-section')}
				help={__('Applies to every hover transition except the dashed ring.', 'services-section')}
				value={styles?.transition}
				min={0}
				max={2000}
				step={10}
				onChange={val => setStyle(val ?? 0, 'transition')}
			/>
		</PanelBody>

		{/* --------------------------------- Item --------------------------------- */}
		<PanelBody className='bPlPanelBody' title={__('Item', 'services-section')} initialOpen={false}>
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
		</PanelBody>

		{/* --------------------------------- Ring --------------------------------- */}
		<PanelBody className='bPlPanelBody' title={__('Circle (Ring)', 'services-section')} initialOpen={false}>
			<RangeControl
				label={__('Size (px)', 'services-section')}
				value={styles?.ring?.size}
				min={40}
				max={320}
				step={1}
				onChange={val => setStyle(val ?? 120, 'ring', 'size')}
			/>

			<Background
				label={__('Background', 'services-section')}
				value={styles?.ring?.bg}
				onChange={val => setStyle(val, 'ring', 'bg')}
			/>

			<Background
				label={__('Hover Background', 'services-section')}
				value={styles?.ring?.hoverBg}
				onChange={val => setStyle(val, 'ring', 'hoverBg')}
			/>

			<BoxControl
				className='mt15'
				label={__('Border Radius', 'services-section')}
				values={styles?.ring?.radius}
				onChange={val => setStyle(val, 'ring', 'radius')}
			/>

			<Label className='mt15 mb5'>{__('Border', 'services-section')}</Label>
			<BorderControl
				value={styles?.ring?.border}
				onChange={val => setStyle(val, 'ring', 'border')}
				withSlider={true}
				__next40pxDefaultSize
			/>

			<BoxControl
				className='mt15'
				label={__('Margin', 'services-section')}
				values={styles?.ring?.margin}
				onChange={val => setStyle(val, 'ring', 'margin')}
			/>

			<ShadowControl
				className='mt20'
				label={__('Shadow', 'services-section')}
				value={styles?.ring?.shadow}
				onChange={val => setStyle(val, 'ring', 'shadow')}
			/>

			<ShadowControl
				label={__('Hover Shadow', 'services-section')}
				value={styles?.ring?.hoverShadow}
				onChange={val => setStyle(val, 'ring', 'hoverShadow')}
			/>
		</PanelBody>

		{/* ------------------------------ Dashed Ring ----------------------------- */}
		{options?.isRingDash && <PanelBody className='bPlPanelBody' title={__('Dashed Ring', 'services-section')} initialOpen={false}>
			<UnitControl
				label={__('Offset', 'services-section')}
				labelPosition='left'
				help={__('Negative values push the ring outside the circle.', 'services-section')}
				value={styles?.ringDash?.inset}
				units={sizeUnits}
				onChange={val => setStyle(val, 'ringDash', 'inset')}
			/>

			<Label className='mt15 mb5'>{__('Border', 'services-section')}</Label>
			<BorderControl
				value={styles?.ringDash?.border}
				onChange={val => setStyle(val, 'ringDash', 'border')}
				withSlider={true}
				__next40pxDefaultSize
			/>

			<BoxControl
				className='mt15'
				label={__('Border Radius', 'services-section')}
				values={styles?.ringDash?.radius}
				onChange={val => setStyle(val, 'ringDash', 'radius')}
			/>

			<RangeControl
				className='mt15'
				label={__('Hover Rotation (deg)', 'services-section')}
				value={styles?.ringDash?.hoverRotate}
				min={-360}
				max={360}
				step={1}
				onChange={val => setStyle(val ?? 0, 'ringDash', 'hoverRotate')}
			/>

			<RangeControl
				className='mt15'
				label={__('Rotation Duration (ms)', 'services-section')}
				value={styles?.ringDash?.transition}
				min={0}
				max={4000}
				step={10}
				onChange={val => setStyle(val ?? 0, 'ringDash', 'transition')}
			/>
		</PanelBody>}

		{/* ------------------------------ Icon Circle ----------------------------- */}
		{options?.isIcon && <PanelBody className='bPlPanelBody' title={__('Icon Circle', 'services-section')} initialOpen={false}>
			<RangeControl
				label={__('Circle Size (px)', 'services-section')}
				value={styles?.iconInner?.size}
				min={24}
				max={240}
				step={1}
				onChange={val => setStyle(val ?? 72, 'iconInner', 'size')}
			/>

			<RangeControl
				className='mt15'
				label={__('Icon Size (px)', 'services-section')}
				value={styles?.iconInner?.iconSize}
				min={8}
				max={160}
				step={1}
				onChange={val => setStyle(val ?? 32, 'iconInner', 'iconSize')}
			/>

			<ColorControl
				className='mt15'
				label={__('Icon Color', 'services-section')}
				value={styles?.iconInner?.color}
				onChange={val => setStyle(val, 'iconInner', 'color')}
			/>

			<ColorControl
				label={__('Icon Hover Color', 'services-section')}
				value={styles?.iconInner?.hoverColor}
				onChange={val => setStyle(val, 'iconInner', 'hoverColor')}
			/>

			<Background
				label={__('Background', 'services-section')}
				value={styles?.iconInner?.bg}
				onChange={val => setStyle(val, 'iconInner', 'bg')}
			/>

			<Background
				label={__('Hover Background', 'services-section')}
				value={styles?.iconInner?.hoverBg}
				onChange={val => setStyle(val, 'iconInner', 'hoverBg')}
			/>

			<BoxControl
				className='mt15'
				label={__('Border Radius', 'services-section')}
				values={styles?.iconInner?.radius}
				onChange={val => setStyle(val, 'iconInner', 'radius')}
			/>

			<Label className='mt15 mb5'>{__('Border', 'services-section')}</Label>
			<BorderControl
				value={styles?.iconInner?.border}
				onChange={val => setStyle(val, 'iconInner', 'border')}
				withSlider={true}
				__next40pxDefaultSize
			/>

			<ShadowControl
				className='mt20'
				label={__('Shadow', 'services-section')}
				value={styles?.iconInner?.shadow}
				onChange={val => setStyle(val, 'iconInner', 'shadow')}
			/>

			<RangeControl
				className='mt15'
				label={__('Hover Rotation (deg)', 'services-section')}
				value={styles?.iconInner?.hoverRotate}
				min={-360}
				max={360}
				step={1}
				onChange={val => setStyle(val ?? 0, 'iconInner', 'hoverRotate')}
			/>
		</PanelBody>}

		{/* ----------------------------- Connector Line --------------------------- */}
		{options?.isConnector && <PanelBody className='bPlPanelBody' title={__('Connector Line', 'services-section')} initialOpen={false}>
			<UnitControl
				label={__('Thickness', 'services-section')}
				labelPosition='left'
				value={styles?.connector?.thickness}
				units={sizeUnits}
				onChange={val => setStyle(val, 'connector', 'thickness')}
			/>

			<SelectControl
				className='mt15'
				label={__('Style', 'services-section')}
				labelPosition='left'
				value={styles?.connector?.style}
				options={lineStyleOptions}
				onChange={val => setStyle(val, 'connector', 'style')}
			/>

			<ColorControl
				className='mt15'
				label={__('Color', 'services-section')}
				value={styles?.connector?.color}
				onChange={val => setStyle(val, 'connector', 'color')}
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

			<UnitControl
				className='mt15'
				label={__('Max Width', 'services-section')}
				labelPosition='left'
				value={styles?.description?.maxWidth}
				units={sizeUnits}
				onChange={val => setStyle(val, 'description', 'maxWidth')}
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
