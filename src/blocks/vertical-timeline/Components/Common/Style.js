import { deskBreakpoint, mobileBreakpoint, tabBreakpoint } from '../../../../../../bpl-tools/utils/data';
import {
	getBackgroundCSS,
	getBorderBoxCSS,
	getBoxCSS,
	getMultiShadowCSS,
	getTypoCSS,
	isValidCSS
} from '../../../../../../bpl-tools/utils/getCSS';
import { tabletOnlyBreakpoint } from '../../utils/options';

/**
 * Runtime CSS for the Vertical Timeline block.
 *
 * Rendered inside the block tree so the editor and the frontend are driven by one
 * generator — there is no parallel PHP CSS path. Everything is scoped to `#${id}`
 * so multiple instances never collide.
 *
 * Only structural rules (positioning modes, grid centring, svg reset) live in
 * style.scss; every themeable value is emitted here.
 *
 * @param {Object}  attributes Block attributes.
 * @param {string}  id         Unique wrapper id.
 * @param {boolean} isBackend  True in the editor — responsive visibility then dims
 *                             instead of hiding, so hidden items stay editable.
 */
const Style = ({ attributes, id, isBackend = false }) => {
	const { alignment = 'left', options = {}, styles = {} } = attributes || {};
	const { item = {}, line = {}, indicator = {}, card = {}, title = {}, description = {} } = styles;
	const { hideOn = {} } = options;

	const mainSl = `#${id}`;
	const sectionSl = `${mainSl} .bpVerticalTimeline`;
	const trackSl = `${sectionSl} .bpVerticalTimeline__track`;
	const lineSl = `${trackSl} .bpVerticalTimeline__line`;
	const itemSl = `${trackSl} .bpVerticalTimeline__item`;
	const indicatorSl = `${itemSl} .bpVerticalTimeline__indicator`;
	const numberSl = `${indicatorSl} .bpVerticalTimeline__indicatorNumber`;
	const dotSl = `${indicatorSl} .bpVerticalTimeline__indicatorDot`;
	const cardSl = `${itemSl} .bpVerticalTimeline__card`;
	const titleSl = `${cardSl} .bpVerticalTimeline__title`;
	const descSl = `${cardSl} .bpVerticalTimeline__desc`;

	const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
	const transition = num(styles?.transition, 300);
	const indicatorSize = num(indicator?.size, 56);
	const lineWidth = line?.width || '2px';
	const isGradientLine = 'gradient' === (line?.style || 'gradient');

	/* ------------------------------------------------------------------ *
	 * Rail + indenting geometry
	 *
	 * The original hard-codes `left: 27px` on the rail and `padding-left: 78px`
	 * on each item — both derived from a 56px icon (56/2 - 2/2 = 27, 56 + 22 = 78).
	 * Publishing the icon size, rail width and icon gap as custom properties and
	 * deriving both values with calc() keeps the rail centred under the indicator
	 * and the cards clear of it at *any* icon size, instead of breaking the moment
	 * someone changes it.
	 *
	 * `--vtGap` is per-device, so the vars block is re-emitted in each breakpoint.
	 * ------------------------------------------------------------------ */
	const trackVars = device => `
		--vtIndicator: ${indicatorSize}px;
		--vtLineWidth: ${lineWidth};
		--vtGap: ${num(indicator?.gap?.[device], 0)}px;
	`;

	const sectionBoxCSS = device => `
		${isValidCSS('padding', getBoxCSS(styles?.padding?.[device]))}
		${isValidCSS('margin', getBoxCSS(styles?.margin?.[device]))}
	`;

	/** Editor keeps hidden items visible-but-dimmed so they stay editable. */
	const hideCSS = isBackend ? 'opacity: 0.5;' : 'display: none;';
	const hiddenOn = (device, query) => (hideOn?.[device] ? `${query}{ ${sectionSl}{ ${hideCSS} } }` : '');

	return <style dangerouslySetInnerHTML={{
		__html: `
			${getTypoCSS('', title?.typo)?.googleFontLink}
			${getTypoCSS('', description?.typo)?.googleFontLink}
			${getTypoCSS('', indicator?.numberTypo)?.googleFontLink}

			${getTypoCSS(titleSl, title?.typo)?.styles}
			${getTypoCSS(descSl, description?.typo)?.styles}
			${getTypoCSS(numberSl, indicator?.numberTypo)?.styles}

			${sectionSl}{
				${getBackgroundCSS(styles?.bg)}
				${isValidCSS('color', styles?.color)}
				${sectionBoxCSS('desktop')}
			}

			${trackSl}{
				${trackVars('desktop')}
				${isValidCSS('max-width', styles?.maxWidth?.desktop)}
			}

			${lineSl}{
				left: calc(var(--vtIndicator) / 2 - var(--vtLineWidth) / 2);
				top: ${line?.inset || '0px'};
				bottom: ${line?.inset || '0px'};
				${isGradientLine ?
				`width: var(--vtLineWidth);
					${getBackgroundCSS(line?.bg)}` :
				`width: 0;
					${isValidCSS('border-left', `${lineWidth} ${line?.style} ${line?.color}`)}`
			}
			}

			${itemSl}{
				padding-left: calc(var(--vtIndicator) + var(--vtGap));
				${isValidCSS('padding-bottom', `${num(item?.gap?.desktop, 0)}px`)}
			}

			${itemSl}:last-child{
				padding-bottom: 0;
			}

			${indicatorSl}{
				${isValidCSS('width', `${indicatorSize}px`)}
				${isValidCSS('height', `${indicatorSize}px`)}
				${isValidCSS('color', indicator?.color)}
				${getBackgroundCSS(indicator?.bg)}
				${isValidCSS('border-radius', getBoxCSS(indicator?.radius))}
				${getBorderBoxCSS(indicator?.border)}
				${isValidCSS('box-shadow', getMultiShadowCSS(indicator?.shadow))}
				transition: background ${transition}ms ease, color ${transition}ms ease, border-color ${transition}ms ease, box-shadow ${transition}ms ease;
			}

			${indicatorSl} svg{
				${isValidCSS('width', `${num(indicator?.iconSize, 26)}px`)}
				${isValidCSS('height', `${num(indicator?.iconSize, 26)}px`)}
			}

			${dotSl}{
				${isValidCSS('width', `${num(indicator?.dotSize, 14)}px`)}
				${isValidCSS('height', `${num(indicator?.dotSize, 14)}px`)}
			}

			${itemSl}:hover .bpVerticalTimeline__indicator{
				${isValidCSS('color', indicator?.hoverColor)}
				${getBackgroundCSS(indicator?.hoverBg)}
				${isValidCSS('border-color', indicator?.hoverBorderColor)}
			}

			${cardSl}{
				${getBackgroundCSS(card?.bg)}
				${isValidCSS('padding', getBoxCSS(card?.padding))}
				${isValidCSS('margin', getBoxCSS(card?.margin))}
				${isValidCSS('border-radius', getBoxCSS(card?.radius))}
				${getBorderBoxCSS(card?.border)}
				${isValidCSS('box-shadow', getMultiShadowCSS(card?.shadow))}
				${isValidCSS('text-align', alignment)}
				transition: transform ${transition}ms ease, background ${transition}ms ease, border-color ${transition}ms ease, box-shadow ${transition}ms ease;
			}

			${cardSl}:hover{
				${getBackgroundCSS(card?.hoverBg)}
				${isValidCSS('border-color', card?.hoverBorderColor)}
				${isValidCSS('box-shadow', getMultiShadowCSS(card?.hoverShadow))}
				${card?.hoverTranslateX ? `transform: translateX(${card.hoverTranslateX}px);` : ''}
			}

			${titleSl}{
				${isValidCSS('color', title?.color)}
				${isValidCSS('margin', getBoxCSS(title?.margin))}
				transition: color ${transition}ms ease;
			}

			${cardSl}:hover .bpVerticalTimeline__title{
				${isValidCSS('color', title?.hoverColor)}
			}

			${descSl}{
				${isValidCSS('color', description?.color)}
				${isValidCSS('margin', getBoxCSS(description?.margin))}
			}

			${tabBreakpoint}{
				${sectionSl}{
					${sectionBoxCSS('tablet')}
				}

				${trackSl}{
					${trackVars('tablet')}
					${isValidCSS('max-width', styles?.maxWidth?.tablet)}
				}

				${itemSl}{
					${isValidCSS('padding-bottom', `${num(item?.gap?.tablet, 0)}px`)}
				}

				${itemSl}:last-child{
					padding-bottom: 0;
				}
			}

			${mobileBreakpoint}{
				${sectionSl}{
					${sectionBoxCSS('mobile')}
				}

				${trackSl}{
					${trackVars('mobile')}
					${isValidCSS('max-width', styles?.maxWidth?.mobile)}
				}

				${itemSl}{
					${isValidCSS('padding-bottom', `${num(item?.gap?.mobile, 0)}px`)}
				}

				${itemSl}:last-child{
					padding-bottom: 0;
				}
			}

			${hiddenOn('desktop', deskBreakpoint)}
			${hiddenOn('tablet', tabletOnlyBreakpoint)}
			${hiddenOn('mobile', mobileBreakpoint)}
		`
	}} />;
};
export default Style;
