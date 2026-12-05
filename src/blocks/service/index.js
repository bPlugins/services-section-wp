import { registerBlockType } from '@wordpress/blocks';
import metadata from './block.json';
import Edit from './Components/Backend/Edit';
import { servicesIcon } from '../../utils/icons';

registerBlockType(metadata, {
	icon: servicesIcon,
	edit: Edit,
	save: () => null
});