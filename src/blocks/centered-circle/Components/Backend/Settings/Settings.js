import { __ } from '@wordpress/i18n';
import { InspectorControls, BlockControls, AlignmentToolbar } from '@wordpress/block-editor';
import { TabPanel } from '@wordpress/components';

import { tabController } from '../../../../../../../bpl-tools/utils/functions';
import { alignmentControls, generalStyleTabs } from '../../../utils/options';
import General from './General/General';
import Style from './Style/Style';

const Settings = ({ attributes, setAttributes, device }) => {
	const { alignment } = attributes;

	return <>
		<InspectorControls>
			<div className='bBlocksInspectorInfo'>
				Need more block like this? Checkout the bundle ➡ <a href='https://wordpress.org/plugins/b-blocks' target='_blank' rel='noopener noreferrer'>bBlocks</a>
			</div>

			<TabPanel className='bPlTabPanel wp-block-services-section-centered-circle' activeClass='activeTab' tabs={generalStyleTabs} onSelect={tabController}>
				{tab => <>
					{'general' === tab.name && <General {...{ attributes, setAttributes, device }} />}

					{'style' === tab.name && <Style {...{ attributes, setAttributes, device }} />}
				</>}
			</TabPanel>
		</InspectorControls>

		<BlockControls>
			<AlignmentToolbar
				value={alignment}
				onChange={val => setAttributes({ alignment: val || 'center' })}
				describedBy={__('Item content alignment', 'services-section')}
				alignmentControls={alignmentControls}
			/>
		</BlockControls>
	</>;
};
export default Settings;
