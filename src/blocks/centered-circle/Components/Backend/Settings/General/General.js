import { __ } from '@wordpress/i18n';
import {
	PanelBody,
	PanelRow,
	RangeControl,
	SelectControl,
	ToggleControl,
} from '@wordpress/components';

import { Device, ItemsPanel, Label } from '../../../../../../../../bpl-tools/Components';
import OneSetting from '../../../Common/centered-circle/OneSetting';
import { updateData } from '../../../../utils/functions';
import { linkOnOptions, newCard, titleTagOptions } from '../../../../utils/options';

const General = ({ attributes, setAttributes, device }) => {
	const { options = {}, styles = {} } = attributes || {};

	const setOption = (value, ...path) => setAttributes({ options: updateData(options, value, ...path) });
	const setStyle = (value, ...path) => setAttributes({ styles: updateData(styles, value, ...path) });

	return <>
		<PanelBody className='bPlPanelBody' title={__('Items', 'services-section')} initialOpen={true}>
			<ItemsPanel
				design='sortable'
				attributes={attributes}
				setAttributes={setAttributes}
				arrKey='cards'
				itemLabel={__('Item', 'services-section')}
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
				label={__('Show Dashed Ring', 'services-section')}
				help={__('The rotating ring around each circular icon.', 'services-section')}
				checked={options?.isRingDash}
				onChange={val => setOption(val, 'isRingDash')}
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
				label={__('Show Connector Line', 'services-section')}
				help={__('Joins consecutive items on desktop only — hidden on tablet and mobile. Runs vertically with a single column, horizontally otherwise.', 'services-section')}
				checked={options?.isConnector}
				onChange={val => setOption(val, 'isConnector')}
				__nextHasNoMarginBottom
			/>
		</PanelBody>

		<PanelBody className='bPlPanelBody' title={__('Link', 'services-section')} initialOpen={false}>
			<SelectControl
				label={__('Clickable Element', 'services-section')}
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

			<p className='selectHelp'>{__('Applies to every item that has a Link set. Add links per item under Items.', 'services-section')}</p>
		</PanelBody>

	</>;
};
export default General;
