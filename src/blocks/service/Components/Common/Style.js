
import { escapeHTML } from "../../../../../../bpl-tools/utils/common";
import { getBackgroundCSS, getBorderCSS, getIconCSS, getSpaceCSS } from "../../../../../../bpl-tools/utils/getCSS";

import { childPrefix } from "../../../../utils/data";

const Style = ({ attributes, id, layout }) => {

	const {
		background,
		hoverBG,
		afterBackground = { color: "#37473A" },
		contentBox = {
			bg: "#6A3434",
			padding: {
				side: 4,
				top: "0px",
				right: "20px",
				bottom: "20px",
				left: "20px",
			},
			border: {
				side: "top",
				color: "#fa5b0f",
				width: "15px",
				style: "solid",
				radius: "",
			},
		},
		cardData = { bg: "#282828", radius: "10px" },
		animationDirection,
		isUpIcon,
		icon,
		iconHovColor = "#000",
		iconBgColor = "#0000",
		iconBgHovColor = "#0000",
		iconWidth,
		iconBorder,
		titleColor,
		titleHovColor = "#222",
		descColor,
		descHovColor = "#333",
		circleBefore = {
			width: "150px",
			height: "150px",
			bg: "#ff4500",
			opacity: 0.5,
			hovOpacity: 1,
			border: {
				color: "#504f93",
				width: "6px",
				style: "solid",
				radius: "50%",
			},
		},
		linkIconColor,
		linkBGColor,
		linkBGHovColor,
	} = attributes;

	const { width, height, bg, opacity, hovOpacity, border } = circleBefore;

	const mainSl = `#${id}`;
	const serviceSl = `${mainSl} .${childPrefix}`;
	const cardDataSl = `${serviceSl} .cardData`;
	const iconSl = `${serviceSl} .icon`;
	const circleBeforeSl = `${serviceSl} .circle-before`;

	let afterPosition = "";

	if (animationDirection === "left") {
		afterPosition = "left: -100%; top: 0;";
	} else if (animationDirection === "right") {
		afterPosition = "left: 100%; top: 0;";
	} else if (animationDirection === "top") {
		afterPosition = "left: 0; top: -100%;";
	} else if (animationDirection === "bottom") {
		afterPosition = "left: 0; top: 100%;";
	}

	return (
		<style
			dangerouslySetInnerHTML={{
				__html: escapeHTML(`

		${serviceSl}{
			${getBackgroundCSS(background)}
		}

		${serviceSl}::after {
			${getBackgroundCSS(afterBackground)}
			${afterPosition}
		}

	 	${serviceSl} .bgLayer{
			${getBackgroundCSS(hoverBG)}
		}
	 	${serviceSl} .contentBox{
			background:${contentBox.bg};
			${getBorderCSS(contentBox.border)}
			padding: ${getSpaceCSS(contentBox.padding)};
		}

		${iconSl}{
			${getBorderCSS(iconBorder)}	
			${layout !== 'layout6' && !isUpIcon && `background-color: ${iconBgColor};`};
			${layout === 'layout6' && `${getBackgroundCSS(background)}`}
		}
		${iconSl} i{
			${getIconCSS(icon)}
			${layout === 'layout6' && `background-color: ${cardData?.bg}`}
		}
		${iconSl} img{
			width: ${iconWidth};
		}

		${serviceSl}:hover .icon {
			${layout !== 'layout6' && !isUpIcon && `background-color: ${iconBgHovColor};`};	
			${layout === 'layout6' && `${getBackgroundCSS(hoverBG)}`}	
		}
		${serviceSl}:hover i{
			color: ${iconHovColor};
		    ${layout === 'layout6' && `background-color: ${hoverBG?.color};`}	
		}

		${serviceSl} .title{
			color: ${titleColor};
		}   
		${serviceSl}:hover .title{
			color: ${titleHovColor};
		}

		${serviceSl} .description{
			color: ${descColor};
		}
		${serviceSl}:hover .description{
			color: ${descHovColor};
		}

		${circleBeforeSl}{
			width: ${width};
			height: ${height};
			background-color: ${bg};
			opacity: ${opacity};
			${getBorderCSS(border)}
		}
		${serviceSl}:hover .circle-before{
			opacity: ${hovOpacity};
		}

		${cardDataSl}{
			border-radius: ${cardData?.radius};
      		background: ${cardData?.bg};
		}
		${cardDataSl} .icon::before{
			box-shadow: -5px -5px 0 5px ${background?.color};
		}
		${cardDataSl} .icon::after{
			box-shadow: -5px -5px 0 5px ${background?.color};
		}
		${cardDataSl}:hover .icon::before{
			box-shadow: -5px -5px 0 5px ${hoverBG?.color};
		}
		${cardDataSl}:hover .icon::after{
			box-shadow: -5px -5px 0 5px ${hoverBG?.color};
		}

		${serviceSl} .link a{
			background-color: ${linkBGColor};
		}
		${mainSl}:hover .ssbService .link a{
			background-color: ${linkBGHovColor};
		}
		${serviceSl} .link a svg{
			fill: ${linkIconColor};
		}
		`).replace(/\s+/g, " "),
			}}
		/>
	);
};
export default Style;
