import { __ } from '@wordpress/i18n';
import {
	PanelBody,
	PanelRow,
	RangeControl,
	SelectControl,
	ToggleControl,
	__experimentalUnitControl as UnitControl
} from '@wordpress/components';

import { BButtonGroup, Device, ItemsPanel, Label } from '../../../../../../../../bpl-tools/Components';
import { emUnit, perUnit, pxUnit, remUnit, vwUnit } from '../../../../../../../../bpl-tools/utils/options';
import OneSetting from '../../../Common/vertical-timeline/OneSetting';
import { updateData } from '../../../../utils/functions';
import { alignmentOptions, indicatorOptions, linkOnOptions, newCard, titleTagOptions } from '../../../../utils/options';

const General = ({ attributes, setAttributes, device }) => {
	const { alignment, options = {}, styles = {} } = attributes || {};

	const setOption = (value, ...path) => setAttributes({ options: updateData(options, value, ...path) });
	const setStyle = (value, ...path) => setAttributes({ styles: updateData(styles, value, ...path) });

	return <>
		<PanelBody className='bPlPanelBody' title={__('Timeline Items', 'services-section')} initialOpen={true}>
			<ItemsPanel
				design='sortable'
				attributes={attributes}
				setAttributes={setAttributes}
				arrKey='cards'
				itemLabel={__('Step', 'services-section')}
				title='title'
				newItem={newCard}
				ItemSettings={OneSetting}
			/>
		</PanelBody>

		<PanelBody className='bPlPanelBody' title={__('Layout', 'services-section')} initialOpen={false}>
			<PanelRow className='mb5'>
				<Label className=''>{__('Track Max Width', 'services-section')}</Label>
				<Device />
			</PanelRow>
			<UnitControl
				value={styles?.maxWidth?.[device]}
				units={[pxUnit(760), perUnit(100), remUnit(48), emUnit(48), vwUnit(100)]}
				onChange={val => setStyle(val, 'maxWidth', device)}
			/>

			<PanelRow className='mt20'>
				<Label className=''>{__('Item Gap', 'services-section')}</Label>
				<Device />
			</PanelRow>
			<RangeControl
				value={styles?.item?.gap?.[device]}
				min={0}
				max={200}
				step={1}
				onChange={val => setStyle(val ?? 0, 'item', 'gap', device)}
			/>

			<PanelRow className='mt15'>
				<Label className=''>{__('Indicator Gap', 'services-section')}</Label>
				<Device />
			</PanelRow>
			<RangeControl
				help={__('Horizontal space between the indicator and the card.', 'services-section')}
				value={styles?.indicator?.gap?.[device]}
				min={0}
				max={160}
				step={1}
				onChange={val => setStyle(val ?? 0, 'indicator', 'gap', device)}
			/>

			<BButtonGroup
				className='mt20'
				label={__('Card Text', 'services-section')}
				value={alignment}
				options={alignmentOptions}
				isIcon={true}
				onChange={val => setAttributes({ alignment: val })}
			/>
		</PanelBody>

		<PanelBody className='bPlPanelBody' title={__('Elements', 'services-section')} initialOpen={false}>
			<ToggleControl
				label={__('Show Timeline Line', 'services-section')}
				checked={options?.isLine}
				onChange={val => setOption(val, 'isLine')}
				__nextHasNoMarginBottom
			/>

			<ToggleControl
				className='mt10'
				label={__('Show Indicator', 'services-section')}
				checked={options?.isIndicator}
				onChange={val => setOption(val, 'isIndicator')}
				__nextHasNoMarginBottom
			/>

			{options?.isIndicator && <SelectControl
				className='mt10'
				label={__('Indicator Type', 'services-section')}
				labelPosition='left'
				value={options?.indicator}
				options={indicatorOptions}
				onChange={val => setOption(val, 'indicator')}
			/>}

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
		</PanelBody>

		<PanelBody className='bPlPanelBody' title={__('Link', 'services-section')} initialOpen={false}>
			<SelectControl
				label={__('Clickable Element', 'services-section')}
				help={__('“Icon” is the timeline indicator — whichever variant it shows.', 'services-section')}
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

			<p className='selectHelp'>{__('Applies to every step that has a Link set. Add links per step under Timeline Items.', 'services-section')}</p>
		</PanelBody>

		
	</>;
};
export default General;
