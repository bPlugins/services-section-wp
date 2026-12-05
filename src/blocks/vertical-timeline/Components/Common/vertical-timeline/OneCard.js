import { getSafeHTML, getSafeLink, hasInlineLink, updateData } from '../../../utils/functions';
import { allowedRichTextFormats } from '../../../utils/options';

/**
 * The single markup source for both the editor and the frontend.
 *
 * `RichTextComponent` is injected by Edit.js only; its presence is what puts this
 * component in editor mode, where title/description become editable in place.
 *
 * The rail is a real element rather than the original's `::before` on the track,
 * so its width, style, colour and inset are all attribute-driven. All three
 * indicator variants sit inside the same `__indicator` circle, so the circle's
 * styling applies identically whichever one is chosen.
 *
 * Linking is done by **swapping the element's tag**, never by adding a wrapper: a
 * linked indicator is the same `__indicator` node rendered as an `<a>`, and a
 * linked title nests one `<a>` inside the existing heading. The unlinked markup is
 * therefore byte-identical to the pre-link version, which is what keeps the
 * layout — including the absolutely-positioned indicator — provably unchanged.
 */
const OneCard = ({ attributes, setAttributes, RichTextComponent }) => {
	const { options = {}, cards = [] } = attributes || {};
	const {
		isLine = true,
		isIndicator = true,
		indicator = 'icon',
		isTitle = true,
		isDescription = true,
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

	return <div className='bpVerticalTimeline'>
		<div className='bpVerticalTimeline__track'>
			{/* First child, so `__item:last-child` still resolves to the last item. */}
			{isLine && <span className='bpVerticalTimeline__line' aria-hidden='true' />}

			{cards.map((card, index) => {
				// Anchors are frontend-only: in the editor a live link would hijack
				// clicks meant for selecting and editing the block.
				const href = isEditor ? undefined : getSafeLink(card?.link);
				const linkIndicator = Boolean(href) && ('icon' === linkOn || 'both' === linkOn);
				const linkTitle = Boolean(href) && ('title' === linkOn || 'both' === linkOn);

				const titleHTML = getSafeHTML(card?.title);
				// An author's own inline link wins; nesting anchors is invalid HTML.
				const wrapTitle = linkTitle && !hasInlineLink(titleHTML);

				const indicatorBody = <>
					{'icon' === indicator && card?.icon &&
						<span className='bpVerticalTimeline__indicatorIcon' dangerouslySetInnerHTML={{ __html: card.icon }} />}

					{'number' === indicator &&
						<span className='bpVerticalTimeline__indicatorNumber'>{index + 1}</span>}

					{'dot' === indicator &&
						<span className='bpVerticalTimeline__indicatorDot' aria-hidden='true' />}
				</>;

				return <article className='bpVerticalTimeline__item' key={index}>
					{isIndicator && (linkIndicator ?
						<a
							className='bpVerticalTimeline__indicator'
							href={href}
							target={target}
							rel={rel}
							aria-label={titleHTML ? undefined : 'Read more'}
						>
							{indicatorBody}
						</a> :
						<div className='bpVerticalTimeline__indicator'>
							{indicatorBody}
						</div>
					)}

					<div className='bpVerticalTimeline__card'>
						{isTitle && (isEditor ?
							<RichTextComponent
								tagName={TitleTag}
								className='bpVerticalTimeline__title'
								placeholder={'Step title…'}
								allowedFormats={allowedRichTextFormats}
								val={card?.title}
								onChange={val => setCardValue(val, index, 'title')}
							/> :
							wrapTitle ?
								<TitleTag className='bpVerticalTimeline__title'>
									<a
										className='bpVerticalTimeline__titleLink'
										href={href}
										target={target}
										rel={rel}
										dangerouslySetInnerHTML={{ __html: titleHTML }}
									/>
								</TitleTag> :
								<TitleTag className='bpVerticalTimeline__title' dangerouslySetInnerHTML={{ __html: titleHTML }} />
						)}

						{isDescription && (isEditor ?
							<RichTextComponent
								tagName='p'
								className='bpVerticalTimeline__desc'
								placeholder={'Step description…'}
								allowedFormats={allowedRichTextFormats}
								val={card?.description}
								onChange={val => setCardValue(val, index, 'description')}
							/> :
							<p className='bpVerticalTimeline__desc' dangerouslySetInnerHTML={{ __html: getSafeHTML(card?.description) }} />
						)}
					</div>
				</article>;
			})}
		</div>
	</div>;
};
export default OneCard;
