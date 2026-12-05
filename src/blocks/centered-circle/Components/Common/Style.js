import { deskBreakpoint, mobileBreakpoint, tabBreakpoint } from '../../../../../../bpl-tools/utils/data';
import {
	getBackgroundCSS,
	getBorderBoxCSS,
	getBoxCSS,
	getMultiShadowCSS,
	getTypoCSS,
	isValidCSS
} from '../../../../../../bpl-tools/utils/getCSS';
import { getFlexAlign } from '../../utils/functions';
import { tabletOnlyBreakpoint } from '../../utils/options';

/**
 * Runtime CSS for the Centered Circle block.
 *
 * Rendered inside the block tree so the editor and the frontend are driven by one
 * generator — there is no parallel PHP CSS path. Everything is scoped to `#${id}`
 * so multiple instances never collide.
 *
 * Only structural rules (grid/flex modes, absolute positioning, svg reset) live in
 * style.scss; every themeable value is emitted here.
 *
 * @param {Object}  attributes Block attributes.
 * @param {string}  id         Unique wrapper id.
 * @param {boolean} isBackend  True in the editor — responsive visibility then dims
 *                             instead of hiding, so hidden items stay editable.
 */
const Style = ({ attributes, id, isBackend = false }) => {
	const { alignment = 'center', options = {}, styles = {} } = attributes || {};
	const { item = {}, ring = {}, ringDash = {}, iconInner = {}, connector = {}, title = {}, description = {} } = styles;
	const { hideOn = {} } = options;

	const mainSl = `#${id}`;
	const sectionSl = `${mainSl} .bpCenteredCircle`;
	const gridSl = `${sectionSl} .bpCenteredCircle__grid`;
	const itemSl = `${gridSl} .bpCenteredCircle__item`;
	const connectorSl = `${itemSl} .bpCenteredCircle__connector`;
	const ringSl = `${itemSl} .bpCenteredCircle__ring`;
	const ringDashSl = `${ringSl} .bpCenteredCircle__ringDash`;
	const iconSl = `${ringSl} .bpCenteredCircle__iconInner`;
	const titleSl = `${itemSl} .bpCenteredCircle__title`;
	const descSl = `${itemSl} .bpCenteredCircle__desc`;

	const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
	const transition = num(styles?.transition, 350);
	const dashTransition = num(ringDash?.transition, 600);
	const ringSize = num(ring?.size, 120);
	const columns = device => num(styles?.columns?.[device], 1) || 1;
	const rotate = value => (value ? `transform: rotate(${value}deg);` : '');


	const dashInset = options?.isRingDash ? (ringDash?.inset || '0px') : '0px';

	const connectorVars = device => `
		--ccRing: ${ringSize}px;
		--ccDashInset: ${dashInset};
		--ccRingMarginTop: ${ring?.margin?.top || '0px'};
		--ccItemPadTop: ${item?.padding?.top || '0px'};
		--ccColGap: ${num(styles?.columnGap?.[device], 0)}px;
		--ccRowGap: ${num(styles?.rowGap?.[device], 0)}px;
	`;

	const connectorLine = side => `
		${isValidCSS(`border-${side}`, `${connector?.thickness || '2px'} ${connector?.style || 'dashed'} ${connector?.color || '#c7d2fe'}`)}
	`;

	const connectorHorizontal = `
		top: calc(var(--ccItemPadTop) + var(--ccRingMarginTop) + var(--ccRing) / 2);
		left: calc(50% + var(--ccRing) / 2 - var(--ccDashInset));
		width: calc(100% + var(--ccColGap) - var(--ccRing) + 2 * var(--ccDashInset));
		height: 0;
		transform: translateY(-50%);
		${connectorLine('top')}
	`;

	const connectorVertical = `
		top: calc(var(--ccItemPadTop) + var(--ccRingMarginTop) + var(--ccRing) - var(--ccDashInset));
		left: 50%;
		height: calc(100% + var(--ccRowGap) - var(--ccRing) + 2 * var(--ccDashInset));
		width: 0;
		transform: translateX(-50%);
		${connectorLine('left')}
	`;

	/**
	 * Per-device connector rules.
	 *
	 * **Desktop only.** Tablet and mobile switch the line off outright rather than
	 * re-deriving its geometry: at those widths the items stack (or nearly do), so a
	 * connector reads as a stray rule rather than a link between steps. Both narrow
	 * devices emit the reset explicitly instead of leaning on `tabBreakpoint`'s
	 * cascade, so the behaviour survives any future reordering of the queries.
	 *
	 * On desktop, a single-column layout runs the line vertically and a multi-column
	 * one runs it horizontally across the gutter.
	 *
	 * A row's last item must not trail a line into empty space. For multi-column
	 * layouts that means resetting every Nth item as well as the last one — but
	 * the `:nth-child(Nn)` half must be skipped when N is 1, since `1n` matches
	 * *every* item and would hide the whole vertical chain.
	 */
	const connectorCSS = device => {
		if (!options?.isConnector) {
			return '';
		}

		if ('desktop' !== device) {
			return `
				${connectorSl}{
					display: none;
				}
			`;
		}

		const cols = columns(device);
		const rowEndSl = cols > 1 ? `${itemSl}:nth-child(${cols}n) .bpCenteredCircle__connector,` : '';

		return `
			${itemSl}{
				${connectorVars(device)}
			}

			${connectorSl}{
				display: block;
				${1 === cols ? connectorVertical : connectorHorizontal}
			}

			${rowEndSl}
			${itemSl}:last-child .bpCenteredCircle__connector{
				display: none;
			}
		`;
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

			${getTypoCSS(titleSl, title?.typo)?.styles}
			${getTypoCSS(descSl, description?.typo)?.styles}

			${sectionSl}{
				${getBackgroundCSS(styles?.bg)}
				${sectionBoxCSS('desktop')}
			}

			${gridSl}{
				${gridCSS('desktop')}
			}

			${itemSl}{
				${getBackgroundCSS(item?.bg)}
				${isValidCSS('padding', getBoxCSS(item?.padding))}
				${isValidCSS('border-radius', getBoxCSS(item?.radius))}
				${getBorderBoxCSS(item?.border)}
				${isValidCSS('box-shadow', getMultiShadowCSS(item?.shadow))}
				${isValidCSS('align-items', getFlexAlign(alignment))}
				${isValidCSS('text-align', alignment)}
				transition: background ${transition}ms ease, box-shadow ${transition}ms ease, transform ${transition}ms ease, border-color ${transition}ms ease;
			}

			${itemSl}:hover{
				${getBackgroundCSS(item?.hoverBg)}
				${isValidCSS('box-shadow', getMultiShadowCSS(item?.hoverShadow))}
				${item?.hoverTranslateY ? `transform: translateY(${item.hoverTranslateY}px);` : ''}
			}

			${ringSl}{
				${isValidCSS('width', `${ringSize}px`)}
				${isValidCSS('height', `${ringSize}px`)}
				${getBackgroundCSS(ring?.bg)}
				${isValidCSS('border-radius', getBoxCSS(ring?.radius))}
				${getBorderBoxCSS(ring?.border)}
				${isValidCSS('margin', getBoxCSS(ring?.margin))}
				${isValidCSS('box-shadow', getMultiShadowCSS(ring?.shadow))}
				transition: background ${transition}ms ease, box-shadow ${transition}ms ease, border-color ${transition}ms ease;
			}

			${itemSl}:hover .bpCenteredCircle__ring{
				${getBackgroundCSS(ring?.hoverBg)}
				${isValidCSS('box-shadow', getMultiShadowCSS(ring?.hoverShadow))}
			}

			${ringDashSl}{
				inset: ${ringDash?.inset || '0px'};
				${isValidCSS('border-radius', getBoxCSS(ringDash?.radius))}
				${getBorderBoxCSS(ringDash?.border)}
				transition: transform ${dashTransition}ms ease;
			}

			${itemSl}:hover .bpCenteredCircle__ringDash{
				${rotate(ringDash?.hoverRotate)}
			}

			${iconSl}{
				${isValidCSS('width', `${num(iconInner?.size, 72)}px`)}
				${isValidCSS('height', `${num(iconInner?.size, 72)}px`)}
				${isValidCSS('color', iconInner?.color)}
				${getBackgroundCSS(iconInner?.bg)}
				${isValidCSS('border-radius', getBoxCSS(iconInner?.radius))}
				${getBorderBoxCSS(iconInner?.border)}
				${isValidCSS('box-shadow', getMultiShadowCSS(iconInner?.shadow))}
				transition: background ${transition}ms ease, color ${transition}ms ease, transform ${transition}ms ease;
			}

			${iconSl} svg{
				${isValidCSS('width', `${num(iconInner?.iconSize, 32)}px`)}
				${isValidCSS('height', `${num(iconInner?.iconSize, 32)}px`)}
			}

			${itemSl}:hover .bpCenteredCircle__iconInner{
				${isValidCSS('color', iconInner?.hoverColor)}
				${getBackgroundCSS(iconInner?.hoverBg)}
				${rotate(iconInner?.hoverRotate)}
			}

			${titleSl}{
				${isValidCSS('color', title?.color)}
				${isValidCSS('margin', getBoxCSS(title?.margin))}
				transition: color ${transition}ms ease;
			}

			${itemSl}:hover .bpCenteredCircle__title{
				${isValidCSS('color', title?.hoverColor)}
			}

			${descSl}{
				${isValidCSS('color', description?.color)}
				${isValidCSS('max-width', description?.maxWidth)}
				${isValidCSS('margin', getBoxCSS(description?.margin))}
			}

			${connectorCSS('desktop')}

			${tabBreakpoint}{
				${sectionSl}{
					${sectionBoxCSS('tablet')}
				}

				${gridSl}{
					${gridCSS('tablet')}
				}

				${connectorCSS('tablet')}
			}

			${mobileBreakpoint}{
				${sectionSl}{
					${sectionBoxCSS('mobile')}
				}

				${gridSl}{
					${gridCSS('mobile')}
				}

				${connectorCSS('mobile')}
			}

			${hiddenOn('desktop', deskBreakpoint)}
			${hiddenOn('tablet', tabletOnlyBreakpoint)}
			${hiddenOn('mobile', mobileBreakpoint)}
		`
	}} />;
};
export default Style;
