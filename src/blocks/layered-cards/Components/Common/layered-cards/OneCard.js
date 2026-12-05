import { getSafeHTML, getSafeLink, hasInlineLink, updateData } from '../../../utils/functions';
import { allowedRichTextFormats } from '../../../utils/options';

/**
 * The single markup source for both the editor and the frontend.
 *
 * `RichTextComponent` is injected by Edit.js only; its presence is what puts this
 * component in editor mode, where title/description/button become editable in
 * place and nothing navigates.
 *
 * The offset accent layer is a real element rather than the original's `::before`
 * on the item, so its offset, overhang, radius, fill, opacity and stacking order
 * are all attribute-driven. It is rendered *before* the card so it paints beneath
 * by document order even when z-index is left at 0.
 *
 * Linking is done by **swapping the element's tag**, never by adding a wrapper: a
 * linked icon is the same `__icon` node rendered as an `<a>`, and a linked title
 * nests one `<a>` inside the existing heading. The unlinked markup is therefore
 * byte-identical to the pre-link version, which is what keeps the layout — and the
 * card's flex alignment — provably unchanged.
 *
 * One `cards[].link` per card feeds the icon, the title and the button; `linkOn`
 * decides which of the icon/title use it, while the button is always clickable
 * when shown.
 */
const OneCard = ({ attributes, setAttributes, RichTextComponent }) => {
	const { options = {}, cards = [] } = attributes || {};
	const {
		isLayer = true,
		isIcon = true,
		isTitle = true,
		isDescription = true,
		isButton = false,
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

	return <div className='bpLayeredCards'>
		<div className='bpLayeredCards__grid'>
			{cards.map((card, index) => {
				// Anchors are frontend-only: in the editor a live link would hijack
				// clicks meant for selecting and editing the block.
				const href = isEditor ? undefined : getSafeLink(card?.link);
				const linkIcon = Boolean(href) && ('icon' === linkOn || 'both' === linkOn);
				const linkTitle = Boolean(href) && ('title' === linkOn || 'both' === linkOn);

				const titleHTML = getSafeHTML(card?.title);
				// An author's own inline link wins; nesting anchors is invalid HTML.
				const wrapTitle = linkTitle && !hasInlineLink(titleHTML);

				return <article className='bpLayeredCards__item' key={index}>
					{isLayer && <span className='bpLayeredCards__layer' aria-hidden='true' />}

					<div className='bpLayeredCards__card'>
						{isIcon && card?.icon && (linkIcon ?
							<a
								className='bpLayeredCards__icon'
								href={href}
								target={target}
								rel={rel}
								aria-label={titleHTML ? undefined : 'Read more'}
								dangerouslySetInnerHTML={{ __html: card.icon }}
							/> :
							<div className='bpLayeredCards__icon' dangerouslySetInnerHTML={{ __html: card.icon }} />
						)}

						{isTitle && (isEditor ?
							<RichTextComponent
								tagName={TitleTag}
								className='bpLayeredCards__title'
								placeholder={'Card title…'}
								allowedFormats={allowedRichTextFormats}
								val={card?.title}
								onChange={val => setCardValue(val, index, 'title')}
							/> :
							wrapTitle ?
								<TitleTag className='bpLayeredCards__title'>
									<a
										className='bpLayeredCards__titleLink'
										href={href}
										target={target}
										rel={rel}
										dangerouslySetInnerHTML={{ __html: titleHTML }}
									/>
								</TitleTag> :
								<TitleTag className='bpLayeredCards__title' dangerouslySetInnerHTML={{ __html: titleHTML }} />
						)}

						{isDescription && (isEditor ?
							<RichTextComponent
								tagName='p'
								className='bpLayeredCards__desc'
								placeholder={'Card description…'}
								allowedFormats={allowedRichTextFormats}
								val={card?.description}
								onChange={val => setCardValue(val, index, 'description')}
							/> :
							<p className='bpLayeredCards__desc' dangerouslySetInnerHTML={{ __html: getSafeHTML(card?.description) }} />
						)}

						{isButton && (isEditor ?
							<RichTextComponent
								tagName='span'
								className='bpLayeredCards__btn'
								placeholder={'Button label…'}
								allowedFormats={allowedRichTextFormats}
								val={card?.btnText}
								onChange={val => setCardValue(val, index, 'btnText')}
							/> :
							<a
								className='bpLayeredCards__btn'
								href={href}
								target={target}
								rel={rel}
								dangerouslySetInnerHTML={{ __html: getSafeHTML(card?.btnText) }}
							/>
						)}
					</div>
				</article>;
			})}
		</div>
	</div>;
};
export default OneCard;
