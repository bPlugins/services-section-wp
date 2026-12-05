import { useBlockProps } from '@wordpress/block-editor';
import { withSelect } from '@wordpress/data';

import Settings from './Settings/Settings';
import RichTextComponent from './richText/RichText';
import Style from '../Common/Style';
import OneCard from '../Common/feature-spotlight/OneCard';
import ClipBoard from '../../../../components/ClipBoard';

/**
 * Alignment classes this block asserts on its own editor wrapper.
 *
 * The layout is a full-bleed dark band, which is why `align` defaults to `'full'` in
 * block.json. What actually makes it full width is the `alignfull` **class**: in a
 * block theme, WordPress emits
 *
 *   .is-layout-constrained > :where(:not(.alignleft):not(.alignright):not(.alignfull))
 *     { max-width: <contentSize>; margin-left: auto; margin-right: auto; }
 *
 * (wp-includes/block-supports/layout.php) — so anything *without* that class is
 * squeezed to the theme's content width.
 *
 * On the frontend the class is applied server-side by `get_block_wrapper_attributes()`
 * in render.php. In the editor it is applied by core's align support, which returns
 * `{ 'data-align': align }` from its `useBlockProps`; `BlockListBlock` then strips
 * `data-align` and turns it into `align${dataAlign}` on the wrapper's className.
 * That class can be absent immediately after insertion, which renders the block at
 * the content width instead. Asserting it here from the attribute the block already
 * owns removes the dependency on *when* the editor applies it.
 *
 * This is deliberately not a width override: it adds the same class core does, so an
 * author who picks a different alignment (or clears it) still gets exactly the
 * behaviour they asked for, and a duplicate class in the editor markup is harmless.
 * `Edit.js` is editor-only, so the frontend is untouched.
 */
const alignClasses = ['wide', 'full'];

const Edit = props => {
	const { attributes, setAttributes, clientId, device, CPTType, currentPostId } = props;

	// Shown only inside the shortcode CPT, where this block IS the shortcode.
	const shortcode = `[services_section id=${currentPostId}]`;
	const { align } = attributes || {};

	const blockProps = useBlockProps({
		className: alignClasses.includes(align) ? `align${align}` : undefined
	});

	return <>
		<Settings {...{ attributes, setAttributes, device }} />

		<div {...blockProps}>
			{CPTType === 'services_section' && <ClipBoard shortcode={shortcode} />}

			{/* isBackend dims responsively-hidden items instead of removing them. */}
			<Style attributes={attributes} id={`block-${clientId}`} isBackend={true} />

			<OneCard
				attributes={attributes}
				setAttributes={setAttributes}
				RichTextComponent={RichTextComponent}
			/>
		</div>
	</>;
};

/**
 * `device` follows the editor's own preview-device toggle, so the <Device />
 * buttons in the inspector and the responsive values stay in sync.
 *
 * The post id and type drive the shortcode copier, which only appears while editing
 * a `services_section` post.
 */
export default withSelect(select => {
	const { getDeviceType, getCurrentPostId, getCurrentPostType } = select('core/editor');

	return {
		device: getDeviceType()?.toLowerCase(),
		currentPostId: getCurrentPostId?.(),
		CPTType: getCurrentPostType?.()
	};
})(Edit);
