import { deskBreakpoint, mobileBreakpoint, tabBreakpoint } from '../../../../../../bpl-tools/utils/data';
import {
	getBackgroundCSS,
	getBorderBoxCSS,
	getBoxCSS,
	getMultiShadowCSS,
	getTypoCSS,
	isValidCSS
} from '../../../../../../bpl-tools/utils/getCSS';
import { getFlexAlign, getGlowGradient } from '../../utils/functions';
import { tabletOnlyBreakpoint } from '../../utils/options';

/**
 * Runtime CSS for the Glow Cards block.
 *
 * Rendered inside the block tree so the editor and the frontend are driven by one
 * generator — there is no parallel PHP CSS path. Everything is scoped to `#${id}`
 * so multiple instances never collide.
 *
 * Only structural rules (grid/flex modes, absolute positioning, overflow clipping,
 * svg reset) live in style.scss; every themeable value is emitted here.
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
	const sectionSl = `${mainSl} .bpGlowCards`;
	const gridSl = `${sectionSl} .bpGlowCards__grid`;
	const cardSl = `${gridSl} .bpGlowCards__card`;
	const glowSl = `${cardSl} .bpGlowCards__glow`;
	const iconSl = `${cardSl} .bpGlowCards__icon`;
	const titleSl = `${cardSl} .bpGlowCards__title`;
	const descSl = `${cardSl} .bpGlowCards__desc`;
	const btnSl = `${cardSl} .bpGlowCards__btn`;
	const btnIconSl = `${btnSl} .bpGlowCards__btnIcon`;

	const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
	const transition = num(styles?.transition, 300);
	const easing = styles?.easing || 'ease';
	const glowTransition = num(glow?.transition, 400);
	const columns = device => num(styles?.columns?.[device], 1) || 1;

	/**
	 * Numeric declaration that survives `0`.
	 *
	 * `isValidCSS` leans on `isExist`, and `isExist(0) === false` — so the glow's
	 * resting `opacity: 0` (the whole point of the effect) would silently vanish.
	 */
	const numDecl = (prop, value) => {
		if (null === value || undefined === value || '' === value || !Number.isFinite(Number(value))) {
			return '';
		}
		return `${prop}: ${value};`;
	};

	const transform = (rotate, scale) => {
		const parts = [];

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
				${isValidCSS('min-height', card?.minHeight)}
				${isValidCSS('align-items', getFlexAlign(alignment))}
				${isValidCSS('text-align', alignment)}
				transition: background ${transition}ms ${easing}, border-color ${transition}ms ${easing}, box-shadow ${transition}ms ${easing}, transform ${transition}ms ${easing};
			}

			${cardSl}:hover{
				${getBackgroundCSS(card?.hoverBg)}
				${isValidCSS('border-color', card?.hoverBorderColor)}
				${isValidCSS('box-shadow', getMultiShadowCSS(card?.hoverShadow))}
				${card?.hoverTranslateY ? `transform: translateY(${card.hoverTranslateY}px);` : ''}
			}

			${glowSl}{
				${isValidCSS('width', `${num(glow?.size, 160)}px`)}
				${isValidCSS('height', `${num(glow?.size, 160)}px`)}
				${isValidCSS('top', `${num(glow?.offsetY, 0)}px`)}
				${isValidCSS('right', `${num(glow?.offsetX, 0)}px`)}
				${isValidCSS('border-radius', getBoxCSS(glow?.radius))}
				background: ${getGlowGradient(glow?.color, glow?.spread)};
				${numDecl('opacity', glow?.opacity)}
				transition: opacity ${glowTransition}ms ${easing};
			}

			${cardSl}:hover .bpGlowCards__glow{
				${numDecl('opacity', glow?.hoverOpacity)}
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
				${isValidCSS('width', `${num(icon?.iconSize, 28)}px`)}
				${isValidCSS('height', `${num(icon?.iconSize, 28)}px`)}
				${isValidCSS('fill', icon?.color)}
				

			}

			${cardSl}:hover .bpGlowCards__icon{
				${isValidCSS('color', icon?.hoverColor)}
				${getBackgroundCSS(icon?.hoverBg)}
				${isValidCSS('border-color', icon?.hoverBorderColor)}
				${transform(icon?.hoverRotate, icon?.hoverScale)}
			}

			${titleSl}{
				${isValidCSS('color', title?.color)}
				${isValidCSS('margin', getBoxCSS(title?.margin))}
				transition: color ${transition}ms ${easing};
			}

			${cardSl}:hover .bpGlowCards__title{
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
				transition: color ${transition}ms ${easing}, background ${transition}ms ${easing}, border-color ${transition}ms ${easing};
			}

			${btnSl}:hover{
				${isValidCSS('color', button?.hoverColor)}
				${getBackgroundCSS(button?.hoverBg)}
				${isValidCSS('border-color', button?.hoverBorderColor)}
			}

			${btnIconSl} svg{
				${isValidCSS('width', `${num(button?.iconSize, 15)}px`)}
				${isValidCSS('height', `${num(button?.iconSize, 15)}px`)}
				transition: transform ${transition}ms ${easing};
				${isValidCSS('fill', button?.color)}
			}

			${btnSl}:hover .bpGlowCards__btnIcon svg{
				${button?.iconTranslateX ? `transform: translateX(${button.iconTranslateX}px);` : ''}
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
