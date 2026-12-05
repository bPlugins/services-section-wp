import { registerBlockType } from '@wordpress/blocks';
import { InnerBlocks } from '@wordpress/block-editor';

import './editor.scss';
import '../service';
import metadata from './block.json';	
import Edit from './Components/Backend/Edit';
import { servicesIcon } from '../../utils/icons';

registerBlockType(metadata, {
	icon: servicesIcon,
	edit: Edit,
	save: () => <InnerBlocks.Content />
});