import { deskBreakpoint, mobileBreakpoint, tabBreakpoint } from '../../../../../../bpl-tools/utils/data';
import {
	getBackgroundCSS,
	getBorderBoxCSS,
	getBoxCSS,
	getMultiShadowCSS,
	getTypoCSS,
	isValidCSS
} from '../../../../../../bpl-tools/utils/getCSS';
import { getFlexAlign, getGlowGradient, getGlowOffsetCSS } from '../../utils/functions';
import { tabletOnlyBreakpoint } from '../../utils/options';

/**
 * Runtime CSS for the Feature Spotlight block.
 *
 * Rendered inside the block tree so the editor and the frontend are driven by one
 * generator — there is no parallel PHP CSS path. Everything is scoped to `#${id}`
 * so multiple instances never collide.
 *
 * Only structural rules (grid/flex modes, glow clipping and stacking, svg reset,
 * link reset) live in style.scss; every themeable value is emitted here.
 *
 * @param {Object}  attributes Block attributes.
 * @param {string}  id         Unique wrapper id.
 * @param {boolean} isBackend  True in the editor — responsive visibility then dims
 *                             instead of hiding, so hidden items stay editable.
 */
const Style = ({ attributes, id, isBackend = false }) => {
	const { alignment = 'left', options = {}, styles = {} } = attributes || {};
	const { card = {}, glow = {}, icon = {}, title = {}, description = {}, button = {} } = styles;
	const { hideOn = {} } = options;

	const mainSl = `#${id}`;
	const sectionSl = `${mainSl} .bpFeatureSpotlight`;
	const gridSl = `${sectionSl} .bpFeatureSpotlight__grid`;
	const cardSl = `${gridSl} .bpFeatureSpotlight__card`;
	const glowSl = `${cardSl} .bpFeatureSpotlight__glow`;
	const iconSl = `${cardSl} .bpFeatureSpotlight__icon`;
	const titleSl = `${cardSl} .bpFeatureSpotlight__title`;
	const descSl = `${cardSl} .bpFeatureSpotlight__desc`;
	const btnSl = `${cardSl} .bpFeatureSpotlight__btn`;
	const btnIconSl = `${btnSl} .bpFeatureSpotlight__btnIcon`;

	const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
	const transition = num(styles?.transition, 300);
	const easing = styles?.easing || 'ease';
	const glowTransition = num(glow?.transition, 450);
	const columns = device => num(styles?.columns?.[device], 1) || 1;

	/**
	 * `isValidCSS` leans on `isExist`, and `isExist(0) === false` — so a scale of `0`
	 * (a legitimately collapsed glow) would be silently dropped. Emit any finite
	 * number instead of testing truthiness.
	 */
	const scaleDecl = value => (Number.isFinite(Number(value)) ? `transform: scale(${Number(value)});` : '');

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
			${getTypoCSS('', title?.typo)?.googleFontLink}
			${getTypoCSS('', description?.typo)?.googleFontLink}
			${getTypoCSS('', button?.typo)?.googleFontLink}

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

			${glowSl}{
				${isValidCSS('width', `${num(glow?.size, 200)}px`)}
				${isValidCSS('height', `${num(glow?.size, 200)}px`)}
				${getGlowOffsetCSS(glow)}
				${isValidCSS('border-radius', getBoxCSS(glow?.radius))}
				background: ${getGlowGradient(glow?.color, glow?.spread)};
				${scaleDecl(glow?.scale)}
				transition: transform ${glowTransition}ms ${easing};
			}

			${cardSl}:hover .bpFeatureSpotlight__glow{
				${scaleDecl(glow?.hoverScale)}
			}

			${iconSl}{
				${isValidCSS('width', `${num(icon?.size, 60)}px`)}
				${isValidCSS('height', `${num(icon?.size, 60)}px`)}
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
				${isValidCSS('width', `${num(icon?.iconSize, 30)}px`)}
				${isValidCSS('height', `${num(icon?.iconSize, 30)}px`)}
			}

			${cardSl}:hover .bpFeatureSpotlight__icon{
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

			${cardSl}:hover .bpFeatureSpotlight__title{
				${isValidCSS('color', title?.hoverColor)}
			}

			${descSl}{
				${isValidCSS('color', description?.color)}
				${isValidCSS('margin', getBoxCSS(description?.margin))}
			}

			${btnSl}{
				${isValidCSS('color', button?.color)}
				${getBackgroundCSS(button?.bg)}
				${isValidCSS('gap', `${num(button?.iconGap, 8)}px`)}
				${isValidCSS('padding', getBoxCSS(button?.padding))}
				${isValidCSS('border-radius', getBoxCSS(button?.radius))}
				${getBorderBoxCSS(button?.border)}
				${isValidCSS('margin', getBoxCSS(button?.margin))}
				transition: gap ${transition}ms ${easing}, color ${transition}ms ${easing}, background ${transition}ms ${easing}, border-color ${transition}ms ${easing};
			}

			${btnSl}:hover{
				${isValidCSS('color', button?.hoverColor)}
				${getBackgroundCSS(button?.hoverBg)}
				${isValidCSS('border-color', button?.hoverBorderColor)}
				${isValidCSS('gap', `${num(button?.hoverIconGap, num(button?.iconGap, 8))}px`)}
			}

			${btnIconSl} svg{
				${isValidCSS('width', `${num(button?.iconSize, 16)}px`)}
				${isValidCSS('height', `${num(button?.iconSize, 16)}px`)}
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
