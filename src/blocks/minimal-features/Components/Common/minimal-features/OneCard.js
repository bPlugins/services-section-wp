import { getSafeHTML, getSafeLink, updateData } from '../../../utils/functions';
import { allowedRichTextFormats } from '../../../utils/options';

/**
 * The single markup source for both the editor and the frontend.
 *
 * `RichTextComponent` is injected by Edit.js only. Its presence is what puts this
 * component in "editor mode": text becomes editable and every navigation side
 * effect (card click, button href) is suppressed so editing never navigates away.
 */
const OneCard = ({ attributes, setAttributes, RichTextComponent }) => {
	const { options = {}, cards = [] } = attributes || {};
	const { isIcon = true, isTitle = true, isDescription = true, isAccent = true, isButton = false, titleTag = 'h3', clickOnCard = false, openInNewTab = false } = options;

	const isEditor = Boolean(RichTextComponent);
	const TitleTag = titleTag || 'h3';
	const target = openInNewTab ? '_blank' : '_self';
	const rel = openInNewTab ? 'noopener noreferrer' : undefined;

	const navigate = link => {
		const href = getSafeLink(link);

		if (href) {
			window.open(href, target);
		}
	};

	const setCardValue = (value, index, key) => setAttributes({ cards: updateData(cards, value, index, key) });

	/** Whole-card link behaviour. Frontend only, and never while the button owns the link. */
	const itemProps = card => {
		if (isEditor || !clickOnCard || !getSafeLink(card?.link)) {
			return {};
		}

		return {
			role: 'link',
			tabIndex: 0,
			onClick: () => navigate(card?.link),
			onKeyDown: e => {
				if ('Enter' === e.key || ' ' === e.key) {
					e.preventDefault();
					navigate(card?.link);
				}
			}
		};
	};

	return <div className='bpMinimalFeatures'>
		<div className='bpMinimalFeatures__grid'>
			{cards.map((card, index) => <article className='bpMinimalFeatures__item' key={index} {...itemProps(card)}>
				{isIcon && card?.icon && <span className='bpMinimalFeatures__icon' dangerouslySetInnerHTML={{ __html: card.icon }} />}

				{isTitle && (isEditor ?
					<RichTextComponent
						tagName={TitleTag}
						className='bpMinimalFeatures__title'
						placeholder={'Feature title…'}
						allowedFormats={allowedRichTextFormats}
						val={card?.title}
						onChange={val => setCardValue(val, index, 'title')}
					/> :
					<TitleTag className='bpMinimalFeatures__title' dangerouslySetInnerHTML={{ __html: getSafeHTML(card?.title) }} />
				)}

				{isDescription && (isEditor ?
					<RichTextComponent
						tagName='p'
						className='bpMinimalFeatures__desc'
						placeholder={'Feature description…'}
						allowedFormats={allowedRichTextFormats}
						val={card?.description}
						onChange={val => setCardValue(val, index, 'description')}
					/> :
					<p className='bpMinimalFeatures__desc' dangerouslySetInnerHTML={{ __html: getSafeHTML(card?.description) }} />
				)}

				{/* The wrapper forces its own line; the bar itself is inline-block so the
					card's text-align positions it — leaving its Margin control fully usable. */}
				{isAccent && <div className='bpMinimalFeatures__accentWrap' aria-hidden='true'>
					<span className='bpMinimalFeatures__accent' />
				</div>}

				{isButton && (isEditor ?
					<RichTextComponent
						tagName='span'
						className='bpMinimalFeatures__btn'
						placeholder={'Button label…'}
						allowedFormats={allowedRichTextFormats}
						val={card?.btnText}
						onChange={val => setCardValue(val, index, 'btnText')}
					/> :
					<a
						className='bpMinimalFeatures__btn'
						href={getSafeLink(card?.link)}
						target={target}
						rel={rel}
						onClick={e => e.stopPropagation()}
						dangerouslySetInnerHTML={{ __html: getSafeHTML(card?.btnText) }}
					/>
				)}
			</article>)}
		</div>
	</div>;
};
export default OneCard;
