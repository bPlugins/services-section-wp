import { getIconMarkup, getSafeHTML, getSafeLink, updateData } from '../../../utils/functions';
import { allowedRichTextFormats } from '../../../utils/options';

/**
 * The single markup source for both the editor and the frontend.
 *
 * `RichTextComponent` is injected by Edit.js only; its presence is what puts this
 * component in editor mode, where title/description/button label become editable
 * in place and the button stops navigating.
 *
 * The corner glow is a real element rather than the original's `::before` on the
 * card, so its colour, spread, size, offset, radius and rest/hover intensity are
 * all attribute-driven. It is rendered first so it paints beneath the content, and
 * the card clips it via `overflow: hidden` (see style.scss).
 *
 * The button's arrow is a sibling of the editable label, never inside it, so
 * RichText can't swallow or serialise the SVG.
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
		? <span className='bpGlowCards__btnIcon' aria-hidden='true' dangerouslySetInnerHTML={{ __html: getIconMarkup(btnIcon) }} />
		: null;

	return <div className='bpGlowCards'>
		<div className='bpGlowCards__grid'>
			{cards.map((card, index) => <article className='bpGlowCards__card' key={index}>
				{isGlow && <span className='bpGlowCards__glow' aria-hidden='true' />}

				{isIcon && card?.icon &&
					<div className='bpGlowCards__icon' dangerouslySetInnerHTML={{ __html: getIconMarkup(card.icon) }} />}

				{isTitle && (isEditor ?
					<RichTextComponent
						tagName={TitleTag}
						className='bpGlowCards__title'
						placeholder={'Card title…'}
						allowedFormats={allowedRichTextFormats}
						val={card?.title}
						onChange={val => setCardValue(val, index, 'title')}
					/> :
					<TitleTag className='bpGlowCards__title' dangerouslySetInnerHTML={{ __html: getSafeHTML(card?.title) }} />
				)}

				{isDescription && (isEditor ?
					<RichTextComponent
						tagName='p'
						className='bpGlowCards__desc'
						placeholder={'Card description…'}
						allowedFormats={allowedRichTextFormats}
						val={card?.description}
						onChange={val => setCardValue(val, index, 'description')}
					/> :
					<p className='bpGlowCards__desc' dangerouslySetInnerHTML={{ __html: getSafeHTML(card?.description) }} />
				)}

				{isButton && (isEditor ?
					<span className='bpGlowCards__btn'>
						<RichTextComponent
							tagName='span'
							className='bpGlowCards__btnLabel'
							placeholder={'Button label…'}
							allowedFormats={allowedRichTextFormats}
							val={card?.btnText}
							onChange={val => setCardValue(val, index, 'btnText')}
						/>
						{arrow}
					</span> :
					<a
						className='bpGlowCards__btn'
						href={getSafeLink(card?.link)}
						target={target}
						rel={rel}
					>
						<span className='bpGlowCards__btnLabel' dangerouslySetInnerHTML={{ __html: getSafeHTML(card?.btnText) }} />
						{arrow}
					</a>
				)}
			</article>)}
		</div>
	</div>;
};
export default OneCard;
