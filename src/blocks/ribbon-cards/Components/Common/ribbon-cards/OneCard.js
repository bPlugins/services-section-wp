import { getIconMarkup, getSafeHTML, getSafeLink, hasInlineLink, updateData } from '../../../utils/functions';
import { allowedRichTextFormats } from '../../../utils/options';

/**
 * The single markup source for both the editor and the frontend.
 *
 * `RichTextComponent` is injected by Edit.js only; its presence is what puts this
 * component in editor mode, where the ribbon label, card title, description and
 * button label all become editable in place and nothing navigates.
 *
 * The ribbon is the card's first child and is absolutely positioned by the runtime
 * CSS, which puts it in the positioned-element paint layer — above the static
 * icon/title/description siblings, matching the original.
 *
 * A card with an empty `ribbonText` simply renders no ribbon, so the label can be
 * dropped per card without turning the feature off for the whole block.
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
 *
 * Icon markup goes through `getIconMarkup()` so the bundled icon sets' own root
 * `id` / `class` / `width` / `height` attributes can't collide with the block's
 * styling — see that helper for the full rationale.
 */
const OneCard = ({ attributes, setAttributes, RichTextComponent }) => {
	const { options = {}, cards = [] } = attributes || {};
	const {
		isRibbon = true,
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

	return <div className='bpRibbonCards'>
		<div className='bpRibbonCards__grid'>
			{cards.map((card, index) => {
				// Anchors are frontend-only: in the editor a live link would hijack
				// clicks meant for selecting and editing the block.
				const href = isEditor ? undefined : getSafeLink(card?.link);
				const linkIcon = Boolean(href) && ('icon' === linkOn || 'both' === linkOn);
				const linkTitle = Boolean(href) && ('title' === linkOn || 'both' === linkOn);

				const titleHTML = getSafeHTML(card?.title);
				// An author's own inline link wins; nesting anchors is invalid HTML.
				const wrapTitle = linkTitle && !hasInlineLink(titleHTML);

				/**
				 * Built separately so the clipping layer is declared once. It wraps the
				 * band rather than the card clipping it, so the card never becomes a
				 * scroll container — see `__ribbonClip` in style.scss.
				 */
				const ribbon = !isRibbon ? null : (isEditor ?
					<RichTextComponent
						tagName='span'
						className='bpRibbonCards__ribbon'
						placeholder={'New'}
						allowedFormats={allowedRichTextFormats}
						val={card?.ribbonText}
						onChange={val => setCardValue(val, index, 'ribbonText')}
					/> :
					card?.ribbonText ?
						<span className='bpRibbonCards__ribbon' dangerouslySetInnerHTML={{ __html: getSafeHTML(card.ribbonText) }} /> :
						null
				);

				return <article className='bpRibbonCards__card' key={index}>
					{ribbon && <span className='bpRibbonCards__ribbonClip'>{ribbon}</span>}

					{isIcon && card?.icon && (linkIcon ?
						<a
							className='bpRibbonCards__icon'
							href={href}
							target={target}
							rel={rel}
							aria-label={titleHTML ? undefined : 'Read more'}
							dangerouslySetInnerHTML={{ __html: getIconMarkup(card.icon) }}
						/> :
						<div className='bpRibbonCards__icon' dangerouslySetInnerHTML={{ __html: getIconMarkup(card.icon) }} />
					)}

					{isTitle && (isEditor ?
						<RichTextComponent
							tagName={TitleTag}
							className='bpRibbonCards__title'
							placeholder={'Card title…'}
							allowedFormats={allowedRichTextFormats}
							val={card?.title}
							onChange={val => setCardValue(val, index, 'title')}
						/> :
						wrapTitle ?
							<TitleTag className='bpRibbonCards__title'>
								<a
									className='bpRibbonCards__titleLink'
									href={href}
									target={target}
									rel={rel}
									dangerouslySetInnerHTML={{ __html: titleHTML }}
								/>
							</TitleTag> :
							<TitleTag className='bpRibbonCards__title' dangerouslySetInnerHTML={{ __html: titleHTML }} />
					)}

					{isDescription && (isEditor ?
						<RichTextComponent
							tagName='p'
							className='bpRibbonCards__desc'
							placeholder={'Card description…'}
							allowedFormats={allowedRichTextFormats}
							val={card?.description}
							onChange={val => setCardValue(val, index, 'description')}
						/> :
						<p className='bpRibbonCards__desc' dangerouslySetInnerHTML={{ __html: getSafeHTML(card?.description) }} />
					)}

					{isButton && (isEditor ?
						<RichTextComponent
							tagName='span'
							className='bpRibbonCards__btn'
							placeholder={'Button label…'}
							allowedFormats={allowedRichTextFormats}
							val={card?.btnText}
							onChange={val => setCardValue(val, index, 'btnText')}
						/> :
						<a
							className='bpRibbonCards__btn'
							href={href}
							target={target}
							rel={rel}
							dangerouslySetInnerHTML={{ __html: getSafeHTML(card?.btnText) }}
						/>
					)}
				</article>;
			})}
		</div>
	</div>;
};
export default OneCard;
