const { useBlockProps } = wp.blockEditor;
const { dispatch } = wp.data;
import { servicesTemplates } from '../../utils/options';

/**
 * Selector UI. Replaces itself with whichever Services block the user picks.
 *
 * This is the one block the `services_section` shortcode CPT starts with for Pro
 * users; free users get `services-section/services` directly, so the chooser is
 * never shown to them (see SSB\ShortCode::onInit).
 */
const Edit = (props) => {
	const blockProps = useBlockProps();
	const { clientId } = props;

	const isBlockAvailable = (blockName) => !!wp.blocks.getBlockType(blockName);

	const insertBlock = (blockName) => {
		if (!isBlockAvailable(blockName)) {
			return;
		}

		const blockEditor = dispatch('core/block-editor');
		const currentPostType = wp.data.select('core/editor')?.getCurrentPostType?.();
		const isShortcodePost = currentPostType === 'services_section';

		// The shortcode CPT locks its template, which would block replaceBlock.
		blockEditor.updateSettings({ templateLock: false });

		blockEditor.replaceBlock(clientId, wp.blocks.createBlock(blockName));

		// Only re-lock the editor in the shortcode custom post type.
		if (isShortcodePost) {
			setTimeout(() => {
				blockEditor.updateSettings({ templateLock: 'all' });
			}, 100);
		}
	};

	return (
		<div {...blockProps}>
			<div className='pebp-block-editor'>
				<h2 className='title'>Choose a Services Layout</h2>

				<div className='buttons'>
					{servicesTemplates.map((item) => {
						const disabledBlocks = window?.SSB_BLOCK_DATA?.disabledBlocks || [];
						// className matches the folder name for each block
						if (disabledBlocks.includes(item.className)) {
							return null; // Do not render if explicitly disabled in the dashboard
						}

						const available = isBlockAvailable(item.block);

						return (
							<button
								key={item.block}
								className={`button ${item.className}${!available ? ' pro-locked' : ''}`}
								onClick={() => insertBlock(item.block)}
							>
								<span className='icon'>{item.icon}</span>
								<span className='text' title={item.name}>{item.name}</span>
								{!available && <span className='pro-badge'>Pro</span>}
							</button>
						);
					})}
				</div>
			</div>
		</div>
	);
};

export default Edit;
