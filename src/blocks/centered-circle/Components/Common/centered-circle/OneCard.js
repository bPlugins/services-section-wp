import { getSafeHTML, getSafeLink, hasInlineLink, updateData } from '../../../utils/functions';
import { allowedRichTextFormats } from '../../../utils/options';

/**
 * The single markup source for both the editor and the frontend.
 *
 * `RichTextComponent` is injected by Edit.js only; its presence is what puts this
 * component in editor mode, where title/description become editable in place.
 *
 * The dashed ring and the connector are real elements rather than pseudo-elements
 * (the original design used `::before`) so every one of their properties can be
 * driven by block attributes.
 *
 * Linking is done by **swapping the element's tag**, never by adding a wrapper: a
 * linked icon is the same `__iconInner` node rendered as an `<a>`, and a linked
 * title nests one `<a>` inside the existing heading. The unlinked markup is
 * therefore byte-identical to the pre-link version, which is what keeps the
 * layout provably unchanged.
 */
const OneCard = ({ attributes, setAttributes, RichTextComponent }) => {
	const { options = {}, cards = [] } = attributes || {};
	const {
		isIcon = true,
		isTitle = true,
		isDescription = true,
		isRingDash = true,
		isConnector = false,
		titleTag = 'h3',
		linkOn = 'both',
		openInNewTab = false
	} = options;

	const isEditor = Boolean(RichTextComponent);
	const TitleTag = titleTag || 'h3';

	// Omitted rather than set to '_self' so the default markup stays minimal.
	const target = openInNewTab ? '_blank' : undefined;
	const rel = openInNewTab ? 'noopener noreferrer' : undefined;

	const setCardValue = (value, index, key) => setAttributes({ cards: updateData(cards, value, index, key) });

	return <div className='bpCenteredCircle'>
		<div className='bpCenteredCircle__grid'>
			{cards.map((card, index) => {
				// Anchors are frontend-only: in the editor a live link would hijack
				// clicks meant for selecting and editing the block.
				const href = isEditor ? undefined : getSafeLink(card?.link);
				const linkIcon = Boolean(href) && ('icon' === linkOn || 'both' === linkOn);
				const linkTitle = Boolean(href) && ('title' === linkOn || 'both' === linkOn);

				const titleHTML = getSafeHTML(card?.title);
				// An author's own inline link wins; nesting anchors is invalid HTML.
				const wrapTitle = linkTitle && !hasInlineLink(titleHTML);

				return <article className='bpCenteredCircle__item' key={index}>
					{/* Rendered first so it paints beneath the ring; hidden per row-end by CSS. */}
					{isConnector && <span className='bpCenteredCircle__connector' aria-hidden='true' />}

					<div className='bpCenteredCircle__ring'>
						{isRingDash && <span className='bpCenteredCircle__ringDash' aria-hidden='true' />}

						{isIcon && card?.icon && (linkIcon ?
							<a
								className='bpCenteredCircle__iconInner'
								href={href}
								target={target}
								rel={rel}
								aria-label={titleHTML ? undefined : 'Read more'}
								dangerouslySetInnerHTML={{ __html: card.icon }}
							/> :
							<div className='bpCenteredCircle__iconInner' dangerouslySetInnerHTML={{ __html: card.icon }} />
						)}
					</div>

					{isTitle && (isEditor ?
						<RichTextComponent
							tagName={TitleTag}
							className='bpCenteredCircle__title'
							placeholder={'Step title…'}
							allowedFormats={allowedRichTextFormats}
							val={card?.title}
							onChange={val => setCardValue(val, index, 'title')}
						/> :
						wrapTitle ?
							<TitleTag className='bpCenteredCircle__title'>
								<a
									className='bpCenteredCircle__titleLink'
									href={href}
									target={target}
									rel={rel}
									dangerouslySetInnerHTML={{ __html: titleHTML }}
								/>
							</TitleTag> :
							<TitleTag className='bpCenteredCircle__title' dangerouslySetInnerHTML={{ __html: titleHTML }} />
					)}

					{isDescription && (isEditor ?
						<RichTextComponent
							tagName='p'
							className='bpCenteredCircle__desc'
							placeholder={'Step description…'}
							allowedFormats={allowedRichTextFormats}
							val={card?.description}
							onChange={val => setCardValue(val, index, 'description')}
						/> :
						<p className='bpCenteredCircle__desc' dangerouslySetInnerHTML={{ __html: getSafeHTML(card?.description) }} />
					)}
				</article>;
			})}
		</div>
	</div>;
};
export default OneCard;
