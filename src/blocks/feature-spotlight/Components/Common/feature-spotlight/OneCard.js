import { getIconMarkup, getSafeHTML, getSafeLink, hasInlineLink, updateData } from '../../../utils/functions';
import { allowedRichTextFormats } from '../../../utils/options';

/**
 * The single markup source for both the editor and the frontend.
 *
 * `RichTextComponent` is injected by Edit.js only; its presence is what puts this
 * component in editor mode, where the title, description and button label become
 * editable in place and the button stops navigating.
 *
 * The corner glow is a real element inside a dedicated `__glowClip` layer rather
 * than the original's `::before` on the card. Two reasons: it makes the glow fully
 * attribute-driven, and the clipping it needs must not live on the card — see
 * `__glowClip` in style.scss for why.
 *
 * Linking is done by **swapping the element's tag**, never by adding a wrapper: a
 * linked icon is the same `__icon` node rendered as an `<a>`, and a linked title
 * nests one `<a>` inside the existing heading. The unlinked markup is therefore
 * byte-identical to the unlinked original, which is what keeps the layout — and the
 * card's flex alignment — provably unchanged.
 *
 * One `cards[].link` per card feeds the icon, the title and the button; `linkOn`
 * decides which of the icon/title use it, while the button is always clickable
 * when shown.
 *
 * The button's arrow is a **sibling** of the RichText label, never inside it —
 * RichText would swallow or re-serialise the SVG.
 *
 * Icon markup goes through `getIconMarkup()` so the bundled icon sets' own root
 * `id` / `class` / `width` / `height` attributes can't collide with the block's
 * styling — see that helper for the full rationale.
 */
const OneCard = ({ attributes, setAttributes, RichTextComponent }) => {
	const { options = {}, cards = [] } = attributes || {};
	const {
		isGlow = true,
		isIcon = true,
		isTitle = true,
		isDescription = true,
		isButton = true,
		isBtnIcon = true,
		titleTag = 'h3',
		linkOn = 'both',
		openInNewTab = false,
		btnIcon = ''
	} = options;

	const isEditor = Boolean(RichTextComponent);
	const TitleTag = titleTag || 'h3';

	// Omitted rather than set to '_self' so the default markup stays minimal.
	const target = openInNewTab ? '_blank' : undefined;
	const rel = openInNewTab ? 'noopener noreferrer' : undefined;

	const setCardValue = (value, index, key) => setAttributes({ cards: updateData(cards, value, index, key) });

	const arrow = isBtnIcon && btnIcon
		? <span className='bpFeatureSpotlight__btnIcon' aria-hidden='true' dangerouslySetInnerHTML={{ __html: getIconMarkup(btnIcon) }} />
		: null;

	return <div className='bpFeatureSpotlight'>
		<div className='bpFeatureSpotlight__grid'>
			{cards.map((card, index) => {
				// Anchors are frontend-only: in the editor a live link would hijack
				// clicks meant for selecting and editing the block.
				const href = isEditor ? undefined : getSafeLink(card?.link);
				const linkIcon = Boolean(href) && ('icon' === linkOn || 'both' === linkOn);
				const linkTitle = Boolean(href) && ('title' === linkOn || 'both' === linkOn);

				const titleHTML = getSafeHTML(card?.title);
				// An author's own inline link wins; nesting anchors is invalid HTML.
				const wrapTitle = linkTitle && !hasInlineLink(titleHTML);

				return <article className='bpFeatureSpotlight__card' key={index}>
					{isGlow && <span className='bpFeatureSpotlight__glowClip' aria-hidden='true'>
						<span className='bpFeatureSpotlight__glow' />
					</span>}

					{isIcon && card?.icon && (linkIcon ?
						<a
							className='bpFeatureSpotlight__icon'
							href={href}
							target={target}
							rel={rel}
							aria-label={titleHTML ? undefined : 'Read more'}
							dangerouslySetInnerHTML={{ __html: getIconMarkup(card.icon) }}
						/> :
						<div className='bpFeatureSpotlight__icon' dangerouslySetInnerHTML={{ __html: getIconMarkup(card.icon) }} />
					)}

					{isTitle && (isEditor ?
						<RichTextComponent
							tagName={TitleTag}
							className='bpFeatureSpotlight__title'
							placeholder={'Card title…'}
							allowedFormats={allowedRichTextFormats}
							val={card?.title}
							onChange={val => setCardValue(val, index, 'title')}
						/> :
						wrapTitle ?
							<TitleTag className='bpFeatureSpotlight__title'>
								<a
									className='bpFeatureSpotlight__titleLink'
									href={href}
									target={target}
									rel={rel}
									dangerouslySetInnerHTML={{ __html: titleHTML }}
								/>
							</TitleTag> :
							<TitleTag className='bpFeatureSpotlight__title' dangerouslySetInnerHTML={{ __html: titleHTML }} />
					)}

					{isDescription && (isEditor ?
						<RichTextComponent
							tagName='p'
							className='bpFeatureSpotlight__desc'
							placeholder={'Card description…'}
							allowedFormats={allowedRichTextFormats}
							val={card?.description}
							onChange={val => setCardValue(val, index, 'description')}
						/> :
						<p className='bpFeatureSpotlight__desc' dangerouslySetInnerHTML={{ __html: getSafeHTML(card?.description) }} />
					)}

					{isButton && (isEditor ?
						<span className='bpFeatureSpotlight__btn'>
							<RichTextComponent
								tagName='span'
								className='bpFeatureSpotlight__btnLabel'
								placeholder={'Button label…'}
								allowedFormats={allowedRichTextFormats}
								val={card?.btnText}
								onChange={val => setCardValue(val, index, 'btnText')}
							/>
							{arrow}
						</span> :
						<a
							className='bpFeatureSpotlight__btn'
							href={href}
							target={target}
							rel={rel}
						>
							<span className='bpFeatureSpotlight__btnLabel' dangerouslySetInnerHTML={{ __html: getSafeHTML(card?.btnText) }} />
							{arrow}
						</a>
					)}
				</article>;
			})}
		</div>
	</div>;
};
export default OneCard;
