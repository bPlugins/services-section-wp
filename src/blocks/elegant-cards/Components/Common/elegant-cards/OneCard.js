import { getIconMarkup, getSafeHTML, getSafeLink, updateData } from '../../../utils/functions';
import { allowedRichTextFormats } from '../../../utils/options';

const OneCard = ({ attributes, setAttributes, RichTextComponent }) => {
	const { header = {}, options = {}, cards = [] } = attributes || {};
	const {
		isHeader = true,
		isEyebrow = true,
		isHeading = true,
		isIcon = true,
		isTitle = true,
		isDescription = true,
		isButton = true,
		headingTag = 'h2',
		titleTag = 'h3',
		openInNewTab = false
	} = options;

	const isEditor = Boolean(RichTextComponent);
	const HeadingTag = headingTag || 'h2';
	const TitleTag = titleTag || 'h3';

	const target = openInNewTab ? '_blank' : undefined;
	const rel = openInNewTab ? 'noopener noreferrer' : undefined;

	const setHeaderValue = (value, key) => setAttributes({ header: updateData(header, value, key) });
	const setCardValue = (value, index, key) => setAttributes({ cards: updateData(cards, value, index, key) });

	return <div className='bpElegantCards'>
		{isHeader && (isEyebrow || isHeading) && <div className='bpElegantCards__head'>
			{isEyebrow && (isEditor ?
				<RichTextComponent
					tagName='p'
					className='bpElegantCards__eyebrow'
					placeholder={'Eyebrow…'}
					allowedFormats={allowedRichTextFormats}
					val={header?.eyebrow}
					onChange={val => setHeaderValue(val, 'eyebrow')}
				/> :
				<p className='bpElegantCards__eyebrow' dangerouslySetInnerHTML={{ __html: getSafeHTML(header?.eyebrow) }} />
			)}

			{isHeading && (isEditor ?
				<RichTextComponent
					tagName={HeadingTag}
					className='bpElegantCards__heading'
					placeholder={'Section heading…'}
					allowedFormats={allowedRichTextFormats}
					val={header?.heading}
					onChange={val => setHeaderValue(val, 'heading')}
				/> :
				<HeadingTag className='bpElegantCards__heading' dangerouslySetInnerHTML={{ __html: getSafeHTML(header?.heading) }} />
			)}
		</div>}

		<div className='bpElegantCards__grid'>
			{cards.map((card, index) => <article className='bpElegantCards__card' key={index}>
				{isIcon && card?.icon &&
					<div className='bpElegantCards__icon' dangerouslySetInnerHTML={{ __html: getIconMarkup(card.icon) }} />}

				{isTitle && (isEditor ?
					<RichTextComponent
						tagName={TitleTag}
						className='bpElegantCards__title'
						placeholder={'Card title…'}
						allowedFormats={allowedRichTextFormats}
						val={card?.title}
						onChange={val => setCardValue(val, index, 'title')}
					/> :
					<TitleTag className='bpElegantCards__title' dangerouslySetInnerHTML={{ __html: getSafeHTML(card?.title) }} />
				)}

				{isDescription && (isEditor ?
					<RichTextComponent
						tagName='p'
						className='bpElegantCards__desc'
						placeholder={'Card description…'}
						allowedFormats={allowedRichTextFormats}
						val={card?.description}
						onChange={val => setCardValue(val, index, 'description')}
					/> :
					<p className='bpElegantCards__desc' dangerouslySetInnerHTML={{ __html: getSafeHTML(card?.description) }} />
				)}

				{isButton && (isEditor ?
					<RichTextComponent
						tagName='span'
						className='bpElegantCards__btn'
						placeholder={'Button label…'}
						allowedFormats={allowedRichTextFormats}
						val={card?.btnText}
						onChange={val => setCardValue(val, index, 'btnText')}
					/> :
					<a
						className='bpElegantCards__btn'
						href={getSafeLink(card?.link)}
						target={target}
						rel={rel}
						dangerouslySetInnerHTML={{ __html: getSafeHTML(card?.btnText) }}
					/>
				)}
			</article>)}
		</div>
	</div>;
};
export default OneCard;
