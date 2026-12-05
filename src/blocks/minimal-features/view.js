import { createRoot } from 'react-dom/client';

import './style.scss';
import Style from './Components/Common/Style';
import OneCard from './Components/Common/minimal-features/OneCard';

/**
 * Frontend hydration. render.php emits an empty wrapper carrying the attributes as
 * JSON; each instance is mounted here with the same components the editor uses.
 *
 * No RichTextComponent is passed, which puts OneCard in frontend mode.
 */
document.addEventListener('DOMContentLoaded', () => {
	const blockEls = document.querySelectorAll('.wp-block-services-section-minimal-features[data-attributes]');

	blockEls.forEach(blockEl => {
		let attributes;

		try {
			attributes = JSON.parse(blockEl.dataset.attributes);
		} catch (error) {
			// eslint-disable-next-line no-console
			console.error('Minimal Features: invalid block attributes.', error);
			return;
		}

		blockEl.removeAttribute('data-attributes');

		createRoot(blockEl).render(<>
			<Style attributes={attributes} id={blockEl.id} />

			<OneCard attributes={attributes} />
		</>);
	});
});
