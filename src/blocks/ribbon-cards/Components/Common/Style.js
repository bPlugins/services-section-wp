import { deskBreakpoint, mobileBreakpoint, tabBreakpoint } from '../../../../../../bpl-tools/utils/data';
import {
	getBackgroundCSS,
	getBorderBoxCSS,
	getBoxCSS,
	getMultiShadowCSS,
	getTypoCSS,
	isValidCSS
} from '../../../../../../bpl-tools/utils/getCSS';
import { getFlexAlign, getRibbonGeometryCSS } from '../../utils/functions';
import { tabletOnlyBreakpoint } from '../../utils/options';

/**
 * Runtime CSS for the Ribbon Cards block.
 *
 * Rendered inside the block tree so the editor and the frontend are driven by one
 * generator — there is no parallel PHP CSS path. Everything is scoped to `#${id}`
 * so multiple instances never collide.
 *
 * Only structural rules (grid/flex modes, ribbon clipping, svg reset, link reset)
 * live in style.scss; every themeable value is emitted here.
 *
 * @param {Object}  attributes Block attributes.
 * @param {string}  id         Unique wrapper id.
 * @param {boolean} isBackend  True in the editor — responsive visibility then dims
 *                             instead of hiding, so hidden items stay editable.
 */
const Style = ({ attributes, id, isBackend = false }) => {
	const { alignment = 'left', options = {}, styles = {} } = attributes || {};
	const { card = {}, ribbon = {}, icon = {}, title = {}, description = {}, button = {} } = styles;
	const { hideOn = {} } = options;

	const mainSl = `#${id}`;
	const sectionSl = `${mainSl} .bpRibbonCards`;
	const gridSl = `${sectionSl} .bpRibbonCards__grid`;
	const cardSl = `${gridSl} .bpRibbonCards__card`;
	const ribbonSl = `${cardSl} .bpRibbonCards__ribbon`;
	const iconSl = `${cardSl} .bpRibbonCards__icon`;
	const titleSl = `${cardSl} .bpRibbonCards__title`;
	const descSl = `${cardSl} .bpRibbonCards__desc`;
	const btnSl = `${cardSl} .bpRibbonCards__btn`;

	const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
	const transition = num(styles?.transition, 300);
	const easing = styles?.easing || 'ease';
	const columns = device => num(styles?.columns?.[device], 1) || 1;

	/**
	 * The ribbon's own `transform` already carries its rotation, so hover transforms
	 * are kept off it entirely — anything appended here would replace that rotation
	 * rather than compose with it.
	 */
	const transform = (translateY, rotate, scale) => {
		const parts = [];

		if (translateY) {
			parts.push(`translateY(${translateY}px)`);
		}
		if (rotate) {
			parts.push(`rotate(${rotate}deg)`);
		}
		if (Number.isFinite(Number(scale)) && 1 !== Number(scale)) {
			parts.push(`scale(${scale})`);
		}

		return parts.length ? `transform: ${parts.join(' ')};` : '';
	};

	const gridCSS = device => `
		grid-template-columns: repeat(${columns(device)}, 1fr);
		${isValidCSS('column-gap', `${num(styles?.columnGap?.[device], 0)}px`)}
		${isValidCSS('row-gap', `${num(styles?.rowGap?.[device], 0)}px`)}
		${isValidCSS('max-width', styles?.maxWidth?.[device])}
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
			${getTypoCSS('', ribbon?.typo)?.googleFontLink}
			${getTypoCSS('', title?.typo)?.googleFontLink}
			${getTypoCSS('', description?.typo)?.googleFontLink}
			${getTypoCSS('', button?.typo)?.googleFontLink}

			${getTypoCSS(ribbonSl, ribbon?.typo)?.styles}
			${getTypoCSS(titleSl, title?.typo)?.styles}
			${getTypoCSS(descSl, description?.typo)?.styles}
			${getTypoCSS(btnSl, button?.typo)?.styles}

			${sectionSl}{
				${getBackgroundCSS(styles?.bg)}
				${sectionBoxCSS('desktop')}
			}

			${gridSl}{
				${gridCSS('desktop')}
			}

			${cardSl}{
				${getBackgroundCSS(card?.bg)}
				${isValidCSS('padding', getBoxCSS(card?.padding))}
				${isValidCSS('border-radius', getBoxCSS(card?.radius))}
				${getBorderBoxCSS(card?.border)}
				${isValidCSS('box-shadow', getMultiShadowCSS(card?.shadow))}
				${isValidCSS('max-width', card?.maxWidth)}
				${isValidCSS('min-height', card?.minHeight)}
				${isValidCSS('align-items', getFlexAlign(alignment))}
				${isValidCSS('text-align', alignment)}
				transition: background ${transition}ms ${easing}, border-color ${transition}ms ${easing}, box-shadow ${transition}ms ${easing}, transform ${transition}ms ${easing};
			}

			${cardSl}:hover{
				${getBackgroundCSS(card?.hoverBg)}
				${isValidCSS('border-color', card?.hoverBorderColor)}
				${isValidCSS('box-shadow', getMultiShadowCSS(card?.hoverShadow))}
				${transform(card?.hoverTranslateY)}
			}

			${ribbonSl}{
				${getRibbonGeometryCSS(ribbon)}
				${isValidCSS('color', ribbon?.color)}
				${getBackgroundCSS(ribbon?.bg)}
				${isValidCSS('padding', getBoxCSS(ribbon?.padding))}
				${isValidCSS('box-shadow', getMultiShadowCSS(ribbon?.shadow))}
				transition: background ${transition}ms ${easing}, color ${transition}ms ${easing}, box-shadow ${transition}ms ${easing};
			}

			${cardSl}:hover .bpRibbonCards__ribbon{
				${isValidCSS('color', ribbon?.hoverColor)}
				${getBackgroundCSS(ribbon?.hoverBg)}
				${isValidCSS('box-shadow', getMultiShadowCSS(ribbon?.hoverShadow))}
			}

			${iconSl}{
				${isValidCSS('width', `${num(icon?.size, 56)}px`)}
				${isValidCSS('height', `${num(icon?.size, 56)}px`)}
				${isValidCSS('color', icon?.color)}
				${getBackgroundCSS(icon?.bg)}
				${isValidCSS('padding', getBoxCSS(icon?.padding))}
				${isValidCSS('border-radius', getBoxCSS(icon?.radius))}
				${getBorderBoxCSS(icon?.border)}
				${isValidCSS('margin', getBoxCSS(icon?.margin))}
				${isValidCSS('box-shadow', getMultiShadowCSS(icon?.shadow))}
				transition: background ${transition}ms ${easing}, color ${transition}ms ${easing}, border-color ${transition}ms ${easing}, transform ${transition}ms ${easing};
			}

			${iconSl} svg{
				${isValidCSS('width', `${num(icon?.iconSize, 27)}px`)}
				${isValidCSS('height', `${num(icon?.iconSize, 27)}px`)}
			}

			${cardSl}:hover .bpRibbonCards__icon{
				${isValidCSS('color', icon?.hoverColor)}
				${getBackgroundCSS(icon?.hoverBg)}
				${isValidCSS('border-color', icon?.hoverBorderColor)}
				${transform(0, icon?.hoverRotate, icon?.hoverScale)}
			}

			${titleSl}{
				${isValidCSS('color', title?.color)}
				${isValidCSS('margin', getBoxCSS(title?.margin))}
				transition: color ${transition}ms ${easing};
			}

			${cardSl}:hover .bpRibbonCards__title{
				${isValidCSS('color', title?.hoverColor)}
			}

			${descSl}{
				${isValidCSS('color', description?.color)}
				${isValidCSS('margin', getBoxCSS(description?.margin))}
			}

			${btnSl}{
				${isValidCSS('color', button?.color)}
				${getBackgroundCSS(button?.bg)}
				${isValidCSS('padding', getBoxCSS(button?.padding))}
				${isValidCSS('border-radius', getBoxCSS(button?.radius))}
				${getBorderBoxCSS(button?.border)}
				${isValidCSS('margin', getBoxCSS(button?.margin))}
				transition: color ${transition}ms ${easing}, background ${transition}ms ${easing}, border-color ${transition}ms ${easing};
			}

			${btnSl}:hover{
				${isValidCSS('color', button?.hoverColor)}
				${getBackgroundCSS(button?.hoverBg)}
				${isValidCSS('border-color', button?.hoverBorderColor)}
			}

			${tabBreakpoint}{
				${sectionSl}{
					${sectionBoxCSS('tablet')}
				}

				${gridSl}{
					${gridCSS('tablet')}
				}
			}

			${mobileBreakpoint}{
				${sectionSl}{
					${sectionBoxCSS('mobile')}
				}

				${gridSl}{
					${gridCSS('mobile')}
				}
			}

			${hiddenOn('desktop', deskBreakpoint)}
			${hiddenOn('tablet', tabletOnlyBreakpoint)}
			${hiddenOn('mobile', mobileBreakpoint)}
		`
	}} />;
};
export default Style;
