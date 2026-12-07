import { escapeHTML } from "../../../../../../bpl-tools/utils/common";
import {
  getBackgroundCSS,
  getBorderCSS,
  getShadowCSS,
  getSpaceCSS,
  getTypoCSS,
} from "../../../../../../bpl-tools/utils/getCSS";

import { prefix, childPrefix } from "../../../../utils/data";
import { cssSafeAttributes } from "../../../../utils/cssSafe";

const Style = ({ attributes: savedAttributes, id, isBackend = false }) => {
  // Values go into CSS text: drop characters that could end the rule (see utils/cssSafe.js).
  const attributes = cssSafeAttributes(savedAttributes);
  const {
    columnGap,
    rowGap,
    background,
    padding = { side: 4 },
    border = {},
    textAlign,
    itemHeight,
    itemPadding,
    itemBorder,
    itemShadow,
    itemHovShadow = {
      hOffset: 0,
      vOffset: "12px",
      blur: "20px",
      spreed: "-7px",
      color: "rgba(0, 0, 0, 0.2)",
    },
    iconPadding,
    iconMargin,
    titleTypo,
    titleMargin,
    descTypo,
    showBorderDiv = true,
    borderDivBg = "#21759b"
  } = attributes;

  const servicesSl = `#${id} .${prefix}`;
  const serviceSl = `${servicesSl} .${childPrefix}`;

  const gapStyle = isBackend ? `${servicesSl} .block-editor-inner-blocks .block-editor-block-list__layout{
		grid-gap: ${rowGap} ${columnGap};
	}` : `${servicesSl}{grid-gap: ${rowGap} ${columnGap}}`;

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: escapeHTML(`
          ${getTypoCSS("", titleTypo)?.googleFontLink}
          ${getTypoCSS("", descTypo)?.googleFontLink}
          ${getTypoCSS(`${serviceSl} .title`, titleTypo)?.styles}
          ${getTypoCSS(`${serviceSl} .description`, descTypo)?.styles}

          ${servicesSl}{
            ${getBackgroundCSS(background)}
            padding: ${getSpaceCSS(padding)};
            ${getBorderCSS(border)}
          }

          ${gapStyle}

          ${serviceSl}{
            text-align: ${textAlign};
            min-height: ${itemHeight};
            padding: ${getSpaceCSS(itemPadding)};
            ${getBorderCSS(itemBorder) || "border-radius: 15px;"}
            box-shadow: ${getShadowCSS(itemShadow)};
          }
          ${serviceSl}:hover{
            box-shadow: ${getShadowCSS(itemHovShadow)};
          }
          ${serviceSl} .bgLayer{
            border-radius: ${itemBorder?.radius || "15px"}
          }
          ${serviceSl} .border{
          ${showBorderDiv && `background: ${borderDivBg};` } 
          }
          ${serviceSl} .icon{
            padding: ${getSpaceCSS(iconPadding)};
            margin: ${getSpaceCSS(iconMargin)};
          }
          ${serviceSl} .title{
            margin: ${getSpaceCSS(titleMargin)};
          }
        `).replace(/\s+/g, " "),
      }}
    />
  );
};
export default Style;
