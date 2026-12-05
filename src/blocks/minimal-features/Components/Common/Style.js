import { mobileBreakpoint, tabBreakpoint } from '../../../../../../bpl-tools/utils/data';
import {
	getBackgroundCSS,
	getBorderBoxCSS,
	getBoxCSS,
	getMultiShadowCSS,
	getTypoCSS,
	isValidCSS
} from '../../../../../../bpl-tools/utils/getCSS';

/**
 * Runtime CSS for the Minimal Features block.
 *
 * Rendered inside the block tree so the exact same <style> element is produced in
 * the editor and on the frontend — there is no separate PHP CSS path to keep in
 * sync. Everything is scoped to `#${id}` so multiple instances never collide.
 *
 * Only static/structural rules (display, transitions plumbing, svg sizing) live
 * in style.scss; every themeable value is emitted here.
 */
const Style = ({ attributes, id }) => {
	const { alignment = 'left', options = {}, styles = {} } = attributes || {};
	const { item = {}, icon = {}, title = {}, description = {}, accent = {}, button = {} } = styles;

	const mainSl = `#${id}`;
	const sectionSl = `${mainSl} .bpMinimalFeatures`;
	const gridSl = `${sectionSl} .bpMinimalFeatures__grid`;
	const itemSl = `${gridSl} .bpMinimalFeatures__item`;
	const iconSl = `${itemSl} .bpMinimalFeatures__icon`;
	const titleSl = `${itemSl} .bpMinimalFeatures__title`;
	const descSl = `${itemSl} .bpMinimalFeatures__desc`;
	const accentSl = `${itemSl} .bpMinimalFeatures__accent`;
	const btnSl = `${itemSl} .bpMinimalFeatures__btn`;

	const transition = Number.isFinite(Number(styles?.transition)) ? Number(styles.transition) : 350;
	const columns = device => styles?.columns?.[device] || 1;
	const translate = value => (value ? `transform: translateY(${value}px);` : '');

	/** Per-device grid metrics — the only rules that need repeating in each breakpoint. */
	const gridCSS = device => `
		grid-template-columns: repeat(${columns(device)}, 1fr);
		${isValidCSS('column-gap', `${styles?.columnGap?.[device] ?? 0}px`)}
		${isValidCSS('row-gap', `${styles?.rowGap?.[device] ?? 0}px`)}
	`;

	const sectionBoxCSS = device => `
		${isValidCSS('padding', getBoxCSS(styles?.padding?.[device]))}
		${isValidCSS('margin', getBoxCSS(styles?.margin?.[device]))}
	`;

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
				${isValidCSS('max-width', styles?.maxWidth)}
				${gridCSS('desktop')}
			}

			${itemSl}{
				${getBackgroundCSS(item?.bg)}
				${isValidCSS('padding', getBoxCSS(item?.padding))}
				${isValidCSS('border-radius', getBoxCSS(item?.radius))}
				${getBorderBoxCSS(item?.border)}
				${isValidCSS('box-shadow', getMultiShadowCSS(item?.shadow))}
				${isValidCSS('text-align', alignment)}
				${isValidCSS('cursor', options?.clickOnCard ? 'pointer' : '')}
				transition: background ${transition}ms ease, box-shadow ${transition}ms ease, transform ${transition}ms ease, border-color ${transition}ms ease;
			}

			${itemSl}:hover{
				${getBackgroundCSS(item?.hoverBg)}
				${isValidCSS('box-shadow', getMultiShadowCSS(item?.hoverShadow))}
				${translate(item?.hoverTranslateY)}
			}

			${iconSl}{
				${isValidCSS('width', `${icon?.size ?? 48}px`)}
				${isValidCSS('height', `${icon?.size ?? 48}px`)}
				${isValidCSS('color', icon?.color)}
				${getBackgroundCSS(icon?.bg)}
				${isValidCSS('padding', getBoxCSS(icon?.padding))}
				${isValidCSS('border-radius', getBoxCSS(icon?.radius))}
				${isValidCSS('margin', getBoxCSS(icon?.margin))}
				transition: transform ${transition}ms ease, color ${transition}ms ease;
			}

			${itemSl}:hover .bpMinimalFeatures__icon{
				${isValidCSS('color', icon?.hoverColor)}
				${translate(icon?.hoverTranslateY)}
			}

			${titleSl}{
				${isValidCSS('color', title?.color)}
				${isValidCSS('margin', getBoxCSS(title?.margin))}
				transition: color ${transition}ms ease;
			}

			${itemSl}:hover .bpMinimalFeatures__title{
				${isValidCSS('color', title?.hoverColor)}
			}

			${descSl}{
				${isValidCSS('color', description?.color)}
				${isValidCSS('margin', getBoxCSS(description?.margin))}
			}

			${accentSl}{
				${isValidCSS('width', accent?.width)}
				${isValidCSS('height', accent?.height)}
				${isValidCSS('background', accent?.color)}
				${isValidCSS('border-radius', getBoxCSS(accent?.radius))}
				${isValidCSS('margin', getBoxCSS(accent?.margin))}
				transition: width ${transition}ms ease, background ${transition}ms ease;
			}

			${itemSl}:hover .bpMinimalFeatures__accent{
				${isValidCSS('width', accent?.hoverWidth)}
				${isValidCSS('background', accent?.hoverColor)}
			}

			${btnSl}{
				${isValidCSS('color', button?.color)}
				${getBackgroundCSS(button?.bg)}
				${isValidCSS('padding', getBoxCSS(button?.padding))}
				${isValidCSS('border-radius', getBoxCSS(button?.radius))}
				${getBorderBoxCSS(button?.border)}
				${isValidCSS('margin', getBoxCSS(button?.margin))}
				transition: color ${transition}ms ease, background ${transition}ms ease, border-color ${transition}ms ease;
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
		`
	}} />;
};
export default Style;
