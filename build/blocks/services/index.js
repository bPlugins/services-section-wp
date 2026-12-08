/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "../bpl-tools/Components/AdvBackground/AdvBackground.js":
/*!**************************************************************!*\
  !*** ../bpl-tools/Components/AdvBackground/AdvBackground.js ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _Label_Label__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Label/Label */ "../bpl-tools/Components/Label/Label.js");
/* harmony import */ var _Device_Device__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../Device/Device */ "../bpl-tools/Components/Device/Device.js");
/* harmony import */ var _Gradient_Gradient__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../Gradient/Gradient */ "../bpl-tools/Components/Gradient/Gradient.js");
/* harmony import */ var _SolidBackground_SolidBackground__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../SolidBackground/SolidBackground */ "../bpl-tools/Components/SolidBackground/SolidBackground.js");
/* harmony import */ var _MediaControl_MediaControl__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../MediaControl/MediaControl */ "../bpl-tools/Components/MediaControl/MediaControl.js");
/* harmony import */ var _utils_options__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./utils/options */ "../bpl-tools/Components/AdvBackground/utils/options.js");











/**
 * @function
 * @name AdvBackground
 * @description A wrapper for the background type control.
 * @param {Object} props Component props
 * @param {string} [props.name=Background] The name of the property.
 * @param {Object} [props.value] The current value of the background.
 * @param {function} [props.onChange] The function to call when the value changes.
 * @param {boolean} [props.isVideo=false] Whether the background is a video or not.
 * @param {string} [props.device] The device type.
 * @returns {ReactElement} A React element.
 */
const AdvBackground = ({
  name = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Background', "services-section"),
  value,
  onChange,
  isVideo = false,
  device
}) => {
  const {
    type = 'color',
    color = '',
    gradient = {},
    img = {},
    video = {}
  } = value || {};
  const {
    position = 'center center',
    xPosition,
    yPosition,
    attachment,
    repeat = 'no-repeat',
    size = 'cover',
    customSize
  } = img?.[device] || {};
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_4__["default"], {
    className: "mt10 mb10"
  }, name), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.TabPanel, {
    className: "bPlTabPanel mini",
    activeClass: "activeTab",
    tabs: isVideo ? _utils_options__WEBPACK_IMPORTED_MODULE_5__.bgTabs : _utils_options__WEBPACK_IMPORTED_MODULE_5__.bgTabs.filter(t => t.name !== 'video'),
    initialTabName: type,
    onSelect: tab => onChange({
      ...value,
      type: tab
    })
  }, tab => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, 'color' === tab.name && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_SolidBackground_SolidBackground__WEBPACK_IMPORTED_MODULE_6__["default"], {
    className: "mt20",
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %s: Background control name, e.g. Background. */(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('%s Color', "services-section"), name),
    value: color,
    onChange: val => onChange({
      ...value,
      color: val
    })
  }), 'gradient' === tab.name && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Gradient_Gradient__WEBPACK_IMPORTED_MODULE_7__["default"], {
    value: gradient,
    onChange: val => onChange({
      ...value,
      gradient: val
    })
  }), 'image' === tab.name && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_4__["default"], {
    className: "mt10 mb10"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %s: Background control name, e.g. Background. */(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('%s Image', "services-section"), name)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_MediaControl_MediaControl__WEBPACK_IMPORTED_MODULE_8__.MediaArea, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Upload Image', "services-section"),
    value: value?.img,
    onChange: val => onChange({
      ...value,
      img: {
        ...img,
        url: val.url
      }
    }),
    width: "100%",
    height: "100%"
  }), img?.url && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, {
    className: "mt20"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_4__["default"], {
    className: ""
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Position', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Device_Device__WEBPACK_IMPORTED_MODULE_9__["default"], null)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.SelectControl, {
    value: position,
    options: _utils_options__WEBPACK_IMPORTED_MODULE_5__.imgPositionOptions,
    onChange: val => onChange({
      ...value,
      img: {
        ...img,
        [device]: {
          ...img[device],
          position: val
        }
      }
    })
  }), position === 'custom' && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, {
    className: "mt15"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_4__["default"], {
    className: ""
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('X Position', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Device_Device__WEBPACK_IMPORTED_MODULE_9__["default"], null)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.__experimentalUnitControl, {
    units: _utils_options__WEBPACK_IMPORTED_MODULE_5__.unitOptions,
    value: xPosition,
    min: -2000,
    max: 2000,
    onChange: val => onChange({
      ...value,
      img: {
        ...img,
        [device]: {
          ...img[device],
          xPosition: val
        }
      }
    })
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, {
    className: "mt15"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_4__["default"], {
    className: ""
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Y Position', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Device_Device__WEBPACK_IMPORTED_MODULE_9__["default"], null)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.__experimentalUnitControl, {
    units: _utils_options__WEBPACK_IMPORTED_MODULE_5__.unitOptions,
    value: yPosition,
    min: -2000,
    max: 2000,
    onChange: val => onChange({
      ...value,
      img: {
        ...img,
        [device]: {
          ...img[device],
          yPosition: val
        }
      }
    })
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, {
    className: "mt20"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_4__["default"], {
    className: ""
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Attachment', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Device_Device__WEBPACK_IMPORTED_MODULE_9__["default"], null)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.SelectControl, {
    value: attachment,
    options: _utils_options__WEBPACK_IMPORTED_MODULE_5__.imgAttachmentOptions,
    onChange: val => onChange({
      ...value,
      img: {
        ...img,
        [device]: {
          ...img[device],
          attachment: val
        }
      }
    })
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, {
    className: "mt20"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_4__["default"], {
    className: ""
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Repeat', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Device_Device__WEBPACK_IMPORTED_MODULE_9__["default"], null)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.SelectControl, {
    value: repeat,
    options: _utils_options__WEBPACK_IMPORTED_MODULE_5__.imgRepeatOptions,
    onChange: val => onChange({
      ...value,
      img: {
        ...img,
        [device]: {
          ...img[device],
          repeat: val
        }
      }
    })
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, {
    className: "mt20"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_4__["default"], {
    className: ""
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Size', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Device_Device__WEBPACK_IMPORTED_MODULE_9__["default"], null)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.SelectControl, {
    value: size,
    options: _utils_options__WEBPACK_IMPORTED_MODULE_5__.imgSizeOptions,
    onChange: val => onChange({
      ...value,
      img: {
        ...img,
        [device]: {
          ...img[device],
          size: val
        }
      }
    })
  }), size === 'custom' && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, {
    className: "mt15"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_4__["default"], {
    className: ""
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Width', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Device_Device__WEBPACK_IMPORTED_MODULE_9__["default"], null)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.__experimentalUnitControl, {
    units: _utils_options__WEBPACK_IMPORTED_MODULE_5__.unitOptions,
    value: customSize,
    min: -2000,
    max: 2000,
    onChange: val => onChange({
      ...value,
      img: {
        ...img,
        [device]: {
          ...img[device],
          customSize: val
        }
      }
    })
  })))), 'video' === tab.name && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_4__["default"], {
    className: "mt10 mb10"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %s: Background control name, e.g. Background. */(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('%s Video', "services-section"), name)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_MediaControl_MediaControl__WEBPACK_IMPORTED_MODULE_8__.MediaArea, {
    loop: video?.loop,
    types: ['video/mp4', 'video/3gpp', 'video/x-ms-wmv'],
    isVideo: true,
    value: video,
    onChange: val => onChange({
      ...value,
      video: {
        ...video,
        url: val.url
      }
    }),
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Upload Video', "services-section")
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.__experimentalInputControl, {
    style: {
      marginTop: '10px'
    },
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Inline Upload', "services-section"),
    labelPosition: "top",
    type: "text",
    value: video?.url,
    onChange: val => onChange({
      ...value,
      video: {
        ...video,
        url: val
      }
    }),
    placeholder: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Insert your video link..', "services-section")
  }), video?.url && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.ToggleControl, {
    className: "mt10",
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Loop', "services-section"),
    checked: video?.loop,
    value: video?.loop,
    onChange: val => onChange({
      ...value,
      video: {
        ...video,
        loop: val
      }
    }),
    __nextHasNoMarginBottom: true
  })))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,_wordpress_data__WEBPACK_IMPORTED_MODULE_2__.withSelect)(select => {
  const {
    getDeviceType
  } = select('core/editor');
  return {
    device: getDeviceType()?.toLowerCase()
  };
})(AdvBackground));

/***/ }),

/***/ "../bpl-tools/Components/AdvBackground/utils/options.js":
/*!**************************************************************!*\
  !*** ../bpl-tools/Components/AdvBackground/utils/options.js ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   advGradientOptions: () => (/* binding */ advGradientOptions),
/* harmony export */   bgTabs: () => (/* binding */ bgTabs),
/* harmony export */   imgAttachmentOptions: () => (/* binding */ imgAttachmentOptions),
/* harmony export */   imgPositionOptions: () => (/* binding */ imgPositionOptions),
/* harmony export */   imgRepeatOptions: () => (/* binding */ imgRepeatOptions),
/* harmony export */   imgSizeOptions: () => (/* binding */ imgSizeOptions),
/* harmony export */   unitOptions: () => (/* binding */ unitOptions)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);

const advGradientOptions = {
  type: 'linear',
  radialType: 'ellipse',
  colors: [{
    color: '',
    position: 0
  }, {
    color: '',
    position: 0
  }],
  centerPositions: {
    x: 0,
    y: 0
  },
  angel: 90
};
const imgAttachmentOptions = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Default', "services-section"),
  value: 'initial'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Fixed', "services-section"),
  value: 'fixed'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Scroll', "services-section"),
  value: 'scroll'
}];
const imgPositionOptions = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Default', "services-section"),
  value: 'initial'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Center Center', "services-section"),
  value: 'center center'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Center Left', "services-section"),
  value: 'center left'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Center Right', "services-section"),
  value: 'center right'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Top Center', "services-section"),
  value: 'center top'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Top Left', "services-section"),
  value: 'left top'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Top Right', "services-section"),
  value: 'left bottom'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Bottom Center', "services-section"),
  value: 'right center'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Bottom Left', "services-section"),
  value: 'right top'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Bottom Right', "services-section"),
  value: 'right bottom'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Custom', "services-section"),
  value: 'custom'
}];
const imgRepeatOptions = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Default', "services-section"),
  value: 'initial'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Repeat', "services-section"),
  value: 'repeat'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Repeat-X', "services-section"),
  value: 'repeat-x'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Repeat-Y', "services-section"),
  value: 'repeat-y'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('No-Repeat', "services-section"),
  value: 'no-repeat'
}];
const imgSizeOptions = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Default', "services-section"),
  value: 'initial'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Auto', "services-section"),
  value: 'auto'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Cover', "services-section"),
  value: 'cover'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Contain', "services-section"),
  value: 'contain'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Custom', "services-section"),
  value: 'custom'
}];
const unitOptions = [{
  label: 'px',
  value: 'px'
}, {
  label: '%',
  value: '%'
}, {
  label: 'em',
  value: 'em'
}];
const bgTabs = [{
  title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Color', "services-section"),
  name: 'color'
}, {
  title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Gradient', "services-section"),
  name: 'gradient'
}, {
  title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Image', "services-section"),
  name: 'image'
}, {
  title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Video', "services-section"),
  name: 'video'
}];

/***/ }),

/***/ "../bpl-tools/Components/BButtonGroup/BButtonGroup.js":
/*!************************************************************!*\
  !*** ../bpl-tools/Components/BButtonGroup/BButtonGroup.js ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _utils_data__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../utils/data */ "../bpl-tools/utils/data.js");

/**
	* BButtonGroup Component
	*
	* @props className (optional): '' (String)
	* @props label (optional): 'Button Group' (String)
	* @props options (required): Array of { value, label } options (Array)
	* @props value (required): Currently selected value (String)
	* @props onChange (optional): (Function)
	* @props borderRadius (optional): '30px' (String)
	* @props height (optional): (String)
	* @props paddingX (optional): '8px' (String)
	* @props paddingY (optional): '4px' (String)
	* @props fontSize (optional): '12px' (String)
	* @props fontWeight (optional): 400 (Number)
	* @props activeBg (optional): Active button background (String)
	* @props activeColor (optional): '#fff' (String)
	* @props inactiveColor (optional): '#000' (String)
	* @props hoverBg (optional): Hover background (String)
	* @props hoverColor (optional): Hover color (String)
	* @props style (optional): Inline style object (Object)
	*/




const BButtonGroup = props => {
  const {
    className = '',
    options = [],
    label = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Button Group', "services-section"),
    value,
    defaultValue = '',
    onChange = () => {},
    borderRadius = '30px',
    height,
    paddingX = '8px',
    paddingY = '4px',
    fontSize = '12px',
    fontWeight = 400,
    activeBg,
    activeColor = '#fff',
    inactiveColor = '#000',
    hoverBg,
    hoverColor,
    style
  } = props;
  const [activeButton, setActiveButton] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0);
  const btnOptions = options.length > 0 ? options : [1, 2];
  const btnRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const bgSlideRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const uniqId = Math.floor(Math.random() * 99999999);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const activeIndex = activeButton > options.length - 1 ? activeButton - 1 : activeButton;
    const btnWrapper = btnRef.current;
    const bdSlide = bgSlideRef.current;
    if (value) {
      btnOptions.forEach((v, i) => {
        if (v.value === value) {
          setActiveButton(i);
        }
      });
    }
    const btns = btnWrapper.querySelectorAll(`.bpl-button-group-${uniqId}`);
    const singleBtn = Array.from(btns)[activeIndex];
    // const leftValue = Array.from(btns)[activeButton === 0 ? activeButton : activeButton - 1].getBoundingClientRect().width.toFixed(2)
    const boundingHeight = singleBtn.getBoundingClientRect().height.toFixed(2);
    const boundingWidth = singleBtn.getBoundingClientRect().width.toFixed(2);
    const width = Number(boundingWidth);
    const height = Number(boundingHeight);
    bdSlide.style.width = `${width || singleBtn.clientWidth}px`;
    bdSlide.style.height = `${height || singleBtn.clientHeight}px`;
    // bdSlide.style.left = `${activeButton * leftValue}px`;
    bdSlide.style.left = `${singleBtn.offsetLeft}px`;
  }, [activeButton, options, value]);
  const handleSetValue = (e, option, i) => {
    const newValue = value === option.value ? defaultValue : option.value;
    const newIndex = btnOptions.findIndex(v => v.value === newValue);
    setActiveButton(newIndex > -1 ? newIndex : i);
    onChange(newValue);
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: className,
    style: {
      marginBottom: '10px',
      ...style
    }
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("style", null, `
				.bpl-buttonGroupHover-${uniqId}.bpl-button-group-${uniqId}:hover{
					background:${hoverBg};
					color:${hoverColor};
					transition: background 0.3s ease-in-out;
				}
			`), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, label && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("label", {
    style: {
      fontWeight: 500
    }
  }, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    ref: btnRef,
    style: {
      display: 'flex',
      position: 'relative',
      border: '1px solid #ccc',
      borderRadius
    }
  }, btnOptions.map((option, i) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    style: {
      background: hoverBg ? activeButton === i ? 'transparent' : '' : 'transparent',
      borderRadius,
      height,
      padding: `${paddingY} ${paddingX}`,
      fontSize,
      zIndex: 20,
      cursor: 'pointer',
      fontWeight,
      color: `${activeButton !== i ? inactiveColor : activeColor}`,
      border: 'none'
    },
    key: i,
    onClick: e => handleSetValue(e, option, i),
    className: `${activeButton !== i ? `bpl-buttonGroupHover-${uniqId}` : ''} bpl-button-group-${uniqId}`
  }, options.length ? option.label : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %d: Button number. */(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Button %d', "services-section"), i + 1))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    ref: bgSlideRef,
    style: {
      background: activeBg || _utils_data__WEBPACK_IMPORTED_MODULE_2__.primaryColor,
      transition: 'left 0.2s ease-in-out',
      position: 'absolute',
      top: 0,
      left: 0,
      zIndex: 10,
      borderRadius
    }
  }))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BButtonGroup);

/***/ }),

/***/ "../bpl-tools/Components/Background/Background.js":
/*!********************************************************!*\
  !*** ../bpl-tools/Components/Background/Background.js ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _Label_Label__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../Label/Label */ "../bpl-tools/Components/Label/Label.js");
/* harmony import */ var _BtnGroup_BtnGroup__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../BtnGroup/BtnGroup */ "../bpl-tools/Components/BtnGroup/BtnGroup.js");
/* harmony import */ var _ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../ColorControl/ColorControl */ "../bpl-tools/Components/ColorControl/ColorControl.js");
/* harmony import */ var _MediaControl_MediaControl__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../MediaControl/MediaControl */ "../bpl-tools/Components/MediaControl/MediaControl.js");
/* harmony import */ var _options__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./options */ "../bpl-tools/Components/Background/options.js");
/* harmony import */ var _utils_data__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils/data */ "../bpl-tools/utils/data.js");

/**
 * Background Component
 * 
 * @props className (optional): '' (String)
 * @props label (optional): __('Background') (String|Node)
 * @props value (required): { type, color, gradient, image, position, attachment, repeat, size, overlayColor } (Object)
 * @props onChange (required): (Function)
 * @props defaults (optional): { type, color, gradient, image, position, attachment, repeat, size, overlayColor } (Object)
 * @props isSolid (optional): true (Boolean)
 * @props isGradient (optional): true (Boolean)
 * @props isImage (optional): true (Boolean)
 * @props gradients (optional): Array of gradients (Array)
 */




const Gradient = _wordpress_components__WEBPACK_IMPORTED_MODULE_3__.__experimentalGradientPicker || _wordpress_components__WEBPACK_IMPORTED_MODULE_3__.GradientPicker;






const Background = props => {
  const {
    className = '',
    label = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Background', "services-section"),
    value = {},
    onChange,
    defaults = {},
    isSolid = true,
    isGradient = true,
    isImage = true,
    gradients
  } = props;
  const defaultVal = {
    type: 'solid',
    color: '',
    gradient: _utils_data__WEBPACK_IMPORTED_MODULE_4__.gradient,
    image: {},
    position: 'center center',
    attachment: '',
    repeat: '',
    size: '',
    overlayColor: ''
  };
  const getDefault = property => defaults?.[property] || defaultVal[property];
  const setDefault = property => onChange({
    ...value,
    [property]: getDefault(property)
  });
  const getValue = property => value?.[property] || getDefault(property);
  const setValue = (property, val) => onChange({
    ...value,
    [property]: val
  });
  const resetValue = property => value?.[property] && value?.[property] !== getDefault(property) ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
    icon: "image-rotate",
    className: "bPlResetVal",
    onClick: () => setDefault(property)
  }) : null;
  const clearImageSettings = () => {
    onChange({
      ...value,
      type: 'image',
      image: getDefault('image'),
      position: getDefault('position'),
      attachment: getDefault('attachment'),
      repeat: getDefault('repeat'),
      size: getDefault('size'),
      overlayColor: getDefault('overlayColor')
    });
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, {
    className: `bPlDropdown ${className}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_5__["default"], {
    className: "mb5"
  }, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Dropdown, {
    className: "bPlDropdownContainer",
    contentClassName: "bPlDropdownPopover",
    popoverProps: {
      placement: 'bottom-end'
    },
    renderToggle: ({
      isOpen,
      onToggle
    }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
      icon: "edit",
      onClick: onToggle,
      "aria-expanded": isOpen
    }),
    renderContent: () => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_5__["default"], {
      className: ""
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Type:', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_BtnGroup_BtnGroup__WEBPACK_IMPORTED_MODULE_6__["default"], {
      value: getValue('type'),
      onChange: val => setValue('type', val),
      options: _options__WEBPACK_IMPORTED_MODULE_7__.bgTypes.filter(bgType => {
        switch (bgType.value) {
          case 'solid':
            return isSolid;
          case 'gradient':
            return isGradient;
          case 'image':
            return isImage;
          default:
            return true;
        }
      })
    })), 'solid' === getValue('type') && isSolid && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_8__.ColorControl, {
      className: "mt20",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Color:', "services-section"),
      value: getValue('color'),
      onChange: val => setValue('color', val),
      defaultColor: getDefault('color')
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Flex, {
      justify: "flex-end",
      className: "mt10"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
      variant: "tertiary",
      onClick: () => setDefault('color')
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Clear', "services-section")))), 'gradient' === getValue('type') && isGradient && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(Gradient, {
      className: "mt20",
      value: getValue('gradient'),
      onChange: val => setValue('gradient', val),
      gradients: gradients
    }), 'image' === getValue('type') && isImage && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_5__["default"], {
      className: "mb5"
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Image', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_MediaControl_MediaControl__WEBPACK_IMPORTED_MODULE_9__.InlineDetailMediaUpload, {
      types: ['image'],
      value: getValue('image'),
      onChange: val => setValue('image', val)
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_5__["default"], {
      className: ""
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Position', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.__experimentalAlignmentMatrixControl, {
      value: getValue('position'),
      onChange: val => setValue('position', val)
    }), resetValue('position')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_5__["default"], {
      className: ""
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Attachment:', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.SelectControl, {
      value: getValue('attachment'),
      onChange: val => setValue('attachment', val),
      options: _options__WEBPACK_IMPORTED_MODULE_7__.attachments
    }), resetValue('attachments')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_5__["default"], {
      className: ""
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Repeat:', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.SelectControl, {
      value: getValue('repeat'),
      onChange: val => setValue('repeat', val),
      options: _options__WEBPACK_IMPORTED_MODULE_7__.repeats
    }), resetValue('repeat')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_5__["default"], {
      className: ""
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Size:', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.SelectControl, {
      value: getValue('size'),
      onChange: val => setValue('size', val),
      options: _options__WEBPACK_IMPORTED_MODULE_7__.sizes
    }), resetValue('size')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_8__.ColorControl, {
      className: "mt20",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Overlay Color:', "services-section"),
      value: getValue('overlayColor'),
      onChange: val => setValue('overlayColor', val),
      defaultColor: getDefault('overlayColor')
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Flex, {
      justify: "flex-end",
      className: "mt10"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
      variant: "tertiary",
      onClick: clearImageSettings
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Clear', "services-section")))))
  }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,_wordpress_data__WEBPACK_IMPORTED_MODULE_2__.withSelect)(select => {
  const {
    gradients
  } = select('core/block-editor').getSettings();
  return {
    gradients: gradients.length > 12 ? gradients.slice(0, 12) : gradients
  };
})(Background));

/***/ }),

/***/ "../bpl-tools/Components/Background/options.js":
/*!*****************************************************!*\
  !*** ../bpl-tools/Components/Background/options.js ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   attachments: () => (/* binding */ attachments),
/* harmony export */   bgTypes: () => (/* binding */ bgTypes),
/* harmony export */   repeats: () => (/* binding */ repeats),
/* harmony export */   sizes: () => (/* binding */ sizes)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);

const bgTypes = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Solid', "services-section"),
  value: 'solid'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Gradient', "services-section"),
  value: 'gradient'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Image', "services-section"),
  value: 'image'
}];
const attachments = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Default', "services-section"),
  value: ''
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Initial', "services-section"),
  value: 'initial'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Scroll', "services-section"),
  value: 'scroll'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Fixed', "services-section"),
  value: 'fixed'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Local', "services-section"),
  value: 'local'
}];
const repeats = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Default', "services-section"),
  value: ''
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('No Repeat', "services-section"),
  value: 'no-repeat'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Repeat', "services-section"),
  value: 'repeat'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Repeat X', "services-section"),
  value: 'repeat-x'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Repeat Y', "services-section"),
  value: 'repeat-y'
}];
const sizes = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Default', "services-section"),
  value: ''
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Cover', "services-section"),
  value: 'cover'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Auto', "services-section"),
  value: 'auto'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Contain', "services-section"),
  value: 'contain'
}];

/***/ }),

/***/ "../bpl-tools/Components/Badge/index.js":
/*!**********************************************!*\
  !*** ../bpl-tools/Components/Badge/index.js ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Badge: () => (/* binding */ Badge),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./style.scss */ "../bpl-tools/Components/Badge/style.scss");

/**
 * Badge Component
 * 
 * @props className (optional): '' (String)
 * @props label (optional): 'NEW' (String)
 * @props icon (optional): null (Element)
 * @props size (optional): 'small' | 'regular' | 'medium' (String)
 * @props color (optional): '#ff7a00' (String)
 * @props background (optional): '#ff7a0020' (String)
 * @props borderColor (optional): '#ff7a0030' (String)
 */


const Badge = ({
  className = '',
  label = 'NEW',
  icon = null,
  size = 'small',
  color = '#ff7a00',
  background = '#ff7a0020',
  borderColor = '#ff7a0030'
}) => {
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: `bPlBadge ${className} ${size}`,
    style: {
      color,
      background,
      borderColor
    }
  }, icon, " ", label);
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Badge);

/***/ }),

/***/ "../bpl-tools/Components/Badge/style.scss":
/*!************************************************!*\
  !*** ../bpl-tools/Components/Badge/style.scss ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/BlockContentEditor/BlockContentEditor.js":
/*!************************************************************************!*\
  !*** ../bpl-tools/Components/BlockContentEditor/BlockContentEditor.js ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BlockContentModal: () => (/* binding */ BlockContentModal),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_compose__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/compose */ "@wordpress/compose");
/* harmony import */ var _wordpress_compose__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_compose__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _wordpress_keyboard_shortcuts__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @wordpress/keyboard-shortcuts */ "@wordpress/keyboard-shortcuts");
/* harmony import */ var _wordpress_keyboard_shortcuts__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(_wordpress_keyboard_shortcuts__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var _utils_getCSS__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../utils/getCSS */ "../bpl-tools/utils/getCSS.js");
/* harmony import */ var _BlockContentEditor_scss__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./BlockContentEditor.scss */ "../bpl-tools/Components/BlockContentEditor/BlockContentEditor.scss");

/**
	* BlockContentEditor Component
	*
	* A nested block editor for block markup that is stored as a string attribute (popups, slides, tabs...).
	* The host editor's settings are inherited, so media upload, colors and font sizes keep working, and the canvas
	* is an editor iframe that loads the host's block, theme and global styles, so blocks look like they do on the main canvas.
	*
	* @props value (required): Serialized block markup (String)
	* @props onChange (required): Receives the serialized markup on every change (Function)
	* @props className (optional): '' (String)
	* @props area (optional): { width, height, background } (Object)
	*   Renders the blocks inside a slide-sized area so they wrap like they will on the front end.
	*   width/height: px numbers measured from the host editor; a missing one falls back to 100% / auto.
	*   background: the Background component's value object, applied through getBackgroundCSS.
	*   padding: { top, right, bottom, left } as edited by BoxControl, applied through getBoxCSS.
	*   border: a BorderBoxControl value (flat or per side), applied through getBorderBoxCSS.
	*   radius: { top, right, bottom, left } corner radii (CSS shorthand order) as edited by BoxControl.
	* @props settings (optional): {} (Object)
	*   Extra block editor settings for the nested editor, merged over the host's (template and templateLock are always dropped).
	*   Blocks in the nested editor read them through select('core/block-editor').getSettings(), so a plugin can scope features to this editor.
	*   settings.styles: [{ css }] entries appended to the canvas iframe's styles (e.g. keyframes the blocks need); not merged into the settings themselves.
	*   Pass a memoized object: a new identity re-applies the settings and the canvas styles.
	*
	* BlockContentModal: the same editor inside a Modal.
	* @props isOpen (required): (Boolean)
	* @props onClose (required): (Function)
	* @props title (optional): 'Edit Content' (String)
	* @props value, onChange, className, area, settings: Same as BlockContentEditor
	*/












// A nested editor has no root appender, so keep an empty default block at the end as the typing target
const withTrailingBlock = blocks => {
  const lastBlock = blocks[blocks.length - 1];
  return lastBlock && (0,_wordpress_blocks__WEBPACK_IMPORTED_MODULE_5__.isUnmodifiedDefaultBlock)(lastBlock) ? blocks : [...blocks, (0,_wordpress_blocks__WEBPACK_IMPORTED_MODULE_5__.createBlock)((0,_wordpress_blocks__WEBPACK_IMPORTED_MODULE_5__.getDefaultBlockName)() || 'core/paragraph')];
};

// That trailing block is editor-only; drop it before saving
const withoutTrailingBlock = blocks => {
  const lastBlock = blocks[blocks.length - 1];
  return lastBlock && (0,_wordpress_blocks__WEBPACK_IMPORTED_MODULE_5__.isUnmodifiedDefaultBlock)(lastBlock) ? blocks.slice(0, -1) : blocks;
};
const noSettings = {};
const BlockContentEditor = ({
  value = '',
  onChange,
  className = '',
  area,
  settings: extraSettings = noSettings
}) => {
  // Parsed once on mount; the modal unmounts the editor on close, so each open starts from the saved value
  const [blocks, setBlocks] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(() => withTrailingBlock((0,_wordpress_blocks__WEBPACK_IMPORTED_MODULE_5__.parse)(value)));

  // Read before the nested provider mounts, so it resolves to the host editor's store.
  // The template lock is dropped: a CPT with template_lock 'all' would otherwise lock the nested inserter too.
  // __unstableResolvedAssets comes along too: that is what the canvas iframe loads into its <head> (block, theme and global stylesheets).
  // The caller's extra settings go on top; their `styles` are canvas styles (below), so they never replace the host's theme styles
  const hostSettings = (0,_wordpress_data__WEBPACK_IMPORTED_MODULE_2__.useSelect)(select => select('core/block-editor').getSettings(), []);
  const {
    styles: extraStyles,
    ...restSettings
  } = extraSettings || noSettings;
  const settings = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => ({
    ...hostSettings,
    ...restSettings,
    template: undefined,
    templateLock: false
  }), [hostSettings, extraSettings]);

  // Each instance scopes its own area background rule, so two open editors never style each other's area
  const areaId = `bPlBlockContentArea-${(0,_wordpress_compose__WEBPACK_IMPORTED_MODULE_3__.useInstanceId)(BlockContentEditor)}`;

  // The helpers return declarations text ('' when there is nothing to apply), so they belong in a scoped rule, not style={}
  const areaCSS = area ? [(0,_utils_getCSS__WEBPACK_IMPORTED_MODULE_9__.getBackgroundCSS)(area.background) || '', (0,_utils_getCSS__WEBPACK_IMPORTED_MODULE_9__.isValidCSS)('padding', (0,_utils_getCSS__WEBPACK_IMPORTED_MODULE_9__.getBoxCSS)(area.padding)), (0,_utils_getCSS__WEBPACK_IMPORTED_MODULE_9__.getBorderBoxCSS)(area.border), (0,_utils_getCSS__WEBPACK_IMPORTED_MODULE_9__.isValidCSS)('border-radius', (0,_utils_getCSS__WEBPACK_IMPORTED_MODULE_9__.getBoxCSS)(area.radius))].join(' ').trim() : '';

  // A fixed height (not min-height) keeps the boundary honest; content that doesn't fit overflows visibly and stays editable
  const areaStyle = {
    width: area?.width ? `${area.width}px` : '100%',
    height: area?.height ? `${area.height}px` : 'auto'
  };

  // The canvas is an iframe, so the top-document scss never reaches the blocks: everything they need in there is an editor style.
  // The host's settings.styles are the theme and global styles the main canvas gets; our own rules are appended as one more entry.
  // EditorStyles leaves the css untouched inside an iframe (it only prefixes selectors for a non-iframed canvas), so plain selectors apply;
  // body.editor-styles-wrapper outranks a theme's `:root :where(body)` padding, so the 60px top keeps room for the first block's toolbar.
  // Memoized because EditorStyles is memo()'d on the array identity: a new array each render would re-apply every stylesheet.
  const styles = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => [...(settings.styles || []), ...(Array.isArray(extraStyles) ? extraStyles : []), {
    css: `
			body.editor-styles-wrapper { padding: 60px 35px 35px; }
			.bPlBlockContentArea { box-sizing: border-box; display: flex; flex-direction: column; justify-content: flex-start; margin: 0 auto; outline: 1px dashed #c3c4c7; outline-offset: 2px; overflow: visible; }
			.bPlBlockContentArea > * { max-width: 100%; }
			${areaCSS ? `#${areaId} { ${areaCSS} }` : ''}
		`
  }], [settings.styles, extraStyles, areaId, areaCSS]);
  const handleChange = newBlocks => {
    setBlocks(withTrailingBlock(newBlocks));
    onChange((0,_wordpress_blocks__WEBPACK_IMPORTED_MODULE_5__.serialize)(withoutTrailingBlock(newBlocks)));
  };

  // On its own, BlockList's root is a flow (`default`) layout with no layout class: `is-layout-constrained`, `has-global-padding` and the
  // content-width limit of the post canvas are added by the editor package's VisualEditor through className/layout props, not by BlockList.
  // That bare root is the plain full-width container the real slide is (a flex column with no constrained width), so no `layout` is passed,
  // and useRootPaddingAwareAlignments stays as the host has it: it only kicks in for constrained layouts (nested Group blocks), like on the front end.
  // `is-layout-flow` gives the root the same block-gap spacing rules the rendered slide gets on the frontend and in the host canvas, so content height matches the measured area
  const blockList = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_4__.BlockList, {
    className: "is-layout-flow"
  });
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_4__.BlockEditorProvider, {
    value: blocks,
    settings: settings,
    onInput: handleChange,
    onChange: handleChange
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_6__.SlotFillProvider, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_keyboard_shortcuts__WEBPACK_IMPORTED_MODULE_7__.ShortcutProvider, {
    className: `bPlBlockContentEditor ${className}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_4__.BlockEditorKeyboardShortcuts, null), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPlBlockContentCanvas"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_4__.BlockCanvas, {
    height: "100%",
    styles: styles
  }, area ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    id: areaId,
    className: "bPlBlockContentArea",
    style: areaStyle
  }, blockList) : blockList), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPlBlockContentPopovers"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_6__.Popover.Slot, null))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPlBlockContentSidebar"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_4__.BlockInspector, null)))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BlockContentEditor);
const BlockContentModal = ({
  isOpen,
  onClose,
  title = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Edit Content', "services-section"),
  ...editorProps
}) => {
  if (!isOpen) {
    return null;
  }

  // Popovers from the nested editor can land outside the modal frame, so an outside click must not close it
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_6__.Modal, {
    className: "bPlBlockContentModal",
    title: title,
    onRequestClose: onClose,
    shouldCloseOnClickOutside: false
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(BlockContentEditor, {
    ...editorProps
  }));
};

/***/ }),

/***/ "../bpl-tools/Components/BlockContentEditor/BlockContentEditor.scss":
/*!**************************************************************************!*\
  !*** ../bpl-tools/Components/BlockContentEditor/BlockContentEditor.scss ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/BoxControl/BoxControl.js":
/*!********************************************************!*\
  !*** ../bpl-tools/Components/BoxControl/BoxControl.js ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _Label_Label__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Label/Label */ "../bpl-tools/Components/Label/Label.js");
/* harmony import */ var _BoxControl_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./BoxControl.scss */ "../bpl-tools/Components/BoxControl/BoxControl.scss");

/**
	* BoxControl Component
	*
	* @props className (optional): '' (String)
	* @props label (optional): (String)
	* @props values (optional): { top, right, bottom, left } (Object)
	* @props onChange (optional): (Function)
	* @props resetValues (optional): Values used when resetting (Object)
	* @props units (optional): Available units (Array)
	* @props sides (optional): Sides to display (Array)
	* @props style (optional): Inline style object (Object)
	* @props disableUnits (optional): false (Boolean)
	*/





const BoxControl = props => {
  const {
    label,
    values = {},
    onChange = () => {},
    resetValues,
    units,
    sides,
    style,
    className = '',
    disableUnits = false
  } = props;
  const [link, setLink] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const unitSides = sides || ['top', 'right', 'bottom', 'left'];
  const resetOption = resetValues && Object.keys(resetValues).map(key => {
    let isReset = false;
    if (Object.keys(values) && resetValues[key] !== values[key]) {
      isReset = false;
    } else {
      isReset = true;
    }
    return isReset;
  });
  const isReset = resetValues && resetOption.includes(false) && Object.keys(values)?.length > 0;
  const defaultUnits = [{
    label: 'px',
    value: 'px'
  }, {
    label: '%',
    value: '%'
  }, {
    label: 'em',
    value: 'em'
  }, {
    label: 'rem',
    value: 'rem'
  }, {
    label: 'vw',
    value: 'vw'
  }, {
    label: 'vh',
    value: 'vh'
  }];
  const handleChange = (val, dimension) => {
    if (link) {
      onChange({
        top: val,
        right: val,
        bottom: val,
        left: val
      });
    } else {
      if (sides) {
        dimension === 'horizontal' ? onChange({
          ...values,
          right: val,
          left: val
        }) : dimension === 'vertical' && onChange({
          ...values,
          top: val,
          bottom: val
        });
      } else {
        onChange({
          ...values,
          [dimension]: val
        });
      }
    }
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    style: {
      ...style
    },
    className: `bPlBoxControl ${className}`
  }, label && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_3__["default"], {
    className: "mb5"
  }, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `sides ${sides && sides.includes('horizontal', 'vertical') ? 'gap' : ''}`
  }, unitSides.map((val, i) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bplUnitControlWrapper",
    key: i
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.__experimentalUnitControl, {
    onChange: v => handleChange(v, val),
    value: sides ? val === 'horizontal' ? values?.right : val === 'vertical' && values?.top : values?.[val],
    units: units || defaultUnits,
    disableUnits: disableUnits
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "sideLabel"
  }, val))), !sides && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    className: `bplBoxControlLinkButton ${link ? 'activeLink' : ''}`,
    onClick: () => setLink(!link)
  }, link ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "dashicons dashicons-admin-links"
  }) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "dashicons dashicons-editor-unlink"
  })), isReset && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    className: "bplBoxControlLinkButton",
    onClick: () => onChange(resetValues)
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "dashicons dashicons-image-rotate"
  }))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BoxControl);

/***/ }),

/***/ "../bpl-tools/Components/BoxControl/BoxControl.scss":
/*!**********************************************************!*\
  !*** ../bpl-tools/Components/BoxControl/BoxControl.scss ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/BplBlockPreview/BplBlockPreview.js":
/*!******************************************************************!*\
  !*** ../bpl-tools/Components/BplBlockPreview/BplBlockPreview.js ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./style.scss */ "../bpl-tools/Components/BplBlockPreview/style.scss");

/**
	* BplBlockPreview Component
	*
	* @props blocks (required): Blocks to preview (Array)
	* @props clientId (optional): The block client ID (String)
	* @props value (optional): The current value (Object)
	* @props minHeight (optional): '' (String)
	* @props minWidth (optional): '200px' (String)
	* @props viewportWidth (optional): 1600 (Number)
	* @props replaceBlock (optional): (Function)
	*/







const BplBlockPreview = ({
  blocks,
  clientId,
  value,
  minHeight = '',
  minWidth = '200px',
  viewportWidth = 1600,
  replaceBlock
}) => {
  const [activeIndex, setActiveIndex] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const handleButtonClick = (idx, content) => {
    setActiveIndex(idx);
    handleBlockReplace(content);
  };
  const handleMouseInteraction = (idx, isEnter) => {
    setActiveIndex(isEnter ? idx : null);
  };
  const handleBlockReplace = blockContent => {
    const parsedBlock = (0,_wordpress_blocks__WEBPACK_IMPORTED_MODULE_2__.parse)(blockContent);
    replaceBlock(clientId, parsedBlock);
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPlBlockPreviewWrapper"
  }, blocks.map((block, idx) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    key: idx
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
    className: `bPl-previewBtn ${value === block.value ? 'bPl-activeBtn' : ''}`,
    onClick: () => handleButtonClick(idx, block.content),
    onMouseEnter: () => handleMouseInteraction(idx, true),
    onMouseLeave: () => handleMouseInteraction(idx, false)
  }, block.label)), activeIndex === idx && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Popover, {
    style: {
      cursor: 'pointer'
    },
    onClick: () => handleButtonClick(idx, block.content)
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    onMouseEnter: () => handleMouseInteraction(idx, true),
    onMouseLeave: () => handleMouseInteraction(idx, false),
    style: {
      minWidth,
      minHeight
    }
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.BlockPreview, {
    blocks: (0,_wordpress_blocks__WEBPACK_IMPORTED_MODULE_2__.parse)(block.content),
    viewportWidth: viewportWidth,
    minHeight: minHeight
  }))))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,_wordpress_data__WEBPACK_IMPORTED_MODULE_4__.withDispatch)(dispatch => {
  return {
    replaceBlock: dispatch('core/block-editor').replaceBlock
  };
})(BplBlockPreview));

/***/ }),

/***/ "../bpl-tools/Components/BplBlockPreview/style.scss":
/*!**********************************************************!*\
  !*** ../bpl-tools/Components/BplBlockPreview/style.scss ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/BtnGroup/BtnGroup.js":
/*!****************************************************!*\
  !*** ../bpl-tools/Components/BtnGroup/BtnGroup.js ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _Label_Label__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Label/Label */ "../bpl-tools/Components/Label/Label.js");

/**
 * Button Group Component
 * @param {Object} props
 * @param {string} [props.className] - Additional CSS class for styling (e.g. 'mt20')
 * @param {string} [props.label=''] - Label text to display above the button group
 * @param {string} [props.labelPosition='left'] - Layout position of the label
 * @param {string} props.value - Currently selected button value
 * @param {string} [props.defaultValue=''] - Value passed to onChange when the already selected button is clicked again
 * @param {Function} props.onChange - Callback function when button selection changes
 * Receives (value, default) as parameters
 * @param {Object[]} props.options - Array of button options
 * @param {string} props.options[].value - Unique value for the button
 * @param {string} props.options[].label - Display text for the button
 * @param {string} [props.options[].icon] - Icon for the button (when isIcon is true)
 * @param {string} [props.options[].def] - Default value passed to onChange
 * @param {boolean} [props.isIcon=false] - Whether to show icons instead of text
 * @param {boolean} [props.isTextIcon=false] - Whether to show icon as text
 * @param {string} [props.size='compact'] - Button size ('compact' | 'small' | 'default')
 * @returns {JSX.Element} Button Group component
 */



const BtnGroup = props => {
  const {
    className,
    label = '',
    labelPosition = 'left',
    value,
    defaultValue = '',
    onChange,
    options,
    isIcon = false,
    isTextIcon = false,
    size = 'compact'
  } = props;
  const Buttons = ({
    className = ''
  }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    role: "group",
    className: `components-button-group bPlBtnGroup ${className || ''}`
  }, Object.values(options).map(obj => {
    const {
      value: val,
      icon = '',
      label = '',
      def = ''
    } = obj;
    const isActive = value === val;
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
      key: val,
      value: val,
      label: label,
      showTooltip: true,
      tooltipPosition: "top",
      icon: isIcon ? icon : null,
      variant: isActive ? 'primary' : '',
      "aria-pressed": isActive,
      size: size,
      onClick: () => onChange(isActive ? defaultValue : val, def && def)
    }, isTextIcon ? icon : isIcon ? '' : label);
  }));
  return label ? 'left' === labelPosition ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.PanelRow, {
    className: className
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_2__["default"], {
    className: ""
  }, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(Buttons, null)) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_2__["default"], null, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(Buttons, {
    className: className
  })) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(Buttons, {
    className: className
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BtnGroup);

/***/ }),

/***/ "../bpl-tools/Components/Button/Button.js":
/*!************************************************!*\
  !*** ../bpl-tools/Components/Button/Button.js ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./style.scss */ "../bpl-tools/Components/Button/style.scss");

/**
	* Button Component
	* Renders a button or anchor element based on the presence of an onClick/href.
	*
	* @props type (optional): 'button' (String)
	* @props href (optional): Anchor href; renders an <a> when set (String)
	* @props target (optional): Anchor target (String)
	* @props onClick (optional): Button click handler (Function)
	* @props className (optional): Additional CSS classes (String)
	* @props variant (optional): 'primary' Button style variant (String)
	* @props size (optional): '' Button size (String)
	* @props children (optional): Button content (Node)
	* @props disabled (optional): false (Boolean)
	*/


const Button = ({
  type = 'button',
  href = '',
  target = '',
  onClick = null,
  className,
  variant = 'primary',
  size = '',
  children,
  disabled = false,
  ...props
}) => {
  const cls = `bPlButton ${variant ? `variant-${variant}` : ''} ${size ? `size-${size}` : ''} ${className ? className : ''} ${disabled ? 'bPlButton-disabled' : ''}`;
  return 'function' === typeof onClick || !href ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: type,
    className: cls,
    ...props,
    onClick: onClick
  }, children) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    href: href,
    target: target,
    className: cls,
    ...props
  }, children);
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Button);

/***/ }),

/***/ "../bpl-tools/Components/Button/style.scss":
/*!*************************************************!*\
  !*** ../bpl-tools/Components/Button/style.scss ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/ColorControl/ColorControl.js":
/*!************************************************************!*\
  !*** ../bpl-tools/Components/ColorControl/ColorControl.js ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ColorControl: () => (/* binding */ ColorControl),
/* harmony export */   HexColorControl: () => (/* binding */ HexColorControl)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _Label_Label__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../Label/Label */ "../bpl-tools/Components/Label/Label.js");
/* harmony import */ var _ColorControl_scss__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./ColorControl.scss */ "../bpl-tools/Components/ColorControl/ColorControl.scss");
/* harmony import */ var _GlobalColors_config__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../GlobalColors/config */ "../bpl-tools/GlobalColors/config.js");
/* harmony import */ var _GlobalColors_utils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../GlobalColors/utils */ "../bpl-tools/GlobalColors/utils.js");

/**
 * @props className (optional): 'mt20' (String)
 * @props label: 'Color' (String)
 * @props value: value of color (String)
 * @props defaultColor: default color for reset color
 * @props fallback (optional): the colour an empty value renders, e.g. var(--apb-color-primary, #146EF5). Reset then empties the value.
 * @props onChange: (Function)
 * @props disableAlpha: Disable alpha of color (Boolean)
 * @props palette (optional): false keeps the classic picker, without Global Colors (Boolean)
 * @return color (String)
 */









const ThemeColors = (0,_wordpress_data__WEBPACK_IMPORTED_MODULE_2__.withSelect)(select => {
  return {
    themeColors: select('core/block-editor').getSettings().colors
  };
})(({
  isOpen,
  onClose,
  onChange,
  themeColors
}) => {
  return themeColors.length ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPlThemeColors"
  }, themeColors.map(({
    color
  }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    key: color,
    className: "bPlColorButtonContainer"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    className: "bPlColorButton",
    "aria-expanded": isOpen,
    style: {
      backgroundColor: color || 'transparent'
    },
    onClick: () => {
      onChange(color);
      onClose();
    }
  })))) : null;
});
const EMPTY = [];
const Swatches = ({
  label,
  action,
  colors,
  onPick
}) => colors.length ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
  className: "bPlColorGroup"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
  className: "bPlColorGroupHead"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, label), action), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
  className: "bPlThemeColors"
}, colors.map(({
  slug,
  name,
  color,
  saved,
  active
}) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Tooltip, {
  key: slug,
  text: name || slug
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
  className: `bPlColorButtonContainer ${active ? 'bPlColorActive' : ''}`
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
  type: "button",
  className: "bPlColorButton",
  "aria-label": name || slug,
  "aria-pressed": active,
  style: {
    backgroundColor: color
  },
  onClick: () => onPick(saved)
})))))) : null;

// Palette + Custom tabs. A palette or theme swatch saves a reference; the Custom tab saves a plain colour.
const PaletteContent = ({
  value,
  resolved,
  palette,
  themeColors,
  onChange,
  onClose,
  disableAlpha
}) => {
  const ref = (0,_GlobalColors_utils__WEBPACK_IMPORTED_MODULE_5__.parseRef)(value);
  const [tab, setTab] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(ref || !value ? 'palette' : 'custom');

  // The fallback saved with a reference is the colour at the time it was picked, so the active swatch is matched by slug.
  const global = (0,_GlobalColors_utils__WEBPACK_IMPORTED_MODULE_5__.paletteColors)(palette).map(c => ({
    ...c,
    saved: (0,_GlobalColors_utils__WEBPACK_IMPORTED_MODULE_5__.toVar)(c.slug, c.color),
    active: 'global' === ref?.type && ref.slug === c.slug
  }));
  // A theme colour whose slug WordPress would rewrite is saved as a plain colour, as before.
  const theme = themeColors.map(c => (0,_GlobalColors_utils__WEBPACK_IMPORTED_MODULE_5__.isSafeThemeSlug)(c.slug) ? {
    ...c,
    saved: (0,_GlobalColors_utils__WEBPACK_IMPORTED_MODULE_5__.toThemeVar)(c.slug, c.color),
    active: 'theme' === ref?.type && ref.slug === c.slug
  } : {
    ...c,
    saved: c.color,
    active: !ref && value === c.color
  });
  const pick = saved => {
    onChange(saved);
    onClose();
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPlColorPalette"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPlColorTabs",
    role: "tablist"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    role: "tab",
    "aria-selected": 'palette' === tab,
    className: 'palette' === tab ? 'active' : '',
    onClick: () => setTab('palette')
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Palette', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    role: "tab",
    "aria-selected": 'custom' === tab,
    className: 'custom' === tab ? 'active' : '',
    onClick: () => setTab('custom')
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Custom', "services-section"))), 'palette' === tab ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(Swatches, {
    label: (0,_GlobalColors_config__WEBPACK_IMPORTED_MODULE_6__.getConfig)().title || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Global Colors', "services-section"),
    colors: global,
    onPick: pick,
    action: (0,_GlobalColors_config__WEBPACK_IMPORTED_MODULE_6__.getConfig)().hasSidebar ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
      type: "button",
      className: "bPlColorCustomize",
      onClick: () => {
        onClose();
        (0,_GlobalColors_config__WEBPACK_IMPORTED_MODULE_6__.openGlobalColors)();
      }
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Customize', "services-section")) : null
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(Swatches, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Theme Colors', "services-section"),
    colors: theme,
    onPick: pick
  })) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.ColorPicker, {
    color: resolved || '',
    disableAlpha: disableAlpha,
    onChangeComplete: c => onChange(`rgba(${c.rgb.r}, ${c.rgb.g}, ${c.rgb.b}, ${c.rgb.a})`)
  }));
};

// With a fallback, an empty value is the default: Reset empties it. Otherwise Reset sets defaultColor.
const ColorControlLayout = (0,react__WEBPACK_IMPORTED_MODULE_0__.forwardRef)(({
  className,
  label,
  value,
  display,
  onChange,
  defaultColor,
  fallback,
  renderContent
}, ref) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.PanelRow, {
  ref: ref,
  className: className
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_7__["default"], {
  className: ""
}, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Dropdown, {
  className: "bPlDropdownContainer bPlColor",
  contentClassName: "bPlDropdownPopover",
  popoverProps: {
    placement: 'top-end'
  },
  renderToggle: ({
    isOpen,
    onToggle
  }) => {
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "bPlColorButtonContainer"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
      type: "button",
      className: "bPlColorButton",
      onClick: onToggle,
      "aria-expanded": isOpen,
      style: {
        backgroundColor: display || 'transparent'
      }
    })), fallback ? value && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
      className: "bPlResetVal",
      icon: "image-rotate",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Reset', "services-section"),
      onClick: () => onChange('')
    }) : defaultColor && defaultColor != value && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
      className: "bPlResetVal",
      icon: "image-rotate",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Reset', "services-section"),
      onClick: () => onChange(defaultColor)
    }));
  },
  renderContent: renderContent
})));

// The swatch can show a fallback reference as it is: the browser resolves the variable like the block does.
const ClassicColorControl = (0,react__WEBPACK_IMPORTED_MODULE_0__.forwardRef)(({
  value,
  onChange,
  disableAlpha,
  ...rest
}, ref) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(ColorControlLayout, {
  ref: ref,
  ...rest,
  value: value,
  display: value || rest.fallback,
  onChange: onChange,
  renderContent: ({
    isOpen,
    onClose
  }) => {
    var _parseRef$fallback;
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.ColorPicker, {
      color: value || ((_parseRef$fallback = (0,_GlobalColors_utils__WEBPACK_IMPORTED_MODULE_5__.parseRef)(rest.fallback)?.fallback) !== null && _parseRef$fallback !== void 0 ? _parseRef$fallback : rest.fallback) || '',
      disableAlpha: disableAlpha,
      onChangeComplete: c => onChange(`rgba(${c.rgb.r}, ${c.rgb.g}, ${c.rgb.b}, ${c.rgb.a})`)
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(ThemeColors, {
      isOpen,
      onClose,
      onChange
    }));
  }
}));
const PaletteColorControl = (0,react__WEBPACK_IMPORTED_MODULE_0__.forwardRef)(({
  value,
  onChange,
  disableAlpha,
  ...rest
}, ref) => {
  const {
    palette,
    isActive,
    themeColors
  } = (0,_wordpress_data__WEBPACK_IMPORTED_MODULE_2__.useSelect)(select => ({
    palette: select((0,_GlobalColors_config__WEBPACK_IMPORTED_MODULE_6__.getStore)())?.getPalette(),
    isActive: select((0,_GlobalColors_config__WEBPACK_IMPORTED_MODULE_6__.getStore)())?.isActive(),
    themeColors: select('core/block-editor')?.getSettings()?.colors || EMPTY
  }), []);
  // The picker and the preview dot need the real colour, not the reference. An empty value shows the
  // fallback it renders, and a reference resolves to the palette only while the variables are printed.
  const effective = value || rest.fallback || '';
  const resolved = (0,_GlobalColors_utils__WEBPACK_IMPORTED_MODULE_5__.resolveColor)(effective, isActive ? palette : null, themeColors);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(ColorControlLayout, {
    ref: ref,
    ...rest,
    value: value,
    display: resolved,
    onChange: onChange,
    renderContent: ({
      onClose
    }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(PaletteContent, {
      value: effective,
      resolved,
      palette,
      themeColors,
      onChange,
      onClose,
      disableAlpha
    })
  });
});

/**
 * ColorControl Component - A color picker component that supports RGBA color format
 * @component
 * @param {Object} props
 * @param {string} [props.className=''] - Additional CSS class for styling
 * @param {string} [props.label='Color:'] - Label text for the color control
 * @param {string} [props.value=''] - Current color value: RGBA, or a palette reference such as var(--apb-color-primary, #3b4bdb)
 * @param {Function} props.onChange - Callback function when color changes, receives color string as parameter
 * @param {string} [props.defaultColor] - Default color value for reset functionality
 * @param {string} [props.fallback=''] - The colour an empty value renders (often a palette reference). The control shows it
 *                                        for an empty value, and Reset empties the value instead of setting defaultColor.
 * @param {boolean} [props.disableAlpha=false] - Whether to disable alpha channel in color picker
 * @param {boolean} [props.palette=true] - Offer Global Colors when the plugin has enabled them. Pass false where the
 *                                          colour is handed to a script (chart, canvas, animation) that cannot read a CSS variable.
 * @returns {JSX.Element} ColorControl component with color picker and theme colors
 */
const ColorControl = (0,react__WEBPACK_IMPORTED_MODULE_0__.forwardRef)((props, ref) => {
  const {
    className = '',
    label = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Color:', "services-section"),
    value = '',
    onChange,
    defaultColor,
    fallback = '',
    disableAlpha = false,
    palette = true
  } = props;
  const Control = palette && (0,_GlobalColors_config__WEBPACK_IMPORTED_MODULE_6__.isGlobalColorsEnabled)() ? PaletteColorControl : ClassicColorControl;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(Control, {
    ref: ref,
    className,
    label,
    value,
    onChange,
    defaultColor,
    fallback,
    disableAlpha
  });
});
const HexColorControl = props => {
  const {
    className = '',
    label = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Color:', "services-section"),
    value,
    onChange,
    defaultColor,
    disableAlpha
  } = props;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.PanelRow, {
    className: className
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_7__["default"], {
    className: ""
  }, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Dropdown, {
    className: "bPlDropdownContainer bPlColor",
    contentClassName: "bPlDropdownPopover",
    popoverProps: {
      placement: 'top-end'
    },
    renderToggle: ({
      isOpen,
      onToggle
    }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "bPlColorButtonContainer"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
      type: "button",
      className: "bPlColorButton",
      onClick: onToggle,
      "aria-expanded": isOpen,
      style: {
        backgroundColor: value || 'transparent'
      }
    })), defaultColor && defaultColor != value && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
      className: "bPlResetVal",
      icon: "image-rotate",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Reset', "services-section"),
      onClick: () => onChange(defaultColor)
    })),
    renderContent: ({
      isOpen,
      onClose
    }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.ColorPicker, {
      className: "bPlColorControl",
      color: value || '',
      onChangeComplete: c => {
        const alphaToHex = disableAlpha ? '' : ('0' + Math.round(c.rgb.a * 255).toString(16)).slice(-2);
        onChange(c.hex + alphaToHex);
      },
      disableAlpha: disableAlpha
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(ThemeColors, {
      isOpen,
      onClose,
      onChange
    }))
  }));
};

/***/ }),

/***/ "../bpl-tools/Components/ColorControl/ColorControl.scss":
/*!**************************************************************!*\
  !*** ../bpl-tools/Components/ColorControl/ColorControl.scss ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/ColorsControl/ColorsControl.js":
/*!**************************************************************!*\
  !*** ../bpl-tools/Components/ColorsControl/ColorsControl.js ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _Label_Label__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../Label/Label */ "../bpl-tools/Components/Label/Label.js");
/* harmony import */ var _BtnGroup_BtnGroup__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../BtnGroup/BtnGroup */ "../bpl-tools/Components/BtnGroup/BtnGroup.js");
/* harmony import */ var _ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../ColorControl/ColorControl */ "../bpl-tools/Components/ColorControl/ColorControl.js");
/* harmony import */ var _utils_options__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../utils/options */ "../bpl-tools/utils/options.js");
/* harmony import */ var _utils_data__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils/data */ "../bpl-tools/utils/data.js");

/**
 * ColorsControl Component
 * 
 * @props className (optional): '' (String)
 * @props label (optional): __('Colors:') (String|Node)
 * @props labelPosition (optional): 'left' (String)
 * @props value (required): { color, bgType, bg, gradient } (Object)
 * @props onChange (required): (Function)
 * @props defaults (optional): { color, bgType, bg, gradient } (Object)
 * @props fallbacks (optional): { color, bg } the colours an empty value renders, e.g. var(--apb-color-primary, #146EF5).
 *                               A property with a fallback stays empty until picked, and Reset empties it again.
 * @props gradients (optional): Array of gradient objects (Array)
 */




const Gradient = _wordpress_components__WEBPACK_IMPORTED_MODULE_3__.__experimentalGradientPicker || _wordpress_components__WEBPACK_IMPORTED_MODULE_3__.GradientPicker;





const ColorsControl = props => {
  const {
    className = '',
    label = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Colors:', "services-section"),
    labelPosition = 'left',
    value,
    onChange,
    defaults = {},
    fallbacks = {},
    gradients
  } = props;
  const defaultVal = {
    color: '#333',
    bgType: 'solid',
    bg: '',
    gradient: _utils_data__WEBPACK_IMPORTED_MODULE_4__.gradient
  };
  const getDefault = property => defaults?.[property] || defaultVal[property];
  const getFallback = property => fallbacks?.[property] || '';

  // A property with a fallback keeps its empty value; the fallback is only what it shows.
  const getValue = property => value?.[property] || (getFallback(property) ? '' : getDefault(property));
  const getShown = property => getValue(property) || getFallback(property);
  const setValue = (property, val) => onChange({
    ...value,
    [property]: val
  });
  const finalLabel = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, label, " ", (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.ColorIndicator, {
    colorValue: getShown('color')
  }), " ", (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.ColorIndicator, {
    colorValue: getShown('gradient' === getValue('bgType') ? 'gradient' : 'bg')
  }));
  return 'left' === labelPosition ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, {
    className: `bPlDropdown ${className}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_5__["default"], {
    className: ""
  }, finalLabel), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(ColorDropdown, {
    getValue,
    setValue,
    getDefault,
    getFallback,
    gradients,
    bgTypes: _utils_options__WEBPACK_IMPORTED_MODULE_6__.bgTypes
  })) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_5__["default"], null, finalLabel), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(ColorDropdown, {
    getValue,
    setValue,
    getDefault,
    getFallback,
    gradients,
    bgTypes: _utils_options__WEBPACK_IMPORTED_MODULE_6__.bgTypes
  }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,_wordpress_data__WEBPACK_IMPORTED_MODULE_2__.withSelect)(select => {
  const {
    gradients
  } = select('core/block-editor').getSettings();
  return {
    gradients: gradients.length > 12 ? gradients.slice(0, 12) : gradients
  };
})(ColorsControl));
const ColorDropdown = ({
  getValue,
  setValue,
  getDefault,
  getFallback,
  gradients,
  bgTypes
}) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Dropdown, {
  className: "bPlDropdownContainer",
  contentClassName: "bPlDropdownPopover",
  popoverProps: {
    placement: 'bottom-end'
  },
  renderToggle: ({
    isOpen,
    onToggle
  }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
    icon: "edit",
    onClick: onToggle,
    "aria-expanded": isOpen
  }),
  renderContent: () => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_7__.ColorControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Color:', "services-section"),
    value: getValue('color'),
    onChange: val => setValue('color', val),
    defaultColor: getDefault('color'),
    fallback: getFallback('color')
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, {
    className: "mt20"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_5__["default"], {
    className: ""
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Background:', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_BtnGroup_BtnGroup__WEBPACK_IMPORTED_MODULE_8__["default"], {
    value: getValue('bgType'),
    onChange: val => setValue('bgType', val),
    options: bgTypes,
    size: "small"
  })), 'gradient' === getValue('bgType') ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(Gradient, {
    value: getValue('gradient'),
    onChange: val => setValue('gradient', val),
    gradients: gradients
  }) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_7__.ColorControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Background Color:', "services-section"),
    value: getValue('bg'),
    onChange: val => setValue('bg', val),
    defaultColor: getDefault('bg'),
    fallback: getFallback('bg')
  }))
});

/***/ }),

/***/ "../bpl-tools/Components/CustomCodeEditor/CustomCodeEditor.js":
/*!********************************************************************!*\
  !*** ../bpl-tools/Components/CustomCodeEditor/CustomCodeEditor.js ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/**
 * Build-time stand-in for bpl-tools `Components/CustomCodeEditor`.
 *
 * The bpl-tools Components barrel exports the Ace-based code editor, so importing any
 * component from the barrel bundled Ace, its HTML snippets and htmlhint (which contain
 * remote URL strings) into the editor script. This plugin never renders the code editor,
 * so webpack.config.js swaps the module for this empty component.
 */
const CustomCodeEditor = () => null;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (CustomCodeEditor);

/***/ }),

/***/ "../bpl-tools/Components/Deprecated/BDevice/BDevice.js":
/*!*************************************************************!*\
  !*** ../bpl-tools/Components/Deprecated/BDevice/BDevice.js ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _BDevice_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./BDevice.scss */ "../bpl-tools/Components/Deprecated/BDevice/BDevice.scss");
/* harmony import */ var _utils_icons__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../utils/icons */ "../bpl-tools/utils/icons.js");

/**
 * @props device: 'desktop' (String)
 * @props onChange: (Function)
 * @props style: {} (Object)
 * @return Selected device
 */




const BDevice = ({
  device = 'desktop',
  onChange,
  className = 'iconButton',
  style
}) => {
  const [show, setShow] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  window.addEventListener('click', () => setShow(false));
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: 'bDevice',
    style: style
  }, !show && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    className: className,
    title: device[0].toUpperCase() + device.slice(1),
    onClick: event => {
      setShow(true);
      event.stopPropagation();
    }
  }, device == 'desktop' ? _utils_icons__WEBPACK_IMPORTED_MODULE_2__.desktopIcon : device == 'tablet' ? _utils_icons__WEBPACK_IMPORTED_MODULE_2__.tabletIcon : _utils_icons__WEBPACK_IMPORTED_MODULE_2__.mobileIcon), show && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: 'bDevicePopup'
  }, [{
    value: 'desktop',
    icon: _utils_icons__WEBPACK_IMPORTED_MODULE_2__.desktopIcon
  }, {
    value: 'tablet',
    icon: _utils_icons__WEBPACK_IMPORTED_MODULE_2__.tabletIcon
  }, {
    value: 'mobile',
    icon: _utils_icons__WEBPACK_IMPORTED_MODULE_2__.mobileIcon
  }].map(({
    icon,
    value
  }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    key: value,
    className: className,
    title: value[0].toUpperCase() + value.slice(1),
    onClick: () => {
      onChange(value);
      setShow(false);
    }
  }, icon))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BDevice);

/***/ }),

/***/ "../bpl-tools/Components/Deprecated/BDevice/BDevice.scss":
/*!***************************************************************!*\
  !*** ../bpl-tools/Components/Deprecated/BDevice/BDevice.scss ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/Deprecated/BorderControl/BorderControl.js":
/*!*************************************************************************!*\
  !*** ../bpl-tools/Components/Deprecated/BorderControl/BorderControl.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _Label_Label__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Label/Label */ "../bpl-tools/Components/Label/Label.js");
/* harmony import */ var _ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../ColorControl/ColorControl */ "../bpl-tools/Components/ColorControl/ColorControl.js");
/* harmony import */ var _utils_options__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../utils/options */ "../bpl-tools/utils/options.js");

/**
 * @props className (optional): 'mt20' (String)
 * @props label: 'Border Settings' (String)
 * @props border: { width, style, color, side, radius } (Object)
 * @props onChange: (Function)
 * @props defaults (optional): { width, style, color, side, radius } (Object)
 * @props colorFallback (optional): the colour an empty colour renders, e.g. var(--apb-color-border, #0c0d3c1a). Reset then empties it.
 * @return Border Properties (Object)
 */







const BorderControl = props => {
  const {
    className = '',
    label = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Border:', "services-section"),
    value,
    onChange,
    defaults = {},
    colorFallback = ''
  } = props;
  const [radiusLinked, setRadiusLinked] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(true);
  const defaultVal = {
    width: '0px',
    style: 'solid',
    color: '',
    side: 'all',
    radius: '0px 0px 0px 0px'
  };
  const parseRadius = radiusVal => {
    if (!radiusVal) return ['0px', '0px', '0px', '0px'];
    const parts = radiusVal.trim().split(/\s+/);
    if (parts.length === 4) return parts;
    if (parts.length === 1) return [parts[0], parts[0], parts[0], parts[0]];
    return ['0px', '0px', '0px', '0px'];
  };
  const joinRadius = radiusArray => {
    return radiusArray.join(' ');
  };
  const getDefault = property => defaults?.[property] || defaultVal[property];
  const setDefault = property => onChange({
    ...value,
    [property]: getDefault(property)
  });
  const getValue = property => value?.[property] || getDefault(property);
  const setValue = (property, val) => onChange({
    ...value,
    [property]: val
  });
  const resetValue = property => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
    icon: "image-rotate",
    className: "bPlResetVal",
    onClick: () => setDefault(property)
  });
  const handleRadiusChange = (val, corner) => {
    const currentRadius = parseRadius(getValue('radius'));
    const cornerIndex = {
      'topLeft': 0,
      'topRight': 1,
      'bottomRight': 2,
      'bottomLeft': 3
    };
    if (radiusLinked) {
      setValue('radius', joinRadius([val, val, val, val]));
    } else {
      currentRadius[cornerIndex[corner]] = val;
      setValue('radius', joinRadius(currentRadius));
    }
  };
  const radiusValues = parseRadius(getValue('radius'));
  const defaultRadiusValues = parseRadius(getDefault('radius'));
  const isRadiusReset = radiusValues.every((val, i) => val === defaultRadiusValues[i]);
  const radiusCorners = [{
    key: 'topLeft',
    index: 0,
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Top-left', "services-section")
  }, {
    key: 'topRight',
    index: 1,
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Top-right', "services-section")
  }, {
    key: 'bottomRight',
    index: 2,
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Bottom-right', "services-section")
  }, {
    key: 'bottomLeft',
    index: 3,
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Bottom-left', "services-section")
  }];
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
    className: `bPlDropdown ${className}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_3__["default"], {
    className: "mt5"
  }, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Dropdown, {
    className: "bPlDropdownContainer",
    contentClassName: "bPlDropdownPopover",
    popoverProps: {
      placement: 'bottom-end'
    },
    renderToggle: ({
      isOpen,
      onToggle
    }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
      icon: "edit",
      onClick: onToggle,
      "aria-expanded": isOpen
    }),
    renderContent: () => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.__experimentalUnitControl, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Width:', "services-section"),
      labelPosition: "left",
      value: getValue('width'),
      onChange: val => setValue('width', val),
      units: [(0,_utils_options__WEBPACK_IMPORTED_MODULE_4__.pxUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_4__.emUnit)()]
    }), value?.width && value?.width !== getDefault('width') && resetValue('width')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_3__["default"], {
      className: ""
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Style:', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.SelectControl, {
      value: getValue('style'),
      onChange: val => setValue('style', val),
      options: _utils_options__WEBPACK_IMPORTED_MODULE_4__.borderStyles
    }), value?.style && value?.style !== getDefault('style') && resetValue('style')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_5__.ColorControl, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Color:', "services-section"),
      value: colorFallback ? value?.color || '' : getValue('color'),
      onChange: val => setValue('color', val),
      defaultColor: getDefault('color'),
      fallback: colorFallback
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_3__["default"], {
      className: ""
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Sides:', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.SelectControl, {
      value: getValue('side'),
      onChange: val => setValue('side', val),
      options: _utils_options__WEBPACK_IMPORTED_MODULE_4__.sides
    }), value?.side && value?.side !== getDefault('side') && resetValue('side')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "bPlBoxControl mt20"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_3__["default"], {
      className: ""
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Radius:', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "sides"
    }, radiusCorners.map(corner => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "bplUnitControlWrapper",
      key: corner.key
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.__experimentalUnitControl, {
      onChange: v => handleRadiusChange(v, corner.key),
      value: radiusValues[corner.index],
      units: [(0,_utils_options__WEBPACK_IMPORTED_MODULE_4__.pxUnit)(50), (0,_utils_options__WEBPACK_IMPORTED_MODULE_4__.perUnit)(50), (0,_utils_options__WEBPACK_IMPORTED_MODULE_4__.emUnit)(3), (0,_utils_options__WEBPACK_IMPORTED_MODULE_4__.remUnit)(3)],
      isResetValueOnUnitChange: true
    }))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
      className: `bplBoxControlLinkButton ${radiusLinked ? 'activeLink' : ''}`,
      onClick: () => setRadiusLinked(!radiusLinked)
    }, radiusLinked ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
      className: "dashicons dashicons-admin-links"
    }) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
      className: "dashicons dashicons-editor-unlink"
    })), !isRadiusReset && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
      className: "bplBoxControlLinkButton",
      onClick: () => setDefault('radius')
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
      className: "dashicons dashicons-image-rotate"
    })))))
  }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BorderControl);

/***/ }),

/***/ "../bpl-tools/Components/Device/Device.js":
/*!************************************************!*\
  !*** ../bpl-tools/Components/Device/Device.js ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_compose__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/compose */ "@wordpress/compose");
/* harmony import */ var _wordpress_compose__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_compose__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./style.scss */ "../bpl-tools/Components/Device/style.scss");

/**
 * Device Component
 *
 * @props className (optional): (String)
 * @props style (optional): Inline style object (Object)
 * @props position (optional): 'horizontal' (String): 'horizontal': every device in a row; 'vertical': only the
 *        active one, a click on it reveals the others below it, a click on one switches to it
 * @props device (optional): The active device type (String)
 * @props setDevice (optional): (Function)
 * @props onChange (optional): (Function)
 */





const Device = ({
  style,
  className = '',
  position = 'horizontal',
  device = 'desktop',
  setDevice,
  onChange = () => {}
}) => {
  const [isOpen, setIsOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const ref = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const deviceValue = [{
    label: 'Desktop',
    name: 'desktop',
    icon: 'dashicons-desktop'
  }, {
    label: 'Tablet',
    name: 'tablet',
    icon: 'dashicons-tablet'
  }, {
    label: 'Mobile',
    name: 'mobile',
    icon: 'dashicons-smartphone'
  }];
  const isVertical = 'vertical' === position;
  const active = deviceValue.find(({
    name
  }) => name === (device || '').toLowerCase()) || deviceValue[0];

  // Vertical: close on outside click or Escape
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!isOpen || !isVertical) return undefined;
    const doc = ref.current?.ownerDocument || document;
    const canvasIframe = doc.querySelector('iframe[name="editor-canvas"]');
    const canvasDoc = canvasIframe?.contentDocument;
    const onOutside = event => {
      if (ref.current && !ref.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    const onKey = event => {
      if ('Escape' === event.key) {
        setIsOpen(false);
      }
    };
    doc.addEventListener('mousedown', onOutside);
    doc.addEventListener('keydown', onKey);
    if (canvasDoc) {
      canvasDoc.addEventListener('mousedown', onOutside);
    }
    return () => {
      doc.removeEventListener('mousedown', onOutside);
      doc.removeEventListener('keydown', onKey);
      if (canvasDoc) {
        canvasDoc.removeEventListener('mousedown', onOutside);
      }
    };
  }, [isOpen, isVertical]);
  const handleSelect = (e, targetDevice) => {
    e.preventDefault();
    e.stopPropagation();
    if (isVertical && targetDevice.name === active.name) {
      setIsOpen(prev => !prev);
      return;
    }
    if (setDevice) {
      setDevice(targetDevice.label);
    }
    onChange(targetDevice.name);
    setIsOpen(false);
  };
  const renderButton = (item, isTrigger = false) => {
    const {
      label,
      name,
      icon
    } = item;
    const isActive = name === active.name;
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
      key: name,
      type: "button",
      className: `${isActive ? 'active' : ''} ${isTrigger && isOpen ? 'isOpen' : ''}`,
      "aria-label": label,
      title: label,
      "aria-expanded": isTrigger ? isOpen : undefined,
      onMouseDown: e => {
        e.stopPropagation();
      },
      onClick: e => handleSelect(e, item)
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
      className: `dashicons ${icon} ${isActive ? 'active' : ''}`
    }));
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    ref: ref,
    className: `bPlDeviceControl ${isVertical ? 'bPlDeviceControlVertical' : ''} ${className}`,
    style: {
      display: isVertical ? 'inline-flex' : 'flex',
      ...style
    },
    onMouseDown: e => e.stopPropagation(),
    onClick: e => e.stopPropagation()
  }, isVertical ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, renderButton(active, true), isOpen && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPlDeviceControlList"
  }, deviceValue.filter(({
    name
  }) => name !== active.name).map(item => renderButton(item, false)))) : deviceValue.map(item => renderButton(item, false)));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,_wordpress_compose__WEBPACK_IMPORTED_MODULE_1__.compose)((0,_wordpress_data__WEBPACK_IMPORTED_MODULE_2__.withSelect)((select, ownProps) => {
  const editor = select('core/editor');
  const editPost = select('core/edit-post');
  const getDeviceType = editor?.getDeviceType || editPost?.getDeviceType || editPost?.__experimentalGetPreviewDeviceType;
  return {
    device: ownProps.device !== undefined ? ownProps.device?.toLowerCase() : getDeviceType ? getDeviceType()?.toLowerCase() : 'desktop'
  };
}), (0,_wordpress_data__WEBPACK_IMPORTED_MODULE_2__.withDispatch)((dispatch, ownProps) => {
  return {
    setDevice(device) {
      if (ownProps.setDevice) {
        return ownProps.setDevice(device);
      }
      const editor = dispatch('core/editor');
      const editPost = dispatch('core/edit-post');
      if (editor?.setDeviceType) {
        return editor.setDeviceType(device);
      }
      if (editPost?.setDeviceType) {
        return editPost.setDeviceType(device);
      }
      if (editPost?.__experimentalSetPreviewDeviceType) {
        return editPost.__experimentalSetPreviewDeviceType(device);
      }
    }
  };
}))(Device));

/***/ }),

/***/ "../bpl-tools/Components/Device/style.scss":
/*!*************************************************!*\
  !*** ../bpl-tools/Components/Device/style.scss ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/DynamicTag/DynamicTag.js":
/*!********************************************************!*\
  !*** ../bpl-tools/Components/DynamicTag/DynamicTag.js ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);

/**
	* DynamicTag component
	* @param {string} tagName - The tag name of the component
	* @param {Object} props - The props of the component
	* @returns {ReactElement} - The dynamic tag component
	*/

const DynamicTag = ({
  tagName: DynamicTag,
  ...props
}) => {
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(DynamicTag, {
    ...props
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (DynamicTag);

/***/ }),

/***/ "../bpl-tools/Components/Gradient/Gradient.js":
/*!****************************************************!*\
  !*** ../bpl-tools/Components/Gradient/Gradient.js ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var immer__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! immer */ "../bpl-tools/node_modules/immer/dist/immer.mjs");
/* harmony import */ var _utils_data__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../utils/data */ "../bpl-tools/utils/data.js");
/* harmony import */ var _ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../ColorControl/ColorControl */ "../bpl-tools/Components/ColorControl/ColorControl.js");
/* harmony import */ var _BButtonGroup_BButtonGroup__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../BButtonGroup/BButtonGroup */ "../bpl-tools/Components/BButtonGroup/BButtonGroup.js");
/* harmony import */ var _Gradient_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Gradient.scss */ "../bpl-tools/Components/Gradient/Gradient.scss");
/* harmony import */ var _utils_functions__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../utils/functions */ "../bpl-tools/utils/functions.js");

/**
	* Gradient Component
	*
	* @props value (required): { type, radialType, colors, centerPositions, angel } (Object)
	* @props onChange (required): (Function)
	*/










const Gradient = props => {
  const {
    value = {},
    onChange
  } = props;
  const {
    type = 'linear',
    radialType = 'ellipse',
    colors = [],
    centerPositions = {
      x: 0,
      y: 0
    },
    angel = 90
  } = value;
  const updateColorsProperty = (index, t, val) => {
    const newColors = (0,immer__WEBPACK_IMPORTED_MODULE_4__.produce)(value.colors, draft => {
      draft[index][t] = val;
    });
    onChange({
      ...value,
      colors: newColors
    });
  };
  const addColor = () => {
    const newColor = [...colors];
    newColor.push({
      color: (0,_utils_functions__WEBPACK_IMPORTED_MODULE_5__.getRandomColor)(),
      position: (0,_utils_functions__WEBPACK_IMPORTED_MODULE_5__.randomNumber)(99)
    });
    onChange({
      ...value,
      colors: newColor
    });
  };
  const removeColor = index => {
    const newColor = (0,immer__WEBPACK_IMPORTED_MODULE_4__.produce)(value.colors, draft => {
      draft.splice(index, 1);
    });
    onChange({
      ...value,
      colors: newColor
    });
  };
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    onChange(value);
  }, [value, value]);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_BButtonGroup_BButtonGroup__WEBPACK_IMPORTED_MODULE_6__["default"], {
    className: "mt10",
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Gradient Type', "services-section"),
    value: type,
    onChange: val => onChange({
      ...value,
      type: val
    }),
    options: [{
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Linear', "services-section"),
      value: 'linear'
    }, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Radial', "services-section"),
      value: 'radial'
    }]
  }), type === 'radial' && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_BButtonGroup_BButtonGroup__WEBPACK_IMPORTED_MODULE_6__["default"], {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Radial Type', "services-section"),
    value: radialType,
    onChange: val => onChange({
      ...value,
      radialType: val
    }),
    options: [{
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Ellipse', "services-section"),
      value: 'ellipse'
    }, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Circle', "services-section"),
      value: 'circle'
    }]
  }), colors?.map((c, i) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '10px'
    }
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_7__.ColorControl, {
    value: c.color,
    onChange: val => updateColorsProperty(i, 'color', val),
    tooltip: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Color', "services-section")
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "advExtraMargin",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '5px'
    }
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Tooltip, {
    delay: 300,
    text: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Position', "services-section"),
    placement: "top"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.__experimentalNumberControl, {
    value: c.position,
    onChange: val => updateColorsProperty(i, 'position', val),
    min: 0,
    max: 100
  })), colors.length > 1 && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Dashicon, {
    style: {
      cursor: 'pointer',
      color: 'red'
    },
    onClick: () => removeColor(i),
    icon: "trash"
  })))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      margin: '10px 0'
    }
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
    text: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Add Color', "services-section"),
    variant: "tertiary",
    style: {
      color: '#fff',
      background: _utils_data__WEBPACK_IMPORTED_MODULE_8__.primaryColor
    },
    icon: "plus",
    iconPosition: "right",
    onClick: addColor
  })), type === 'radial' ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.RangeControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Center X Position', "services-section"),
    value: centerPositions?.x,
    onChange: val => onChange({
      ...value,
      centerPositions: {
        ...centerPositions,
        x: val
      }
    }),
    min: 0,
    max: 100
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.RangeControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Center Y Position', "services-section"),
    value: centerPositions?.y,
    onChange: val => onChange({
      ...value,
      centerPositions: {
        ...centerPositions,
        y: val
      }
    }),
    min: 0,
    max: 100
  })) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.RangeControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Angle', "services-section"),
    value: angel,
    onChange: val => onChange({
      ...value,
      angel: val
    }),
    min: 0,
    max: 360
  }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Gradient);

/***/ }),

/***/ "../bpl-tools/Components/Gradient/Gradient.scss":
/*!******************************************************!*\
  !*** ../bpl-tools/Components/Gradient/Gradient.scss ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/HelpPanel/HelpPanel.js":
/*!******************************************************!*\
  !*** ../bpl-tools/Components/HelpPanel/HelpPanel.js ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _utils_icons__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils/icons */ "../bpl-tools/utils/icons.js");
/* harmony import */ var _HelpPanel_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./HelpPanel.scss */ "../bpl-tools/Components/HelpPanel/HelpPanel.scss");

/**
	* HelpPanel Component
	*
	* @props slug (optional): The plugin/block slug (String)
	* @props docsLink (optional): URL to the documentation (String)
	*/





const HelpPanel = ({
  slug,
  docsLink
}) => {
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelBody, {
    className: "bPlPanelBody bPlHelpPanel",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Help', "services-section"),
    initialOpen: false
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "helpItems"
  }, docsLink && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    href: docsLink,
    target: "_blank",
    rel: "noreferrer"
  }, _utils_icons__WEBPACK_IMPORTED_MODULE_4__.bookIcon, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Read Documentation', "services-section"))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    href: "https://bplugins.com/support",
    target: "_blank",
    rel: "noreferrer"
  }, _utils_icons__WEBPACK_IMPORTED_MODULE_4__.headsetIcon, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Contact Support', "services-section"))), slug && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    href: `https://wordpress.org/support/plugin/${slug}/reviews/#new-post`,
    target: "_blank",
    rel: "noreferrer"
  }, _utils_icons__WEBPACK_IMPORTED_MODULE_4__.starIcon, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Rate Plugin', "services-section"))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    href: "https://bplugins.com/products",
    target: "_blank",
    rel: "noreferrer"
  }, _utils_icons__WEBPACK_IMPORTED_MODULE_4__.rightArrowIcon, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Other Plugins', "services-section")))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (HelpPanel);

/***/ }),

/***/ "../bpl-tools/Components/HelpPanel/HelpPanel.scss":
/*!********************************************************!*\
  !*** ../bpl-tools/Components/HelpPanel/HelpPanel.scss ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/HelpTooltip/HelpTooltip.js":
/*!**********************************************************!*\
  !*** ../bpl-tools/Components/HelpTooltip/HelpTooltip.js ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__);

/**
	* HelpTooltip Component
	*
	* @props text (required): Tooltip text to display (String)
	*/


const HelpTooltip = props => {
  const {
    text
  } = props;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Tooltip, {
    text: text,
    placement: "top-start",
    delay: 300,
    style: {
      maxWidth: '250px'
    }
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
    className: "helpTooltip",
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 640 640"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
    d: "M320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576zM320 240C302.3 240 288 254.3 288 272C288 285.3 277.3 296 264 296C250.7 296 240 285.3 240 272C240 227.8 275.8 192 320 192C364.2 192 400 227.8 400 272C400 319.2 364 339.2 344 346.5L344 350.3C344 363.6 333.3 374.3 320 374.3C306.7 374.3 296 363.6 296 350.3L296 342.2C296 321.7 310.8 307 326.1 302C332.5 299.9 339.3 296.5 344.3 291.7C348.6 287.5 352 281.7 352 272.1C352 254.4 337.7 240.1 320 240.1zM288 432C288 414.3 302.3 400 320 400C337.7 400 352 414.3 352 432C352 449.7 337.7 464 320 464C302.3 464 288 449.7 288 432z"
  })));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (HelpTooltip);

/***/ }),

/***/ "../bpl-tools/Components/IconControl/IconControl.js":
/*!**********************************************************!*\
  !*** ../bpl-tools/Components/IconControl/IconControl.js ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _IconControl_scss__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./IconControl.scss */ "../bpl-tools/Components/IconControl/IconControl.scss");
/* harmony import */ var _Label_Label__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../Label/Label */ "../bpl-tools/Components/Label/Label.js");
/* harmony import */ var _BtnGroup_BtnGroup__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../BtnGroup/BtnGroup */ "../bpl-tools/Components/BtnGroup/BtnGroup.js");
/* harmony import */ var _ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../ColorControl/ColorControl */ "../bpl-tools/Components/ColorControl/ColorControl.js");
/* harmony import */ var _utils_options__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../utils/options */ "../bpl-tools/utils/options.js");
/* harmony import */ var _icons__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./icons */ "../bpl-tools/Components/IconControl/icons.js");
/* harmony import */ var _utils_data__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../utils/data */ "../bpl-tools/utils/data.js");

/**
 * @props className (optional): 'mt20' (String)
 * @props label (optional): 'Select Icon' (String)
 * @props value (required): { class, fontSize, color } (Object)
 * @props onChange (required): (Function)
 * @props defaults (optional): { class, fontSize, color } (Object)
 * @props isSize (optional): true (Boolean)
 * @props isColor (optional): true (Boolean)
 */





const Gradient = _wordpress_components__WEBPACK_IMPORTED_MODULE_3__.GradientPicker || _wordpress_components__WEBPACK_IMPORTED_MODULE_3__.__experimentalGradientPicker;







const generateName = cl => cl?.slice(cl?.indexOf(' fa-') + 4);
const generateTitle = cl => generateName(cl)?.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
const IconControl = props => {
  const {
    className = '',
    label = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Select Icon:', "services-section"),
    value = {},
    onChange,
    defaults = {},
    isSize = true,
    isColor = true,
    gradients
  } = props;
  const defaultVal = {
    class: '',
    fontSize: 16,
    colorType: 'solid',
    color: 'inherit',
    gradient: _utils_data__WEBPACK_IMPORTED_MODULE_5__.gradient
  };
  const getDefault = property => defaults[property] || defaultVal[property];
  const getValue = property => value[property] || getDefault(property);
  const setValue = (property, val) => onChange({
    ...value,
    [property]: val
  });

  // Font family searching
  const [query, setQuery] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [isSearching, setIsSearching] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const searchIcons = _icons__WEBPACK_IMPORTED_MODULE_6__["default"].filter(icon => generateTitle(icon).toLowerCase().includes(query.toLowerCase()));
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, {
    className: `bPlIconTitle ${className}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_7__["default"], {
    className: "mt0 mb0"
  }, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Tooltip, {
    text: generateTitle(value.class),
    placement: "top",
    position: "top"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("i", {
    className: value.class
  }))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPlIconSelect"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "search",
    value: query,
    onClick: () => setIsSearching(!isSearching),
    placeholder: generateTitle(getValue('class')) || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Search & Select Icon', "services-section"),
    onChange: e => setQuery(e.target.value)
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: `dashicon dashicons dashicons-${isSearching ? 'arrow-up' : 'arrow-down'}`,
    onClick: () => setIsSearching(!isSearching)
  }), isSearching && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPlIconLists"
  }, searchIcons?.map(icon => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Tooltip, {
    key: icon,
    text: generateTitle(icon),
    placement: "top",
    position: "top"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("i", {
    onClick: () => {
      onChange({
        ...value,
        class: icon
      });
      setQuery('');
      setIsSearching(false);
    },
    className: icon
  }))))), isSize && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_7__["default"], null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Icon Size:', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.RangeControl, {
    value: getValue('fontSize'),
    onChange: val => setValue('fontSize', val),
    min: 0,
    max: 400,
    step: 1,
    allowReset: true,
    resetFallbackValue: getDefault('fontSize'),
    initialPosition: getDefault('fontSize')
  })), isColor && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, {
    className: "mt20"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_7__["default"], {
    className: ""
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Color Type:', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_BtnGroup_BtnGroup__WEBPACK_IMPORTED_MODULE_8__["default"], {
    value: getValue('colorType'),
    onChange: val => setValue('colorType', val),
    options: _utils_options__WEBPACK_IMPORTED_MODULE_9__.bgTypes,
    size: "small"
  })), 'gradient' === getValue('colorType') ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(Gradient, {
    value: getValue('gradient'),
    onChange: val => setValue('gradient', val),
    gradients: gradients
  }) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_10__.ColorControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Icon Color:', "services-section"),
    value: getValue('color'),
    onChange: val => setValue('color', val),
    defaultColor: getDefault('color')
  })));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,_wordpress_data__WEBPACK_IMPORTED_MODULE_2__.withSelect)(select => {
  const {
    gradients
  } = select('core/block-editor').getSettings();
  return {
    gradients: gradients.length > 12 ? gradients.slice(0, 12) : gradients
  };
})(IconControl));

/***/ }),

/***/ "../bpl-tools/Components/IconControl/IconControl.scss":
/*!************************************************************!*\
  !*** ../bpl-tools/Components/IconControl/IconControl.scss ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/IconControl/icons.js":
/*!****************************************************!*\
  !*** ../bpl-tools/Components/IconControl/icons.js ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (['', 'fa-solid fa-0', 'fa-solid fa-1', 'fa-solid fa-2', 'fa-solid fa-3', 'fa-solid fa-4', 'fa-solid fa-5', 'fa-solid fa-6', 'fa-solid fa-7', 'fa-solid fa-8', 'fa-solid fa-9', 'fa-brands fa-11ty', 'fa-brands fa-42-group', 'fa-brands fa-500px', 'fa-solid fa-a', 'fa-brands fa-accessible-icon', 'fa-brands fa-accusoft', 'fa-regular fa-address-book', 'fa-solid fa-address-book', 'fa-regular fa-address-card', 'fa-solid fa-address-card', 'fa-brands fa-adn', 'fa-brands fa-adversal', 'fa-brands fa-affiliatetheme', 'fa-brands fa-airbnb', 'fa-regular fa-alarm-clock', 'fa-solid fa-alarm-clock', 'fa-brands fa-algolia', 'fa-solid fa-align-center', 'fa-solid fa-align-justify', 'fa-solid fa-align-left', 'fa-solid fa-align-right', 'fa-brands fa-alipay', 'fa-brands fa-amazon', 'fa-brands fa-amazon-pay', 'fa-brands fa-amilia', 'fa-solid fa-anchor', 'fa-solid fa-anchor-circle-check', 'fa-solid fa-anchor-circle-exclamation', 'fa-solid fa-anchor-circle-xmark', 'fa-solid fa-anchor-lock', 'fa-brands fa-android', 'fa-brands fa-angellist', 'fa-solid fa-angle-down', 'fa-solid fa-angle-left', 'fa-solid fa-angle-right', 'fa-solid fa-angle-up', 'fa-solid fa-angles-down', 'fa-solid fa-angles-left', 'fa-solid fa-angles-right', 'fa-solid fa-angles-up', 'fa-brands fa-angrycreative', 'fa-brands fa-angular', 'fa-solid fa-ankh', 'fa-brands fa-app-store', 'fa-brands fa-app-store-ios', 'fa-brands fa-apper', 'fa-brands fa-apple', 'fa-brands fa-apple-pay', 'fa-solid fa-apple-whole', 'fa-solid fa-archway', 'fa-solid fa-arrow-down', 'fa-solid fa-arrow-down-1-9', 'fa-solid fa-arrow-down-9-1', 'fa-solid fa-arrow-down-a-z', 'fa-solid fa-arrow-down-long', 'fa-solid fa-arrow-down-short-wide', 'fa-solid fa-arrow-down-up-across-line', 'fa-solid fa-arrow-down-up-lock', 'fa-solid fa-arrow-down-wide-short', 'fa-solid fa-arrow-down-z-a', 'fa-solid fa-arrow-left', 'fa-solid fa-arrow-left-long', 'fa-solid fa-arrow-pointer', 'fa-solid fa-arrow-right', 'fa-solid fa-arrow-right-arrow-left', 'fa-solid fa-arrow-right-from-bracket', 'fa-solid fa-arrow-right-long', 'fa-solid fa-arrow-right-to-bracket', 'fa-solid fa-arrow-right-to-city', 'fa-solid fa-arrow-rotate-left', 'fa-solid fa-arrow-rotate-right', 'fa-solid fa-arrow-trend-down', 'fa-solid fa-arrow-trend-up', 'fa-solid fa-arrow-turn-down', 'fa-solid fa-arrow-turn-up', 'fa-solid fa-arrow-up', 'fa-solid fa-arrow-up-1-9', 'fa-solid fa-arrow-up-9-1', 'fa-solid fa-arrow-up-a-z', 'fa-solid fa-arrow-up-from-bracket', 'fa-solid fa-arrow-up-from-ground-water', 'fa-solid fa-arrow-up-from-water-pump', 'fa-solid fa-arrow-up-long', 'fa-solid fa-arrow-up-right-dots', 'fa-solid fa-arrow-up-right-from-square', 'fa-solid fa-arrow-up-short-wide', 'fa-solid fa-arrow-up-wide-short', 'fa-solid fa-arrow-up-z-a', 'fa-solid fa-arrows-down-to-line', 'fa-solid fa-arrows-down-to-people', 'fa-solid fa-arrows-left-right', 'fa-solid fa-arrows-left-right-to-line', 'fa-solid fa-arrows-rotate', 'fa-solid fa-arrows-spin', 'fa-solid fa-arrows-split-up-and-left', 'fa-solid fa-arrows-to-circle', 'fa-solid fa-arrows-to-dot', 'fa-solid fa-arrows-to-eye', 'fa-solid fa-arrows-turn-right', 'fa-solid fa-arrows-turn-to-dots', 'fa-solid fa-arrows-up-down', 'fa-solid fa-arrows-up-down-left-right', 'fa-solid fa-arrows-up-to-line', 'fa-brands fa-artstation', 'fa-solid fa-asterisk', 'fa-brands fa-asymmetrik', 'fa-solid fa-at', 'fa-brands fa-atlassian', 'fa-solid fa-atom', 'fa-brands fa-audible', 'fa-solid fa-audio-description', 'fa-solid fa-austral-sign', 'fa-brands fa-autoprefixer', 'fa-brands fa-avianex', 'fa-brands fa-aviato', 'fa-solid fa-award', 'fa-brands fa-aws', 'fa-solid fa-b', 'fa-solid fa-baby', 'fa-solid fa-baby-carriage', 'fa-solid fa-backward', 'fa-solid fa-backward-fast', 'fa-solid fa-backward-step', 'fa-solid fa-bacon', 'fa-solid fa-bacteria', 'fa-solid fa-bacterium', 'fa-solid fa-bag-shopping', 'fa-solid fa-bahai', 'fa-solid fa-baht-sign', 'fa-solid fa-ban', 'fa-solid fa-ban-smoking', 'fa-solid fa-bandage', 'fa-brands fa-bandcamp', 'fa-solid fa-bangladeshi-taka-sign', 'fa-solid fa-barcode', 'fa-solid fa-bars', 'fa-solid fa-bars-progress', 'fa-solid fa-bars-staggered', 'fa-solid fa-baseball', 'fa-solid fa-baseball-bat-ball', 'fa-solid fa-basket-shopping', 'fa-solid fa-basketball', 'fa-solid fa-bath', 'fa-solid fa-battery-empty', 'fa-solid fa-battery-full', 'fa-solid fa-battery-half', 'fa-solid fa-battery-quarter', 'fa-solid fa-battery-three-quarters', 'fa-brands fa-battle-net', 'fa-solid fa-bed', 'fa-solid fa-bed-pulse', 'fa-solid fa-beer-mug-empty', 'fa-brands fa-behance', 'fa-regular fa-bell', 'fa-solid fa-bell', 'fa-solid fa-bell-concierge', 'fa-regular fa-bell-slash', 'fa-solid fa-bell-slash', 'fa-solid fa-bezier-curve', 'fa-solid fa-bicycle', 'fa-brands fa-bilibili', 'fa-brands fa-bimobject', 'fa-solid fa-binoculars', 'fa-solid fa-biohazard', 'fa-brands fa-bitbucket', 'fa-brands fa-bitcoin', 'fa-solid fa-bitcoin-sign', 'fa-brands fa-bity', 'fa-brands fa-black-tie', 'fa-brands fa-blackberry', 'fa-solid fa-blender', 'fa-solid fa-blender-phone', 'fa-solid fa-blog', 'fa-brands fa-blogger', 'fa-brands fa-blogger-b', 'fa-brands fa-bluesky', 'fa-brands fa-bluetooth', 'fa-brands fa-bluetooth-b', 'fa-solid fa-bold', 'fa-solid fa-bolt', 'fa-solid fa-bolt-lightning', 'fa-solid fa-bomb', 'fa-solid fa-bone', 'fa-solid fa-bong', 'fa-solid fa-book', 'fa-solid fa-book-atlas', 'fa-solid fa-book-bible', 'fa-solid fa-book-bookmark', 'fa-solid fa-book-journal-whills', 'fa-solid fa-book-medical', 'fa-solid fa-book-open', 'fa-solid fa-book-open-reader', 'fa-solid fa-book-quran', 'fa-solid fa-book-skull', 'fa-solid fa-book-tanakh', 'fa-regular fa-bookmark', 'fa-solid fa-bookmark', 'fa-brands fa-bootstrap', 'fa-solid fa-border-all', 'fa-solid fa-border-none', 'fa-solid fa-border-top-left', 'fa-solid fa-bore-hole', 'fa-brands fa-bots', 'fa-solid fa-bottle-droplet', 'fa-solid fa-bottle-water', 'fa-solid fa-bowl-food', 'fa-solid fa-bowl-rice', 'fa-solid fa-bowling-ball', 'fa-solid fa-box', 'fa-solid fa-box-archive', 'fa-solid fa-box-open', 'fa-solid fa-box-tissue', 'fa-solid fa-boxes-packing', 'fa-solid fa-boxes-stacked', 'fa-solid fa-braille', 'fa-solid fa-brain', 'fa-brands fa-brave', 'fa-brands fa-brave-reverse', 'fa-solid fa-brazilian-real-sign', 'fa-solid fa-bread-slice', 'fa-solid fa-bridge', 'fa-solid fa-bridge-circle-check', 'fa-solid fa-bridge-circle-exclamation', 'fa-solid fa-bridge-circle-xmark', 'fa-solid fa-bridge-lock', 'fa-solid fa-bridge-water', 'fa-solid fa-briefcase', 'fa-solid fa-briefcase-medical', 'fa-solid fa-broom', 'fa-solid fa-broom-ball', 'fa-solid fa-brush', 'fa-brands fa-btc', 'fa-solid fa-bucket', 'fa-brands fa-buffer', 'fa-solid fa-bug', 'fa-solid fa-bug-slash', 'fa-solid fa-bugs', 'fa-regular fa-building', 'fa-solid fa-building', 'fa-solid fa-building-circle-arrow-right', 'fa-solid fa-building-circle-check', 'fa-solid fa-building-circle-exclamation', 'fa-solid fa-building-circle-xmark', 'fa-solid fa-building-columns', 'fa-solid fa-building-flag', 'fa-solid fa-building-lock', 'fa-solid fa-building-ngo', 'fa-solid fa-building-shield', 'fa-solid fa-building-un', 'fa-solid fa-building-user', 'fa-solid fa-building-wheat', 'fa-solid fa-bullhorn', 'fa-solid fa-bullseye', 'fa-solid fa-burger', 'fa-brands fa-buromobelexperte', 'fa-solid fa-burst', 'fa-solid fa-bus', 'fa-solid fa-bus-side', 'fa-solid fa-bus-simple', 'fa-solid fa-business-time', 'fa-brands fa-buy-n-large', 'fa-brands fa-buysellads', 'fa-solid fa-c', 'fa-solid fa-cable-car', 'fa-solid fa-cake-candles', 'fa-solid fa-calculator', 'fa-regular fa-calendar', 'fa-solid fa-calendar', 'fa-regular fa-calendar-check', 'fa-solid fa-calendar-check', 'fa-solid fa-calendar-day', 'fa-regular fa-calendar-days', 'fa-solid fa-calendar-days', 'fa-regular fa-calendar-minus', 'fa-solid fa-calendar-minus', 'fa-regular fa-calendar-plus', 'fa-solid fa-calendar-plus', 'fa-solid fa-calendar-week', 'fa-regular fa-calendar-xmark', 'fa-solid fa-calendar-xmark', 'fa-regular fa-camera', 'fa-solid fa-camera', 'fa-solid fa-camera-retro', 'fa-solid fa-camera-rotate', 'fa-solid fa-campground', 'fa-brands fa-canadian-maple-leaf', 'fa-solid fa-candy-cane', 'fa-solid fa-cannabis', 'fa-solid fa-capsules', 'fa-solid fa-car', 'fa-solid fa-car-battery', 'fa-solid fa-car-burst', 'fa-solid fa-car-on', 'fa-solid fa-car-rear', 'fa-solid fa-car-side', 'fa-solid fa-car-tunnel', 'fa-solid fa-caravan', 'fa-solid fa-caret-down', 'fa-solid fa-caret-left', 'fa-solid fa-caret-right', 'fa-solid fa-caret-up', 'fa-solid fa-carrot', 'fa-solid fa-cart-arrow-down', 'fa-solid fa-cart-flatbed', 'fa-solid fa-cart-flatbed-suitcase', 'fa-solid fa-cart-plus', 'fa-solid fa-cart-shopping', 'fa-brands fa-cash-app', 'fa-solid fa-cash-register', 'fa-solid fa-cat', 'fa-brands fa-cc-amazon-pay', 'fa-brands fa-cc-amex', 'fa-brands fa-cc-apple-pay', 'fa-brands fa-cc-diners-club', 'fa-brands fa-cc-discover', 'fa-brands fa-cc-jcb', 'fa-brands fa-cc-mastercard', 'fa-brands fa-cc-paypal', 'fa-brands fa-cc-stripe', 'fa-brands fa-cc-visa', 'fa-solid fa-cedi-sign', 'fa-solid fa-cent-sign', 'fa-brands fa-centercode', 'fa-brands fa-centos', 'fa-solid fa-certificate', 'fa-solid fa-chair', 'fa-solid fa-chalkboard', 'fa-solid fa-chalkboard-user', 'fa-solid fa-champagne-glasses', 'fa-solid fa-charging-station', 'fa-solid fa-chart-area', 'fa-regular fa-chart-bar', 'fa-solid fa-chart-bar', 'fa-solid fa-chart-column', 'fa-solid fa-chart-diagram', 'fa-solid fa-chart-gantt', 'fa-solid fa-chart-line', 'fa-solid fa-chart-pie', 'fa-solid fa-chart-simple', 'fa-solid fa-check', 'fa-solid fa-check-double', 'fa-solid fa-check-to-slot', 'fa-solid fa-cheese', 'fa-solid fa-chess', 'fa-regular fa-chess-bishop', 'fa-solid fa-chess-bishop', 'fa-solid fa-chess-board', 'fa-regular fa-chess-king', 'fa-solid fa-chess-king', 'fa-regular fa-chess-knight', 'fa-solid fa-chess-knight', 'fa-regular fa-chess-pawn', 'fa-solid fa-chess-pawn', 'fa-regular fa-chess-queen', 'fa-solid fa-chess-queen', 'fa-regular fa-chess-rook', 'fa-solid fa-chess-rook', 'fa-solid fa-chevron-down', 'fa-solid fa-chevron-left', 'fa-solid fa-chevron-right', 'fa-solid fa-chevron-up', 'fa-solid fa-child', 'fa-solid fa-child-combatant', 'fa-solid fa-child-dress', 'fa-solid fa-child-reaching', 'fa-solid fa-children', 'fa-brands fa-chrome', 'fa-brands fa-chromecast', 'fa-solid fa-church', 'fa-regular fa-circle', 'fa-solid fa-circle', 'fa-solid fa-circle-arrow-down', 'fa-solid fa-circle-arrow-left', 'fa-solid fa-circle-arrow-right', 'fa-solid fa-circle-arrow-up', 'fa-regular fa-circle-check', 'fa-solid fa-circle-check', 'fa-solid fa-circle-chevron-down', 'fa-solid fa-circle-chevron-left', 'fa-solid fa-circle-chevron-right', 'fa-solid fa-circle-chevron-up', 'fa-solid fa-circle-dollar-to-slot', 'fa-regular fa-circle-dot', 'fa-solid fa-circle-dot', 'fa-regular fa-circle-down', 'fa-solid fa-circle-down', 'fa-solid fa-circle-exclamation', 'fa-solid fa-circle-h', 'fa-solid fa-circle-half-stroke', 'fa-solid fa-circle-info', 'fa-regular fa-circle-left', 'fa-solid fa-circle-left', 'fa-solid fa-circle-minus', 'fa-solid fa-circle-nodes', 'fa-solid fa-circle-notch', 'fa-regular fa-circle-pause', 'fa-solid fa-circle-pause', 'fa-regular fa-circle-play', 'fa-solid fa-circle-play', 'fa-solid fa-circle-plus', 'fa-regular fa-circle-question', 'fa-solid fa-circle-question', 'fa-solid fa-circle-radiation', 'fa-regular fa-circle-right', 'fa-solid fa-circle-right', 'fa-regular fa-circle-stop', 'fa-solid fa-circle-stop', 'fa-regular fa-circle-up', 'fa-solid fa-circle-up', 'fa-regular fa-circle-user', 'fa-solid fa-circle-user', 'fa-regular fa-circle-xmark', 'fa-solid fa-circle-xmark', 'fa-solid fa-city', 'fa-solid fa-clapperboard', 'fa-regular fa-clipboard', 'fa-solid fa-clipboard', 'fa-solid fa-clipboard-check', 'fa-solid fa-clipboard-list', 'fa-solid fa-clipboard-question', 'fa-solid fa-clipboard-user', 'fa-regular fa-clock', 'fa-solid fa-clock', 'fa-solid fa-clock-rotate-left', 'fa-regular fa-clone', 'fa-solid fa-clone', 'fa-regular fa-closed-captioning', 'fa-solid fa-closed-captioning', 'fa-regular fa-cloud', 'fa-solid fa-cloud', 'fa-solid fa-cloud-arrow-down', 'fa-solid fa-cloud-arrow-up', 'fa-solid fa-cloud-bolt', 'fa-solid fa-cloud-meatball', 'fa-solid fa-cloud-moon', 'fa-solid fa-cloud-moon-rain', 'fa-solid fa-cloud-rain', 'fa-solid fa-cloud-showers-heavy', 'fa-solid fa-cloud-showers-water', 'fa-solid fa-cloud-sun', 'fa-solid fa-cloud-sun-rain', 'fa-brands fa-cloudflare', 'fa-brands fa-cloudscale', 'fa-brands fa-cloudsmith', 'fa-brands fa-cloudversify', 'fa-solid fa-clover', 'fa-brands fa-cmplid', 'fa-solid fa-code', 'fa-solid fa-code-branch', 'fa-solid fa-code-commit', 'fa-solid fa-code-compare', 'fa-solid fa-code-fork', 'fa-solid fa-code-merge', 'fa-solid fa-code-pull-request', 'fa-brands fa-codepen', 'fa-brands fa-codiepie', 'fa-solid fa-coins', 'fa-solid fa-colon-sign', 'fa-regular fa-comment', 'fa-solid fa-comment', 'fa-solid fa-comment-dollar', 'fa-regular fa-comment-dots', 'fa-solid fa-comment-dots', 'fa-solid fa-comment-medical', 'fa-solid fa-comment-nodes', 'fa-solid fa-comment-slash', 'fa-solid fa-comment-sms', 'fa-regular fa-comments', 'fa-solid fa-comments', 'fa-solid fa-comments-dollar', 'fa-solid fa-compact-disc', 'fa-regular fa-compass', 'fa-solid fa-compass', 'fa-solid fa-compass-drafting', 'fa-solid fa-compress', 'fa-solid fa-computer', 'fa-solid fa-computer-mouse', 'fa-brands fa-confluence', 'fa-brands fa-connectdevelop', 'fa-brands fa-contao', 'fa-solid fa-cookie', 'fa-solid fa-cookie-bite', 'fa-regular fa-copy', 'fa-solid fa-copy', 'fa-regular fa-copyright', 'fa-solid fa-copyright', 'fa-brands fa-cotton-bureau', 'fa-solid fa-couch', 'fa-solid fa-cow', 'fa-brands fa-cpanel', 'fa-brands fa-creative-commons', 'fa-brands fa-creative-commons-by', 'fa-brands fa-creative-commons-nc', 'fa-brands fa-creative-commons-nc-eu', 'fa-brands fa-creative-commons-nc-jp', 'fa-brands fa-creative-commons-nd', 'fa-brands fa-creative-commons-pd', 'fa-brands fa-creative-commons-pd-alt', 'fa-brands fa-creative-commons-remix', 'fa-brands fa-creative-commons-sa', 'fa-brands fa-creative-commons-sampling', 'fa-brands fa-creative-commons-sampling-plus', 'fa-brands fa-creative-commons-share', 'fa-brands fa-creative-commons-zero', 'fa-regular fa-credit-card', 'fa-solid fa-credit-card', 'fa-brands fa-critical-role', 'fa-solid fa-crop', 'fa-solid fa-crop-simple', 'fa-solid fa-cross', 'fa-solid fa-crosshairs', 'fa-solid fa-crow', 'fa-solid fa-crown', 'fa-solid fa-crutch', 'fa-solid fa-cruzeiro-sign', 'fa-brands fa-css', 'fa-brands fa-css3', 'fa-brands fa-css3-alt', 'fa-solid fa-cube', 'fa-solid fa-cubes', 'fa-solid fa-cubes-stacked', 'fa-brands fa-cuttlefish', 'fa-solid fa-d', 'fa-brands fa-d-and-d', 'fa-brands fa-d-and-d-beyond', 'fa-brands fa-dailymotion', 'fa-brands fa-dart-lang', 'fa-brands fa-dashcube', 'fa-solid fa-database', 'fa-brands fa-debian', 'fa-brands fa-deezer', 'fa-solid fa-delete-left', 'fa-brands fa-delicious', 'fa-solid fa-democrat', 'fa-brands fa-deploydog', 'fa-brands fa-deskpro', 'fa-solid fa-desktop', 'fa-brands fa-dev', 'fa-brands fa-deviantart', 'fa-solid fa-dharmachakra', 'fa-brands fa-dhl', 'fa-solid fa-diagram-next', 'fa-solid fa-diagram-predecessor', 'fa-solid fa-diagram-project', 'fa-solid fa-diagram-successor', 'fa-solid fa-diamond', 'fa-solid fa-diamond-turn-right', 'fa-brands fa-diaspora', 'fa-solid fa-dice', 'fa-solid fa-dice-d20', 'fa-solid fa-dice-d6', 'fa-solid fa-dice-five', 'fa-solid fa-dice-four', 'fa-solid fa-dice-one', 'fa-solid fa-dice-six', 'fa-solid fa-dice-three', 'fa-solid fa-dice-two', 'fa-brands fa-digg', 'fa-brands fa-digital-ocean', 'fa-brands fa-discord', 'fa-brands fa-discourse', 'fa-solid fa-disease', 'fa-solid fa-display', 'fa-brands fa-disqus', 'fa-solid fa-divide', 'fa-solid fa-dna', 'fa-brands fa-dochub', 'fa-brands fa-docker', 'fa-solid fa-dog', 'fa-solid fa-dollar-sign', 'fa-solid fa-dolly', 'fa-solid fa-dong-sign', 'fa-solid fa-door-closed', 'fa-solid fa-door-open', 'fa-solid fa-dove', 'fa-solid fa-down-left-and-up-right-to-center', 'fa-solid fa-down-long', 'fa-solid fa-download', 'fa-brands fa-draft2digital', 'fa-solid fa-dragon', 'fa-solid fa-draw-polygon', 'fa-brands fa-dribbble', 'fa-brands fa-dropbox', 'fa-solid fa-droplet', 'fa-solid fa-droplet-slash', 'fa-solid fa-drum', 'fa-solid fa-drum-steelpan', 'fa-solid fa-drumstick-bite', 'fa-brands fa-drupal', 'fa-solid fa-dumbbell', 'fa-solid fa-dumpster', 'fa-solid fa-dumpster-fire', 'fa-solid fa-dungeon', 'fa-brands fa-duolingo', 'fa-brands fa-dyalog', 'fa-solid fa-e', 'fa-solid fa-ear-deaf', 'fa-solid fa-ear-listen', 'fa-brands fa-earlybirds', 'fa-solid fa-earth-africa', 'fa-solid fa-earth-americas', 'fa-solid fa-earth-asia', 'fa-solid fa-earth-europe', 'fa-solid fa-earth-oceania', 'fa-brands fa-ebay', 'fa-brands fa-edge', 'fa-brands fa-edge-legacy', 'fa-solid fa-egg', 'fa-solid fa-eject', 'fa-brands fa-elementor', 'fa-solid fa-elevator', 'fa-brands fa-eleventy', 'fa-solid fa-ellipsis', 'fa-solid fa-ellipsis-vertical', 'fa-brands fa-ello', 'fa-brands fa-ember', 'fa-brands fa-empire', 'fa-regular fa-envelope', 'fa-solid fa-envelope', 'fa-solid fa-envelope-circle-check', 'fa-regular fa-envelope-open', 'fa-solid fa-envelope-open', 'fa-solid fa-envelope-open-text', 'fa-solid fa-envelopes-bulk', 'fa-brands fa-envira', 'fa-solid fa-equals', 'fa-solid fa-eraser', 'fa-brands fa-erlang', 'fa-brands fa-ethereum', 'fa-solid fa-ethernet', 'fa-brands fa-etsy', 'fa-solid fa-euro-sign', 'fa-brands fa-evernote', 'fa-solid fa-exclamation', 'fa-solid fa-expand', 'fa-brands fa-expeditedssl', 'fa-solid fa-explosion', 'fa-regular fa-eye', 'fa-solid fa-eye', 'fa-solid fa-eye-dropper', 'fa-solid fa-eye-low-vision', 'fa-regular fa-eye-slash', 'fa-solid fa-eye-slash', 'fa-solid fa-f', 'fa-regular fa-face-angry', 'fa-solid fa-face-angry', 'fa-regular fa-face-dizzy', 'fa-solid fa-face-dizzy', 'fa-regular fa-face-flushed', 'fa-solid fa-face-flushed', 'fa-regular fa-face-frown', 'fa-solid fa-face-frown', 'fa-regular fa-face-frown-open', 'fa-solid fa-face-frown-open', 'fa-regular fa-face-grimace', 'fa-solid fa-face-grimace', 'fa-regular fa-face-grin', 'fa-solid fa-face-grin', 'fa-regular fa-face-grin-beam', 'fa-solid fa-face-grin-beam', 'fa-regular fa-face-grin-beam-sweat', 'fa-solid fa-face-grin-beam-sweat', 'fa-regular fa-face-grin-hearts', 'fa-solid fa-face-grin-hearts', 'fa-regular fa-face-grin-squint', 'fa-solid fa-face-grin-squint', 'fa-regular fa-face-grin-squint-tears', 'fa-solid fa-face-grin-squint-tears', 'fa-regular fa-face-grin-stars', 'fa-solid fa-face-grin-stars', 'fa-regular fa-face-grin-tears', 'fa-solid fa-face-grin-tears', 'fa-regular fa-face-grin-tongue', 'fa-solid fa-face-grin-tongue', 'fa-regular fa-face-grin-tongue-squint', 'fa-solid fa-face-grin-tongue-squint', 'fa-regular fa-face-grin-tongue-wink', 'fa-solid fa-face-grin-tongue-wink', 'fa-regular fa-face-grin-wide', 'fa-solid fa-face-grin-wide', 'fa-regular fa-face-grin-wink', 'fa-solid fa-face-grin-wink', 'fa-regular fa-face-kiss', 'fa-solid fa-face-kiss', 'fa-regular fa-face-kiss-beam', 'fa-solid fa-face-kiss-beam', 'fa-regular fa-face-kiss-wink-heart', 'fa-solid fa-face-kiss-wink-heart', 'fa-regular fa-face-laugh', 'fa-solid fa-face-laugh', 'fa-regular fa-face-laugh-beam', 'fa-solid fa-face-laugh-beam', 'fa-regular fa-face-laugh-squint', 'fa-solid fa-face-laugh-squint', 'fa-regular fa-face-laugh-wink', 'fa-solid fa-face-laugh-wink', 'fa-regular fa-face-meh', 'fa-solid fa-face-meh', 'fa-regular fa-face-meh-blank', 'fa-solid fa-face-meh-blank', 'fa-regular fa-face-rolling-eyes', 'fa-solid fa-face-rolling-eyes', 'fa-regular fa-face-sad-cry', 'fa-solid fa-face-sad-cry', 'fa-regular fa-face-sad-tear', 'fa-solid fa-face-sad-tear', 'fa-regular fa-face-smile', 'fa-solid fa-face-smile', 'fa-regular fa-face-smile-beam', 'fa-solid fa-face-smile-beam', 'fa-regular fa-face-smile-wink', 'fa-solid fa-face-smile-wink', 'fa-regular fa-face-surprise', 'fa-solid fa-face-surprise', 'fa-regular fa-face-tired', 'fa-solid fa-face-tired', 'fa-brands fa-facebook', 'fa-brands fa-facebook-f', 'fa-brands fa-facebook-messenger', 'fa-solid fa-fan', 'fa-brands fa-fantasy-flight-games', 'fa-solid fa-faucet', 'fa-solid fa-faucet-drip', 'fa-solid fa-fax', 'fa-solid fa-feather', 'fa-solid fa-feather-pointed', 'fa-brands fa-fedex', 'fa-brands fa-fedora', 'fa-solid fa-ferry', 'fa-brands fa-figma', 'fa-regular fa-file', 'fa-solid fa-file', 'fa-solid fa-file-arrow-down', 'fa-solid fa-file-arrow-up', 'fa-regular fa-file-audio', 'fa-solid fa-file-audio', 'fa-solid fa-file-circle-check', 'fa-solid fa-file-circle-exclamation', 'fa-solid fa-file-circle-minus', 'fa-solid fa-file-circle-plus', 'fa-solid fa-file-circle-question', 'fa-solid fa-file-circle-xmark', 'fa-regular fa-file-code', 'fa-solid fa-file-code', 'fa-solid fa-file-contract', 'fa-solid fa-file-csv', 'fa-regular fa-file-excel', 'fa-solid fa-file-excel', 'fa-solid fa-file-export', 'fa-solid fa-file-fragment', 'fa-solid fa-file-half-dashed', 'fa-regular fa-file-image', 'fa-solid fa-file-image', 'fa-solid fa-file-import', 'fa-solid fa-file-invoice', 'fa-solid fa-file-invoice-dollar', 'fa-regular fa-file-lines', 'fa-solid fa-file-lines', 'fa-solid fa-file-medical', 'fa-regular fa-file-pdf', 'fa-solid fa-file-pdf', 'fa-solid fa-file-pen', 'fa-regular fa-file-powerpoint', 'fa-solid fa-file-powerpoint', 'fa-solid fa-file-prescription', 'fa-solid fa-file-shield', 'fa-solid fa-file-signature', 'fa-regular fa-file-video', 'fa-solid fa-file-video', 'fa-solid fa-file-waveform', 'fa-regular fa-file-word', 'fa-solid fa-file-word', 'fa-regular fa-file-zipper', 'fa-solid fa-file-zipper', 'fa-brands fa-files-pinwheel', 'fa-solid fa-fill', 'fa-solid fa-fill-drip', 'fa-solid fa-film', 'fa-solid fa-filter', 'fa-solid fa-filter-circle-dollar', 'fa-solid fa-filter-circle-xmark', 'fa-solid fa-fingerprint', 'fa-solid fa-fire', 'fa-solid fa-fire-burner', 'fa-solid fa-fire-extinguisher', 'fa-solid fa-fire-flame-curved', 'fa-solid fa-fire-flame-simple', 'fa-brands fa-firefox', 'fa-brands fa-firefox-browser', 'fa-brands fa-first-order', 'fa-brands fa-first-order-alt', 'fa-brands fa-firstdraft', 'fa-solid fa-fish', 'fa-solid fa-fish-fins', 'fa-regular fa-flag', 'fa-solid fa-flag', 'fa-solid fa-flag-checkered', 'fa-solid fa-flag-usa', 'fa-solid fa-flask', 'fa-solid fa-flask-vial', 'fa-brands fa-flickr', 'fa-brands fa-flipboard', 'fa-regular fa-floppy-disk', 'fa-solid fa-floppy-disk', 'fa-solid fa-florin-sign', 'fa-brands fa-flutter', 'fa-brands fa-fly', 'fa-regular fa-folder', 'fa-solid fa-folder', 'fa-regular fa-folder-closed', 'fa-solid fa-folder-closed', 'fa-solid fa-folder-minus', 'fa-regular fa-folder-open', 'fa-solid fa-folder-open', 'fa-solid fa-folder-plus', 'fa-solid fa-folder-tree', 'fa-solid fa-font', 'fa-brands fa-font-awesome', 'fa-regular fa-font-awesome', 'fa-solid fa-font-awesome', 'fa-brands fa-fonticons', 'fa-brands fa-fonticons-fi', 'fa-solid fa-football', 'fa-brands fa-fort-awesome', 'fa-brands fa-fort-awesome-alt', 'fa-brands fa-forumbee', 'fa-solid fa-forward', 'fa-solid fa-forward-fast', 'fa-solid fa-forward-step', 'fa-brands fa-foursquare', 'fa-solid fa-franc-sign', 'fa-brands fa-free-code-camp', 'fa-brands fa-freebsd', 'fa-solid fa-frog', 'fa-brands fa-fulcrum', 'fa-regular fa-futbol', 'fa-solid fa-futbol', 'fa-solid fa-g', 'fa-brands fa-galactic-republic', 'fa-brands fa-galactic-senate', 'fa-solid fa-gamepad', 'fa-solid fa-gas-pump', 'fa-solid fa-gauge', 'fa-solid fa-gauge-high', 'fa-solid fa-gauge-simple', 'fa-solid fa-gauge-simple-high', 'fa-solid fa-gavel', 'fa-solid fa-gear', 'fa-solid fa-gears', 'fa-regular fa-gem', 'fa-solid fa-gem', 'fa-solid fa-genderless', 'fa-brands fa-get-pocket', 'fa-brands fa-gg', 'fa-brands fa-gg-circle', 'fa-solid fa-ghost', 'fa-solid fa-gift', 'fa-solid fa-gifts', 'fa-brands fa-git', 'fa-brands fa-git-alt', 'fa-brands fa-github', 'fa-brands fa-github-alt', 'fa-brands fa-gitkraken', 'fa-brands fa-gitlab', 'fa-brands fa-gitter', 'fa-solid fa-glass-water', 'fa-solid fa-glass-water-droplet', 'fa-solid fa-glasses', 'fa-brands fa-glide', 'fa-brands fa-glide-g', 'fa-solid fa-globe', 'fa-brands fa-gofore', 'fa-brands fa-golang', 'fa-solid fa-golf-ball-tee', 'fa-brands fa-goodreads', 'fa-brands fa-goodreads-g', 'fa-brands fa-google', 'fa-brands fa-google-drive', 'fa-brands fa-google-pay', 'fa-brands fa-google-play', 'fa-brands fa-google-plus', 'fa-brands fa-google-plus-g', 'fa-brands fa-google-scholar', 'fa-brands fa-google-wallet', 'fa-solid fa-gopuram', 'fa-solid fa-graduation-cap', 'fa-brands fa-gratipay', 'fa-brands fa-grav', 'fa-solid fa-greater-than', 'fa-solid fa-greater-than-equal', 'fa-solid fa-grip', 'fa-solid fa-grip-lines', 'fa-solid fa-grip-lines-vertical', 'fa-solid fa-grip-vertical', 'fa-brands fa-gripfire', 'fa-solid fa-group-arrows-rotate', 'fa-brands fa-grunt', 'fa-solid fa-guarani-sign', 'fa-brands fa-guilded', 'fa-solid fa-guitar', 'fa-brands fa-gulp', 'fa-solid fa-gun', 'fa-solid fa-h', 'fa-brands fa-hacker-news', 'fa-brands fa-hackerrank', 'fa-solid fa-hammer', 'fa-solid fa-hamsa', 'fa-regular fa-hand', 'fa-solid fa-hand', 'fa-regular fa-hand-back-fist', 'fa-solid fa-hand-back-fist', 'fa-solid fa-hand-dots', 'fa-solid fa-hand-fist', 'fa-solid fa-hand-holding', 'fa-solid fa-hand-holding-dollar', 'fa-solid fa-hand-holding-droplet', 'fa-solid fa-hand-holding-hand', 'fa-solid fa-hand-holding-heart', 'fa-solid fa-hand-holding-medical', 'fa-regular fa-hand-lizard', 'fa-solid fa-hand-lizard', 'fa-solid fa-hand-middle-finger', 'fa-regular fa-hand-peace', 'fa-solid fa-hand-peace', 'fa-regular fa-hand-point-down', 'fa-solid fa-hand-point-down', 'fa-regular fa-hand-point-left', 'fa-solid fa-hand-point-left', 'fa-regular fa-hand-point-right', 'fa-solid fa-hand-point-right', 'fa-regular fa-hand-point-up', 'fa-solid fa-hand-point-up', 'fa-regular fa-hand-pointer', 'fa-solid fa-hand-pointer', 'fa-regular fa-hand-scissors', 'fa-solid fa-hand-scissors', 'fa-solid fa-hand-sparkles', 'fa-regular fa-hand-spock', 'fa-solid fa-hand-spock', 'fa-solid fa-handcuffs', 'fa-solid fa-hands', 'fa-solid fa-hands-asl-interpreting', 'fa-solid fa-hands-bound', 'fa-solid fa-hands-bubbles', 'fa-solid fa-hands-clapping', 'fa-solid fa-hands-holding', 'fa-solid fa-hands-holding-child', 'fa-solid fa-hands-holding-circle', 'fa-solid fa-hands-praying', 'fa-regular fa-handshake', 'fa-solid fa-handshake', 'fa-solid fa-handshake-angle', 'fa-solid fa-handshake-slash', 'fa-solid fa-hanukiah', 'fa-regular fa-hard-drive', 'fa-solid fa-hard-drive', 'fa-brands fa-hashnode', 'fa-solid fa-hashtag', 'fa-solid fa-hat-cowboy', 'fa-solid fa-hat-cowboy-side', 'fa-solid fa-hat-wizard', 'fa-solid fa-head-side-cough', 'fa-solid fa-head-side-cough-slash', 'fa-solid fa-head-side-mask', 'fa-solid fa-head-side-virus', 'fa-solid fa-heading', 'fa-regular fa-headphones', 'fa-solid fa-headphones', 'fa-solid fa-headset', 'fa-regular fa-heart', 'fa-solid fa-heart', 'fa-solid fa-heart-circle-bolt', 'fa-solid fa-heart-circle-check', 'fa-solid fa-heart-circle-exclamation', 'fa-solid fa-heart-circle-minus', 'fa-solid fa-heart-circle-plus', 'fa-solid fa-heart-circle-xmark', 'fa-solid fa-heart-crack', 'fa-solid fa-heart-pulse', 'fa-solid fa-helicopter', 'fa-solid fa-helicopter-symbol', 'fa-solid fa-helmet-safety', 'fa-solid fa-helmet-un', 'fa-solid fa-hexagon', 'fa-solid fa-hexagon-nodes', 'fa-solid fa-hexagon-nodes-bolt', 'fa-solid fa-highlighter', 'fa-solid fa-hill-avalanche', 'fa-solid fa-hill-rockslide', 'fa-solid fa-hippo', 'fa-brands fa-hips', 'fa-brands fa-hire-a-helper', 'fa-brands fa-hive', 'fa-solid fa-hockey-puck', 'fa-solid fa-holly-berry', 'fa-brands fa-hooli', 'fa-brands fa-hornbill', 'fa-solid fa-horse', 'fa-solid fa-horse-head', 'fa-regular fa-hospital', 'fa-solid fa-hospital', 'fa-solid fa-hospital-user', 'fa-solid fa-hot-tub-person', 'fa-solid fa-hotdog', 'fa-solid fa-hotel', 'fa-brands fa-hotjar', 'fa-regular fa-hourglass', 'fa-solid fa-hourglass', 'fa-solid fa-hourglass-end', 'fa-regular fa-hourglass-half', 'fa-solid fa-hourglass-half', 'fa-solid fa-hourglass-start', 'fa-regular fa-house', 'fa-solid fa-house', 'fa-solid fa-house-chimney', 'fa-solid fa-house-chimney-crack', 'fa-solid fa-house-chimney-medical', 'fa-solid fa-house-chimney-user', 'fa-solid fa-house-chimney-window', 'fa-solid fa-house-circle-check', 'fa-solid fa-house-circle-exclamation', 'fa-solid fa-house-circle-xmark', 'fa-solid fa-house-crack', 'fa-solid fa-house-fire', 'fa-solid fa-house-flag', 'fa-solid fa-house-flood-water', 'fa-solid fa-house-flood-water-circle-arrow-right', 'fa-solid fa-house-laptop', 'fa-solid fa-house-lock', 'fa-solid fa-house-medical', 'fa-solid fa-house-medical-circle-check', 'fa-solid fa-house-medical-circle-exclamation', 'fa-solid fa-house-medical-circle-xmark', 'fa-solid fa-house-medical-flag', 'fa-solid fa-house-signal', 'fa-solid fa-house-tsunami', 'fa-solid fa-house-user', 'fa-brands fa-houzz', 'fa-solid fa-hryvnia-sign', 'fa-brands fa-html5', 'fa-brands fa-hubspot', 'fa-solid fa-hurricane', 'fa-solid fa-i', 'fa-solid fa-i-cursor', 'fa-solid fa-ice-cream', 'fa-solid fa-icicles', 'fa-solid fa-icons', 'fa-regular fa-id-badge', 'fa-solid fa-id-badge', 'fa-regular fa-id-card', 'fa-solid fa-id-card', 'fa-solid fa-id-card-clip', 'fa-brands fa-ideal', 'fa-solid fa-igloo', 'fa-regular fa-image', 'fa-solid fa-image', 'fa-solid fa-image-portrait', 'fa-regular fa-images', 'fa-solid fa-images', 'fa-brands fa-imdb', 'fa-solid fa-inbox', 'fa-solid fa-indent', 'fa-solid fa-indian-rupee-sign', 'fa-solid fa-industry', 'fa-solid fa-infinity', 'fa-solid fa-info', 'fa-brands fa-innosoft', 'fa-brands fa-instagram', 'fa-brands fa-instalod', 'fa-brands fa-intercom', 'fa-brands fa-internet-explorer', 'fa-brands fa-invision', 'fa-brands fa-ioxhost', 'fa-solid fa-italic', 'fa-brands fa-itch-io', 'fa-brands fa-itunes', 'fa-brands fa-itunes-note', 'fa-solid fa-j', 'fa-solid fa-jar', 'fa-solid fa-jar-wheat', 'fa-brands fa-java', 'fa-solid fa-jedi', 'fa-brands fa-jedi-order', 'fa-brands fa-jenkins', 'fa-solid fa-jet-fighter', 'fa-solid fa-jet-fighter-up', 'fa-brands fa-jira', 'fa-brands fa-joget', 'fa-solid fa-joint', 'fa-brands fa-joomla', 'fa-brands fa-js', 'fa-brands fa-jsfiddle', 'fa-solid fa-jug-detergent', 'fa-brands fa-jxl', 'fa-solid fa-k', 'fa-solid fa-kaaba', 'fa-brands fa-kaggle', 'fa-brands fa-kakao-talk', 'fa-solid fa-key', 'fa-brands fa-keybase', 'fa-regular fa-keyboard', 'fa-solid fa-keyboard', 'fa-brands fa-keycdn', 'fa-solid fa-khanda', 'fa-brands fa-kickstarter', 'fa-brands fa-kickstarter-k', 'fa-solid fa-kip-sign', 'fa-solid fa-kit-medical', 'fa-solid fa-kitchen-set', 'fa-solid fa-kiwi-bird', 'fa-brands fa-korvue', 'fa-solid fa-l', 'fa-solid fa-land-mine-on', 'fa-solid fa-landmark', 'fa-solid fa-landmark-dome', 'fa-solid fa-landmark-flag', 'fa-solid fa-language', 'fa-solid fa-laptop', 'fa-solid fa-laptop-code', 'fa-solid fa-laptop-file', 'fa-solid fa-laptop-medical', 'fa-brands fa-laravel', 'fa-solid fa-lari-sign', 'fa-brands fa-lastfm', 'fa-solid fa-layer-group', 'fa-solid fa-leaf', 'fa-brands fa-leanpub', 'fa-solid fa-left-long', 'fa-solid fa-left-right', 'fa-regular fa-lemon', 'fa-solid fa-lemon', 'fa-brands fa-less', 'fa-solid fa-less-than', 'fa-solid fa-less-than-equal', 'fa-brands fa-letterboxd', 'fa-regular fa-life-ring', 'fa-solid fa-life-ring', 'fa-regular fa-lightbulb', 'fa-solid fa-lightbulb', 'fa-brands fa-line', 'fa-solid fa-lines-leaning', 'fa-solid fa-link', 'fa-solid fa-link-slash', 'fa-brands fa-linkedin', 'fa-brands fa-linkedin-in', 'fa-brands fa-linktree', 'fa-brands fa-linode', 'fa-brands fa-linux', 'fa-solid fa-lira-sign', 'fa-solid fa-list', 'fa-solid fa-list-check', 'fa-solid fa-list-ol', 'fa-solid fa-list-ul', 'fa-solid fa-litecoin-sign', 'fa-solid fa-location-arrow', 'fa-solid fa-location-crosshairs', 'fa-solid fa-location-dot', 'fa-solid fa-location-pin', 'fa-solid fa-location-pin-lock', 'fa-solid fa-lock', 'fa-solid fa-lock-open', 'fa-solid fa-locust', 'fa-brands fa-lumon', 'fa-brands fa-lumon-drop', 'fa-solid fa-lungs', 'fa-solid fa-lungs-virus', 'fa-brands fa-lyft', 'fa-solid fa-m', 'fa-brands fa-magento', 'fa-solid fa-magnet', 'fa-solid fa-magnifying-glass', 'fa-solid fa-magnifying-glass-arrow-right', 'fa-solid fa-magnifying-glass-chart', 'fa-solid fa-magnifying-glass-dollar', 'fa-solid fa-magnifying-glass-location', 'fa-solid fa-magnifying-glass-minus', 'fa-solid fa-magnifying-glass-plus', 'fa-brands fa-mailchimp', 'fa-solid fa-manat-sign', 'fa-brands fa-mandalorian', 'fa-regular fa-map', 'fa-solid fa-map', 'fa-solid fa-map-location', 'fa-solid fa-map-location-dot', 'fa-solid fa-map-pin', 'fa-brands fa-markdown', 'fa-solid fa-marker', 'fa-solid fa-mars', 'fa-solid fa-mars-and-venus', 'fa-solid fa-mars-and-venus-burst', 'fa-solid fa-mars-double', 'fa-solid fa-mars-stroke', 'fa-solid fa-mars-stroke-right', 'fa-solid fa-mars-stroke-up', 'fa-solid fa-martini-glass', 'fa-solid fa-martini-glass-citrus', 'fa-solid fa-martini-glass-empty', 'fa-solid fa-mask', 'fa-solid fa-mask-face', 'fa-solid fa-mask-ventilator', 'fa-solid fa-masks-theater', 'fa-brands fa-mastodon', 'fa-solid fa-mattress-pillow', 'fa-brands fa-maxcdn', 'fa-solid fa-maximize', 'fa-brands fa-mdb', 'fa-solid fa-medal', 'fa-brands fa-medapps', 'fa-brands fa-medium', 'fa-brands fa-medium-m', 'fa-brands fa-medrt', 'fa-brands fa-meetup', 'fa-brands fa-megaport', 'fa-solid fa-memory', 'fa-brands fa-mendeley', 'fa-solid fa-menorah', 'fa-solid fa-mercury', 'fa-regular fa-message', 'fa-solid fa-message', 'fa-brands fa-meta', 'fa-solid fa-meteor', 'fa-brands fa-microblog', 'fa-solid fa-microchip', 'fa-solid fa-microphone', 'fa-solid fa-microphone-lines', 'fa-solid fa-microphone-lines-slash', 'fa-solid fa-microphone-slash', 'fa-solid fa-microscope', 'fa-brands fa-microsoft', 'fa-solid fa-mill-sign', 'fa-solid fa-minimize', 'fa-brands fa-mintbit', 'fa-solid fa-minus', 'fa-solid fa-mitten', 'fa-brands fa-mix', 'fa-brands fa-mixcloud', 'fa-brands fa-mixer', 'fa-brands fa-mizuni', 'fa-solid fa-mobile', 'fa-solid fa-mobile-button', 'fa-solid fa-mobile-retro', 'fa-solid fa-mobile-screen', 'fa-solid fa-mobile-screen-button', 'fa-solid fa-mobile-vibrate', 'fa-brands fa-modx', 'fa-brands fa-monero', 'fa-solid fa-money-bill', 'fa-regular fa-money-bill-1', 'fa-solid fa-money-bill-1', 'fa-solid fa-money-bill-1-wave', 'fa-solid fa-money-bill-transfer', 'fa-solid fa-money-bill-trend-up', 'fa-solid fa-money-bill-wave', 'fa-solid fa-money-bill-wheat', 'fa-solid fa-money-bills', 'fa-solid fa-money-check', 'fa-solid fa-money-check-dollar', 'fa-solid fa-monument', 'fa-regular fa-moon', 'fa-solid fa-moon', 'fa-solid fa-mortar-pestle', 'fa-solid fa-mosque', 'fa-solid fa-mosquito', 'fa-solid fa-mosquito-net', 'fa-solid fa-motorcycle', 'fa-solid fa-mound', 'fa-solid fa-mountain', 'fa-solid fa-mountain-city', 'fa-solid fa-mountain-sun', 'fa-solid fa-mug-hot', 'fa-solid fa-mug-saucer', 'fa-solid fa-music', 'fa-solid fa-n', 'fa-solid fa-naira-sign', 'fa-brands fa-napster', 'fa-brands fa-neos', 'fa-solid fa-network-wired', 'fa-solid fa-neuter', 'fa-regular fa-newspaper', 'fa-solid fa-newspaper', 'fa-brands fa-nfc-directional', 'fa-brands fa-nfc-symbol', 'fa-brands fa-nimblr', 'fa-brands fa-node', 'fa-brands fa-node-js', 'fa-solid fa-non-binary', 'fa-solid fa-not-equal', 'fa-solid fa-notdef', 'fa-regular fa-note-sticky', 'fa-solid fa-note-sticky', 'fa-solid fa-notes-medical', 'fa-brands fa-notion', 'fa-brands fa-npm', 'fa-brands fa-ns8', 'fa-brands fa-nutritionix', 'fa-solid fa-o', 'fa-regular fa-object-group', 'fa-solid fa-object-group', 'fa-regular fa-object-ungroup', 'fa-solid fa-object-ungroup', 'fa-solid fa-octagon', 'fa-brands fa-octopus-deploy', 'fa-brands fa-odnoklassniki', 'fa-brands fa-odysee', 'fa-solid fa-oil-can', 'fa-solid fa-oil-well', 'fa-brands fa-old-republic', 'fa-solid fa-om', 'fa-brands fa-openai', 'fa-brands fa-opencart', 'fa-brands fa-openid', 'fa-brands fa-opensuse', 'fa-brands fa-opera', 'fa-brands fa-optin-monster', 'fa-brands fa-orcid', 'fa-brands fa-osi', 'fa-solid fa-otter', 'fa-solid fa-outdent', 'fa-solid fa-p', 'fa-brands fa-padlet', 'fa-brands fa-page4', 'fa-brands fa-pagelines', 'fa-solid fa-pager', 'fa-solid fa-paint-roller', 'fa-solid fa-paintbrush', 'fa-solid fa-palette', 'fa-brands fa-palfed', 'fa-solid fa-pallet', 'fa-brands fa-pandora', 'fa-solid fa-panorama', 'fa-regular fa-paper-plane', 'fa-solid fa-paper-plane', 'fa-solid fa-paperclip', 'fa-solid fa-parachute-box', 'fa-solid fa-paragraph', 'fa-solid fa-passport', 'fa-regular fa-paste', 'fa-solid fa-paste', 'fa-brands fa-patreon', 'fa-solid fa-pause', 'fa-solid fa-paw', 'fa-brands fa-paypal', 'fa-solid fa-peace', 'fa-solid fa-pen', 'fa-solid fa-pen-clip', 'fa-solid fa-pen-fancy', 'fa-solid fa-pen-nib', 'fa-solid fa-pen-ruler', 'fa-regular fa-pen-to-square', 'fa-solid fa-pen-to-square', 'fa-solid fa-pencil', 'fa-solid fa-pentagon', 'fa-solid fa-people-arrows', 'fa-solid fa-people-carry-box', 'fa-solid fa-people-group', 'fa-solid fa-people-line', 'fa-solid fa-people-pulling', 'fa-solid fa-people-robbery', 'fa-solid fa-people-roof', 'fa-solid fa-pepper-hot', 'fa-brands fa-perbyte', 'fa-solid fa-percent', 'fa-brands fa-periscope', 'fa-solid fa-person', 'fa-solid fa-person-arrow-down-to-line', 'fa-solid fa-person-arrow-up-from-line', 'fa-solid fa-person-biking', 'fa-solid fa-person-booth', 'fa-solid fa-person-breastfeeding', 'fa-solid fa-person-burst', 'fa-solid fa-person-cane', 'fa-solid fa-person-chalkboard', 'fa-solid fa-person-circle-check', 'fa-solid fa-person-circle-exclamation', 'fa-solid fa-person-circle-minus', 'fa-solid fa-person-circle-plus', 'fa-solid fa-person-circle-question', 'fa-solid fa-person-circle-xmark', 'fa-solid fa-person-digging', 'fa-solid fa-person-dots-from-line', 'fa-solid fa-person-dress', 'fa-solid fa-person-dress-burst', 'fa-solid fa-person-drowning', 'fa-solid fa-person-falling', 'fa-solid fa-person-falling-burst', 'fa-solid fa-person-half-dress', 'fa-solid fa-person-harassing', 'fa-solid fa-person-hiking', 'fa-solid fa-person-military-pointing', 'fa-solid fa-person-military-rifle', 'fa-solid fa-person-military-to-person', 'fa-solid fa-person-praying', 'fa-solid fa-person-pregnant', 'fa-solid fa-person-rays', 'fa-solid fa-person-rifle', 'fa-solid fa-person-running', 'fa-solid fa-person-shelter', 'fa-solid fa-person-skating', 'fa-solid fa-person-skiing', 'fa-solid fa-person-skiing-nordic', 'fa-solid fa-person-snowboarding', 'fa-solid fa-person-swimming', 'fa-solid fa-person-through-window', 'fa-solid fa-person-walking', 'fa-solid fa-person-walking-arrow-loop-left', 'fa-solid fa-person-walking-arrow-right', 'fa-solid fa-person-walking-dashed-line-arrow-right', 'fa-solid fa-person-walking-luggage', 'fa-solid fa-person-walking-with-cane', 'fa-solid fa-peseta-sign', 'fa-solid fa-peso-sign', 'fa-brands fa-phabricator', 'fa-brands fa-phoenix-framework', 'fa-brands fa-phoenix-squadron', 'fa-solid fa-phone', 'fa-solid fa-phone-flip', 'fa-solid fa-phone-slash', 'fa-solid fa-phone-volume', 'fa-solid fa-photo-film', 'fa-brands fa-php', 'fa-brands fa-pied-piper', 'fa-brands fa-pied-piper-alt', 'fa-brands fa-pied-piper-hat', 'fa-brands fa-pied-piper-pp', 'fa-brands fa-pied-piper-square', 'fa-solid fa-piggy-bank', 'fa-solid fa-pills', 'fa-brands fa-pinterest', 'fa-brands fa-pinterest-p', 'fa-brands fa-pix', 'fa-brands fa-pixelfed', 'fa-brands fa-pixiv', 'fa-solid fa-pizza-slice', 'fa-solid fa-place-of-worship', 'fa-solid fa-plane', 'fa-solid fa-plane-arrival', 'fa-solid fa-plane-circle-check', 'fa-solid fa-plane-circle-exclamation', 'fa-solid fa-plane-circle-xmark', 'fa-solid fa-plane-departure', 'fa-solid fa-plane-lock', 'fa-solid fa-plane-slash', 'fa-solid fa-plane-up', 'fa-solid fa-plant-wilt', 'fa-solid fa-plate-wheat', 'fa-solid fa-play', 'fa-brands fa-playstation', 'fa-solid fa-plug', 'fa-solid fa-plug-circle-bolt', 'fa-solid fa-plug-circle-check', 'fa-solid fa-plug-circle-exclamation', 'fa-solid fa-plug-circle-minus', 'fa-solid fa-plug-circle-plus', 'fa-solid fa-plug-circle-xmark', 'fa-solid fa-plus', 'fa-solid fa-plus-minus', 'fa-solid fa-podcast', 'fa-solid fa-poo', 'fa-solid fa-poo-storm', 'fa-solid fa-poop', 'fa-solid fa-power-off', 'fa-solid fa-prescription', 'fa-solid fa-prescription-bottle', 'fa-solid fa-prescription-bottle-medical', 'fa-solid fa-print', 'fa-brands fa-product-hunt', 'fa-solid fa-pump-medical', 'fa-solid fa-pump-soap', 'fa-brands fa-pushed', 'fa-solid fa-puzzle-piece', 'fa-brands fa-python', 'fa-solid fa-q', 'fa-brands fa-qq', 'fa-solid fa-qrcode', 'fa-solid fa-question', 'fa-brands fa-quinscape', 'fa-brands fa-quora', 'fa-solid fa-quote-left', 'fa-solid fa-quote-right', 'fa-solid fa-r', 'fa-brands fa-r-project', 'fa-solid fa-radiation', 'fa-solid fa-radio', 'fa-solid fa-rainbow', 'fa-solid fa-ranking-star', 'fa-brands fa-raspberry-pi', 'fa-brands fa-ravelry', 'fa-brands fa-react', 'fa-brands fa-reacteurope', 'fa-brands fa-readme', 'fa-brands fa-rebel', 'fa-solid fa-receipt', 'fa-solid fa-record-vinyl', 'fa-solid fa-rectangle-ad', 'fa-regular fa-rectangle-list', 'fa-solid fa-rectangle-list', 'fa-regular fa-rectangle-xmark', 'fa-solid fa-rectangle-xmark', 'fa-solid fa-recycle', 'fa-brands fa-red-river', 'fa-brands fa-reddit', 'fa-brands fa-reddit-alien', 'fa-brands fa-redhat', 'fa-regular fa-registered', 'fa-solid fa-registered', 'fa-brands fa-rendact', 'fa-brands fa-renren', 'fa-solid fa-repeat', 'fa-solid fa-reply', 'fa-solid fa-reply-all', 'fa-brands fa-replyd', 'fa-solid fa-republican', 'fa-brands fa-researchgate', 'fa-brands fa-resolving', 'fa-solid fa-restroom', 'fa-solid fa-retweet', 'fa-brands fa-rev', 'fa-solid fa-ribbon', 'fa-solid fa-right-from-bracket', 'fa-solid fa-right-left', 'fa-solid fa-right-long', 'fa-solid fa-right-to-bracket', 'fa-solid fa-ring', 'fa-solid fa-road', 'fa-solid fa-road-barrier', 'fa-solid fa-road-bridge', 'fa-solid fa-road-circle-check', 'fa-solid fa-road-circle-exclamation', 'fa-solid fa-road-circle-xmark', 'fa-solid fa-road-lock', 'fa-solid fa-road-spikes', 'fa-solid fa-robot', 'fa-solid fa-rocket', 'fa-brands fa-rocketchat', 'fa-brands fa-rockrms', 'fa-solid fa-rotate', 'fa-solid fa-rotate-left', 'fa-solid fa-rotate-right', 'fa-solid fa-route', 'fa-solid fa-rss', 'fa-solid fa-ruble-sign', 'fa-solid fa-rug', 'fa-solid fa-ruler', 'fa-solid fa-ruler-combined', 'fa-solid fa-ruler-horizontal', 'fa-solid fa-ruler-vertical', 'fa-solid fa-rupee-sign', 'fa-solid fa-rupiah-sign', 'fa-brands fa-rust', 'fa-solid fa-s', 'fa-solid fa-sack-dollar', 'fa-solid fa-sack-xmark', 'fa-brands fa-safari', 'fa-solid fa-sailboat', 'fa-brands fa-salesforce', 'fa-brands fa-sass', 'fa-solid fa-satellite', 'fa-solid fa-satellite-dish', 'fa-solid fa-scale-balanced', 'fa-solid fa-scale-unbalanced', 'fa-solid fa-scale-unbalanced-flip', 'fa-brands fa-schlix', 'fa-solid fa-school', 'fa-solid fa-school-circle-check', 'fa-solid fa-school-circle-exclamation', 'fa-solid fa-school-circle-xmark', 'fa-solid fa-school-flag', 'fa-solid fa-school-lock', 'fa-solid fa-scissors', 'fa-brands fa-screenpal', 'fa-solid fa-screwdriver', 'fa-solid fa-screwdriver-wrench', 'fa-brands fa-scribd', 'fa-solid fa-scroll', 'fa-solid fa-scroll-torah', 'fa-solid fa-sd-card', 'fa-brands fa-searchengin', 'fa-solid fa-section', 'fa-solid fa-seedling', 'fa-brands fa-sellcast', 'fa-brands fa-sellsy', 'fa-solid fa-septagon', 'fa-solid fa-server', 'fa-brands fa-servicestack', 'fa-solid fa-shapes', 'fa-solid fa-share', 'fa-regular fa-share-from-square', 'fa-solid fa-share-from-square', 'fa-solid fa-share-nodes', 'fa-solid fa-sheet-plastic', 'fa-solid fa-shekel-sign', 'fa-solid fa-shield', 'fa-solid fa-shield-cat', 'fa-solid fa-shield-dog', 'fa-solid fa-shield-halved', 'fa-solid fa-shield-heart', 'fa-solid fa-shield-virus', 'fa-solid fa-ship', 'fa-solid fa-shirt', 'fa-brands fa-shirtsinbulk', 'fa-solid fa-shoe-prints', 'fa-brands fa-shoelace', 'fa-solid fa-shop', 'fa-solid fa-shop-lock', 'fa-solid fa-shop-slash', 'fa-brands fa-shopify', 'fa-brands fa-shopware', 'fa-solid fa-shower', 'fa-solid fa-shrimp', 'fa-solid fa-shuffle', 'fa-solid fa-shuttle-space', 'fa-solid fa-sign-hanging', 'fa-solid fa-signal', 'fa-brands fa-signal-messenger', 'fa-solid fa-signature', 'fa-solid fa-signs-post', 'fa-solid fa-sim-card', 'fa-brands fa-simplybuilt', 'fa-solid fa-single-quote-left', 'fa-solid fa-single-quote-right', 'fa-solid fa-sink', 'fa-brands fa-sistrix', 'fa-solid fa-sitemap', 'fa-brands fa-sith', 'fa-brands fa-sitrox', 'fa-brands fa-sketch', 'fa-solid fa-skull', 'fa-solid fa-skull-crossbones', 'fa-brands fa-skyatlas', 'fa-brands fa-skype', 'fa-brands fa-slack', 'fa-brands fa-slack-hash', 'fa-solid fa-slash', 'fa-solid fa-sleigh', 'fa-solid fa-sliders', 'fa-brands fa-slideshare', 'fa-solid fa-smog', 'fa-solid fa-smoking', 'fa-brands fa-snapchat', 'fa-brands fa-snapchat-ghost', 'fa-regular fa-snowflake', 'fa-solid fa-snowflake', 'fa-solid fa-snowman', 'fa-solid fa-snowplow', 'fa-solid fa-soap', 'fa-solid fa-socks', 'fa-solid fa-solar-panel', 'fa-solid fa-sort', 'fa-solid fa-sort-down', 'fa-solid fa-sort-up', 'fa-brands fa-soundcloud', 'fa-brands fa-sourcetree', 'fa-solid fa-spa', 'fa-brands fa-space-awesome', 'fa-solid fa-spaghetti-monster-flying', 'fa-brands fa-speakap', 'fa-brands fa-speaker-deck', 'fa-solid fa-spell-check', 'fa-solid fa-spider', 'fa-solid fa-spinner', 'fa-solid fa-spiral', 'fa-solid fa-splotch', 'fa-solid fa-spoon', 'fa-brands fa-spotify', 'fa-solid fa-spray-can', 'fa-solid fa-spray-can-sparkles', 'fa-regular fa-square', 'fa-solid fa-square', 'fa-solid fa-square-arrow-up-right', 'fa-brands fa-square-behance', 'fa-solid fa-square-binary', 'fa-brands fa-square-bluesky', 'fa-regular fa-square-caret-down', 'fa-solid fa-square-caret-down', 'fa-regular fa-square-caret-left', 'fa-solid fa-square-caret-left', 'fa-regular fa-square-caret-right', 'fa-solid fa-square-caret-right', 'fa-regular fa-square-caret-up', 'fa-solid fa-square-caret-up', 'fa-regular fa-square-check', 'fa-solid fa-square-check', 'fa-brands fa-square-dribbble', 'fa-solid fa-square-envelope', 'fa-brands fa-square-facebook', 'fa-brands fa-square-figma', 'fa-brands fa-square-font-awesome', 'fa-brands fa-square-font-awesome-stroke', 'fa-regular fa-square-full', 'fa-solid fa-square-full', 'fa-brands fa-square-git', 'fa-brands fa-square-github', 'fa-brands fa-square-gitlab', 'fa-brands fa-square-google-plus', 'fa-solid fa-square-h', 'fa-brands fa-square-hacker-news', 'fa-brands fa-square-instagram', 'fa-brands fa-square-js', 'fa-brands fa-square-lastfm', 'fa-brands fa-square-letterboxd', 'fa-brands fa-square-linkedin', 'fa-regular fa-square-minus', 'fa-solid fa-square-minus', 'fa-solid fa-square-nfi', 'fa-brands fa-square-odnoklassniki', 'fa-solid fa-square-parking', 'fa-solid fa-square-pen', 'fa-solid fa-square-person-confined', 'fa-solid fa-square-phone', 'fa-solid fa-square-phone-flip', 'fa-brands fa-square-pied-piper', 'fa-brands fa-square-pinterest', 'fa-regular fa-square-plus', 'fa-solid fa-square-plus', 'fa-solid fa-square-poll-horizontal', 'fa-solid fa-square-poll-vertical', 'fa-brands fa-square-reddit', 'fa-solid fa-square-root-variable', 'fa-solid fa-square-rss', 'fa-solid fa-square-share-nodes', 'fa-brands fa-square-snapchat', 'fa-brands fa-square-steam', 'fa-brands fa-square-threads', 'fa-brands fa-square-tumblr', 'fa-brands fa-square-twitter', 'fa-solid fa-square-up-right', 'fa-brands fa-square-upwork', 'fa-brands fa-square-viadeo', 'fa-brands fa-square-vimeo', 'fa-solid fa-square-virus', 'fa-brands fa-square-web-awesome', 'fa-brands fa-square-web-awesome-stroke', 'fa-brands fa-square-whatsapp', 'fa-brands fa-square-x-twitter', 'fa-brands fa-square-xing', 'fa-solid fa-square-xmark', 'fa-brands fa-square-youtube', 'fa-brands fa-squarespace', 'fa-brands fa-stack-exchange', 'fa-brands fa-stack-overflow', 'fa-brands fa-stackpath', 'fa-solid fa-staff-snake', 'fa-solid fa-stairs', 'fa-solid fa-stamp', 'fa-solid fa-stapler', 'fa-regular fa-star', 'fa-solid fa-star', 'fa-solid fa-star-and-crescent', 'fa-regular fa-star-half', 'fa-solid fa-star-half', 'fa-regular fa-star-half-stroke', 'fa-solid fa-star-half-stroke', 'fa-solid fa-star-of-david', 'fa-solid fa-star-of-life', 'fa-brands fa-staylinked', 'fa-brands fa-steam', 'fa-brands fa-steam-symbol', 'fa-solid fa-sterling-sign', 'fa-solid fa-stethoscope', 'fa-brands fa-sticker-mule', 'fa-solid fa-stop', 'fa-solid fa-stopwatch', 'fa-solid fa-stopwatch-20', 'fa-solid fa-store', 'fa-solid fa-store-slash', 'fa-brands fa-strava', 'fa-solid fa-street-view', 'fa-solid fa-strikethrough', 'fa-brands fa-stripe', 'fa-brands fa-stripe-s', 'fa-solid fa-stroopwafel', 'fa-brands fa-stubber', 'fa-brands fa-studiovinari', 'fa-brands fa-stumbleupon', 'fa-brands fa-stumbleupon-circle', 'fa-solid fa-subscript', 'fa-solid fa-suitcase', 'fa-solid fa-suitcase-medical', 'fa-solid fa-suitcase-rolling', 'fa-regular fa-sun', 'fa-solid fa-sun', 'fa-solid fa-sun-plant-wilt', 'fa-brands fa-superpowers', 'fa-solid fa-superscript', 'fa-brands fa-supple', 'fa-brands fa-suse', 'fa-solid fa-swatchbook', 'fa-brands fa-swift', 'fa-brands fa-symfony', 'fa-solid fa-synagogue', 'fa-solid fa-syringe', 'fa-solid fa-t', 'fa-solid fa-table', 'fa-solid fa-table-cells', 'fa-solid fa-table-cells-column-lock', 'fa-solid fa-table-cells-large', 'fa-solid fa-table-cells-row-lock', 'fa-solid fa-table-cells-row-unlock', 'fa-solid fa-table-columns', 'fa-solid fa-table-list', 'fa-solid fa-table-tennis-paddle-ball', 'fa-solid fa-tablet', 'fa-solid fa-tablet-button', 'fa-solid fa-tablet-screen-button', 'fa-solid fa-tablets', 'fa-solid fa-tachograph-digital', 'fa-solid fa-tag', 'fa-solid fa-tags', 'fa-solid fa-tape', 'fa-solid fa-tarp', 'fa-solid fa-tarp-droplet', 'fa-solid fa-taxi', 'fa-brands fa-teamspeak', 'fa-solid fa-teeth', 'fa-solid fa-teeth-open', 'fa-brands fa-telegram', 'fa-brands fa-telegram-plane', 'fa-solid fa-temperature-arrow-down', 'fa-solid fa-temperature-arrow-up', 'fa-solid fa-temperature-empty', 'fa-solid fa-temperature-full', 'fa-solid fa-temperature-half', 'fa-solid fa-temperature-high', 'fa-solid fa-temperature-low', 'fa-solid fa-temperature-quarter', 'fa-solid fa-temperature-three-quarters', 'fa-brands fa-tencent-weibo', 'fa-solid fa-tenge-sign', 'fa-solid fa-tent', 'fa-solid fa-tent-arrow-down-to-line', 'fa-solid fa-tent-arrow-left-right', 'fa-solid fa-tent-arrow-turn-left', 'fa-solid fa-tent-arrows-down', 'fa-solid fa-tents', 'fa-solid fa-terminal', 'fa-brands fa-tex', 'fa-solid fa-text-height', 'fa-solid fa-text-slash', 'fa-solid fa-text-width', 'fa-brands fa-the-red-yeti', 'fa-brands fa-themeco', 'fa-brands fa-themeisle', 'fa-solid fa-thermometer', 'fa-brands fa-think-peaks', 'fa-brands fa-threads', 'fa-regular fa-thumbs-down', 'fa-solid fa-thumbs-down', 'fa-regular fa-thumbs-up', 'fa-solid fa-thumbs-up', 'fa-solid fa-thumbtack', 'fa-solid fa-thumbtack-slash', 'fa-solid fa-ticket', 'fa-solid fa-ticket-simple', 'fa-brands fa-tidal', 'fa-brands fa-tiktok', 'fa-solid fa-timeline', 'fa-solid fa-toggle-off', 'fa-solid fa-toggle-on', 'fa-solid fa-toilet', 'fa-solid fa-toilet-paper', 'fa-solid fa-toilet-paper-slash', 'fa-solid fa-toilet-portable', 'fa-solid fa-toilets-portable', 'fa-solid fa-toolbox', 'fa-solid fa-tooth', 'fa-solid fa-torii-gate', 'fa-solid fa-tornado', 'fa-solid fa-tower-broadcast', 'fa-solid fa-tower-cell', 'fa-solid fa-tower-observation', 'fa-solid fa-tractor', 'fa-brands fa-trade-federation', 'fa-solid fa-trademark', 'fa-solid fa-traffic-light', 'fa-solid fa-trailer', 'fa-solid fa-train', 'fa-solid fa-train-subway', 'fa-solid fa-train-tram', 'fa-solid fa-transgender', 'fa-solid fa-trash', 'fa-solid fa-trash-arrow-up', 'fa-regular fa-trash-can', 'fa-solid fa-trash-can', 'fa-solid fa-trash-can-arrow-up', 'fa-solid fa-tree', 'fa-solid fa-tree-city', 'fa-brands fa-trello', 'fa-solid fa-triangle-exclamation', 'fa-solid fa-trophy', 'fa-solid fa-trowel', 'fa-solid fa-trowel-bricks', 'fa-regular fa-truck', 'fa-solid fa-truck', 'fa-solid fa-truck-arrow-right', 'fa-solid fa-truck-droplet', 'fa-solid fa-truck-fast', 'fa-solid fa-truck-field', 'fa-solid fa-truck-field-un', 'fa-solid fa-truck-front', 'fa-solid fa-truck-medical', 'fa-solid fa-truck-monster', 'fa-solid fa-truck-moving', 'fa-solid fa-truck-pickup', 'fa-solid fa-truck-plane', 'fa-solid fa-truck-ramp-box', 'fa-solid fa-tty', 'fa-brands fa-tumblr', 'fa-solid fa-turkish-lira-sign', 'fa-solid fa-turn-down', 'fa-solid fa-turn-up', 'fa-solid fa-tv', 'fa-brands fa-twitch', 'fa-brands fa-twitter', 'fa-brands fa-typo3', 'fa-solid fa-u', 'fa-brands fa-uber', 'fa-brands fa-ubuntu', 'fa-brands fa-uikit', 'fa-brands fa-umbraco', 'fa-solid fa-umbrella', 'fa-solid fa-umbrella-beach', 'fa-brands fa-uncharted', 'fa-solid fa-underline', 'fa-brands fa-uniregistry', 'fa-brands fa-unity', 'fa-solid fa-universal-access', 'fa-solid fa-unlock', 'fa-solid fa-unlock-keyhole', 'fa-brands fa-unsplash', 'fa-brands fa-untappd', 'fa-solid fa-up-down', 'fa-solid fa-up-down-left-right', 'fa-solid fa-up-long', 'fa-solid fa-up-right-and-down-left-from-center', 'fa-solid fa-up-right-from-square', 'fa-solid fa-upload', 'fa-brands fa-ups', 'fa-brands fa-upwork', 'fa-brands fa-usb', 'fa-regular fa-user', 'fa-solid fa-user', 'fa-solid fa-user-astronaut', 'fa-solid fa-user-check', 'fa-solid fa-user-clock', 'fa-solid fa-user-doctor', 'fa-solid fa-user-gear', 'fa-solid fa-user-graduate', 'fa-solid fa-user-group', 'fa-solid fa-user-injured', 'fa-solid fa-user-lock', 'fa-solid fa-user-minus', 'fa-solid fa-user-ninja', 'fa-solid fa-user-nurse', 'fa-solid fa-user-pen', 'fa-solid fa-user-plus', 'fa-solid fa-user-secret', 'fa-solid fa-user-shield', 'fa-solid fa-user-slash', 'fa-solid fa-user-tag', 'fa-solid fa-user-tie', 'fa-solid fa-user-xmark', 'fa-solid fa-users', 'fa-solid fa-users-between-lines', 'fa-solid fa-users-gear', 'fa-solid fa-users-line', 'fa-solid fa-users-rays', 'fa-solid fa-users-rectangle', 'fa-solid fa-users-slash', 'fa-solid fa-users-viewfinder', 'fa-brands fa-usps', 'fa-brands fa-ussunnah', 'fa-solid fa-utensils', 'fa-solid fa-v', 'fa-brands fa-vaadin', 'fa-solid fa-van-shuttle', 'fa-solid fa-vault', 'fa-solid fa-venus', 'fa-solid fa-venus-double', 'fa-solid fa-venus-mars', 'fa-solid fa-vest', 'fa-solid fa-vest-patches', 'fa-brands fa-viacoin', 'fa-brands fa-viadeo', 'fa-solid fa-vial', 'fa-solid fa-vial-circle-check', 'fa-solid fa-vial-virus', 'fa-solid fa-vials', 'fa-brands fa-viber', 'fa-solid fa-video', 'fa-solid fa-video-slash', 'fa-solid fa-vihara', 'fa-brands fa-vimeo', 'fa-brands fa-vimeo-v', 'fa-brands fa-vine', 'fa-solid fa-virus', 'fa-solid fa-virus-covid', 'fa-solid fa-virus-covid-slash', 'fa-solid fa-virus-slash', 'fa-solid fa-viruses', 'fa-brands fa-vk', 'fa-brands fa-vnv', 'fa-solid fa-voicemail', 'fa-solid fa-volcano', 'fa-solid fa-volleyball', 'fa-solid fa-volume-high', 'fa-solid fa-volume-low', 'fa-solid fa-volume-off', 'fa-solid fa-volume-xmark', 'fa-solid fa-vr-cardboard', 'fa-brands fa-vsco', 'fa-brands fa-vuejs', 'fa-solid fa-w', 'fa-brands fa-w3c', 'fa-solid fa-walkie-talkie', 'fa-solid fa-wallet', 'fa-solid fa-wand-magic', 'fa-solid fa-wand-magic-sparkles', 'fa-solid fa-wand-sparkles', 'fa-solid fa-warehouse', 'fa-brands fa-watchman-monitoring', 'fa-solid fa-water', 'fa-solid fa-water-ladder', 'fa-solid fa-wave-square', 'fa-brands fa-waze', 'fa-brands fa-web-awesome', 'fa-solid fa-web-awesome', 'fa-brands fa-webflow', 'fa-brands fa-weebly', 'fa-brands fa-weibo', 'fa-solid fa-weight-hanging', 'fa-solid fa-weight-scale', 'fa-brands fa-weixin', 'fa-brands fa-whatsapp', 'fa-solid fa-wheat-awn', 'fa-solid fa-wheat-awn-circle-exclamation', 'fa-solid fa-wheelchair', 'fa-solid fa-wheelchair-move', 'fa-solid fa-whiskey-glass', 'fa-brands fa-whmcs', 'fa-solid fa-wifi', 'fa-brands fa-wikipedia-w', 'fa-solid fa-wind', 'fa-regular fa-window-maximize', 'fa-solid fa-window-maximize', 'fa-regular fa-window-minimize', 'fa-solid fa-window-minimize', 'fa-regular fa-window-restore', 'fa-solid fa-window-restore', 'fa-brands fa-windows', 'fa-solid fa-wine-bottle', 'fa-solid fa-wine-glass', 'fa-solid fa-wine-glass-empty', 'fa-brands fa-wirsindhandwerk', 'fa-brands fa-wix', 'fa-brands fa-wizards-of-the-coast', 'fa-brands fa-wodu', 'fa-brands fa-wolf-pack-battalion', 'fa-solid fa-won-sign', 'fa-brands fa-wordpress', 'fa-brands fa-wordpress-simple', 'fa-solid fa-worm', 'fa-brands fa-wpbeginner', 'fa-brands fa-wpexplorer', 'fa-brands fa-wpforms', 'fa-brands fa-wpressr', 'fa-solid fa-wrench', 'fa-brands fa-wsh', 'fa-solid fa-x', 'fa-solid fa-x-ray', 'fa-brands fa-x-twitter', 'fa-brands fa-xbox', 'fa-brands fa-xing', 'fa-solid fa-xmark', 'fa-solid fa-xmarks-lines', 'fa-solid fa-y', 'fa-brands fa-y-combinator', 'fa-brands fa-yahoo', 'fa-brands fa-yammer', 'fa-brands fa-yandex', 'fa-brands fa-yandex-international', 'fa-brands fa-yarn', 'fa-brands fa-yelp', 'fa-solid fa-yen-sign', 'fa-solid fa-yin-yang', 'fa-brands fa-yoast', 'fa-brands fa-youtube', 'fa-solid fa-z', 'fa-brands fa-zhihu']);

/***/ }),

/***/ "../bpl-tools/Components/IconLibrary/IconLibrary.js":
/*!**********************************************************!*\
  !*** ../bpl-tools/Components/IconLibrary/IconLibrary.js ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _IconLibrary_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./IconLibrary.scss */ "../bpl-tools/Components/IconLibrary/IconLibrary.scss");
/* harmony import */ var _Label_Label__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../Label/Label */ "../bpl-tools/Components/Label/Label.js");
/* harmony import */ var _Loading_Loading__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../Loading/Loading */ "../bpl-tools/Components/Loading/Loading.js");
/* harmony import */ var _utils_functions__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../utils/functions */ "../bpl-tools/utils/functions.js");
/* harmony import */ var _utils_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils/common */ "../bpl-tools/utils/common.js");
/* harmony import */ var _utils_icons__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./utils/icons */ "../bpl-tools/Components/IconLibrary/utils/icons.js");

/**
	* IconLibrary Component
	*
	* @props className (optional): '' (String)
	* @props label (optional): __('Icon Library') (String)
	* @props value (required): The selected icon (String)
	* @props onChange (optional): (Function)
	*/











// Every SVG string goes through sanitizeSVG before it is injected, bundled icons too. Each icon is
// cleaned once: the grid re-renders on every scroll and keystroke.
const safeSVGCache = new Map();
const safeSVG = svg => {
  if (!safeSVGCache.has(svg)) {
    safeSVGCache.set(svg, (0,_utils_common__WEBPACK_IMPORTED_MODULE_4__.sanitizeSVG)(svg));
  }
  return safeSVGCache.get(svg);
};
const prefix = 'bPlIconLibrary';

// The three icon sets are ~3.2MB of JSON. Importing them statically put all of
// it in the consuming plugin's main editor bundle, where it was downloaded on
// every editor page load even though the picker is only opened occasionally.
// They are fetched with import() on first open instead, so webpack emits them
// as separate chunks. Resolved once per page, then reused by every instance.
let iconSetsPromise = null;
const loadIconSets = () => {
  if (!iconSetsPromise) {
    iconSetsPromise = Promise.all([__webpack_require__.e(/*! import() | bpl-icons-fontawesome */ "bpl-icons-fontawesome").then(__webpack_require__.t.bind(__webpack_require__, /*! ./icons/font-awesome.json */ "../bpl-tools/Components/IconLibrary/icons/font-awesome.json", 19)), __webpack_require__.e(/*! import() | bpl-icons-bootstrap */ "bpl-icons-bootstrap").then(__webpack_require__.t.bind(__webpack_require__, /*! ./icons/bootstrap.json */ "../bpl-tools/Components/IconLibrary/icons/bootstrap.json", 19)), __webpack_require__.e(/*! import() | bpl-icons-lucid */ "bpl-icons-lucid").then(__webpack_require__.t.bind(__webpack_require__, /*! ./icons/lucidicons.json */ "../bpl-tools/Components/IconLibrary/icons/lucidicons.json", 19))]).then(([fontAwesome, bootstrap, lucid]) => ({
      fontawesome: fontAwesome.default || fontAwesome,
      bootstrap: bootstrap.default || bootstrap,
      lucid: lucid.default || lucid
    })).catch(err => {
      // Let a failed load be retried the next time the modal is opened.
      iconSetsPromise = null;
      throw err;
    });
  }
  return iconSetsPromise;
};
const IconLibrary = ({
  className = '',
  label = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Icon Library', "services-section"),
  value,
  onChange = () => {}
}) => {
  const [isOpen, setIsOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [iconLibrary, setIconLibrary] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('all');
  const [searchQuery, setSearchQuery] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [searchedIcons, setSearchedIcons] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({});
  const [selectIcon, setSelectIcon] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(value || '');
  const [currentPage, setCurrentPage] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(1);
  const [iconSets, setIconSets] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [loadError, setLoadError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const iconRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const containerRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const sentinelRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const items = [{
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('All Icons', "services-section"),
    value: 'all'
  }, {
    label: 'Font Awesome',
    value: 'fontawesome'
  }, {
    label: 'Bootstrap',
    value: 'bootstrap'
  }, {
    label: 'Lucid Icons',
    value: 'lucid'
  }];
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!isOpen || iconSets) {
      return;
    }
    let cancelled = false;
    setLoadError(false);
    loadIconSets().then(sets => {
      if (!cancelled) {
        setIconSets(sets);
      }
    }).catch(() => {
      if (!cancelled) {
        setLoadError(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [isOpen]);
  const library = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => iconSets ? {
    fontawesome: {
      label: 'Font Awesome',
      styles: ['regular', 'solid', 'brands'],
      icons: iconSets.fontawesome
    },
    bootstrap: {
      label: 'Bootstrap',
      styles: ['regular', 'fill'],
      icons: iconSets.bootstrap
    },
    lucid: {
      label: 'Lucid Icons',
      styles: ['regular'],
      icons: iconSets.lucid
    }
  } : {}, [iconSets]);
  const icons = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    if (!iconSets) {
      return {
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('All Icons', "services-section"),
        icons: []
      };
    }
    return iconLibrary !== 'all' ? library[iconLibrary] : {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('All Icons', "services-section"),
      icons: [...iconSets.fontawesome, ...iconSets.bootstrap, ...iconSets.lucid]
    };
  }, [iconSets, iconLibrary, library]);
  const handleSearch = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => (0,_utils_functions__WEBPACK_IMPORTED_MODULE_5__.debounce)((sq, allIcons) => {
    const query = (sq || '').trim().toLowerCase();
    if (!query) {
      setSearchedIcons({
        icons: allIcons
      });
      return;
    }
    const filteredIcons = allIcons.filter(icon => {
      const iconLabel = icon.label ? icon.label.toLowerCase() : '';
      const terms = icon.terms ? icon.terms.map(term => term.toLowerCase()) : [];
      return terms.some(term => term.includes(query)) || iconLabel.includes(query);
    });
    setSearchedIcons({
      icons: filteredIcons
    });
  }, 300), []);
  const handleInputChange = e => {
    const sq = e.target.value;
    setSearchQuery(sq);
    setCurrentPage(1);
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
    handleSearch(sq, icons.icons || []);
  };
  const handleCategoryChange = val => {
    setIconLibrary(val);
    setSearchQuery('');
    setCurrentPage(1);
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
  };
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    setSearchedIcons({
      icons: icons.icons
    });
    setCurrentPage(1);
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
  }, [iconLibrary, iconSets]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    setSelectIcon(value);
  }, [isOpen]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const handle = e => {
      if (!iconRef?.current?.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handle);
    return () => {
      document.removeEventListener('mousedown', handle);
    };
  }, [isOpen, iconRef?.current]);
  const totalIcons = searchedIcons?.icons?.length || 0;
  const hasMore = currentPage * 100 < totalIcons;
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const sentinel = sentinelRef.current;
    const container = containerRef.current;
    if (!sentinel || !container || !isOpen || !hasMore) {
      return undefined;
    }
    const observer = new IntersectionObserver(entries => {
      if (entries[0]?.isIntersecting) {
        setCurrentPage(prev => prev + 1);
      }
    }, {
      root: container,
      rootMargin: '150px',
      threshold: 0
    });
    observer.observe(sentinel);
    return () => {
      observer.disconnect();
    };
  }, [isOpen, hasMore, currentPage, searchedIcons]);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: prefix
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
    className: className
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_6__["default"], {
    className: ""
  }, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Flex, {
    align: "center",
    gap: 4,
    justify: "right"
  }, value && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "panel-icon",
    dangerouslySetInnerHTML: {
      __html: (0,_utils_common__WEBPACK_IMPORTED_MODULE_4__.sanitizeSVG)(value)
    }
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
    variant: "primary",
    onClick: () => setIsOpen(true),
    icon: "edit"
  }), value && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
    className: `${prefix}-removeIconBtn`,
    variant: "tertiary",
    onClick: () => onChange(''),
    icon: "trash"
  }))), isOpen && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${prefix}ModalWrapper ${isOpen ? 'isOpen' : ''}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    ref: iconRef,
    className: `${prefix}Modal`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${prefix}Header`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${prefix}HeaderLogo`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_utils_icons__WEBPACK_IMPORTED_MODULE_7__.LogoSmall, null), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("h3", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Icon Library', "services-section"))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${prefix}HeaderClose`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_utils_icons__WEBPACK_IMPORTED_MODULE_7__.XMarkIcon, {
    onClick: () => setIsOpen(false)
  }))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${prefix}Body`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${prefix}Sidebar`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("ul", {
    className: `${prefix}SidebarMenu`
  }, items.map((item, i) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("li", {
    key: i,
    className: `${item.value === iconLibrary ? 'active' : ''}`,
    onClick: () => handleCategoryChange(item.value)
  }, item.label)))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${prefix}Main`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${prefix}Search`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    value: searchQuery,
    onChange: handleInputChange,
    type: "text",
    className: `${prefix}SearchInput`,
    placeholder: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Filter by name...', "services-section"),
    disabled: !iconSets
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_utils_icons__WEBPACK_IMPORTED_MODULE_7__.MagnifyingGlass, {
    className: `${prefix}SearchIcon`
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${prefix}IconsWrapper`
  }, loadError && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", {
    className: `${prefix}LoadError`
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Could not load the icons. Please close and reopen the library to try again.', "services-section")), !iconSets && !loadError && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${prefix}-loadingWrapper`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Loading_Loading__WEBPACK_IMPORTED_MODULE_8__["default"], {
    text: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Loading icons...', "services-section"),
    orientation: "vertical"
  })), iconSets && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    ref: containerRef,
    className: `${prefix}Icons`
  }, searchedIcons?.icons?.length === 0 && searchQuery && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", {
    className: `${prefix}NoResults`
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('No icons found matching your search.', "services-section")), searchedIcons?.icons?.slice(0, currentPage * 100).map((icon, iconIdx) => {
    const svgIcons = icon.svg || {};
    return Object.keys(svgIcons).map(key => {
      const svgContent = svgIcons[key];
      const isSelected = selectIcon === svgContent;
      return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
        key: `${icon.label}-${key}-${iconIdx}`,
        onClick: () => setSelectIcon(svgContent),
        className: `${prefix}Icon ${isSelected ? 'isActive' : ''} `
      }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
        dangerouslySetInnerHTML: {
          __html: safeSVG(svgContent)
        }
      }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
        className: `${prefix}IconLabel`,
        title: icon.label
      }, icon.label));
    });
  }), hasMore && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    ref: sentinelRef,
    className: `${prefix}Sentinel`
  }))))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${prefix}Footer`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    className: `${prefix}FooterInsert`,
    onClick: () => {
      onChange(selectIcon);
      setIsOpen(false);
    }
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Insert', "services-section"))))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (IconLibrary);

/***/ }),

/***/ "../bpl-tools/Components/IconLibrary/IconLibrary.scss":
/*!************************************************************!*\
  !*** ../bpl-tools/Components/IconLibrary/IconLibrary.scss ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/IconLibrary/utils/icons.js":
/*!**********************************************************!*\
  !*** ../bpl-tools/Components/IconLibrary/utils/icons.js ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LogoSmall: () => (/* binding */ LogoSmall),
/* harmony export */   MagnifyingGlass: () => (/* binding */ MagnifyingGlass),
/* harmony export */   XMarkIcon: () => (/* binding */ XMarkIcon)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_data__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../utils/data */ "../bpl-tools/utils/data.js");


const LogoSmall = props => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 512 512",
  ...props
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  fill: _utils_data__WEBPACK_IMPORTED_MODULE_1__.primaryColor,
  d: "m470 163.9c-0.1 35.6-15.8 68-40.5 91.2-24.1 23-57 37.2-92 37.2h-15.4c-38.6 0-69.9 31.3-69.9 69.9v115.2h-89.4c-10.8 0-19.4-8.8-19.4-19.5v-143.8c0-8.7-4.9-17.3-13-20.5-8.3-3.3-16.9-0.9-22.3 4.3-0.2 0.3-0.4 0.4-0.6 0.6-11.3 12.3-27.4 19.9-45.3 19.9-36.8 0-66-31.9-61.8-69.4 3.3-28.9 27.3-52 56.2-54.6 20.2-1.7 38.7 6.2 51.2 19.7 4.8 4.8 12.1 7.3 19.6 5.5 9.6-2.2 16.1-11.3 16.1-21.3v-144c0-10.8 8.7-19.4 19.4-19.4h63.3c11.1 0 21.2 8.1 22.1 19.1 0.4 6.5-1.9 12.4-6 16.5-12.3 11.4-20.1 27.6-20.1 45.6 0 34.4 27.9 62.1 62.2 62.1 34.4 0 62.1-27.7 62.1-62.1 0-18-7.6-34.1-19.8-45.4-0.2-0.2-0.3-0.4-0.6-0.6-4.7-4.9-7-12.2-5-19.7 2.4-9.6 11.8-15.7 21.7-15.6 34.9 0.5 66.5 14.7 89.4 37.6 23.4 23.5 37.9 55.7 37.8 91.5z"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  fill: _utils_data__WEBPACK_IMPORTED_MODULE_1__.secondaryColor,
  d: "m470 348.7c0 71.1-57.6 128.7-128.7 128.7h-89.1v-115.2c0-38.6 31.3-69.9 69.9-69.9h15.4c35 0 67.9-14.2 92-37.2 0.9 0.8 1.9 1.7 2.7 2.7 23.4 23.2 37.8 55.4 37.8 90.9z"
}));
const MagnifyingGlass = props => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  height: 20,
  viewBox: "0 0 512 512",
  ...props
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"
}));
const XMarkIcon = props => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  height: 20,
  viewBox: "0 0 20 20",
  fill: "currentColor",
  stroke: "currentColor",
  ...props
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z"
}));

/***/ }),

/***/ "../bpl-tools/Components/ItemsPanel/ItemsPanel.js":
/*!********************************************************!*\
  !*** ../bpl-tools/Components/ItemsPanel/ItemsPanel.js ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _utils_icons__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils/icons */ "../bpl-tools/utils/icons.js");
/* harmony import */ var _Sortable__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Sortable */ "../bpl-tools/Components/ItemsPanel/Sortable.js");

/**
	* ItemsPanel Component
	*
	* @props value (optional): Array of items (used when attributes is not provided) (Array)
	* @props onChange (optional): (Function)
	* @props attributes (optional): Block attributes (Object)
	* @props setAttributes (optional): (Function)
	* @props clientId (optional): The block client ID (String)
	* @props arrKey (optional): Attribute key holding the items array (String)
	* @props newItem (optional): Template for a new item (Object)
	* @props ItemSettings (optional): Component to render each item's settings (Component)
	* @props itemLabel (optional): 'Item' (String)
	* @props activeIndex (optional): Currently active item index (Number)
	* @props setActiveIndex (optional): (Function)
	* @props design (optional): 'single' | 'all' (String)
	* @props title (optional): '' (String)
	* @props premiumProps (optional): Props for premium features (Object)
	* @props minItem (optional): 1 (Number)
	* @props handleCopy (optional): (Function)
	* @props handleDelete (optional): (Function)
	* @props handleAdd (optional): (Function)
	*/





const ItemsPanel = properties => {
  const {
    value,
    onChange,
    attributes,
    setAttributes,
    clientId,
    arrKey,
    newItem,
    ItemSettings,
    itemLabel = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Item', "services-section"),
    activeIndex,
    setActiveIndex,
    design = 'single',
    title = '',
    premiumProps,
    minItem = 1,
    handleCopy,
    handleDelete,
    handleAdd,
    ...restProps
  } = properties;
  const items = attributes ? attributes[arrKey] : value;
  const addNewItem = () => {
    const newValue = [...items, newItem];
    if (typeof handleAdd === 'function') {
      handleAdd(newValue);
      return;
    }
    attributes ? setAttributes({
      [arrKey]: newValue
    }) : onChange(newValue);
    setActiveIndex && setActiveIndex(items.length);
  };
  const duplicateItem = (e, index) => {
    e.preventDefault();
    if (typeof handleCopy === 'function') {
      handleCopy(index);
      return;
    }
    const newValue = [...items.slice(0, index), {
      ...items[index]
    }, ...items.slice(index)];
    attributes ? setAttributes({
      [arrKey]: newValue
    }) : onChange(newValue);
    setActiveIndex && setActiveIndex(index + 1);
  };
  const removeItem = (e, index) => {
    e.preventDefault();
    if (typeof handleDelete === 'function') {
      handleDelete(index);
      return;
    }
    const newValue = [...items.slice(0, index), ...items.slice(index + 1)];
    attributes ? setAttributes({
      [arrKey]: newValue
    }) : onChange(newValue);
    setActiveIndex && setActiveIndex(0 === index ? 0 : index - 1);
  };
  const props = {
    value,
    onChange,
    attributes,
    setAttributes,
    clientId,
    arrKey,
    ItemSettings,
    removeItem,
    duplicateItem,
    itemLabel,
    activeIndex,
    setActiveIndex,
    premiumProps,
    title,
    minItem,
    ...restProps
  };
  const itemProps = {
    value,
    onChange,
    attributes,
    setAttributes,
    clientId,
    arrKey,
    setActiveIndex,
    premiumProps
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, 'single' === design && undefined !== activeIndex && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("h3", {
    className: "bplItemTitle"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.sprintf)(/* translators: 1: Item label, e.g. Card. 2: Item number. */(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('%1$s %2$d:', "services-section"), itemLabel, activeIndex + 1)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(ItemSettings, {
    ...itemProps,
    index: activeIndex
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(ItemAction, {
    items: items,
    index: activeIndex,
    duplicateItem: duplicateItem,
    removeItem: removeItem
  })), 'all' === design && items.map((item, index) => {
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.PanelBody, {
      key: index,
      className: "bPlPanelBody itemPanelBody",
      title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.sprintf)(/* translators: 1: Item label, e.g. Card. 2: Item number. */(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('%1$s %2$d:', "services-section"), itemLabel, index + 1),
      initialOpen: activeIndex ? activeIndex === index ? true : false : 0 !== index ? false : true
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(ItemSettings, {
      ...itemProps,
      index: index
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(ItemAction, {
      items: items,
      index: index,
      duplicateItem: duplicateItem,
      removeItem: removeItem
    }));
  }), 'sortable' === design && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Sortable__WEBPACK_IMPORTED_MODULE_3__["default"], {
    ...props
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Flex, {
    justify: "center",
    className: "addItem mt15"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
    variant: "primary",
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.sprintf)(/* translators: %s: Item label, e.g. Slide. */(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Add New %s', "services-section"), itemLabel),
    onClick: addNewItem
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Dashicon, {
    icon: "plus"
  }), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.sprintf)(/* translators: %s: Item label, e.g. Slide. */(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Add New %s', "services-section"), itemLabel))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (ItemsPanel);
const ItemAction = ({
  items,
  index,
  duplicateItem,
  removeItem
}) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.PanelRow, {
  className: "itemAction mt20 mb15"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
  className: "duplicateItem",
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Duplicate', "services-section"),
  onClick: e => duplicateItem(e, index)
}, _utils_icons__WEBPACK_IMPORTED_MODULE_4__.copyIcon, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Duplicate', "services-section")), 1 < items?.length && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
  className: "removeItem",
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Remove', "services-section"),
  onClick: e => removeItem(e, index)
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Dashicon, {
  icon: "no"
}), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Remove', "services-section")));

/***/ }),

/***/ "../bpl-tools/Components/ItemsPanel/Sortable.js":
/*!******************************************************!*\
  !*** ../bpl-tools/Components/ItemsPanel/Sortable.js ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _dnd_kit_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @dnd-kit/core */ "../bpl-tools/node_modules/@dnd-kit/core/dist/core.esm.js");
/* harmony import */ var _dnd_kit_sortable__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @dnd-kit/sortable */ "../bpl-tools/node_modules/@dnd-kit/sortable/dist/sortable.esm.js");
/* harmony import */ var _dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @dnd-kit/utilities */ "../bpl-tools/node_modules/@dnd-kit/utilities/dist/utilities.esm.js");
/* harmony import */ var _dnd_kit_modifiers__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @dnd-kit/modifiers */ "../bpl-tools/node_modules/@dnd-kit/modifiers/dist/modifiers.esm.js");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _utils_icons__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../utils/icons */ "../bpl-tools/utils/icons.js");
/* harmony import */ var _Sortable_scss__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./Sortable.scss */ "../bpl-tools/Components/ItemsPanel/Sortable.scss");

/**
	* Sortable Component
	*
	* @props value (optional): Array of items used when attributes is not provided (Array)
	* @props onChange (optional): Change handler used when attributes is not provided (Function)
	* @props attributes (optional): Block attributes object holding the items array (Object)
	* @props setAttributes (optional): Block attributes setter used with attributes (Function)
	* @props arrKey (optional): Key of the items array within attributes (String)
	* @props activeIndex (optional): Initially active item index (Number)
	*/

// import { useEffect, useState } from 'react';
// import { SortableContainer, SortableElement, SortableHandle, arrayMove } from 'react-sortable-hoc';

// import { closeIcon, copyIcon, gripIcon } from '../../utils/icons';
// import './Sortable.scss';

// const DragHandle = SortableHandle(() => <div className='gripIcon'>{gripIcon}</div>);

// const SortableItem = SortableElement(({ sortIndex: index, removeItem, duplicateItem, ItemSettings, active, setActive, itemLabel, minItem, title, ...props }) => {
// 	const { value, attributes, arrKey, setActiveIndex } = props;
// 	const items = attributes ? attributes[arrKey] : value;
// 	const itemTitle = items?.[index]?.[title] || '';

// 	return <div key={index} className='bPlSortablePanelItem'>
// 		<div className='itemsPanelHeader mt10'>
// 			<DragHandle />

// 			<div className='panel-header-title'>
// 				<div className='repeater-panel-title' onClick={() => {
// 					setActive(active === index ? null : index)
// 					setActiveIndex && setActiveIndex(index);
// 				}}>
// 					{title ? itemTitle : itemLabel + ' ' + (index + 1)}
// 				</div>

// 				<div className='itemAction'>
// 					<div onClick={e => duplicateItem(e, index)}>{copyIcon}</div>

// 					{items.length > Number(minItem) && <div onClick={e => removeItem(e, index)}>{closeIcon}</div>}
// 				</div>
// 			</div>
// 		</div>

// 		<div className={`itemsPanelBody ${active === index ? '' : 'hidden'}`}>
// 			<ItemSettings {...props} index={index} />
// 		</div>
// 	</div>
// });

// const SortableList = SortableContainer((props) => {
// 	const { value, attributes, arrKey } = props;
// 	const items = attributes ? attributes[arrKey] : value;

// 	return <div className='bPlItemsPanel'>
// 		{items.map((_, index) => <SortableItem key={index} index={index} sortIndex={index}	{...props} />)}
// 	</div>
// });

// const Sortable = (props) => {
// 	const { value, onChange, attributes, setAttributes, arrKey, activeIndex } = props;
// 	const items = attributes ? attributes[arrKey] : value;

// 	const [active, setActive] = useState(activeIndex || 0);
// 	const onSortEnd = ({ oldIndex, newIndex }) => {
// 		const newValue = arrayMove(items, oldIndex, newIndex);

// 		attributes ? setAttributes({ [arrKey]: newValue }) : onChange(newValue);
// 	};

// 	useEffect(() => {
// 		setActive(activeIndex || 0);
// 	}, [activeIndex]);

// 	const sortProps = {
// 		...props,
// 		active,
// 		setActive,
// 		onSortEnd
// 	}

// 	return <SortableList useDragHandle {...sortProps} />
// };
// export default Sortable;









const DragHandle = ({
  listeners
}) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
  className: "gripIcon",
  ...listeners
}, _utils_icons__WEBPACK_IMPORTED_MODULE_7__.gripIcon);
const SortableItem = ({
  id,
  index,
  removeItem,
  duplicateItem,
  ItemSettings,
  active,
  setActive,
  itemLabel,
  minItem,
  title,
  ...props
}) => {
  const {
    value,
    attributes,
    arrKey,
    setActiveIndex
  } = props;
  const items = attributes ? attributes[arrKey] : value;
  const itemTitle = items?.[index]?.[title] || '';
  const {
    setNodeRef,
    transform,
    transition,
    listeners,
    isDragging
  } = (0,_dnd_kit_sortable__WEBPACK_IMPORTED_MODULE_2__.useSortable)({
    id
  });
  const style = {
    transform: _dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_3__.CSS.Transform.toString(transform),
    transition: isDragging ? transition : 'none'
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    ref: setNodeRef,
    style: style,
    className: "bPlSortablePanelItem"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "itemsPanelHeader mt10",
    ...listeners
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(DragHandle, {
    listeners: listeners
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "panel-header-title"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "repeater-panel-title",
    onClick: () => {
      setActive(active === index ? null : index);
      setActiveIndex?.(index);
    }
  }, title ? itemTitle : `${itemLabel} ${index + 1}`), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "itemAction"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)('Duplicate', "services-section"),
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)('Duplicate', "services-section"),
    onClick: e => duplicateItem(e, index)
  }, _utils_icons__WEBPACK_IMPORTED_MODULE_7__.copyIcon), items.length > Number(minItem) && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)('Remove', "services-section"),
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)('Remove', "services-section"),
    onClick: e => removeItem(e, index)
  }, _utils_icons__WEBPACK_IMPORTED_MODULE_7__.closeIcon)))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `itemsPanelBody ${active === index ? '' : 'hidden'}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(ItemSettings, {
    ...props,
    index: index
  })));
};
const Sortable = props => {
  const {
    value,
    onChange,
    attributes,
    setAttributes,
    arrKey,
    activeIndex
  } = props;
  const items = attributes ? attributes[arrKey] : value;
  const [active, setActive] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(activeIndex !== null && activeIndex !== void 0 ? activeIndex : 0);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => setActive(activeIndex !== null && activeIndex !== void 0 ? activeIndex : 0), [activeIndex]);
  const sensors = (0,_dnd_kit_core__WEBPACK_IMPORTED_MODULE_1__.useSensors)((0,_dnd_kit_core__WEBPACK_IMPORTED_MODULE_1__.useSensor)(_dnd_kit_core__WEBPACK_IMPORTED_MODULE_1__.PointerSensor, {
    activationConstraint: {
      distance: 6
    }
  }));
  const handleDragEnd = ({
    active,
    over
  }) => {
    if (!over || active.id === over.id) return;
    const newValue = (0,_dnd_kit_sortable__WEBPACK_IMPORTED_MODULE_2__.arrayMove)(items, active.id, over.id);
    attributes ? setAttributes({
      [arrKey]: newValue
    }) : onChange(newValue);
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_dnd_kit_core__WEBPACK_IMPORTED_MODULE_1__.DndContext, {
    sensors: sensors,
    modifiers: [_dnd_kit_modifiers__WEBPACK_IMPORTED_MODULE_4__.restrictToVerticalAxis],
    collisionDetection: _dnd_kit_core__WEBPACK_IMPORTED_MODULE_1__.closestCenter,
    onDragEnd: handleDragEnd
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_dnd_kit_sortable__WEBPACK_IMPORTED_MODULE_2__.SortableContext, {
    items: items.map((_, index) => index),
    strategy: _dnd_kit_sortable__WEBPACK_IMPORTED_MODULE_2__.verticalListSortingStrategy
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPlItemsPanel"
  }, items.map((_, index) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(SortableItem, {
    key: index,
    id: index,
    index: index,
    active: active,
    setActive: setActive,
    ...props
  })))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Sortable);

/***/ }),

/***/ "../bpl-tools/Components/ItemsPanel/Sortable.scss":
/*!********************************************************!*\
  !*** ../bpl-tools/Components/ItemsPanel/Sortable.scss ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/Label/Label.js":
/*!**********************************************!*\
  !*** ../bpl-tools/Components/Label/Label.js ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);

/**
	* Label Component
	*
	* @props className (optional): 'mt20 mb5' (String)
	* @props htmlFor (optional): The id of the associated form element (String)
	* @props children (required): Label content (Node)
	*/

const Label = props => {
  const {
    className = 'mt20 mb5',
    htmlFor,
    children
  } = props;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("label", {
    className: `bPlLabel ${className}`,
    htmlFor: htmlFor
  }, children);
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Label);

/***/ }),

/***/ "../bpl-tools/Components/Loading/Loading.js":
/*!**************************************************!*\
  !*** ../bpl-tools/Components/Loading/Loading.js ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./style.scss */ "../bpl-tools/Components/Loading/style.scss");

/**
	* Loading Component
	*
	* @props className (optional): '' (String)
	* @props text (optional): 'Loading...' (String)
	* @props orientation (optional): 'horizontal' (String)
	* @props iconSize (optional): '2rem' (String)
	* @props iconThickness (optional): '4px' (String)
	* @props textSize (optional): '18px' (String)
	*/



const Loading = ({
  className = '',
  text = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Loading...', "services-section"),
  orientation = 'horizontal',
  iconSize = '2rem',
  iconThickness = '4px',
  textSize = '18px'
}) => {
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `bPlLoading ${className}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `loadingContent ${orientation}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "loadingSpinner",
    style: {
      width: iconSize,
      height: iconSize,
      borderWidth: iconThickness
    }
  }), text && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", {
    className: "loadingText",
    style: {
      fontSize: textSize
    }
  }, text)));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Loading);

/***/ }),

/***/ "../bpl-tools/Components/Loading/style.scss":
/*!**************************************************!*\
  !*** ../bpl-tools/Components/Loading/style.scss ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/Mask/assets/shapes/blob.svg":
/*!***********************************************************!*\
  !*** ../bpl-tools/Components/Mask/assets/shapes/blob.svg ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ReactComponent: () => (/* binding */ SvgBlob),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
var _path;
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }

var SvgBlob = function SvgBlob(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    width: 121,
    height: 89
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    d: "M100.016 7.397c-9.77-6.177-26.708-11.063-35.59-3.684-7.442 6.177-2.38 15.204-9.416 21.59-10.6 9.614-28.159-5.442-41.858 2.632C.676 35.255-4.28 59.149 4.278 73.798c13.137 22.524 53.13 13.854 61.194 12.106 4.5-.993 53.495-12.265 55.469-42.705.957-14.946-9.841-28.78-20.925-35.802"
  })));
};

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMjEuMDAwMiIgaGVpZ2h0PSI4OSIgdmlld0JveD0iMCAwIDEyMS4wMDAyIDg5Ij48cGF0aCBkPSJNMTAwLjAxNiw3LjM5NzJDOTAuMjQ1MiwxLjIyLDczLjMwODQtMy42NjYzLDY0LjQyNTUsMy43MTI2LDU2Ljk4MzYsOS44OSw2Mi4wNDY5LDE4LjkxNzQsNTUuMDEsMjUuMzAzMmMtMTAuNiw5LjYxMzQtMjguMTU4OS01LjQ0MjMtNDEuODU4NCwyLjYzMThDLjY3NTcsMzUuMjU0My00LjI3OTEsNTkuMTQ4OSw0LjI3ODEsNzMuNzk3NWMxMy4xMzY5LDIyLjUyNCw1My4xMywxMy44NTQxLDYxLjE5MzYsMTIuMTA2MSw0LjUwMDctLjk5MzEsNTMuNDk1My0xMi4yNjUsNTUuNDY5My00Mi43MDQzQzEyMS44OTgsMjguMjUyOCwxMTEuMSwxNC40MTg1LDEwMC4wMTYsNy4zOTcyWiIvPjwvc3ZnPg==");

/***/ }),

/***/ "../bpl-tools/Components/Mask/assets/shapes/circle.svg":
/*!*************************************************************!*\
  !*** ../bpl-tools/Components/Mask/assets/shapes/circle.svg ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ReactComponent: () => (/* binding */ SvgCircle),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
var _circle;
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }

var SvgCircle = function SvgCircle(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    width: 89,
    height: 89
  }, props), _circle || (_circle = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("circle", {
    cx: 44.5,
    cy: 44.5,
    r: 44.5
  })));
};

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4OSIgaGVpZ2h0PSI4OSIgdmlld0JveD0iMCAwIDg5IDg5Ij48Y2lyY2xlIGN4PSI0NC41IiBjeT0iNDQuNSIgcj0iNDQuNSIvPjwvc3ZnPg==");

/***/ }),

/***/ "../bpl-tools/Components/Mask/assets/shapes/flower.svg":
/*!*************************************************************!*\
  !*** ../bpl-tools/Components/Mask/assets/shapes/flower.svg ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ReactComponent: () => (/* binding */ SvgFlower),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
var _path;
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }

var SvgFlower = function SvgFlower(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    width: 89,
    height: 89
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    d: "m76.133 44.475 6.33-6.328a22.349 22.349 0 0 0-31.613-31.6l-6.318 6.318-6.372-6.318a22.352 22.352 0 1 0-31.612 31.61l6.318 6.318-6.318 6.372a22.352 22.352 0 0 0 31.612 31.61l6.318-6.318 6.372 6.253a22.349 22.349 0 0 0 31.612-31.6Z"
  })));
};

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4OSIgaGVpZ2h0PSI4OSIgdmlld0JveD0iMCAwIDg5IDg5Ij48cGF0aCBkPSJNNzYuMTMzMiw0NC40NzUybDYuMzI4OS02LjMyODVBMjIuMzQ4NiwyMi4zNDg2LDAsMCwwLDUwLjg1LDYuNTQ3NEw0NC41MzIsMTIuODY1MSwzOC4xNiw2LjU0NzRhMjIuMzUyNCwyMi4zNTI0LDAsMSwwLTMxLjYxMiwzMS42MWw2LjMxODEsNi4zMTc3TDYuNTQ3OCw1MC44NDdhMjIuMzUyNCwyMi4zNTI0LDAsMCwwLDMxLjYxMiwzMS42MWw2LjMxODEtNi4zMTc3TDUwLjg1LDgyLjM5MjJhMjIuMzQ4NiwyMi4zNDg2LDAsMCwwLDMxLjYxMi0zMS41OTkzWiIvPjwvc3ZnPg==");

/***/ }),

/***/ "../bpl-tools/Components/Mask/assets/shapes/hexagon.svg":
/*!**************************************************************!*\
  !*** ../bpl-tools/Components/Mask/assets/shapes/hexagon.svg ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ReactComponent: () => (/* binding */ SvgHexagon),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
var _path;
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }

var SvgHexagon = function SvgHexagon(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    width: 103,
    height: 89
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    d: "M77.211 0H25.752L0 44.505 25.752 89h51.46L103 44.505ZM61.77 62.261H41.222L30.939 44.504 41.222 26.74h20.547l10.283 17.766Z"
  })));
};

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDMiIGhlaWdodD0iODkiIHZpZXdCb3g9IjAgMCAxMDMgODkiPjxwYXRoIGQ9Ik03Ny4yMTE0LDBIMjUuNzUyM0wwLDQ0LjUwNDUsMjUuNzUyMyw4OUg3Ny4yMTE0TDEwMyw0NC41MDQ1Wk02MS43NjkxLDYyLjI2MUg0MS4yMjE4TDMwLjkzOTEsNDQuNTA0NSw0MS4yMjE4LDI2LjczOUg2MS43NjkxTDcyLjA1MTksNDQuNTA0NVoiLz48L3N2Zz4=");

/***/ }),

/***/ "../bpl-tools/Components/Mask/assets/shapes/sketch.svg":
/*!*************************************************************!*\
  !*** ../bpl-tools/Components/Mask/assets/shapes/sketch.svg ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ReactComponent: () => (/* binding */ SvgSketch),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
var _path;
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }

var SvgSketch = function SvgSketch(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    width: 91.114,
    height: 89
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    d: "m82.175 37.527 1.612-1.612c.948-.949-6.37-5.931-7.05-6.378a45 45 0 0 0-5.776-3.325c-.247-.115-.602-.3-.987-.478q1.781-1.897 3.586-3.771c.949-.98-6.363-5.923-7.05-6.37a44 44 0 0 0-5.76-3.332l-.293-.147 1.396-1.542c.94-1.05-6.332-5.9-7.05-6.37a44 44 0 0 0-5.76-3.34c-.54-.247-2.314-1.265-2.847-.687q-13.458 14.993-28.08 28.891c-7.844 7.45-16.567 15.58-18.11 26.87-.115.825 1.327 1.974 1.744 2.314a41 41 0 0 0 5.314 4.057 44 44 0 0 0 5.76 3.34c.64.293 2.176 1.203 2.847.686l2.074-1.558c1.45 1.859 5.97 4.72 6.671 5.175l1.489.956a257 257 0 0 0-4.435 5.622c-.91 1.188 6.263 5.862 7.05 6.37a44 44 0 0 0 5.76 3.332c.602.278 2.23 1.234 2.846.694l9.255-8.098c.825 2.568 14.569 11.63 15.672 9.972L91.06 45.362c.632-.948-4.335-5.036-8.885-7.835"
  })));
};

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI5MS4xMTQzIiBoZWlnaHQ9Ijg4Ljk5OTkiIHZpZXdCb3g9IjAgMCA5MS4xMTQzIDg4Ljk5OTkiPjxwYXRoIGQ9Ik04Mi4xNzQ5LDM3LjUyNjZsMS42MTE5LTEuNjExOWMuOTQ4Ni0uOTQ4Ny02LjM3LTUuOTMwOS03LjA0OTItNi4zNzgyYTQ1LjE1MTYsNDUuMTUxNiwwLDAsMC01Ljc3NjYtMy4zMjQxYy0uMjQ2OC0uMTE1Ny0uNjAxNi0uMzAwOC0uOTg3Mi0uNDc4MnExLjc4MTYtMS44OTcyLDMuNTg2My0zLjc3MTNjLjk0ODYtLjk4LTYuMzYyOC01LjkyMzItNy4wNDkyLTYuMzcwNUE0NC4xNTc5LDQ0LjE1NzksMCwwLDAsNjAuNzUsMTIuMjYwNmwtLjI5My0uMTQ2NSwxLjM5NTktMS41NDI1Yy45NDA5LTEuMDQ4OS02LjMzMTktNS45LTcuMDQ5Mi02LjM3QTQ0LjIxMiw0NC4yMTIsMCwwLDAsNDkuMDQyMi44NjE2Yy0uNTQtLjI0NjctMi4zMTM3LTEuMjY0OC0yLjg0NTgtLjY4NjRRMzIuNzM4MSwxNS4xNjgyLDE4LjExNTQsMjkuMDY2Yy03Ljg0MzYsNy40NS0xNi41NjYzLDE1LjU3OTEtMTguMTA4OCwyNi44Ny0uMTE1Ny44MjUzLDEuMzI2NSwxLjk3NDQsMS43NDMsMi4zMTM4YTQwLjc5OSw0MC43OTksMCwwLDAsNS4zMTM5LDQuMDU2Nyw0NC4yMTc0LDQ0LjIxNzQsMCwwLDAsNS43NjExLDMuMzRjLjY0LjI5MzEsMi4xNzUsMS4yMDMxLDIuODQ1OS42ODY0bDIuMDc0Ny0xLjU1NzljMS40NSwxLjg1ODcsNS45Njk0LDQuNzIsNi42NzEyLDUuMTc1bDEuNDg4NS45NTY0QzI0LjQwMSw3Mi43NjQ3LDIyLjkyLDc0LjYzMTEsMjEuNDcsNzYuNTI4M2MtLjkxLDEuMTg3OCw2LjI2MjUsNS44NjE1LDcuMDQ5Miw2LjM3YTQ0LjE2MzMsNDQuMTYzMywwLDAsMCw1Ljc2MTEsMy4zMzE4Yy42MDE2LjI3NzYsMi4yMjg5LDEuMjM0LDIuODQ1OS42OTQxbDkuMjU1LTguMDk4Yy44MjUyLDIuNTY4MiwxNC41Njg3LDExLjYzLDE1LjY3MTYsOS45NzIxTDkxLjA2LDQ1LjM2MjRDOTEuNjkyLDQ0LjQxMzgsODYuNzI1Miw0MC4zMjYyLDgyLjE3NDksMzcuNTI2NloiLz48L3N2Zz4=");

/***/ }),

/***/ "../bpl-tools/Components/Mask/assets/shapes/triangle.svg":
/*!***************************************************************!*\
  !*** ../bpl-tools/Components/Mask/assets/shapes/triangle.svg ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ReactComponent: () => (/* binding */ SvgTriangle),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
var _path;
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }

var SvgTriangle = function SvgTriangle(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    width: 103,
    height: 89
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    d: "M77.255 44.505 51.5 0 25.755 44.505 0 89h103z"
  })));
};

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDMiIGhlaWdodD0iODkiIHZpZXdCb3g9IjAgMCAxMDMgODkiPjxwb2x5Z29uIHBvaW50cz0iNzcuMjU1IDQ0LjUwNSA1MS41IDAgMjUuNzU1IDQ0LjUwNSAwIDg5IDUxLjUgODkgMTAzIDg5IDc3LjI1NSA0NC41MDUiLz48L3N2Zz4=");

/***/ }),

/***/ "../bpl-tools/Components/MediaControl/MediaControl.js":
/*!************************************************************!*\
  !*** ../bpl-tools/Components/MediaControl/MediaControl.js ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InlineDetailMediaUpload: () => (/* binding */ InlineDetailMediaUpload),
/* harmony export */   InlineMediaUpload: () => (/* binding */ InlineMediaUpload),
/* harmony export */   MediaArea: () => (/* binding */ MediaArea),
/* harmony export */   MediaEditControl: () => (/* binding */ MediaEditControl),
/* harmony export */   MediaPlaceholder: () => (/* binding */ MediaPlaceholder)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _MediaControl_scss__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./MediaControl.scss */ "../bpl-tools/Components/MediaControl/MediaControl.scss");
/* harmony import */ var _Label_Label__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../Label/Label */ "../bpl-tools/Components/Label/Label.js");








/**
	* InlineMediaUpload component
	* @param {string} className - The class name of the component
	* @param {string} label - The label of the component
	* @param {string} value - The value of the component
	* @param {Array} types - The allowed types of media
	* @param {function} onChange - The function to handle changes in the component value
	* @param {string} placeholder - The placeholder text of the component
	* @returns {JSX.Element} - The MediaUpload component
	*/
const InlineMediaUpload = props => {
  const {
    className,
    label = '',
    value,
    types = ['image'],
    onChange,
    placeholder = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Enter URL', "services-section")
  } = props;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: className
  }, label && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_5__["default"], {
    className: "mb5"
  }, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
    className: `bPlInlineMediaUpload`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.TextControl, {
    value: value,
    onChange: val => onChange(val),
    placeholder: placeholder
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.MediaUpload, {
    allowedTypes: types,
    onSelect: val => onChange(val.url),
    render: ({
      open
    }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
      className: "button button-primary",
      onClick: open
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
      d: "M7.4,10h1.59v5c0,0.55,0.45,1,1,1h4c0.55,0,1-0.45,1-1v-5h1.59c0.89,0,1.34-1.08,0.71-1.71L12.7,3.7 c-0.39-0.39-1.02-0.39-1.41,0L6.7,8.29C6.07,8.92,6.51,10,7.4,10z M5,19c0,0.55,0.45,1,1,1h12c0.55,0,1-0.45,1-1s-0.45-1-1-1H6 C5.45,18,5,18.45,5,19z"
    })))
  })));
};

/**
	* InlineMediaUpload component props
	* @typedef {Object} InlineMediaUploadProps
	* @property {string} [className] - The class name of the component
	* @property {string} [label] - The label of the component
	* @property {string} [value] - The value of the component
	* @property {Array<string>} [types=['image']] - The allowed types of media
	* @property {(val: string) => void} [onChange] - The function to handle changes in the component value
	* @property {string} [placeholder=__('Enter URL')] - The placeholder text of the component
	*/
/**
	* InlineDetailMediaUpload component
	* @param {string} className - The class name of the component
	* @param {string} label - The label of the component
	* @param {Object} value - The current media value ({ id, url, alt, title, caption })
	* @param {Array} types - The allowed types of media
	* @param {function} onChange - The function to handle changes in the component value
	* @param {string} placeholder - The placeholder text of the URL input
	* @returns {JSX.Element} - The inline detail media upload component
	*/
const InlineDetailMediaUpload = props => {
  const {
    className,
    label = '',
    value = {},
    types = ['image'],
    onChange,
    placeholder = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Enter URL', "services-section")
  } = props;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: className
  }, label && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_5__["default"], {
    className: "mb5"
  }, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
    className: `bPlInlineMediaUpload`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.TextControl, {
    value: value?.url,
    onChange: url => onChange({
      id: null,
      url,
      alt: '',
      title: '',
      caption: ''
    }),
    placeholder: placeholder
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.MediaUploadCheck, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.MediaUpload, {
    allowedTypes: types,
    onSelect: ({
      id,
      url,
      alt,
      title,
      caption
    }) => onChange({
      id,
      url,
      alt,
      title,
      caption
    }),
    render: ({
      open
    }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
      className: "button button-primary",
      onClick: open,
      icon: 'upload'
    })
  }))));
};

/**
	* MediaArea component props
	* @typedef {Object} MediaAreaProps
	* @property {string} [className] - The class name of the component
	* @property {string} [label='Choose'] - The label of the component
	* @property {Object} [value] - The value of the component
	* @property {Array<string>} [types=['image']] - The allowed types of media
	* @property {(val: Object) => void} [onChange] - The function to handle changes in the component value
	* @property {string} [default=''] - The default value of the component
	* @property {string} [height='50px'] - The height of the component
	* @property {string} [width='50px'] - The width of the component
	* @property {Object} [style] - The style of the component
	*/
/**
	* MediaArea component
	* @param {string} className - The class name of the component
	* @param {string} label - The label / call-to-action text
	* @param {Object} value - The current media value
	* @param {Array} types - The allowed types of media
	* @param {function} onChange - The function to handle changes in the component value
	* @param {string} default - The fallback media used when no value is set
	* @param {string} height - The height of the media area
	* @param {string} width - The width of the media area
	* @param {Object} style - Inline style object
	* @param {function} onClick - Click handler for the media area
	* @param {boolean} isSvgEnabled - Whether SVG uploads are allowed
	* @returns {JSX.Element} - The clickable media area component
	*/
const MediaArea = props => {
  const {
    className = '',
    label = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Choose', "services-section"),
    value,
    types = ['image/*'],
    onChange = () => {},
    default: defaults = '',
    height = '50px',
    width = '50px',
    style,
    onClick = () => {},
    isSvgEnabled = false
  } = props;
  // const [validationError, setValidationError] = useState([])
  // const { validateFile } = MimeTypeChecker.helpers;

  const mediaFrame = () => wp.media({
    library: {
      type: ['image/svg+xml']
    },
    mimeType: 'image/svg+xml'
  });
  const imgProps = open => {
    return {
      onClick: () => {
        onClick();
        isSvgEnabled && mediaFrame();
        open();
      }
    };
  };
  const image = open => isSvgEnabled ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("img", {
    src: `data:image/svg+xml;utf8,${value?.url || defaults}`,
    alt: "",
    className: "mediaImage",
    ...imgProps(open),
    style: {
      height,
      width
    }
  }) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("img", {
    className: "mediaImage",
    src: value?.url || defaults,
    alt: "",
    ...imgProps(open),
    style: {
      height,
      width
    }
  });
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    style: style,
    className: `bPlMediaArea ${className}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.MediaUpload, {
    value: value?.id ? [value?.id] : [],
    onSelect: ({
      id,
      url,
      alt,
      title
    }) => {
      // const { isValid, error } = validateFile(url, { allowedTypes: types })
      // if (isValid) {
      // 	onChange({ id, url, alt, title })
      // 	setValidationError([])
      // } else {
      // 	setValidationError(error)
      // }
      onChange({
        id,
        url,
        alt,
        title
      });
    },
    gallery: false,
    allowedTypes: types,
    multiple: false,
    render: ({
      open
    }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "mediaAreaContainer"
    }, defaults ? image(open) : value?.url ? image(open) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "mediaPlusBtnWrapper",
      ...imgProps(open)
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "mediaPlusBtnCircle"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      className: "mediaPlusBtn",
      width: "1em",
      height: "1em",
      viewBox: "0 0 448 512",
      fill: "currentColor"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
      d: "M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32V224H48c-17.7 0-32 14.3-32 32s14.3 32 32 32H192V432c0 17.7 14.3 32 32 32s32-14.3 32-32V288H400c17.7 0 32-14.3 32-32s-14.3-32-32-32H256V80z"
    })))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      onClick: () => onChange({}),
      className: "mediaDelete"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: "1em",
      height: "1em",
      viewBox: "0 0 448 512",
      fill: "currentColor"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
      d: "M268 416h24a12 12 0 0 0 12-12V188a12 12 0 0 0-12-12h-24a12 12 0 0 0-12 12v216a12 12 0 0 0 12 12zM432 80h-82.41l-34-56.7A48 48 0 0 0 274.41 0H173.59a48 48 0 0 0-41.16 23.3L98.41 80H16A16 16 0 0 0 0 96v16a16 16 0 0 0 16 16h16v336a48 48 0 0 0 48 48h288a48 48 0 0 0 48-48V128h16a16 16 0 0 0 16-16V96a16 16 0 0 0-16-16zM171.84 50.91A6 6 0 0 1 177 48h94a6 6 0 0 1 5.15 2.91L293.61 80H154.39zM368 464H80V128h288zm-212-48h24a12 12 0 0 0 12-12V188a12 12 0 0 0-12-12h-24a12 12 0 0 0-12 12v216a12 12 0 0 0 12 12z"
    }))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      ...imgProps(open),
      className: "mediaButton"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, label)))
  }));
};

/**
	* MediaArea component props:
	* @param {string} className optional: for customizing the component's outermost element
	* @param {string} label optional: for customizing the button label
	* @param {string|array} types optional: for customizing the types of files accepted
	* @param {func} onChange required: for handling the selected media
	* @param {string} default optional: for providing a default image URL
	* @param {string} height optional: for customizing the height of the image
	* @param {string} width optional: for customizing the width of the image
	* @param {object} style optional: for customizing the component's style
	*/

/**
	* MediaPlaceholder component
	* @param {string} className - The class name of the component
	* @param {function} onChange - The function to handle changes in the component value
	* @param {string} icon - The placeholder icon
	* @param {string} type - The media type (e.g. 'image')
	* @param {string} typeName - Display name for the media type
	* @param {string} placeholder - The placeholder text of the URL input
	* @returns {JSX.Element} - The media placeholder component
	*/
const MediaPlaceholder = props => {
  const {
    className = '',
    onChange,
    icon = 'format-image',
    type = 'image',
    typeName = '',
    placeholder = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Paste or type a image URL', "services-section")
  } = props;
  const [mediaSource, setMediaSource] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)();
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Placeholder, {
    className: `bPlMediaPlaceholder ${className}`,
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.sprintf)(/* translators: %s: Media type name, e.g. image. */(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Upload %s', "services-section"), typeName || type),
    instructions: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.sprintf)(/* translators: 1: Media type name, e.g. image. */(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Upload a %1$s or paste/write %1$s url to get started.', "services-section"), typeName || type),
    icon: icon
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.MediaUploadCheck, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.MediaUpload, {
    allowedTypes: [type],
    onSelect: ({
      id,
      url,
      alt,
      title
    }) => onChange({
      id,
      url,
      alt,
      title
    }),
    render: ({
      open
    }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
      isPrimary: true,
      onClick: open
    }, " ", (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Upload', "services-section"), " ")
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
    className: "bPlUrlInput"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("h3", null, " ", (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Or', "services-section"), " "), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "url",
    "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('URL', "services-section"),
    placeholder: placeholder,
    onChange: src => setMediaSource(src.target.value),
    value: mediaSource
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Apply', "services-section"),
    type: "submit",
    onClick: e => {
      e.preventDefault();
      onChange({
        id: null,
        url: mediaSource,
        alt: '',
        title: ''
      });
      setMediaSource('');
    },
    isPrimary: true
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Apply', "services-section"))));
};

/**
	* MediaEditControl component props:
	* @param {string} [label] - The label of the component
	* @param {string} [icon] - The icon of the component
	* @param {Array<string>} [types=['image']] - The allowed types of media
	* @param {Object} [value] - The value of the component
	* @param {(val: Object) => void} [onChange] - The function to handle changes in the component value
	* @param {boolean} [isMultiple=false] - Whether the component is for multiple media or not
	*/
const MediaEditControl = props => {
  const {
    label = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Edit Image:', "services-section"),
    icon = 'format-image',
    types = ['image'],
    value = {},
    onChange,
    isMultiple = false
  } = props;
  const isRender = isMultiple ? value?.length : value?.url;
  return isRender && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.ToolbarGroup, {
    className: "bPlToolbar"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.MediaUploadCheck, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.MediaUpload, {
    allowedTypes: types,
    value: isMultiple ? value.map(val => val.id) : value?.id,
    onSelect: value => {
      if (isMultiple) {
        const newValue = value.map(val => ({
          id: val?.id,
          url: val?.url,
          alt: val?.alt,
          name: val?.name,
          title: val?.title,
          sizes: val?.sizes,
          caption: val?.caption,
          description: val?.description,
          link: val?.link
        }));
        onChange(newValue);
      } else {
        const newValue = {
          id: value?.id,
          url: value?.url,
          alt: value?.alt,
          name: value?.name,
          title: value?.title,
          sizes: value?.sizes,
          caption: value?.caption,
          description: value?.description,
          link: value?.link
        };
        onChange(newValue);
      }
    },
    render: ({
      open
    }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.ToolbarButton, {
      label: label,
      icon: icon,
      onClick: open
    }),
    multiple: isMultiple
  })));
};

/***/ }),

/***/ "../bpl-tools/Components/MediaControl/MediaControl.scss":
/*!**************************************************************!*\
  !*** ../bpl-tools/Components/MediaControl/MediaControl.scss ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/MultiSelectControl/MultiSelectControl.js":
/*!************************************************************************!*\
  !*** ../bpl-tools/Components/MultiSelectControl/MultiSelectControl.js ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var immer__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! immer */ "../bpl-tools/node_modules/immer/dist/immer.mjs");
/* harmony import */ var _MultiSelectControl_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./MultiSelectControl.scss */ "../bpl-tools/Components/MultiSelectControl/MultiSelectControl.scss");

/**
	* MultiSelectControl Component
	*
	* @props value (optional): [] Selected items (Array)
	* @props onChange (required): (Function)
	* @props limit (optional): 10 (Number)
	* @props options (optional): [] Available options (Array)
	*/





const MultiSelectControl = ({
  value = [],
  onChange,
  limit = 10,
  options = []
}) => {
  const [isPopover, setIsPopover] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const popoverRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)();
  const addItem = item => {
    onChange((0,immer__WEBPACK_IMPORTED_MODULE_3__.produce)(value, draft => {
      if (!draft.includes(item)) {
        draft.push(item);
      }
    }));
    setIsPopover(false);
  };
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const handle = e => {
      if (!popoverRef?.current?.contains(e.target)) {
        setIsPopover(false);
      }
    };
    document.addEventListener('mousedown', handle);
    return () => {
      document.removeEventListener('mousedown', handle);
    };
  });
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPlMultiSelect"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("ul", {
    className: "listWrap"
  }, value.length ? value.map((val, idx) => {
    const selectedItem = options.find(opt => opt.value === val);
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("li", {
      key: idx,
      className: "valueItem"
    }, selectedItem.label, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Dashicon, {
      onClick: () => onChange(value.filter((_, i) => i !== idx)),
      icon: "no-alt"
    }));
  }) : '', value.length < limit && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("li", {
    onClick: () => setIsPopover(true),
    className: "plusIcon"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Dashicon, {
    icon: "plus"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    onClick: () => setIsPopover(true),
    type: "search",
    autoCorrect: "off",
    autoCapitalize: "off"
  }))), isPopover && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Popover, {
    ref: popoverRef,
    className: "bPlItemsPopover"
  }, options.map(option => {
    const {
      label,
      value: val
    } = option;
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", {
      key: val,
      onClick: () => addItem(val),
      className: `${value.includes(val) ? 'activeItem' : ''}`
    }, label);
  })));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (MultiSelectControl);

/***/ }),

/***/ "../bpl-tools/Components/MultiSelectControl/MultiSelectControl.scss":
/*!**************************************************************************!*\
  !*** ../bpl-tools/Components/MultiSelectControl/MultiSelectControl.scss ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/Notice/index.js":
/*!***********************************************!*\
  !*** ../bpl-tools/Components/Notice/index.js ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_icons__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../utils/icons */ "../bpl-tools/utils/icons.js");
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./style.scss */ "../bpl-tools/Components/Notice/style.scss");

/**
 * Notice Component
 * 
 * @props className (optional): 'mt10' (String)
 * @props status (optional): 'info' | 'success' | 'warning' | 'danger' | 'premium' (String)
 * @props isIcon (optional): false (Boolean)
 * @props children (required): (Node)
 */



const Notice = ({
  className = 'mt10',
  status = 'info',
  isIcon = false,
  children
}) => {
  const icons = {
    info: (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("circle", {
      cx: "12",
      cy: "12",
      r: "10"
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("line", {
      x1: "12",
      y1: "16",
      x2: "12",
      y2: "12"
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("line", {
      x1: "12",
      y1: "8",
      x2: "12.01",
      y2: "8"
    })),
    success: (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
      d: "M22 11.08V12a10 10 0 1 1-5.93-9.14"
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("polyline", {
      points: "22 4 12 14.01 9 11.01"
    })),
    warning: (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
      d: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("line", {
      x1: "12",
      y1: "9",
      x2: "12",
      y2: "13"
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("line", {
      x1: "12",
      y1: "17",
      x2: "12.01",
      y2: "17"
    })),
    danger: (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("circle", {
      cx: "12",
      cy: "12",
      r: "10"
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("line", {
      x1: "12",
      y1: "8",
      x2: "12",
      y2: "12"
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("line", {
      x1: "12",
      y1: "16",
      x2: "12.01",
      y2: "16"
    })),
    premium: _utils_icons__WEBPACK_IMPORTED_MODULE_2__.crownIcon
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `bPlNotice ${status} ${className}`
  }, isIcon && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "icon"
  }, icons[status] || icons.info), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, children));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Notice);

/***/ }),

/***/ "../bpl-tools/Components/Notice/style.scss":
/*!*************************************************!*\
  !*** ../bpl-tools/Components/Notice/style.scss ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/OverlayControl/OverlayControl.js":
/*!****************************************************************!*\
  !*** ../bpl-tools/Components/OverlayControl/OverlayControl.js ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var immer__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! immer */ "../bpl-tools/node_modules/immer/dist/immer.mjs");
/* harmony import */ var _BoxControl_BoxControl__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../BoxControl/BoxControl */ "../bpl-tools/Components/BoxControl/BoxControl.js");
/* harmony import */ var _AdvBackground_AdvBackground__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../AdvBackground/AdvBackground */ "../bpl-tools/Components/AdvBackground/AdvBackground.js");

/**
 * Overlay Component
 * 
 * @param {object} props - The props object
 * @param {object} props.value - The value of the overlay
 * @param {function} props.onChange - The function to handle changes in the overlay value
 * @param {string} props.device - The device type (e.g., 'desktop', 'tablet', 'mobile')
 * @returns {JSX.Element} React component
 */






const blendOptions = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Normal', "services-section"),
  value: 'normal'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Multiply', "services-section"),
  value: 'multiply'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Screen', "services-section"),
  value: 'screen'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Overlay', "services-section"),
  value: 'overlay'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Darken', "services-section"),
  value: 'darken'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Lighten', "services-section"),
  value: 'lighten'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Color Dodge', "services-section"),
  value: 'color-dodge'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Saturation', "services-section"),
  value: 'saturation'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Color', "services-section"),
  value: 'color'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Luminosity', "services-section"),
  value: 'luminosity'
}];
const positionDef = {
  top: 0,
  right: 0,
  bottom: 0,
  left: 0
};
const OverlayControl = props => {
  const {
    value,
    onChange
  } = props;
  const {
    isEnabled = false,
    colors = {},
    opacity = 1,
    blend = 'normal',
    filter = '',
    blur = 0,
    brightness = 100,
    contrast = 100,
    saturation = 100,
    hue = 0,
    position = positionDef,
    zIndex = -1
  } = value || {};
  const updateOverlay = (property, val, childP = null) => {
    const newBG = (0,immer__WEBPACK_IMPORTED_MODULE_3__.produce)(value || {}, draft => {
      if (null !== childP) {
        draft[property][childP] = val;
      } else {
        draft[property] = val;
      }
    });
    onChange(newBG);
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelBody, {
    className: "bPlPanelBody bPlOverlay mt20",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Overlay', "services-section")
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.ToggleControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Enable', "services-section"),
    checked: isEnabled,
    value: isEnabled,
    onChange: val => updateOverlay('isEnabled', val),
    __nextHasNoMarginBottom: true
  }), isEnabled && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_AdvBackground_AdvBackground__WEBPACK_IMPORTED_MODULE_4__["default"], {
    name: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Overlay', "services-section"),
    value: colors,
    onChange: val => updateOverlay('colors', val)
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_BoxControl_BoxControl__WEBPACK_IMPORTED_MODULE_5__["default"], {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Overlay Position', "services-section"),
    values: position,
    resetValues: positionDef,
    onChange: val => updateOverlay('position', val)
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.RangeControl, {
    className: "mt20",
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Opacity', "services-section"),
    value: opacity,
    onChange: val => updateOverlay('opacity', val),
    min: 0,
    max: 1,
    step: 0.01
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.SelectControl, {
    className: "mt20",
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Blend Mode', "services-section"),
    labelPosition: "left",
    value: blend,
    onChange: val => updateOverlay('blend', val),
    options: blendOptions
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.SelectControl, {
    className: "mt20 mb5",
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('CSS Filter', "services-section"),
    labelPosition: "left",
    value: filter,
    onChange: val => updateOverlay('filter', val),
    options: [{
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('None', "services-section"),
      value: ''
    }, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Filter', "services-section"),
      value: 'filter'
    }, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Backdrop Filter', "services-section"),
      value: 'backdrop-filter'
    }]
  }), filter && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.RangeControl, {
    className: "mt15",
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Blur', "services-section"),
    value: blur,
    onChange: val => updateOverlay('blur', val),
    min: 0,
    max: 20
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.RangeControl, {
    className: "mt15",
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Brightness', "services-section"),
    value: brightness,
    onChange: val => updateOverlay('brightness', val),
    min: 0,
    max: 200
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.RangeControl, {
    className: "mt15",
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Contrast', "services-section"),
    value: contrast,
    onChange: val => updateOverlay('contrast', val),
    min: 0,
    max: 200
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.RangeControl, {
    className: "mt15",
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Saturation', "services-section"),
    value: saturation,
    onChange: val => updateOverlay('saturation', val),
    min: 0,
    max: 200
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.RangeControl, {
    className: "mt15",
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Hue', "services-section"),
    value: hue,
    onChange: val => updateOverlay('hue', val),
    min: 0,
    max: 360
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.__experimentalNumberControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Z Index', "services-section"),
    labelPosition: "edge",
    value: zIndex,
    onChange: val => updateOverlay('zIndex', val)
  })));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (OverlayControl);

/***/ }),

/***/ "../bpl-tools/Components/PanelSelectControl/PanelSelectControl.js":
/*!************************************************************************!*\
  !*** ../bpl-tools/Components/PanelSelectControl/PanelSelectControl.js ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _PanelSelectControl_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./PanelSelectControl.scss */ "../bpl-tools/Components/PanelSelectControl/PanelSelectControl.scss");

/**
	* PanelSelectControl Component
	*
	* @props className (optional): (String)
	* @props value (optional): [] Selected values (Array)
	* @props options (required): Available options (Array)
	* @props onChange (optional): (Function)
	*/




const PanelSelectControl = ({
  value = [],
  options,
  onChange = () => {},
  className
}) => {
  const [visible, setVisible] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const refHeadingTag = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)();
  const [newValue, setValue] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(value);
  const addValue = option => {
    const restVal = [...newValue];
    if (!restVal.includes(option)) {
      restVal.push(option);
      setValue(restVal);
    }
  };
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const handle = e => {
      if (!refHeadingTag?.current?.contains(e.target)) {
        setVisible(false);
      }
    };
    document.addEventListener('mousedown', handle);
    return () => {
      document.removeEventListener('mousedown', handle);
    };
  });
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    onChange(newValue);
  }, [newValue]);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: className
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("ul", {
    className: "anchor-list-admin-panel"
  }, newValue && newValue.map((val, idx) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("li", {
    key: idx,
    className: "anchor-admin-panel-list"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
    stroke: "currentColor",
    className: "deleteIcon",
    onClick: () => setValue(newValue.filter((val, i) => i !== idx)),
    fill: "currentColor",
    strokeWidth: "0",
    viewBox: "0 0 20 20",
    "aria-hidden": "true",
    height: "1em",
    width: "1em",
    xmlns: "http://www.w3.org/2000/svg"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
    d: "M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z"
  })), val)), value && value.length < options.length && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("li", {
    onClick: () => setVisible(!visible),
    className: "anchor-admin-panel-list-plus-icon"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
    stroke: "currentColor",
    className: "squirePlusIcon",
    fill: "currentColor",
    strokeWidth: "0",
    viewBox: "0 0 16 16",
    height: "1em",
    width: "1em",
    xmlns: "http://www.w3.org/2000/svg"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
    d: "M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H2zm6.5 4.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3a.5.5 0 0 1 1 0z"
  }))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    onClick: () => setVisible(!visible),
    type: "search",
    autoCorrect: "off",
    autoCapitalize: "off"
  })), visible && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Popover, {
    ref: refHeadingTag,
    className: "popover-anchor-admin-panel"
  }, options.map((option, idx) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", {
    key: idx,
    onClick: () => addValue(option),
    className: `${newValue.includes(option) ? 'isActiveTag' : ''}`
  }, option))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (PanelSelectControl);

/***/ }),

/***/ "../bpl-tools/Components/PanelSelectControl/PanelSelectControl.scss":
/*!**************************************************************************!*\
  !*** ../bpl-tools/Components/PanelSelectControl/PanelSelectControl.scss ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/SafeHTML/SafeHTML.js":
/*!****************************************************!*\
  !*** ../bpl-tools/Components/SafeHTML/SafeHTML.js ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SAFE_HTML_TAGS: () => (/* binding */ SAFE_HTML_TAGS),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   htmlToReact: () => (/* binding */ htmlToReact)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../utils/common */ "../bpl-tools/utils/common.js");
/**
	* SafeHTML Component
	*
	* Renders an HTML string from another server (api.bplugins.com, api.wordpress.org, the template
	* server…) as React elements, without dangerouslySetInnerHTML or innerHTML.
	*
	* The string is parsed in an inert DOMParser document (nothing in it runs or loads), and only the
	* allowed elements are turned into React elements; text is rendered as text, so React escapes it.
	*  - Elements not in `tags` are unwrapped: their text stays, the element goes.
	*  - script, style, iframe, svg, form fields and the like are dropped together with their content.
	*  - Attributes: only class, href (http, https, mailto, tel or relative) and target="_blank", which
	*    gets rel="noopener noreferrer". Everything else (on*, style, src, id…) is dropped.
	*
	* @props html (required): The HTML string (String)
	* @props as (optional): 'span' - the wrapping element (String)
	* @props tags (optional): b, strong, i, em, span, a, br - the elements kept (Array)
	* @props …rest (optional): Passed to the wrapping element (className etc.)
	*
	* @example <SafeHTML html={feature.title} />
	* @example <SafeHTML as='p' className='desc' html={plugin.short_description} />
	*/



const SAFE_HTML_TAGS = ['b', 'strong', 'i', 'em', 'span', 'a', 'br'];

// Dropped with everything inside them, so their content doesn't show up as page text either
const DROP_TAGS = ['script', 'style', 'template', 'noscript', 'iframe', 'frame', 'frameset', 'object', 'embed', 'svg', 'math', 'title', 'head', 'textarea', 'select', 'option', 'button', 'input', 'form'];
const VOID_TAGS = ['br', 'hr', 'wbr'];
const toProps = (node, key) => {
  const props = {
    key
  };
  const className = node.getAttribute('class');
  if (className) {
    props.className = className;
  }
  if ('a' === node.tagName.toLowerCase()) {
    const href = (0,_utils_common__WEBPACK_IMPORTED_MODULE_1__.sanitizeURL)(node.getAttribute('href'));
    if (href) {
      props.href = href;
    }

    // A new tab must not get a handle on this page (window.opener)
    if ('_blank' === node.getAttribute('target')) {
      props.target = '_blank';
      props.rel = 'noopener noreferrer';
    }
  }
  return props;
};
const toReact = (node, tags, key) => {
  if (Node.TEXT_NODE === node.nodeType) {
    return node.nodeValue;
  }
  if (Node.ELEMENT_NODE !== node.nodeType) {
    return null; // Comments, processing instructions
  }
  const tag = node.tagName.toLowerCase();
  if (DROP_TAGS.includes(tag)) {
    return null;
  }
  const children = [...node.childNodes].map((child, i) => toReact(child, tags, i));
  if (!tags.includes(tag)) {
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
      key
    }, ...children);
  }
  return VOID_TAGS.includes(tag) ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(tag, {
    key
  }) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(tag, toProps(node, key), ...children);
};

/**
 * The React elements for an HTML string, as SafeHTML renders them.
 */
const htmlToReact = (html, tags = SAFE_HTML_TAGS) => {
  const input = String(html !== null && html !== void 0 ? html : '');
  if (!input || 'undefined' === typeof DOMParser) {
    return input;
  }
  const doc = new DOMParser().parseFromString(input, 'text/html');
  return [...doc.body.childNodes].map((child, i) => toReact(child, tags, i));
};
const SafeHTML = ({
  html,
  as: Tag = 'span',
  tags = SAFE_HTML_TAGS,
  ...props
}) => {
  const content = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => htmlToReact(html, tags), [html, tags]);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(Tag, {
    ...props
  }, content);
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (SafeHTML);

/***/ }),

/***/ "../bpl-tools/Components/SelectPureControl/SelectPureControl.js":
/*!**********************************************************************!*\
  !*** ../bpl-tools/Components/SelectPureControl/SelectPureControl.js ***!
  \**********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var select_pure__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! select-pure */ "../bpl-tools/node_modules/select-pure/lib/index.js");
/* harmony import */ var _SelectPureControl_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./SelectPureControl.scss */ "../bpl-tools/Components/SelectPureControl/SelectPureControl.scss");
/* harmony import */ var _Label_Label__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Label/Label */ "../bpl-tools/Components/Label/Label.js");

/**
	* SelectPureControl Component
	*
	* @props className (optional): '' (String)
	* @props label (optional): '' (String)
	* @props value (required): Selected option value(s) (String|Array)
	* @props onChange (required): (Function)
	* @props options (optional): [] Available options (Array)
	*/





const SelectPureControl = props => {
  const {
    className = '',
    label = '',
    value,
    onChange,
    options = []
  } = props;
  const selectPureEl = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const onChangeRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(onChange);
  onChangeRef.current = onChange;
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (selectPureEl.current) {
      selectPureEl.current.innerHTML = '';
      new select_pure__WEBPACK_IMPORTED_MODULE_1__["default"](selectPureEl.current, {
        value,
        onChange: val => onChangeRef.current(val),
        options,
        multiple: true,
        autocomplete: true,
        icon: 'closeIcon',
        classNames: {
          select: 'bplSelectPure',
          multiselect: 'selectMultiple',
          label: 'selectLabel',
          selectedLabel: 'selectSelectedLabel',
          dropdown: 'selectOptions',
          dropdownShown: 'selectOptionsOpened',
          autocompleteInput: 'selectAutocomplete',
          option: 'selectOption',
          selectedOption: 'selectOptionSelected',
          optionDisabled: 'selectOptionDisabled',
          optionHidden: 'selectOptionHidden',
          placeholder: 'selectPlaceholder',
          placeholderHidden: 'selectPlaceholderHidden'
        }
      });
    }
  }, [JSON.stringify(value), JSON.stringify(options)]);
  return label ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: className
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_3__["default"], {
    className: "mb5"
  }, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    ref: selectPureEl
  })) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: className,
    ref: selectPureEl
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (SelectPureControl);

/***/ }),

/***/ "../bpl-tools/Components/SelectPureControl/SelectPureControl.scss":
/*!************************************************************************!*\
  !*** ../bpl-tools/Components/SelectPureControl/SelectPureControl.scss ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/SelectTokenField/SelectTokenField.js":
/*!********************************************************************!*\
  !*** ../bpl-tools/Components/SelectTokenField/SelectTokenField.js ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./style.scss */ "../bpl-tools/Components/SelectTokenField/style.scss");





/**
 * SelectTokenField Component
 * @param {Object} props
 * @param {boolean} props.multiple - Enable multiple selection mode. Default: false
 * @param {string|string[]} props.defaultValue - Initial selected value(s). For multiple mode, use array of strings
 * @param {string|string[]} props.value - Controlled value(s). Takes precedence over defaultValue
 * @param {Function} props.onChange - Callback function when selection changes. Receives selected value(s)
 * @param {Array<{value: string, label: string}>} props.options - Array of options to display
 *		Each option should have:
 *		- value: unique identifier
 *		- label: display text
 */
const SelectTokenField = ({
  multiple = true,
  defaultValue,
  value,
  onChange = () => {},
  options = []
}) => {
  const [inputVal, setInputVal] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [toggle, setToggle] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const toggleRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)();
  const defaultWithValue = value ? value : defaultValue;
  const activeItem = options && options.find(option => option.value === defaultWithValue);

  // Multiple mode always works off an array: spreading a bare string would scatter
  // it into one entry per character, and `includes` on one would match substrings.
  const selectedValues = Array.isArray(defaultWithValue) ? defaultWithValue : defaultWithValue ? [defaultWithValue] : [];
  const activeMultipleItem = options && options.filter(option => selectedValues.includes(option.value));
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const handle = e => {
      if (!toggleRef?.current?.contains(e.target)) {
        setToggle(false);
      }
    };
    document.addEventListener('mousedown', handle);
    return () => {
      document.removeEventListener('mousedown', handle);
    };
  }, [toggle]);
  const searchTerm = options.filter(option => option.label.toLowerCase().includes(inputVal.toLowerCase()));
  const id = Math.floor(Math.random() * 999999);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPl-token-field-main-wrapper"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPl-single-token-field-wrapper",
    ...(multiple ? {
      style: {
        width: '100%'
      }
    } : {}),
    ref: toggleRef
  }, !multiple && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    onClick: () => setToggle(!toggle),
    className: `bPl-single-token-field ${toggle ? 'activeField' : ''}`
  }, activeItem ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bPl-token-field-value"
  }, activeItem.label) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bPl-token-field-value"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Select an option', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    onClick: () => onChange(''),
    className: "bPl-xMark-icon"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 384 512",
    height: "14px"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
    d: "M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"
  }))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    onClick: () => setToggle(!toggle),
    style: {
      transform: toggle ? 'rotate(180deg)' : 'rotate(0deg)'
    },
    className: "bPl-arrow-icon"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 448 512",
    height: "14px"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
    d: "M201.4 374.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 306.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"
  })))), multiple && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPl-token-multiple-filed-wrapper"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("label", {
    htmlFor: `searchText${id}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    onClick: () => setToggle(true),
    className: `bPl-token-multiple-filed-wrapper-item ${toggle ? 'focusItem' : ''}`,
    style: {
      cursor: 'text'
    }
  }, !toggle && !selectedValues.length && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPl-empty-token-field"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Select an option', "services-section"))), activeMultipleItem?.map((item, i) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    key: i,
    className: `bPl-multiple-token-field`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bPl-multiple-token-field-value"
  }, item.label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    onClick: () => onChange(selectedValues.filter(val => val !== item.value)),
    className: "bPl-xMark-icon"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 384 512",
    height: "14px"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
    d: "M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"
  }))))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "text",
    name: "",
    id: `searchText${id}`,
    className: "bPl-multiple-search",
    onChange: e => setInputVal(e.target.value)
  })))), options.length > 0 && toggle && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPl-token-field-dropdown-wrapper"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("ul", {
    className: "bPlTools-token-field-dropdown-list"
  }, searchTerm.map((option, index) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("li", {
    className: `${multiple ? activeMultipleItem.find(item => item.value === option.value) ? 'bPlTools-multipleActiveItem' : '' : option.value === defaultWithValue ? 'activeItemInList' : ''}`,
    onClick: () => {
      if (multiple) {
        // An already selected option is greyed out in the list, so
        // clicking it keeps the dropdown open and changes nothing.
        const isSelected = selectedValues.includes(option.value);
        !isSelected && onChange([...selectedValues, option.value]);
        setToggle(isSelected);
      } else {
        onChange(option.value);
        setToggle(false);
      }
    },
    key: index
  }, option.label))))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (SelectTokenField);

/***/ }),

/***/ "../bpl-tools/Components/SelectTokenField/style.scss":
/*!***********************************************************!*\
  !*** ../bpl-tools/Components/SelectTokenField/style.scss ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/SeparatorControl/SeparatorControl.js":
/*!********************************************************************!*\
  !*** ../bpl-tools/Components/SeparatorControl/SeparatorControl.js ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _Label_Label__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Label/Label */ "../bpl-tools/Components/Label/Label.js");
/* harmony import */ var _ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../ColorControl/ColorControl */ "../bpl-tools/Components/ColorControl/ColorControl.js");
/* harmony import */ var _utils_options__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils/options */ "../bpl-tools/utils/options.js");

/**
 * @props className (optional): 'mt20' (String)
 * @props label: 'Separator' (String)
 * @props separator: { width, height, style, color } (Object)
 * @props onChange: (Function)
 * @props defaults (optional): { width, height, style, color } (Object)
 * @return Separator Properties (Object)
 */






const SeparatorControl = props => {
  const {
    className = '',
    label = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Separator', "services-section"),
    value,
    onChange,
    defaults = {}
  } = props;
  const defaultVal = {
    width: '50%',
    height: '2px',
    style: 'solid',
    color: '#bbb'
  };
  const getDefault = property => defaults?.[property] || defaultVal[property];
  const setDefault = property => onChange({
    ...value,
    [property]: getDefault(property)
  });
  const getValue = property => value?.[property] || getDefault(property);
  const setValue = (property, val) => onChange({
    ...value,
    [property]: val
  });
  const resetValue = property => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
    icon: "image-rotate",
    className: "bPlResetVal",
    onClick: () => setDefault(property)
  });
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
    className: `bPlDropdown ${className}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_3__["default"], {
    className: "mt5"
  }, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Dropdown, {
    className: "bPlDropdownContainer",
    contentClassName: "bPlDropdownPopover",
    popoverProps: {
      placement: 'bottom-end'
    },
    renderToggle: ({
      isOpen,
      onToggle
    }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
      icon: "edit",
      onClick: onToggle,
      "aria-expanded": isOpen
    }),
    renderContent: () => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.__experimentalUnitControl, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Width:', "services-section"),
      labelPosition: "left",
      value: getValue('width'),
      onChange: val => setValue('width', val),
      units: [(0,_utils_options__WEBPACK_IMPORTED_MODULE_4__.pxUnit)(50), (0,_utils_options__WEBPACK_IMPORTED_MODULE_4__.perUnit)(25), (0,_utils_options__WEBPACK_IMPORTED_MODULE_4__.emUnit)(3)],
      isResetValueOnUnitChange: true
    }), value?.width && value?.width !== getDefault('width') && resetValue('width')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.__experimentalUnitControl, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Height:', "services-section"),
      labelPosition: "left",
      value: getValue('height'),
      onChange: val => setValue('height', val),
      units: [(0,_utils_options__WEBPACK_IMPORTED_MODULE_4__.pxUnit)(3), (0,_utils_options__WEBPACK_IMPORTED_MODULE_4__.emUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_4__.remUnit)()]
    }), value?.height && value?.height !== getDefault('height') && resetValue('height')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_3__["default"], {
      className: ""
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Style:', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.SelectControl, {
      value: getValue('style'),
      onChange: val => setValue('style', val),
      options: _utils_options__WEBPACK_IMPORTED_MODULE_4__.borderStyles
    }), value?.style && value?.style !== getDefault('style') && resetValue('style')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_5__.ColorControl, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Color:', "services-section"),
      value: getValue('color'),
      onChange: val => setValue('color', val),
      defaultColor: getDefault('color')
    }))
  }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (SeparatorControl);

/***/ }),

/***/ "../bpl-tools/Components/ShadowControl/ShadowControl.js":
/*!**************************************************************!*\
  !*** ../bpl-tools/Components/ShadowControl/ShadowControl.js ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var immer__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! immer */ "../bpl-tools/node_modules/immer/dist/immer.mjs");
/* harmony import */ var _Label_Label__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Label/Label */ "../bpl-tools/Components/Label/Label.js");
/* harmony import */ var _BButtonGroup_BButtonGroup__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../BButtonGroup/BButtonGroup */ "../bpl-tools/Components/BButtonGroup/BButtonGroup.js");
/* harmony import */ var _ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../ColorControl/ColorControl */ "../bpl-tools/Components/ColorControl/ColorControl.js");
/* harmony import */ var _utils_options__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../utils/options */ "../bpl-tools/utils/options.js");
/* harmony import */ var _utils_icons__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../utils/icons */ "../bpl-tools/utils/icons.js");

/**
 * @props className (optional): 'mt20' (String)
 * @props label: 'Shadow' (String)
 * @props value: [{hOffset, vOffset, blur, spreed, color, isInset}] (Array)
 * @props onChange: (Function)
 * @props defaults (optional): [{hOffset, vOffset, blur, spreed, color, isInset}] (Array)
 * @return Shadow Properties (Array)
 */










const ShadowControl = props => {
  const {
    className = '',
    label = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Shadow', "services-section"),
    value,
    onChange,
    type = 'box',
    defaults = []
  } = props;
  const [activeIndex, setActiveIndex] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0);
  const defaultVal = [{
    hOffset: '0px',
    vOffset: '0px',
    blur: '0px',
    spreed: '0px',
    color: '#7090b0',
    isInset: false
  }];
  const shadow = (value?.length ? value : null) || (defaults?.length ? defaults : null) || defaultVal;
  const getDefault = property => defaults?.[activeIndex]?.[property] || defaultVal[0][property];
  const resetValue = property => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
    icon: "image-rotate",
    className: "bPlResetVal",
    onClick: () => updateShadow(property, getDefault(property))
  });
  const updateShadow = (property, val) => {
    const newShadow = (0,immer__WEBPACK_IMPORTED_MODULE_3__.produce)(shadow, draft => {
      if (draft === null || draft === undefined) {
        draft = [];
      }
      draft[activeIndex][property] = val;
    });
    onChange(newShadow);
  };
  const duplicateShadow = e => {
    e.preventDefault();
    onChange([...shadow.slice(0, activeIndex), {
      ...shadow[activeIndex]
    }, ...shadow.slice(activeIndex)]);
    setActiveIndex(activeIndex + 1);
  };
  const removeShadow = e => {
    e.preventDefault();
    onChange([...shadow.slice(0, activeIndex), ...shadow.slice(activeIndex + 1)]);
    setActiveIndex(0 === activeIndex ? 0 : activeIndex - 1);
  };
  const {
    hOffset = '',
    vOffset = '',
    blur = '',
    spreed = '',
    color = '',
    isInset = false
  } = shadow[activeIndex] || {};
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
    className: `bPlDropdown ${className}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_4__["default"], {
    className: "mt5"
  }, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Dropdown, {
    className: "bPlDropdownContainer",
    contentClassName: "bPlDropdownPopover",
    popoverProps: {
      placement: 'bottom-end'
    },
    renderToggle: ({
      isOpen,
      onToggle
    }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
      icon: "edit",
      onClick: () => {
        onToggle(), setActiveIndex(0);
      },
      "aria-expanded": isOpen
    }),
    renderContent: () => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, 1 < shadow.length && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_4__["default"], {
      className: ""
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Shadow:', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_BButtonGroup_BButtonGroup__WEBPACK_IMPORTED_MODULE_5__["default"], {
      label: "",
      value: activeIndex,
      onChange: val => setActiveIndex(val),
      options: shadow && shadow?.map((_, index) => ({
        label: index + 1 + '',
        value: index
      })) || [{
        label: 1,
        value: 0
      }],
      borderRadius: "5px"
    })), null !== activeIndex && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.__experimentalUnitControl, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Horizontal Offset:', "services-section"),
      labelPosition: "left",
      value: hOffset,
      onChange: val => updateShadow('hOffset', val),
      units: [(0,_utils_options__WEBPACK_IMPORTED_MODULE_6__.pxUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_6__.emUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_6__.remUnit)()]
    }), hOffset && hOffset !== getDefault('hOffset') && resetValue('hOffset')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.__experimentalUnitControl, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Vertical Offset:', "services-section"),
      labelPosition: "left",
      value: vOffset,
      onChange: val => updateShadow('vOffset', val),
      units: [(0,_utils_options__WEBPACK_IMPORTED_MODULE_6__.pxUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_6__.emUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_6__.remUnit)()]
    }), vOffset && vOffset !== getDefault('vOffset') && resetValue('vOffset')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.__experimentalUnitControl, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Blur:', "services-section"),
      labelPosition: "left",
      value: blur,
      onChange: val => updateShadow('blur', val),
      units: [(0,_utils_options__WEBPACK_IMPORTED_MODULE_6__.pxUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_6__.emUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_6__.remUnit)()]
    }), blur && blur !== getDefault('blur') && resetValue('blur')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("small", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Blur cannot be negative value!', "services-section")), 'box' === type && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.__experimentalUnitControl, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Spreed:', "services-section"),
      labelPosition: "left",
      value: spreed,
      onChange: val => updateShadow('spreed', val),
      units: [(0,_utils_options__WEBPACK_IMPORTED_MODULE_6__.pxUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_6__.emUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_6__.remUnit)()]
    }), spreed && spreed !== getDefault('spreed') && resetValue('spreed')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_7__.ColorControl, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Color:', "services-section"),
      value: color,
      onChange: val => updateShadow('color', val),
      defaultColor: getDefault('color')
    }), 'box' === type && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.ToggleControl, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Shadow Inset?', "services-section"),
      checked: isInset,
      onChange: val => updateShadow('isInset', val),
      __nextHasNoMarginBottom: true
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
      className: "itemAction mt20"
    }, 1 < shadow?.length && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
      className: "removeItem",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Remove', "services-section"),
      onClick: removeShadow
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Dashicon, {
      icon: "no"
    }), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Remove', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
      className: "duplicateItem",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Duplicate', "services-section"),
      onClick: duplicateShadow
    }, _utils_icons__WEBPACK_IMPORTED_MODULE_8__.gearIcon, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Duplicate', "services-section")))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("br", null), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "addItem"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Add New Shadow', "services-section"),
      onClick: () => onChange([...shadow, defaultVal[0]])
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Dashicon, {
      icon: "plus"
    }), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Add New Shadow', "services-section"))))
  }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (ShadowControl);

/***/ }),

/***/ "../bpl-tools/Components/SolidBackground/SolidBackground.js":
/*!******************************************************************!*\
  !*** ../bpl-tools/Components/SolidBackground/SolidBackground.js ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _Label_Label__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../Label/Label */ "../bpl-tools/Components/Label/Label.js");
/* harmony import */ var _BButtonGroup_BButtonGroup__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../BButtonGroup/BButtonGroup */ "../bpl-tools/Components/BButtonGroup/BButtonGroup.js");
/* harmony import */ var _ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../ColorControl/ColorControl */ "../bpl-tools/Components/ColorControl/ColorControl.js");
/* harmony import */ var _style_css__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./style.css */ "../bpl-tools/Components/SolidBackground/style.css");
/* harmony import */ var _utils_data__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../utils/data */ "../bpl-tools/utils/data.js");

/**
	* SolidBackground Component
	*
	* @props className (optional): '' (String)
	* @props label (optional): 'Color' (String)
	* @props value (required): The color/background value (String|Object)
	* @props onChange (optional): (Function)
	* @props gradients (optional): Array of gradients (Array)
	*/










const SolidBackground = props => {
  const {
    label = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Color', "services-section"),
    value,
    onChange = () => {},
    className = '',
    gradients
  } = props;
  const [tab, setTab] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('solid');
  const id = Math.floor(Math.random() * 9999999);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: className
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("style", null, `#customColorControlPanel-${id}-dualColor{
				${value ? `background: ${value};` : `
					background-image: linear-gradient( 45deg, #d5d8dc 25%, transparent 0, transparent 75%, #d5d8dc 0, #d5d8dc ), linear-gradient( 45deg, #d5d8dc 25%, transparent 0, transparent 75%, #d5d8dc 0, #d5d8dc );
					background-size: 16px 16px;
					background-position: 0 0, calc(16px / 2) calc(16px / 2);
				`}
			}`), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_5__["default"], {
    className: ""
  }, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Dropdown, {
    className: "my-container-class-name",
    contentClassName: "my-popover-content-classname",
    renderToggle: ({
      isOpen,
      onToggle,
      onClose
    }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: '5px'
      }
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      id: `customColorControlPanel-${id}-dualColor`,
      style: {
        height: '25px',
        width: '25px',
        borderRadius: '50%',
        border: '1px solid #ccc'
      }
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
      onClick: onToggle,
      "aria-expanded": isOpen,
      icon: "edit"
    })),
    renderContent: ({
      isOpen,
      onToggle,
      onClose
    }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "panel-custom-color-control-container"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_BButtonGroup_BButtonGroup__WEBPACK_IMPORTED_MODULE_6__["default"], {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Type:', "services-section"),
      options: [{
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Solid', "services-section"),
        value: 'solid'
      }, {
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Gradient', "services-section"),
        value: 'gradient'
      }],
      value: tab,
      onChange: val => setTab(val)
    }), tab === 'solid' && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      style: {
        marginTop: '20px'
      }
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_7__.ColorControl, {
      value: value,
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Color:', "services-section"),
      onChange: value => onChange(value)
    })), tab === 'gradient' && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      style: {
        marginTop: '10px'
      }
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.GradientPicker, {
      value: value || _utils_data__WEBPACK_IMPORTED_MODULE_8__.gradient,
      onChange: value => onChange(value),
      gradients: gradients
    })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      onClick: onClose
    }))
  })));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,_wordpress_data__WEBPACK_IMPORTED_MODULE_2__.withSelect)(select => {
  const {
    gradients
  } = select('core/block-editor').getSettings();
  return {
    gradients: gradients.length > 12 ? gradients.slice(0, 12) : gradients
  };
})(SolidBackground));

/***/ }),

/***/ "../bpl-tools/Components/SolidBackground/style.css":
/*!*********************************************************!*\
  !*** ../bpl-tools/Components/SolidBackground/style.css ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/SortableControl/SortableControl.js":
/*!******************************************************************!*\
  !*** ../bpl-tools/Components/SortableControl/SortableControl.js ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _dnd_kit_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @dnd-kit/core */ "../bpl-tools/node_modules/@dnd-kit/core/dist/core.esm.js");
/* harmony import */ var _dnd_kit_sortable__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @dnd-kit/sortable */ "../bpl-tools/node_modules/@dnd-kit/sortable/dist/sortable.esm.js");
/* harmony import */ var _dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @dnd-kit/utilities */ "../bpl-tools/node_modules/@dnd-kit/utilities/dist/utilities.esm.js");
/* harmony import */ var _SortableControl_scss__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./SortableControl.scss */ "../bpl-tools/Components/SortableControl/SortableControl.scss");
/* harmony import */ var _Label_Label__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../Label/Label */ "../bpl-tools/Components/Label/Label.js");

/**
	* SortableControl Component
	*
	* @props className (optional): '' (String)
	* @props label (optional): __('Sort:') (String)
	* @props value (optional): [] Array of items to sort (Array)
	* @props property (optional): The item property used as display text (String)
	* @props onChange (required): (Function)
	*/







const SortableItem = ({
  id,
  text,
  className
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = (0,_dnd_kit_sortable__WEBPACK_IMPORTED_MODULE_3__.useSortable)({
    id
  });
  const style = {
    transform: _dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_4__.CSS.Transform.toString(transform),
    transition: isDragging ? transition : 'none'
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("li", {
    ref: setNodeRef,
    style: style,
    className: `bplSortableListItem ${className}`,
    ...attributes,
    ...listeners
  }, text);
};
const SortableControl = ({
  className = '',
  label = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Sort:', "services-section"),
  value = [],
  property,
  onChange
}) => {
  const sensors = (0,_dnd_kit_core__WEBPACK_IMPORTED_MODULE_2__.useSensors)((0,_dnd_kit_core__WEBPACK_IMPORTED_MODULE_2__.useSensor)(_dnd_kit_core__WEBPACK_IMPORTED_MODULE_2__.PointerSensor, {
    activationConstraint: {
      distance: 5
    }
  }));
  const items = value.map((item, index) => {
    var _ref, _ref2, _item$id;
    const id = (_ref = (_ref2 = (_item$id = item?.id) !== null && _item$id !== void 0 ? _item$id : item?._id) !== null && _ref2 !== void 0 ? _ref2 : item?.key) !== null && _ref !== void 0 ? _ref : `item-${index}`;
    const text = property ? item?.[property] : item;
    return {
      id,
      text,
      className: item?.className
    };
  });
  const handleDragEnd = event => {
    const {
      active,
      over
    } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = items.findIndex(i => i.id === active.id);
    const newIndex = items.findIndex(i => i.id === over.id);
    onChange((0,_dnd_kit_sortable__WEBPACK_IMPORTED_MODULE_3__.arrayMove)(value, oldIndex, newIndex));
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `bplSortableList ${className}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_6__["default"], {
    className: "mb5"
  }, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_dnd_kit_core__WEBPACK_IMPORTED_MODULE_2__.DndContext, {
    sensors: sensors,
    collisionDetection: _dnd_kit_core__WEBPACK_IMPORTED_MODULE_2__.closestCenter,
    onDragEnd: handleDragEnd
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_dnd_kit_sortable__WEBPACK_IMPORTED_MODULE_3__.SortableContext, {
    items: items.map(i => i.id),
    strategy: _dnd_kit_sortable__WEBPACK_IMPORTED_MODULE_3__.verticalListSortingStrategy
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("ul", null, items.map(item => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(SortableItem, {
    key: item.id,
    ...item
  }))))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("small", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Drag and drop to sort', "services-section")));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (SortableControl);

/***/ }),

/***/ "../bpl-tools/Components/SortableControl/SortableControl.scss":
/*!********************************************************************!*\
  !*** ../bpl-tools/Components/SortableControl/SortableControl.scss ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/TinyEditor/TinyEditor.js":
/*!********************************************************!*\
  !*** ../bpl-tools/Components/TinyEditor/TinyEditor.js ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);

/**
	* TinyEditor Component
	*
	* @props value (optional): '' The editor content (String)
	* @props onChange (required): (Function)
	* @props media_button (optional): true (Boolean)
	* @props quicktags (optional): true (Boolean)
	* @props height (optional): '180px' (String)
	* @props className (optional): (String)
	*/


const TinyEditor = ({
  value = '',
  onChange,
  media_button = true,
  quicktags = true,
  height = '180px',
  className
}) => {
  const [randomId, setEditorId] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);

  // Initialize randomId only once
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    setEditorId(String(Math.floor(Math.random() * 99999)));
  }, []);

  // Main editor initialization and event handling
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!randomId) return;
    const editorSettings = {
      tinymce: {
        selector: `bpl-wp-${randomId}editor`,
        height,
        wpautop: false,
        plugins: 'charmap colorpicker compat3x directionality fullscreen hr image lists media paste tabfocus textcolor wordpress wpautoresize wpdialogs wpeditimage wpemoji wpgallery wplink wptextpattern wpview',
        toolbar1: 'formatselect bold italic underline bullist numlist blockquote alignleft aligncenter alignright link unlink wp_more fullscreen wp_adv',
        toolbar2: 'strikethrough hr alignjustify forecolor pastetext removeformat charmap outdent indent undo redo wp_help',
        setup(editor) {
          // Add setup function to handle various events
          editor.on('init', function () {
            editor.setContent(value);
          });

          // Handle all content changes
          const updateContent = () => {
            const content = editor.getContent();
            onChange(content);
          };

          // Add multiple event listeners for better content tracking
          editor.on('keyup', updateContent);
          editor.on('change', updateContent);
          editor.on('input', updateContent);
          editor.on('paste', updateContent);

          // Handle focus events
          // editor.on('focus', () => {
          //		editor.setContent(def);
          // });

          editor.on('blur', () => {
            const content = editor.getContent();
            if (content !== value) {
              onChange(content);
            }
          });
        }
      },
      quicktags,
      mediaButtons: media_button,
      paste_block_drop: true,
      paste_data_images: true,
      paste_as_text: true,
      content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }'
    };

    // Initialize editor
    wp.editor.initialize(`bpl-wp-${randomId}editor`, editorSettings);

    // Cleanup function
    return () => {
      const editor = window.tinymce.editors[`bpl-wp-${randomId}editor`];
      if (editor) {
        editor.off('keyup');
        editor.off('change');
        editor.off('input');
        editor.off('paste');
        editor.off('focus');
        editor.off('blur');
      }
      wp.editor.remove(`bpl-wp-${randomId}editor`);
    };
  }, [randomId]);

  // Handle content updates from props
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!randomId) return;
    const editor = window.tinymce.editors[`bpl-wp-${randomId}editor`];
    if (editor && value !== editor.getContent()) {
      editor.setContent(value);
    }
  }, [value, randomId]);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: className
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("style", null, `
				#bpl-wp-${randomId}editor{
					border:none !important;
				}
				#bpl-wp-${randomId}editor:focus{
					border:none !important;
					outline: none !important;
					box-shadow:none !important;
				}
					#wp-bpl-wp-${randomId}editor-wrap .wp-editor-tools .wp-media-buttons{
						width:48%;
						margin:0px;
					}
					#wp-bpl-wp-${randomId}editor-wrap .wp-editor-tools .wp-editor-tabs>button{
						font-size:9px;
					}
			`), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("textarea", {
    style: {
      width: '100%'
    },
    id: `bpl-wp-${randomId}editor`,
    className: "bpl-wp-editor"
  }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (TinyEditor);

/***/ }),

/***/ "../bpl-tools/Components/Typography/GoogleFonts.js":
/*!*********************************************************!*\
  !*** ../bpl-tools/Components/Typography/GoogleFonts.js ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GoogleFontsNote: () => (/* binding */ GoogleFontsNote),
/* harmony export */   GoogleFontsProvider: () => (/* binding */ GoogleFontsProvider),
/* harmony export */   useGoogleFonts: () => (/* binding */ useGoogleFonts)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _utils_googleFonts__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../utils/googleFonts */ "../bpl-tools/utils/googleFonts.js");

/**
 * Google Fonts note for <Typography />.
 *
 * Typography follows the plugin's Google Fonts switch, setGoogleFonts() in utils/googleFonts.js.
 * That switch is off until the plugin turns it on, and it also decides whether getTypoCSS() builds a
 * Google Font link. So a plugin only calls setGoogleFonts() (in Edit.js and the view script):
 *
 *   setGoogleFonts({ enabled: Boolean(prefixgooglefonts ?? false), settingsUrl: prefixgooglefontsurl ?? '' });
 *
 * While it is off, Typography drops its "Load Google Font" toggle and, once a font is chosen, says the font
 * shows only if the theme or the device has it, with a link to `settingsUrl` (or "ask an administrator" without one).
 *
 * GoogleFontsProvider still works and overrides the switch for the note in its subtree, but it does not
 * change the CSS: prefer setGoogleFonts().
 *
 * @value enabled (required): Whether the plugin loads Google Fonts (Boolean)
 * @value settingsUrl (optional): Where Google Fonts are turned on. Print it for administrators only (String)
 */




const GoogleFontsContext = (0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(null);
const GoogleFontsProvider = GoogleFontsContext.Provider;
const useGoogleFonts = () => (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(GoogleFontsContext) || (0,_utils_googleFonts__WEBPACK_IMPORTED_MODULE_2__.getGoogleFonts)();
const GoogleFontsNote = ({
  settingsUrl
}) => {
  const url = 'string' === typeof settingsUrl ? settingsUrl : '';
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("strong", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Google Fonts are off.', "services-section")), ' ', (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('This font shows only if your theme or the visitor\'s device has it.', "services-section"), ' ', url ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    href: url,
    target: "_blank",
    rel: "noopener noreferrer"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Turn on Google Fonts', "services-section")) : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Ask an administrator to turn on Google Fonts.', "services-section"));
};

/***/ }),

/***/ "../bpl-tools/Components/Typography/Typography.js":
/*!********************************************************!*\
  !*** ../bpl-tools/Components/Typography/Typography.js ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var immer__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! immer */ "../bpl-tools/node_modules/immer/dist/immer.mjs");
/* harmony import */ var _Typography_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Typography.scss */ "../bpl-tools/Components/Typography/Typography.scss");
/* harmony import */ var _Label_Label__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../Label/Label */ "../bpl-tools/Components/Label/Label.js");
/* harmony import */ var _BtnGroup_BtnGroup__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../BtnGroup/BtnGroup */ "../bpl-tools/Components/BtnGroup/BtnGroup.js");
/* harmony import */ var _Deprecated_BDevice_BDevice__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../Deprecated/BDevice/BDevice */ "../bpl-tools/Components/Deprecated/BDevice/BDevice.js");
/* harmony import */ var _utils_options__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../utils/options */ "../bpl-tools/utils/options.js");
/* harmony import */ var _fontLists__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./fontLists */ "../bpl-tools/Components/Typography/fontLists.js");
/* harmony import */ var _options__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./options */ "../bpl-tools/Components/Typography/options.js");
/* harmony import */ var _GoogleFonts__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./GoogleFonts */ "../bpl-tools/Components/Typography/GoogleFonts.js");

/**
 * @props className (optional): 'mt20' (String)
 * @props label (optional): 'Typography' (String)
 * @props typography (required): {fontFamily, fontWeight, fontSize, fontStyle, textTransform, textDecoration, lineHeight, letterSpace} (Object)
 * @props onChange (required): (Function)
 * @props defaults (optional): { fontFamily, fontWeight, fontSize, fontStyle, textTransform, textDecoration, lineHeight, letterSpace } (Object)
 * @props googleFontsNote (optional): overrides the note shown while Google Fonts are off (String|ReactNode)
 *
 * Plugins that keep Google Fonts off until an administrator turns them on wrap their controls in
 * <GoogleFontsProvider> (./GoogleFonts.js) instead of passing anything here.
 */













const Typography = props => {
  const {
    className = '',
    label = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Typography:', "services-section"),
    value,
    onChange,
    defaults = {},
    isFamily = true,
    googleFontsNote = ''
  } = props;
  const defaultVal = {
    fontFamily: 'Default',
    fontCategory: 'sans-serif',
    fontWeight: null,
    isUploadFont: true,
    fontSize: {
      desktop: null,
      tablet: null,
      mobile: null
    },
    fontStyle: null,
    textTransform: null,
    textDecoration: null,
    lineHeight: null,
    letterSpace: null
  };
  const getDefault = property => defaults?.[property] || defaultVal[property];
  const setDefault = property => onChange({
    ...value,
    [property]: getDefault(property)
  });
  const getValue = property => undefined === value?.[property] ? getDefault(property) : value?.[property];
  // const setValue = (property, val) => onChange({ ...value, [property]: val });
  // The note is about loading the chosen font, so it shows only once a font is chosen.
  const hasFontFamily = !!getValue('fontFamily') && 'Default' !== getValue('fontFamily');

  // The plugin's setGoogleFonts() switch (or a <GoogleFontsProvider>): while it is off, a note replaces the "Load Google Font" toggle.
  // isUploadFont defaults to true, the same as in getTypoCSS(), so the toggle shows what the CSS does.
  const googleFonts = (0,_GoogleFonts__WEBPACK_IMPORTED_MODULE_4__.useGoogleFonts)();
  const fontNote = googleFontsNote || (googleFonts && !googleFonts.enabled ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_GoogleFonts__WEBPACK_IMPORTED_MODULE_4__.GoogleFontsNote, {
    settingsUrl: googleFonts.settingsUrl
  }) : '');
  const resetValue = property => value?.[property] && value?.[property] !== getDefault(property) && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
    icon: "image-rotate",
    className: "bPlResetVal",
    onClick: () => setDefault(property)
  });

  // Font family searching
  const [device, setDevice] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('desktop');
  const [query, setQuery] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [isSearching, setIsSearching] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const searchFonts = _fontLists__WEBPACK_IMPORTED_MODULE_5__["default"].filter(({
    family
  }) => family.toLowerCase().includes(query.toLowerCase()));

  // Get Font weights
  const fontWeights = () => {
    const currentFontWeights = _fontLists__WEBPACK_IMPORTED_MODULE_5__["default"].find(font => font.family === getValue('fontFamily'))?.variants;
    let weights = [];
    currentFontWeights?.map(weight => weights?.push({
      label: weight,
      value: weight
    }));
    return 0 === weights.length ? [400] : weights;
  };
  const setValue = (property, val, otherProperty) => {
    const newTypo = (0,immer__WEBPACK_IMPORTED_MODULE_6__.produce)(value, draft => {
      if (otherProperty) {
        draft[property] = {
          ...draft[property],
          [otherProperty]: val
        };
      } else {
        draft[property] = val;
      }
    });
    onChange(newTypo);
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
    className: `bPlDropdown ${className}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_7__["default"], {
    className: ""
  }, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Dropdown, {
    className: "bPlDropdownContainer",
    contentClassName: "bPlDropdownPopover",
    popoverProps: {
      placement: 'bottom-end'
    },
    renderToggle: ({
      isOpen,
      onToggle
    }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
      icon: "admin-customizer",
      onClick: onToggle,
      "aria-expanded": isOpen
    }),
    renderContent: () => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, isFamily ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
      className: "bPlTypoFontTitle"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_7__["default"], {
      className: ""
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Font Family:', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_7__["default"], {
      className: ""
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Weight:', "services-section"))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
      className: "bPlTypoFont"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "bPlTypoFontSelect"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
      type: "search",
      value: query,
      onClick: () => setIsSearching(!isSearching),
      placeholder: getValue('fontFamily') || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Search Font', "services-section"),
      onChange: e => setQuery(e.target.value)
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
      className: `dashicon dashicons dashicons-${isSearching ? 'arrow-up' : 'arrow-down'} `,
      onClick: () => setIsSearching(!isSearching)
    }), isSearching && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("ul", {
      className: "bPlTypoFontLists"
    }, searchFonts?.map(font => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("li", {
      key: font?.family,
      onClick: () => {
        onChange({
          ...value,
          ['fontFamily']: font?.family,
          ['fontCategory']: font?.category || 'sans-serif',
          ['fontWeight']: 400,
          ['fontVariant']: 400
        });
        setQuery('');
        setIsSearching(false);
      }
    }, font?.family)))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.SelectControl, {
      value: getValue('fontVariant') || '',
      onChange: val => {
        onChange({
          ...value,
          ['fontWeight']: parseInt(val?.replace('00i', '00')),
          ['fontVariant']: val
        });
      },
      options: fontWeights()
    })), fontNote ? hasFontFamily && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", {
      className: "mt10 bPlTypoFontNote"
    }, fontNote) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.ToggleControl, {
      className: "mt10",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Load Google Font', "services-section"),
      checked: getValue('isUploadFont'),
      onChange: val => setValue('isUploadFont', val),
      __nextHasNoMarginBottom: true
    })) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_7__["default"], {
      className: ""
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Weight:', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.SelectControl, {
      value: getValue('fontWeight') || '',
      onChange: val => setValue('fontWeight', val),
      options: fontWeights()
    })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Flex, {
      className: "mt20"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_7__["default"], {
      className: ""
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Font Size:', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Deprecated_BDevice_BDevice__WEBPACK_IMPORTED_MODULE_8__["default"], {
      device: device,
      onChange: val => setDevice(val)
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.__experimentalUnitControl, {
      value: getValue('fontSize')?.[device] || getValue('fontSize'),
      onChange: val => setValue('fontSize', val, device),
      units: [(0,_utils_options__WEBPACK_IMPORTED_MODULE_9__.pxUnit)(16), (0,_utils_options__WEBPACK_IMPORTED_MODULE_9__.remUnit)(1), (0,_utils_options__WEBPACK_IMPORTED_MODULE_9__.emUnit)(1), (0,_utils_options__WEBPACK_IMPORTED_MODULE_9__.vwUnit)(0.85)],
      style: {
        width: '100px'
      }
    })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
      className: "mt20"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_7__["default"], {
      className: ""
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Font Style:', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.SelectControl, {
      value: getValue('fontStyle') || '',
      onChange: val => setValue('fontStyle', val),
      options: _options__WEBPACK_IMPORTED_MODULE_10__.fontStyles
    }), resetValue('fontStyle')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
      className: "mt20"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_7__["default"], {
      className: "mt5"
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Text Transform:', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_BtnGroup_BtnGroup__WEBPACK_IMPORTED_MODULE_11__["default"], {
      value: getValue('textTransform'),
      onChange: val => setValue('textTransform', val),
      options: _options__WEBPACK_IMPORTED_MODULE_10__.textTransforms,
      isTextIcon: true
    })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
      className: "mt20"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_7__["default"], {
      className: ""
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Text Decoration:', "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.SelectControl, {
      value: getValue('textDecoration') || '',
      onChange: val => setValue('textDecoration', val),
      options: _options__WEBPACK_IMPORTED_MODULE_10__.textDecorations
    }), resetValue('textDecoration')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
      className: "mt20"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.__experimentalUnitControl, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Line Height:', "services-section"),
      labelPosition: "left",
      value: getValue('lineHeight'),
      onChange: val => setValue('lineHeight', val),
      units: [(0,_utils_options__WEBPACK_IMPORTED_MODULE_9__.pxUnit)(24), (0,_utils_options__WEBPACK_IMPORTED_MODULE_9__.perUnit)(135), (0,_utils_options__WEBPACK_IMPORTED_MODULE_9__.emUnit)(2), (0,_utils_options__WEBPACK_IMPORTED_MODULE_9__.remUnit)(2)],
      isResetValueOnUnitChange: true
    }), resetValue('lineHeight')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
      className: "mt20"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.__experimentalUnitControl, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Letter Spacing:', "services-section"),
      labelPosition: "left",
      value: getValue('letterSpace'),
      onChange: val => setValue('letterSpace', val),
      units: [(0,_utils_options__WEBPACK_IMPORTED_MODULE_9__.pxUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_9__.emUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_9__.remUnit)()]
    }), resetValue('letterSpace')))
  }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Typography);

/***/ }),

/***/ "../bpl-tools/Components/Typography/Typography.scss":
/*!**********************************************************!*\
  !*** ../bpl-tools/Components/Typography/Typography.scss ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/Typography/fontLists.js":
/*!*******************************************************!*\
  !*** ../bpl-tools/Components/Typography/fontLists.js ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ([{
  family: 'Default',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'ABeeZee',
  variants: [400, '400i'],
  category: 'sans-serif'
}, {
  family: 'Abel',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Abhaya Libre',
  variants: [400, 500, 600, 700, 800],
  category: 'serif'
}, {
  family: 'Abril Fatface',
  variants: [400],
  category: 'display'
}, {
  family: 'Aclonica',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Acme',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Actor',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Adamina',
  variants: [400],
  category: 'serif'
}, {
  family: 'Advent Pro',
  variants: [100, 200, 300, 400, 500, 600, 700],
  category: 'sans-serif'
}, {
  family: 'Aguafina Script',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Akaya Kanadaka',
  variants: [400],
  category: 'display'
}, {
  family: 'Akaya Telivigala',
  variants: [400],
  category: 'display'
}, {
  family: 'Akronim',
  variants: [400],
  category: 'display'
}, {
  family: 'Aladin',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Alata',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Alatsi',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Aldrich',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Alef',
  variants: [400, 700],
  category: 'sans-serif'
}, {
  family: 'Alegreya',
  variants: [400, 500, 600, 700, 800, 900, '400i', '500i', '600i', '700i', '800i', '900i'],
  category: 'serif'
}, {
  family: 'Alegreya SC',
  variants: [400, '400i', 500, '500i', 700, '700i', 800, '800i', 900, '900i'],
  category: 'serif'
}, {
  family: 'Alegreya Sans',
  variants: [100, '100i', 300, '300i', 400, '400i', 500, '500i', 700, '700i', 800, '800i', 900, '900i'],
  category: 'sans-serif'
}, {
  family: 'Alegreya Sans SC',
  variants: [100, '100i', 300, '300i', 400, '400i', 500, '500i', 700, '700i', 800, '800i', 900, '900i'],
  category: 'sans-serif'
}, {
  family: 'Aleo',
  variants: [300, '300i', 400, '400i', 700, '700i'],
  category: 'serif'
}, {
  family: 'Alex Brush',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Alfa Slab One',
  variants: [400],
  category: 'display'
}, {
  family: 'Alice',
  variants: [400],
  category: 'serif'
}, {
  family: 'Alike',
  variants: [400],
  category: 'serif'
}, {
  family: 'Alike Angular',
  variants: [400],
  category: 'serif'
}, {
  family: 'Allan',
  variants: [400, 700],
  category: 'display'
}, {
  family: 'Allerta',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Allerta Stencil',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Allura',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Almarai',
  variants: [300, 400, 700, 800],
  category: 'sans-serif'
}, {
  family: 'Almendra',
  variants: [400, '400i', 700, '700i'],
  category: 'serif'
}, {
  family: 'Almendra Display',
  variants: [400],
  category: 'display'
}, {
  family: 'Almendra SC',
  variants: [400],
  category: 'serif'
}, {
  family: 'Amarante',
  variants: [400],
  category: 'display'
}, {
  family: 'Amaranth',
  variants: [400, '400i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Amatic SC',
  variants: [400, 700],
  category: 'handwriting'
}, {
  family: 'Amethysta',
  variants: [400],
  category: 'serif'
}, {
  family: 'Amiko',
  variants: [400, 600, 700],
  category: 'sans-serif'
}, {
  family: 'Amiri',
  variants: [400, '400i', 700, '700i'],
  category: 'serif'
}, {
  family: 'Amita',
  variants: [400, 700],
  category: 'handwriting'
}, {
  family: 'Anaheim',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Andada',
  variants: [400],
  category: 'serif'
}, {
  family: 'Andika',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Andika New Basic',
  variants: [400, '400i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Angkor',
  variants: [400],
  category: 'display'
}, {
  family: 'Annie Use Your Telescope',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Anonymous Pro',
  variants: [400, '400i', 700, '700i'],
  category: 'monospace'
}, {
  family: 'Antic',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Antic Didone',
  variants: [400],
  category: 'serif'
}, {
  family: 'Antic Slab',
  variants: [400],
  category: 'serif'
}, {
  family: 'Anton',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Antonio',
  variants: [100, 200, 300, 400, 500, 600, 700],
  category: 'sans-serif'
}, {
  family: 'Arapey',
  variants: [400, '400i'],
  category: 'serif'
}, {
  family: 'Arbutus',
  variants: [400],
  category: 'display'
}, {
  family: 'Arbutus Slab',
  variants: [400],
  category: 'serif'
}, {
  family: 'Architects Daughter',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Archivo',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900, '100i', '200i', '300i', '400i', '500i', '600i', '700i', '800i', '900i'],
  category: 'sans-serif'
}, {
  family: 'Archivo Black',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Archivo Narrow',
  variants: [400, '400i', 500, '500i', 600, '600i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Aref Ruqaa',
  variants: [400, 700],
  category: 'serif'
}, {
  family: 'Arima Madurai',
  variants: [100, 200, 300, 400, 500, 700, 800, 900],
  category: 'display'
}, {
  family: 'Arimo',
  variants: [400, 500, 600, 700, '400i', '500i', '600i', '700i'],
  category: 'sans-serif'
}, {
  family: 'Arizonia',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Armata',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Arsenal',
  variants: [400, '400i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Artifika',
  variants: [400],
  category: 'serif'
}, {
  family: 'Arvo',
  variants: [400, '400i', 700, '700i'],
  category: 'serif'
}, {
  family: 'Arya',
  variants: [400, 700],
  category: 'sans-serif'
}, {
  family: 'Asap',
  variants: [400, 500, 600, 700, '400i', '500i', '600i', '700i'],
  category: 'sans-serif'
}, {
  family: 'Asap Condensed',
  variants: [400, '400i', 500, '500i', 600, '600i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Asar',
  variants: [400],
  category: 'serif'
}, {
  family: 'Asset',
  variants: [400],
  category: 'display'
}, {
  family: 'Assistant',
  variants: [200, 300, 400, 500, 600, 700, 800],
  category: 'sans-serif'
}, {
  family: 'Astloch',
  variants: [400, 700],
  category: 'display'
}, {
  family: 'Asul',
  variants: [400, 700],
  category: 'sans-serif'
}, {
  family: 'Athiti',
  variants: [200, 300, 400, 500, 600, 700],
  category: 'sans-serif'
}, {
  family: 'Atma',
  variants: [300, 400, 500, 600, 700],
  category: 'display'
}, {
  family: 'Atomic Age',
  variants: [400],
  category: 'display'
}, {
  family: 'Aubrey',
  variants: [400],
  category: 'display'
}, {
  family: 'Audiowide',
  variants: [400],
  category: 'display'
}, {
  family: 'Autour One',
  variants: [400],
  category: 'display'
}, {
  family: 'Average',
  variants: [400],
  category: 'serif'
}, {
  family: 'Average Sans',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Averia Gruesa Libre',
  variants: [400],
  category: 'display'
}, {
  family: 'Averia Libre',
  variants: [300, '300i', 400, '400i', 700, '700i'],
  category: 'display'
}, {
  family: 'Averia Sans Libre',
  variants: [300, '300i', 400, '400i', 700, '700i'],
  category: 'display'
}, {
  family: 'Averia Serif Libre',
  variants: [300, '300i', 400, '400i', 700, '700i'],
  category: 'display'
}, {
  family: 'B612',
  variants: [400, '400i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'B612 Mono',
  variants: [400, '400i', 700, '700i'],
  category: 'monospace'
}, {
  family: 'Bad Script',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Bahiana',
  variants: [400],
  category: 'display'
}, {
  family: 'Bahianita',
  variants: [400],
  category: 'display'
}, {
  family: 'Bai Jamjuree',
  variants: [200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Ballet',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Baloo 2',
  variants: [400, 500, 600, 700, 800],
  category: 'display'
}, {
  family: 'Baloo Bhai 2',
  variants: [400, 500, 600, 700, 800],
  category: 'display'
}, {
  family: 'Baloo Bhaina 2',
  variants: [400, 500, 600, 700, 800],
  category: 'display'
}, {
  family: 'Baloo Chettan 2',
  variants: [400, 500, 600, 700, 800],
  category: 'display'
}, {
  family: 'Baloo Da 2',
  variants: [400, 500, 600, 700, 800],
  category: 'display'
}, {
  family: 'Baloo Paaji 2',
  variants: [400, 500, 600, 700, 800],
  category: 'display'
}, {
  family: 'Baloo Tamma 2',
  variants: [400, 500, 600, 700, 800],
  category: 'display'
}, {
  family: 'Baloo Tammudu 2',
  variants: [400, 500, 600, 700, 800],
  category: 'display'
}, {
  family: 'Baloo Thambi 2',
  variants: [400, 500, 600, 700, 800],
  category: 'display'
}, {
  family: 'Balsamiq Sans',
  variants: [400, '400i', 700, '700i'],
  category: 'display'
}, {
  family: 'Balthazar',
  variants: [400],
  category: 'serif'
}, {
  family: 'Bangers',
  variants: [400],
  category: 'display'
}, {
  family: 'Barlow',
  variants: [100, '100i', 200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i', 800, '800i', 900, '900i'],
  category: 'sans-serif'
}, {
  family: 'Barlow Condensed',
  variants: [100, '100i', 200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i', 800, '800i', 900, '900i'],
  category: 'sans-serif'
}, {
  family: 'Barlow Semi Condensed',
  variants: [100, '100i', 200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i', 800, '800i', 900, '900i'],
  category: 'sans-serif'
}, {
  family: 'Barriecito',
  variants: [400],
  category: 'display'
}, {
  family: 'Barrio',
  variants: [400],
  category: 'display'
}, {
  family: 'Basic',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Baskervville',
  variants: [400, '400i'],
  category: 'serif'
}, {
  family: 'Battambang',
  variants: [400, 700],
  category: 'display'
}, {
  family: 'Baumans',
  variants: [400],
  category: 'display'
}, {
  family: 'Bayon',
  variants: [400],
  category: 'display'
}, {
  family: 'Be Vietnam',
  variants: [100, '100i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i', 800, '800i'],
  category: 'sans-serif'
}, {
  family: 'Bebas Neue',
  variants: [400],
  category: 'display'
}, {
  family: 'Belgrano',
  variants: [400],
  category: 'serif'
}, {
  family: 'Bellefair',
  variants: [400],
  category: 'serif'
}, {
  family: 'Belleza',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Bellota',
  variants: [300, '300i', 400, '400i', 700, '700i'],
  category: 'display'
}, {
  family: 'Bellota Text',
  variants: [300, '300i', 400, '400i', 700, '700i'],
  category: 'display'
}, {
  family: 'BenchNine',
  variants: [300, 400, 700],
  category: 'sans-serif'
}, {
  family: 'Benne',
  variants: [400],
  category: 'serif'
}, {
  family: 'Bentham',
  variants: [400],
  category: 'serif'
}, {
  family: 'Berkshire Swash',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Beth Ellen',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Bevan',
  variants: [400],
  category: 'display'
}, {
  family: 'Big Shoulders Display',
  variants: [100, 300, 400, 500, 600, 700, 800, 900],
  category: 'display'
}, {
  family: 'Big Shoulders Inline Display',
  variants: [100, 300, 400, 500, 600, 700, 800, 900],
  category: 'display'
}, {
  family: 'Big Shoulders Inline Text',
  variants: [100, 300, 400, 500, 600, 700, 800, 900],
  category: 'display'
}, {
  family: 'Big Shoulders Stencil Display',
  variants: [100, 300, 400, 500, 600, 700, 800, 900],
  category: 'display'
}, {
  family: 'Big Shoulders Stencil Text',
  variants: [100, 300, 400, 500, 600, 700, 800, 900],
  category: 'display'
}, {
  family: 'Big Shoulders Text',
  variants: [100, 300, 400, 500, 600, 700, 800, 900],
  category: 'display'
}, {
  family: 'Bigelow Rules',
  variants: [400],
  category: 'display'
}, {
  family: 'Bigshot One',
  variants: [400],
  category: 'display'
}, {
  family: 'Bilbo',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Bilbo Swash Caps',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'BioRhyme',
  variants: [200, 300, 400, 700, 800],
  category: 'serif'
}, {
  family: 'BioRhyme Expanded',
  variants: [200, 300, 400, 700, 800],
  category: 'serif'
}, {
  family: 'Biryani',
  variants: [200, 300, 400, 600, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'Bitter',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900, '100i', '200i', '300i', '400i', '500i', '600i', '700i', '800i', '900i'],
  category: 'serif'
}, {
  family: 'Black And White Picture',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Black Han Sans',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Black Ops One',
  variants: [400],
  category: 'display'
}, {
  family: 'Blinker',
  variants: [100, 200, 300, 400, 600, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'Bodoni Moda',
  variants: [400, 500, 600, 700, 800, 900, '400i', '500i', '600i', '700i', '800i', '900i'],
  category: 'serif'
}, {
  family: 'Bokor',
  variants: [400],
  category: 'display'
}, {
  family: 'Bonbon',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Boogaloo',
  variants: [400],
  category: 'display'
}, {
  family: 'Bowlby One',
  variants: [400],
  category: 'display'
}, {
  family: 'Bowlby One SC',
  variants: [400],
  category: 'display'
}, {
  family: 'Brawler',
  variants: [400],
  category: 'serif'
}, {
  family: 'Bree Serif',
  variants: [400],
  category: 'serif'
}, {
  family: 'Brygada 1918',
  variants: [400, 500, 600, 700, '400i', '500i', '600i', '700i'],
  category: 'serif'
}, {
  family: 'Bubblegum Sans',
  variants: [400],
  category: 'display'
}, {
  family: 'Bubbler One',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Buda',
  variants: [300, 400],
  category: 'display'
}, {
  family: 'Buenard',
  variants: [400, 700],
  category: 'serif'
}, {
  family: 'Bungee',
  variants: [400],
  category: 'display'
}, {
  family: 'Bungee Hairline',
  variants: [400],
  category: 'display'
}, {
  family: 'Bungee Inline',
  variants: [400],
  category: 'display'
}, {
  family: 'Bungee Outline',
  variants: [400],
  category: 'display'
}, {
  family: 'Bungee Shade',
  variants: [400],
  category: 'display'
}, {
  family: 'Butcherman',
  variants: [400],
  category: 'display'
}, {
  family: 'Butterfly Kids',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Cabin',
  variants: [400, 500, 600, 700, '400i', '500i', '600i', '700i'],
  category: 'sans-serif'
}, {
  family: 'Cabin Condensed',
  variants: [400, 500, 600, 700],
  category: 'sans-serif'
}, {
  family: 'Cabin Sketch',
  variants: [400, 700],
  category: 'display'
}, {
  family: 'Caesar Dressing',
  variants: [400],
  category: 'display'
}, {
  family: 'Cagliostro',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Cairo',
  variants: [200, 300, 400, 600, 700, 900],
  category: 'sans-serif'
}, {
  family: 'Caladea',
  variants: [400, '400i', 700, '700i'],
  category: 'serif'
}, {
  family: 'Calistoga',
  variants: [400],
  category: 'display'
}, {
  family: 'Calligraffitti',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Cambay',
  variants: [400, '400i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Cambo',
  variants: [400],
  category: 'serif'
}, {
  family: 'Candal',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Cantarell',
  variants: [400, '400i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Cantata One',
  variants: [400],
  category: 'serif'
}, {
  family: 'Cantora One',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Capriola',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Cardo',
  variants: [400, '400i', 700],
  category: 'serif'
}, {
  family: 'Carme',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Carrois Gothic',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Carrois Gothic SC',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Carter One',
  variants: [400],
  category: 'display'
}, {
  family: 'Castoro',
  variants: [400, '400i'],
  category: 'serif'
}, {
  family: 'Catamaran',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'Caudex',
  variants: [400, '400i', 700, '700i'],
  category: 'serif'
}, {
  family: 'Caveat',
  variants: [400, 500, 600, 700],
  category: 'handwriting'
}, {
  family: 'Caveat Brush',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Cedarville Cursive',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Ceviche One',
  variants: [400],
  category: 'display'
}, {
  family: 'Chakra Petch',
  variants: [300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Changa',
  variants: [200, 300, 400, 500, 600, 700, 800],
  category: 'sans-serif'
}, {
  family: 'Changa One',
  variants: [400, '400i'],
  category: 'display'
}, {
  family: 'Chango',
  variants: [400],
  category: 'display'
}, {
  family: 'Charm',
  variants: [400, 700],
  category: 'handwriting'
}, {
  family: 'Charmonman',
  variants: [400, 700],
  category: 'handwriting'
}, {
  family: 'Chathura',
  variants: [100, 300, 400, 700, 800],
  category: 'sans-serif'
}, {
  family: 'Chau Philomene One',
  variants: [400, '400i'],
  category: 'sans-serif'
}, {
  family: 'Chela One',
  variants: [400],
  category: 'display'
}, {
  family: 'Chelsea Market',
  variants: [400],
  category: 'display'
}, {
  family: 'Chenla',
  variants: [400],
  category: 'display'
}, {
  family: 'Cherry Cream Soda',
  variants: [400],
  category: 'display'
}, {
  family: 'Cherry Swash',
  variants: [400, 700],
  category: 'display'
}, {
  family: 'Chewy',
  variants: [400],
  category: 'display'
}, {
  family: 'Chicle',
  variants: [400],
  category: 'display'
}, {
  family: 'Chilanka',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Chivo',
  variants: [300, '300i', 400, '400i', 700, '700i', 900, '900i'],
  category: 'sans-serif'
}, {
  family: 'Chonburi',
  variants: [400],
  category: 'display'
}, {
  family: 'Cinzel',
  variants: [400, 500, 600, 700, 800, 900],
  category: 'serif'
}, {
  family: 'Cinzel Decorative',
  variants: [400, 700, 900],
  category: 'display'
}, {
  family: 'Clicker Script',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Coda',
  variants: [400, 800],
  category: 'display'
}, {
  family: 'Coda Caption',
  variants: [400, 800],
  category: 'sans-serif'
}, {
  family: 'Codystar',
  variants: [300, 400],
  category: 'display'
}, {
  family: 'Coiny',
  variants: [400],
  category: 'display'
}, {
  family: 'Combo',
  variants: [400],
  category: 'display'
}, {
  family: 'Comfortaa',
  variants: [300, 400, 500, 600, 700],
  category: 'display'
}, {
  family: 'Comic Neue',
  variants: [300, '300i', 400, '400i', 700, '700i'],
  category: 'handwriting'
}, {
  family: 'Coming Soon',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Commissioner',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'Concert One',
  variants: [400],
  category: 'display'
}, {
  family: 'Condiment',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Content',
  variants: [400, 700],
  category: 'display'
}, {
  family: 'Contrail One',
  variants: [400],
  category: 'display'
}, {
  family: 'Convergence',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Cookie',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Copse',
  variants: [400],
  category: 'serif'
}, {
  family: 'Corben',
  variants: [400, 700],
  category: 'display'
}, {
  family: 'Cormorant',
  variants: [300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i'],
  category: 'serif'
}, {
  family: 'Cormorant Garamond',
  variants: [300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i'],
  category: 'serif'
}, {
  family: 'Cormorant Infant',
  variants: [300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i'],
  category: 'serif'
}, {
  family: 'Cormorant SC',
  variants: [300, 400, 500, 600, 700],
  category: 'serif'
}, {
  family: 'Cormorant Unicase',
  variants: [300, 400, 500, 600, 700],
  category: 'serif'
}, {
  family: 'Cormorant Upright',
  variants: [300, 400, 500, 600, 700],
  category: 'serif'
}, {
  family: 'Courgette',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Courier Prime',
  variants: [400, '400i', 700, '700i'],
  category: 'monospace'
}, {
  family: 'Cousine',
  variants: [400, '400i', 700, '700i'],
  category: 'monospace'
}, {
  family: 'Coustard',
  variants: [400, 900],
  category: 'serif'
}, {
  family: 'Covered By Your Grace',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Crafty Girls',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Creepster',
  variants: [400],
  category: 'display'
}, {
  family: 'Crete Round',
  variants: [400, '400i'],
  category: 'serif'
}, {
  family: 'Crimson Pro',
  variants: [200, 300, 400, 500, 600, 700, 800, 900, '200i', '300i', '400i', '500i', '600i', '700i', '800i', '900i'],
  category: 'serif'
}, {
  family: 'Crimson Text',
  variants: [400, '400i', 600, '600i', 700, '700i'],
  category: 'serif'
}, {
  family: 'Croissant One',
  variants: [400],
  category: 'display'
}, {
  family: 'Crushed',
  variants: [400],
  category: 'display'
}, {
  family: 'Cuprum',
  variants: [400, 500, 600, 700, '400i', '500i', '600i', '700i'],
  category: 'sans-serif'
}, {
  family: 'Cute Font',
  variants: [400],
  category: 'display'
}, {
  family: 'Cutive',
  variants: [400],
  category: 'serif'
}, {
  family: 'Cutive Mono',
  variants: [400],
  category: 'monospace'
}, {
  family: 'DM Mono',
  variants: [300, '300i', 400, '400i', 500, '500i'],
  category: 'monospace'
}, {
  family: 'DM Sans',
  variants: [400, '400i', 500, '500i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'DM Serif Display',
  variants: [400, '400i'],
  category: 'serif'
}, {
  family: 'DM Serif Text',
  variants: [400, '400i'],
  category: 'serif'
}, {
  family: 'Damion',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Dancing Script',
  variants: [400, 500, 600, 700],
  category: 'handwriting'
}, {
  family: 'Dangrek',
  variants: [400],
  category: 'display'
}, {
  family: 'Darker Grotesque',
  variants: [300, 400, 500, 600, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'David Libre',
  variants: [400, 500, 700],
  category: 'serif'
}, {
  family: 'Dawning of a New Day',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Days One',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Dekko',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Dela Gothic One',
  variants: [400],
  category: 'display'
}, {
  family: 'Delius',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Delius Swash Caps',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Delius Unicase',
  variants: [400, 700],
  category: 'handwriting'
}, {
  family: 'Della Respira',
  variants: [400],
  category: 'serif'
}, {
  family: 'Denk One',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Devonshire',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Dhurjati',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Didact Gothic',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Diplomata',
  variants: [400],
  category: 'display'
}, {
  family: 'Diplomata SC',
  variants: [400],
  category: 'display'
}, {
  family: 'Do Hyeon',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Dokdo',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Domine',
  variants: [400, 500, 600, 700],
  category: 'serif'
}, {
  family: 'Donegal One',
  variants: [400],
  category: 'serif'
}, {
  family: 'Doppio One',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Dorsa',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Dosis',
  variants: [200, 300, 400, 500, 600, 700, 800],
  category: 'sans-serif'
}, {
  family: 'DotGothic16',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Dr Sugiyama',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Duru Sans',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Dynalight',
  variants: [400],
  category: 'display'
}, {
  family: 'EB Garamond',
  variants: [400, 500, 600, 700, 800, '400i', '500i', '600i', '700i', '800i'],
  category: 'serif'
}, {
  family: 'Eagle Lake',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'East Sea Dokdo',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Eater',
  variants: [400],
  category: 'display'
}, {
  family: 'Economica',
  variants: [400, '400i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Eczar',
  variants: [400, 500, 600, 700, 800],
  category: 'serif'
}, {
  family: 'El Messiri',
  variants: [400, 500, 600, 700],
  category: 'sans-serif'
}, {
  family: 'Electrolize',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Elsie',
  variants: [400, 900],
  category: 'display'
}, {
  family: 'Elsie Swash Caps',
  variants: [400, 900],
  category: 'display'
}, {
  family: 'Emblema One',
  variants: [400],
  category: 'display'
}, {
  family: 'Emilys Candy',
  variants: [400],
  category: 'display'
}, {
  family: 'Encode Sans',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'Encode Sans Condensed',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'Encode Sans Expanded',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'Encode Sans Semi Condensed',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'Encode Sans Semi Expanded',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'Engagement',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Englebert',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Enriqueta',
  variants: [400, 500, 600, 700],
  category: 'serif'
}, {
  family: 'Epilogue',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900, '100i', '200i', '300i', '400i', '500i', '600i', '700i', '800i', '900i'],
  category: 'sans-serif'
}, {
  family: 'Erica One',
  variants: [400],
  category: 'display'
}, {
  family: 'Esteban',
  variants: [400],
  category: 'serif'
}, {
  family: 'Euphoria Script',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Ewert',
  variants: [400],
  category: 'display'
}, {
  family: 'Exo',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900, '100i', '200i', '300i', '400i', '500i', '600i', '700i', '800i', '900i'],
  category: 'sans-serif'
}, {
  family: 'Exo 2',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900, '100i', '200i', '300i', '400i', '500i', '600i', '700i', '800i', '900i'],
  category: 'sans-serif'
}, {
  family: 'Expletus Sans',
  variants: [400, '400i', 500, '500i', 600, '600i', 700, '700i'],
  category: 'display'
}, {
  family: 'Fahkwang',
  variants: [200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Fanwood Text',
  variants: [400, '400i'],
  category: 'serif'
}, {
  family: 'Farro',
  variants: [300, 400, 500, 700],
  category: 'sans-serif'
}, {
  family: 'Farsan',
  variants: [400],
  category: 'display'
}, {
  family: 'Fascinate',
  variants: [400],
  category: 'display'
}, {
  family: 'Fascinate Inline',
  variants: [400],
  category: 'display'
}, {
  family: 'Faster One',
  variants: [400],
  category: 'display'
}, {
  family: 'Fasthand',
  variants: [400],
  category: 'serif'
}, {
  family: 'Fauna One',
  variants: [400],
  category: 'serif'
}, {
  family: 'Faustina',
  variants: [400, 500, 600, 700, '400i', '500i', '600i', '700i'],
  category: 'serif'
}, {
  family: 'Federant',
  variants: [400],
  category: 'display'
}, {
  family: 'Federo',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Felipa',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Fenix',
  variants: [400],
  category: 'serif'
}, {
  family: 'Finger Paint',
  variants: [400],
  category: 'display'
}, {
  family: 'Fira Code',
  variants: [300, 400, 500, 600, 700],
  category: 'monospace'
}, {
  family: 'Fira Mono',
  variants: [400, 500, 700],
  category: 'monospace'
}, {
  family: 'Fira Sans',
  variants: [100, '100i', 200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i', 800, '800i', 900, '900i'],
  category: 'sans-serif'
}, {
  family: 'Fira Sans Condensed',
  variants: [100, '100i', 200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i', 800, '800i', 900, '900i'],
  category: 'sans-serif'
}, {
  family: 'Fira Sans Extra Condensed',
  variants: [100, '100i', 200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i', 800, '800i', 900, '900i'],
  category: 'sans-serif'
}, {
  family: 'Fjalla One',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Fjord One',
  variants: [400],
  category: 'serif'
}, {
  family: 'Flamenco',
  variants: [300, 400],
  category: 'display'
}, {
  family: 'Flavors',
  variants: [400],
  category: 'display'
}, {
  family: 'Fondamento',
  variants: [400, '400i'],
  category: 'handwriting'
}, {
  family: 'Fontdiner Swanky',
  variants: [400],
  category: 'display'
}, {
  family: 'Forum',
  variants: [400],
  category: 'display'
}, {
  family: 'Francois One',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Frank Ruhl Libre',
  variants: [300, 400, 500, 700, 900],
  category: 'serif'
}, {
  family: 'Fraunces',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900, '100i', '200i', '300i', '400i', '500i', '600i', '700i', '800i', '900i'],
  category: 'serif'
}, {
  family: 'Freckle Face',
  variants: [400],
  category: 'display'
}, {
  family: 'Fredericka the Great',
  variants: [400],
  category: 'display'
}, {
  family: 'Fredoka One',
  variants: [400],
  category: 'display'
}, {
  family: 'Freehand',
  variants: [400],
  category: 'display'
}, {
  family: 'Fresca',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Frijole',
  variants: [400],
  category: 'display'
}, {
  family: 'Fruktur',
  variants: [400],
  category: 'display'
}, {
  family: 'Fugaz One',
  variants: [400],
  category: 'display'
}, {
  family: 'GFS Didot',
  variants: [400],
  category: 'serif'
}, {
  family: 'GFS Neohellenic',
  variants: [400, '400i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Gabriela',
  variants: [400],
  category: 'serif'
}, {
  family: 'Gaegu',
  variants: [300, 400, 700],
  category: 'handwriting'
}, {
  family: 'Gafata',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Galada',
  variants: [400],
  category: 'display'
}, {
  family: 'Galdeano',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Galindo',
  variants: [400],
  category: 'display'
}, {
  family: 'Gamja Flower',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Gayathri',
  variants: [100, 400, 700],
  category: 'sans-serif'
}, {
  family: 'Gelasio',
  variants: [400, '400i', 500, '500i', 600, '600i', 700, '700i'],
  category: 'serif'
}, {
  family: 'Gentium Basic',
  variants: [400, '400i', 700, '700i'],
  category: 'serif'
}, {
  family: 'Gentium Book Basic',
  variants: [400, '400i', 700, '700i'],
  category: 'serif'
}, {
  family: 'Geo',
  variants: [400, '400i'],
  category: 'sans-serif'
}, {
  family: 'Geostar',
  variants: [400],
  category: 'display'
}, {
  family: 'Geostar Fill',
  variants: [400],
  category: 'display'
}, {
  family: 'Germania One',
  variants: [400],
  category: 'display'
}, {
  family: 'Gidugu',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Gilda Display',
  variants: [400],
  category: 'serif'
}, {
  family: 'Girassol',
  variants: [400],
  category: 'display'
}, {
  family: 'Give You Glory',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Glass Antiqua',
  variants: [400],
  category: 'display'
}, {
  family: 'Glegoo',
  variants: [400, 700],
  category: 'serif'
}, {
  family: 'Gloria Hallelujah',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Goblin One',
  variants: [400],
  category: 'display'
}, {
  family: 'Gochi Hand',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Goldman',
  variants: [400, 700],
  category: 'display'
}, {
  family: 'Gorditas',
  variants: [400, 700],
  category: 'display'
}, {
  family: 'Gothic A1',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'Gotu',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Goudy Bookletter 1911',
  variants: [400],
  category: 'serif'
}, {
  family: 'Graduate',
  variants: [400],
  category: 'display'
}, {
  family: 'Grand Hotel',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Grandstander',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900, '100i', '200i', '300i', '400i', '500i', '600i', '700i', '800i', '900i'],
  category: 'display'
}, {
  family: 'Gravitas One',
  variants: [400],
  category: 'display'
}, {
  family: 'Great Vibes',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Grenze',
  variants: [100, '100i', 200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i', 800, '800i', 900, '900i'],
  category: 'serif'
}, {
  family: 'Grenze Gotisch',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  category: 'display'
}, {
  family: 'Griffy',
  variants: [400],
  category: 'display'
}, {
  family: 'Gruppo',
  variants: [400],
  category: 'display'
}, {
  family: 'Gudea',
  variants: [400, '400i', 700],
  category: 'sans-serif'
}, {
  family: 'Gugi',
  variants: [400],
  category: 'display'
}, {
  family: 'Gupter',
  variants: [400, 500, 700],
  category: 'serif'
}, {
  family: 'Gurajada',
  variants: [400],
  category: 'serif'
}, {
  family: 'Habibi',
  variants: [400],
  category: 'serif'
}, {
  family: 'Hachi Maru Pop',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Halant',
  variants: [300, 400, 500, 600, 700],
  category: 'serif'
}, {
  family: 'Hammersmith One',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Hanalei',
  variants: [400],
  category: 'display'
}, {
  family: 'Hanalei Fill',
  variants: [400],
  category: 'display'
}, {
  family: 'Handlee',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Hanuman',
  variants: [400, 700],
  category: 'serif'
}, {
  family: 'Happy Monkey',
  variants: [400],
  category: 'display'
}, {
  family: 'Harmattan',
  variants: [400, 700],
  category: 'sans-serif'
}, {
  family: 'Headland One',
  variants: [400],
  category: 'serif'
}, {
  family: 'Heebo',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'Henny Penny',
  variants: [400],
  category: 'display'
}, {
  family: 'Hepta Slab',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  category: 'serif'
}, {
  family: 'Herr Von Muellerhoff',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Hi Melody',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Hind',
  variants: [300, 400, 500, 600, 700],
  category: 'sans-serif'
}, {
  family: 'Hind Guntur',
  variants: [300, 400, 500, 600, 700],
  category: 'sans-serif'
}, {
  family: 'Hind Madurai',
  variants: [300, 400, 500, 600, 700],
  category: 'sans-serif'
}, {
  family: 'Hind Siliguri',
  variants: [300, 400, 500, 600, 700],
  category: 'sans-serif'
}, {
  family: 'Hind Vadodara',
  variants: [300, 400, 500, 600, 700],
  category: 'sans-serif'
}, {
  family: 'Holtwood One SC',
  variants: [400],
  category: 'serif'
}, {
  family: 'Homemade Apple',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Homenaje',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'IBM Plex Mono',
  variants: [100, '100i', 200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i'],
  category: 'monospace'
}, {
  family: 'IBM Plex Sans',
  variants: [100, '100i', 200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'IBM Plex Sans Condensed',
  variants: [100, '100i', 200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'IBM Plex Serif',
  variants: [100, '100i', 200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i'],
  category: 'serif'
}, {
  family: 'IM Fell DW Pica',
  variants: [400, '400i'],
  category: 'serif'
}, {
  family: 'IM Fell DW Pica SC',
  variants: [400],
  category: 'serif'
}, {
  family: 'IM Fell Double Pica',
  variants: [400, '400i'],
  category: 'serif'
}, {
  family: 'IM Fell Double Pica SC',
  variants: [400],
  category: 'serif'
}, {
  family: 'IM Fell English',
  variants: [400, '400i'],
  category: 'serif'
}, {
  family: 'IM Fell English SC',
  variants: [400],
  category: 'serif'
}, {
  family: 'IM Fell French Canon',
  variants: [400, '400i'],
  category: 'serif'
}, {
  family: 'IM Fell French Canon SC',
  variants: [400],
  category: 'serif'
}, {
  family: 'IM Fell Great Primer',
  variants: [400, '400i'],
  category: 'serif'
}, {
  family: 'IM Fell Great Primer SC',
  variants: [400],
  category: 'serif'
}, {
  family: 'Ibarra Real Nova',
  variants: [400, 500, 600, 700, '400i', '500i', '600i', '700i'],
  category: 'serif'
}, {
  family: 'Iceberg',
  variants: [400],
  category: 'display'
}, {
  family: 'Iceland',
  variants: [400],
  category: 'display'
}, {
  family: 'Imbue',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  category: 'serif'
}, {
  family: 'Imprima',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Inconsolata',
  variants: [200, 300, 400, 500, 600, 700, 800, 900],
  category: 'monospace'
}, {
  family: 'Inder',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Indie Flower',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Inika',
  variants: [400, 700],
  category: 'serif'
}, {
  family: 'Inknut Antiqua',
  variants: [300, 400, 500, 600, 700, 800, 900],
  category: 'serif'
}, {
  family: 'Inria Sans',
  variants: [300, '300i', 400, '400i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Inria Serif',
  variants: [300, '300i', 400, '400i', 700, '700i'],
  category: 'serif'
}, {
  family: 'Inter',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'Irish Grover',
  variants: [400],
  category: 'display'
}, {
  family: 'Istok Web',
  variants: [400, '400i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Italiana',
  variants: [400],
  category: 'serif'
}, {
  family: 'Italianno',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Itim',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Jacques Francois',
  variants: [400],
  category: 'serif'
}, {
  family: 'Jacques Francois Shadow',
  variants: [400],
  category: 'display'
}, {
  family: 'Jaldi',
  variants: [400, 700],
  category: 'sans-serif'
}, {
  family: 'JetBrains Mono',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, '100i', '200i', '300i', '400i', '500i', '600i', '700i', '800i'],
  category: 'monospace'
}, {
  family: 'Jim Nightshade',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Jockey One',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Jolly Lodger',
  variants: [400],
  category: 'display'
}, {
  family: 'Jomhuria',
  variants: [400],
  category: 'display'
}, {
  family: 'Jomolhari',
  variants: [400],
  category: 'serif'
}, {
  family: 'Josefin Sans',
  variants: [100, 200, 300, 400, 500, 600, 700, '100i', '200i', '300i', '400i', '500i', '600i', '700i'],
  category: 'sans-serif'
}, {
  family: 'Josefin Slab',
  variants: [100, 200, 300, 400, 500, 600, 700, '100i', '200i', '300i', '400i', '500i', '600i', '700i'],
  category: 'serif'
}, {
  family: 'Jost',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900, '100i', '200i', '300i', '400i', '500i', '600i', '700i', '800i', '900i'],
  category: 'sans-serif'
}, {
  family: 'Joti One',
  variants: [400],
  category: 'display'
}, {
  family: 'Jua',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Judson',
  variants: [400, '400i', 700],
  category: 'serif'
}, {
  family: 'Julee',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Julius Sans One',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Junge',
  variants: [400],
  category: 'serif'
}, {
  family: 'Jura',
  variants: [300, 400, 500, 600, 700],
  category: 'sans-serif'
}, {
  family: 'Just Another Hand',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Just Me Again Down Here',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'K2D',
  variants: [100, '100i', 200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i', 800, '800i'],
  category: 'sans-serif'
}, {
  family: 'Kadwa',
  variants: [400, 700],
  category: 'serif'
}, {
  family: 'Kalam',
  variants: [300, 400, 700],
  category: 'handwriting'
}, {
  family: 'Kameron',
  variants: [400, 700],
  category: 'serif'
}, {
  family: 'Kanit',
  variants: [100, '100i', 200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i', 800, '800i', 900, '900i'],
  category: 'sans-serif'
}, {
  family: 'Kantumruy',
  variants: [300, 400, 700],
  category: 'sans-serif'
}, {
  family: 'Karantina',
  variants: [300, 400, 700],
  category: 'display'
}, {
  family: 'Karla',
  variants: [200, 300, 400, 500, 600, 700, 800, '200i', '300i', '400i', '500i', '600i', '700i', '800i'],
  category: 'sans-serif'
}, {
  family: 'Karma',
  variants: [300, 400, 500, 600, 700],
  category: 'serif'
}, {
  family: 'Katibeh',
  variants: [400],
  category: 'display'
}, {
  family: 'Kaushan Script',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Kavivanar',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Kavoon',
  variants: [400],
  category: 'display'
}, {
  family: 'Kdam Thmor',
  variants: [400],
  category: 'display'
}, {
  family: 'Keania One',
  variants: [400],
  category: 'display'
}, {
  family: 'Kelly Slab',
  variants: [400],
  category: 'display'
}, {
  family: 'Kenia',
  variants: [400],
  category: 'display'
}, {
  family: 'Khand',
  variants: [300, 400, 500, 600, 700],
  category: 'sans-serif'
}, {
  family: 'Khmer',
  variants: [400],
  category: 'display'
}, {
  family: 'Khula',
  variants: [300, 400, 600, 700, 800],
  category: 'sans-serif'
}, {
  family: 'Kirang Haerang',
  variants: [400],
  category: 'display'
}, {
  family: 'Kite One',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Kiwi Maru',
  variants: [300, 400, 500],
  category: 'serif'
}, {
  family: 'Knewave',
  variants: [400],
  category: 'display'
}, {
  family: 'KoHo',
  variants: [200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Kodchasan',
  variants: [200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Kosugi',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Kosugi Maru',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Kotta One',
  variants: [400],
  category: 'serif'
}, {
  family: 'Koulen',
  variants: [400],
  category: 'display'
}, {
  family: 'Kranky',
  variants: [400],
  category: 'display'
}, {
  family: 'Kreon',
  variants: [300, 400, 500, 600, 700],
  category: 'serif'
}, {
  family: 'Kristi',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Krona One',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Krub',
  variants: [200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Kufam',
  variants: [400, 500, 600, 700, 800, 900, '400i', '500i', '600i', '700i', '800i', '900i'],
  category: 'display'
}, {
  family: 'Kulim Park',
  variants: [200, '200i', 300, '300i', 400, '400i', 600, '600i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Kumar One',
  variants: [400],
  category: 'display'
}, {
  family: 'Kumar One Outline',
  variants: [400],
  category: 'display'
}, {
  family: 'Kumbh Sans',
  variants: [300, 400, 700],
  category: 'sans-serif'
}, {
  family: 'Kurale',
  variants: [400],
  category: 'serif'
}, {
  family: 'La Belle Aurore',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Lacquer',
  variants: [400],
  category: 'display'
}, {
  family: 'Laila',
  variants: [300, 400, 500, 600, 700],
  category: 'sans-serif'
}, {
  family: 'Lakki Reddy',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Lalezar',
  variants: [400],
  category: 'display'
}, {
  family: 'Lancelot',
  variants: [400],
  category: 'display'
}, {
  family: 'Langar',
  variants: [400],
  category: 'display'
}, {
  family: 'Lateef',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Lato',
  variants: [100, '100i', 300, '300i', 400, '400i', 700, '700i', 900, '900i'],
  category: 'sans-serif'
}, {
  family: 'League Script',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Leckerli One',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Ledger',
  variants: [400],
  category: 'serif'
}, {
  family: 'Lekton',
  variants: [400, '400i', 700],
  category: 'sans-serif'
}, {
  family: 'Lemon',
  variants: [400],
  category: 'display'
}, {
  family: 'Lemonada',
  variants: [300, 400, 500, 600, 700],
  category: 'display'
}, {
  family: 'Lexend',
  variants: [100, 300, 400, 500, 600, 700, 800],
  category: 'sans-serif'
}, {
  family: 'Lexend Deca',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Lexend Exa',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Lexend Giga',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Lexend Mega',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Lexend Peta',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Lexend Tera',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Lexend Zetta',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Libre Barcode 128',
  variants: [400],
  category: 'display'
}, {
  family: 'Libre Barcode 128 Text',
  variants: [400],
  category: 'display'
}, {
  family: 'Libre Barcode 39',
  variants: [400],
  category: 'display'
}, {
  family: 'Libre Barcode 39 Extended',
  variants: [400],
  category: 'display'
}, {
  family: 'Libre Barcode 39 Extended Text',
  variants: [400],
  category: 'display'
}, {
  family: 'Libre Barcode 39 Text',
  variants: [400],
  category: 'display'
}, {
  family: 'Libre Barcode EAN13 Text',
  variants: [400],
  category: 'display'
}, {
  family: 'Libre Baskerville',
  variants: [400, '400i', 700],
  category: 'serif'
}, {
  family: 'Libre Caslon Display',
  variants: [400],
  category: 'serif'
}, {
  family: 'Libre Caslon Text',
  variants: [400, '400i', 700],
  category: 'serif'
}, {
  family: 'Libre Franklin',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900, '100i', '200i', '300i', '400i', '500i', '600i', '700i', '800i', '900i'],
  category: 'sans-serif'
}, {
  family: 'Life Savers',
  variants: [400, 700, 800],
  category: 'display'
}, {
  family: 'Lilita One',
  variants: [400],
  category: 'display'
}, {
  family: 'Lily Script One',
  variants: [400],
  category: 'display'
}, {
  family: 'Limelight',
  variants: [400],
  category: 'display'
}, {
  family: 'Linden Hill',
  variants: [400, '400i'],
  category: 'serif'
}, {
  family: 'Literata',
  variants: [200, 300, 400, 500, 600, 700, 800, 900, '200i', '300i', '400i', '500i', '600i', '700i', '800i', '900i'],
  category: 'serif'
}, {
  family: 'Liu Jian Mao Cao',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Livvic',
  variants: [100, '100i', 200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i', 900, '900i'],
  category: 'sans-serif'
}, {
  family: 'Lobster',
  variants: [400],
  category: 'display'
}, {
  family: 'Lobster Two',
  variants: [400, '400i', 700, '700i'],
  category: 'display'
}, {
  family: 'Londrina Outline',
  variants: [400],
  category: 'display'
}, {
  family: 'Londrina Shadow',
  variants: [400],
  category: 'display'
}, {
  family: 'Londrina Sketch',
  variants: [400],
  category: 'display'
}, {
  family: 'Londrina Solid',
  variants: [100, 300, 400, 900],
  category: 'display'
}, {
  family: 'Long Cang',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Lora',
  variants: [400, 500, 600, 700, '400i', '500i', '600i', '700i'],
  category: 'serif'
}, {
  family: 'Love Ya Like A Sister',
  variants: [400],
  category: 'display'
}, {
  family: 'Loved by the King',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Lovers Quarrel',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Luckiest Guy',
  variants: [400],
  category: 'display'
}, {
  family: 'Lusitana',
  variants: [400, 700],
  category: 'serif'
}, {
  family: 'Lustria',
  variants: [400],
  category: 'serif'
}, {
  family: 'M PLUS 1p',
  variants: [100, 300, 400, 500, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'M PLUS Rounded 1c',
  variants: [100, 300, 400, 500, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'Ma Shan Zheng',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Macondo',
  variants: [400],
  category: 'display'
}, {
  family: 'Macondo Swash Caps',
  variants: [400],
  category: 'display'
}, {
  family: 'Mada',
  variants: [200, 300, 400, 500, 600, 700, 900],
  category: 'sans-serif'
}, {
  family: 'Magra',
  variants: [400, 700],
  category: 'sans-serif'
}, {
  family: 'Maiden Orange',
  variants: [400],
  category: 'display'
}, {
  family: 'Maitree',
  variants: [200, 300, 400, 500, 600, 700],
  category: 'serif'
}, {
  family: 'Major Mono Display',
  variants: [400],
  category: 'monospace'
}, {
  family: 'Mako',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Mali',
  variants: [200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i'],
  category: 'handwriting'
}, {
  family: 'Mallanna',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Mandali',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Manjari',
  variants: [100, 400, 700],
  category: 'sans-serif'
}, {
  family: 'Manrope',
  variants: [200, 300, 400, 500, 600, 700, 800],
  category: 'sans-serif'
}, {
  family: 'Mansalva',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Manuale',
  variants: [400, 500, 600, 700, '400i', '500i', '600i', '700i'],
  category: 'serif'
}, {
  family: 'Marcellus',
  variants: [400],
  category: 'serif'
}, {
  family: 'Marcellus SC',
  variants: [400],
  category: 'serif'
}, {
  family: 'Marck Script',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Margarine',
  variants: [400],
  category: 'display'
}, {
  family: 'Markazi Text',
  variants: [400, 500, 600, 700],
  category: 'serif'
}, {
  family: 'Marko One',
  variants: [400],
  category: 'serif'
}, {
  family: 'Marmelad',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Martel',
  variants: [200, 300, 400, 600, 700, 800, 900],
  category: 'serif'
}, {
  family: 'Martel Sans',
  variants: [200, 300, 400, 600, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'Marvel',
  variants: [400, '400i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Mate',
  variants: [400, '400i'],
  category: 'serif'
}, {
  family: 'Mate SC',
  variants: [400],
  category: 'serif'
}, {
  family: 'Maven Pro',
  variants: [400, 500, 600, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'McLaren',
  variants: [400],
  category: 'display'
}, {
  family: 'Meddon',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'MedievalSharp',
  variants: [400],
  category: 'display'
}, {
  family: 'Medula One',
  variants: [400],
  category: 'display'
}, {
  family: 'Meera Inimai',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Megrim',
  variants: [400],
  category: 'display'
}, {
  family: 'Meie Script',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Merienda',
  variants: [400, 700],
  category: 'handwriting'
}, {
  family: 'Merienda One',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Merriweather',
  variants: [300, '300i', 400, '400i', 700, '700i', 900, '900i'],
  category: 'serif'
}, {
  family: 'Merriweather Sans',
  variants: [300, 400, 500, 600, 700, 800, '300i', '400i', '500i', '600i', '700i', '800i'],
  category: 'sans-serif'
}, {
  family: 'Metal',
  variants: [400],
  category: 'display'
}, {
  family: 'Metal Mania',
  variants: [400],
  category: 'display'
}, {
  family: 'Metamorphous',
  variants: [400],
  category: 'display'
}, {
  family: 'Metrophobic',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Michroma',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Milonga',
  variants: [400],
  category: 'display'
}, {
  family: 'Miltonian',
  variants: [400],
  category: 'display'
}, {
  family: 'Miltonian Tattoo',
  variants: [400],
  category: 'display'
}, {
  family: 'Mina',
  variants: [400, 700],
  category: 'sans-serif'
}, {
  family: 'Miniver',
  variants: [400],
  category: 'display'
}, {
  family: 'Miriam Libre',
  variants: [400, 700],
  category: 'sans-serif'
}, {
  family: 'Mirza',
  variants: [400, 500, 600, 700],
  category: 'display'
}, {
  family: 'Miss Fajardose',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Mitr',
  variants: [200, 300, 400, 500, 600, 700],
  category: 'sans-serif'
}, {
  family: 'Modak',
  variants: [400],
  category: 'display'
}, {
  family: 'Modern Antiqua',
  variants: [400],
  category: 'display'
}, {
  family: 'Mogra',
  variants: [400],
  category: 'display'
}, {
  family: 'Molengo',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Molle',
  variants: [400, '400i'],
  category: 'handwriting'
}, {
  family: 'Monda',
  variants: [400, 700],
  category: 'sans-serif'
}, {
  family: 'Monofett',
  variants: [400],
  category: 'display'
}, {
  family: 'Monoton',
  variants: [400],
  category: 'display'
}, {
  family: 'Monsieur La Doulaise',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Montaga',
  variants: [400],
  category: 'serif'
}, {
  family: 'Montez',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Montserrat',
  variants: [100, '100i', 200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i', 800, '800i', 900, '900i'],
  category: 'sans-serif'
}, {
  family: 'Montserrat Alternates',
  variants: [100, '100i', 200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i', 800, '800i', 900, '900i'],
  category: 'sans-serif'
}, {
  family: 'Montserrat Subrayada',
  variants: [400, 700],
  category: 'sans-serif'
}, {
  family: 'Moul',
  variants: [400],
  category: 'display'
}, {
  family: 'Moulpali',
  variants: [400],
  category: 'display'
}, {
  family: 'Mountains of Christmas',
  variants: [400, 700],
  category: 'display'
}, {
  family: 'Mouse Memoirs',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Mr Bedfort',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Mr Dafoe',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Mr De Haviland',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Mrs Saint Delafield',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Mrs Sheppards',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Mukta',
  variants: [200, 300, 400, 500, 600, 700, 800],
  category: 'sans-serif'
}, {
  family: 'Mukta Mahee',
  variants: [200, 300, 400, 500, 600, 700, 800],
  category: 'sans-serif'
}, {
  family: 'Mukta Malar',
  variants: [200, 300, 400, 500, 600, 700, 800],
  category: 'sans-serif'
}, {
  family: 'Mukta Vaani',
  variants: [200, 300, 400, 500, 600, 700, 800],
  category: 'sans-serif'
}, {
  family: 'Mulish',
  variants: [200, 300, 400, 500, 600, 700, 800, 900, '200i', '300i', '400i', '500i', '600i', '700i', '800i', '900i'],
  category: 'sans-serif'
}, {
  family: 'MuseoModerno',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  category: 'display'
}, {
  family: 'Mystery Quest',
  variants: [400],
  category: 'display'
}, {
  family: 'NTR',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Nanum Brush Script',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Nanum Gothic',
  variants: [400, 700, 800],
  category: 'sans-serif'
}, {
  family: 'Nanum Gothic Coding',
  variants: [400, 700],
  category: 'monospace'
}, {
  family: 'Nanum Myeongjo',
  variants: [400, 700, 800],
  category: 'serif'
}, {
  family: 'Nanum Pen Script',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Nerko One',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Neucha',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Neuton',
  variants: [200, 300, 400, '400i', 700, 800],
  category: 'serif'
}, {
  family: 'New Rocker',
  variants: [400],
  category: 'display'
}, {
  family: 'New Tegomin',
  variants: [400],
  category: 'serif'
}, {
  family: 'News Cycle',
  variants: [400, 700],
  category: 'sans-serif'
}, {
  family: 'Newsreader',
  variants: [200, 300, 400, 500, 600, 700, 800, '200i', '300i', '400i', '500i', '600i', '700i', '800i'],
  category: 'serif'
}, {
  family: 'Niconne',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Niramit',
  variants: [200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Nixie One',
  variants: [400],
  category: 'display'
}, {
  family: 'Nobile',
  variants: [400, '400i', 500, '500i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Nokora',
  variants: [400, 700],
  category: 'serif'
}, {
  family: 'Norican',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Nosifer',
  variants: [400],
  category: 'display'
}, {
  family: 'Notable',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Nothing You Could Do',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Noticia Text',
  variants: [400, '400i', 700, '700i'],
  category: 'serif'
}, {
  family: 'Noto Sans',
  variants: [400, '400i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Noto Sans HK',
  variants: [100, 300, 400, 500, 700, 900],
  category: 'sans-serif'
}, {
  family: 'Noto Sans JP',
  variants: [100, 300, 400, 500, 700, 900],
  category: 'sans-serif'
}, {
  family: 'Noto Sans KR',
  variants: [100, 300, 400, 500, 700, 900],
  category: 'sans-serif'
}, {
  family: 'Noto Sans SC',
  variants: [100, 300, 400, 500, 700, 900],
  category: 'sans-serif'
}, {
  family: 'Noto Sans TC',
  variants: [100, 300, 400, 500, 700, 900],
  category: 'sans-serif'
}, {
  family: 'Noto Serif',
  variants: [400, '400i', 700, '700i'],
  category: 'serif'
}, {
  family: 'Noto Serif JP',
  variants: [200, 300, 400, 500, 600, 700, 900],
  category: 'serif'
}, {
  family: 'Noto Serif KR',
  variants: [200, 300, 400, 500, 600, 700, 900],
  category: 'serif'
}, {
  family: 'Noto Serif SC',
  variants: [200, 300, 400, 500, 600, 700, 900],
  category: 'serif'
}, {
  family: 'Noto Serif TC',
  variants: [200, 300, 400, 500, 600, 700, 900],
  category: 'serif'
}, {
  family: 'Nova Cut',
  variants: [400],
  category: 'display'
}, {
  family: 'Nova Flat',
  variants: [400],
  category: 'display'
}, {
  family: 'Nova Mono',
  variants: [400],
  category: 'monospace'
}, {
  family: 'Nova Oval',
  variants: [400],
  category: 'display'
}, {
  family: 'Nova Round',
  variants: [400],
  category: 'display'
}, {
  family: 'Nova Script',
  variants: [400],
  category: 'display'
}, {
  family: 'Nova Slim',
  variants: [400],
  category: 'display'
}, {
  family: 'Nova Square',
  variants: [400],
  category: 'display'
}, {
  family: 'Numans',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Nunito',
  variants: [200, '200i', 300, '300i', 400, '400i', 600, '600i', 700, '700i', 800, '800i', 900, '900i'],
  category: 'sans-serif'
}, {
  family: 'Nunito Sans',
  variants: [200, '200i', 300, '300i', 400, '400i', 600, '600i', 700, '700i', 800, '800i', 900, '900i'],
  category: 'sans-serif'
}, {
  family: 'Odibee Sans',
  variants: [400],
  category: 'display'
}, {
  family: 'Odor Mean Chey',
  variants: [400],
  category: 'display'
}, {
  family: 'Offside',
  variants: [400],
  category: 'display'
}, {
  family: 'Oi',
  variants: [400],
  category: 'display'
}, {
  family: 'Old Standard TT',
  variants: [400, '400i', 700],
  category: 'serif'
}, {
  family: 'Oldenburg',
  variants: [400],
  category: 'display'
}, {
  family: 'Oleo Script',
  variants: [400, 700],
  category: 'display'
}, {
  family: 'Oleo Script Swash Caps',
  variants: [400, 700],
  category: 'display'
}, {
  family: 'Open Sans',
  variants: [300, '300i', 400, '400i', 600, '600i', 700, '700i', 800, '800i'],
  category: 'sans-serif'
}, {
  family: 'Open Sans Condensed',
  variants: [300, '300i', 400, 700],
  category: 'sans-serif'
}, {
  family: 'Oranienbaum',
  variants: [400],
  category: 'serif'
}, {
  family: 'Orbitron',
  variants: [400, 500, 600, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'Oregano',
  variants: [400, '400i'],
  category: 'display'
}, {
  family: 'Orelega One',
  variants: [400],
  category: 'display'
}, {
  family: 'Orienta',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Original Surfer',
  variants: [400],
  category: 'display'
}, {
  family: 'Oswald',
  variants: [200, 300, 400, 500, 600, 700],
  category: 'sans-serif'
}, {
  family: 'Over the Rainbow',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Overlock',
  variants: [400, '400i', 700, '700i', 900, '900i'],
  category: 'display'
}, {
  family: 'Overlock SC',
  variants: [400],
  category: 'display'
}, {
  family: 'Overpass',
  variants: [100, '100i', 200, '200i', 300, '300i', 400, '400i', 600, '600i', 700, '700i', 800, '800i', 900, '900i'],
  category: 'sans-serif'
}, {
  family: 'Overpass Mono',
  variants: [300, 400, 600, 700],
  category: 'monospace'
}, {
  family: 'Ovo',
  variants: [400],
  category: 'serif'
}, {
  family: 'Oxanium',
  variants: [200, 300, 400, 500, 600, 700, 800],
  category: 'display'
}, {
  family: 'Oxygen',
  variants: [300, 400, 700],
  category: 'sans-serif'
}, {
  family: 'Oxygen Mono',
  variants: [400],
  category: 'monospace'
}, {
  family: 'PT Mono',
  variants: [400],
  category: 'monospace'
}, {
  family: 'PT Sans',
  variants: [400, '400i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'PT Sans Caption',
  variants: [400, 700],
  category: 'sans-serif'
}, {
  family: 'PT Sans Narrow',
  variants: [400, 700],
  category: 'sans-serif'
}, {
  family: 'PT Serif',
  variants: [400, '400i', 700, '700i'],
  category: 'serif'
}, {
  family: 'PT Serif Caption',
  variants: [400, '400i'],
  category: 'serif'
}, {
  family: 'Pacifico',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Padauk',
  variants: [400, 700],
  category: 'sans-serif'
}, {
  family: 'Palanquin',
  variants: [100, 200, 300, 400, 500, 600, 700],
  category: 'sans-serif'
}, {
  family: 'Palanquin Dark',
  variants: [400, 500, 600, 700],
  category: 'sans-serif'
}, {
  family: 'Pangolin',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Paprika',
  variants: [400],
  category: 'display'
}, {
  family: 'Parisienne',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Passero One',
  variants: [400],
  category: 'display'
}, {
  family: 'Passion One',
  variants: [400, 700, 900],
  category: 'display'
}, {
  family: 'Pathway Gothic One',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Patrick Hand',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Patrick Hand SC',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Pattaya',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Patua One',
  variants: [400],
  category: 'display'
}, {
  family: 'Pavanam',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Paytone One',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Peddana',
  variants: [400],
  category: 'serif'
}, {
  family: 'Peralta',
  variants: [400],
  category: 'display'
}, {
  family: 'Permanent Marker',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Petit Formal Script',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Petrona',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900, '100i', '200i', '300i', '400i', '500i', '600i', '700i', '800i', '900i'],
  category: 'serif'
}, {
  family: 'Philosopher',
  variants: [400, '400i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Piazzolla',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900, '100i', '200i', '300i', '400i', '500i', '600i', '700i', '800i', '900i'],
  category: 'serif'
}, {
  family: 'Piedra',
  variants: [400],
  category: 'display'
}, {
  family: 'Pinyon Script',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Pirata One',
  variants: [400],
  category: 'display'
}, {
  family: 'Plaster',
  variants: [400],
  category: 'display'
}, {
  family: 'Play',
  variants: [400, 700],
  category: 'sans-serif'
}, {
  family: 'Playball',
  variants: [400],
  category: 'display'
}, {
  family: 'Playfair Display',
  variants: [400, 500, 600, 700, 800, 900, '400i', '500i', '600i', '700i', '800i', '900i'],
  category: 'serif'
}, {
  family: 'Playfair Display SC',
  variants: [400, '400i', 700, '700i', 900, '900i'],
  category: 'serif'
}, {
  family: 'Podkova',
  variants: [400, 500, 600, 700, 800],
  category: 'serif'
}, {
  family: 'Poiret One',
  variants: [400],
  category: 'display'
}, {
  family: 'Poller One',
  variants: [400],
  category: 'display'
}, {
  family: 'Poly',
  variants: [400, '400i'],
  category: 'serif'
}, {
  family: 'Pompiere',
  variants: [400],
  category: 'display'
}, {
  family: 'Pontano Sans',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Poor Story',
  variants: [400],
  category: 'display'
}, {
  family: 'Poppins',
  variants: [100, '100i', 200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i', 800, '800i', 900, '900i'],
  category: 'sans-serif'
}, {
  family: 'Port Lligat Sans',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Port Lligat Slab',
  variants: [400],
  category: 'serif'
}, {
  family: 'Potta One',
  variants: [400],
  category: 'display'
}, {
  family: 'Pragati Narrow',
  variants: [400, 700],
  category: 'sans-serif'
}, {
  family: 'Prata',
  variants: [400],
  category: 'serif'
}, {
  family: 'Preahvihear',
  variants: [400],
  category: 'display'
}, {
  family: 'Press Start 2P',
  variants: [400],
  category: 'display'
}, {
  family: 'Pridi',
  variants: [200, 300, 400, 500, 600, 700],
  category: 'serif'
}, {
  family: 'Princess Sofia',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Prociono',
  variants: [400],
  category: 'serif'
}, {
  family: 'Prompt',
  variants: [100, '100i', 200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i', 800, '800i', 900, '900i'],
  category: 'sans-serif'
}, {
  family: 'Prosto One',
  variants: [400],
  category: 'display'
}, {
  family: 'Proza Libre',
  variants: [400, '400i', 500, '500i', 600, '600i', 700, '700i', 800, '800i'],
  category: 'sans-serif'
}, {
  family: 'Public Sans',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900, '100i', '200i', '300i', '400i', '500i', '600i', '700i', '800i', '900i'],
  category: 'sans-serif'
}, {
  family: 'Puritan',
  variants: [400, '400i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Purple Purse',
  variants: [400],
  category: 'display'
}, {
  family: 'Quando',
  variants: [400],
  category: 'serif'
}, {
  family: 'Quantico',
  variants: [400, '400i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Quattrocento',
  variants: [400, 700],
  category: 'serif'
}, {
  family: 'Quattrocento Sans',
  variants: [400, '400i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Questrial',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Quicksand',
  variants: [300, 400, 500, 600, 700],
  category: 'sans-serif'
}, {
  family: 'Quintessential',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Qwigley',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Racing Sans One',
  variants: [400],
  category: 'display'
}, {
  family: 'Radley',
  variants: [400, '400i'],
  category: 'serif'
}, {
  family: 'Rajdhani',
  variants: [300, 400, 500, 600, 700],
  category: 'sans-serif'
}, {
  family: 'Rakkas',
  variants: [400],
  category: 'display'
}, {
  family: 'Raleway',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900, '100i', '200i', '300i', '400i', '500i', '600i', '700i', '800i', '900i'],
  category: 'sans-serif'
}, {
  family: 'Raleway Dots',
  variants: [400],
  category: 'display'
}, {
  family: 'Ramabhadra',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Ramaraja',
  variants: [400],
  category: 'serif'
}, {
  family: 'Rambla',
  variants: [400, '400i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Rammetto One',
  variants: [400],
  category: 'display'
}, {
  family: 'Ranchers',
  variants: [400],
  category: 'display'
}, {
  family: 'Rancho',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Ranga',
  variants: [400, 700],
  category: 'display'
}, {
  family: 'Rasa',
  variants: [300, 400, 500, 600, 700],
  category: 'serif'
}, {
  family: 'Rationale',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Ravi Prakash',
  variants: [400],
  category: 'display'
}, {
  family: 'Recursive',
  variants: [300, 400, 500, 600, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'Red Hat Display',
  variants: [400, '400i', 500, '500i', 700, '700i', 900, '900i'],
  category: 'sans-serif'
}, {
  family: 'Red Hat Text',
  variants: [400, '400i', 500, '500i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Red Rose',
  variants: [300, 400, 500, 600, 700],
  category: 'display'
}, {
  family: 'Redressed',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Reem Kufi',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Reenie Beanie',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Reggae One',
  variants: [400],
  category: 'display'
}, {
  family: 'Revalia',
  variants: [400],
  category: 'display'
}, {
  family: 'Rhodium Libre',
  variants: [400],
  category: 'serif'
}, {
  family: 'Ribeye',
  variants: [400],
  category: 'display'
}, {
  family: 'Ribeye Marrow',
  variants: [400],
  category: 'display'
}, {
  family: 'Righteous',
  variants: [400],
  category: 'display'
}, {
  family: 'Risque',
  variants: [400],
  category: 'display'
}, {
  family: 'Roboto',
  variants: [100, '100i', 300, '300i', 400, '400i', 500, '500i', 700, '700i', 900, '900i'],
  category: 'sans-serif'
}, {
  family: 'Roboto Condensed',
  variants: [300, '300i', 400, '400i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Roboto Mono',
  variants: [100, 200, 300, 400, 500, 600, 700, '100i', '200i', '300i', '400i', '500i', '600i', '700i'],
  category: 'monospace'
}, {
  family: 'Roboto Slab',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  category: 'serif'
}, {
  family: 'Rochester',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Rock Salt',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'RocknRoll One',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Rokkitt',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  category: 'serif'
}, {
  family: 'Romanesco',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Ropa Sans',
  variants: [400, '400i'],
  category: 'sans-serif'
}, {
  family: 'Rosario',
  variants: [300, 400, 500, 600, 700, '300i', '400i', '500i', '600i', '700i'],
  category: 'sans-serif'
}, {
  family: 'Rosarivo',
  variants: [400, '400i'],
  category: 'serif'
}, {
  family: 'Rouge Script',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Rowdies',
  variants: [300, 400, 700],
  category: 'display'
}, {
  family: 'Rozha One',
  variants: [400],
  category: 'serif'
}, {
  family: 'Rubik',
  variants: [300, 400, 500, 600, 700, 800, 900, '300i', '400i', '500i', '600i', '700i', '800i', '900i'],
  category: 'sans-serif'
}, {
  family: 'Rubik Mono One',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Ruda',
  variants: [400, 500, 600, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'Rufina',
  variants: [400, 700],
  category: 'serif'
}, {
  family: 'Ruge Boogie',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Ruluko',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Rum Raisin',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Ruslan Display',
  variants: [400],
  category: 'display'
}, {
  family: 'Russo One',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Ruthie',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Rye',
  variants: [400],
  category: 'display'
}, {
  family: 'Sacramento',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Sahitya',
  variants: [400, 700],
  category: 'serif'
}, {
  family: 'Sail',
  variants: [400],
  category: 'display'
}, {
  family: 'Saira',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900, '100i', '200i', '300i', '400i', '500i', '600i', '700i', '800i', '900i'],
  category: 'sans-serif'
}, {
  family: 'Saira Condensed',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'Saira Extra Condensed',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'Saira Semi Condensed',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'Saira Stencil One',
  variants: [400],
  category: 'display'
}, {
  family: 'Salsa',
  variants: [400],
  category: 'display'
}, {
  family: 'Sanchez',
  variants: [400, '400i'],
  category: 'serif'
}, {
  family: 'Sancreek',
  variants: [400],
  category: 'display'
}, {
  family: 'Sansita',
  variants: [400, '400i', 700, '700i', 800, '800i', 900, '900i'],
  category: 'sans-serif'
}, {
  family: 'Sansita Swashed',
  variants: [300, 400, 500, 600, 700, 800, 900],
  category: 'display'
}, {
  family: 'Sarabun',
  variants: [100, '100i', 200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i', 800, '800i'],
  category: 'sans-serif'
}, {
  family: 'Sarala',
  variants: [400, 700],
  category: 'sans-serif'
}, {
  family: 'Sarina',
  variants: [400],
  category: 'display'
}, {
  family: 'Sarpanch',
  variants: [400, 500, 600, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'Satisfy',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Sawarabi Gothic',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Sawarabi Mincho',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Scada',
  variants: [400, '400i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Scheherazade',
  variants: [400, 700],
  category: 'serif'
}, {
  family: 'Schoolbell',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Scope One',
  variants: [400],
  category: 'serif'
}, {
  family: 'Seaweed Script',
  variants: [400],
  category: 'display'
}, {
  family: 'Secular One',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Sedgwick Ave',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Sedgwick Ave Display',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Sen',
  variants: [400, 700, 800],
  category: 'sans-serif'
}, {
  family: 'Sevillana',
  variants: [400],
  category: 'display'
}, {
  family: 'Seymour One',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Shadows Into Light',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Shadows Into Light Two',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Shanti',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Share',
  variants: [400, '400i', 700, '700i'],
  category: 'display'
}, {
  family: 'Share Tech',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Share Tech Mono',
  variants: [400],
  category: 'monospace'
}, {
  family: 'Shippori Mincho',
  variants: [400, 500, 600, 700, 800],
  category: 'serif'
}, {
  family: 'Shippori Mincho B1',
  variants: [400, 500, 600, 700, 800],
  category: 'serif'
}, {
  family: 'Shojumaru',
  variants: [400],
  category: 'display'
}, {
  family: 'Short Stack',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Shrikhand',
  variants: [400],
  category: 'display'
}, {
  family: 'Siemreap',
  variants: [400],
  category: 'display'
}, {
  family: 'Sigmar One',
  variants: [400],
  category: 'display'
}, {
  family: 'Signika',
  variants: [300, 400, 500, 600, 700],
  category: 'sans-serif'
}, {
  family: 'Signika Negative',
  variants: [300, 400, 600, 700],
  category: 'sans-serif'
}, {
  family: 'Simonetta',
  variants: [400, '400i', 900, '900i'],
  category: 'display'
}, {
  family: 'Single Day',
  variants: [400],
  category: 'display'
}, {
  family: 'Sintony',
  variants: [400, 700],
  category: 'sans-serif'
}, {
  family: 'Sirin Stencil',
  variants: [400],
  category: 'display'
}, {
  family: 'Six Caps',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Skranji',
  variants: [400, 700],
  category: 'display'
}, {
  family: 'Slabo 13px',
  variants: [400],
  category: 'serif'
}, {
  family: 'Slabo 27px',
  variants: [400],
  category: 'serif'
}, {
  family: 'Slackey',
  variants: [400],
  category: 'display'
}, {
  family: 'Smokum',
  variants: [400],
  category: 'display'
}, {
  family: 'Smythe',
  variants: [400],
  category: 'display'
}, {
  family: 'Sniglet',
  variants: [400, 800],
  category: 'display'
}, {
  family: 'Snippet',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Snowburst One',
  variants: [400],
  category: 'display'
}, {
  family: 'Sofadi One',
  variants: [400],
  category: 'display'
}, {
  family: 'Sofia',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Solway',
  variants: [300, 400, 500, 700, 800],
  category: 'serif'
}, {
  family: 'Song Myung',
  variants: [400],
  category: 'serif'
}, {
  family: 'Sonsie One',
  variants: [400],
  category: 'display'
}, {
  family: 'Sora',
  variants: [100, 200, 300, 400, 500, 600, 700, 800],
  category: 'sans-serif'
}, {
  family: 'Sorts Mill Goudy',
  variants: [400, '400i'],
  category: 'serif'
}, {
  family: 'Source Code Pro',
  variants: [200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i', 900, '900i'],
  category: 'monospace'
}, {
  family: 'Source Sans Pro',
  variants: [200, '200i', 300, '300i', 400, '400i', 600, '600i', 700, '700i', 900, '900i'],
  category: 'sans-serif'
}, {
  family: 'Source Serif Pro',
  variants: [200, '200i', 300, '300i', 400, '400i', 600, '600i', 700, '700i', 900, '900i'],
  category: 'serif'
}, {
  family: 'Space Grotesk',
  variants: [300, 400, 500, 600, 700],
  category: 'sans-serif'
}, {
  family: 'Space Mono',
  variants: [400, '400i', 700, '700i'],
  category: 'monospace'
}, {
  family: 'Spartan',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'Special Elite',
  variants: [400],
  category: 'display'
}, {
  family: 'Spectral',
  variants: [200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i', 800, '800i'],
  category: 'serif'
}, {
  family: 'Spectral SC',
  variants: [200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i', 800, '800i'],
  category: 'serif'
}, {
  family: 'Spicy Rice',
  variants: [400],
  category: 'display'
}, {
  family: 'Spinnaker',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Spirax',
  variants: [400],
  category: 'display'
}, {
  family: 'Squada One',
  variants: [400],
  category: 'display'
}, {
  family: 'Sree Krushnadevaraya',
  variants: [400],
  category: 'serif'
}, {
  family: 'Sriracha',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Srisakdi',
  variants: [400, 700],
  category: 'display'
}, {
  family: 'Staatliches',
  variants: [400],
  category: 'display'
}, {
  family: 'Stalemate',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Stalinist One',
  variants: [400],
  category: 'display'
}, {
  family: 'Stardos Stencil',
  variants: [400, 700],
  category: 'display'
}, {
  family: 'Stick',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Stint Ultra Condensed',
  variants: [400],
  category: 'display'
}, {
  family: 'Stint Ultra Expanded',
  variants: [400],
  category: 'display'
}, {
  family: 'Stoke',
  variants: [300, 400],
  category: 'serif'
}, {
  family: 'Strait',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Stylish',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Sue Ellen Francisco',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Suez One',
  variants: [400],
  category: 'serif'
}, {
  family: 'Sulphur Point',
  variants: [300, 400, 700],
  category: 'sans-serif'
}, {
  family: 'Sumana',
  variants: [400, 700],
  category: 'serif'
}, {
  family: 'Sunflower',
  variants: [300, 400, 500, 700],
  category: 'sans-serif'
}, {
  family: 'Sunshiney',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Supermercado One',
  variants: [400],
  category: 'display'
}, {
  family: 'Sura',
  variants: [400, 700],
  category: 'serif'
}, {
  family: 'Suranna',
  variants: [400],
  category: 'serif'
}, {
  family: 'Suravaram',
  variants: [400],
  category: 'serif'
}, {
  family: 'Suwannaphum',
  variants: [400],
  category: 'display'
}, {
  family: 'Swanky and Moo Moo',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Syncopate',
  variants: [400, 700],
  category: 'sans-serif'
}, {
  family: 'Syne',
  variants: [400, 500, 600, 700, 800],
  category: 'sans-serif'
}, {
  family: 'Syne Mono',
  variants: [400],
  category: 'monospace'
}, {
  family: 'Syne Tactile',
  variants: [400],
  category: 'display'
}, {
  family: 'Tajawal',
  variants: [200, 300, 400, 500, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'Tangerine',
  variants: [400, 700],
  category: 'handwriting'
}, {
  family: 'Taprom',
  variants: [400],
  category: 'display'
}, {
  family: 'Tauri',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Taviraj',
  variants: [100, '100i', 200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i', 800, '800i', 900, '900i'],
  category: 'serif'
}, {
  family: 'Teko',
  variants: [300, 400, 500, 600, 700],
  category: 'sans-serif'
}, {
  family: 'Telex',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Tenali Ramakrishna',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Tenor Sans',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Text Me One',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Texturina',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900, '100i', '200i', '300i', '400i', '500i', '600i', '700i', '800i', '900i'],
  category: 'serif'
}, {
  family: 'Thasadith',
  variants: [400, '400i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'The Girl Next Door',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Tienne',
  variants: [400, 700, 900],
  category: 'serif'
}, {
  family: 'Tillana',
  variants: [400, 500, 600, 700, 800],
  category: 'handwriting'
}, {
  family: 'Timmana',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Tinos',
  variants: [400, '400i', 700, '700i'],
  category: 'serif'
}, {
  family: 'Titan One',
  variants: [400],
  category: 'display'
}, {
  family: 'Titillium Web',
  variants: [200, '200i', 300, '300i', 400, '400i', 600, '600i', 700, '700i', 900],
  category: 'sans-serif'
}, {
  family: 'Tomorrow',
  variants: [100, '100i', 200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i', 800, '800i', 900, '900i'],
  category: 'sans-serif'
}, {
  family: 'Trade Winds',
  variants: [400],
  category: 'display'
}, {
  family: 'Train One',
  variants: [400],
  category: 'display'
}, {
  family: 'Trirong',
  variants: [100, '100i', 200, '200i', 300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i', 800, '800i', 900, '900i'],
  category: 'serif'
}, {
  family: 'Trispace',
  variants: [100, 200, 300, 400, 500, 600, 700, 800],
  category: 'sans-serif'
}, {
  family: 'Trocchi',
  variants: [400],
  category: 'serif'
}, {
  family: 'Trochut',
  variants: [400, '400i', 700],
  category: 'display'
}, {
  family: 'Truculenta',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  category: 'sans-serif'
}, {
  family: 'Trykker',
  variants: [400],
  category: 'serif'
}, {
  family: 'Tulpen One',
  variants: [400],
  category: 'display'
}, {
  family: 'Turret Road',
  variants: [200, 300, 400, 500, 700, 800],
  category: 'display'
}, {
  family: 'Ubuntu',
  variants: [300, '300i', 400, '400i', 500, '500i', 700, '700i'],
  category: 'sans-serif'
}, {
  family: 'Ubuntu Condensed',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Ubuntu Mono',
  variants: [400, '400i', 700, '700i'],
  category: 'monospace'
}, {
  family: 'Ultra',
  variants: [400],
  category: 'serif'
}, {
  family: 'Uncial Antiqua',
  variants: [400],
  category: 'display'
}, {
  family: 'Underdog',
  variants: [400],
  category: 'display'
}, {
  family: 'Unica One',
  variants: [400],
  category: 'display'
}, {
  family: 'UnifrakturCook',
  variants: [400, 700],
  category: 'display'
}, {
  family: 'UnifrakturMaguntia',
  variants: [400],
  category: 'display'
}, {
  family: 'Unkempt',
  variants: [400, 700],
  category: 'display'
}, {
  family: 'Unlock',
  variants: [400],
  category: 'display'
}, {
  family: 'Unna',
  variants: [400, '400i', 700, '700i'],
  category: 'serif'
}, {
  family: 'VT323',
  variants: [400],
  category: 'monospace'
}, {
  family: 'Vampiro One',
  variants: [400],
  category: 'display'
}, {
  family: 'Varela',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Varela Round',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Varta',
  variants: [300, 400, 500, 600, 700],
  category: 'sans-serif'
}, {
  family: 'Vast Shadow',
  variants: [400],
  category: 'display'
}, {
  family: 'Vesper Libre',
  variants: [400, 500, 700, 900],
  category: 'serif'
}, {
  family: 'Viaoda Libre',
  variants: [400],
  category: 'display'
}, {
  family: 'Vibes',
  variants: [400],
  category: 'display'
}, {
  family: 'Vibur',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Vidaloka',
  variants: [400],
  category: 'serif'
}, {
  family: 'Viga',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Voces',
  variants: [400],
  category: 'display'
}, {
  family: 'Volkhov',
  variants: [400, '400i', 700, '700i'],
  category: 'serif'
}, {
  family: 'Vollkorn',
  variants: [400, 500, 600, 700, 800, 900, '400i', '500i', '600i', '700i', '800i', '900i'],
  category: 'serif'
}, {
  family: 'Vollkorn SC',
  variants: [400, 600, 700, 900],
  category: 'serif'
}, {
  family: 'Voltaire',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Waiting for the Sunrise',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Wallpoet',
  variants: [400],
  category: 'display'
}, {
  family: 'Walter Turncoat',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Warnes',
  variants: [400],
  category: 'display'
}, {
  family: 'Wellfleet',
  variants: [400],
  category: 'display'
}, {
  family: 'Wendy One',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Wire One',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'Work Sans',
  variants: [100, 200, 300, 400, 500, 600, 700, 800, 900, '100i', '200i', '300i', '400i', '500i', '600i', '700i', '800i', '900i'],
  category: 'sans-serif'
}, {
  family: 'Xanh Mono',
  variants: [400, '400i'],
  category: 'monospace'
}, {
  family: 'Yanone Kaffeesatz',
  variants: [200, 300, 400, 500, 600, 700],
  category: 'sans-serif'
}, {
  family: 'Yantramanav',
  variants: [100, 300, 400, 500, 700, 900],
  category: 'sans-serif'
}, {
  family: 'Yatra One',
  variants: [400],
  category: 'display'
}, {
  family: 'Yellowtail',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Yeon Sung',
  variants: [400],
  category: 'display'
}, {
  family: 'Yeseva One',
  variants: [400],
  category: 'display'
}, {
  family: 'Yesteryear',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Yrsa',
  variants: [300, 400, 500, 600, 700],
  category: 'serif'
}, {
  family: 'Yusei Magic',
  variants: [400],
  category: 'sans-serif'
}, {
  family: 'ZCOOL KuaiLe',
  variants: [400],
  category: 'display'
}, {
  family: 'ZCOOL QingKe HuangYou',
  variants: [400],
  category: 'display'
}, {
  family: 'ZCOOL XiaoWei',
  variants: [400],
  category: 'serif'
}, {
  family: 'Zen Dots',
  variants: [400],
  category: 'display'
}, {
  family: 'Zeyada',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Zhi Mang Xing',
  variants: [400],
  category: 'handwriting'
}, {
  family: 'Zilla Slab',
  variants: [300, '300i', 400, '400i', 500, '500i', 600, '600i', 700, '700i'],
  category: 'serif'
}, {
  family: 'Zilla Slab Highlight',
  variants: [400, 700],
  category: 'display'
}]);

/***/ }),

/***/ "../bpl-tools/Components/Typography/options.js":
/*!*****************************************************!*\
  !*** ../bpl-tools/Components/Typography/options.js ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   fontStyles: () => (/* binding */ fontStyles),
/* harmony export */   textDecorations: () => (/* binding */ textDecorations),
/* harmony export */   textTransforms: () => (/* binding */ textTransforms)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);

const fontStyles = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Normal', "services-section"),
  value: 'normal'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Italic', "services-section"),
  value: 'italic'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Oblique', "services-section"),
  value: 'oblique'
}];
const textTransforms = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('None', "services-section"),
  value: 'none',
  icon: 'NO'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Capitalize', "services-section"),
  value: 'capitalize',
  icon: 'Aa'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Uppercase', "services-section"),
  value: 'uppercase',
  icon: 'AA'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Lowercase', "services-section"),
  value: 'lowercase',
  icon: 'aa'
}];
const textDecorations = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Default', "services-section"),
  value: 'auto'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Underline', "services-section"),
  value: 'underline'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Overline', "services-section"),
  value: 'overline'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Line Through', "services-section"),
  value: 'line-through'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('None', "services-section"),
  value: 'none'
}];

/***/ }),

/***/ "../bpl-tools/Components/Utility/BBlocksAds.js":
/*!*****************************************************!*\
  !*** ../bpl-tools/Components/Utility/BBlocksAds.js ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_2__);

/**
	* BBlocksAds Component
	* Renders a promotional line linking to the bBlocks plugin bundle.
	*/



const BBlocksAds = () => {
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.createInterpolateElement)((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Need more block like this? Checkout the bundle ➡ <a>bBlocks</a>', "services-section"), {
    a: (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
      href: "https://wordpress.org/plugins/b-blocks",
      target: "_blank",
      rel: "noopener noreferrer"
    })
  }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BBlocksAds);

/***/ }),

/***/ "../bpl-tools/Components/index.js":
/*!****************************************!*\
  !*** ../bpl-tools/Components/index.js ***!
  \****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AdvBackground: () => (/* reexport safe */ _AdvBackground_AdvBackground__WEBPACK_IMPORTED_MODULE_1__["default"]),
/* harmony export */   BBlocksAds: () => (/* reexport safe */ _Utility_BBlocksAds__WEBPACK_IMPORTED_MODULE_38__["default"]),
/* harmony export */   BButtonGroup: () => (/* reexport safe */ _BButtonGroup_BButtonGroup__WEBPACK_IMPORTED_MODULE_4__["default"]),
/* harmony export */   Background: () => (/* reexport safe */ _Background_Background__WEBPACK_IMPORTED_MODULE_2__["default"]),
/* harmony export */   Badge: () => (/* reexport safe */ _Badge__WEBPACK_IMPORTED_MODULE_3__["default"]),
/* harmony export */   BlockContentEditor: () => (/* reexport safe */ _BlockContentEditor_BlockContentEditor__WEBPACK_IMPORTED_MODULE_5__["default"]),
/* harmony export */   BlockContentModal: () => (/* reexport safe */ _BlockContentEditor_BlockContentEditor__WEBPACK_IMPORTED_MODULE_5__.BlockContentModal),
/* harmony export */   BoxControl: () => (/* reexport safe */ _BoxControl_BoxControl__WEBPACK_IMPORTED_MODULE_6__["default"]),
/* harmony export */   BplBlockPreview: () => (/* reexport safe */ _BplBlockPreview_BplBlockPreview__WEBPACK_IMPORTED_MODULE_7__["default"]),
/* harmony export */   BtnGroup: () => (/* reexport safe */ _BtnGroup_BtnGroup__WEBPACK_IMPORTED_MODULE_8__["default"]),
/* harmony export */   Button: () => (/* reexport safe */ _Button_Button__WEBPACK_IMPORTED_MODULE_9__["default"]),
/* harmony export */   ColorControl: () => (/* reexport safe */ _ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_10__.ColorControl),
/* harmony export */   ColorsControl: () => (/* reexport safe */ _ColorsControl_ColorsControl__WEBPACK_IMPORTED_MODULE_11__["default"]),
/* harmony export */   CustomCodeEditor: () => (/* reexport safe */ _CustomCodeEditor_CustomCodeEditor__WEBPACK_IMPORTED_MODULE_12__["default"]),
/* harmony export */   Device: () => (/* reexport safe */ _Device_Device__WEBPACK_IMPORTED_MODULE_13__["default"]),
/* harmony export */   DynamicTag: () => (/* reexport safe */ _DynamicTag_DynamicTag__WEBPACK_IMPORTED_MODULE_14__["default"]),
/* harmony export */   GoogleFontsProvider: () => (/* reexport safe */ _Typography_GoogleFonts__WEBPACK_IMPORTED_MODULE_37__.GoogleFontsProvider),
/* harmony export */   Gradient: () => (/* reexport safe */ _Gradient_Gradient__WEBPACK_IMPORTED_MODULE_15__["default"]),
/* harmony export */   HelpPanel: () => (/* reexport safe */ _HelpPanel_HelpPanel__WEBPACK_IMPORTED_MODULE_16__["default"]),
/* harmony export */   HelpTooltip: () => (/* reexport safe */ _HelpTooltip_HelpTooltip__WEBPACK_IMPORTED_MODULE_17__["default"]),
/* harmony export */   HexColorControl: () => (/* reexport safe */ _ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_10__.HexColorControl),
/* harmony export */   IconControl: () => (/* reexport safe */ _IconControl_IconControl__WEBPACK_IMPORTED_MODULE_18__["default"]),
/* harmony export */   IconLibrary: () => (/* reexport safe */ _IconLibrary_IconLibrary__WEBPACK_IMPORTED_MODULE_19__["default"]),
/* harmony export */   InlineDetailMediaUpload: () => (/* reexport safe */ _MediaControl_MediaControl__WEBPACK_IMPORTED_MODULE_23__.InlineDetailMediaUpload),
/* harmony export */   InlineMediaUpload: () => (/* reexport safe */ _MediaControl_MediaControl__WEBPACK_IMPORTED_MODULE_23__.InlineMediaUpload),
/* harmony export */   ItemsPanel: () => (/* reexport safe */ _ItemsPanel_ItemsPanel__WEBPACK_IMPORTED_MODULE_20__["default"]),
/* harmony export */   Label: () => (/* reexport safe */ _Label_Label__WEBPACK_IMPORTED_MODULE_21__["default"]),
/* harmony export */   Loading: () => (/* reexport safe */ _Loading_Loading__WEBPACK_IMPORTED_MODULE_22__["default"]),
/* harmony export */   MediaArea: () => (/* reexport safe */ _MediaControl_MediaControl__WEBPACK_IMPORTED_MODULE_23__.MediaArea),
/* harmony export */   MediaEditControl: () => (/* reexport safe */ _MediaControl_MediaControl__WEBPACK_IMPORTED_MODULE_23__.MediaEditControl),
/* harmony export */   MediaPlaceholder: () => (/* reexport safe */ _MediaControl_MediaControl__WEBPACK_IMPORTED_MODULE_23__.MediaPlaceholder),
/* harmony export */   MultiSelectControl: () => (/* reexport safe */ _MultiSelectControl_MultiSelectControl__WEBPACK_IMPORTED_MODULE_24__["default"]),
/* harmony export */   Notice: () => (/* reexport safe */ _Notice__WEBPACK_IMPORTED_MODULE_25__["default"]),
/* harmony export */   OverlayControl: () => (/* reexport safe */ _OverlayControl_OverlayControl__WEBPACK_IMPORTED_MODULE_27__["default"]),
/* harmony export */   PanelSelectControl: () => (/* reexport safe */ _PanelSelectControl_PanelSelectControl__WEBPACK_IMPORTED_MODULE_28__["default"]),
/* harmony export */   SafeHTML: () => (/* reexport safe */ _SafeHTML_SafeHTML__WEBPACK_IMPORTED_MODULE_26__["default"]),
/* harmony export */   SelectPureControl: () => (/* reexport safe */ _SelectPureControl_SelectPureControl__WEBPACK_IMPORTED_MODULE_29__["default"]),
/* harmony export */   SelectTokenField: () => (/* reexport safe */ _SelectTokenField_SelectTokenField__WEBPACK_IMPORTED_MODULE_30__["default"]),
/* harmony export */   SeparatorControl: () => (/* reexport safe */ _SeparatorControl_SeparatorControl__WEBPACK_IMPORTED_MODULE_31__["default"]),
/* harmony export */   ShadowControl: () => (/* reexport safe */ _ShadowControl_ShadowControl__WEBPACK_IMPORTED_MODULE_32__["default"]),
/* harmony export */   SolidBackground: () => (/* reexport safe */ _SolidBackground_SolidBackground__WEBPACK_IMPORTED_MODULE_33__["default"]),
/* harmony export */   SortableControl: () => (/* reexport safe */ _SortableControl_SortableControl__WEBPACK_IMPORTED_MODULE_34__["default"]),
/* harmony export */   TinyEditor: () => (/* reexport safe */ _TinyEditor_TinyEditor__WEBPACK_IMPORTED_MODULE_35__["default"]),
/* harmony export */   Typography: () => (/* reexport safe */ _Typography_Typography__WEBPACK_IMPORTED_MODULE_36__["default"]),
/* harmony export */   htmlToReact: () => (/* reexport safe */ _SafeHTML_SafeHTML__WEBPACK_IMPORTED_MODULE_26__.htmlToReact)
/* harmony export */ });
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.scss */ "../bpl-tools/Components/style.scss");
/* harmony import */ var _AdvBackground_AdvBackground__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./AdvBackground/AdvBackground */ "../bpl-tools/Components/AdvBackground/AdvBackground.js");
/* harmony import */ var _Background_Background__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Background/Background */ "../bpl-tools/Components/Background/Background.js");
/* harmony import */ var _Badge__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Badge */ "../bpl-tools/Components/Badge/index.js");
/* harmony import */ var _BButtonGroup_BButtonGroup__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./BButtonGroup/BButtonGroup */ "../bpl-tools/Components/BButtonGroup/BButtonGroup.js");
/* harmony import */ var _BlockContentEditor_BlockContentEditor__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./BlockContentEditor/BlockContentEditor */ "../bpl-tools/Components/BlockContentEditor/BlockContentEditor.js");
/* harmony import */ var _BoxControl_BoxControl__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./BoxControl/BoxControl */ "../bpl-tools/Components/BoxControl/BoxControl.js");
/* harmony import */ var _BplBlockPreview_BplBlockPreview__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./BplBlockPreview/BplBlockPreview */ "../bpl-tools/Components/BplBlockPreview/BplBlockPreview.js");
/* harmony import */ var _BtnGroup_BtnGroup__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./BtnGroup/BtnGroup */ "../bpl-tools/Components/BtnGroup/BtnGroup.js");
/* harmony import */ var _Button_Button__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./Button/Button */ "../bpl-tools/Components/Button/Button.js");
/* harmony import */ var _ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./ColorControl/ColorControl */ "../bpl-tools/Components/ColorControl/ColorControl.js");
/* harmony import */ var _ColorsControl_ColorsControl__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./ColorsControl/ColorsControl */ "../bpl-tools/Components/ColorsControl/ColorsControl.js");
/* harmony import */ var _CustomCodeEditor_CustomCodeEditor__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./CustomCodeEditor/CustomCodeEditor */ "../bpl-tools/Components/CustomCodeEditor/CustomCodeEditor.js");
/* harmony import */ var _Device_Device__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./Device/Device */ "../bpl-tools/Components/Device/Device.js");
/* harmony import */ var _DynamicTag_DynamicTag__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./DynamicTag/DynamicTag */ "../bpl-tools/Components/DynamicTag/DynamicTag.js");
/* harmony import */ var _Gradient_Gradient__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./Gradient/Gradient */ "../bpl-tools/Components/Gradient/Gradient.js");
/* harmony import */ var _HelpPanel_HelpPanel__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./HelpPanel/HelpPanel */ "../bpl-tools/Components/HelpPanel/HelpPanel.js");
/* harmony import */ var _HelpTooltip_HelpTooltip__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./HelpTooltip/HelpTooltip */ "../bpl-tools/Components/HelpTooltip/HelpTooltip.js");
/* harmony import */ var _IconControl_IconControl__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./IconControl/IconControl */ "../bpl-tools/Components/IconControl/IconControl.js");
/* harmony import */ var _IconLibrary_IconLibrary__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./IconLibrary/IconLibrary */ "../bpl-tools/Components/IconLibrary/IconLibrary.js");
/* harmony import */ var _ItemsPanel_ItemsPanel__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ./ItemsPanel/ItemsPanel */ "../bpl-tools/Components/ItemsPanel/ItemsPanel.js");
/* harmony import */ var _Label_Label__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ./Label/Label */ "../bpl-tools/Components/Label/Label.js");
/* harmony import */ var _Loading_Loading__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ./Loading/Loading */ "../bpl-tools/Components/Loading/Loading.js");
/* harmony import */ var _MediaControl_MediaControl__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ./MediaControl/MediaControl */ "../bpl-tools/Components/MediaControl/MediaControl.js");
/* harmony import */ var _MultiSelectControl_MultiSelectControl__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ./MultiSelectControl/MultiSelectControl */ "../bpl-tools/Components/MultiSelectControl/MultiSelectControl.js");
/* harmony import */ var _Notice__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ./Notice */ "../bpl-tools/Components/Notice/index.js");
/* harmony import */ var _SafeHTML_SafeHTML__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ./SafeHTML/SafeHTML */ "../bpl-tools/Components/SafeHTML/SafeHTML.js");
/* harmony import */ var _OverlayControl_OverlayControl__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ./OverlayControl/OverlayControl */ "../bpl-tools/Components/OverlayControl/OverlayControl.js");
/* harmony import */ var _PanelSelectControl_PanelSelectControl__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ./PanelSelectControl/PanelSelectControl */ "../bpl-tools/Components/PanelSelectControl/PanelSelectControl.js");
/* harmony import */ var _SelectPureControl_SelectPureControl__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ./SelectPureControl/SelectPureControl */ "../bpl-tools/Components/SelectPureControl/SelectPureControl.js");
/* harmony import */ var _SelectTokenField_SelectTokenField__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ./SelectTokenField/SelectTokenField */ "../bpl-tools/Components/SelectTokenField/SelectTokenField.js");
/* harmony import */ var _SeparatorControl_SeparatorControl__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ./SeparatorControl/SeparatorControl */ "../bpl-tools/Components/SeparatorControl/SeparatorControl.js");
/* harmony import */ var _ShadowControl_ShadowControl__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ./ShadowControl/ShadowControl */ "../bpl-tools/Components/ShadowControl/ShadowControl.js");
/* harmony import */ var _SolidBackground_SolidBackground__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ./SolidBackground/SolidBackground */ "../bpl-tools/Components/SolidBackground/SolidBackground.js");
/* harmony import */ var _SortableControl_SortableControl__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ./SortableControl/SortableControl */ "../bpl-tools/Components/SortableControl/SortableControl.js");
/* harmony import */ var _TinyEditor_TinyEditor__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ./TinyEditor/TinyEditor */ "../bpl-tools/Components/TinyEditor/TinyEditor.js");
/* harmony import */ var _Typography_Typography__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ./Typography/Typography */ "../bpl-tools/Components/Typography/Typography.js");
/* harmony import */ var _Typography_GoogleFonts__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ./Typography/GoogleFonts */ "../bpl-tools/Components/Typography/GoogleFonts.js");
/* harmony import */ var _Utility_BBlocksAds__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ./Utility/BBlocksAds */ "../bpl-tools/Components/Utility/BBlocksAds.js");








































/***/ }),

/***/ "../bpl-tools/Components/style.scss":
/*!******************************************!*\
  !*** ../bpl-tools/Components/style.scss ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/GlobalColors/config.js":
/*!*******************************************!*\
  !*** ../bpl-tools/GlobalColors/config.js ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DEFAULT_PALETTE: () => (/* binding */ DEFAULT_PALETTE),
/* harmony export */   ROLES: () => (/* binding */ ROLES),
/* harmony export */   THEME_PREFIX: () => (/* binding */ THEME_PREFIX),
/* harmony export */   getConfig: () => (/* binding */ getConfig),
/* harmony export */   getPluginName: () => (/* binding */ getPluginName),
/* harmony export */   getSidebarId: () => (/* binding */ getSidebarId),
/* harmony export */   getStore: () => (/* binding */ getStore),
/* harmony export */   getVarPrefix: () => (/* binding */ getVarPrefix),
/* harmony export */   isGlobalColorsEnabled: () => (/* binding */ isGlobalColorsEnabled),
/* harmony export */   openGlobalColors: () => (/* binding */ openGlobalColors),
/* harmony export */   serverData: () => (/* binding */ serverData),
/* harmony export */   setConfig: () => (/* binding */ setConfig)
/* harmony export */ });
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_0__);
/**
 * Plugin colours: names, the per-plugin switch and the roles.
 *
 * Each plugin has its own palette. It turns the feature on from its editor entry with
 * enableGlobalColors({ prefix: 'apb', ... }) (see index.js); every name below comes from that
 * prefix: CSS variables --apb-color-*, the data store apb/global-colors, the sidebar
 * apb-global-colors and the data PHP prints as window.apbGlobalColors.
 * Each plugin bundles its own copy of bpl-tools, so the switch only affects that plugin:
 * plugins that have not been checked for script-fed colours keep the classic picker.
 */

const THEME_PREFIX = '--wp--preset--color--';

// extension: what a plugin's Pro edition adds to the palette (see Pro/index.js). Empty in a free build.
const config = {
  enabled: false,
  prefix: '',
  title: '',
  icon: 'art',
  upgradeUrl: '',
  hasSidebar: false,
  extension: null
};
const setConfig = values => Object.assign(config, values);
const getConfig = () => config;
const getStore = () => `${config.prefix}/global-colors`;
const getVarPrefix = () => `--${config.prefix}-color-`;
const getPluginName = () => `${config.prefix}-global-colors`;
const getSidebarId = () => `${getPluginName()}/panel`;

// Fixed roles: every palette fills the same slots. Keep in sync with ROLES in the plugin's GlobalColors.php (APB: APB\GlobalColors::ROLES).
// Only what a content block needs: the theme owns page backgrounds. `color` is the role's default.
const ROLES = [{
  slug: 'primary',
  name: 'Primary',
  use: 'Buttons, links, active states',
  color: '#3b4bdb'
}, {
  slug: 'secondary',
  name: 'Secondary',
  use: 'Hover states, badges',
  color: '#2a36a8'
}, {
  slug: 'on-primary',
  name: 'On Primary',
  use: 'Text on Primary and Secondary',
  color: '#ffffff'
}, {
  slug: 'heading',
  name: 'Heading',
  use: 'Titles and headings',
  color: '#12142e'
}, {
  slug: 'text',
  name: 'Text',
  use: 'Body text, excerpts',
  color: '#2b2f52'
}, {
  slug: 'muted',
  name: 'Muted',
  use: 'Meta text, icons, captions',
  color: '#5a5f7d'
}, {
  slug: 'surface',
  name: 'Surface',
  use: 'Chips, date badges, light panels',
  color: '#eef0fb'
}, {
  slug: 'border',
  name: 'Border',
  use: 'Borders, lines, dividers',
  color: '#d5d9ee'
}];

// The palette a site starts with: every role at its default colour.
const DEFAULT_PALETTE = {
  colors: Object.fromEntries(ROLES.map(({
    slug,
    color
  }) => [slug, color]))
};

// What the plugin's PHP hands to the editor (APB: APB\GlobalColors::enqueueEditorData).
const serverData = () => config.prefix && window[`${config.prefix}GlobalColors`] || null;

// True when this plugin opted in and its PHP is loaded.
const isGlobalColorsEnabled = () => config.enabled && !!serverData();

// Opens the plugin's colour panel in the editor sidebar.
const openGlobalColors = () => {
  const editPost = (0,_wordpress_data__WEBPACK_IMPORTED_MODULE_0__.dispatch)('core/edit-post');
  if (editPost?.openGeneralSidebar) {
    editPost.openGeneralSidebar(getSidebarId());
    return;
  }
  (0,_wordpress_data__WEBPACK_IMPORTED_MODULE_0__.dispatch)('core/interface')?.enableComplementaryArea?.('core', getSidebarId());
};

/***/ }),

/***/ "../bpl-tools/GlobalColors/utils.js":
/*!******************************************!*\
  !*** ../bpl-tools/GlobalColors/utils.js ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   isSafeThemeSlug: () => (/* binding */ isSafeThemeSlug),
/* harmony export */   paletteCSS: () => (/* binding */ paletteCSS),
/* harmony export */   paletteColors: () => (/* binding */ paletteColors),
/* harmony export */   parseRef: () => (/* binding */ parseRef),
/* harmony export */   resolveColor: () => (/* binding */ resolveColor),
/* harmony export */   toThemeVar: () => (/* binding */ toThemeVar),
/* harmony export */   toVar: () => (/* binding */ toVar)
/* harmony export */ });
/* harmony import */ var _config__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./config */ "../bpl-tools/GlobalColors/config.js");
/**
 * Global Colors helpers: build, read and resolve colour references.
 *
 * A block saves "var(--apb-color-primary, #3b4bdb)". The part after the comma is the colour at
 * the time it was picked, used when the palette is not printed (plugin off, colour deleted).
 *
 * A tint mixes a reference into another colour, for example light text on a dark image overlay:
 * "color-mix(in srgb, var(--apb-color-primary, #146EF5) 25%, #fff)".
 */

const toVar = (slug, color) => `var(${(0,_config__WEBPACK_IMPORTED_MODULE_0__.getVarPrefix)()}${slug}, ${color})`;
const toThemeVar = (slug, color) => `var(${_config__WEBPACK_IMPORTED_MODULE_0__.THEME_PREFIX}${slug}, ${color})`;

/**
 * @param {string} value A saved colour.
 * @returns {{type: 'global'|'theme', slug: string, fallback: string}|null} null for a plain colour.
 */
const parseRef = value => {
  if ('string' !== typeof value) {
    return null;
  }
  const own = (0,_config__WEBPACK_IMPORTED_MODULE_0__.getVarPrefix)();
  const match = value.trim().match(/^var\(\s*(--[a-z0-9]+-color-|--wp--preset--color--)([a-z0-9-]+)\s*(?:,\s*(.+))?\)$/i);
  // Another plugin's palette is not this one: treat its reference as a plain colour.
  if (!match || _config__WEBPACK_IMPORTED_MODULE_0__.THEME_PREFIX !== match[1].toLowerCase() && own !== match[1].toLowerCase()) {
    return null;
  }
  return {
    type: own === match[1].toLowerCase() ? 'global' : 'theme',
    slug: match[2].toLowerCase(),
    fallback: (match[3] || '').trim()
  };
};

// The colours of a palette: [{ slug, name, color }]. The roles, then the colours the plugin's extension adds.
const paletteColors = palette => [..._config__WEBPACK_IMPORTED_MODULE_0__.ROLES.map(({
  slug,
  name
}) => ({
  slug,
  name,
  color: palette?.colors?.[slug] || ''
})), ...((0,_config__WEBPACK_IMPORTED_MODULE_0__.getConfig)().extension?.colors?.(palette) || [])].filter(({
  color
}) => color);
const isMix = value => 'string' === typeof value && /^\s*color-mix\(.*var\(/i.test(value);
// A var() with its fallback, which may hold one level of brackets: var(--x, rgba(0, 0, 0, .5))
const INNER_REF = /var\((?:[^()]|\([^()]*\))*\)/gi;
const mixed = new Map();

// The browser mixes the colours, so the result is exactly what the block shows.
// Empty when the browser does not know color-mix().
const mixColor = css => {
  if (mixed.has(css)) {
    return mixed.get(css);
  }
  let color = '';
  if ('undefined' !== typeof document && document.body) {
    const probe = document.createElement('i');
    probe.style.display = 'none';
    probe.style.color = css;
    if (probe.style.color) {
      var _parts$;
      document.body.appendChild(probe);
      // Computed as "color(srgb 0.92 0.93 0.98)" or "color(srgb 0.92 0.93 0.98 / 0.5)"
      const computed = getComputedStyle(probe).color;
      const parts = computed.match(/^color\(srgb\s+([\d.e-]+)\s+([\d.e-]+)\s+([\d.e-]+)(?:\s*\/\s*([\d.e-]+))?\)$/i);
      color = parts ? `rgba(${parts.slice(1, 4).map(v => Math.round(parseFloat(v) * 255)).join(', ')}, ${(_parts$ = parts[4]) !== null && _parts$ !== void 0 ? _parts$ : 1})` : computed;
      probe.remove();
    }
  }
  mixed.set(css, color);
  return color;
};

/**
 * The real colour behind a saved value, for places that cannot read a CSS variable:
 * the colour picker, a canvas, a chart or animation library.
 */
const resolveColor = (value, palette, themeColors = []) => {
  const ref = parseRef(value);
  if (!ref) {
    // A tint: resolve the references inside it, then mix what is left.
    return isMix(value) ? mixColor(value.replace(INNER_REF, inner => resolveColor(inner, palette, themeColors) || 'transparent')) || value : value;
  }
  const found = 'global' === ref.type ? paletteColors(palette).find(({
    slug
  }) => slug === ref.slug) : themeColors.find(({
    slug
  }) => slug === ref.slug);
  return found?.color || ref.fallback || '';
};

// WordPress turns a theme slug into kebab-case for the variable name; only slugs it leaves alone can be referenced safely.
const isSafeThemeSlug = slug => 'string' === typeof slug && /^[a-z]+(?:-[a-z0-9]+)*$/.test(slug) && !/[a-z][0-9]|[0-9][a-z]/.test(slug);
const paletteCSS = palette => `:root{${paletteColors(palette).map(({
  slug,
  color
}) => `${(0,_config__WEBPACK_IMPORTED_MODULE_0__.getVarPrefix)()}${slug}:${color};`).join('')}}`;

/***/ }),

/***/ "../bpl-tools/node_modules/@dnd-kit/accessibility/dist/accessibility.esm.js":
/*!**********************************************************************************!*\
  !*** ../bpl-tools/node_modules/@dnd-kit/accessibility/dist/accessibility.esm.js ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HiddenText: () => (/* binding */ HiddenText),
/* harmony export */   LiveRegion: () => (/* binding */ LiveRegion),
/* harmony export */   useAnnouncement: () => (/* binding */ useAnnouncement)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);


const hiddenStyles = {
  display: 'none'
};
function HiddenText(_ref) {
  let {
    id,
    value
  } = _ref;
  return react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    id: id,
    style: hiddenStyles
  }, value);
}

function LiveRegion(_ref) {
  let {
    id,
    announcement,
    ariaLiveType = "assertive"
  } = _ref;
  // Hide element visually but keep it readable by screen readers
  const visuallyHidden = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: 1,
    height: 1,
    margin: -1,
    border: 0,
    padding: 0,
    overflow: 'hidden',
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(100%)',
    whiteSpace: 'nowrap'
  };
  return react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    id: id,
    style: visuallyHidden,
    role: "status",
    "aria-live": ariaLiveType,
    "aria-atomic": true
  }, announcement);
}

function useAnnouncement() {
  const [announcement, setAnnouncement] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const announce = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(value => {
    if (value != null) {
      setAnnouncement(value);
    }
  }, []);
  return {
    announce,
    announcement
  };
}


//# sourceMappingURL=accessibility.esm.js.map


/***/ }),

/***/ "../bpl-tools/node_modules/@dnd-kit/core/dist/core.esm.js":
/*!****************************************************************!*\
  !*** ../bpl-tools/node_modules/@dnd-kit/core/dist/core.esm.js ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AutoScrollActivator: () => (/* binding */ AutoScrollActivator),
/* harmony export */   DndContext: () => (/* binding */ DndContext),
/* harmony export */   DragOverlay: () => (/* binding */ DragOverlay),
/* harmony export */   KeyboardCode: () => (/* binding */ KeyboardCode),
/* harmony export */   KeyboardSensor: () => (/* binding */ KeyboardSensor),
/* harmony export */   MeasuringFrequency: () => (/* binding */ MeasuringFrequency),
/* harmony export */   MeasuringStrategy: () => (/* binding */ MeasuringStrategy),
/* harmony export */   MouseSensor: () => (/* binding */ MouseSensor),
/* harmony export */   PointerSensor: () => (/* binding */ PointerSensor),
/* harmony export */   TouchSensor: () => (/* binding */ TouchSensor),
/* harmony export */   TraversalOrder: () => (/* binding */ TraversalOrder),
/* harmony export */   applyModifiers: () => (/* binding */ applyModifiers),
/* harmony export */   closestCenter: () => (/* binding */ closestCenter),
/* harmony export */   closestCorners: () => (/* binding */ closestCorners),
/* harmony export */   defaultAnnouncements: () => (/* binding */ defaultAnnouncements),
/* harmony export */   defaultCoordinates: () => (/* binding */ defaultCoordinates),
/* harmony export */   defaultDropAnimation: () => (/* binding */ defaultDropAnimationConfiguration),
/* harmony export */   defaultDropAnimationSideEffects: () => (/* binding */ defaultDropAnimationSideEffects),
/* harmony export */   defaultKeyboardCoordinateGetter: () => (/* binding */ defaultKeyboardCoordinateGetter),
/* harmony export */   defaultScreenReaderInstructions: () => (/* binding */ defaultScreenReaderInstructions),
/* harmony export */   getClientRect: () => (/* binding */ getClientRect),
/* harmony export */   getFirstCollision: () => (/* binding */ getFirstCollision),
/* harmony export */   getScrollableAncestors: () => (/* binding */ getScrollableAncestors),
/* harmony export */   pointerWithin: () => (/* binding */ pointerWithin),
/* harmony export */   rectIntersection: () => (/* binding */ rectIntersection),
/* harmony export */   useDndContext: () => (/* binding */ useDndContext),
/* harmony export */   useDndMonitor: () => (/* binding */ useDndMonitor),
/* harmony export */   useDraggable: () => (/* binding */ useDraggable),
/* harmony export */   useDroppable: () => (/* binding */ useDroppable),
/* harmony export */   useSensor: () => (/* binding */ useSensor),
/* harmony export */   useSensors: () => (/* binding */ useSensors)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom */ "react-dom");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_dom__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @dnd-kit/utilities */ "../bpl-tools/node_modules/@dnd-kit/utilities/dist/utilities.esm.js");
/* harmony import */ var _dnd_kit_accessibility__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @dnd-kit/accessibility */ "../bpl-tools/node_modules/@dnd-kit/accessibility/dist/accessibility.esm.js");





const DndMonitorContext = /*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(null);

function useDndMonitor(listener) {
  const registerListener = (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(DndMonitorContext);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!registerListener) {
      throw new Error('useDndMonitor must be used within a children of <DndContext>');
    }

    const unsubscribe = registerListener(listener);
    return unsubscribe;
  }, [listener, registerListener]);
}

function useDndMonitorProvider() {
  const [listeners] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(() => new Set());
  const registerListener = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(listener => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }, [listeners]);
  const dispatch = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(_ref => {
    let {
      type,
      event
    } = _ref;
    listeners.forEach(listener => {
      var _listener$type;

      return (_listener$type = listener[type]) == null ? void 0 : _listener$type.call(listener, event);
    });
  }, [listeners]);
  return [dispatch, registerListener];
}

const defaultScreenReaderInstructions = {
  draggable: "\n    To pick up a draggable item, press the space bar.\n    While dragging, use the arrow keys to move the item.\n    Press space again to drop the item in its new position, or press escape to cancel.\n  "
};
const defaultAnnouncements = {
  onDragStart(_ref) {
    let {
      active
    } = _ref;
    return "Picked up draggable item " + active.id + ".";
  },

  onDragOver(_ref2) {
    let {
      active,
      over
    } = _ref2;

    if (over) {
      return "Draggable item " + active.id + " was moved over droppable area " + over.id + ".";
    }

    return "Draggable item " + active.id + " is no longer over a droppable area.";
  },

  onDragEnd(_ref3) {
    let {
      active,
      over
    } = _ref3;

    if (over) {
      return "Draggable item " + active.id + " was dropped over droppable area " + over.id;
    }

    return "Draggable item " + active.id + " was dropped.";
  },

  onDragCancel(_ref4) {
    let {
      active
    } = _ref4;
    return "Dragging was cancelled. Draggable item " + active.id + " was dropped.";
  }

};

function Accessibility(_ref) {
  let {
    announcements = defaultAnnouncements,
    container,
    hiddenTextDescribedById,
    screenReaderInstructions = defaultScreenReaderInstructions
  } = _ref;
  const {
    announce,
    announcement
  } = (0,_dnd_kit_accessibility__WEBPACK_IMPORTED_MODULE_3__.useAnnouncement)();
  const liveRegionId = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useUniqueId)("DndLiveRegion");
  const [mounted, setMounted] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    setMounted(true);
  }, []);
  useDndMonitor((0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => ({
    onDragStart(_ref2) {
      let {
        active
      } = _ref2;
      announce(announcements.onDragStart({
        active
      }));
    },

    onDragMove(_ref3) {
      let {
        active,
        over
      } = _ref3;

      if (announcements.onDragMove) {
        announce(announcements.onDragMove({
          active,
          over
        }));
      }
    },

    onDragOver(_ref4) {
      let {
        active,
        over
      } = _ref4;
      announce(announcements.onDragOver({
        active,
        over
      }));
    },

    onDragEnd(_ref5) {
      let {
        active,
        over
      } = _ref5;
      announce(announcements.onDragEnd({
        active,
        over
      }));
    },

    onDragCancel(_ref6) {
      let {
        active,
        over
      } = _ref6;
      announce(announcements.onDragCancel({
        active,
        over
      }));
    }

  }), [announce, announcements]));

  if (!mounted) {
    return null;
  }

  const markup = react__WEBPACK_IMPORTED_MODULE_0___default().createElement((react__WEBPACK_IMPORTED_MODULE_0___default().Fragment), null, react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_dnd_kit_accessibility__WEBPACK_IMPORTED_MODULE_3__.HiddenText, {
    id: hiddenTextDescribedById,
    value: screenReaderInstructions.draggable
  }), react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_dnd_kit_accessibility__WEBPACK_IMPORTED_MODULE_3__.LiveRegion, {
    id: liveRegionId,
    announcement: announcement
  }));
  return container ? (0,react_dom__WEBPACK_IMPORTED_MODULE_1__.createPortal)(markup, container) : markup;
}

var Action;

(function (Action) {
  Action["DragStart"] = "dragStart";
  Action["DragMove"] = "dragMove";
  Action["DragEnd"] = "dragEnd";
  Action["DragCancel"] = "dragCancel";
  Action["DragOver"] = "dragOver";
  Action["RegisterDroppable"] = "registerDroppable";
  Action["SetDroppableDisabled"] = "setDroppableDisabled";
  Action["UnregisterDroppable"] = "unregisterDroppable";
})(Action || (Action = {}));

function noop() {}

function useSensor(sensor, options) {
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => ({
    sensor,
    options: options != null ? options : {}
  }), // eslint-disable-next-line react-hooks/exhaustive-deps
  [sensor, options]);
}

function useSensors() {
  for (var _len = arguments.length, sensors = new Array(_len), _key = 0; _key < _len; _key++) {
    sensors[_key] = arguments[_key];
  }

  return (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => [...sensors].filter(sensor => sensor != null), // eslint-disable-next-line react-hooks/exhaustive-deps
  [...sensors]);
}

const defaultCoordinates = /*#__PURE__*/Object.freeze({
  x: 0,
  y: 0
});

/**
 * Returns the distance between two points
 */
function distanceBetween(p1, p2) {
  return Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));
}

function getRelativeTransformOrigin(event, rect) {
  const eventCoordinates = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.getEventCoordinates)(event);

  if (!eventCoordinates) {
    return '0 0';
  }

  const transformOrigin = {
    x: (eventCoordinates.x - rect.left) / rect.width * 100,
    y: (eventCoordinates.y - rect.top) / rect.height * 100
  };
  return transformOrigin.x + "% " + transformOrigin.y + "%";
}

/**
 * Sort collisions from smallest to greatest value
 */
function sortCollisionsAsc(_ref, _ref2) {
  let {
    data: {
      value: a
    }
  } = _ref;
  let {
    data: {
      value: b
    }
  } = _ref2;
  return a - b;
}
/**
 * Sort collisions from greatest to smallest value
 */

function sortCollisionsDesc(_ref3, _ref4) {
  let {
    data: {
      value: a
    }
  } = _ref3;
  let {
    data: {
      value: b
    }
  } = _ref4;
  return b - a;
}
/**
 * Returns the coordinates of the corners of a given rectangle:
 * [TopLeft {x, y}, TopRight {x, y}, BottomLeft {x, y}, BottomRight {x, y}]
 */

function cornersOfRectangle(_ref5) {
  let {
    left,
    top,
    height,
    width
  } = _ref5;
  return [{
    x: left,
    y: top
  }, {
    x: left + width,
    y: top
  }, {
    x: left,
    y: top + height
  }, {
    x: left + width,
    y: top + height
  }];
}
function getFirstCollision(collisions, property) {
  if (!collisions || collisions.length === 0) {
    return null;
  }

  const [firstCollision] = collisions;
  return property ? firstCollision[property] : firstCollision;
}

/**
 * Returns the coordinates of the center of a given ClientRect
 */

function centerOfRectangle(rect, left, top) {
  if (left === void 0) {
    left = rect.left;
  }

  if (top === void 0) {
    top = rect.top;
  }

  return {
    x: left + rect.width * 0.5,
    y: top + rect.height * 0.5
  };
}
/**
 * Returns the closest rectangles from an array of rectangles to the center of a given
 * rectangle.
 */


const closestCenter = _ref => {
  let {
    collisionRect,
    droppableRects,
    droppableContainers
  } = _ref;
  const centerRect = centerOfRectangle(collisionRect, collisionRect.left, collisionRect.top);
  const collisions = [];

  for (const droppableContainer of droppableContainers) {
    const {
      id
    } = droppableContainer;
    const rect = droppableRects.get(id);

    if (rect) {
      const distBetween = distanceBetween(centerOfRectangle(rect), centerRect);
      collisions.push({
        id,
        data: {
          droppableContainer,
          value: distBetween
        }
      });
    }
  }

  return collisions.sort(sortCollisionsAsc);
};

/**
 * Returns the closest rectangles from an array of rectangles to the corners of
 * another rectangle.
 */

const closestCorners = _ref => {
  let {
    collisionRect,
    droppableRects,
    droppableContainers
  } = _ref;
  const corners = cornersOfRectangle(collisionRect);
  const collisions = [];

  for (const droppableContainer of droppableContainers) {
    const {
      id
    } = droppableContainer;
    const rect = droppableRects.get(id);

    if (rect) {
      const rectCorners = cornersOfRectangle(rect);
      const distances = corners.reduce((accumulator, corner, index) => {
        return accumulator + distanceBetween(rectCorners[index], corner);
      }, 0);
      const effectiveDistance = Number((distances / 4).toFixed(4));
      collisions.push({
        id,
        data: {
          droppableContainer,
          value: effectiveDistance
        }
      });
    }
  }

  return collisions.sort(sortCollisionsAsc);
};

/**
 * Returns the intersecting rectangle area between two rectangles
 */

function getIntersectionRatio(entry, target) {
  const top = Math.max(target.top, entry.top);
  const left = Math.max(target.left, entry.left);
  const right = Math.min(target.left + target.width, entry.left + entry.width);
  const bottom = Math.min(target.top + target.height, entry.top + entry.height);
  const width = right - left;
  const height = bottom - top;

  if (left < right && top < bottom) {
    const targetArea = target.width * target.height;
    const entryArea = entry.width * entry.height;
    const intersectionArea = width * height;
    const intersectionRatio = intersectionArea / (targetArea + entryArea - intersectionArea);
    return Number(intersectionRatio.toFixed(4));
  } // Rectangles do not overlap, or overlap has an area of zero (edge/corner overlap)


  return 0;
}
/**
 * Returns the rectangles that has the greatest intersection area with a given
 * rectangle in an array of rectangles.
 */

const rectIntersection = _ref => {
  let {
    collisionRect,
    droppableRects,
    droppableContainers
  } = _ref;
  const collisions = [];

  for (const droppableContainer of droppableContainers) {
    const {
      id
    } = droppableContainer;
    const rect = droppableRects.get(id);

    if (rect) {
      const intersectionRatio = getIntersectionRatio(rect, collisionRect);

      if (intersectionRatio > 0) {
        collisions.push({
          id,
          data: {
            droppableContainer,
            value: intersectionRatio
          }
        });
      }
    }
  }

  return collisions.sort(sortCollisionsDesc);
};

/**
 * Check if a given point is contained within a bounding rectangle
 */

function isPointWithinRect(point, rect) {
  const {
    top,
    left,
    bottom,
    right
  } = rect;
  return top <= point.y && point.y <= bottom && left <= point.x && point.x <= right;
}
/**
 * Returns the rectangles that the pointer is hovering over
 */


const pointerWithin = _ref => {
  let {
    droppableContainers,
    droppableRects,
    pointerCoordinates
  } = _ref;

  if (!pointerCoordinates) {
    return [];
  }

  const collisions = [];

  for (const droppableContainer of droppableContainers) {
    const {
      id
    } = droppableContainer;
    const rect = droppableRects.get(id);

    if (rect && isPointWithinRect(pointerCoordinates, rect)) {
      /* There may be more than a single rectangle intersecting
       * with the pointer coordinates. In order to sort the
       * colliding rectangles, we measure the distance between
       * the pointer and the corners of the intersecting rectangle
       */
      const corners = cornersOfRectangle(rect);
      const distances = corners.reduce((accumulator, corner) => {
        return accumulator + distanceBetween(pointerCoordinates, corner);
      }, 0);
      const effectiveDistance = Number((distances / 4).toFixed(4));
      collisions.push({
        id,
        data: {
          droppableContainer,
          value: effectiveDistance
        }
      });
    }
  }

  return collisions.sort(sortCollisionsAsc);
};

function adjustScale(transform, rect1, rect2) {
  return { ...transform,
    scaleX: rect1 && rect2 ? rect1.width / rect2.width : 1,
    scaleY: rect1 && rect2 ? rect1.height / rect2.height : 1
  };
}

function getRectDelta(rect1, rect2) {
  return rect1 && rect2 ? {
    x: rect1.left - rect2.left,
    y: rect1.top - rect2.top
  } : defaultCoordinates;
}

function createRectAdjustmentFn(modifier) {
  return function adjustClientRect(rect) {
    for (var _len = arguments.length, adjustments = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
      adjustments[_key - 1] = arguments[_key];
    }

    return adjustments.reduce((acc, adjustment) => ({ ...acc,
      top: acc.top + modifier * adjustment.y,
      bottom: acc.bottom + modifier * adjustment.y,
      left: acc.left + modifier * adjustment.x,
      right: acc.right + modifier * adjustment.x
    }), { ...rect
    });
  };
}
const getAdjustedRect = /*#__PURE__*/createRectAdjustmentFn(1);

function parseTransform(transform) {
  if (transform.startsWith('matrix3d(')) {
    const transformArray = transform.slice(9, -1).split(/, /);
    return {
      x: +transformArray[12],
      y: +transformArray[13],
      scaleX: +transformArray[0],
      scaleY: +transformArray[5]
    };
  } else if (transform.startsWith('matrix(')) {
    const transformArray = transform.slice(7, -1).split(/, /);
    return {
      x: +transformArray[4],
      y: +transformArray[5],
      scaleX: +transformArray[0],
      scaleY: +transformArray[3]
    };
  }

  return null;
}

function inverseTransform(rect, transform, transformOrigin) {
  const parsedTransform = parseTransform(transform);

  if (!parsedTransform) {
    return rect;
  }

  const {
    scaleX,
    scaleY,
    x: translateX,
    y: translateY
  } = parsedTransform;
  const x = rect.left - translateX - (1 - scaleX) * parseFloat(transformOrigin);
  const y = rect.top - translateY - (1 - scaleY) * parseFloat(transformOrigin.slice(transformOrigin.indexOf(' ') + 1));
  const w = scaleX ? rect.width / scaleX : rect.width;
  const h = scaleY ? rect.height / scaleY : rect.height;
  return {
    width: w,
    height: h,
    top: y,
    right: x + w,
    bottom: y + h,
    left: x
  };
}

const defaultOptions = {
  ignoreTransform: false
};
/**
 * Returns the bounding client rect of an element relative to the viewport.
 */

function getClientRect(element, options) {
  if (options === void 0) {
    options = defaultOptions;
  }

  let rect = element.getBoundingClientRect();

  if (options.ignoreTransform) {
    const {
      transform,
      transformOrigin
    } = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.getWindow)(element).getComputedStyle(element);

    if (transform) {
      rect = inverseTransform(rect, transform, transformOrigin);
    }
  }

  const {
    top,
    left,
    width,
    height,
    bottom,
    right
  } = rect;
  return {
    top,
    left,
    width,
    height,
    bottom,
    right
  };
}
/**
 * Returns the bounding client rect of an element relative to the viewport.
 *
 * @remarks
 * The ClientRect returned by this method does not take into account transforms
 * applied to the element it measures.
 *
 */

function getTransformAgnosticClientRect(element) {
  return getClientRect(element, {
    ignoreTransform: true
  });
}

function getWindowClientRect(element) {
  const width = element.innerWidth;
  const height = element.innerHeight;
  return {
    top: 0,
    left: 0,
    right: width,
    bottom: height,
    width,
    height
  };
}

function isFixed(node, computedStyle) {
  if (computedStyle === void 0) {
    computedStyle = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.getWindow)(node).getComputedStyle(node);
  }

  return computedStyle.position === 'fixed';
}

function isScrollable(element, computedStyle) {
  if (computedStyle === void 0) {
    computedStyle = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.getWindow)(element).getComputedStyle(element);
  }

  const overflowRegex = /(auto|scroll|overlay)/;
  const properties = ['overflow', 'overflowX', 'overflowY'];
  return properties.some(property => {
    const value = computedStyle[property];
    return typeof value === 'string' ? overflowRegex.test(value) : false;
  });
}

function getScrollableAncestors(element, limit) {
  const scrollParents = [];

  function findScrollableAncestors(node) {
    if (limit != null && scrollParents.length >= limit) {
      return scrollParents;
    }

    if (!node) {
      return scrollParents;
    }

    if ((0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.isDocument)(node) && node.scrollingElement != null && !scrollParents.includes(node.scrollingElement)) {
      scrollParents.push(node.scrollingElement);
      return scrollParents;
    }

    if (!(0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.isHTMLElement)(node) || (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.isSVGElement)(node)) {
      return scrollParents;
    }

    if (scrollParents.includes(node)) {
      return scrollParents;
    }

    const computedStyle = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.getWindow)(element).getComputedStyle(node);

    if (node !== element) {
      if (isScrollable(node, computedStyle)) {
        scrollParents.push(node);
      }
    }

    if (isFixed(node, computedStyle)) {
      return scrollParents;
    }

    return findScrollableAncestors(node.parentNode);
  }

  if (!element) {
    return scrollParents;
  }

  return findScrollableAncestors(element);
}
function getFirstScrollableAncestor(node) {
  const [firstScrollableAncestor] = getScrollableAncestors(node, 1);
  return firstScrollableAncestor != null ? firstScrollableAncestor : null;
}

function getScrollableElement(element) {
  if (!_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.canUseDOM || !element) {
    return null;
  }

  if ((0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.isWindow)(element)) {
    return element;
  }

  if (!(0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.isNode)(element)) {
    return null;
  }

  if ((0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.isDocument)(element) || element === (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.getOwnerDocument)(element).scrollingElement) {
    return window;
  }

  if ((0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.isHTMLElement)(element)) {
    return element;
  }

  return null;
}

function getScrollXCoordinate(element) {
  if ((0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.isWindow)(element)) {
    return element.scrollX;
  }

  return element.scrollLeft;
}
function getScrollYCoordinate(element) {
  if ((0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.isWindow)(element)) {
    return element.scrollY;
  }

  return element.scrollTop;
}
function getScrollCoordinates(element) {
  return {
    x: getScrollXCoordinate(element),
    y: getScrollYCoordinate(element)
  };
}

var Direction;

(function (Direction) {
  Direction[Direction["Forward"] = 1] = "Forward";
  Direction[Direction["Backward"] = -1] = "Backward";
})(Direction || (Direction = {}));

function isDocumentScrollingElement(element) {
  if (!_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.canUseDOM || !element) {
    return false;
  }

  return element === document.scrollingElement;
}

function getScrollPosition(scrollingContainer) {
  const minScroll = {
    x: 0,
    y: 0
  };
  const dimensions = isDocumentScrollingElement(scrollingContainer) ? {
    height: window.innerHeight,
    width: window.innerWidth
  } : {
    height: scrollingContainer.clientHeight,
    width: scrollingContainer.clientWidth
  };
  const maxScroll = {
    x: scrollingContainer.scrollWidth - dimensions.width,
    y: scrollingContainer.scrollHeight - dimensions.height
  };
  const isTop = scrollingContainer.scrollTop <= minScroll.y;
  const isLeft = scrollingContainer.scrollLeft <= minScroll.x;
  const isBottom = scrollingContainer.scrollTop >= maxScroll.y;
  const isRight = scrollingContainer.scrollLeft >= maxScroll.x;
  return {
    isTop,
    isLeft,
    isBottom,
    isRight,
    maxScroll,
    minScroll
  };
}

const defaultThreshold = {
  x: 0.2,
  y: 0.2
};
function getScrollDirectionAndSpeed(scrollContainer, scrollContainerRect, _ref, acceleration, thresholdPercentage) {
  let {
    top,
    left,
    right,
    bottom
  } = _ref;

  if (acceleration === void 0) {
    acceleration = 10;
  }

  if (thresholdPercentage === void 0) {
    thresholdPercentage = defaultThreshold;
  }

  const {
    isTop,
    isBottom,
    isLeft,
    isRight
  } = getScrollPosition(scrollContainer);
  const direction = {
    x: 0,
    y: 0
  };
  const speed = {
    x: 0,
    y: 0
  };
  const threshold = {
    height: scrollContainerRect.height * thresholdPercentage.y,
    width: scrollContainerRect.width * thresholdPercentage.x
  };

  if (!isTop && top <= scrollContainerRect.top + threshold.height) {
    // Scroll Up
    direction.y = Direction.Backward;
    speed.y = acceleration * Math.abs((scrollContainerRect.top + threshold.height - top) / threshold.height);
  } else if (!isBottom && bottom >= scrollContainerRect.bottom - threshold.height) {
    // Scroll Down
    direction.y = Direction.Forward;
    speed.y = acceleration * Math.abs((scrollContainerRect.bottom - threshold.height - bottom) / threshold.height);
  }

  if (!isRight && right >= scrollContainerRect.right - threshold.width) {
    // Scroll Right
    direction.x = Direction.Forward;
    speed.x = acceleration * Math.abs((scrollContainerRect.right - threshold.width - right) / threshold.width);
  } else if (!isLeft && left <= scrollContainerRect.left + threshold.width) {
    // Scroll Left
    direction.x = Direction.Backward;
    speed.x = acceleration * Math.abs((scrollContainerRect.left + threshold.width - left) / threshold.width);
  }

  return {
    direction,
    speed
  };
}

function getScrollElementRect(element) {
  if (element === document.scrollingElement) {
    const {
      innerWidth,
      innerHeight
    } = window;
    return {
      top: 0,
      left: 0,
      right: innerWidth,
      bottom: innerHeight,
      width: innerWidth,
      height: innerHeight
    };
  }

  const {
    top,
    left,
    right,
    bottom
  } = element.getBoundingClientRect();
  return {
    top,
    left,
    right,
    bottom,
    width: element.clientWidth,
    height: element.clientHeight
  };
}

function getScrollOffsets(scrollableAncestors) {
  return scrollableAncestors.reduce((acc, node) => {
    return (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.add)(acc, getScrollCoordinates(node));
  }, defaultCoordinates);
}
function getScrollXOffset(scrollableAncestors) {
  return scrollableAncestors.reduce((acc, node) => {
    return acc + getScrollXCoordinate(node);
  }, 0);
}
function getScrollYOffset(scrollableAncestors) {
  return scrollableAncestors.reduce((acc, node) => {
    return acc + getScrollYCoordinate(node);
  }, 0);
}

function scrollIntoViewIfNeeded(element, measure) {
  if (measure === void 0) {
    measure = getClientRect;
  }

  if (!element) {
    return;
  }

  const {
    top,
    left,
    bottom,
    right
  } = measure(element);
  const firstScrollableAncestor = getFirstScrollableAncestor(element);

  if (!firstScrollableAncestor) {
    return;
  }

  if (bottom <= 0 || right <= 0 || top >= window.innerHeight || left >= window.innerWidth) {
    element.scrollIntoView({
      block: 'center',
      inline: 'center'
    });
  }
}

const properties = [['x', ['left', 'right'], getScrollXOffset], ['y', ['top', 'bottom'], getScrollYOffset]];
class Rect {
  constructor(rect, element) {
    this.rect = void 0;
    this.width = void 0;
    this.height = void 0;
    this.top = void 0;
    this.bottom = void 0;
    this.right = void 0;
    this.left = void 0;
    const scrollableAncestors = getScrollableAncestors(element);
    const scrollOffsets = getScrollOffsets(scrollableAncestors);
    this.rect = { ...rect
    };
    this.width = rect.width;
    this.height = rect.height;

    for (const [axis, keys, getScrollOffset] of properties) {
      for (const key of keys) {
        Object.defineProperty(this, key, {
          get: () => {
            const currentOffsets = getScrollOffset(scrollableAncestors);
            const scrollOffsetsDeltla = scrollOffsets[axis] - currentOffsets;
            return this.rect[key] + scrollOffsetsDeltla;
          },
          enumerable: true
        });
      }
    }

    Object.defineProperty(this, 'rect', {
      enumerable: false
    });
  }

}

class Listeners {
  constructor(target) {
    this.target = void 0;
    this.listeners = [];

    this.removeAll = () => {
      this.listeners.forEach(listener => {
        var _this$target;

        return (_this$target = this.target) == null ? void 0 : _this$target.removeEventListener(...listener);
      });
    };

    this.target = target;
  }

  add(eventName, handler, options) {
    var _this$target2;

    (_this$target2 = this.target) == null ? void 0 : _this$target2.addEventListener(eventName, handler, options);
    this.listeners.push([eventName, handler, options]);
  }

}

function getEventListenerTarget(target) {
  // If the `event.target` element is removed from the document events will still be targeted
  // at it, and hence won't always bubble up to the window or document anymore.
  // If there is any risk of an element being removed while it is being dragged,
  // the best practice is to attach the event listeners directly to the target.
  // https://developer.mozilla.org/en-US/docs/Web/API/EventTarget
  const {
    EventTarget
  } = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.getWindow)(target);
  return target instanceof EventTarget ? target : (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.getOwnerDocument)(target);
}

function hasExceededDistance(delta, measurement) {
  const dx = Math.abs(delta.x);
  const dy = Math.abs(delta.y);

  if (typeof measurement === 'number') {
    return Math.sqrt(dx ** 2 + dy ** 2) > measurement;
  }

  if ('x' in measurement && 'y' in measurement) {
    return dx > measurement.x && dy > measurement.y;
  }

  if ('x' in measurement) {
    return dx > measurement.x;
  }

  if ('y' in measurement) {
    return dy > measurement.y;
  }

  return false;
}

var EventName;

(function (EventName) {
  EventName["Click"] = "click";
  EventName["DragStart"] = "dragstart";
  EventName["Keydown"] = "keydown";
  EventName["ContextMenu"] = "contextmenu";
  EventName["Resize"] = "resize";
  EventName["SelectionChange"] = "selectionchange";
  EventName["VisibilityChange"] = "visibilitychange";
})(EventName || (EventName = {}));

function preventDefault(event) {
  event.preventDefault();
}
function stopPropagation(event) {
  event.stopPropagation();
}

var KeyboardCode;

(function (KeyboardCode) {
  KeyboardCode["Space"] = "Space";
  KeyboardCode["Down"] = "ArrowDown";
  KeyboardCode["Right"] = "ArrowRight";
  KeyboardCode["Left"] = "ArrowLeft";
  KeyboardCode["Up"] = "ArrowUp";
  KeyboardCode["Esc"] = "Escape";
  KeyboardCode["Enter"] = "Enter";
  KeyboardCode["Tab"] = "Tab";
})(KeyboardCode || (KeyboardCode = {}));

const defaultKeyboardCodes = {
  start: [KeyboardCode.Space, KeyboardCode.Enter],
  cancel: [KeyboardCode.Esc],
  end: [KeyboardCode.Space, KeyboardCode.Enter, KeyboardCode.Tab]
};
const defaultKeyboardCoordinateGetter = (event, _ref) => {
  let {
    currentCoordinates
  } = _ref;

  switch (event.code) {
    case KeyboardCode.Right:
      return { ...currentCoordinates,
        x: currentCoordinates.x + 25
      };

    case KeyboardCode.Left:
      return { ...currentCoordinates,
        x: currentCoordinates.x - 25
      };

    case KeyboardCode.Down:
      return { ...currentCoordinates,
        y: currentCoordinates.y + 25
      };

    case KeyboardCode.Up:
      return { ...currentCoordinates,
        y: currentCoordinates.y - 25
      };
  }

  return undefined;
};

class KeyboardSensor {
  constructor(props) {
    this.props = void 0;
    this.autoScrollEnabled = false;
    this.referenceCoordinates = void 0;
    this.listeners = void 0;
    this.windowListeners = void 0;
    this.props = props;
    const {
      event: {
        target
      }
    } = props;
    this.props = props;
    this.listeners = new Listeners((0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.getOwnerDocument)(target));
    this.windowListeners = new Listeners((0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.getWindow)(target));
    this.handleKeyDown = this.handleKeyDown.bind(this);
    this.handleCancel = this.handleCancel.bind(this);
    this.attach();
  }

  attach() {
    this.handleStart();
    this.windowListeners.add(EventName.Resize, this.handleCancel);
    this.windowListeners.add(EventName.VisibilityChange, this.handleCancel);
    setTimeout(() => this.listeners.add(EventName.Keydown, this.handleKeyDown));
  }

  handleStart() {
    const {
      activeNode,
      onStart
    } = this.props;
    const node = activeNode.node.current;

    if (node) {
      scrollIntoViewIfNeeded(node);
    }

    onStart(defaultCoordinates);
  }

  handleKeyDown(event) {
    if ((0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.isKeyboardEvent)(event)) {
      const {
        active,
        context,
        options
      } = this.props;
      const {
        keyboardCodes = defaultKeyboardCodes,
        coordinateGetter = defaultKeyboardCoordinateGetter,
        scrollBehavior = 'smooth'
      } = options;
      const {
        code
      } = event;

      if (keyboardCodes.end.includes(code)) {
        this.handleEnd(event);
        return;
      }

      if (keyboardCodes.cancel.includes(code)) {
        this.handleCancel(event);
        return;
      }

      const {
        collisionRect
      } = context.current;
      const currentCoordinates = collisionRect ? {
        x: collisionRect.left,
        y: collisionRect.top
      } : defaultCoordinates;

      if (!this.referenceCoordinates) {
        this.referenceCoordinates = currentCoordinates;
      }

      const newCoordinates = coordinateGetter(event, {
        active,
        context: context.current,
        currentCoordinates
      });

      if (newCoordinates) {
        const coordinatesDelta = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.subtract)(newCoordinates, currentCoordinates);
        const scrollDelta = {
          x: 0,
          y: 0
        };
        const {
          scrollableAncestors
        } = context.current;

        for (const scrollContainer of scrollableAncestors) {
          const direction = event.code;
          const {
            isTop,
            isRight,
            isLeft,
            isBottom,
            maxScroll,
            minScroll
          } = getScrollPosition(scrollContainer);
          const scrollElementRect = getScrollElementRect(scrollContainer);
          const clampedCoordinates = {
            x: Math.min(direction === KeyboardCode.Right ? scrollElementRect.right - scrollElementRect.width / 2 : scrollElementRect.right, Math.max(direction === KeyboardCode.Right ? scrollElementRect.left : scrollElementRect.left + scrollElementRect.width / 2, newCoordinates.x)),
            y: Math.min(direction === KeyboardCode.Down ? scrollElementRect.bottom - scrollElementRect.height / 2 : scrollElementRect.bottom, Math.max(direction === KeyboardCode.Down ? scrollElementRect.top : scrollElementRect.top + scrollElementRect.height / 2, newCoordinates.y))
          };
          const canScrollX = direction === KeyboardCode.Right && !isRight || direction === KeyboardCode.Left && !isLeft;
          const canScrollY = direction === KeyboardCode.Down && !isBottom || direction === KeyboardCode.Up && !isTop;

          if (canScrollX && clampedCoordinates.x !== newCoordinates.x) {
            const newScrollCoordinates = scrollContainer.scrollLeft + coordinatesDelta.x;
            const canScrollToNewCoordinates = direction === KeyboardCode.Right && newScrollCoordinates <= maxScroll.x || direction === KeyboardCode.Left && newScrollCoordinates >= minScroll.x;

            if (canScrollToNewCoordinates && !coordinatesDelta.y) {
              // We don't need to update coordinates, the scroll adjustment alone will trigger
              // logic to auto-detect the new container we are over
              scrollContainer.scrollTo({
                left: newScrollCoordinates,
                behavior: scrollBehavior
              });
              return;
            }

            if (canScrollToNewCoordinates) {
              scrollDelta.x = scrollContainer.scrollLeft - newScrollCoordinates;
            } else {
              scrollDelta.x = direction === KeyboardCode.Right ? scrollContainer.scrollLeft - maxScroll.x : scrollContainer.scrollLeft - minScroll.x;
            }

            if (scrollDelta.x) {
              scrollContainer.scrollBy({
                left: -scrollDelta.x,
                behavior: scrollBehavior
              });
            }

            break;
          } else if (canScrollY && clampedCoordinates.y !== newCoordinates.y) {
            const newScrollCoordinates = scrollContainer.scrollTop + coordinatesDelta.y;
            const canScrollToNewCoordinates = direction === KeyboardCode.Down && newScrollCoordinates <= maxScroll.y || direction === KeyboardCode.Up && newScrollCoordinates >= minScroll.y;

            if (canScrollToNewCoordinates && !coordinatesDelta.x) {
              // We don't need to update coordinates, the scroll adjustment alone will trigger
              // logic to auto-detect the new container we are over
              scrollContainer.scrollTo({
                top: newScrollCoordinates,
                behavior: scrollBehavior
              });
              return;
            }

            if (canScrollToNewCoordinates) {
              scrollDelta.y = scrollContainer.scrollTop - newScrollCoordinates;
            } else {
              scrollDelta.y = direction === KeyboardCode.Down ? scrollContainer.scrollTop - maxScroll.y : scrollContainer.scrollTop - minScroll.y;
            }

            if (scrollDelta.y) {
              scrollContainer.scrollBy({
                top: -scrollDelta.y,
                behavior: scrollBehavior
              });
            }

            break;
          }
        }

        this.handleMove(event, (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.add)((0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.subtract)(newCoordinates, this.referenceCoordinates), scrollDelta));
      }
    }
  }

  handleMove(event, coordinates) {
    const {
      onMove
    } = this.props;
    event.preventDefault();
    onMove(coordinates);
  }

  handleEnd(event) {
    const {
      onEnd
    } = this.props;
    event.preventDefault();
    this.detach();
    onEnd();
  }

  handleCancel(event) {
    const {
      onCancel
    } = this.props;
    event.preventDefault();
    this.detach();
    onCancel();
  }

  detach() {
    this.listeners.removeAll();
    this.windowListeners.removeAll();
  }

}
KeyboardSensor.activators = [{
  eventName: 'onKeyDown',
  handler: (event, _ref, _ref2) => {
    let {
      keyboardCodes = defaultKeyboardCodes,
      onActivation
    } = _ref;
    let {
      active
    } = _ref2;
    const {
      code
    } = event.nativeEvent;

    if (keyboardCodes.start.includes(code)) {
      const activator = active.activatorNode.current;

      if (activator && event.target !== activator) {
        return false;
      }

      event.preventDefault();
      onActivation == null ? void 0 : onActivation({
        event: event.nativeEvent
      });
      return true;
    }

    return false;
  }
}];

function isDistanceConstraint(constraint) {
  return Boolean(constraint && 'distance' in constraint);
}

function isDelayConstraint(constraint) {
  return Boolean(constraint && 'delay' in constraint);
}

class AbstractPointerSensor {
  constructor(props, events, listenerTarget) {
    var _getEventCoordinates;

    if (listenerTarget === void 0) {
      listenerTarget = getEventListenerTarget(props.event.target);
    }

    this.props = void 0;
    this.events = void 0;
    this.autoScrollEnabled = true;
    this.document = void 0;
    this.activated = false;
    this.initialCoordinates = void 0;
    this.timeoutId = null;
    this.listeners = void 0;
    this.documentListeners = void 0;
    this.windowListeners = void 0;
    this.props = props;
    this.events = events;
    const {
      event
    } = props;
    const {
      target
    } = event;
    this.props = props;
    this.events = events;
    this.document = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.getOwnerDocument)(target);
    this.documentListeners = new Listeners(this.document);
    this.listeners = new Listeners(listenerTarget);
    this.windowListeners = new Listeners((0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.getWindow)(target));
    this.initialCoordinates = (_getEventCoordinates = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.getEventCoordinates)(event)) != null ? _getEventCoordinates : defaultCoordinates;
    this.handleStart = this.handleStart.bind(this);
    this.handleMove = this.handleMove.bind(this);
    this.handleEnd = this.handleEnd.bind(this);
    this.handleCancel = this.handleCancel.bind(this);
    this.handleKeydown = this.handleKeydown.bind(this);
    this.removeTextSelection = this.removeTextSelection.bind(this);
    this.attach();
  }

  attach() {
    const {
      events,
      props: {
        options: {
          activationConstraint,
          bypassActivationConstraint
        }
      }
    } = this;
    this.listeners.add(events.move.name, this.handleMove, {
      passive: false
    });
    this.listeners.add(events.end.name, this.handleEnd);

    if (events.cancel) {
      this.listeners.add(events.cancel.name, this.handleCancel);
    }

    this.windowListeners.add(EventName.Resize, this.handleCancel);
    this.windowListeners.add(EventName.DragStart, preventDefault);
    this.windowListeners.add(EventName.VisibilityChange, this.handleCancel);
    this.windowListeners.add(EventName.ContextMenu, preventDefault);
    this.documentListeners.add(EventName.Keydown, this.handleKeydown);

    if (activationConstraint) {
      if (bypassActivationConstraint != null && bypassActivationConstraint({
        event: this.props.event,
        activeNode: this.props.activeNode,
        options: this.props.options
      })) {
        return this.handleStart();
      }

      if (isDelayConstraint(activationConstraint)) {
        this.timeoutId = setTimeout(this.handleStart, activationConstraint.delay);
        this.handlePending(activationConstraint);
        return;
      }

      if (isDistanceConstraint(activationConstraint)) {
        this.handlePending(activationConstraint);
        return;
      }
    }

    this.handleStart();
  }

  detach() {
    this.listeners.removeAll();
    this.windowListeners.removeAll(); // Wait until the next event loop before removing document listeners
    // This is necessary because we listen for `click` and `selection` events on the document

    setTimeout(this.documentListeners.removeAll, 50);

    if (this.timeoutId !== null) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
  }

  handlePending(constraint, offset) {
    const {
      active,
      onPending
    } = this.props;
    onPending(active, constraint, this.initialCoordinates, offset);
  }

  handleStart() {
    const {
      initialCoordinates
    } = this;
    const {
      onStart
    } = this.props;

    if (initialCoordinates) {
      this.activated = true; // Stop propagation of click events once activation constraints are met

      this.documentListeners.add(EventName.Click, stopPropagation, {
        capture: true
      }); // Remove any text selection from the document

      this.removeTextSelection(); // Prevent further text selection while dragging

      this.documentListeners.add(EventName.SelectionChange, this.removeTextSelection);
      onStart(initialCoordinates);
    }
  }

  handleMove(event) {
    var _getEventCoordinates2;

    const {
      activated,
      initialCoordinates,
      props
    } = this;
    const {
      onMove,
      options: {
        activationConstraint
      }
    } = props;

    if (!initialCoordinates) {
      return;
    }

    const coordinates = (_getEventCoordinates2 = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.getEventCoordinates)(event)) != null ? _getEventCoordinates2 : defaultCoordinates;
    const delta = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.subtract)(initialCoordinates, coordinates); // Constraint validation

    if (!activated && activationConstraint) {
      if (isDistanceConstraint(activationConstraint)) {
        if (activationConstraint.tolerance != null && hasExceededDistance(delta, activationConstraint.tolerance)) {
          return this.handleCancel();
        }

        if (hasExceededDistance(delta, activationConstraint.distance)) {
          return this.handleStart();
        }
      }

      if (isDelayConstraint(activationConstraint)) {
        if (hasExceededDistance(delta, activationConstraint.tolerance)) {
          return this.handleCancel();
        }
      }

      this.handlePending(activationConstraint, delta);
      return;
    }

    if (event.cancelable) {
      event.preventDefault();
    }

    onMove(coordinates);
  }

  handleEnd() {
    const {
      onAbort,
      onEnd
    } = this.props;
    this.detach();

    if (!this.activated) {
      onAbort(this.props.active);
    }

    onEnd();
  }

  handleCancel() {
    const {
      onAbort,
      onCancel
    } = this.props;
    this.detach();

    if (!this.activated) {
      onAbort(this.props.active);
    }

    onCancel();
  }

  handleKeydown(event) {
    if (event.code === KeyboardCode.Esc) {
      this.handleCancel();
    }
  }

  removeTextSelection() {
    var _this$document$getSel;

    (_this$document$getSel = this.document.getSelection()) == null ? void 0 : _this$document$getSel.removeAllRanges();
  }

}

const events = {
  cancel: {
    name: 'pointercancel'
  },
  move: {
    name: 'pointermove'
  },
  end: {
    name: 'pointerup'
  }
};
class PointerSensor extends AbstractPointerSensor {
  constructor(props) {
    const {
      event
    } = props; // Pointer events stop firing if the target is unmounted while dragging
    // Therefore we attach listeners to the owner document instead

    const listenerTarget = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.getOwnerDocument)(event.target);
    super(props, events, listenerTarget);
  }

}
PointerSensor.activators = [{
  eventName: 'onPointerDown',
  handler: (_ref, _ref2) => {
    let {
      nativeEvent: event
    } = _ref;
    let {
      onActivation
    } = _ref2;

    if (!event.isPrimary || event.button !== 0) {
      return false;
    }

    onActivation == null ? void 0 : onActivation({
      event
    });
    return true;
  }
}];

const events$1 = {
  move: {
    name: 'mousemove'
  },
  end: {
    name: 'mouseup'
  }
};
var MouseButton;

(function (MouseButton) {
  MouseButton[MouseButton["RightClick"] = 2] = "RightClick";
})(MouseButton || (MouseButton = {}));

class MouseSensor extends AbstractPointerSensor {
  constructor(props) {
    super(props, events$1, (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.getOwnerDocument)(props.event.target));
  }

}
MouseSensor.activators = [{
  eventName: 'onMouseDown',
  handler: (_ref, _ref2) => {
    let {
      nativeEvent: event
    } = _ref;
    let {
      onActivation
    } = _ref2;

    if (event.button === MouseButton.RightClick) {
      return false;
    }

    onActivation == null ? void 0 : onActivation({
      event
    });
    return true;
  }
}];

const events$2 = {
  cancel: {
    name: 'touchcancel'
  },
  move: {
    name: 'touchmove'
  },
  end: {
    name: 'touchend'
  }
};
class TouchSensor extends AbstractPointerSensor {
  constructor(props) {
    super(props, events$2);
  }

  static setup() {
    // Adding a non-capture and non-passive `touchmove` listener in order
    // to force `event.preventDefault()` calls to work in dynamically added
    // touchmove event handlers. This is required for iOS Safari.
    window.addEventListener(events$2.move.name, noop, {
      capture: false,
      passive: false
    });
    return function teardown() {
      window.removeEventListener(events$2.move.name, noop);
    }; // We create a new handler because the teardown function of another sensor
    // could remove our event listener if we use a referentially equal listener.

    function noop() {}
  }

}
TouchSensor.activators = [{
  eventName: 'onTouchStart',
  handler: (_ref, _ref2) => {
    let {
      nativeEvent: event
    } = _ref;
    let {
      onActivation
    } = _ref2;
    const {
      touches
    } = event;

    if (touches.length > 1) {
      return false;
    }

    onActivation == null ? void 0 : onActivation({
      event
    });
    return true;
  }
}];

var AutoScrollActivator;

(function (AutoScrollActivator) {
  AutoScrollActivator[AutoScrollActivator["Pointer"] = 0] = "Pointer";
  AutoScrollActivator[AutoScrollActivator["DraggableRect"] = 1] = "DraggableRect";
})(AutoScrollActivator || (AutoScrollActivator = {}));

var TraversalOrder;

(function (TraversalOrder) {
  TraversalOrder[TraversalOrder["TreeOrder"] = 0] = "TreeOrder";
  TraversalOrder[TraversalOrder["ReversedTreeOrder"] = 1] = "ReversedTreeOrder";
})(TraversalOrder || (TraversalOrder = {}));

function useAutoScroller(_ref) {
  let {
    acceleration,
    activator = AutoScrollActivator.Pointer,
    canScroll,
    draggingRect,
    enabled,
    interval = 5,
    order = TraversalOrder.TreeOrder,
    pointerCoordinates,
    scrollableAncestors,
    scrollableAncestorRects,
    delta,
    threshold
  } = _ref;
  const scrollIntent = useScrollIntent({
    delta,
    disabled: !enabled
  });
  const [setAutoScrollInterval, clearAutoScrollInterval] = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useInterval)();
  const scrollSpeed = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)({
    x: 0,
    y: 0
  });
  const scrollDirection = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)({
    x: 0,
    y: 0
  });
  const rect = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    switch (activator) {
      case AutoScrollActivator.Pointer:
        return pointerCoordinates ? {
          top: pointerCoordinates.y,
          bottom: pointerCoordinates.y,
          left: pointerCoordinates.x,
          right: pointerCoordinates.x
        } : null;

      case AutoScrollActivator.DraggableRect:
        return draggingRect;
    }
  }, [activator, draggingRect, pointerCoordinates]);
  const scrollContainerRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const autoScroll = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(() => {
    const scrollContainer = scrollContainerRef.current;

    if (!scrollContainer) {
      return;
    }

    const scrollLeft = scrollSpeed.current.x * scrollDirection.current.x;
    const scrollTop = scrollSpeed.current.y * scrollDirection.current.y;
    scrollContainer.scrollBy(scrollLeft, scrollTop);
  }, []);
  const sortedScrollableAncestors = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => order === TraversalOrder.TreeOrder ? [...scrollableAncestors].reverse() : scrollableAncestors, [order, scrollableAncestors]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!enabled || !scrollableAncestors.length || !rect) {
      clearAutoScrollInterval();
      return;
    }

    for (const scrollContainer of sortedScrollableAncestors) {
      if ((canScroll == null ? void 0 : canScroll(scrollContainer)) === false) {
        continue;
      }

      const index = scrollableAncestors.indexOf(scrollContainer);
      const scrollContainerRect = scrollableAncestorRects[index];

      if (!scrollContainerRect) {
        continue;
      }

      const {
        direction,
        speed
      } = getScrollDirectionAndSpeed(scrollContainer, scrollContainerRect, rect, acceleration, threshold);

      for (const axis of ['x', 'y']) {
        if (!scrollIntent[axis][direction[axis]]) {
          speed[axis] = 0;
          direction[axis] = 0;
        }
      }

      if (speed.x > 0 || speed.y > 0) {
        clearAutoScrollInterval();
        scrollContainerRef.current = scrollContainer;
        setAutoScrollInterval(autoScroll, interval);
        scrollSpeed.current = speed;
        scrollDirection.current = direction;
        return;
      }
    }

    scrollSpeed.current = {
      x: 0,
      y: 0
    };
    scrollDirection.current = {
      x: 0,
      y: 0
    };
    clearAutoScrollInterval();
  }, // eslint-disable-next-line react-hooks/exhaustive-deps
  [acceleration, autoScroll, canScroll, clearAutoScrollInterval, enabled, interval, // eslint-disable-next-line react-hooks/exhaustive-deps
  JSON.stringify(rect), // eslint-disable-next-line react-hooks/exhaustive-deps
  JSON.stringify(scrollIntent), setAutoScrollInterval, scrollableAncestors, sortedScrollableAncestors, scrollableAncestorRects, // eslint-disable-next-line react-hooks/exhaustive-deps
  JSON.stringify(threshold)]);
}
const defaultScrollIntent = {
  x: {
    [Direction.Backward]: false,
    [Direction.Forward]: false
  },
  y: {
    [Direction.Backward]: false,
    [Direction.Forward]: false
  }
};

function useScrollIntent(_ref2) {
  let {
    delta,
    disabled
  } = _ref2;
  const previousDelta = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.usePrevious)(delta);
  return (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useLazyMemo)(previousIntent => {
    if (disabled || !previousDelta || !previousIntent) {
      // Reset scroll intent tracking when auto-scrolling is disabled
      return defaultScrollIntent;
    }

    const direction = {
      x: Math.sign(delta.x - previousDelta.x),
      y: Math.sign(delta.y - previousDelta.y)
    }; // Keep track of the user intent to scroll in each direction for both axis

    return {
      x: {
        [Direction.Backward]: previousIntent.x[Direction.Backward] || direction.x === -1,
        [Direction.Forward]: previousIntent.x[Direction.Forward] || direction.x === 1
      },
      y: {
        [Direction.Backward]: previousIntent.y[Direction.Backward] || direction.y === -1,
        [Direction.Forward]: previousIntent.y[Direction.Forward] || direction.y === 1
      }
    };
  }, [disabled, delta, previousDelta]);
}

function useCachedNode(draggableNodes, id) {
  const draggableNode = id != null ? draggableNodes.get(id) : undefined;
  const node = draggableNode ? draggableNode.node.current : null;
  return (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useLazyMemo)(cachedNode => {
    var _ref;

    if (id == null) {
      return null;
    } // In some cases, the draggable node can unmount while dragging
    // This is the case for virtualized lists. In those situations,
    // we fall back to the last known value for that node.


    return (_ref = node != null ? node : cachedNode) != null ? _ref : null;
  }, [node, id]);
}

function useCombineActivators(sensors, getSyntheticHandler) {
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => sensors.reduce((accumulator, sensor) => {
    const {
      sensor: Sensor
    } = sensor;
    const sensorActivators = Sensor.activators.map(activator => ({
      eventName: activator.eventName,
      handler: getSyntheticHandler(activator.handler, sensor)
    }));
    return [...accumulator, ...sensorActivators];
  }, []), [sensors, getSyntheticHandler]);
}

var MeasuringStrategy;

(function (MeasuringStrategy) {
  MeasuringStrategy[MeasuringStrategy["Always"] = 0] = "Always";
  MeasuringStrategy[MeasuringStrategy["BeforeDragging"] = 1] = "BeforeDragging";
  MeasuringStrategy[MeasuringStrategy["WhileDragging"] = 2] = "WhileDragging";
})(MeasuringStrategy || (MeasuringStrategy = {}));

var MeasuringFrequency;

(function (MeasuringFrequency) {
  MeasuringFrequency["Optimized"] = "optimized";
})(MeasuringFrequency || (MeasuringFrequency = {}));

const defaultValue = /*#__PURE__*/new Map();
function useDroppableMeasuring(containers, _ref) {
  let {
    dragging,
    dependencies,
    config
  } = _ref;
  const [queue, setQueue] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const {
    frequency,
    measure,
    strategy
  } = config;
  const containersRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(containers);
  const disabled = isDisabled();
  const disabledRef = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useLatestValue)(disabled);
  const measureDroppableContainers = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function (ids) {
    if (ids === void 0) {
      ids = [];
    }

    if (disabledRef.current) {
      return;
    }

    setQueue(value => {
      if (value === null) {
        return ids;
      }

      return value.concat(ids.filter(id => !value.includes(id)));
    });
  }, [disabledRef]);
  const timeoutId = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const droppableRects = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useLazyMemo)(previousValue => {
    if (disabled && !dragging) {
      return defaultValue;
    }

    if (!previousValue || previousValue === defaultValue || containersRef.current !== containers || queue != null) {
      const map = new Map();

      for (let container of containers) {
        if (!container) {
          continue;
        }

        if (queue && queue.length > 0 && !queue.includes(container.id) && container.rect.current) {
          // This container does not need to be re-measured
          map.set(container.id, container.rect.current);
          continue;
        }

        const node = container.node.current;
        const rect = node ? new Rect(measure(node), node) : null;
        container.rect.current = rect;

        if (rect) {
          map.set(container.id, rect);
        }
      }

      return map;
    }

    return previousValue;
  }, [containers, queue, dragging, disabled, measure]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    containersRef.current = containers;
  }, [containers]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (disabled) {
      return;
    }

    measureDroppableContainers();
  }, // eslint-disable-next-line react-hooks/exhaustive-deps
  [dragging, disabled]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (queue && queue.length > 0) {
      setQueue(null);
    }
  }, //eslint-disable-next-line react-hooks/exhaustive-deps
  [JSON.stringify(queue)]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (disabled || typeof frequency !== 'number' || timeoutId.current !== null) {
      return;
    }

    timeoutId.current = setTimeout(() => {
      measureDroppableContainers();
      timeoutId.current = null;
    }, frequency);
  }, // eslint-disable-next-line react-hooks/exhaustive-deps
  [frequency, disabled, measureDroppableContainers, ...dependencies]);
  return {
    droppableRects,
    measureDroppableContainers,
    measuringScheduled: queue != null
  };

  function isDisabled() {
    switch (strategy) {
      case MeasuringStrategy.Always:
        return false;

      case MeasuringStrategy.BeforeDragging:
        return dragging;

      default:
        return !dragging;
    }
  }
}

function useInitialValue(value, computeFn) {
  return (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useLazyMemo)(previousValue => {
    if (!value) {
      return null;
    }

    if (previousValue) {
      return previousValue;
    }

    return typeof computeFn === 'function' ? computeFn(value) : value;
  }, [computeFn, value]);
}

function useInitialRect(node, measure) {
  return useInitialValue(node, measure);
}

/**
 * Returns a new MutationObserver instance.
 * If `MutationObserver` is undefined in the execution environment, returns `undefined`.
 */

function useMutationObserver(_ref) {
  let {
    callback,
    disabled
  } = _ref;
  const handleMutations = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useEvent)(callback);
  const mutationObserver = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    if (disabled || typeof window === 'undefined' || typeof window.MutationObserver === 'undefined') {
      return undefined;
    }

    const {
      MutationObserver
    } = window;
    return new MutationObserver(handleMutations);
  }, [handleMutations, disabled]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    return () => mutationObserver == null ? void 0 : mutationObserver.disconnect();
  }, [mutationObserver]);
  return mutationObserver;
}

/**
 * Returns a new ResizeObserver instance bound to the `onResize` callback.
 * If `ResizeObserver` is undefined in the execution environment, returns `undefined`.
 */

function useResizeObserver(_ref) {
  let {
    callback,
    disabled
  } = _ref;
  const handleResize = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useEvent)(callback);
  const resizeObserver = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    if (disabled || typeof window === 'undefined' || typeof window.ResizeObserver === 'undefined') {
      return undefined;
    }

    const {
      ResizeObserver
    } = window;
    return new ResizeObserver(handleResize);
  }, // eslint-disable-next-line react-hooks/exhaustive-deps
  [disabled]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    return () => resizeObserver == null ? void 0 : resizeObserver.disconnect();
  }, [resizeObserver]);
  return resizeObserver;
}

function defaultMeasure(element) {
  return new Rect(getClientRect(element), element);
}

function useRect(element, measure, fallbackRect) {
  if (measure === void 0) {
    measure = defaultMeasure;
  }

  const [rect, setRect] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);

  function measureRect() {
    setRect(currentRect => {
      if (!element) {
        return null;
      }

      if (element.isConnected === false) {
        var _ref;

        // Fall back to last rect we measured if the element is
        // no longer connected to the DOM.
        return (_ref = currentRect != null ? currentRect : fallbackRect) != null ? _ref : null;
      }

      const newRect = measure(element);

      if (JSON.stringify(currentRect) === JSON.stringify(newRect)) {
        return currentRect;
      }

      return newRect;
    });
  }

  const mutationObserver = useMutationObserver({
    callback(records) {
      if (!element) {
        return;
      }

      for (const record of records) {
        const {
          type,
          target
        } = record;

        if (type === 'childList' && target instanceof HTMLElement && target.contains(element)) {
          measureRect();
          break;
        }
      }
    }

  });
  const resizeObserver = useResizeObserver({
    callback: measureRect
  });
  (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useIsomorphicLayoutEffect)(() => {
    measureRect();

    if (element) {
      resizeObserver == null ? void 0 : resizeObserver.observe(element);
      mutationObserver == null ? void 0 : mutationObserver.observe(document.body, {
        childList: true,
        subtree: true
      });
    } else {
      resizeObserver == null ? void 0 : resizeObserver.disconnect();
      mutationObserver == null ? void 0 : mutationObserver.disconnect();
    }
  }, [element]);
  return rect;
}

function useRectDelta(rect) {
  const initialRect = useInitialValue(rect);
  return getRectDelta(rect, initialRect);
}

const defaultValue$1 = [];
function useScrollableAncestors(node) {
  const previousNode = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(node);
  const ancestors = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useLazyMemo)(previousValue => {
    if (!node) {
      return defaultValue$1;
    }

    if (previousValue && previousValue !== defaultValue$1 && node && previousNode.current && node.parentNode === previousNode.current.parentNode) {
      return previousValue;
    }

    return getScrollableAncestors(node);
  }, [node]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    previousNode.current = node;
  }, [node]);
  return ancestors;
}

function useScrollOffsets(elements) {
  const [scrollCoordinates, setScrollCoordinates] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const prevElements = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(elements); // To-do: Throttle the handleScroll callback

  const handleScroll = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(event => {
    const scrollingElement = getScrollableElement(event.target);

    if (!scrollingElement) {
      return;
    }

    setScrollCoordinates(scrollCoordinates => {
      if (!scrollCoordinates) {
        return null;
      }

      scrollCoordinates.set(scrollingElement, getScrollCoordinates(scrollingElement));
      return new Map(scrollCoordinates);
    });
  }, []);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const previousElements = prevElements.current;

    if (elements !== previousElements) {
      cleanup(previousElements);
      const entries = elements.map(element => {
        const scrollableElement = getScrollableElement(element);

        if (scrollableElement) {
          scrollableElement.addEventListener('scroll', handleScroll, {
            passive: true
          });
          return [scrollableElement, getScrollCoordinates(scrollableElement)];
        }

        return null;
      }).filter(entry => entry != null);
      setScrollCoordinates(entries.length ? new Map(entries) : null);
      prevElements.current = elements;
    }

    return () => {
      cleanup(elements);
      cleanup(previousElements);
    };

    function cleanup(elements) {
      elements.forEach(element => {
        const scrollableElement = getScrollableElement(element);
        scrollableElement == null ? void 0 : scrollableElement.removeEventListener('scroll', handleScroll);
      });
    }
  }, [handleScroll, elements]);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    if (elements.length) {
      return scrollCoordinates ? Array.from(scrollCoordinates.values()).reduce((acc, coordinates) => (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.add)(acc, coordinates), defaultCoordinates) : getScrollOffsets(elements);
    }

    return defaultCoordinates;
  }, [elements, scrollCoordinates]);
}

function useScrollOffsetsDelta(scrollOffsets, dependencies) {
  if (dependencies === void 0) {
    dependencies = [];
  }

  const initialScrollOffsets = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    initialScrollOffsets.current = null;
  }, // eslint-disable-next-line react-hooks/exhaustive-deps
  dependencies);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const hasScrollOffsets = scrollOffsets !== defaultCoordinates;

    if (hasScrollOffsets && !initialScrollOffsets.current) {
      initialScrollOffsets.current = scrollOffsets;
    }

    if (!hasScrollOffsets && initialScrollOffsets.current) {
      initialScrollOffsets.current = null;
    }
  }, [scrollOffsets]);
  return initialScrollOffsets.current ? (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.subtract)(scrollOffsets, initialScrollOffsets.current) : defaultCoordinates;
}

function useSensorSetup(sensors) {
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.canUseDOM) {
      return;
    }

    const teardownFns = sensors.map(_ref => {
      let {
        sensor
      } = _ref;
      return sensor.setup == null ? void 0 : sensor.setup();
    });
    return () => {
      for (const teardown of teardownFns) {
        teardown == null ? void 0 : teardown();
      }
    };
  }, // TO-DO: Sensors length could theoretically change which would not be a valid dependency
  // eslint-disable-next-line react-hooks/exhaustive-deps
  sensors.map(_ref2 => {
    let {
      sensor
    } = _ref2;
    return sensor;
  }));
}

function useSyntheticListeners(listeners, id) {
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    return listeners.reduce((acc, _ref) => {
      let {
        eventName,
        handler
      } = _ref;

      acc[eventName] = event => {
        handler(event, id);
      };

      return acc;
    }, {});
  }, [listeners, id]);
}

function useWindowRect(element) {
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => element ? getWindowClientRect(element) : null, [element]);
}

const defaultValue$2 = [];
function useRects(elements, measure) {
  if (measure === void 0) {
    measure = getClientRect;
  }

  const [firstElement] = elements;
  const windowRect = useWindowRect(firstElement ? (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.getWindow)(firstElement) : null);
  const [rects, setRects] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(defaultValue$2);

  function measureRects() {
    setRects(() => {
      if (!elements.length) {
        return defaultValue$2;
      }

      return elements.map(element => isDocumentScrollingElement(element) ? windowRect : new Rect(measure(element), element));
    });
  }

  const resizeObserver = useResizeObserver({
    callback: measureRects
  });
  (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useIsomorphicLayoutEffect)(() => {
    resizeObserver == null ? void 0 : resizeObserver.disconnect();
    measureRects();
    elements.forEach(element => resizeObserver == null ? void 0 : resizeObserver.observe(element));
  }, [elements]);
  return rects;
}

function getMeasurableNode(node) {
  if (!node) {
    return null;
  }

  if (node.children.length > 1) {
    return node;
  }

  const firstChild = node.children[0];
  return (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.isHTMLElement)(firstChild) ? firstChild : node;
}

function useDragOverlayMeasuring(_ref) {
  let {
    measure
  } = _ref;
  const [rect, setRect] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const handleResize = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(entries => {
    for (const {
      target
    } of entries) {
      if ((0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.isHTMLElement)(target)) {
        setRect(rect => {
          const newRect = measure(target);
          return rect ? { ...rect,
            width: newRect.width,
            height: newRect.height
          } : newRect;
        });
        break;
      }
    }
  }, [measure]);
  const resizeObserver = useResizeObserver({
    callback: handleResize
  });
  const handleNodeChange = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(element => {
    const node = getMeasurableNode(element);
    resizeObserver == null ? void 0 : resizeObserver.disconnect();

    if (node) {
      resizeObserver == null ? void 0 : resizeObserver.observe(node);
    }

    setRect(node ? measure(node) : null);
  }, [measure, resizeObserver]);
  const [nodeRef, setRef] = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useNodeRef)(handleNodeChange);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => ({
    nodeRef,
    rect,
    setRef
  }), [rect, nodeRef, setRef]);
}

const defaultSensors = [{
  sensor: PointerSensor,
  options: {}
}, {
  sensor: KeyboardSensor,
  options: {}
}];
const defaultData = {
  current: {}
};
const defaultMeasuringConfiguration = {
  draggable: {
    measure: getTransformAgnosticClientRect
  },
  droppable: {
    measure: getTransformAgnosticClientRect,
    strategy: MeasuringStrategy.WhileDragging,
    frequency: MeasuringFrequency.Optimized
  },
  dragOverlay: {
    measure: getClientRect
  }
};

class DroppableContainersMap extends Map {
  get(id) {
    var _super$get;

    return id != null ? (_super$get = super.get(id)) != null ? _super$get : undefined : undefined;
  }

  toArray() {
    return Array.from(this.values());
  }

  getEnabled() {
    return this.toArray().filter(_ref => {
      let {
        disabled
      } = _ref;
      return !disabled;
    });
  }

  getNodeFor(id) {
    var _this$get$node$curren, _this$get;

    return (_this$get$node$curren = (_this$get = this.get(id)) == null ? void 0 : _this$get.node.current) != null ? _this$get$node$curren : undefined;
  }

}

const defaultPublicContext = {
  activatorEvent: null,
  active: null,
  activeNode: null,
  activeNodeRect: null,
  collisions: null,
  containerNodeRect: null,
  draggableNodes: /*#__PURE__*/new Map(),
  droppableRects: /*#__PURE__*/new Map(),
  droppableContainers: /*#__PURE__*/new DroppableContainersMap(),
  over: null,
  dragOverlay: {
    nodeRef: {
      current: null
    },
    rect: null,
    setRef: noop
  },
  scrollableAncestors: [],
  scrollableAncestorRects: [],
  measuringConfiguration: defaultMeasuringConfiguration,
  measureDroppableContainers: noop,
  windowRect: null,
  measuringScheduled: false
};
const defaultInternalContext = {
  activatorEvent: null,
  activators: [],
  active: null,
  activeNodeRect: null,
  ariaDescribedById: {
    draggable: ''
  },
  dispatch: noop,
  draggableNodes: /*#__PURE__*/new Map(),
  over: null,
  measureDroppableContainers: noop
};
const InternalContext = /*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(defaultInternalContext);
const PublicContext = /*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(defaultPublicContext);

function getInitialState() {
  return {
    draggable: {
      active: null,
      initialCoordinates: {
        x: 0,
        y: 0
      },
      nodes: new Map(),
      translate: {
        x: 0,
        y: 0
      }
    },
    droppable: {
      containers: new DroppableContainersMap()
    }
  };
}
function reducer(state, action) {
  switch (action.type) {
    case Action.DragStart:
      return { ...state,
        draggable: { ...state.draggable,
          initialCoordinates: action.initialCoordinates,
          active: action.active
        }
      };

    case Action.DragMove:
      if (state.draggable.active == null) {
        return state;
      }

      return { ...state,
        draggable: { ...state.draggable,
          translate: {
            x: action.coordinates.x - state.draggable.initialCoordinates.x,
            y: action.coordinates.y - state.draggable.initialCoordinates.y
          }
        }
      };

    case Action.DragEnd:
    case Action.DragCancel:
      return { ...state,
        draggable: { ...state.draggable,
          active: null,
          initialCoordinates: {
            x: 0,
            y: 0
          },
          translate: {
            x: 0,
            y: 0
          }
        }
      };

    case Action.RegisterDroppable:
      {
        const {
          element
        } = action;
        const {
          id
        } = element;
        const containers = new DroppableContainersMap(state.droppable.containers);
        containers.set(id, element);
        return { ...state,
          droppable: { ...state.droppable,
            containers
          }
        };
      }

    case Action.SetDroppableDisabled:
      {
        const {
          id,
          key,
          disabled
        } = action;
        const element = state.droppable.containers.get(id);

        if (!element || key !== element.key) {
          return state;
        }

        const containers = new DroppableContainersMap(state.droppable.containers);
        containers.set(id, { ...element,
          disabled
        });
        return { ...state,
          droppable: { ...state.droppable,
            containers
          }
        };
      }

    case Action.UnregisterDroppable:
      {
        const {
          id,
          key
        } = action;
        const element = state.droppable.containers.get(id);

        if (!element || key !== element.key) {
          return state;
        }

        const containers = new DroppableContainersMap(state.droppable.containers);
        containers.delete(id);
        return { ...state,
          droppable: { ...state.droppable,
            containers
          }
        };
      }

    default:
      {
        return state;
      }
  }
}

function RestoreFocus(_ref) {
  let {
    disabled
  } = _ref;
  const {
    active,
    activatorEvent,
    draggableNodes
  } = (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(InternalContext);
  const previousActivatorEvent = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.usePrevious)(activatorEvent);
  const previousActiveId = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.usePrevious)(active == null ? void 0 : active.id); // Restore keyboard focus on the activator node

  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (disabled) {
      return;
    }

    if (!activatorEvent && previousActivatorEvent && previousActiveId != null) {
      if (!(0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.isKeyboardEvent)(previousActivatorEvent)) {
        return;
      }

      if (document.activeElement === previousActivatorEvent.target) {
        // No need to restore focus
        return;
      }

      const draggableNode = draggableNodes.get(previousActiveId);

      if (!draggableNode) {
        return;
      }

      const {
        activatorNode,
        node
      } = draggableNode;

      if (!activatorNode.current && !node.current) {
        return;
      }

      requestAnimationFrame(() => {
        for (const element of [activatorNode.current, node.current]) {
          if (!element) {
            continue;
          }

          const focusableNode = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.findFirstFocusableNode)(element);

          if (focusableNode) {
            focusableNode.focus();
            break;
          }
        }
      });
    }
  }, [activatorEvent, disabled, draggableNodes, previousActiveId, previousActivatorEvent]);
  return null;
}

function applyModifiers(modifiers, _ref) {
  let {
    transform,
    ...args
  } = _ref;
  return modifiers != null && modifiers.length ? modifiers.reduce((accumulator, modifier) => {
    return modifier({
      transform: accumulator,
      ...args
    });
  }, transform) : transform;
}

function useMeasuringConfiguration(config) {
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => ({
    draggable: { ...defaultMeasuringConfiguration.draggable,
      ...(config == null ? void 0 : config.draggable)
    },
    droppable: { ...defaultMeasuringConfiguration.droppable,
      ...(config == null ? void 0 : config.droppable)
    },
    dragOverlay: { ...defaultMeasuringConfiguration.dragOverlay,
      ...(config == null ? void 0 : config.dragOverlay)
    }
  }), // eslint-disable-next-line react-hooks/exhaustive-deps
  [config == null ? void 0 : config.draggable, config == null ? void 0 : config.droppable, config == null ? void 0 : config.dragOverlay]);
}

function useLayoutShiftScrollCompensation(_ref) {
  let {
    activeNode,
    measure,
    initialRect,
    config = true
  } = _ref;
  const initialized = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(false);
  const {
    x,
    y
  } = typeof config === 'boolean' ? {
    x: config,
    y: config
  } : config;
  (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useIsomorphicLayoutEffect)(() => {
    const disabled = !x && !y;

    if (disabled || !activeNode) {
      initialized.current = false;
      return;
    }

    if (initialized.current || !initialRect) {
      // Return early if layout shift scroll compensation was already attempted
      // or if there is no initialRect to compare to.
      return;
    } // Get the most up to date node ref for the active draggable


    const node = activeNode == null ? void 0 : activeNode.node.current;

    if (!node || node.isConnected === false) {
      // Return early if there is no attached node ref or if the node is
      // disconnected from the document.
      return;
    }

    const rect = measure(node);
    const rectDelta = getRectDelta(rect, initialRect);

    if (!x) {
      rectDelta.x = 0;
    }

    if (!y) {
      rectDelta.y = 0;
    } // Only perform layout shift scroll compensation once


    initialized.current = true;

    if (Math.abs(rectDelta.x) > 0 || Math.abs(rectDelta.y) > 0) {
      const firstScrollableAncestor = getFirstScrollableAncestor(node);

      if (firstScrollableAncestor) {
        firstScrollableAncestor.scrollBy({
          top: rectDelta.y,
          left: rectDelta.x
        });
      }
    }
  }, [activeNode, x, y, initialRect, measure]);
}

const ActiveDraggableContext = /*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)({ ...defaultCoordinates,
  scaleX: 1,
  scaleY: 1
});
var Status;

(function (Status) {
  Status[Status["Uninitialized"] = 0] = "Uninitialized";
  Status[Status["Initializing"] = 1] = "Initializing";
  Status[Status["Initialized"] = 2] = "Initialized";
})(Status || (Status = {}));

const DndContext = /*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_0__.memo)(function DndContext(_ref) {
  var _sensorContext$curren, _dragOverlay$nodeRef$, _dragOverlay$rect, _over$rect;

  let {
    id,
    accessibility,
    autoScroll = true,
    children,
    sensors = defaultSensors,
    collisionDetection = rectIntersection,
    measuring,
    modifiers,
    ...props
  } = _ref;
  const store = (0,react__WEBPACK_IMPORTED_MODULE_0__.useReducer)(reducer, undefined, getInitialState);
  const [state, dispatch] = store;
  const [dispatchMonitorEvent, registerMonitorListener] = useDndMonitorProvider();
  const [status, setStatus] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(Status.Uninitialized);
  const isInitialized = status === Status.Initialized;
  const {
    draggable: {
      active: activeId,
      nodes: draggableNodes,
      translate
    },
    droppable: {
      containers: droppableContainers
    }
  } = state;
  const node = activeId != null ? draggableNodes.get(activeId) : null;
  const activeRects = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)({
    initial: null,
    translated: null
  });
  const active = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    var _node$data;

    return activeId != null ? {
      id: activeId,
      // It's possible for the active node to unmount while dragging
      data: (_node$data = node == null ? void 0 : node.data) != null ? _node$data : defaultData,
      rect: activeRects
    } : null;
  }, [activeId, node]);
  const activeRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const [activeSensor, setActiveSensor] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [activatorEvent, setActivatorEvent] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const latestProps = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useLatestValue)(props, Object.values(props));
  const draggableDescribedById = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useUniqueId)("DndDescribedBy", id);
  const enabledDroppableContainers = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => droppableContainers.getEnabled(), [droppableContainers]);
  const measuringConfiguration = useMeasuringConfiguration(measuring);
  const {
    droppableRects,
    measureDroppableContainers,
    measuringScheduled
  } = useDroppableMeasuring(enabledDroppableContainers, {
    dragging: isInitialized,
    dependencies: [translate.x, translate.y],
    config: measuringConfiguration.droppable
  });
  const activeNode = useCachedNode(draggableNodes, activeId);
  const activationCoordinates = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => activatorEvent ? (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.getEventCoordinates)(activatorEvent) : null, [activatorEvent]);
  const autoScrollOptions = getAutoScrollerOptions();
  const initialActiveNodeRect = useInitialRect(activeNode, measuringConfiguration.draggable.measure);
  useLayoutShiftScrollCompensation({
    activeNode: activeId != null ? draggableNodes.get(activeId) : null,
    config: autoScrollOptions.layoutShiftCompensation,
    initialRect: initialActiveNodeRect,
    measure: measuringConfiguration.draggable.measure
  });
  const activeNodeRect = useRect(activeNode, measuringConfiguration.draggable.measure, initialActiveNodeRect);
  const containerNodeRect = useRect(activeNode ? activeNode.parentElement : null);
  const sensorContext = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)({
    activatorEvent: null,
    active: null,
    activeNode,
    collisionRect: null,
    collisions: null,
    droppableRects,
    draggableNodes,
    draggingNode: null,
    draggingNodeRect: null,
    droppableContainers,
    over: null,
    scrollableAncestors: [],
    scrollAdjustedTranslate: null
  });
  const overNode = droppableContainers.getNodeFor((_sensorContext$curren = sensorContext.current.over) == null ? void 0 : _sensorContext$curren.id);
  const dragOverlay = useDragOverlayMeasuring({
    measure: measuringConfiguration.dragOverlay.measure
  }); // Use the rect of the drag overlay if it is mounted

  const draggingNode = (_dragOverlay$nodeRef$ = dragOverlay.nodeRef.current) != null ? _dragOverlay$nodeRef$ : activeNode;
  const draggingNodeRect = isInitialized ? (_dragOverlay$rect = dragOverlay.rect) != null ? _dragOverlay$rect : activeNodeRect : null;
  const usesDragOverlay = Boolean(dragOverlay.nodeRef.current && dragOverlay.rect); // The delta between the previous and new position of the draggable node
  // is only relevant when there is no drag overlay

  const nodeRectDelta = useRectDelta(usesDragOverlay ? null : activeNodeRect); // Get the window rect of the dragging node

  const windowRect = useWindowRect(draggingNode ? (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.getWindow)(draggingNode) : null); // Get scrollable ancestors of the dragging node

  const scrollableAncestors = useScrollableAncestors(isInitialized ? overNode != null ? overNode : activeNode : null);
  const scrollableAncestorRects = useRects(scrollableAncestors); // Apply modifiers

  const modifiedTranslate = applyModifiers(modifiers, {
    transform: {
      x: translate.x - nodeRectDelta.x,
      y: translate.y - nodeRectDelta.y,
      scaleX: 1,
      scaleY: 1
    },
    activatorEvent,
    active,
    activeNodeRect,
    containerNodeRect,
    draggingNodeRect,
    over: sensorContext.current.over,
    overlayNodeRect: dragOverlay.rect,
    scrollableAncestors,
    scrollableAncestorRects,
    windowRect
  });
  const pointerCoordinates = activationCoordinates ? (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.add)(activationCoordinates, translate) : null;
  const scrollOffsets = useScrollOffsets(scrollableAncestors); // Represents the scroll delta since dragging was initiated

  const scrollAdjustment = useScrollOffsetsDelta(scrollOffsets); // Represents the scroll delta since the last time the active node rect was measured

  const activeNodeScrollDelta = useScrollOffsetsDelta(scrollOffsets, [activeNodeRect]);
  const scrollAdjustedTranslate = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.add)(modifiedTranslate, scrollAdjustment);
  const collisionRect = draggingNodeRect ? getAdjustedRect(draggingNodeRect, modifiedTranslate) : null;
  const collisions = active && collisionRect ? collisionDetection({
    active,
    collisionRect,
    droppableRects,
    droppableContainers: enabledDroppableContainers,
    pointerCoordinates
  }) : null;
  const overId = getFirstCollision(collisions, 'id');
  const [over, setOver] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null); // When there is no drag overlay used, we need to account for the
  // window scroll delta

  const appliedTranslate = usesDragOverlay ? modifiedTranslate : (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.add)(modifiedTranslate, activeNodeScrollDelta);
  const transform = adjustScale(appliedTranslate, (_over$rect = over == null ? void 0 : over.rect) != null ? _over$rect : null, activeNodeRect);
  const activeSensorRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const instantiateSensor = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)((event, _ref2) => {
    let {
      sensor: Sensor,
      options
    } = _ref2;

    if (activeRef.current == null) {
      return;
    }

    const activeNode = draggableNodes.get(activeRef.current);

    if (!activeNode) {
      return;
    }

    const activatorEvent = event.nativeEvent;
    const sensorInstance = new Sensor({
      active: activeRef.current,
      activeNode,
      event: activatorEvent,
      options,
      // Sensors need to be instantiated with refs for arguments that change over time
      // otherwise they are frozen in time with the stale arguments
      context: sensorContext,

      onAbort(id) {
        const draggableNode = draggableNodes.get(id);

        if (!draggableNode) {
          return;
        }

        const {
          onDragAbort
        } = latestProps.current;
        const event = {
          id
        };
        onDragAbort == null ? void 0 : onDragAbort(event);
        dispatchMonitorEvent({
          type: 'onDragAbort',
          event
        });
      },

      onPending(id, constraint, initialCoordinates, offset) {
        const draggableNode = draggableNodes.get(id);

        if (!draggableNode) {
          return;
        }

        const {
          onDragPending
        } = latestProps.current;
        const event = {
          id,
          constraint,
          initialCoordinates,
          offset
        };
        onDragPending == null ? void 0 : onDragPending(event);
        dispatchMonitorEvent({
          type: 'onDragPending',
          event
        });
      },

      onStart(initialCoordinates) {
        const id = activeRef.current;

        if (id == null) {
          return;
        }

        const draggableNode = draggableNodes.get(id);

        if (!draggableNode) {
          return;
        }

        const {
          onDragStart
        } = latestProps.current;
        const event = {
          activatorEvent,
          active: {
            id,
            data: draggableNode.data,
            rect: activeRects
          }
        };
        (0,react_dom__WEBPACK_IMPORTED_MODULE_1__.unstable_batchedUpdates)(() => {
          onDragStart == null ? void 0 : onDragStart(event);
          setStatus(Status.Initializing);
          dispatch({
            type: Action.DragStart,
            initialCoordinates,
            active: id
          });
          dispatchMonitorEvent({
            type: 'onDragStart',
            event
          });
          setActiveSensor(activeSensorRef.current);
          setActivatorEvent(activatorEvent);
        });
      },

      onMove(coordinates) {
        dispatch({
          type: Action.DragMove,
          coordinates
        });
      },

      onEnd: createHandler(Action.DragEnd),
      onCancel: createHandler(Action.DragCancel)
    });
    activeSensorRef.current = sensorInstance;

    function createHandler(type) {
      return async function handler() {
        const {
          active,
          collisions,
          over,
          scrollAdjustedTranslate
        } = sensorContext.current;
        let event = null;

        if (active && scrollAdjustedTranslate) {
          const {
            cancelDrop
          } = latestProps.current;
          event = {
            activatorEvent,
            active: active,
            collisions,
            delta: scrollAdjustedTranslate,
            over
          };

          if (type === Action.DragEnd && typeof cancelDrop === 'function') {
            const shouldCancel = await Promise.resolve(cancelDrop(event));

            if (shouldCancel) {
              type = Action.DragCancel;
            }
          }
        }

        activeRef.current = null;
        (0,react_dom__WEBPACK_IMPORTED_MODULE_1__.unstable_batchedUpdates)(() => {
          dispatch({
            type
          });
          setStatus(Status.Uninitialized);
          setOver(null);
          setActiveSensor(null);
          setActivatorEvent(null);
          activeSensorRef.current = null;
          const eventName = type === Action.DragEnd ? 'onDragEnd' : 'onDragCancel';

          if (event) {
            const handler = latestProps.current[eventName];
            handler == null ? void 0 : handler(event);
            dispatchMonitorEvent({
              type: eventName,
              event
            });
          }
        });
      };
    }
  }, // eslint-disable-next-line react-hooks/exhaustive-deps
  [draggableNodes]);
  const bindActivatorToSensorInstantiator = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)((handler, sensor) => {
    return (event, active) => {
      const nativeEvent = event.nativeEvent;
      const activeDraggableNode = draggableNodes.get(active);

      if ( // Another sensor is already instantiating
      activeRef.current !== null || // No active draggable
      !activeDraggableNode || // Event has already been captured
      nativeEvent.dndKit || nativeEvent.defaultPrevented) {
        return;
      }

      const activationContext = {
        active: activeDraggableNode
      };
      const shouldActivate = handler(event, sensor.options, activationContext);

      if (shouldActivate === true) {
        nativeEvent.dndKit = {
          capturedBy: sensor.sensor
        };
        activeRef.current = active;
        instantiateSensor(event, sensor);
      }
    };
  }, [draggableNodes, instantiateSensor]);
  const activators = useCombineActivators(sensors, bindActivatorToSensorInstantiator);
  useSensorSetup(sensors);
  (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useIsomorphicLayoutEffect)(() => {
    if (activeNodeRect && status === Status.Initializing) {
      setStatus(Status.Initialized);
    }
  }, [activeNodeRect, status]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const {
      onDragMove
    } = latestProps.current;
    const {
      active,
      activatorEvent,
      collisions,
      over
    } = sensorContext.current;

    if (!active || !activatorEvent) {
      return;
    }

    const event = {
      active,
      activatorEvent,
      collisions,
      delta: {
        x: scrollAdjustedTranslate.x,
        y: scrollAdjustedTranslate.y
      },
      over
    };
    (0,react_dom__WEBPACK_IMPORTED_MODULE_1__.unstable_batchedUpdates)(() => {
      onDragMove == null ? void 0 : onDragMove(event);
      dispatchMonitorEvent({
        type: 'onDragMove',
        event
      });
    });
  }, // eslint-disable-next-line react-hooks/exhaustive-deps
  [scrollAdjustedTranslate.x, scrollAdjustedTranslate.y]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const {
      active,
      activatorEvent,
      collisions,
      droppableContainers,
      scrollAdjustedTranslate
    } = sensorContext.current;

    if (!active || activeRef.current == null || !activatorEvent || !scrollAdjustedTranslate) {
      return;
    }

    const {
      onDragOver
    } = latestProps.current;
    const overContainer = droppableContainers.get(overId);
    const over = overContainer && overContainer.rect.current ? {
      id: overContainer.id,
      rect: overContainer.rect.current,
      data: overContainer.data,
      disabled: overContainer.disabled
    } : null;
    const event = {
      active,
      activatorEvent,
      collisions,
      delta: {
        x: scrollAdjustedTranslate.x,
        y: scrollAdjustedTranslate.y
      },
      over
    };
    (0,react_dom__WEBPACK_IMPORTED_MODULE_1__.unstable_batchedUpdates)(() => {
      setOver(over);
      onDragOver == null ? void 0 : onDragOver(event);
      dispatchMonitorEvent({
        type: 'onDragOver',
        event
      });
    });
  }, // eslint-disable-next-line react-hooks/exhaustive-deps
  [overId]);
  (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useIsomorphicLayoutEffect)(() => {
    sensorContext.current = {
      activatorEvent,
      active,
      activeNode,
      collisionRect,
      collisions,
      droppableRects,
      draggableNodes,
      draggingNode,
      draggingNodeRect,
      droppableContainers,
      over,
      scrollableAncestors,
      scrollAdjustedTranslate
    };
    activeRects.current = {
      initial: draggingNodeRect,
      translated: collisionRect
    };
  }, [active, activeNode, collisions, collisionRect, draggableNodes, draggingNode, draggingNodeRect, droppableRects, droppableContainers, over, scrollableAncestors, scrollAdjustedTranslate]);
  useAutoScroller({ ...autoScrollOptions,
    delta: translate,
    draggingRect: collisionRect,
    pointerCoordinates,
    scrollableAncestors,
    scrollableAncestorRects
  });
  const publicContext = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    const context = {
      active,
      activeNode,
      activeNodeRect,
      activatorEvent,
      collisions,
      containerNodeRect,
      dragOverlay,
      draggableNodes,
      droppableContainers,
      droppableRects,
      over,
      measureDroppableContainers,
      scrollableAncestors,
      scrollableAncestorRects,
      measuringConfiguration,
      measuringScheduled,
      windowRect
    };
    return context;
  }, [active, activeNode, activeNodeRect, activatorEvent, collisions, containerNodeRect, dragOverlay, draggableNodes, droppableContainers, droppableRects, over, measureDroppableContainers, scrollableAncestors, scrollableAncestorRects, measuringConfiguration, measuringScheduled, windowRect]);
  const internalContext = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    const context = {
      activatorEvent,
      activators,
      active,
      activeNodeRect,
      ariaDescribedById: {
        draggable: draggableDescribedById
      },
      dispatch,
      draggableNodes,
      over,
      measureDroppableContainers
    };
    return context;
  }, [activatorEvent, activators, active, activeNodeRect, dispatch, draggableDescribedById, draggableNodes, over, measureDroppableContainers]);
  return react__WEBPACK_IMPORTED_MODULE_0___default().createElement(DndMonitorContext.Provider, {
    value: registerMonitorListener
  }, react__WEBPACK_IMPORTED_MODULE_0___default().createElement(InternalContext.Provider, {
    value: internalContext
  }, react__WEBPACK_IMPORTED_MODULE_0___default().createElement(PublicContext.Provider, {
    value: publicContext
  }, react__WEBPACK_IMPORTED_MODULE_0___default().createElement(ActiveDraggableContext.Provider, {
    value: transform
  }, children)), react__WEBPACK_IMPORTED_MODULE_0___default().createElement(RestoreFocus, {
    disabled: (accessibility == null ? void 0 : accessibility.restoreFocus) === false
  })), react__WEBPACK_IMPORTED_MODULE_0___default().createElement(Accessibility, { ...accessibility,
    hiddenTextDescribedById: draggableDescribedById
  }));

  function getAutoScrollerOptions() {
    const activeSensorDisablesAutoscroll = (activeSensor == null ? void 0 : activeSensor.autoScrollEnabled) === false;
    const autoScrollGloballyDisabled = typeof autoScroll === 'object' ? autoScroll.enabled === false : autoScroll === false;
    const enabled = isInitialized && !activeSensorDisablesAutoscroll && !autoScrollGloballyDisabled;

    if (typeof autoScroll === 'object') {
      return { ...autoScroll,
        enabled
      };
    }

    return {
      enabled
    };
  }
});

const NullContext = /*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(null);
const defaultRole = 'button';
const ID_PREFIX = 'Draggable';
function useDraggable(_ref) {
  let {
    id,
    data,
    disabled = false,
    attributes
  } = _ref;
  const key = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useUniqueId)(ID_PREFIX);
  const {
    activators,
    activatorEvent,
    active,
    activeNodeRect,
    ariaDescribedById,
    draggableNodes,
    over
  } = (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(InternalContext);
  const {
    role = defaultRole,
    roleDescription = 'draggable',
    tabIndex = 0
  } = attributes != null ? attributes : {};
  const isDragging = (active == null ? void 0 : active.id) === id;
  const transform = (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(isDragging ? ActiveDraggableContext : NullContext);
  const [node, setNodeRef] = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useNodeRef)();
  const [activatorNode, setActivatorNodeRef] = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useNodeRef)();
  const listeners = useSyntheticListeners(activators, id);
  const dataRef = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useLatestValue)(data);
  (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useIsomorphicLayoutEffect)(() => {
    draggableNodes.set(id, {
      id,
      key,
      node,
      activatorNode,
      data: dataRef
    });
    return () => {
      const node = draggableNodes.get(id);

      if (node && node.key === key) {
        draggableNodes.delete(id);
      }
    };
  }, // eslint-disable-next-line react-hooks/exhaustive-deps
  [draggableNodes, id]);
  const memoizedAttributes = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => ({
    role,
    tabIndex,
    'aria-disabled': disabled,
    'aria-pressed': isDragging && role === defaultRole ? true : undefined,
    'aria-roledescription': roleDescription,
    'aria-describedby': ariaDescribedById.draggable
  }), [disabled, role, tabIndex, isDragging, roleDescription, ariaDescribedById.draggable]);
  return {
    active,
    activatorEvent,
    activeNodeRect,
    attributes: memoizedAttributes,
    isDragging,
    listeners: disabled ? undefined : listeners,
    node,
    over,
    setNodeRef,
    setActivatorNodeRef,
    transform
  };
}

function useDndContext() {
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(PublicContext);
}

const ID_PREFIX$1 = 'Droppable';
const defaultResizeObserverConfig = {
  timeout: 25
};
function useDroppable(_ref) {
  let {
    data,
    disabled = false,
    id,
    resizeObserverConfig
  } = _ref;
  const key = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useUniqueId)(ID_PREFIX$1);
  const {
    active,
    dispatch,
    over,
    measureDroppableContainers
  } = (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(InternalContext);
  const previous = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)({
    disabled
  });
  const resizeObserverConnected = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(false);
  const rect = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const callbackId = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const {
    disabled: resizeObserverDisabled,
    updateMeasurementsFor,
    timeout: resizeObserverTimeout
  } = { ...defaultResizeObserverConfig,
    ...resizeObserverConfig
  };
  const ids = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useLatestValue)(updateMeasurementsFor != null ? updateMeasurementsFor : id);
  const handleResize = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(() => {
    if (!resizeObserverConnected.current) {
      // ResizeObserver invokes the `handleResize` callback as soon as `observe` is called,
      // assuming the element is rendered and displayed.
      resizeObserverConnected.current = true;
      return;
    }

    if (callbackId.current != null) {
      clearTimeout(callbackId.current);
    }

    callbackId.current = setTimeout(() => {
      measureDroppableContainers(Array.isArray(ids.current) ? ids.current : [ids.current]);
      callbackId.current = null;
    }, resizeObserverTimeout);
  }, //eslint-disable-next-line react-hooks/exhaustive-deps
  [resizeObserverTimeout]);
  const resizeObserver = useResizeObserver({
    callback: handleResize,
    disabled: resizeObserverDisabled || !active
  });
  const handleNodeChange = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)((newElement, previousElement) => {
    if (!resizeObserver) {
      return;
    }

    if (previousElement) {
      resizeObserver.unobserve(previousElement);
      resizeObserverConnected.current = false;
    }

    if (newElement) {
      resizeObserver.observe(newElement);
    }
  }, [resizeObserver]);
  const [nodeRef, setNodeRef] = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useNodeRef)(handleNodeChange);
  const dataRef = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useLatestValue)(data);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!resizeObserver || !nodeRef.current) {
      return;
    }

    resizeObserver.disconnect();
    resizeObserverConnected.current = false;
    resizeObserver.observe(nodeRef.current);
  }, [nodeRef, resizeObserver]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    dispatch({
      type: Action.RegisterDroppable,
      element: {
        id,
        key,
        disabled,
        node: nodeRef,
        rect,
        data: dataRef
      }
    });
    return () => dispatch({
      type: Action.UnregisterDroppable,
      key,
      id
    });
  }, // eslint-disable-next-line react-hooks/exhaustive-deps
  [id]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (disabled !== previous.current.disabled) {
      dispatch({
        type: Action.SetDroppableDisabled,
        id,
        key,
        disabled
      });
      previous.current.disabled = disabled;
    }
  }, [id, key, disabled, dispatch]);
  return {
    active,
    rect,
    isOver: (over == null ? void 0 : over.id) === id,
    node: nodeRef,
    over,
    setNodeRef
  };
}

function AnimationManager(_ref) {
  let {
    animation,
    children
  } = _ref;
  const [clonedChildren, setClonedChildren] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [element, setElement] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const previousChildren = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.usePrevious)(children);

  if (!children && !clonedChildren && previousChildren) {
    setClonedChildren(previousChildren);
  }

  (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useIsomorphicLayoutEffect)(() => {
    if (!element) {
      return;
    }

    const key = clonedChildren == null ? void 0 : clonedChildren.key;
    const id = clonedChildren == null ? void 0 : clonedChildren.props.id;

    if (key == null || id == null) {
      setClonedChildren(null);
      return;
    }

    Promise.resolve(animation(id, element)).then(() => {
      setClonedChildren(null);
    });
  }, [animation, clonedChildren, element]);
  return react__WEBPACK_IMPORTED_MODULE_0___default().createElement((react__WEBPACK_IMPORTED_MODULE_0___default().Fragment), null, children, clonedChildren ? (0,react__WEBPACK_IMPORTED_MODULE_0__.cloneElement)(clonedChildren, {
    ref: setElement
  }) : null);
}

const defaultTransform = {
  x: 0,
  y: 0,
  scaleX: 1,
  scaleY: 1
};
function NullifiedContextProvider(_ref) {
  let {
    children
  } = _ref;
  return react__WEBPACK_IMPORTED_MODULE_0___default().createElement(InternalContext.Provider, {
    value: defaultInternalContext
  }, react__WEBPACK_IMPORTED_MODULE_0___default().createElement(ActiveDraggableContext.Provider, {
    value: defaultTransform
  }, children));
}

const baseStyles = {
  position: 'fixed',
  touchAction: 'none'
};

const defaultTransition = activatorEvent => {
  const isKeyboardActivator = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.isKeyboardEvent)(activatorEvent);
  return isKeyboardActivator ? 'transform 250ms ease' : undefined;
};

const PositionedOverlay = /*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_0__.forwardRef)((_ref, ref) => {
  let {
    as,
    activatorEvent,
    adjustScale,
    children,
    className,
    rect,
    style,
    transform,
    transition = defaultTransition
  } = _ref;

  if (!rect) {
    return null;
  }

  const scaleAdjustedTransform = adjustScale ? transform : { ...transform,
    scaleX: 1,
    scaleY: 1
  };
  const styles = { ...baseStyles,
    width: rect.width,
    height: rect.height,
    top: rect.top,
    left: rect.left,
    transform: _dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.CSS.Transform.toString(scaleAdjustedTransform),
    transformOrigin: adjustScale && activatorEvent ? getRelativeTransformOrigin(activatorEvent, rect) : undefined,
    transition: typeof transition === 'function' ? transition(activatorEvent) : transition,
    ...style
  };
  return react__WEBPACK_IMPORTED_MODULE_0___default().createElement(as, {
    className,
    style: styles,
    ref
  }, children);
});

const defaultDropAnimationSideEffects = options => _ref => {
  let {
    active,
    dragOverlay
  } = _ref;
  const originalStyles = {};
  const {
    styles,
    className
  } = options;

  if (styles != null && styles.active) {
    for (const [key, value] of Object.entries(styles.active)) {
      if (value === undefined) {
        continue;
      }

      originalStyles[key] = active.node.style.getPropertyValue(key);
      active.node.style.setProperty(key, value);
    }
  }

  if (styles != null && styles.dragOverlay) {
    for (const [key, value] of Object.entries(styles.dragOverlay)) {
      if (value === undefined) {
        continue;
      }

      dragOverlay.node.style.setProperty(key, value);
    }
  }

  if (className != null && className.active) {
    active.node.classList.add(className.active);
  }

  if (className != null && className.dragOverlay) {
    dragOverlay.node.classList.add(className.dragOverlay);
  }

  return function cleanup() {
    for (const [key, value] of Object.entries(originalStyles)) {
      active.node.style.setProperty(key, value);
    }

    if (className != null && className.active) {
      active.node.classList.remove(className.active);
    }
  };
};

const defaultKeyframeResolver = _ref2 => {
  let {
    transform: {
      initial,
      final
    }
  } = _ref2;
  return [{
    transform: _dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.CSS.Transform.toString(initial)
  }, {
    transform: _dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.CSS.Transform.toString(final)
  }];
};

const defaultDropAnimationConfiguration = {
  duration: 250,
  easing: 'ease',
  keyframes: defaultKeyframeResolver,
  sideEffects: /*#__PURE__*/defaultDropAnimationSideEffects({
    styles: {
      active: {
        opacity: '0'
      }
    }
  })
};
function useDropAnimation(_ref3) {
  let {
    config,
    draggableNodes,
    droppableContainers,
    measuringConfiguration
  } = _ref3;
  return (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useEvent)((id, node) => {
    if (config === null) {
      return;
    }

    const activeDraggable = draggableNodes.get(id);

    if (!activeDraggable) {
      return;
    }

    const activeNode = activeDraggable.node.current;

    if (!activeNode) {
      return;
    }

    const measurableNode = getMeasurableNode(node);

    if (!measurableNode) {
      return;
    }

    const {
      transform
    } = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.getWindow)(node).getComputedStyle(node);
    const parsedTransform = parseTransform(transform);

    if (!parsedTransform) {
      return;
    }

    const animation = typeof config === 'function' ? config : createDefaultDropAnimation(config);
    scrollIntoViewIfNeeded(activeNode, measuringConfiguration.draggable.measure);
    return animation({
      active: {
        id,
        data: activeDraggable.data,
        node: activeNode,
        rect: measuringConfiguration.draggable.measure(activeNode)
      },
      draggableNodes,
      dragOverlay: {
        node,
        rect: measuringConfiguration.dragOverlay.measure(measurableNode)
      },
      droppableContainers,
      measuringConfiguration,
      transform: parsedTransform
    });
  });
}

function createDefaultDropAnimation(options) {
  const {
    duration,
    easing,
    sideEffects,
    keyframes
  } = { ...defaultDropAnimationConfiguration,
    ...options
  };
  return _ref4 => {
    let {
      active,
      dragOverlay,
      transform,
      ...rest
    } = _ref4;

    if (!duration) {
      // Do not animate if animation duration is zero.
      return;
    }

    const delta = {
      x: dragOverlay.rect.left - active.rect.left,
      y: dragOverlay.rect.top - active.rect.top
    };
    const scale = {
      scaleX: transform.scaleX !== 1 ? active.rect.width * transform.scaleX / dragOverlay.rect.width : 1,
      scaleY: transform.scaleY !== 1 ? active.rect.height * transform.scaleY / dragOverlay.rect.height : 1
    };
    const finalTransform = {
      x: transform.x - delta.x,
      y: transform.y - delta.y,
      ...scale
    };
    const animationKeyframes = keyframes({ ...rest,
      active,
      dragOverlay,
      transform: {
        initial: transform,
        final: finalTransform
      }
    });
    const [firstKeyframe] = animationKeyframes;
    const lastKeyframe = animationKeyframes[animationKeyframes.length - 1];

    if (JSON.stringify(firstKeyframe) === JSON.stringify(lastKeyframe)) {
      // The start and end keyframes are the same, infer that there is no animation needed.
      return;
    }

    const cleanup = sideEffects == null ? void 0 : sideEffects({
      active,
      dragOverlay,
      ...rest
    });
    const animation = dragOverlay.node.animate(animationKeyframes, {
      duration,
      easing,
      fill: 'forwards'
    });
    return new Promise(resolve => {
      animation.onfinish = () => {
        cleanup == null ? void 0 : cleanup();
        resolve();
      };
    });
  };
}

let key = 0;
function useKey(id) {
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    if (id == null) {
      return;
    }

    key++;
    return key;
  }, [id]);
}

const DragOverlay = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().memo(_ref => {
  let {
    adjustScale = false,
    children,
    dropAnimation: dropAnimationConfig,
    style,
    transition,
    modifiers,
    wrapperElement = 'div',
    className,
    zIndex = 999
  } = _ref;
  const {
    activatorEvent,
    active,
    activeNodeRect,
    containerNodeRect,
    draggableNodes,
    droppableContainers,
    dragOverlay,
    over,
    measuringConfiguration,
    scrollableAncestors,
    scrollableAncestorRects,
    windowRect
  } = useDndContext();
  const transform = (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(ActiveDraggableContext);
  const key = useKey(active == null ? void 0 : active.id);
  const modifiedTransform = applyModifiers(modifiers, {
    activatorEvent,
    active,
    activeNodeRect,
    containerNodeRect,
    draggingNodeRect: dragOverlay.rect,
    over,
    overlayNodeRect: dragOverlay.rect,
    scrollableAncestors,
    scrollableAncestorRects,
    transform,
    windowRect
  });
  const initialRect = useInitialValue(activeNodeRect);
  const dropAnimation = useDropAnimation({
    config: dropAnimationConfig,
    draggableNodes,
    droppableContainers,
    measuringConfiguration
  }); // We need to wait for the active node to be measured before connecting the drag overlay ref
  // otherwise collisions can be computed against a mispositioned drag overlay

  const ref = initialRect ? dragOverlay.setRef : undefined;
  return react__WEBPACK_IMPORTED_MODULE_0___default().createElement(NullifiedContextProvider, null, react__WEBPACK_IMPORTED_MODULE_0___default().createElement(AnimationManager, {
    animation: dropAnimation
  }, active && key ? react__WEBPACK_IMPORTED_MODULE_0___default().createElement(PositionedOverlay, {
    key: key,
    id: active.id,
    ref: ref,
    as: wrapperElement,
    activatorEvent: activatorEvent,
    adjustScale: adjustScale,
    className: className,
    transition: transition,
    rect: initialRect,
    style: {
      zIndex,
      ...style
    },
    transform: modifiedTransform
  }, children) : null));
});


//# sourceMappingURL=core.esm.js.map


/***/ }),

/***/ "../bpl-tools/node_modules/@dnd-kit/modifiers/dist/modifiers.esm.js":
/*!**************************************************************************!*\
  !*** ../bpl-tools/node_modules/@dnd-kit/modifiers/dist/modifiers.esm.js ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createSnapModifier: () => (/* binding */ createSnapModifier),
/* harmony export */   restrictToFirstScrollableAncestor: () => (/* binding */ restrictToFirstScrollableAncestor),
/* harmony export */   restrictToHorizontalAxis: () => (/* binding */ restrictToHorizontalAxis),
/* harmony export */   restrictToParentElement: () => (/* binding */ restrictToParentElement),
/* harmony export */   restrictToVerticalAxis: () => (/* binding */ restrictToVerticalAxis),
/* harmony export */   restrictToWindowEdges: () => (/* binding */ restrictToWindowEdges),
/* harmony export */   snapCenterToCursor: () => (/* binding */ snapCenterToCursor)
/* harmony export */ });
/* harmony import */ var _dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @dnd-kit/utilities */ "../bpl-tools/node_modules/@dnd-kit/utilities/dist/utilities.esm.js");


function createSnapModifier(gridSize) {
  return _ref => {
    let {
      transform
    } = _ref;
    return { ...transform,
      x: Math.ceil(transform.x / gridSize) * gridSize,
      y: Math.ceil(transform.y / gridSize) * gridSize
    };
  };
}

const restrictToHorizontalAxis = _ref => {
  let {
    transform
  } = _ref;
  return { ...transform,
    y: 0
  };
};

function restrictToBoundingRect(transform, rect, boundingRect) {
  const value = { ...transform
  };

  if (rect.top + transform.y <= boundingRect.top) {
    value.y = boundingRect.top - rect.top;
  } else if (rect.bottom + transform.y >= boundingRect.top + boundingRect.height) {
    value.y = boundingRect.top + boundingRect.height - rect.bottom;
  }

  if (rect.left + transform.x <= boundingRect.left) {
    value.x = boundingRect.left - rect.left;
  } else if (rect.right + transform.x >= boundingRect.left + boundingRect.width) {
    value.x = boundingRect.left + boundingRect.width - rect.right;
  }

  return value;
}

const restrictToParentElement = _ref => {
  let {
    containerNodeRect,
    draggingNodeRect,
    transform
  } = _ref;

  if (!draggingNodeRect || !containerNodeRect) {
    return transform;
  }

  return restrictToBoundingRect(transform, draggingNodeRect, containerNodeRect);
};

const restrictToFirstScrollableAncestor = _ref => {
  let {
    draggingNodeRect,
    transform,
    scrollableAncestorRects
  } = _ref;
  const firstScrollableAncestorRect = scrollableAncestorRects[0];

  if (!draggingNodeRect || !firstScrollableAncestorRect) {
    return transform;
  }

  return restrictToBoundingRect(transform, draggingNodeRect, firstScrollableAncestorRect);
};

const restrictToVerticalAxis = _ref => {
  let {
    transform
  } = _ref;
  return { ...transform,
    x: 0
  };
};

const restrictToWindowEdges = _ref => {
  let {
    transform,
    draggingNodeRect,
    windowRect
  } = _ref;

  if (!draggingNodeRect || !windowRect) {
    return transform;
  }

  return restrictToBoundingRect(transform, draggingNodeRect, windowRect);
};

const snapCenterToCursor = _ref => {
  let {
    activatorEvent,
    draggingNodeRect,
    transform
  } = _ref;

  if (draggingNodeRect && activatorEvent) {
    const activatorCoordinates = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_0__.getEventCoordinates)(activatorEvent);

    if (!activatorCoordinates) {
      return transform;
    }

    const offsetX = activatorCoordinates.x - draggingNodeRect.left;
    const offsetY = activatorCoordinates.y - draggingNodeRect.top;
    return { ...transform,
      x: transform.x + offsetX - draggingNodeRect.width / 2,
      y: transform.y + offsetY - draggingNodeRect.height / 2
    };
  }

  return transform;
};


//# sourceMappingURL=modifiers.esm.js.map


/***/ }),

/***/ "../bpl-tools/node_modules/@dnd-kit/sortable/dist/sortable.esm.js":
/*!************************************************************************!*\
  !*** ../bpl-tools/node_modules/@dnd-kit/sortable/dist/sortable.esm.js ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SortableContext: () => (/* binding */ SortableContext),
/* harmony export */   arrayMove: () => (/* binding */ arrayMove),
/* harmony export */   arraySwap: () => (/* binding */ arraySwap),
/* harmony export */   defaultAnimateLayoutChanges: () => (/* binding */ defaultAnimateLayoutChanges),
/* harmony export */   defaultNewIndexGetter: () => (/* binding */ defaultNewIndexGetter),
/* harmony export */   hasSortableData: () => (/* binding */ hasSortableData),
/* harmony export */   horizontalListSortingStrategy: () => (/* binding */ horizontalListSortingStrategy),
/* harmony export */   rectSortingStrategy: () => (/* binding */ rectSortingStrategy),
/* harmony export */   rectSwappingStrategy: () => (/* binding */ rectSwappingStrategy),
/* harmony export */   sortableKeyboardCoordinates: () => (/* binding */ sortableKeyboardCoordinates),
/* harmony export */   useSortable: () => (/* binding */ useSortable),
/* harmony export */   verticalListSortingStrategy: () => (/* binding */ verticalListSortingStrategy)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _dnd_kit_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @dnd-kit/core */ "../bpl-tools/node_modules/@dnd-kit/core/dist/core.esm.js");
/* harmony import */ var _dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @dnd-kit/utilities */ "../bpl-tools/node_modules/@dnd-kit/utilities/dist/utilities.esm.js");




/**
 * Move an array item to a different position. Returns a new array with the item moved to the new position.
 */
function arrayMove(array, from, to) {
  const newArray = array.slice();
  newArray.splice(to < 0 ? newArray.length + to : to, 0, newArray.splice(from, 1)[0]);
  return newArray;
}

/**
 * Swap an array item to a different position. Returns a new array with the item swapped to the new position.
 */
function arraySwap(array, from, to) {
  const newArray = array.slice();
  newArray[from] = array[to];
  newArray[to] = array[from];
  return newArray;
}

function getSortedRects(items, rects) {
  return items.reduce((accumulator, id, index) => {
    const rect = rects.get(id);

    if (rect) {
      accumulator[index] = rect;
    }

    return accumulator;
  }, Array(items.length));
}

function isValidIndex(index) {
  return index !== null && index >= 0;
}

function itemsEqual(a, b) {
  if (a === b) {
    return true;
  }

  if (a.length !== b.length) {
    return false;
  }

  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) {
      return false;
    }
  }

  return true;
}

function normalizeDisabled(disabled) {
  if (typeof disabled === 'boolean') {
    return {
      draggable: disabled,
      droppable: disabled
    };
  }

  return disabled;
}

// To-do: We should be calculating scale transformation
const defaultScale = {
  scaleX: 1,
  scaleY: 1
};
const horizontalListSortingStrategy = _ref => {
  var _rects$activeIndex;

  let {
    rects,
    activeNodeRect: fallbackActiveRect,
    activeIndex,
    overIndex,
    index
  } = _ref;
  const activeNodeRect = (_rects$activeIndex = rects[activeIndex]) != null ? _rects$activeIndex : fallbackActiveRect;

  if (!activeNodeRect) {
    return null;
  }

  const itemGap = getItemGap(rects, index, activeIndex);

  if (index === activeIndex) {
    const newIndexRect = rects[overIndex];

    if (!newIndexRect) {
      return null;
    }

    return {
      x: activeIndex < overIndex ? newIndexRect.left + newIndexRect.width - (activeNodeRect.left + activeNodeRect.width) : newIndexRect.left - activeNodeRect.left,
      y: 0,
      ...defaultScale
    };
  }

  if (index > activeIndex && index <= overIndex) {
    return {
      x: -activeNodeRect.width - itemGap,
      y: 0,
      ...defaultScale
    };
  }

  if (index < activeIndex && index >= overIndex) {
    return {
      x: activeNodeRect.width + itemGap,
      y: 0,
      ...defaultScale
    };
  }

  return {
    x: 0,
    y: 0,
    ...defaultScale
  };
};

function getItemGap(rects, index, activeIndex) {
  const currentRect = rects[index];
  const previousRect = rects[index - 1];
  const nextRect = rects[index + 1];

  if (!currentRect || !previousRect && !nextRect) {
    return 0;
  }

  if (activeIndex < index) {
    return previousRect ? currentRect.left - (previousRect.left + previousRect.width) : nextRect.left - (currentRect.left + currentRect.width);
  }

  return nextRect ? nextRect.left - (currentRect.left + currentRect.width) : currentRect.left - (previousRect.left + previousRect.width);
}

const rectSortingStrategy = _ref => {
  let {
    rects,
    activeIndex,
    overIndex,
    index
  } = _ref;
  const newRects = arrayMove(rects, overIndex, activeIndex);
  const oldRect = rects[index];
  const newRect = newRects[index];

  if (!newRect || !oldRect) {
    return null;
  }

  return {
    x: newRect.left - oldRect.left,
    y: newRect.top - oldRect.top,
    scaleX: newRect.width / oldRect.width,
    scaleY: newRect.height / oldRect.height
  };
};

const rectSwappingStrategy = _ref => {
  let {
    activeIndex,
    index,
    rects,
    overIndex
  } = _ref;
  let oldRect;
  let newRect;

  if (index === activeIndex) {
    oldRect = rects[index];
    newRect = rects[overIndex];
  }

  if (index === overIndex) {
    oldRect = rects[index];
    newRect = rects[activeIndex];
  }

  if (!newRect || !oldRect) {
    return null;
  }

  return {
    x: newRect.left - oldRect.left,
    y: newRect.top - oldRect.top,
    scaleX: newRect.width / oldRect.width,
    scaleY: newRect.height / oldRect.height
  };
};

// To-do: We should be calculating scale transformation
const defaultScale$1 = {
  scaleX: 1,
  scaleY: 1
};
const verticalListSortingStrategy = _ref => {
  var _rects$activeIndex;

  let {
    activeIndex,
    activeNodeRect: fallbackActiveRect,
    index,
    rects,
    overIndex
  } = _ref;
  const activeNodeRect = (_rects$activeIndex = rects[activeIndex]) != null ? _rects$activeIndex : fallbackActiveRect;

  if (!activeNodeRect) {
    return null;
  }

  if (index === activeIndex) {
    const overIndexRect = rects[overIndex];

    if (!overIndexRect) {
      return null;
    }

    return {
      x: 0,
      y: activeIndex < overIndex ? overIndexRect.top + overIndexRect.height - (activeNodeRect.top + activeNodeRect.height) : overIndexRect.top - activeNodeRect.top,
      ...defaultScale$1
    };
  }

  const itemGap = getItemGap$1(rects, index, activeIndex);

  if (index > activeIndex && index <= overIndex) {
    return {
      x: 0,
      y: -activeNodeRect.height - itemGap,
      ...defaultScale$1
    };
  }

  if (index < activeIndex && index >= overIndex) {
    return {
      x: 0,
      y: activeNodeRect.height + itemGap,
      ...defaultScale$1
    };
  }

  return {
    x: 0,
    y: 0,
    ...defaultScale$1
  };
};

function getItemGap$1(clientRects, index, activeIndex) {
  const currentRect = clientRects[index];
  const previousRect = clientRects[index - 1];
  const nextRect = clientRects[index + 1];

  if (!currentRect) {
    return 0;
  }

  if (activeIndex < index) {
    return previousRect ? currentRect.top - (previousRect.top + previousRect.height) : nextRect ? nextRect.top - (currentRect.top + currentRect.height) : 0;
  }

  return nextRect ? nextRect.top - (currentRect.top + currentRect.height) : previousRect ? currentRect.top - (previousRect.top + previousRect.height) : 0;
}

const ID_PREFIX = 'Sortable';
const Context = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createContext({
  activeIndex: -1,
  containerId: ID_PREFIX,
  disableTransforms: false,
  items: [],
  overIndex: -1,
  useDragOverlay: false,
  sortedRects: [],
  strategy: rectSortingStrategy,
  disabled: {
    draggable: false,
    droppable: false
  }
});
function SortableContext(_ref) {
  let {
    children,
    id,
    items: userDefinedItems,
    strategy = rectSortingStrategy,
    disabled: disabledProp = false
  } = _ref;
  const {
    active,
    dragOverlay,
    droppableRects,
    over,
    measureDroppableContainers
  } = (0,_dnd_kit_core__WEBPACK_IMPORTED_MODULE_1__.useDndContext)();
  const containerId = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useUniqueId)(ID_PREFIX, id);
  const useDragOverlay = Boolean(dragOverlay.rect !== null);
  const items = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => userDefinedItems.map(item => typeof item === 'object' && 'id' in item ? item.id : item), [userDefinedItems]);
  const isDragging = active != null;
  const activeIndex = active ? items.indexOf(active.id) : -1;
  const overIndex = over ? items.indexOf(over.id) : -1;
  const previousItemsRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(items);
  const itemsHaveChanged = !itemsEqual(items, previousItemsRef.current);
  const disableTransforms = overIndex !== -1 && activeIndex === -1 || itemsHaveChanged;
  const disabled = normalizeDisabled(disabledProp);
  (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useIsomorphicLayoutEffect)(() => {
    if (itemsHaveChanged && isDragging) {
      measureDroppableContainers(items);
    }
  }, [itemsHaveChanged, items, isDragging, measureDroppableContainers]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    previousItemsRef.current = items;
  }, [items]);
  const contextValue = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => ({
    activeIndex,
    containerId,
    disabled,
    disableTransforms,
    items,
    overIndex,
    useDragOverlay,
    sortedRects: getSortedRects(items, droppableRects),
    strategy
  }), // eslint-disable-next-line react-hooks/exhaustive-deps
  [activeIndex, containerId, disabled.draggable, disabled.droppable, disableTransforms, items, overIndex, droppableRects, useDragOverlay, strategy]);
  return react__WEBPACK_IMPORTED_MODULE_0___default().createElement(Context.Provider, {
    value: contextValue
  }, children);
}

const defaultNewIndexGetter = _ref => {
  let {
    id,
    items,
    activeIndex,
    overIndex
  } = _ref;
  return arrayMove(items, activeIndex, overIndex).indexOf(id);
};
const defaultAnimateLayoutChanges = _ref2 => {
  let {
    containerId,
    isSorting,
    wasDragging,
    index,
    items,
    newIndex,
    previousItems,
    previousContainerId,
    transition
  } = _ref2;

  if (!transition || !wasDragging) {
    return false;
  }

  if (previousItems !== items && index === newIndex) {
    return false;
  }

  if (isSorting) {
    return true;
  }

  return newIndex !== index && containerId === previousContainerId;
};
const defaultTransition = {
  duration: 200,
  easing: 'ease'
};
const transitionProperty = 'transform';
const disabledTransition = /*#__PURE__*/_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.CSS.Transition.toString({
  property: transitionProperty,
  duration: 0,
  easing: 'linear'
});
const defaultAttributes = {
  roleDescription: 'sortable'
};

/*
 * When the index of an item changes while sorting,
 * we need to temporarily disable the transforms
 */

function useDerivedTransform(_ref) {
  let {
    disabled,
    index,
    node,
    rect
  } = _ref;
  const [derivedTransform, setDerivedtransform] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const previousIndex = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(index);
  (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useIsomorphicLayoutEffect)(() => {
    if (!disabled && index !== previousIndex.current && node.current) {
      const initial = rect.current;

      if (initial) {
        const current = (0,_dnd_kit_core__WEBPACK_IMPORTED_MODULE_1__.getClientRect)(node.current, {
          ignoreTransform: true
        });
        const delta = {
          x: initial.left - current.left,
          y: initial.top - current.top,
          scaleX: initial.width / current.width,
          scaleY: initial.height / current.height
        };

        if (delta.x || delta.y) {
          setDerivedtransform(delta);
        }
      }
    }

    if (index !== previousIndex.current) {
      previousIndex.current = index;
    }
  }, [disabled, index, node, rect]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (derivedTransform) {
      setDerivedtransform(null);
    }
  }, [derivedTransform]);
  return derivedTransform;
}

function useSortable(_ref) {
  let {
    animateLayoutChanges = defaultAnimateLayoutChanges,
    attributes: userDefinedAttributes,
    disabled: localDisabled,
    data: customData,
    getNewIndex = defaultNewIndexGetter,
    id,
    strategy: localStrategy,
    resizeObserverConfig,
    transition = defaultTransition
  } = _ref;
  const {
    items,
    containerId,
    activeIndex,
    disabled: globalDisabled,
    disableTransforms,
    sortedRects,
    overIndex,
    useDragOverlay,
    strategy: globalStrategy
  } = (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(Context);
  const disabled = normalizeLocalDisabled(localDisabled, globalDisabled);
  const index = items.indexOf(id);
  const data = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => ({
    sortable: {
      containerId,
      index,
      items
    },
    ...customData
  }), [containerId, customData, index, items]);
  const itemsAfterCurrentSortable = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => items.slice(items.indexOf(id)), [items, id]);
  const {
    rect,
    node,
    isOver,
    setNodeRef: setDroppableNodeRef
  } = (0,_dnd_kit_core__WEBPACK_IMPORTED_MODULE_1__.useDroppable)({
    id,
    data,
    disabled: disabled.droppable,
    resizeObserverConfig: {
      updateMeasurementsFor: itemsAfterCurrentSortable,
      ...resizeObserverConfig
    }
  });
  const {
    active,
    activatorEvent,
    activeNodeRect,
    attributes,
    setNodeRef: setDraggableNodeRef,
    listeners,
    isDragging,
    over,
    setActivatorNodeRef,
    transform
  } = (0,_dnd_kit_core__WEBPACK_IMPORTED_MODULE_1__.useDraggable)({
    id,
    data,
    attributes: { ...defaultAttributes,
      ...userDefinedAttributes
    },
    disabled: disabled.draggable
  });
  const setNodeRef = (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.useCombinedRefs)(setDroppableNodeRef, setDraggableNodeRef);
  const isSorting = Boolean(active);
  const displaceItem = isSorting && !disableTransforms && isValidIndex(activeIndex) && isValidIndex(overIndex);
  const shouldDisplaceDragSource = !useDragOverlay && isDragging;
  const dragSourceDisplacement = shouldDisplaceDragSource && displaceItem ? transform : null;
  const strategy = localStrategy != null ? localStrategy : globalStrategy;
  const finalTransform = displaceItem ? dragSourceDisplacement != null ? dragSourceDisplacement : strategy({
    rects: sortedRects,
    activeNodeRect,
    activeIndex,
    overIndex,
    index
  }) : null;
  const newIndex = isValidIndex(activeIndex) && isValidIndex(overIndex) ? getNewIndex({
    id,
    items,
    activeIndex,
    overIndex
  }) : index;
  const activeId = active == null ? void 0 : active.id;
  const previous = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)({
    activeId,
    items,
    newIndex,
    containerId
  });
  const itemsHaveChanged = items !== previous.current.items;
  const shouldAnimateLayoutChanges = animateLayoutChanges({
    active,
    containerId,
    isDragging,
    isSorting,
    id,
    index,
    items,
    newIndex: previous.current.newIndex,
    previousItems: previous.current.items,
    previousContainerId: previous.current.containerId,
    transition,
    wasDragging: previous.current.activeId != null
  });
  const derivedTransform = useDerivedTransform({
    disabled: !shouldAnimateLayoutChanges,
    index,
    node,
    rect
  });
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (isSorting && previous.current.newIndex !== newIndex) {
      previous.current.newIndex = newIndex;
    }

    if (containerId !== previous.current.containerId) {
      previous.current.containerId = containerId;
    }

    if (items !== previous.current.items) {
      previous.current.items = items;
    }
  }, [isSorting, newIndex, containerId, items]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (activeId === previous.current.activeId) {
      return;
    }

    if (activeId != null && previous.current.activeId == null) {
      previous.current.activeId = activeId;
      return;
    }

    const timeoutId = setTimeout(() => {
      previous.current.activeId = activeId;
    }, 50);
    return () => clearTimeout(timeoutId);
  }, [activeId]);
  return {
    active,
    activeIndex,
    attributes,
    data,
    rect,
    index,
    newIndex,
    items,
    isOver,
    isSorting,
    isDragging,
    listeners,
    node,
    overIndex,
    over,
    setNodeRef,
    setActivatorNodeRef,
    setDroppableNodeRef,
    setDraggableNodeRef,
    transform: derivedTransform != null ? derivedTransform : finalTransform,
    transition: getTransition()
  };

  function getTransition() {
    if ( // Temporarily disable transitions for a single frame to set up derived transforms
    derivedTransform || // Or to prevent items jumping to back to their "new" position when items change
    itemsHaveChanged && previous.current.newIndex === index) {
      return disabledTransition;
    }

    if (shouldDisplaceDragSource && !(0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.isKeyboardEvent)(activatorEvent) || !transition) {
      return undefined;
    }

    if (isSorting || shouldAnimateLayoutChanges) {
      return _dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.CSS.Transition.toString({ ...transition,
        property: transitionProperty
      });
    }

    return undefined;
  }
}

function normalizeLocalDisabled(localDisabled, globalDisabled) {
  var _localDisabled$dragga, _localDisabled$droppa;

  if (typeof localDisabled === 'boolean') {
    return {
      draggable: localDisabled,
      // Backwards compatibility
      droppable: false
    };
  }

  return {
    draggable: (_localDisabled$dragga = localDisabled == null ? void 0 : localDisabled.draggable) != null ? _localDisabled$dragga : globalDisabled.draggable,
    droppable: (_localDisabled$droppa = localDisabled == null ? void 0 : localDisabled.droppable) != null ? _localDisabled$droppa : globalDisabled.droppable
  };
}

function hasSortableData(entry) {
  if (!entry) {
    return false;
  }

  const data = entry.data.current;

  if (data && 'sortable' in data && typeof data.sortable === 'object' && 'containerId' in data.sortable && 'items' in data.sortable && 'index' in data.sortable) {
    return true;
  }

  return false;
}

const directions = [_dnd_kit_core__WEBPACK_IMPORTED_MODULE_1__.KeyboardCode.Down, _dnd_kit_core__WEBPACK_IMPORTED_MODULE_1__.KeyboardCode.Right, _dnd_kit_core__WEBPACK_IMPORTED_MODULE_1__.KeyboardCode.Up, _dnd_kit_core__WEBPACK_IMPORTED_MODULE_1__.KeyboardCode.Left];
const sortableKeyboardCoordinates = (event, _ref) => {
  let {
    context: {
      active,
      collisionRect,
      droppableRects,
      droppableContainers,
      over,
      scrollableAncestors
    }
  } = _ref;

  if (directions.includes(event.code)) {
    event.preventDefault();

    if (!active || !collisionRect) {
      return;
    }

    const filteredContainers = [];
    droppableContainers.getEnabled().forEach(entry => {
      if (!entry || entry != null && entry.disabled) {
        return;
      }

      const rect = droppableRects.get(entry.id);

      if (!rect) {
        return;
      }

      switch (event.code) {
        case _dnd_kit_core__WEBPACK_IMPORTED_MODULE_1__.KeyboardCode.Down:
          if (collisionRect.top < rect.top) {
            filteredContainers.push(entry);
          }

          break;

        case _dnd_kit_core__WEBPACK_IMPORTED_MODULE_1__.KeyboardCode.Up:
          if (collisionRect.top > rect.top) {
            filteredContainers.push(entry);
          }

          break;

        case _dnd_kit_core__WEBPACK_IMPORTED_MODULE_1__.KeyboardCode.Left:
          if (collisionRect.left > rect.left) {
            filteredContainers.push(entry);
          }

          break;

        case _dnd_kit_core__WEBPACK_IMPORTED_MODULE_1__.KeyboardCode.Right:
          if (collisionRect.left < rect.left) {
            filteredContainers.push(entry);
          }

          break;
      }
    });
    const collisions = (0,_dnd_kit_core__WEBPACK_IMPORTED_MODULE_1__.closestCorners)({
      active,
      collisionRect: collisionRect,
      droppableRects,
      droppableContainers: filteredContainers,
      pointerCoordinates: null
    });
    let closestId = (0,_dnd_kit_core__WEBPACK_IMPORTED_MODULE_1__.getFirstCollision)(collisions, 'id');

    if (closestId === (over == null ? void 0 : over.id) && collisions.length > 1) {
      closestId = collisions[1].id;
    }

    if (closestId != null) {
      const activeDroppable = droppableContainers.get(active.id);
      const newDroppable = droppableContainers.get(closestId);
      const newRect = newDroppable ? droppableRects.get(newDroppable.id) : null;
      const newNode = newDroppable == null ? void 0 : newDroppable.node.current;

      if (newNode && newRect && activeDroppable && newDroppable) {
        const newScrollAncestors = (0,_dnd_kit_core__WEBPACK_IMPORTED_MODULE_1__.getScrollableAncestors)(newNode);
        const hasDifferentScrollAncestors = newScrollAncestors.some((element, index) => scrollableAncestors[index] !== element);
        const hasSameContainer = isSameContainer(activeDroppable, newDroppable);
        const isAfterActive = isAfter(activeDroppable, newDroppable);
        const offset = hasDifferentScrollAncestors || !hasSameContainer ? {
          x: 0,
          y: 0
        } : {
          x: isAfterActive ? collisionRect.width - newRect.width : 0,
          y: isAfterActive ? collisionRect.height - newRect.height : 0
        };
        const rectCoordinates = {
          x: newRect.left,
          y: newRect.top
        };
        const newCoordinates = offset.x && offset.y ? rectCoordinates : (0,_dnd_kit_utilities__WEBPACK_IMPORTED_MODULE_2__.subtract)(rectCoordinates, offset);
        return newCoordinates;
      }
    }
  }

  return undefined;
};

function isSameContainer(a, b) {
  if (!hasSortableData(a) || !hasSortableData(b)) {
    return false;
  }

  return a.data.current.sortable.containerId === b.data.current.sortable.containerId;
}

function isAfter(a, b) {
  if (!hasSortableData(a) || !hasSortableData(b)) {
    return false;
  }

  if (!isSameContainer(a, b)) {
    return false;
  }

  return a.data.current.sortable.index < b.data.current.sortable.index;
}


//# sourceMappingURL=sortable.esm.js.map


/***/ }),

/***/ "../bpl-tools/node_modules/@dnd-kit/utilities/dist/utilities.esm.js":
/*!**************************************************************************!*\
  !*** ../bpl-tools/node_modules/@dnd-kit/utilities/dist/utilities.esm.js ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CSS: () => (/* binding */ CSS),
/* harmony export */   add: () => (/* binding */ add),
/* harmony export */   canUseDOM: () => (/* binding */ canUseDOM),
/* harmony export */   findFirstFocusableNode: () => (/* binding */ findFirstFocusableNode),
/* harmony export */   getEventCoordinates: () => (/* binding */ getEventCoordinates),
/* harmony export */   getOwnerDocument: () => (/* binding */ getOwnerDocument),
/* harmony export */   getWindow: () => (/* binding */ getWindow),
/* harmony export */   hasViewportRelativeCoordinates: () => (/* binding */ hasViewportRelativeCoordinates),
/* harmony export */   isDocument: () => (/* binding */ isDocument),
/* harmony export */   isHTMLElement: () => (/* binding */ isHTMLElement),
/* harmony export */   isKeyboardEvent: () => (/* binding */ isKeyboardEvent),
/* harmony export */   isNode: () => (/* binding */ isNode),
/* harmony export */   isSVGElement: () => (/* binding */ isSVGElement),
/* harmony export */   isTouchEvent: () => (/* binding */ isTouchEvent),
/* harmony export */   isWindow: () => (/* binding */ isWindow),
/* harmony export */   subtract: () => (/* binding */ subtract),
/* harmony export */   useCombinedRefs: () => (/* binding */ useCombinedRefs),
/* harmony export */   useEvent: () => (/* binding */ useEvent),
/* harmony export */   useInterval: () => (/* binding */ useInterval),
/* harmony export */   useIsomorphicLayoutEffect: () => (/* binding */ useIsomorphicLayoutEffect),
/* harmony export */   useLatestValue: () => (/* binding */ useLatestValue),
/* harmony export */   useLazyMemo: () => (/* binding */ useLazyMemo),
/* harmony export */   useNodeRef: () => (/* binding */ useNodeRef),
/* harmony export */   usePrevious: () => (/* binding */ usePrevious),
/* harmony export */   useUniqueId: () => (/* binding */ useUniqueId)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);


function useCombinedRefs() {
  for (var _len = arguments.length, refs = new Array(_len), _key = 0; _key < _len; _key++) {
    refs[_key] = arguments[_key];
  }

  return (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => node => {
    refs.forEach(ref => ref(node));
  }, // eslint-disable-next-line react-hooks/exhaustive-deps
  refs);
}

// https://github.com/facebook/react/blob/master/packages/shared/ExecutionEnvironment.js
const canUseDOM = typeof window !== 'undefined' && typeof window.document !== 'undefined' && typeof window.document.createElement !== 'undefined';

function isWindow(element) {
  const elementString = Object.prototype.toString.call(element);
  return elementString === '[object Window]' || // In Electron context the Window object serializes to [object global]
  elementString === '[object global]';
}

function isNode(node) {
  return 'nodeType' in node;
}

function getWindow(target) {
  var _target$ownerDocument, _target$ownerDocument2;

  if (!target) {
    return window;
  }

  if (isWindow(target)) {
    return target;
  }

  if (!isNode(target)) {
    return window;
  }

  return (_target$ownerDocument = (_target$ownerDocument2 = target.ownerDocument) == null ? void 0 : _target$ownerDocument2.defaultView) != null ? _target$ownerDocument : window;
}

function isDocument(node) {
  const {
    Document
  } = getWindow(node);
  return node instanceof Document;
}

function isHTMLElement(node) {
  if (isWindow(node)) {
    return false;
  }

  return node instanceof getWindow(node).HTMLElement;
}

function isSVGElement(node) {
  return node instanceof getWindow(node).SVGElement;
}

function getOwnerDocument(target) {
  if (!target) {
    return document;
  }

  if (isWindow(target)) {
    return target.document;
  }

  if (!isNode(target)) {
    return document;
  }

  if (isDocument(target)) {
    return target;
  }

  if (isHTMLElement(target) || isSVGElement(target)) {
    return target.ownerDocument;
  }

  return document;
}

/**
 * A hook that resolves to useEffect on the server and useLayoutEffect on the client
 * @param callback {function} Callback function that is invoked when the dependencies of the hook change
 */

const useIsomorphicLayoutEffect = canUseDOM ? react__WEBPACK_IMPORTED_MODULE_0__.useLayoutEffect : react__WEBPACK_IMPORTED_MODULE_0__.useEffect;

function useEvent(handler) {
  const handlerRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(handler);
  useIsomorphicLayoutEffect(() => {
    handlerRef.current = handler;
  });
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function () {
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }

    return handlerRef.current == null ? void 0 : handlerRef.current(...args);
  }, []);
}

function useInterval() {
  const intervalRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const set = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)((listener, duration) => {
    intervalRef.current = setInterval(listener, duration);
  }, []);
  const clear = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);
  return [set, clear];
}

function useLatestValue(value, dependencies) {
  if (dependencies === void 0) {
    dependencies = [value];
  }

  const valueRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(value);
  useIsomorphicLayoutEffect(() => {
    if (valueRef.current !== value) {
      valueRef.current = value;
    }
  }, dependencies);
  return valueRef;
}

function useLazyMemo(callback, dependencies) {
  const valueRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)();
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    const newValue = callback(valueRef.current);
    valueRef.current = newValue;
    return newValue;
  }, // eslint-disable-next-line react-hooks/exhaustive-deps
  [...dependencies]);
}

function useNodeRef(onChange) {
  const onChangeHandler = useEvent(onChange);
  const node = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const setNodeRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(element => {
    if (element !== node.current) {
      onChangeHandler == null ? void 0 : onChangeHandler(element, node.current);
    }

    node.current = element;
  }, //eslint-disable-next-line
  []);
  return [node, setNodeRef];
}

function usePrevious(value) {
  const ref = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)();
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    ref.current = value;
  }, [value]);
  return ref.current;
}

let ids = {};
function useUniqueId(prefix, value) {
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    if (value) {
      return value;
    }

    const id = ids[prefix] == null ? 0 : ids[prefix] + 1;
    ids[prefix] = id;
    return prefix + "-" + id;
  }, [prefix, value]);
}

function createAdjustmentFn(modifier) {
  return function (object) {
    for (var _len = arguments.length, adjustments = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
      adjustments[_key - 1] = arguments[_key];
    }

    return adjustments.reduce((accumulator, adjustment) => {
      const entries = Object.entries(adjustment);

      for (const [key, valueAdjustment] of entries) {
        const value = accumulator[key];

        if (value != null) {
          accumulator[key] = value + modifier * valueAdjustment;
        }
      }

      return accumulator;
    }, { ...object
    });
  };
}

const add = /*#__PURE__*/createAdjustmentFn(1);
const subtract = /*#__PURE__*/createAdjustmentFn(-1);

function hasViewportRelativeCoordinates(event) {
  return 'clientX' in event && 'clientY' in event;
}

function isKeyboardEvent(event) {
  if (!event) {
    return false;
  }

  const {
    KeyboardEvent
  } = getWindow(event.target);
  return KeyboardEvent && event instanceof KeyboardEvent;
}

function isTouchEvent(event) {
  if (!event) {
    return false;
  }

  const {
    TouchEvent
  } = getWindow(event.target);
  return TouchEvent && event instanceof TouchEvent;
}

/**
 * Returns the normalized x and y coordinates for mouse and touch events.
 */

function getEventCoordinates(event) {
  if (isTouchEvent(event)) {
    if (event.touches && event.touches.length) {
      const {
        clientX: x,
        clientY: y
      } = event.touches[0];
      return {
        x,
        y
      };
    } else if (event.changedTouches && event.changedTouches.length) {
      const {
        clientX: x,
        clientY: y
      } = event.changedTouches[0];
      return {
        x,
        y
      };
    }
  }

  if (hasViewportRelativeCoordinates(event)) {
    return {
      x: event.clientX,
      y: event.clientY
    };
  }

  return null;
}

const CSS = /*#__PURE__*/Object.freeze({
  Translate: {
    toString(transform) {
      if (!transform) {
        return;
      }

      const {
        x,
        y
      } = transform;
      return "translate3d(" + (x ? Math.round(x) : 0) + "px, " + (y ? Math.round(y) : 0) + "px, 0)";
    }

  },
  Scale: {
    toString(transform) {
      if (!transform) {
        return;
      }

      const {
        scaleX,
        scaleY
      } = transform;
      return "scaleX(" + scaleX + ") scaleY(" + scaleY + ")";
    }

  },
  Transform: {
    toString(transform) {
      if (!transform) {
        return;
      }

      return [CSS.Translate.toString(transform), CSS.Scale.toString(transform)].join(' ');
    }

  },
  Transition: {
    toString(_ref) {
      let {
        property,
        duration,
        easing
      } = _ref;
      return property + " " + duration + "ms " + easing;
    }

  }
});

const SELECTOR = 'a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]';
function findFirstFocusableNode(element) {
  if (element.matches(SELECTOR)) {
    return element;
  }

  return element.querySelector(SELECTOR);
}


//# sourceMappingURL=utilities.esm.js.map


/***/ }),

/***/ "../bpl-tools/node_modules/immer/dist/immer.mjs":
/*!******************************************************!*\
  !*** ../bpl-tools/node_modules/immer/dist/immer.mjs ***!
  \******************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Immer: () => (/* binding */ Immer2),
/* harmony export */   applyPatches: () => (/* binding */ applyPatches),
/* harmony export */   castDraft: () => (/* binding */ castDraft),
/* harmony export */   castImmutable: () => (/* binding */ castImmutable),
/* harmony export */   createDraft: () => (/* binding */ createDraft),
/* harmony export */   current: () => (/* binding */ current),
/* harmony export */   enableArrayMethods: () => (/* binding */ enableArrayMethods),
/* harmony export */   enableMapSet: () => (/* binding */ enableMapSet),
/* harmony export */   enablePatches: () => (/* binding */ enablePatches),
/* harmony export */   finishDraft: () => (/* binding */ finishDraft),
/* harmony export */   freeze: () => (/* binding */ freeze),
/* harmony export */   immerable: () => (/* binding */ DRAFTABLE),
/* harmony export */   isDraft: () => (/* binding */ isDraft),
/* harmony export */   isDraftable: () => (/* binding */ isDraftable),
/* harmony export */   isModified: () => (/* binding */ isModified),
/* harmony export */   nothing: () => (/* binding */ NOTHING),
/* harmony export */   original: () => (/* binding */ original),
/* harmony export */   produce: () => (/* binding */ produce),
/* harmony export */   produceWithPatches: () => (/* binding */ produceWithPatches),
/* harmony export */   setAutoFreeze: () => (/* binding */ setAutoFreeze),
/* harmony export */   setUseStrictIteration: () => (/* binding */ setUseStrictIteration),
/* harmony export */   setUseStrictShallowCopy: () => (/* binding */ setUseStrictShallowCopy)
/* harmony export */ });
// src/utils/env.ts
var NOTHING = Symbol.for("immer-nothing");
var DRAFTABLE = Symbol.for("immer-draftable");
var DRAFT_STATE = Symbol.for("immer-state");

// src/utils/errors.ts
var errors =  true ? [
  // All error codes, starting by 0:
  function(plugin) {
    return `The plugin for '${plugin}' has not been loaded into Immer. To enable the plugin, import and call \`enable${plugin}()\` when initializing your application.`;
  },
  function(thing) {
    return `produce can only be called on things that are draftable: plain objects, arrays, Map, Set or classes that are marked with '[immerable]: true'. Got '${thing}'`;
  },
  "This object has been frozen and should not be mutated",
  function(data) {
    return "Cannot use a proxy that has been revoked. Did you pass an object from inside an immer function to an async process? " + data;
  },
  "An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.",
  "Immer forbids circular references",
  "The first or second argument to `produce` must be a function",
  "The third argument to `produce` must be a function or undefined",
  "First argument to `createDraft` must be a plain object, an array, or an immerable object",
  "First argument to `finishDraft` must be a draft returned by `createDraft`",
  function(thing) {
    return `'current' expects a draft, got: ${thing}`;
  },
  "Object.defineProperty() cannot be used on an Immer draft",
  "Object.setPrototypeOf() cannot be used on an Immer draft",
  "Immer only supports deleting array indices",
  "Immer only supports setting array indices and the 'length' property",
  function(thing) {
    return `'original' expects a draft, got: ${thing}`;
  }
  // Note: if more errors are added, the errorOffset in Patches.ts should be increased
  // See Patches.ts for additional errors
] : 0;
function die(error, ...args) {
  if (true) {
    const e = errors[error];
    const msg = isFunction(e) ? e.apply(null, args) : e;
    throw new Error(`[Immer] ${msg}`);
  }
  throw new Error(
    `[Immer] minified error nr: ${error}. Full error at: https://bit.ly/3cXEKWf`
  );
}

// src/utils/common.ts
var O = Object;
var getPrototypeOf = O.getPrototypeOf;
var CONSTRUCTOR = "constructor";
var PROTOTYPE = "prototype";
var CONFIGURABLE = "configurable";
var ENUMERABLE = "enumerable";
var WRITABLE = "writable";
var VALUE = "value";
var isDraft = (value) => !!value && !!value[DRAFT_STATE];
function isModified(value) {
  if (!isDraft(value))
    return false;
  return value[DRAFT_STATE].modified_;
}
function isDraftable(value) {
  if (!value || typeof value !== "object" && typeof value !== "function")
    return false;
  return isPlainObject(value) || isArray(value) || !!value[DRAFTABLE] || !!value[CONSTRUCTOR]?.[DRAFTABLE] || isMap(value) || isSet(value);
}
var objectCtorString = O[PROTOTYPE][CONSTRUCTOR].toString();
var cachedCtorStrings = /* @__PURE__ */ new WeakMap();
function isPlainObject(value) {
  if (!value || !isObjectish(value))
    return false;
  const proto = getPrototypeOf(value);
  if (proto === null || proto === O[PROTOTYPE])
    return true;
  const Ctor = O.hasOwnProperty.call(proto, CONSTRUCTOR) && proto[CONSTRUCTOR];
  if (Ctor === Object)
    return true;
  if (!isFunction(Ctor))
    return false;
  let ctorString = cachedCtorStrings.get(Ctor);
  if (ctorString === void 0) {
    ctorString = Function.toString.call(Ctor);
    cachedCtorStrings.set(Ctor, ctorString);
  }
  return ctorString === objectCtorString;
}
function original(value) {
  if (!isDraft(value))
    die(15, value);
  return value[DRAFT_STATE].base_;
}
function each(obj, iter, strict = true) {
  const type = getArchtype(obj);
  if (type === 0 /* Object */) {
    const keys = strict ? Reflect.ownKeys(obj) : O.keys(obj);
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      iter(key, obj[key], obj);
    }
  } else if (type === 1 /* Array */) {
    for (let i = 0; i < obj.length; i++)
      iter(i, obj[i], obj);
  } else {
    obj.forEach((entry, index) => iter(index, entry, obj));
  }
}
function getArchtype(thing) {
  const state = thing[DRAFT_STATE];
  return state ? state.type_ : isArray(thing) ? 1 /* Array */ : isMap(thing) ? 2 /* Map */ : isSet(thing) ? 3 /* Set */ : 0 /* Object */;
}
var has = (thing, prop, type = getArchtype(thing)) => type === 2 /* Map */ ? thing.has(prop) : O[PROTOTYPE].hasOwnProperty.call(thing, prop);
var get = (thing, prop, type = getArchtype(thing)) => (
  // @ts-ignore
  type === 2 /* Map */ ? thing.get(prop) : thing[prop]
);
var set = (thing, propOrOldValue, value, type = getArchtype(thing)) => {
  if (type === 2 /* Map */)
    thing.set(propOrOldValue, value);
  else if (type === 3 /* Set */) {
    thing.add(value);
  } else
    thing[propOrOldValue] = value;
};
function is(x, y) {
  if (x === y) {
    return x !== 0 || 1 / x === 1 / y;
  } else {
    return x !== x && y !== y;
  }
}
var isArray = Array.isArray;
var isMap = (target) => target instanceof Map;
var isSet = (target) => target instanceof Set;
var isObjectish = (target) => typeof target === "object";
var isFunction = (target) => typeof target === "function";
var isBoolean = (target) => typeof target === "boolean";
function isArrayIndex(value) {
  const n = +value;
  return Number.isInteger(n) && String(n) === value;
}
var getProxyDraft = (value) => {
  if (!isObjectish(value))
    return null;
  return value?.[DRAFT_STATE];
};
var latest = (state) => state.copy_ || state.base_;
var getValue = (value) => {
  const proxyDraft = getProxyDraft(value);
  return proxyDraft ? getFinalValue(proxyDraft) : value;
};
var getFinalValue = (state) => state.modified_ ? state.copy_ : state.base_;
var arrayValues = Array[PROTOTYPE][Symbol.iterator];
function shallowCopy(base, strict) {
  if (isMap(base)) {
    return new Map(base);
  }
  if (isSet(base)) {
    return new Set(base);
  }
  if (isArray(base)) {
    if (O.isFrozen(base) && O.getPrototypeOf(base) === Array[PROTOTYPE] && base[Symbol.iterator] === arrayValues && (strict !== true || !base.includes(void 0))) {
      return [...base];
    }
    return Array[PROTOTYPE].slice.call(base);
  }
  const isPlain = isPlainObject(base);
  if (strict === true || strict === "class_only" && !isPlain) {
    const descriptors = O.getOwnPropertyDescriptors(base);
    delete descriptors[DRAFT_STATE];
    let keys = Reflect.ownKeys(descriptors);
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      const desc = descriptors[key];
      if (desc[WRITABLE] === false) {
        desc[WRITABLE] = true;
        desc[CONFIGURABLE] = true;
      }
      if (desc.get || desc.set)
        descriptors[key] = {
          [CONFIGURABLE]: true,
          [WRITABLE]: true,
          // could live with !!desc.set as well here...
          [ENUMERABLE]: desc[ENUMERABLE],
          [VALUE]: base[key]
        };
    }
    return O.create(getPrototypeOf(base), descriptors);
  } else {
    const proto = getPrototypeOf(base);
    if (proto !== null && isPlain) {
      return { ...base };
    }
    const obj = O.create(proto);
    return O.assign(obj, base);
  }
}
function freeze(obj, deep = false) {
  if (isFrozen(obj) || isDraft(obj) || !isDraftable(obj))
    return obj;
  if (getArchtype(obj) > 1) {
    O.defineProperties(obj, {
      set: dontMutateMethodOverride,
      add: dontMutateMethodOverride,
      clear: dontMutateMethodOverride,
      delete: dontMutateMethodOverride
    });
  }
  O.freeze(obj);
  if (deep)
    each(obj, freezeChild, false);
  return obj;
}
function freezeChild(_key, value) {
  if (value !== null && (typeof value === "object" || typeof value === "function"))
    freeze(value, true);
}
function dontMutateFrozenCollections() {
  die(2);
}
var dontMutateMethodOverride = {
  [VALUE]: dontMutateFrozenCollections
};
function isFrozen(obj) {
  if (obj === null || !isObjectish(obj))
    return true;
  return O.isFrozen(obj);
}

// src/utils/plugins.ts
var PluginMapSet = "MapSet";
var PluginPatches = "Patches";
var PluginArrayMethods = "ArrayMethods";
var plugins = {};
function getPlugin(pluginKey) {
  const plugin = plugins[pluginKey];
  if (!plugin) {
    die(0, pluginKey);
  }
  return plugin;
}
var isPluginLoaded = (pluginKey) => !!plugins[pluginKey];
function loadPlugin(pluginKey, implementation) {
  if (!plugins[pluginKey])
    plugins[pluginKey] = implementation;
}

// src/core/scope.ts
var currentScope;
var getCurrentScope = () => currentScope;
var createScope = (parent_, immer_) => ({
  drafts_: [],
  parent_,
  immer_,
  // Whenever the modified draft contains a draft from another scope, we
  // need to prevent auto-freezing so the unowned draft can be finalized.
  canAutoFreeze_: true,
  unfinalizedDrafts_: 0,
  handledSet_: void 0,
  processedForPatches_: void 0,
  mapSetPlugin_: isPluginLoaded(PluginMapSet) ? getPlugin(PluginMapSet) : void 0,
  arrayMethodsPlugin_: isPluginLoaded(PluginArrayMethods) ? getPlugin(PluginArrayMethods) : void 0
});
function usePatchesInScope(scope, patchListener) {
  if (patchListener) {
    scope.patchPlugin_ = getPlugin(PluginPatches);
    scope.patches_ = [];
    scope.inversePatches_ = [];
    scope.patchListener_ = patchListener;
  }
}
function revokeScope(scope) {
  leaveScope(scope);
  scope.drafts_.forEach(revokeDraft);
  scope.drafts_ = null;
}
function leaveScope(scope) {
  if (scope === currentScope) {
    currentScope = scope.parent_;
  }
}
var enterScope = (immer2) => currentScope = createScope(currentScope, immer2);
function revokeDraft(state) {
  if (state.type_ === 0 /* Object */ || state.type_ === 1 /* Array */)
    state.revoke_();
  else
    state.revoked_ = true;
}

// src/core/finalize.ts
function processResult(result, scope) {
  scope.unfinalizedDrafts_ = scope.drafts_.length;
  const baseDraft = scope.drafts_[0].draft_;
  const isReplaced = result !== void 0 && result !== baseDraft;
  if (isReplaced) {
    if (baseDraft[DRAFT_STATE].modified_) {
      revokeScope(scope);
      die(4);
    }
    if (isDraftable(result)) {
      result = finalize(scope, result);
    }
    const { patchPlugin_ } = scope;
    if (patchPlugin_) {
      patchPlugin_.generateReplacementPatches_(
        baseDraft[DRAFT_STATE].base_,
        result,
        scope
      );
    }
  } else {
    result = finalize(scope, baseDraft);
  }
  if (shouldAutoFreeze(scope)) {
    freezeDraftCopies(scope);
    freeze(result, true);
  }
  revokeScope(scope);
  if (scope.patches_) {
    scope.patchListener_(scope.patches_, scope.inversePatches_);
  }
  return result !== NOTHING ? result : void 0;
}
function finalize(rootScope, value) {
  if (isFrozen(value))
    return value;
  const state = value[DRAFT_STATE];
  if (!state) {
    return handleValue(value, rootScope);
  }
  if (!isSameScope(state, rootScope)) {
    return value;
  }
  if (!state.modified_) {
    return state.base_;
  }
  if (!state.finalized_) {
    const { callbacks_ } = state;
    if (callbacks_) {
      while (callbacks_.length > 0) {
        const callback = callbacks_.pop();
        callback(rootScope);
      }
    }
    generatePatchesAndFinalize(state, rootScope);
  }
  return state.copy_;
}
var shouldAutoFreeze = (scope) => !scope.parent_ && scope.immer_.autoFreeze_ && scope.canAutoFreeze_;
function freezeDraftCopies(scope) {
  const drafts = scope.drafts_;
  for (let i = drafts.length - 1; i >= 0; i--) {
    const state = drafts[i];
    const { copy_ } = state;
    if (!state.modified_ || !copy_ || isFrozen(copy_))
      continue;
    if (!isFrozen(state.base_) || state.type_ === 3 /* Set */) {
      freeze(copy_, true);
      continue;
    }
    const { assigned_ } = state;
    if (state.type_ === 1 /* Array */ && state.allIndicesReassigned_) {
      if (hasAssignedIndex(assigned_)) {
        freeze(copy_, true);
        continue;
      }
    } else if (assigned_) {
      assigned_.forEach((isAssigned, key) => {
        if (isAssigned && isWalkedByFreeze(state, copy_, key))
          freeze(get(copy_, key, state.type_), true);
      });
    }
    freeze(copy_);
  }
}
function hasAssignedIndex(assigned) {
  for (const [key, isAssigned] of assigned) {
    if (isAssigned && key !== "length")
      return true;
  }
  return false;
}
function isWalkedByFreeze(state, copy, key) {
  switch (state.type_) {
    case 2 /* Map */:
      return true;
    case 1 /* Array */:
      return isArrayIndex2(key);
    default:
      return typeof key === "string" && Object.prototype.propertyIsEnumerable.call(copy, key);
  }
}
function isArrayIndex2(key) {
  const index = +key;
  return index >>> 0 === index && "" + index === "" + key;
}
function markStateFinalized(state) {
  state.finalized_ = true;
  state.scope_.unfinalizedDrafts_--;
}
var isSameScope = (state, rootScope) => state.scope_ === rootScope;
var EMPTY_LOCATIONS_RESULT = [];
function updateDraftInParent(parent, draftValue, finalizedValue, originalKey) {
  const parentCopy = latest(parent);
  const parentType = parent.type_;
  if (originalKey !== void 0) {
    const currentValue = get(parentCopy, originalKey, parentType);
    if (currentValue === draftValue) {
      set(parentCopy, originalKey, finalizedValue, parentType);
      return;
    }
  }
  if (!parent.draftLocations_) {
    const draftLocations = parent.draftLocations_ = /* @__PURE__ */ new Map();
    each(parentCopy, (key, value) => {
      if (isDraft(value)) {
        const keys = draftLocations.get(value) || [];
        keys.push(key);
        draftLocations.set(value, keys);
      }
    });
  }
  const locations = parent.draftLocations_.get(draftValue) ?? EMPTY_LOCATIONS_RESULT;
  for (const location of locations) {
    set(parentCopy, location, finalizedValue, parentType);
  }
}
function registerChildFinalizationCallback(parent, child, key) {
  parent.callbacks_.push(function childCleanup(rootScope) {
    const state = child;
    if (!state || !isSameScope(state, rootScope)) {
      return;
    }
    rootScope.mapSetPlugin_?.fixSetContents(state);
    const finalizedValue = getFinalValue(state);
    updateDraftInParent(parent, state.draft_ ?? state, finalizedValue, key);
    generatePatchesAndFinalize(state, rootScope);
  });
}
function generatePatchesAndFinalize(state, rootScope) {
  const shouldFinalize = state.modified_ && !state.finalized_ && (state.type_ === 3 /* Set */ || state.type_ === 1 /* Array */ && state.allIndicesReassigned_ || (state.assigned_?.size ?? 0) > 0);
  if (shouldFinalize) {
    const { patchPlugin_ } = rootScope;
    if (patchPlugin_) {
      const basePath = patchPlugin_.getPath(state);
      if (basePath) {
        patchPlugin_.generatePatches_(state, basePath, rootScope);
      }
    }
    markStateFinalized(state);
  }
}
function handleCrossReference(target, key, value) {
  const { scope_ } = target;
  if (isDraft(value)) {
    const state = value[DRAFT_STATE];
    if (isSameScope(state, scope_)) {
      state.callbacks_.push(function crossReferenceCleanup() {
        prepareCopy(target);
        const finalizedValue = getFinalValue(state);
        updateDraftInParent(target, value, finalizedValue, key);
      });
    }
  } else if (isDraftable(value)) {
    target.callbacks_.push(function nestedDraftCleanup() {
      const targetCopy = latest(target);
      if (target.type_ === 3 /* Set */) {
        if (targetCopy.has(value)) {
          handleValue(value, scope_);
        }
      } else {
        if (get(targetCopy, key, target.type_) === value) {
          if (scope_.drafts_.length > 1 && (target.assigned_.get(key) ?? false) === true && target.copy_) {
            handleValue(get(target.copy_, key, target.type_), scope_);
          }
        }
      }
    });
  }
}
function handleValue(target, rootScope) {
  if (!rootScope.immer_.autoFreeze_ && rootScope.unfinalizedDrafts_ < 1) {
    return target;
  }
  const handledSet = rootScope.handledSet_ ?? (rootScope.handledSet_ = /* @__PURE__ */ new Set());
  if (isDraft(target) || handledSet.has(target) || !isDraftable(target) || isFrozen(target)) {
    return target;
  }
  handledSet.add(target);
  const targetType = getArchtype(target);
  const entries = targetType === 3 /* Set */ ? new Set(target) : target;
  if (targetType === 3 /* Set */)
    target.clear();
  each(
    entries,
    (key, value) => {
      if (value === null || typeof value !== "object" && typeof value !== "function") {
        if (targetType === 3 /* Set */)
          target.add(value);
      } else if (isDraft(value)) {
        const state = value[DRAFT_STATE];
        if (isSameScope(state, rootScope)) {
          const updatedValue = getFinalValue(state);
          set(target, key, updatedValue, targetType);
          markStateFinalized(state);
        } else if (targetType === 3 /* Set */) {
          target.add(value);
        }
      } else {
        if (isDraftable(value)) {
          handleValue(value, rootScope);
        }
        if (targetType === 3 /* Set */)
          target.add(value);
      }
    },
    rootScope.immer_.shouldUseStrictIteration()
  );
  return target;
}

// src/core/proxy.ts
function createProxyProxy(base, parent) {
  const baseIsArray = isArray(base);
  const state = {
    type_: baseIsArray ? 1 /* Array */ : 0 /* Object */,
    // Track which produce call this is associated with.
    scope_: parent ? parent.scope_ : getCurrentScope(),
    // True for both shallow and deep changes.
    modified_: false,
    // Used during finalization.
    finalized_: false,
    // Track which properties have been assigned (true) or deleted (false).
    // actually instantiated in `prepareCopy()`
    assigned_: void 0,
    // The parent draft state.
    parent_: parent,
    // The base state.
    base_: base,
    // The base proxy.
    draft_: null,
    // set below
    // The base copy with any updated values.
    copy_: null,
    // Called by the `produce` function.
    revoke_: null,
    isManual_: false,
    // `callbacks` actually gets assigned in `createProxy`
    callbacks_: void 0
  };
  let target = state;
  let traps = objectTraps;
  if (baseIsArray) {
    target = [state];
    traps = arrayTraps;
  }
  const { revoke, proxy } = Proxy.revocable(target, traps);
  state.draft_ = proxy;
  state.revoke_ = revoke;
  return [proxy, state];
}
var hasOwn = Object.prototype.hasOwnProperty;
var objectTraps = {
  get(state, prop) {
    if (prop === DRAFT_STATE)
      return state;
    let arrayPlugin = state.scope_.arrayMethodsPlugin_;
    const isArrayWithStringProp = state.type_ === 1 /* Array */ && typeof prop === "string";
    if (isArrayWithStringProp) {
      if (arrayPlugin?.isArrayOperationMethod(prop)) {
        return arrayPlugin.createMethodInterceptor(state, prop);
      }
    }
    const source = latest(state);
    if (!hasOwn.call(source, prop)) {
      return readPropFromProto(state, source, prop);
    }
    const value = source[prop];
    if (state.finalized_ || value === null || typeof value !== "object" && typeof value !== "function" || !isDraftable(value)) {
      return value;
    }
    if (isArrayWithStringProp && state.operationMethod && arrayPlugin?.isMutatingArrayMethod(
      state.operationMethod
    ) && isArrayIndex(prop)) {
      return value;
    }
    if (value === peek(state.base_, prop) || isRelocatedBaseRef(state, prop, value)) {
      prepareCopy(state);
      const childKey = state.type_ === 1 /* Array */ ? +prop : prop;
      const childDraft = createProxy(state.scope_, value, state, childKey);
      return state.copy_[childKey] = childDraft;
    }
    return value;
  },
  has(state, prop) {
    return prop in latest(state);
  },
  ownKeys(state) {
    return Reflect.ownKeys(latest(state));
  },
  set(state, prop, value) {
    const source = latest(state);
    const desc = hasOwn.call(source, prop) ? void 0 : getDescriptorFromProto(source, prop);
    if (desc?.set) {
      desc.set.call(state.draft_, value);
      return true;
    }
    if (!state.modified_) {
      const current2 = peek(latest(state), prop);
      const currentState = current2?.[DRAFT_STATE];
      if (currentState && currentState.base_ === value) {
        state.copy_[prop] = value;
        state.assigned_.delete(prop);
        return true;
      }
      if (is(value, current2) && (value !== void 0 || has(state.base_, prop, state.type_)))
        return true;
      prepareCopy(state);
      markChanged(state);
    }
    if (state.copy_[prop] === value && // special case: handle new props with value 'undefined'
    (value !== void 0 || has(state.copy_, prop, state.type_)) || // special case: NaN
    Number.isNaN(value) && Number.isNaN(state.copy_[prop]))
      return true;
    state.copy_[prop] = value;
    state.assigned_.set(prop, true);
    handleCrossReference(state, prop, value);
    return true;
  },
  deleteProperty(state, prop) {
    prepareCopy(state);
    if (peek(state.base_, prop) !== void 0 || prop in state.base_) {
      state.assigned_.set(prop, false);
      markChanged(state);
    } else {
      state.assigned_.delete(prop);
    }
    if (state.copy_) {
      delete state.copy_[prop];
    }
    return true;
  },
  // Note: We never coerce `desc.value` into an Immer draft, because we can't make
  // the same guarantee in ES5 mode.
  getOwnPropertyDescriptor(state, prop) {
    const owner = latest(state);
    const desc = Reflect.getOwnPropertyDescriptor(owner, prop);
    if (!desc)
      return desc;
    return {
      [WRITABLE]: true,
      [CONFIGURABLE]: state.type_ !== 1 /* Array */ || prop !== "length",
      [ENUMERABLE]: desc[ENUMERABLE],
      [VALUE]: owner[prop]
    };
  },
  defineProperty() {
    die(11);
  },
  getPrototypeOf(state) {
    return getPrototypeOf(state.base_);
  },
  setPrototypeOf() {
    die(12);
  }
};
var arrayTraps = {
  get(state, prop, receiver) {
    return objectTraps.get(state[0], prop, receiver);
  },
  has(state, prop) {
    return prop in latest(state[0]);
  },
  ownKeys(state) {
    return Reflect.ownKeys(latest(state[0]));
  },
  getOwnPropertyDescriptor(state, prop) {
    return objectTraps.getOwnPropertyDescriptor(state[0], prop);
  },
  defineProperty() {
    die(11);
  },
  getPrototypeOf(state) {
    return getPrototypeOf(state[0].base_);
  },
  setPrototypeOf() {
    die(12);
  }
};
arrayTraps.deleteProperty = function(state, prop) {
  if ( true && isNaN(parseInt(prop)))
    die(13);
  return arrayTraps.set.call(this, state, prop, void 0);
};
arrayTraps.set = function(state, prop, value) {
  if ( true && prop !== "length" && isNaN(parseInt(prop)))
    die(14);
  return objectTraps.set.call(this, state[0], prop, value, state[0]);
};
function peek(draft, prop) {
  const state = draft[DRAFT_STATE];
  const source = state ? latest(state) : draft;
  return source[prop];
}
function isRelocatedBaseRef(state, prop, value) {
  if (state.type_ !== 1 /* Array */ || !state.allIndicesReassigned_ || !isDraftable(value) || value[DRAFT_STATE]) {
    return false;
  }
  const arrayState = state;
  return (arrayState.baseRefs_ ?? (arrayState.baseRefs_ = new Set(arrayState.base_))).has(value);
}
function readPropFromProto(state, source, prop) {
  const desc = getDescriptorFromProto(source, prop);
  return desc ? VALUE in desc ? desc[VALUE] : (
    // This is a very special case, if the prop is a getter defined by the
    // prototype, we should invoke it with the draft as context!
    desc.get?.call(state.draft_)
  ) : void 0;
}
function getDescriptorFromProto(source, prop) {
  if (!(prop in source))
    return void 0;
  let proto = getPrototypeOf(source);
  while (proto) {
    const desc = Object.getOwnPropertyDescriptor(proto, prop);
    if (desc)
      return desc;
    proto = getPrototypeOf(proto);
  }
  return void 0;
}
function markChanged(state) {
  if (!state.modified_) {
    state.modified_ = true;
    if (state.parent_) {
      markChanged(state.parent_);
    }
  }
}
function prepareCopy(state) {
  if (!state.copy_) {
    state.assigned_ = /* @__PURE__ */ new Map();
    state.copy_ = shallowCopy(
      state.base_,
      state.scope_.immer_.useStrictShallowCopy_
    );
  }
}

// src/core/immerClass.ts
var Immer2 = class {
  constructor(config) {
    this.autoFreeze_ = true;
    this.useStrictShallowCopy_ = false;
    this.useStrictIteration_ = false;
    /**
     * The `produce` function takes a value and a "recipe function" (whose
     * return value often depends on the base state). The recipe function is
     * free to mutate its first argument however it wants. All mutations are
     * only ever applied to a __copy__ of the base state.
     *
     * Pass only a function to create a "curried producer" which relieves you
     * from passing the recipe function every time.
     *
     * Only plain objects and arrays are made mutable. All other objects are
     * considered uncopyable.
     *
     * Note: This function is __bound__ to its `Immer` instance.
     *
     * @param {any} base - the initial state
     * @param {Function} recipe - function that receives a proxy of the base state as first argument and which can be freely modified
     * @param {Function} patchListener - optional function that will be called with all the patches produced here
     * @returns {any} a new state, or the initial state if nothing was modified
     */
    this.produce = (base, recipe, patchListener) => {
      if (isFunction(base) && !isFunction(recipe)) {
        const defaultBase = recipe;
        recipe = base;
        const self = this;
        return function curriedProduce(base2 = defaultBase, ...args) {
          return self.produce(base2, (draft) => recipe.call(this, draft, ...args));
        };
      }
      if (!isFunction(recipe))
        die(6);
      if (patchListener !== void 0 && !isFunction(patchListener))
        die(7);
      let result;
      if (isDraftable(base)) {
        const scope = enterScope(this);
        const proxy = createProxy(scope, base, void 0);
        let hasError = true;
        try {
          result = recipe(proxy);
          hasError = false;
        } finally {
          if (hasError)
            revokeScope(scope);
          else
            leaveScope(scope);
        }
        usePatchesInScope(scope, patchListener);
        return processResult(result, scope);
      } else if (!base || !isObjectish(base)) {
        result = recipe(base);
        if (result === void 0)
          result = base;
        if (result === NOTHING)
          result = void 0;
        if (this.autoFreeze_)
          freeze(result, true);
        if (patchListener) {
          const p = [];
          const ip = [];
          getPlugin(PluginPatches).generateReplacementPatches_(base, result, {
            patches_: p,
            inversePatches_: ip
          });
          patchListener(p, ip);
        }
        return result;
      } else
        die(1, base);
    };
    this.produceWithPatches = (base, recipe) => {
      if (isFunction(base)) {
        return (state, ...args) => this.produceWithPatches(state, (draft) => base(draft, ...args));
      }
      let patches, inversePatches;
      const result = this.produce(base, recipe, (p, ip) => {
        patches = p;
        inversePatches = ip;
      });
      return [result, patches, inversePatches];
    };
    if (isBoolean(config?.autoFreeze))
      this.setAutoFreeze(config.autoFreeze);
    const strictShallowCopy = config?.useStrictShallowCopy;
    if (isBoolean(strictShallowCopy) || strictShallowCopy === "class_only")
      this.setUseStrictShallowCopy(strictShallowCopy);
    if (isBoolean(config?.useStrictIteration))
      this.setUseStrictIteration(config.useStrictIteration);
  }
  createDraft(base) {
    if (!isDraftable(base))
      die(8);
    if (isDraft(base))
      base = current(base);
    const scope = enterScope(this);
    const proxy = createProxy(scope, base, void 0);
    proxy[DRAFT_STATE].isManual_ = true;
    leaveScope(scope);
    return proxy;
  }
  finishDraft(draft, patchListener) {
    const state = draft && draft[DRAFT_STATE];
    if (!state || !state.isManual_)
      die(9);
    const { scope_: scope } = state;
    usePatchesInScope(scope, patchListener);
    return processResult(void 0, scope);
  }
  /**
   * Pass true to automatically freeze all copies created by Immer.
   *
   * By default, auto-freezing is enabled.
   */
  setAutoFreeze(value) {
    this.autoFreeze_ = value;
  }
  /**
   * Pass true to enable strict shallow copy.
   *
   * By default, immer does not copy the object descriptors such as getter, setter and non-enumrable properties.
   */
  setUseStrictShallowCopy(value) {
    this.useStrictShallowCopy_ = value;
  }
  /**
   * Pass false to use faster iteration that skips symbols and non-enumerable
   * properties.
   *
   * By default, strict iteration is disabled (only enumerable string properties).
   */
  setUseStrictIteration(value) {
    this.useStrictIteration_ = value;
  }
  shouldUseStrictIteration() {
    return this.useStrictIteration_;
  }
  applyPatches(base, patches) {
    let i;
    for (i = patches.length - 1; i >= 0; i--) {
      const patch = patches[i];
      if (patch.path.length === 0 && patch.op === "replace") {
        base = patch.value;
        break;
      }
    }
    if (i > -1) {
      patches = patches.slice(i + 1);
    }
    const applyPatchesImpl = getPlugin(PluginPatches).applyPatches_;
    if (isDraft(base)) {
      return applyPatchesImpl(base, patches);
    }
    return this.produce(
      base,
      (draft) => applyPatchesImpl(draft, patches)
    );
  }
};
function createProxy(rootScope, value, parent, key) {
  const [draft, state] = isMap(value) ? getPlugin(PluginMapSet).proxyMap_(value, parent) : isSet(value) ? getPlugin(PluginMapSet).proxySet_(value, parent) : createProxyProxy(value, parent);
  const scope = parent?.scope_ ?? getCurrentScope();
  scope.drafts_.push(state);
  state.callbacks_ = parent?.callbacks_ ?? [];
  state.key_ = key;
  if (parent && key !== void 0) {
    registerChildFinalizationCallback(parent, state, key);
  } else {
    state.callbacks_.push(function rootDraftCleanup(rootScope2) {
      rootScope2.mapSetPlugin_?.fixSetContents(state);
      const { patchPlugin_ } = rootScope2;
      if (state.modified_ && patchPlugin_) {
        patchPlugin_.generatePatches_(state, [], rootScope2);
      }
    });
  }
  return draft;
}

// src/core/current.ts
function current(value) {
  if (!isDraft(value))
    die(10, value);
  return currentImpl(value);
}
function currentImpl(value) {
  if (!isDraftable(value) || isFrozen(value))
    return value;
  const state = value[DRAFT_STATE];
  let copy;
  let strict = true;
  if (state) {
    if (!state.modified_)
      return state.base_;
    state.finalized_ = true;
    copy = shallowCopy(value, state.scope_.immer_.useStrictShallowCopy_);
    strict = state.scope_.immer_.shouldUseStrictIteration();
  } else {
    copy = shallowCopy(value, true);
  }
  const source = copy;
  const setCopy = isSet(copy);
  if (setCopy)
    copy = /* @__PURE__ */ new Set();
  const base = state && !setCopy ? state.base_ : void 0;
  each(
    source,
    (key, childValue) => {
      if (base !== void 0 && childValue === get(base, key, state.type_))
        return;
      set(copy, key, currentImpl(childValue));
    },
    strict
  );
  if (state) {
    state.finalized_ = false;
  }
  return copy;
}

// src/plugins/patches.ts
function enablePatches() {
  const errorOffset = 16;
  if (true) {
    errors.push(
      'Sets cannot have "replace" patches.',
      function(op) {
        return "Unsupported patch operation: " + op;
      },
      function(path) {
        return "Cannot apply patch, path doesn't resolve: " + path;
      },
      "Patching reserved attributes like __proto__, prototype and constructor is not allowed"
    );
  }
  function getPath(state, path = []) {
    if (state.key_ !== void 0) {
      const parentCopy = state.parent_.copy_ ?? state.parent_.base_;
      const proxyDraft = getProxyDraft(get(parentCopy, state.key_));
      const valueAtKey = get(parentCopy, state.key_);
      if (valueAtKey === void 0) {
        return null;
      }
      if (valueAtKey !== state.draft_ && valueAtKey !== state.copy_) {
        return null;
      }
      if (proxyDraft != null && proxyDraft.base_ !== state.base_) {
        return null;
      }
      const isSet2 = state.parent_.type_ === 3 /* Set */;
      let key;
      if (isSet2) {
        const setParent = state.parent_;
        key = Array.from(setParent.drafts_.keys()).indexOf(state.key_);
      } else {
        key = state.key_;
      }
      if (!(isSet2 && parentCopy.size > key || has(parentCopy, key))) {
        return null;
      }
      if (state.parent_.type_ === 1 /* Array */ && state.parent_.allIndicesReassigned_) {
        return null;
      }
      path.push(key);
    }
    if (state.parent_) {
      return getPath(state.parent_, path);
    }
    path.reverse();
    try {
      resolvePath(state.copy_, path);
    } catch (e) {
      return null;
    }
    return path;
  }
  function resolvePath(base, path) {
    let current2 = base;
    for (let i = 0; i < path.length - 1; i++) {
      const key = path[i];
      current2 = get(current2, key);
      if (!isObjectish(current2) || current2 === null) {
        throw new Error(`Cannot resolve path at '${path.join("/")}'`);
      }
    }
    return current2;
  }
  const REPLACE = "replace";
  const ADD = "add";
  const REMOVE = "remove";
  function generatePatches_(state, basePath, scope) {
    var _a;
    const processed = (_a = state.scope_).processedForPatches_ ?? (_a.processedForPatches_ = /* @__PURE__ */ new Set());
    if (processed.has(state)) {
      return;
    }
    processed.add(state);
    const { patches_, inversePatches_ } = scope;
    switch (state.type_) {
      case 0 /* Object */:
      case 2 /* Map */:
        return generatePatchesFromAssigned(
          state,
          basePath,
          patches_,
          inversePatches_
        );
      case 1 /* Array */:
        return generateArrayPatches(
          state,
          basePath,
          patches_,
          inversePatches_
        );
      case 3 /* Set */:
        return generateSetPatches(
          state,
          basePath,
          patches_,
          inversePatches_
        );
    }
  }
  function generateArrayPatches(state, basePath, patches, inversePatches) {
    let { base_, assigned_ } = state;
    let copy_ = state.copy_;
    if (copy_.length < base_.length) {
      ;
      [base_, copy_] = [copy_, base_];
      [patches, inversePatches] = [inversePatches, patches];
    }
    const allReassigned = state.allIndicesReassigned_ === true;
    for (let i = 0; i < base_.length; i++) {
      const copiedItem = copy_[i];
      const baseItem = base_[i];
      const isAssigned = allReassigned || assigned_?.get(i.toString());
      if (isAssigned && copiedItem !== baseItem) {
        const childState = copiedItem?.[DRAFT_STATE];
        if (childState && childState.modified_) {
          continue;
        }
        const path = basePath.concat([i]);
        patches.push({
          op: REPLACE,
          path,
          // Need to maybe clone it, as it can in fact be the original value
          // due to the base/copy inversion at the start of this function
          value: clonePatchValueIfNeeded(copiedItem)
        });
        inversePatches.push({
          op: REPLACE,
          path,
          value: clonePatchValueIfNeeded(baseItem)
        });
      }
    }
    for (let i = base_.length; i < copy_.length; i++) {
      const path = basePath.concat([i]);
      patches.push({
        op: ADD,
        path,
        // Need to maybe clone it, as it can in fact be the original value
        // due to the base/copy inversion at the start of this function
        value: clonePatchValueIfNeeded(copy_[i])
      });
    }
    for (let i = copy_.length - 1; base_.length <= i; --i) {
      const path = basePath.concat([i]);
      inversePatches.push({
        op: REMOVE,
        path
      });
    }
  }
  function generatePatchesFromAssigned(state, basePath, patches, inversePatches) {
    const { base_, copy_, type_ } = state;
    each(state.assigned_, (key, assignedValue) => {
      const origValue = get(base_, key, type_);
      const value = get(copy_, key, type_);
      const op = !assignedValue ? REMOVE : has(base_, key) ? REPLACE : ADD;
      if (origValue === value && op === REPLACE)
        return;
      const path = basePath.concat(key);
      patches.push(
        op === REMOVE ? { op, path } : { op, path, value: clonePatchValueIfNeeded(value) }
      );
      inversePatches.push(
        op === ADD ? { op: REMOVE, path } : op === REMOVE ? { op: ADD, path, value: clonePatchValueIfNeeded(origValue) } : { op: REPLACE, path, value: clonePatchValueIfNeeded(origValue) }
      );
    });
  }
  function generateSetPatches(state, basePath, patches, inversePatches) {
    let { base_, copy_ } = state;
    let i = 0;
    base_.forEach((value) => {
      if (!copy_.has(value)) {
        const path = basePath.concat([i]);
        patches.push({
          op: REMOVE,
          path,
          value
        });
        inversePatches.unshift({
          op: ADD,
          path,
          value
        });
      }
      i++;
    });
    i = 0;
    copy_.forEach((value) => {
      if (!base_.has(value)) {
        const path = basePath.concat([i]);
        patches.push({
          op: ADD,
          path,
          value
        });
        inversePatches.unshift({
          op: REMOVE,
          path,
          value
        });
      }
      i++;
    });
  }
  function generateReplacementPatches_(baseValue, replacement, scope) {
    const { patches_, inversePatches_ } = scope;
    patches_.push({
      op: REPLACE,
      path: [],
      value: replacement === NOTHING ? void 0 : replacement
    });
    inversePatches_.push({
      op: REPLACE,
      path: [],
      value: baseValue
    });
  }
  function applyPatches_(draft, patches) {
    patches.forEach((patch) => {
      const { path, op } = patch;
      let base = draft;
      for (let i = 0; i < path.length - 1; i++) {
        const parentType = getArchtype(base);
        let p = path[i];
        if (typeof p !== "string" && typeof p !== "number" && typeof p !== "symbol") {
          p = "" + p;
        }
        if ((parentType === 0 /* Object */ || parentType === 1 /* Array */) && (p === "__proto__" || p === CONSTRUCTOR))
          die(errorOffset + 3);
        if (isFunction(base) && p === PROTOTYPE)
          die(errorOffset + 3);
        base = get(base, p);
        if (base === null || !isObjectish(base))
          die(errorOffset + 2, path.join("/"));
      }
      const type = getArchtype(base);
      const value = deepClonePatchValue(patch.value);
      const key = path[path.length - 1];
      switch (op) {
        case REPLACE:
          switch (type) {
            case 2 /* Map */:
              return base.set(key, value);
            case 3 /* Set */:
              die(errorOffset);
            default:
              return base[key] = value;
          }
        case ADD:
          switch (type) {
            case 1 /* Array */:
              return key === "-" ? base.push(value) : base.splice(key, 0, value);
            case 2 /* Map */:
              return base.set(key, value);
            case 3 /* Set */:
              return base.add(value);
            default:
              return base[key] = value;
          }
        case REMOVE:
          switch (type) {
            case 1 /* Array */:
              return base.splice(key, 1);
            case 2 /* Map */:
              return base.delete(key);
            case 3 /* Set */:
              return base.delete(patch.value);
            default:
              return delete base[key];
          }
        default:
          die(errorOffset + 1, op);
      }
    });
    return draft;
  }
  function deepClonePatchValue(obj) {
    if (!isDraftable(obj))
      return obj;
    if (isArray(obj))
      return obj.map(deepClonePatchValue);
    if (isMap(obj))
      return new Map(
        Array.from(obj.entries()).map(([k, v]) => [k, deepClonePatchValue(v)])
      );
    if (isSet(obj))
      return new Set(Array.from(obj).map(deepClonePatchValue));
    const cloned = Object.create(getPrototypeOf(obj));
    for (const key in obj)
      cloned[key] = deepClonePatchValue(obj[key]);
    if (has(obj, DRAFTABLE))
      cloned[DRAFTABLE] = obj[DRAFTABLE];
    return cloned;
  }
  function clonePatchValueIfNeeded(obj) {
    if (isDraft(obj)) {
      return deepClonePatchValue(obj);
    } else
      return obj;
  }
  loadPlugin(PluginPatches, {
    applyPatches_,
    generatePatches_,
    generateReplacementPatches_,
    getPath
  });
}

// src/plugins/mapset.ts
var _globalIterator = globalThis.Iterator;
var hasIteratorFrom = typeof _globalIterator?.from === "function";
function enableMapSet() {
  class DraftMap extends Map {
    constructor(target, parent) {
      super();
      this[DRAFT_STATE] = {
        type_: 2 /* Map */,
        parent_: parent,
        scope_: parent ? parent.scope_ : getCurrentScope(),
        modified_: false,
        finalized_: false,
        copy_: void 0,
        assigned_: void 0,
        base_: target,
        draft_: this,
        isManual_: false,
        revoked_: false,
        callbacks_: []
      };
    }
    get size() {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      return latest(state).size;
    }
    has(key) {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      return latest(state).has(key);
    }
    set(key, value) {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      if (!latest(state).has(key) || latest(state).get(key) !== value) {
        prepareMapCopy(state);
        markChanged(state);
        state.assigned_.set(key, true);
        state.copy_.set(key, value);
        state.assigned_.set(key, true);
        handleCrossReference(state, key, value);
      }
      return this;
    }
    delete(key) {
      if (!this.has(key)) {
        return false;
      }
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      prepareMapCopy(state);
      markChanged(state);
      if (state.base_.has(key)) {
        state.assigned_.set(key, false);
      } else {
        state.assigned_.delete(key);
      }
      state.copy_.delete(key);
      return true;
    }
    clear() {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      if (latest(state).size) {
        prepareMapCopy(state);
        markChanged(state);
        state.assigned_ = /* @__PURE__ */ new Map();
        each(state.base_, (key) => {
          state.assigned_.set(key, false);
        });
        state.copy_.clear();
      }
    }
    forEach(cb, thisArg) {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      prepareMapCopy(state);
      latest(state).forEach((_value, key, _map) => {
        cb.call(thisArg, this.get(key), key, this);
      });
    }
    get(key) {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      const value = latest(state).get(key);
      if (state.finalized_ || !isDraftable(value)) {
        return value;
      }
      if (value !== state.base_.get(key)) {
        return value;
      }
      const draft = createProxy(state.scope_, value, state, key);
      prepareMapCopy(state);
      state.copy_.set(key, draft);
      return draft;
    }
    keys() {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      prepareMapCopy(state);
      return latest(state).keys();
    }
    values() {
      const iterator = this.keys();
      return iteratorFrom({
        next: () => {
          const r = iterator.next();
          if (r.done)
            return r;
          const value = this.get(r.value);
          return {
            done: false,
            value
          };
        }
      });
    }
    entries() {
      const iterator = this.keys();
      return iteratorFrom({
        next: () => {
          const r = iterator.next();
          if (r.done)
            return r;
          const value = this.get(r.value);
          return {
            done: false,
            value: [r.value, value]
          };
        }
      });
    }
    [(DRAFT_STATE, Symbol.iterator)]() {
      return this.entries();
    }
  }
  function iteratorFrom(iterable) {
    if (hasIteratorFrom) {
      return _globalIterator.from(iterable);
    }
    const iterator = {
      ...iterable,
      [Symbol.iterator]: () => iterator
    };
    return iterator;
  }
  function proxyMap_(target, parent) {
    const map = new DraftMap(target, parent);
    return [map, map[DRAFT_STATE]];
  }
  function prepareMapCopy(state) {
    if (!state.copy_) {
      state.assigned_ = /* @__PURE__ */ new Map();
      state.copy_ = new Map(state.base_);
    }
  }
  class DraftSet extends Set {
    constructor(target, parent) {
      super();
      this[DRAFT_STATE] = {
        type_: 3 /* Set */,
        parent_: parent,
        scope_: parent ? parent.scope_ : getCurrentScope(),
        modified_: false,
        finalized_: false,
        copy_: void 0,
        base_: target,
        draft_: this,
        drafts_: /* @__PURE__ */ new Map(),
        revoked_: false,
        isManual_: false,
        assigned_: void 0,
        callbacks_: []
      };
    }
    get size() {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      return latest(state).size;
    }
    has(value) {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      if (!state.copy_) {
        return state.base_.has(value);
      }
      if (state.copy_.has(value))
        return true;
      if (state.drafts_.has(value) && state.copy_.has(state.drafts_.get(value)))
        return true;
      return false;
    }
    add(value) {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      if (!this.has(value)) {
        prepareSetCopy(state);
        markChanged(state);
        state.copy_.add(value);
        handleCrossReference(state, value, value);
      }
      return this;
    }
    delete(value) {
      if (!this.has(value)) {
        return false;
      }
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      prepareSetCopy(state);
      markChanged(state);
      return state.copy_.delete(value) || (state.drafts_.has(value) ? state.copy_.delete(state.drafts_.get(value)) : (
        /* istanbul ignore next */
        false
      ));
    }
    clear() {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      if (latest(state).size) {
        prepareSetCopy(state);
        markChanged(state);
        state.copy_.clear();
      }
    }
    values() {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      prepareSetCopy(state);
      return state.copy_.values();
    }
    entries() {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      prepareSetCopy(state);
      return state.copy_.entries();
    }
    keys() {
      return this.values();
    }
    [(DRAFT_STATE, Symbol.iterator)]() {
      return this.values();
    }
    forEach(cb, thisArg) {
      const iterator = this.values();
      let result = iterator.next();
      while (!result.done) {
        cb.call(thisArg, result.value, result.value, this);
        result = iterator.next();
      }
    }
  }
  function proxySet_(target, parent) {
    const set2 = new DraftSet(target, parent);
    return [set2, set2[DRAFT_STATE]];
  }
  function prepareSetCopy(state) {
    if (!state.copy_) {
      state.copy_ = /* @__PURE__ */ new Set();
      state.base_.forEach((value) => {
        if (isDraftable(value)) {
          const draft = createProxy(state.scope_, value, state, value);
          state.drafts_.set(value, draft);
          state.copy_.add(draft);
        } else {
          state.copy_.add(value);
        }
      });
    }
  }
  function assertUnrevoked(state) {
    if (state.revoked_)
      die(3, JSON.stringify(latest(state)));
  }
  function fixSetContents(target) {
    if (target.type_ === 3 /* Set */ && target.copy_) {
      const copy = new Set(target.copy_);
      target.copy_.clear();
      copy.forEach((value) => {
        target.copy_.add(getValue(value));
      });
    }
  }
  loadPlugin(PluginMapSet, { proxyMap_, proxySet_, fixSetContents });
}

// src/plugins/arrayMethods.ts
function enableArrayMethods() {
  const SHIFTING_METHODS = /* @__PURE__ */ new Set(["shift", "unshift"]);
  const QUEUE_METHODS = /* @__PURE__ */ new Set(["push", "pop"]);
  const RESULT_RETURNING_METHODS = /* @__PURE__ */ new Set([
    ...QUEUE_METHODS,
    ...SHIFTING_METHODS
  ]);
  const REORDERING_METHODS = /* @__PURE__ */ new Set(["reverse", "sort"]);
  const MUTATING_METHODS = /* @__PURE__ */ new Set([
    ...RESULT_RETURNING_METHODS,
    ...REORDERING_METHODS,
    "splice"
  ]);
  const FIND_METHODS = /* @__PURE__ */ new Set(["find", "findLast"]);
  const NON_MUTATING_METHODS = /* @__PURE__ */ new Set([
    "filter",
    "slice",
    "concat",
    "flat",
    ...FIND_METHODS,
    "findIndex",
    "findLastIndex",
    "some",
    "every",
    "indexOf",
    "lastIndexOf",
    "includes",
    "join",
    "toString",
    "toLocaleString"
  ]);
  function isMutatingArrayMethod(method) {
    return MUTATING_METHODS.has(method);
  }
  function isNonMutatingArrayMethod(method) {
    return NON_MUTATING_METHODS.has(method);
  }
  function isArrayOperationMethod(method) {
    return isMutatingArrayMethod(method) || isNonMutatingArrayMethod(method);
  }
  function enterOperation(state, method) {
    state.operationMethod = method;
  }
  function exitOperation(state) {
    state.operationMethod = void 0;
  }
  function executeArrayMethod(state, operation, markLength = true) {
    prepareCopy(state);
    const result = operation();
    markArrayChanged(state, markLength);
    return result;
  }
  function markArrayChanged(state, markLength = true) {
    markChanged(state);
    if (markLength)
      state.assigned_.set("length", true);
  }
  function markAllIndicesReassigned(state) {
    state.allIndicesReassigned_ = true;
  }
  function normalizeSliceIndex(index, length) {
    if (index < 0) {
      return Math.max(length + index, 0);
    }
    return Math.min(index, length);
  }
  function handleInsertedValues(state, startIndex, values) {
    for (let i = 0; i < values.length; i++) {
      const index = "" + (startIndex + i);
      state.assigned_.set(index, true);
      handleCrossReference(state, index, values[i]);
    }
  }
  function handleSimpleOperation(state, method, args) {
    const isInsert = method === "push" || method === "unshift";
    if (isInsert ? args.length === 0 : latest(state).length === 0) {
      return isInsert ? latest(state).length : void 0;
    }
    prepareCopy(state);
    const lengthBefore = state.copy_.length;
    const result = state.copy_[method](...args);
    markArrayChanged(state);
    if (SHIFTING_METHODS.has(method)) {
      markAllIndicesReassigned(state);
    }
    if (method === "push") {
      handleInsertedValues(state, lengthBefore, args);
    } else if (method === "unshift") {
      handleInsertedValues(state, 0, args);
    }
    return RESULT_RETURNING_METHODS.has(method) ? result : state.draft_;
  }
  function handleReorderingOperation(state, method, args) {
    if (latest(state).length <= 1)
      return state.draft_;
    return executeArrayMethod(
      state,
      () => {
        ;
        state.copy_[method](...args);
        markAllIndicesReassigned(state);
        return state.draft_;
      },
      false
    );
  }
  function createMethodInterceptor(state, originalMethod) {
    return function interceptedMethod(...args) {
      const method = originalMethod;
      enterOperation(state, method);
      try {
        if (isMutatingArrayMethod(method)) {
          if (RESULT_RETURNING_METHODS.has(method)) {
            return handleSimpleOperation(state, method, args);
          }
          if (REORDERING_METHODS.has(method)) {
            return handleReorderingOperation(state, method, args);
          }
          if (method === "splice") {
            const insertCount = args.length > 2 ? args.length - 2 : 0;
            if (insertCount === 0) {
              const length = latest(state).length;
              if (args.length === 0 || normalizeSliceIndex(args[0] ?? 0, length) === length || args.length > 1 && !(args[1] >= 1)) {
                return [];
              }
            }
            prepareCopy(state);
            const lengthBefore = state.copy_.length;
            const res = state.copy_.splice(
              ...args
            );
            if (res.length === 0 && insertCount === 0) {
              return res;
            }
            markArrayChanged(state);
            markAllIndicesReassigned(state);
            if (insertCount > 0) {
              const startIndex = normalizeSliceIndex(args[0] ?? 0, lengthBefore);
              handleInsertedValues(state, startIndex, args.slice(2));
            }
            return res;
          }
        } else {
          return handleNonMutatingOperation(state, method, args);
        }
      } finally {
        exitOperation(state);
      }
    };
  }
  function handleNonMutatingOperation(state, method, args) {
    const source = latest(state);
    if (method === "filter") {
      const predicate = args[0];
      const thisArg = args[1];
      const result = [];
      const length = source.length;
      for (let i = 0; i < length; i++) {
        if (predicate.call(thisArg, source[i], i, source)) {
          result.push(state.draft_[i]);
        }
      }
      return result;
    }
    if (FIND_METHODS.has(method)) {
      const predicate = args[0];
      const thisArg = args[1];
      const length = source.length;
      const isForward = method === "find";
      const step = isForward ? 1 : -1;
      const start = isForward ? 0 : length - 1;
      for (let i = start; i >= 0 && i < length; i += step) {
        if (predicate.call(thisArg, source[i], i, source)) {
          return state.draft_[i];
        }
      }
      return void 0;
    }
    if (method === "slice") {
      const rawStart = args[0] ?? 0;
      const rawEnd = args[1] ?? source.length;
      const start = normalizeSliceIndex(rawStart, source.length);
      const end = normalizeSliceIndex(rawEnd, source.length);
      const result = [];
      for (let i = start; i < end; i++) {
        result.push(state.draft_[i]);
      }
      return result;
    }
    return source[method](...args);
  }
  loadPlugin(PluginArrayMethods, {
    createMethodInterceptor,
    isArrayOperationMethod,
    isMutatingArrayMethod
  });
}

// src/immer.ts
var immer = new Immer2();
var produce = immer.produce;
var produceWithPatches = /* @__PURE__ */ immer.produceWithPatches.bind(immer);
var setAutoFreeze = /* @__PURE__ */ immer.setAutoFreeze.bind(immer);
var setUseStrictShallowCopy = /* @__PURE__ */ immer.setUseStrictShallowCopy.bind(immer);
var setUseStrictIteration = /* @__PURE__ */ immer.setUseStrictIteration.bind(immer);
var applyPatches = /* @__PURE__ */ immer.applyPatches.bind(immer);
var createDraft = /* @__PURE__ */ immer.createDraft.bind(immer);
var finishDraft = /* @__PURE__ */ immer.finishDraft.bind(immer);
var castDraft = (value) => value;
var castImmutable = (value) => value;

//# sourceMappingURL=immer.mjs.map

/***/ }),

/***/ "../bpl-tools/node_modules/select-pure/lib/components/Element.js":
/*!***********************************************************************!*\
  !*** ../bpl-tools/node_modules/select-pure/lib/components/Element.js ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, exports) => {



Object.defineProperty(exports, "__esModule", ({
  value: true
}));

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

var allowedAttributes = {
  value: "data-value",
  disabled: "data-disabled",
  "class": "class",
  type: "type"
};

var Element = /*#__PURE__*/function () {
  function Element(element) {
    var attributes = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    var i18n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};

    _classCallCheck(this, Element);

    this._node = element instanceof HTMLElement ? element : document.createElement(element);
    this._config = {
      i18n: i18n
    };

    this._setAttributes(attributes);

    if (attributes.textContent) {
      this._setTextContent(attributes.textContent);
    }

    return this;
  }

  _createClass(Element, [{
    key: "get",
    value: function get() {
      return this._node;
    }
  }, {
    key: "append",
    value: function append(element) {
      this._node.appendChild(element);

      return this;
    }
  }, {
    key: "addClass",
    value: function addClass(className) {
      this._node.classList.add(className);

      return this;
    }
  }, {
    key: "removeClass",
    value: function removeClass(className) {
      this._node.classList.remove(className);

      return this;
    }
  }, {
    key: "toggleClass",
    value: function toggleClass(className) {
      this._node.classList.toggle(className);

      return this;
    }
  }, {
    key: "addEventListener",
    value: function addEventListener(type, callback) {
      this._node.addEventListener(type, callback);

      return this;
    }
  }, {
    key: "removeEventListener",
    value: function removeEventListener(type, callback) {
      this._node.removeEventListener(type, callback);

      return this;
    }
  }, {
    key: "setText",
    value: function setText(text) {
      this._setTextContent(text);

      return this;
    }
  }, {
    key: "getHeight",
    value: function getHeight() {
      return window.getComputedStyle(this._node).height;
    }
  }, {
    key: "setTop",
    value: function setTop(top) {
      this._node.style.top = "".concat(top, "px");
      return this;
    }
  }, {
    key: "focus",
    value: function focus() {
      this._node.focus();

      return this;
    }
  }, {
    key: "_setTextContent",
    value: function _setTextContent(textContent) {
      this._node.textContent = textContent;
    }
  }, {
    key: "_setAttributes",
    value: function _setAttributes(attributes) {
      for (var key in attributes) {
        if (allowedAttributes[key] && attributes[key]) {
          this._setAttribute(allowedAttributes[key], attributes[key]);
        }
      }
    }
  }, {
    key: "_setAttribute",
    value: function _setAttribute(key, value) {
      this._node.setAttribute(key, value);
    }
  }]);

  return Element;
}();

exports["default"] = Element;

/***/ }),

/***/ "../bpl-tools/node_modules/select-pure/lib/index.js":
/*!**********************************************************!*\
  !*** ../bpl-tools/node_modules/select-pure/lib/index.js ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {



Object.defineProperty(exports, "__esModule", ({
  value: true
}));

var _Element = __webpack_require__(/*! ./components/Element */ "../bpl-tools/node_modules/select-pure/lib/components/Element.js");

var _Element2 = _interopRequireDefault(_Element);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }

function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }

function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }

function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && Symbol.iterator in Object(iter)) return Array.from(iter); }

function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }

function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); if (enumerableOnly) symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; }); keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; if (i % 2) { ownKeys(Object(source), true).forEach(function (key) { _defineProperty(target, key, source[key]); }); } else if (Object.getOwnPropertyDescriptors) { Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)); } else { ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

var CLASSES = {
  select: "select-pure__select",
  dropdownShown: "select-pure__select--opened",
  multiselect: "select-pure__select--multiple",
  label: "select-pure__label",
  placeholder: "select-pure__placeholder",
  dropdown: "select-pure__options",
  option: "select-pure__option",
  optionDisabled: "select-pure__option--disabled",
  autocompleteInput: "select-pure__autocomplete",
  selectedLabel: "select-pure__selected-label",
  selectedOption: "select-pure__option--selected",
  placeholderHidden: "select-pure__placeholder--hidden",
  optionHidden: "select-pure__option--hidden"
};

var SelectPure = /*#__PURE__*/function () {
  function SelectPure(element, config) {
    _classCallCheck(this, SelectPure);

    this._config = _objectSpread(_objectSpread({}, config), {}, {
      classNames: _objectSpread(_objectSpread({}, CLASSES), config.classNames),
      disabledOptions: []
    });
    this._state = {
      opened: false
    };
    this._icons = [];
    this._boundHandleClick = this._handleClick.bind(this);
    this._boundUnselectOption = this._unselectOption.bind(this);
    this._boundSortOptions = this._sortOptions.bind(this);
    this._body = new _Element2["default"](document.body);

    this._create(element);

    if (!this._config.value) {
      return;
    }

    this._setValue();
  } // Public API


  _createClass(SelectPure, [{
    key: "value",
    value: function value() {
      return this._config.value;
    }
  }, {
    key: "reset",
    value: function reset() {
      this._config.value = this._config.multiple ? [] : null;

      this._setValue();
    } // Private methods

  }, {
    key: "_create",
    value: function _create(_element) {
      var element = typeof _element === "string" ? document.querySelector(_element) : _element;
      this._parent = new _Element2["default"](element);
      this._select = new _Element2["default"]("div", {
        "class": this._config.classNames.select
      });
      this._label = new _Element2["default"]("span", {
        "class": this._config.classNames.label
      });
      this._optionsWrapper = new _Element2["default"]("div", {
        "class": this._config.classNames.dropdown
      });

      if (this._config.multiple) {
        this._select.addClass(this._config.classNames.multiselect);
      }

      this._options = this._generateOptions();

      this._select.addEventListener("click", this._boundHandleClick);

      this._select.append(this._label.get());

      this._select.append(this._optionsWrapper.get());

      this._parent.append(this._select.get());

      this._placeholder = new _Element2["default"]("span", {
        "class": this._config.classNames.placeholder,
        textContent: this._config.placeholder
      });

      this._select.append(this._placeholder.get());
    }
  }, {
    key: "_generateOptions",
    value: function _generateOptions() {
      var _this = this;

      if (this._config.autocomplete) {
        this._autocomplete = new _Element2["default"]("input", {
          "class": this._config.classNames.autocompleteInput,
          type: "text"
        });

        this._autocomplete.addEventListener("input", this._boundSortOptions);

        this._optionsWrapper.append(this._autocomplete.get());
      }

      return this._config.options.map(function (_option) {
        var option = new _Element2["default"]("div", {
          "class": "".concat(_this._config.classNames.option).concat(_option.disabled ? " " + _this._config.classNames.optionDisabled : ""),
          value: _option.value,
          textContent: _option.label,
          disabled: _option.disabled
        });

        if (_option.disabled) {
          _this._config.disabledOptions.push(String(_option.value));
        }

        _this._optionsWrapper.append(option.get());

        return option;
      });
    }
  }, {
    key: "_handleClick",
    value: function _handleClick(event) {
      event.stopPropagation();

      if (event.target.className === this._config.classNames.autocompleteInput) {
        return;
      }

      if (this._state.opened) {
        var option = this._options.find(function (_option) {
          return _option.get() === event.target;
        });

        if (option) {
          this._setValue(option.get().getAttribute("data-value"), true);
        }

        this._select.removeClass(this._config.classNames.dropdownShown);

        this._body.removeEventListener("click", this._boundHandleClick);

        this._select.addEventListener("click", this._boundHandleClick);

        this._state.opened = false;
        return;
      }

      if (event.target.className === this._config.icon) {
        return;
      }

      this._select.addClass(this._config.classNames.dropdownShown);

      this._body.addEventListener("click", this._boundHandleClick);

      this._select.removeEventListener("click", this._boundHandleClick);

      this._state.opened = true;

      if (this._autocomplete) {
        this._autocomplete.focus();
      }
    }
  }, {
    key: "_setValue",
    value: function _setValue(value, manual, unselected) {
      var _this2 = this;

      if (this._config.disabledOptions.indexOf(value) > -1) {
        return;
      }

      if (value && !unselected) {
        this._config.value = this._config.multiple ? [].concat(_toConsumableArray(this._config.value || []), [value]) : value;
      }

      if (value && unselected) {
        this._config.value = value;
      }

      this._options.forEach(function (_option) {
        _option.removeClass(_this2._config.classNames.selectedOption);
      });

      this._placeholder.removeClass(this._config.classNames.placeholderHidden);

      if (this._config.multiple) {
        var options = this._config.value.map(function (_value) {
          var option = _this2._config.options.find(function (_option) {
            return _option.value === _value;
          });

          var optionNode = _this2._options.find(function (_option) {
            return _option.get().getAttribute("data-value") === option.value.toString();
          });

          optionNode.addClass(_this2._config.classNames.selectedOption);
          return option;
        });

        if (options.length) {
          this._placeholder.addClass(this._config.classNames.placeholderHidden);
        }

        this._selectOptions(options, manual);

        return;
      }

      var option = this._config.value ? this._config.options.find(function (_option) {
        return _option.value.toString() === _this2._config.value;
      }) : this._config.options[0];

      var optionNode = this._options.find(function (_option) {
        return _option.get().getAttribute("data-value") === option.value.toString();
      });

      if (!this._config.value) {
        this._label.setText("");

        return;
      }

      optionNode.addClass(this._config.classNames.selectedOption);

      this._placeholder.addClass(this._config.classNames.placeholderHidden);

      this._selectOption(option, manual);
    }
  }, {
    key: "_selectOption",
    value: function _selectOption(option, manual) {
      this._selectedOption = option;

      this._label.setText(option.label);

      if (this._config.onChange && manual) {
        this._config.onChange(option.value);
      }
    }
  }, {
    key: "_selectOptions",
    value: function _selectOptions(options, manual) {
      var _this3 = this;

      this._label.setText("");

      this._icons = options.map(function (_option) {
        var selectedLabel = new _Element2["default"]("span", {
          "class": _this3._config.classNames.selectedLabel,
          textContent: _option.label
        });
        var icon = new _Element2["default"](_this3._config.inlineIcon ? _this3._config.inlineIcon.cloneNode(true) : "i", {
          "class": _this3._config.icon,
          value: _option.value
        });
        icon.addEventListener("click", _this3._boundUnselectOption);
        selectedLabel.append(icon.get());

        _this3._label.append(selectedLabel.get());

        return icon.get();
      });

      if (manual) {
        // eslint-disable-next-line no-magic-numbers
        this._optionsWrapper.setTop(Number(this._select.getHeight().split("px")[0]) + 5);
      }

      if (this._config.onChange && manual) {
        this._config.onChange(this._config.value);
      }
    }
  }, {
    key: "_unselectOption",
    value: function _unselectOption(event) {
      var newValue = _toConsumableArray(this._config.value);

      var index = newValue.indexOf(event.target.getAttribute("data-value")); // eslint-disable-next-line no-magic-numbers

      if (index !== -1) {
        newValue.splice(index, 1);
      }

      this._setValue(newValue, true, true);
    }
  }, {
    key: "_sortOptions",
    value: function _sortOptions(event) {
      var _this4 = this;

      this._options.forEach(function (_option) {
        if (!_option.get().textContent.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").startsWith(event.target.value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""))) {
          _option.addClass(_this4._config.classNames.optionHidden);

          return;
        }

        _option.removeClass(_this4._config.classNames.optionHidden);
      });
    }
  }]);

  return SelectPure;
}();

exports["default"] = SelectPure;

/***/ }),

/***/ "../bpl-tools/utils/common.js":
/*!************************************!*\
  !*** ../bpl-tools/utils/common.js ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SVGSanitizer: () => (/* binding */ SVGSanitizer),
/* harmony export */   escapeHTML: () => (/* binding */ escapeHTML),
/* harmony export */   isExist: () => (/* binding */ isExist),
/* harmony export */   sanitizeCSSValue: () => (/* binding */ sanitizeCSSValue),
/* harmony export */   sanitizeHTML: () => (/* binding */ sanitizeHTML),
/* harmony export */   sanitizeInput: () => (/* binding */ sanitizeInput),
/* harmony export */   sanitizeSVG: () => (/* binding */ sanitizeSVG),
/* harmony export */   sanitizeURL: () => (/* binding */ sanitizeURL),
/* harmony export */   svgSanitizer: () => (/* binding */ svgSanitizer)
/* harmony export */ });
const isExist = value => {
  if (value === undefined || value === null || value === '') {
    return false;
  }
  if (Array.isArray(value) && value.length === 0) {
    return false;
  }
  if (typeof value === 'object' && Object.keys(value).length === 0) {
    return false;
  }
  if (typeof value === 'string' && value.trim() === '') {
    return false;
  }
  if (typeof value === 'number' && value === 0) {
    return false;
  }
  return true;
};
const escapeHTML = (input = '') => {
  if (!input) {
    return '';
  }

  // Regular expression to match all HTML tags and their attributes
  return input?.replace(/<([a-z][a-z0-9]*)\b([^>]*)>/gi, (match, tagName, attrs) => {
    // List of allowed tags and their attributes
    const allowedTags = ['b', 'strong', 'i', 'em', 'span', 'a', 'br'];
    const allowedAttrs = ['style', 'href', 'target', 'rel', 'class'];

    // If the tag is allowed, keep it, but sanitize its attributes
    if (allowedTags.includes(tagName.toLowerCase())) {
      // Process the tag's attributes
      const sanitizedAttrs = attrs.replace(/([a-z0-9-]+)=["'][^"']*["']/gi, (attrMatch, attrName) => {
        // Only keep allowed attributes
        if (allowedAttrs.includes(attrName.toLowerCase())) {
          return attrMatch; // Keep allowed attributes as they are
        }
        return ''; // Remove any other attributes
      });
      return `<${tagName}${sanitizedAttrs}>`;
    }
    return match?.replace(/</g, '&lt;').replace(/>/g, '&gt;');
  });
};

/**
 * Returns a URL that is safe for href, src or CSS url(), or null.
 * Absolute URLs must use an allowed protocol; relative URLs (#section, ?query, /path, page.html) are kept as written.
 */
const sanitizeURL = (inputUrl, allowedProtocols = ['http:', 'https:', 'mailto:', 'tel:']) => {
  if (typeof inputUrl !== 'string') {
    return null;
  }

  // Browsers ignore tabs/newlines inside URLs (java\nscript:), so drop control characters before checking
  // eslint-disable-next-line no-control-regex
  const value = inputUrl.replace(/[\u0000-\u001F\u007F]/g, '').trim();
  if (!value) {
    return null;
  }
  try {
    // Absolute URL (https://…, javascript:…, mailto:…)
    const url = new URL(value);
    return allowedProtocols.includes(url.protocol) ? url.toString() : null;
  } catch (err) {
    // No scheme, so it resolves against the current page and can't be javascript:, data:, etc.
    return value;
  }
};

/**
 * Returns a value that stays one CSS value: it can't end its declaration (;), its rule ({ }) or the
 * <style> element it is printed in (< >), can't hide characters behind CSS escapes (\) or comment
 * out what follows, and can't make the browser load anything. Control characters become spaces;
 * numbers are kept; a value that would load a resource, and anything that is not a string, becomes ''.
 * Images go through safeCSSUrl() in getCSS.js instead.
 */
const sanitizeCSSValue = value => {
  if ('number' === typeof value) {
    return Number.isFinite(value) ? String(value) : '';
  }
  if ('string' !== typeof value) {
    return '';
  }
  const clean = value
  // eslint-disable-next-line no-control-regex
  .replace(/[\u0000-\u001F\u007F]+/g, ' ').replace(/\/\*|\*\//g, '').replace(/[{}<>;\\]/g, '').trim();
  return /(?:url|image|image-set|cross-fade|element|expression|paint)\s*\(|@import|javascript:/i.test(clean) ? '' : clean;
};

/**
 * Keeps only simple inline markup, for HTML rendered with dangerouslySetInnerHTML.
 *
 * Allowed: b, strong, i, em, span, a and br, with class, target, rel, href (http, https, mailto, tel
 * or relative) and, unless `style: false`, style. Any other element is removed together with its
 * content, and any other attribute (onerror, onclick, src…) is dropped. Links that open a new tab
 * get rel="noopener noreferrer".
 *
 * The input is parsed in an inert DOMParser document, so nothing in it runs or loads while it is
 * cleaned.
 *
 * HTML from another server (api.bplugins.com, api.wordpress.org, the template server) must not go
 * into dangerouslySetInnerHTML at all, even cleaned: render it with <SafeHTML> (Components/SafeHTML),
 * which builds React elements instead.
 */
const sanitizeHTML = (input, {
  style = true
} = {}) => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(String(input !== null && input !== void 0 ? input : ''), 'text/html');
  const allowedTags = ['b', 'strong', 'i', 'em', 'span', 'a', 'br'];
  const allowedAttrs = ['href', 'target', 'rel', 'class', ...(style ? ['style'] : [])];
  doc.body.querySelectorAll('*').forEach(node => {
    // Remove disallowed tags
    if (!allowedTags.includes(node.tagName.toLowerCase())) {
      node.remove();
      return;
    }

    // Loop through attributes and sanitize
    [...node.attributes].forEach(attr => {
      if (!allowedAttrs.includes(attr.name)) {
        node.removeAttribute(attr.name);
        return;
      }
      if (attr.name === 'href') {
        const sanitizeHref = sanitizeURL(attr.value);
        if (sanitizeHref) {
          node.setAttribute('href', sanitizeHref);
        } else {
          node.removeAttribute('href');
        }
      }
    });

    // A new tab must not get a handle on this page (window.opener)
    if ('_blank' === node.getAttribute('target')) {
      const rel = new Set((node.getAttribute('rel') || '').split(/\s+/).filter(Boolean));
      rel.add('noopener');
      rel.add('noreferrer');
      node.setAttribute('rel', [...rel].join(' '));
    }
  });
  return doc.body.innerHTML;
};
const sanitizeInput = input => {
  return input.replace(/[<>]/g, '').replace(/javascript:/gi, '').replace(/on\w+=/gi, '').trim();
};

//-------- Sanitize SVG ----------//
class SVGSanitizer {
  constructor(options = {}) {
    this.defaultOptions = {
      allowedTags: ['svg', 'g', 'path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'text', 'tspan', 'defs', 'clipPath', 'mask', 'linearGradient', 'radialGradient', 'stop', 'style', 'title', 'desc'],
      allowedAttributes: [
      // Core
      'id', 'class', 'style', 'transform', 'xmlns', 'xmlns:xlink', 'version', 'baseProfile', 'xml:space',
      // Geometry
      'd', 'x', 'y', 'width', 'height', 'cx', 'cy', 'r', 'rx', 'ry', 'points', 'x1', 'y1', 'x2', 'y2', 'viewBox', 'preserveAspectRatio', 'overflow',
      // Paint
      'fill', 'fill-opacity', 'fill-rule', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-opacity', 'stroke-dasharray', 'stroke-dashoffset', 'stroke-miterlimit', 'opacity', 'color', 'paint-order', 'vector-effect', 'shape-rendering', 'display', 'visibility',
      // Clipping and masking
      'clip-path', 'clip-rule', 'clipPathUnits', 'mask', 'maskUnits', 'maskContentUnits',
      // Gradients
      'offset', 'stop-color', 'stop-opacity', 'gradientUnits', 'gradientTransform', 'spreadMethod', 'fx', 'fy', 'fr',
      // Text
      'dx', 'dy', 'text-anchor', 'dominant-baseline', 'alignment-baseline', 'font-family', 'font-size', 'font-style', 'font-weight', 'letter-spacing', 'word-spacing', 'textLength', 'lengthAdjust',
      // Accessibility
      'role', 'focusable', 'aria-hidden', 'aria-label', 'aria-labelledby', 'aria-describedby'],
      allowedProtocols: ['http', 'https', 'data'],
      removeScripts: true,
      removeEvents: true,
      removeExternalResources: true,
      sanitizeStyle: true
    };
    this.options = {
      ...this.defaultOptions,
      ...options
    };

    // The markup is parsed as XML, which is case sensitive, but the markup this
    // output is injected into (innerHTML) is not. Names are therefore matched
    // lower-cased, so `onLoad` is caught the same way `onload` is - it would
    // otherwise survive here and turn back into a live handler in the page.
    this.allowedTagSet = new Set(this.options.allowedTags.map(tag => tag.toLowerCase()));
    this.allowedAttributeSet = new Set(this.options.allowedAttributes.map(attr => attr.toLowerCase()));
  }
  sanitize(svgString) {
    if ('string' !== typeof svgString || '' === svgString.trim()) {
      return '';
    }
    const doc = new DOMParser().parseFromString(svgString, 'image/svg+xml');
    const root = doc.documentElement;

    // Malformed markup does not throw: the parser hands back a <parsererror>
    // tree, which would otherwise be serialised straight into the page.
    if (!root || 'svg' !== root.localName.toLowerCase() || doc.getElementsByTagName('parsererror').length) {
      return '';
    }
    this.removeScripts(doc);
    this.sanitizeElements(doc);
    return new XMLSerializer().serializeToString(doc.documentElement);
  }

  // Sanitize from a File object / URL
  async sanitizeFile(file) {
    const response = await fetch(file);
    const svgText = await response.text();
    return this.sanitize(`${svgText}`);
  }
  removeScripts(doc) {
    if (!this.options.removeScripts) {
      return;
    }
    Array.from(doc.querySelectorAll('*')).forEach(element => {
      if (element.localName.toLowerCase().includes('script')) {
        element.remove();
      }
    });
  }
  sanitizeElements(doc) {
    Array.from(doc.querySelectorAll('*')).forEach(element => {
      const tagName = element.localName.toLowerCase();
      if (!this.allowedTagSet.has(tagName)) {
        element.remove();
        return;
      }

      // A <style> element's CSS is never seen by sanitizeAttributes().
      if ('style' === tagName && this.options.sanitizeStyle) {
        element.textContent = this.sanitizeCss(element.textContent);
      }
      this.sanitizeAttributes(element);
    });
  }
  sanitizeAttributes(element) {
    Array.from(element.attributes).forEach(attr => {
      // The case-preserved name: removeAttribute() is case sensitive on an XML
      // document, so removing by a lower-cased name silently does nothing.
      const name = attr.name;
      const lowerName = name.toLowerCase();
      const value = attr.value;
      if (this.options.removeEvents && lowerName.startsWith('on')) {
        element.removeAttribute(name);
        return;
      }
      if (this.options.removeExternalResources && ('href' === lowerName || lowerName.endsWith(':href')) && !this.isAllowedUrl(value)) {
        element.removeAttribute(name);
        return;
      }
      const baseName = lowerName.replace('xlink:', '');
      if (!this.allowedAttributeSet.has(lowerName) && !this.allowedAttributeSet.has(baseName)) {
        element.removeAttribute(name);
        return;
      }

      // url() may only reference a fragment of this same document; anything
      // else - fill, clip-path, mask, style - is an external reference.
      if (this.options.removeExternalResources && this.hasExternalUrl(value)) {
        element.removeAttribute(name);
        return;
      }
      if ('style' === lowerName && this.options.sanitizeStyle) {
        element.setAttribute(name, this.sanitizeCss(value));
      }
    });
  }
  hasExternalUrl(value) {
    if ('string' !== typeof value || !/url\s*\(/i.test(value)) {
      return false;
    }
    return Array.from(value.matchAll(/url\s*\(\s*['"]?([^'")]*)/gi)).some(([, target]) => !target.trim().startsWith('#'));
  }
  isAllowedUrl(url) {
    const value = String(url || '').trim();
    if (value.startsWith('#')) {
      return true;
    }
    if (/^data:/i.test(value)) {
      // Inline images only - never data:text/html and friends.
      return this.options.allowedProtocols.includes('data') && /^data:image\/(png|jpe?g|gif|webp);base64,/i.test(value);
    }
    try {
      return this.options.allowedProtocols.includes(new URL(value).protocol.replace(':', ''));
    } catch {
      return false;
    }
  }
  sanitizeCss(css) {
    return String(css || '').replace(/expression\s*\(/gi, '').replace(/javascript:/gi, '').replace(/behavior\s*:/gi, '').replace(/binding\s*:/gi, '').replace(/@import[^;]*;?/gi, '').replace(/url\s*\(\s*(['"]?)(?!#)[^)]*\)/gi, 'none');
  }
}

// Shared instance: rebuilding the allow lists on every render is wasted work,
// and a render sink can run this hundreds of times on one page. Memoise the
// result at the call site (useMemo on the raw markup) rather than re-sanitizing.
const svgSanitizer = new SVGSanitizer();
const sanitizeSVG = svg => svgSanitizer.sanitize(svg);

/***/ }),

/***/ "../bpl-tools/utils/data.js":
/*!**********************************!*\
  !*** ../bpl-tools/utils/data.js ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   contentColor: () => (/* binding */ contentColor),
/* harmony export */   deskBreakpoint: () => (/* binding */ deskBreakpoint),
/* harmony export */   gradient: () => (/* binding */ gradient),
/* harmony export */   mobileBreakpoint: () => (/* binding */ mobileBreakpoint),
/* harmony export */   primaryColor: () => (/* binding */ primaryColor),
/* harmony export */   primaryColor100: () => (/* binding */ primaryColor100),
/* harmony export */   primaryColor1000: () => (/* binding */ primaryColor1000),
/* harmony export */   primaryColor200: () => (/* binding */ primaryColor200),
/* harmony export */   primaryColor300: () => (/* binding */ primaryColor300),
/* harmony export */   primaryColor400: () => (/* binding */ primaryColor400),
/* harmony export */   primaryColor500: () => (/* binding */ primaryColor500),
/* harmony export */   primaryColor600: () => (/* binding */ primaryColor600),
/* harmony export */   primaryColor700: () => (/* binding */ primaryColor700),
/* harmony export */   primaryColor800: () => (/* binding */ primaryColor800),
/* harmony export */   primaryColor900: () => (/* binding */ primaryColor900),
/* harmony export */   secondaryColor: () => (/* binding */ secondaryColor),
/* harmony export */   tabBreakpoint: () => (/* binding */ tabBreakpoint),
/* harmony export */   titleColor: () => (/* binding */ titleColor)
/* harmony export */ });
const deskBreakpoint = '@media only screen and (min-width: 1025px)';
const tabBreakpoint = '@media only screen and (max-width: 1024px)';
const mobileBreakpoint = '@media only screen and (max-width: 640px)';
const primaryColor = '#146EF5';
const primaryColor100 = '#e7f0fe';
const primaryColor200 = '#b6d2fc';
const primaryColor300 = '#85b4fa';
const primaryColor400 = '#5495f8';
const primaryColor500 = '#2377f6';
const primaryColor600 = '#095edc';
const primaryColor700 = '#0749ab';
const primaryColor800 = '#05347a';
const primaryColor900 = '#031f49';
const primaryColor1000 = '#010a18';
const secondaryColor = '#FF7A00';
const titleColor = '#070127';
const contentColor = '#485781';
const gradient = 'linear-gradient(135deg, #0040E3, #18D4FD)';

/***/ }),

/***/ "../bpl-tools/utils/functions.js":
/*!***************************************!*\
  !*** ../bpl-tools/utils/functions.js ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MimeTypeChecker: () => (/* binding */ MimeTypeChecker),
/* harmony export */   debounce: () => (/* binding */ debounce),
/* harmony export */   getBoxValue: () => (/* binding */ getBoxValue),
/* harmony export */   getImageSizes: () => (/* binding */ getImageSizes),
/* harmony export */   getRandomColor: () => (/* binding */ getRandomColor),
/* harmony export */   randomNumber: () => (/* binding */ randomNumber),
/* harmony export */   tabController: () => (/* binding */ tabController),
/* harmony export */   updateAttributes: () => (/* binding */ updateAttributes),
/* harmony export */   updateData: () => (/* binding */ updateData)
/* harmony export */ });
/* harmony import */ var immer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! immer */ "../bpl-tools/node_modules/immer/dist/immer.mjs");

const getBoxValue = object => Object.values(object).join(' ');
const getImageSizes = (image, imageSizes) => {
  if (!image) return [];
  let options = [];
  const sizes = image.media_details.sizes;
  for (const key in sizes) {
    const imageSize = imageSizes.find(s => s.slug === key);
    if (imageSize) {
      options.push({
        label: imageSize.name,
        value: sizes[key].source_url
      });
    }
  }
  return options;
};
const tabController = () => {
  setTimeout(() => {
    const panelBodies = document.querySelectorAll('.bPlPanelBody:not(.itemPanelBody) > h2 > button');
    panelBodies.forEach(item => {
      item.addEventListener('click', clickEveryItem);
    });
    function clickEveryItem() {
      this.removeEventListener('click', clickEveryItem);
      panelBodies.forEach(item => {
        if (item.getAttribute('aria-expanded') === 'true' && !item.isEqualNode(this)) {
          item.click();
        }
      });
      setTimeout(() => {
        this.addEventListener('click', clickEveryItem);
      }, 500);
    }
  }, 500);
};
const updateData = (attr, value, ...props) => {
  if (props.length === 0) {
    return value;
  }
  const [currentProp, ...remainingProps] = props;
  if (remainingProps.length === 0) {
    return (0,immer__WEBPACK_IMPORTED_MODULE_0__.produce)(attr, draft => {
      if (Array.isArray(draft[currentProp]) && (draft === null || draft === undefined)) {
        draft = {};
      }
      draft[currentProp] = value;
    });
  }
  return (0,immer__WEBPACK_IMPORTED_MODULE_0__.produce)(attr, draft => {
    if (draft === null || draft === undefined) {
      draft = {};
    }
    if (!Object.prototype.hasOwnProperty.call(draft, currentProp)) {
      draft[currentProp] = {};
    }
    draft[currentProp] = updateData(draft[currentProp], value, ...remainingProps);
  });
};
const updateAttributes = (attributes, setAttributes) => {
  return (object, val, ...props) => {
    setAttributes({
      [object]: updateData(attributes[object], val, ...props)
    });
  };
};
const debounce = (fn, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      fn(...args);
    }, delay);
  };
};
const getRandomColor = () => {
  return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
};
const randomNumber = number => parseInt(Math.random() * number);
class MimeTypeChecker {
  // Common MIME types mapping

  static get mimeTypes() {
    return {
      // Images
      'jpg': 'image/jpeg',
      'jpeg': 'image/jpeg',
      'png': 'image/png',
      'gif': 'image/gif',
      'webp': 'image/webp',
      'svg': 'image/svg+xml',
      'bmp': 'image/bmp',
      'ico': 'image/x-icon',
      // Documents
      'pdf': 'application/pdf',
      'doc': 'application/msword',
      'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'xls': 'application/vnd.ms-excel',
      'xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'ppt': 'application/vnd.ms-powerpoint',
      'pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'txt': 'text/plain',
      'csv': 'text/csv',
      // Audio/Video
      'mp3': 'audio/mpeg',
      'wav': 'audio/wav',
      'ogg': 'audio/ogg',
      'mp4': 'video/mp4',
      'webm': 'video/webm',
      'avi': 'video/x-msvideo',
      'mov': 'video/quicktime',
      // Archives
      'zip': 'application/zip',
      'rar': 'application/x-rar-compressed',
      'tar': 'application/x-tar',
      'gz': 'application/gzip',
      // Code
      'js': 'application/javascript',
      'css': 'text/css',
      'html': 'text/html',
      'json': 'application/json',
      'xml': 'application/xml'
    };
  }

  // Check if a file has a valid MIME type (now handles both string and array)
  static isValidMimeType(file, allowedTypes = []) {
    if (!file) return false;
    const fileType = this.getMimeTypeFromFile(file);
    if (!fileType) return false;

    // Convert single string to array for consistent processing
    const typesArray = Array.isArray(allowedTypes) ? allowedTypes : [allowedTypes];
    if (typesArray.length === 0) return true;
    return typesArray.some(allowedType => {
      if (allowedType.includes('*')) {
        // Handle wildcard types like 'image/*'
        const baseType = allowedType.split('/*')[0];
        return fileType.startsWith(baseType);
      }
      return fileType === allowedType;
    });
  }

  // Get MIME type from file extension
  static getMimeTypeFromExtension(filename) {
    if (!filename) return null;
    const extension = filename.split('.').pop().toLowerCase();
    return this.mimeTypes[extension] || null;
  }

  // Get MIME type from File object
  static getMimeTypeFromFile(file) {
    if (file instanceof File || file instanceof Blob) {
      return file.type || this.getMimeTypeFromExtension(file.name);
    }
    return this.getMimeTypeFromExtension(file);
  }

  // Check if file is an image
  static isImage(file) {
    const mimeType = this.getMimeTypeFromFile(file);
    return mimeType ? mimeType.startsWith('image/') : false;
  }

  // Check if file is a video
  static isVideo(file) {
    const mimeType = this.getMimeTypeFromFile(file);
    return mimeType ? mimeType.startsWith('video/') : false;
  }

  // Check if file is an audio file
  static isAudio(file) {
    const mimeType = this.getMimeTypeFromFile(file);
    return mimeType ? mimeType.startsWith('audio/') : false;
  }

  // Check if file is a document
  static isDocument(file) {
    const mimeType = this.getMimeTypeFromFile(file);
    return mimeType ? mimeType.startsWith('application/') || mimeType.startsWith('text/') || mimeType.includes('word') || mimeType.includes('excel') || mimeType.includes('powerpoint') || mimeType.includes('pdf') : false;
  }

  // Validate file against specific MIME types
  // Validate file against specific MIME types (updated to handle string/array)
  static validateFile(file, options = {}) {
    const {
      allowedTypes = [],
      maxSize = Infinity,
      minSize = 0
    } = options;
    const errors = [];

    // Convert allowedTypes to array if it's a string
    const typesArray = Array.isArray(allowedTypes) ? allowedTypes : [allowedTypes];

    // Check MIME type
    if (typesArray.length > 0 && !this.isValidMimeType(file, typesArray)) {
      const allowedTypesString = typesArray.join(', ');
      errors.push(`File type not allowed. Allowed types: ${allowedTypesString}`);
    }

    // Check file size (only if it's a File/Blob object)
    if (file instanceof File || file instanceof Blob) {
      if (file.size > maxSize) {
        errors.push(`File size too large. Maximum size: ${this.formatBytes(maxSize)}`);
      }
      if (file.size < minSize) {
        errors.push(`File size too small. Minimum size: ${this.formatBytes(minSize)}`);
      }
    }
    return {
      isValid: errors.length === 0,
      errors,
      mimeType: this.getMimeTypeFromFile(file),
      size: file instanceof File || file instanceof Blob ? file.size : null
    };
  }

  // Helper to format bytes
  static formatBytes(bytes, decimals = 2) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  }
  static addMimeType(extension, mimeType) {
    const types = this.mimeTypes;
    types[extension.toLowerCase()] = mimeType;
  }

  // Add an instance property that references the static methods
  static get helpers() {
    return {
      validateFile: this.validateFile.bind(this),
      isValidMimeType: this.isValidMimeType.bind(this),
      isImage: this.isImage.bind(this),
      isVideo: this.isVideo.bind(this),
      isAudio: this.isAudio.bind(this),
      isDocument: this.isDocument.bind(this),
      getMimeTypeFromFile: this.getMimeTypeFromFile.bind(this),
      getMimeTypeFromExtension: this.getMimeTypeFromExtension.bind(this),
      addMimeType: this.addMimeType.bind(this)
    };
  }
}

/***/ }),

/***/ "../bpl-tools/utils/getCSS.js":
/*!************************************!*\
  !*** ../bpl-tools/utils/getCSS.js ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getAdvBGCSS: () => (/* binding */ getAdvBGCSS),
/* harmony export */   getBackgroundCSS: () => (/* binding */ getBackgroundCSS),
/* harmony export */   getBorderBoxCSS: () => (/* binding */ getBorderBoxCSS),
/* harmony export */   getBorderCSS: () => (/* binding */ getBorderCSS),
/* harmony export */   getBoxCSS: () => (/* binding */ getBoxCSS),
/* harmony export */   getColorsCSS: () => (/* binding */ getColorsCSS),
/* harmony export */   getGradientCSS: () => (/* binding */ getGradientCSS),
/* harmony export */   getIconCSS: () => (/* binding */ getIconCSS),
/* harmony export */   getMaskCSS: () => (/* binding */ getMaskCSS),
/* harmony export */   getMultiShadowCSS: () => (/* binding */ getMultiShadowCSS),
/* harmony export */   getOverlayCSS: () => (/* binding */ getOverlayCSS),
/* harmony export */   getSeparatorCSS: () => (/* binding */ getSeparatorCSS),
/* harmony export */   getShadowCSS: () => (/* binding */ getShadowCSS),
/* harmony export */   getSpaceCSS: () => (/* binding */ getSpaceCSS),
/* harmony export */   getTransformCSS: () => (/* binding */ getTransformCSS),
/* harmony export */   getTypoCSS: () => (/* binding */ getTypoCSS),
/* harmony export */   isValidCSS: () => (/* binding */ isValidCSS)
/* harmony export */ });
/* harmony import */ var _Components_Mask_assets_shapes_blob_svg__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../Components/Mask/assets/shapes/blob.svg */ "../bpl-tools/Components/Mask/assets/shapes/blob.svg");
/* harmony import */ var _Components_Mask_assets_shapes_circle_svg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Components/Mask/assets/shapes/circle.svg */ "../bpl-tools/Components/Mask/assets/shapes/circle.svg");
/* harmony import */ var _Components_Mask_assets_shapes_flower_svg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Components/Mask/assets/shapes/flower.svg */ "../bpl-tools/Components/Mask/assets/shapes/flower.svg");
/* harmony import */ var _Components_Mask_assets_shapes_hexagon_svg__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../Components/Mask/assets/shapes/hexagon.svg */ "../bpl-tools/Components/Mask/assets/shapes/hexagon.svg");
/* harmony import */ var _Components_Mask_assets_shapes_sketch_svg__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../Components/Mask/assets/shapes/sketch.svg */ "../bpl-tools/Components/Mask/assets/shapes/sketch.svg");
/* harmony import */ var _Components_Mask_assets_shapes_triangle_svg__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../Components/Mask/assets/shapes/triangle.svg */ "../bpl-tools/Components/Mask/assets/shapes/triangle.svg");
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./common */ "../bpl-tools/utils/common.js");
/* harmony import */ var _data__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./data */ "../bpl-tools/utils/data.js");
/* harmony import */ var _googleFonts__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./googleFonts */ "../bpl-tools/utils/googleFonts.js");







const safeCSSUrl = url => {
  const sanitized = (0,_common__WEBPACK_IMPORTED_MODULE_0__.sanitizeURL)(url);
  if (!sanitized) {
    return 'none';
  }
  const cleanUrl = sanitized.replace(/['"()]/g, '');
  return `url('${cleanUrl}')`;
};



// Nothing is printed when the value is empty or the cleaning leaves nothing of it.
const isValidCSS = (p, v) => {
  const value = (0,_common__WEBPACK_IMPORTED_MODULE_0__.isExist)(v) ? (0,_common__WEBPACK_IMPORTED_MODULE_0__.sanitizeCSSValue)(v) : '';
  return '' !== value ? `${p}: ${value};` : '';
};
const getBackgroundCSS = (bg, isSolid = true, isGradient = true, isImage = true) => {
  const {
    type = 'solid',
    color = '',
    gradient = _data__WEBPACK_IMPORTED_MODULE_1__.gradient,
    image = {},
    position = 'center center',
    attachment = '',
    repeat = 'no-repeat',
    size = '',
    overlayColor = ''
  } = bg || {};
  const styles = 'gradient' === type && isGradient ? isValidCSS('background', gradient) : 'image' === type && isImage ? `background: ${safeCSSUrl(image?.url)};
				${isValidCSS('background-color', overlayColor)}
				${isValidCSS('background-position', position)}
				${isValidCSS('background-size', size)}
				${isValidCSS('background-repeat', repeat)}
				${isValidCSS('background-attachment', attachment)}
				${isValidCSS('background-repeat', repeat)}
				background-blend-mode: overlay;` : isSolid && isValidCSS('background', color);
  return styles;
};
const getBorderCSS = border => {
  const {
    width = '',
    style = 'solid',
    color = '',
    side = 'all',
    radius = ''
  } = border || {};
  const borderSideCheck = s => {
    const bSide = side?.toLowerCase();
    return bSide?.includes('all') || bSide?.includes(s);
  };
  const borderCSS = `${(0,_common__WEBPACK_IMPORTED_MODULE_0__.sanitizeCSSValue)(width)} ${(0,_common__WEBPACK_IMPORTED_MODULE_0__.sanitizeCSSValue)(style)} ${(0,_common__WEBPACK_IMPORTED_MODULE_0__.sanitizeCSSValue)(color)}`;
  const styles = `
		${!width || parseInt(width) === 0 ? '' : ['top', 'right', 'bottom', 'left'].map(side => borderSideCheck(side) ? `border-${side}: ${borderCSS};` : '').join('')}
		${isValidCSS('border-radius', radius)}
	`;
  return styles;
};
const getBorderBoxCSS = border => {
  if (!border) return '';
  const generateBorderCSS = borderObj => {
    const {
      color = '#000000',
      style = 'solid',
      width = '0px'
    } = borderObj;
    return `${width} ${style} ${color}`;
  };
  if ('object' === typeof border && !Array.isArray(border)) {
    if (border.hasOwnProperty('top') || border.hasOwnProperty('right') || border.hasOwnProperty('bottom') || border.hasOwnProperty('left')) {
      const sides = ['top', 'right', 'bottom', 'left'];
      return sides.map(side => border[side] ? `border-${side}: ${generateBorderCSS(border[side])};` : '').join(' ').trim();
    } else {
      return isValidCSS('border', generateBorderCSS(border));
    }
  }
  return '';
};
const getColorsCSS = colors => {
  const {
    color = '',
    bgType = 'solid',
    bg = '',
    gradient = _data__WEBPACK_IMPORTED_MODULE_1__.gradient
  } = colors || {};
  const styles = `
		${isValidCSS('color', color)}
		${gradient || bg ? isValidCSS('background', 'gradient' === bgType ? gradient : bg) : ''}
	`;
  return styles;
};
const getIconCSS = (icon, isSize = true, isColor = true) => {
  const {
    fontSize = 16,
    colorType = 'solid',
    color = 'inherit',
    gradient = _data__WEBPACK_IMPORTED_MODULE_1__.gradient
  } = icon || {};
  const colorCSS = 'gradient' === colorType ? `color: transparent; background-image: ${gradient}; -webkit-background-clip: text; background-clip: text;` : isValidCSS('color', color);
  const styles = `
		${!fontSize || !isSize ? '' : isValidCSS('font-size', fontSize ? `${fontSize}px` : '')}
		${isColor ? colorCSS : ''}
	`;
  return styles;
};
const getMultiShadowCSS = (value, type = 'box') => {
  let styles = '';
  value?.map((item, index) => {
    const {
      hOffset = '0px',
      vOffset = '0px',
      blur = '0px',
      spreed = '0px',
      color = '#e7f0fe',
      isInset = false
    } = item || {};
    const inset = isInset ? 'inset' : '';
    const offsetBlur = `${hOffset} ${vOffset} ${blur}`;
    const isComa = index + 1 >= value.length ? '' : ', ';
    styles += 'text' === type ? `${offsetBlur} ${color}${isComa}` : `${offsetBlur} ${spreed} ${color} ${inset}${isComa}`;
  });
  return styles || '';
};
const getSeparatorCSS = separator => {
  const {
    width = '50%',
    height = '2px',
    style = 'solid',
    color = _data__WEBPACK_IMPORTED_MODULE_1__.primaryColor300
  } = separator || {};
  const styles = `
		${isValidCSS('width', width)}
		${0 === parseInt(height) ? '' : `border-top: ${height} ${style} ${color};`}
	`;
  return styles;
};
const getShadowCSS = (shadow, type = 'box') => {
  const {
    hOffset = '0px',
    vOffset = '0px',
    blur = '0px',
    spreed = '0px',
    color = '#7090b0',
    isInset = false
  } = shadow || {};
  const inset = isInset ? 'inset' : '';
  const offsetBlur = `${hOffset} ${vOffset} ${blur}`;
  const styles = 'text' === type ? `${offsetBlur} ${color}` : `${offsetBlur} ${spreed} ${color} ${inset}`;
  return styles || 'none';
};
const getSpaceCSS = space => {
  const {
    side = 2,
    vertical = '0px',
    horizontal = '0px',
    top = '0px',
    right = '0px',
    bottom = '0px',
    left = '0px'
  } = space || {};
  const styles = (2 === side ? [vertical, horizontal] : [top, right, bottom, left]).map(_common__WEBPACK_IMPORTED_MODULE_0__.sanitizeCSSValue).join(' ');
  return styles;
};
const getTypoCSS = (selector, typo, isFamily = true) => {
  const {
    fontFamily = 'Default',
    fontCategory = 'sans-serif',
    fontVariant = 400,
    fontWeight,
    isUploadFont = true,
    fontSize = {
      desktop: null,
      tablet: null,
      mobile: null
    },
    fontStyle,
    textTransform,
    textDecoration,
    lineHeight,
    letterSpace
  } = typo || {};
  const isEmptyFamily = !isFamily || !fontFamily || 'Default' === fontFamily;
  const desktopFontSize = fontSize?.desktop || fontSize;
  const tabletFontSize = fontSize?.tablet || desktopFontSize;
  const mobileFontSize = fontSize?.mobile || tabletFontSize;
  const checkUnit = size => {
    const value = String(size);
    const units = ['px', 'em', 'rem', '%', 'vh', 'vw'];
    if (units.some(unit => value.endsWith(unit))) {
      return value;
    } else if (typeof size === 'number') {
      return `${value}px`;
    }
    return '';
  };
  const styles = `
		${isEmptyFamily ? '' : `font-family: '${(0,_common__WEBPACK_IMPORTED_MODULE_0__.sanitizeCSSValue)(fontFamily).replace(/['"]/g, '')}', ${(0,_common__WEBPACK_IMPORTED_MODULE_0__.sanitizeCSSValue)(fontCategory)};`}
		${isValidCSS('font-weight', fontWeight)}
		${isValidCSS('font-size', checkUnit(desktopFontSize))}
		${isValidCSS('font-style', fontStyle)}
		${isValidCSS('text-transform', textTransform)}
		${isValidCSS('text-decoration', textDecoration)}
		${isValidCSS('line-height', lineHeight)}
		${isValidCSS('letter-spacing', letterSpace)}
	`;

  // Google font link
  const linkQuery = !fontVariant || 400 === fontVariant ? '' : '400i' === fontVariant ? ':ital@1' : fontVariant?.includes('00i') ? `: ital, wght@1, ${fontVariant?.replace('00i', '00')} ` : `: wght@${fontVariant} `;
  const link = isEmptyFamily ? '' : '';
  return {
    // The link sits in an unquoted url(), so it must not contain quotes, parentheses, backslashes or whitespace
    // Only once the plugin has turned Google Fonts on (setGoogleFonts in utils/googleFonts.js): off by default
    googleFontLink: !(0,_googleFonts__WEBPACK_IMPORTED_MODULE_2__.isGoogleFontsOn)() || !isUploadFont || isEmptyFamily ? '' : `@import url(${(0,_common__WEBPACK_IMPORTED_MODULE_0__.sanitizeCSSValue)(link).replace(/[()'"\\\s]/g, '')});`,
    styles: `${selector}{
			${styles}
		}
		${_data__WEBPACK_IMPORTED_MODULE_1__.tabBreakpoint} {
			${selector}{
				${isValidCSS('font-size', checkUnit(tabletFontSize))}
			}
		}
		${_data__WEBPACK_IMPORTED_MODULE_1__.mobileBreakpoint} {
			${selector}{
				${isValidCSS('font-size', checkUnit(mobileFontSize))}
			}
		}`.replace(/\s+/g, ' ').trim()
  };
};
const getBoxCSS = val => {
  if (!val) return '';
  if (typeof val === 'string') return val;
  if (typeof val === 'object' && !Array.isArray(val)) {
    const order = ['top', 'right', 'bottom', 'left'];
    const values = order.map(side => val[side] || '');
    const allEmpty = values.every(value => !value);
    return allEmpty ? '' : order.map(side => val[side] || '0').join(' ');
  }
  return '';
};

// Murad Wahid
const getGradientCSS = gradient => {
  const {
    type = 'linear',
    radialType = 'ellipse',
    colors = [],
    centerPositions = {
      x: 0,
      y: 0
    },
    angel = 0
  } = gradient || {};
  if ((0,_common__WEBPACK_IMPORTED_MODULE_0__.isExist)(gradient)) {
    const gradientColors = colors?.map(({
      color,
      position
    }) => `${color} ${position}%`);
    const liner = `linear-gradient(${angel}deg, ${gradientColors})`;
    const radial = `radial-gradient(${radialType} at ${centerPositions?.x}% ${centerPositions?.y}%,${gradientColors})`;
    return isValidCSS('background', type === 'radial' ? radial : liner);
  }
  return '';
};
const getImagePosition = img => {
  const {
    position = 'center center',
    xPosition = 0,
    yPosition = 0,
    attachment = '',
    repeat = 'no-repeat',
    size = 'cover',
    customSize = '0px'
  } = img || {};
  const cd = v => 'initial' !== v || (0,_common__WEBPACK_IMPORTED_MODULE_0__.isExist)(v);
  return `
		${cd(position) ? `background-position: ${'custom' === position ? `${xPosition} ${yPosition}` : position};` : ''}
		${attachment && cd(attachment) ? `background-attachment: ${attachment};` : ''}
		${cd(repeat) ? `background-repeat: ${repeat};` : ''}
		${cd(size) ? `background-size: ${'custom' === size ? `${customSize} auto` : size};` : ''}
	`;
};
const getImageCSS = (img = {}) => {
  if (img) {
    return {
      desktop: (0,_common__WEBPACK_IMPORTED_MODULE_0__.isExist)(img.url) ? `background-image: ${safeCSSUrl(img.url)}; ${getImagePosition(img?.desktop)}` : '',
      tablet: (0,_common__WEBPACK_IMPORTED_MODULE_0__.isExist)(img.url) ? getImagePosition(img?.tablet) : '',
      mobile: (0,_common__WEBPACK_IMPORTED_MODULE_0__.isExist)(img.url) ? getImagePosition(img?.mobile) : ''
    };
  }
  return '';
};
const getVideoCSS = (video, selector) => {
  const {
    url,
    loop
  } = video || {};
  const parentEl = document.querySelector(selector);
  const el = parentEl?.querySelector('.bPlVideo');
  const videoEl = document.createElement('video');
  videoEl.muted = true;
  videoEl.autoplay = true;
  videoEl.classList.add('bPlVideo');
  if (!el) {
    if (parentEl && url) {
      const sanitizedUrl = (0,_common__WEBPACK_IMPORTED_MODULE_0__.sanitizeURL)(url);
      if (sanitizedUrl) {
        const sourceEl = document.createElement('source');
        sourceEl.src = sanitizedUrl;
        videoEl.appendChild(sourceEl);
        parentEl.appendChild(videoEl);
      }
    }
  }
  videoEl.loop = loop;
  videoEl.play();
  return `${selector} .bPlVideo{
		left: 0;
		min-height: 100%;
		min-width: 100%;
		position: absolute;
		width: -webkit-fill-available;
		top: 0;
		z-index: 0;
	}`;
};
const getAdvBGCSS = (background, selector, isHover = false) => {
  const {
    type = 'color',
    color,
    gradient,
    img,
    video
  } = background || {};
  const bgCSS = type === 'color' ? isValidCSS('background', color) : type === 'gradient' ? getGradientCSS(gradient) : type === 'image' ? getImageCSS(img).desktop : '';
  const tablet = type === 'image' ? getImageCSS(img).tablet : '';
  const mobile = type === 'image' ? getImageCSS(img).mobile : '';
  const sl = isHover ? `${selector}:hover` : selector;
  return `
		${type === 'video' ? getVideoCSS(video, selector) : ''}

		${bgCSS ? `${sl}{
			${bgCSS}
		}` : ''}

		${tablet ? `${_data__WEBPACK_IMPORTED_MODULE_1__.tabBreakpoint} {
			${sl}{
				${tablet}
			}
		}` : ''}

		${mobile ? `${_data__WEBPACK_IMPORTED_MODULE_1__.mobileBreakpoint} {
			${sl}{
				${mobile}
			}
		}` : ''}
	`.replace(/\s+/g, ' ').trim();
};
const getOverlayCSS = (overlay, selector, isHover = false) => {
  const {
    isEnabled,
    colors,
    opacity = 1,
    blend,
    filter = '',
    blur = 0,
    brightness = 100,
    contrast = 100,
    saturation = 100,
    hue = 0,
    position = {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
    },
    zIndex = -1
  } = overlay || {};
  const filterCSSValue = `${100 !== brightness ? `brightness(${brightness}%)` : ''} ${100 !== contrast ? `contrast(${contrast}%)` : ''} ${100 !== saturation ? `saturate(${saturation}%)` : ''} ${0 !== blur ? `blur(${blur}px)` : ''} ${0 !== hue ? `hue-rotate(${hue}deg)` : ''}`;
  const filterCSS = `${filter}: ${filter ? filterCSSValue : ''}; -webkit-${filter}: ${filter ? filterCSSValue : ''};`;
  const sl = isHover ? `${selector}:hover::after` : `${selector}::after`;
  return isEnabled ? `
		${selector}{
			position:relative;
			z-index:1;
		}
		${selector}::after{
			content: '';
			position: absolute;
			top:${(0,_common__WEBPACK_IMPORTED_MODULE_0__.isExist)(position.top) ? position.top : 0};
			right:${(0,_common__WEBPACK_IMPORTED_MODULE_0__.isExist)(position.right) ? position.right : 0};
			bottom:${(0,_common__WEBPACK_IMPORTED_MODULE_0__.isExist)(position.bottom) ? position.bottom : 0};
			left:${(0,_common__WEBPACK_IMPORTED_MODULE_0__.isExist)(position.left) ? position.left : 0};
			z-index:${zIndex};
		}
		${getAdvBGCSS(colors, sl, false)}
		${sl}{
			${isValidCSS('opacity', opacity)}
			${isValidCSS('mix-blend-mode', blend)}
			${filterCSS}
		}
	`.replace(/\s+/g, ' ').trim() : '';
};
const getTransformCSS = (transform, selector, isHover = false) => {
  const generateTransformCSS = (value, device = 'desktop') => {
    if (!(0,_common__WEBPACK_IMPORTED_MODULE_0__.isExist)(value)) return '';
    const {
      skew,
      scale,
      rotate,
      offset,
      flipX,
      flipY
    } = value;
    const {
      threeDRotate
    } = rotate || {};
    const {
      isProportion
    } = scale || {};
    const transforms = [];
    //skew
    if ((0,_common__WEBPACK_IMPORTED_MODULE_0__.isExist)(skew)) {
      if ((0,_common__WEBPACK_IMPORTED_MODULE_0__.isExist)(skew?.[device]?.x)) transforms.push(`skewX(${skew[device].x}deg)`);
      if ((0,_common__WEBPACK_IMPORTED_MODULE_0__.isExist)(skew?.[device]?.y)) transforms.push(`skewY(${skew[device].y}deg)`);
    }
    //scale
    if (isProportion) {
      if ((0,_common__WEBPACK_IMPORTED_MODULE_0__.isExist)(scale?.[device]?.scale)) transforms.push(`scale(${scale[device].scale})`);
    } else {
      if ((0,_common__WEBPACK_IMPORTED_MODULE_0__.isExist)(scale?.[device]?.x)) transforms.push(`scaleX(${scale[device].x})`);
      if ((0,_common__WEBPACK_IMPORTED_MODULE_0__.isExist)(scale?.[device]?.y)) transforms.push(`scaleY(${scale[device].y})`);
    }

    //rotate
    if ((0,_common__WEBPACK_IMPORTED_MODULE_0__.isExist)(rotate)) {
      if ((0,_common__WEBPACK_IMPORTED_MODULE_0__.isExist)(rotate?.[device]?.z)) transforms.push(`rotateZ(${rotate[device].z}deg)`);
      if (threeDRotate) {
        if ((0,_common__WEBPACK_IMPORTED_MODULE_0__.isExist)(rotate?.[device]?.x)) transforms.push(`rotateX(${rotate[device].x}deg)`);
        if ((0,_common__WEBPACK_IMPORTED_MODULE_0__.isExist)(rotate?.[device]?.y)) transforms.push(`rotateY(${rotate[device].y}deg)`);
      }
    }

    //offset
    if ((0,_common__WEBPACK_IMPORTED_MODULE_0__.isExist)(offset)) {
      if ((0,_common__WEBPACK_IMPORTED_MODULE_0__.isExist)(offset?.[device]?.x)) transforms.push(`translateX(${offset[device].x})`);
      if ((0,_common__WEBPACK_IMPORTED_MODULE_0__.isExist)(offset?.[device]?.y)) transforms.push(`translateY(${offset[device].y})`);
    }

    //flip
    if ((0,_common__WEBPACK_IMPORTED_MODULE_0__.isExist)(flipX)) transforms.push(flipX ? 'scaleX(-1)' : '');
    if ((0,_common__WEBPACK_IMPORTED_MODULE_0__.isExist)(flipY)) transforms.push(flipY ? 'scaleY(-1)' : '');
    if (transforms.length === 0) return '';
    return isValidCSS('transform', transforms.join(' '));
  };
  const sl = isHover ? `${selector}:hover` : selector;
  // ${isExist(hover?.transition)?`transition:transform ${hover.transition}ms ease-in-out`:'' }

  return `
		${sl} {
			${generateTransformCSS(transform, 'desktop')}
		}
		${_data__WEBPACK_IMPORTED_MODULE_1__.tabBreakpoint}{
			${sl} {
				${generateTransformCSS(transform, 'tablet')}
			}
		}
		${_data__WEBPACK_IMPORTED_MODULE_1__.mobileBreakpoint}{
			${sl} {
				${generateTransformCSS(transform, 'mobile')}
			}
		}
	`;
};
const getMaskCSS = mask => {
  const {
    isMask = false,
    shape = {
      type: 'circle'
    },
    size = {
      type: 'contain',
      scale: '100%'
    },
    position = {
      type: 'center center',
      x: 50,
      y: 50
    },
    repeat = 'no-repeat'
  } = mask || {};
  const svgShape = [{
    svg: _Components_Mask_assets_shapes_circle_svg__WEBPACK_IMPORTED_MODULE_3__["default"],
    type: 'circle'
  }, {
    svg: _Components_Mask_assets_shapes_flower_svg__WEBPACK_IMPORTED_MODULE_4__["default"],
    type: 'flower'
  }, {
    svg: _Components_Mask_assets_shapes_sketch_svg__WEBPACK_IMPORTED_MODULE_5__["default"],
    type: 'sketch'
  }, {
    svg: _Components_Mask_assets_shapes_triangle_svg__WEBPACK_IMPORTED_MODULE_6__["default"],
    type: 'triangle'
  }, {
    svg: _Components_Mask_assets_shapes_blob_svg__WEBPACK_IMPORTED_MODULE_7__["default"],
    type: 'blob'
  }, {
    svg: _Components_Mask_assets_shapes_hexagon_svg__WEBPACK_IMPORTED_MODULE_8__["default"],
    type: 'hexagon'
  }];
  const getShape = type => svgShape.find(e => e.type === type);
  return isMask ? `-webkit-mask-image: ${shape.type === 'custom' ? safeCSSUrl(shape.url) : `url(${getShape(shape.type).svg})`};
		-webkit-mask-size: ${size.type === 'custom' ? size.scale : size.type};
		${position.type === 'custom' ? `${isValidCSS('-webkit-mask-position-x', position.x)}
			${isValidCSS('-webkit-mask-position-y', position.y)}` : `${isValidCSS('-webkit-mask-position', position.type)}`}
		${size.type !== 'cover' ? `-webkit-mask-repeat: ${repeat};` : ''}` : '';
};

/***/ }),

/***/ "../bpl-tools/utils/googleFonts.js":
/*!*****************************************!*\
  !*** ../bpl-tools/utils/googleFonts.js ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getGoogleFonts: () => (/* binding */ getGoogleFonts),
/* harmony export */   isGoogleFontsOn: () => (/* binding */ isGoogleFontsOn),
/* harmony export */   setGoogleFonts: () => (/* binding */ setGoogleFonts)
/* harmony export */ });
/**
 * Whether this plugin may load Google Fonts. **Off until the plugin turns it on.**
 *
 * While it is off, getTypoCSS() returns an empty googleFontLink, so no request goes to
 * fonts.googleapis.com, and <Typography /> shows a note instead of the "Load Google Font" toggle.
 *
 * Each plugin bundles its own copy of bpl-tools, so the switch belongs to that plugin alone. Turn it
 * on in every bundle that renders block CSS: the editor (Edit.js) and the frontend (view script).
 *
 *   setGoogleFonts({ enabled: Boolean(prefixgooglefonts ?? false), settingsUrl: prefixgooglefontsurl ?? '' });
 *
 * `enabled` should follow a setting an administrator turned on (WordPress.org guideline 7: no
 * request to another server without consent). `settingsUrl` is where that setting is; the
 * Typography note links to it. Leave it '' for users who can't change it.
 *
 * Passing a boolean works too: setGoogleFonts(true).
 */

let state = {
  enabled: false,
  settingsUrl: ''
};
const setGoogleFonts = (value = false) => {
  const {
    enabled = false,
    settingsUrl = ''
  } = 'object' === typeof value && null !== value ? value : {
    enabled: value
  };
  state = {
    enabled: true === enabled,
    settingsUrl: 'string' === typeof settingsUrl ? settingsUrl : ''
  };
};
const getGoogleFonts = () => state;
const isGoogleFontsOn = () => state.enabled;

/***/ }),

/***/ "../bpl-tools/utils/icons.js":
/*!***********************************!*\
  !*** ../bpl-tools/utils/icons.js ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   bookIcon: () => (/* binding */ bookIcon),
/* harmony export */   checkIcon: () => (/* binding */ checkIcon),
/* harmony export */   circleCheckIcon: () => (/* binding */ circleCheckIcon),
/* harmony export */   closeIcon: () => (/* binding */ closeIcon),
/* harmony export */   copyIcon: () => (/* binding */ copyIcon),
/* harmony export */   crownIcon: () => (/* binding */ crownIcon),
/* harmony export */   demoIcon: () => (/* binding */ demoIcon),
/* harmony export */   desktopIcon: () => (/* binding */ desktopIcon),
/* harmony export */   docsIcon: () => (/* binding */ docsIcon),
/* harmony export */   externalIcon: () => (/* binding */ externalIcon),
/* harmony export */   filterIcon: () => (/* binding */ filterIcon),
/* harmony export */   gearIcon: () => (/* binding */ gearIcon),
/* harmony export */   gripIcon: () => (/* binding */ gripIcon),
/* harmony export */   headsetIcon: () => (/* binding */ headsetIcon),
/* harmony export */   heartFillIcon: () => (/* binding */ heartFillIcon),
/* harmony export */   heartIcon: () => (/* binding */ heartIcon),
/* harmony export */   linkIcon: () => (/* binding */ linkIcon),
/* harmony export */   listIcon: () => (/* binding */ listIcon),
/* harmony export */   minusIcon: () => (/* binding */ minusIcon),
/* harmony export */   mobileIcon: () => (/* binding */ mobileIcon),
/* harmony export */   nextIcon: () => (/* binding */ nextIcon),
/* harmony export */   playIcon: () => (/* binding */ playIcon),
/* harmony export */   pluginIcon: () => (/* binding */ pluginIcon),
/* harmony export */   plusIcon: () => (/* binding */ plusIcon),
/* harmony export */   prevIcon: () => (/* binding */ prevIcon),
/* harmony export */   questionIcon: () => (/* binding */ questionIcon),
/* harmony export */   rightArrowIcon: () => (/* binding */ rightArrowIcon),
/* harmony export */   scrollIcon: () => (/* binding */ scrollIcon),
/* harmony export */   searchIcon: () => (/* binding */ searchIcon),
/* harmony export */   starIcon: () => (/* binding */ starIcon),
/* harmony export */   tabletIcon: () => (/* binding */ tabletIcon)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _data__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./data */ "../bpl-tools/utils/data.js");


const desktopIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "https://www.w3.org/2000/svg",
  width: 15,
  height: 15,
  viewBox: "0 0 548.172 548.172"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  fill: _data__WEBPACK_IMPORTED_MODULE_1__.primaryColor,
  d: "M534.75 49.965c-8.945-8.945-19.694-13.422-32.261-13.422H45.681c-12.562 0-23.313 4.477-32.264 13.422C4.471 58.913 0 69.663 0 82.226v310.633c0 12.566 4.471 23.315 13.417 32.265 8.951 8.945 19.702 13.414 32.264 13.414h155.318c0 7.231-1.524 14.661-4.57 22.269-3.044 7.614-6.09 14.273-9.136 19.981-3.042 5.715-4.565 9.897-4.565 12.56 0 4.948 1.807 9.24 5.424 12.847 3.615 3.621 7.898 5.435 12.847 5.435h146.179c4.949 0 9.233-1.813 12.848-5.435 3.62-3.606 5.427-7.898 5.427-12.847 0-2.468-1.526-6.611-4.571-12.415-3.046-5.801-6.092-12.566-9.134-20.267-3.046-7.71-4.569-15.085-4.569-22.128h155.318c12.56 0 23.309-4.469 32.254-13.414 8.949-8.949 13.422-19.698 13.422-32.265V82.226c.003-12.563-4.474-23.313-13.423-32.261zm-23.123 269.803c0 2.475-.903 4.613-2.711 6.424-1.81 1.804-3.952 2.707-6.427 2.707H45.681c-2.473 0-4.615-.903-6.423-2.707-1.807-1.817-2.712-3.949-2.712-6.424V82.226c0-2.475.902-4.615 2.712-6.423 1.809-1.805 3.951-2.712 6.423-2.712h456.815c2.471 0 4.617.904 6.42 2.712 1.808 1.809 2.711 3.949 2.711 6.423v237.542z"
}));
const tabletIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "https://www.w3.org/2000/svg",
  width: 15,
  height: 15,
  viewBox: "0 0 512 512"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  fill: _data__WEBPACK_IMPORTED_MODULE_1__.primaryColor,
  d: "M394.667 0H117.333C87.936 0 64 23.936 64 53.333v405.333C64 488.064 87.936 512 117.333 512h277.333C424.064 512 448 488.064 448 458.667V53.333C448 23.936 424.064 0 394.667 0zM256 480c-11.755 0-21.333-9.579-21.333-21.333s9.579-21.333 21.333-21.333 21.333 9.579 21.333 21.333S267.755 480 256 480zm149.333-64c0 5.888-4.779 10.667-10.667 10.667H117.333c-5.888 0-10.667-4.779-10.667-10.667V53.333c0-5.888 4.779-10.667 10.667-10.667h277.333c5.888 0 10.667 4.779 10.667 10.667V416z"
}));
const mobileIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "https://www.w3.org/2000/svg",
  width: 15,
  height: 15,
  viewBox: "0 0 503.604 503.604"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  fill: _data__WEBPACK_IMPORTED_MODULE_1__.primaryColor,
  d: "M337.324 0H167.192c-28.924 0-53.5 23.584-53.5 52.5v398.664c0 28.916 24.056 52.44 52.98 52.44l170.412-.184c28.92 0 52.58-23.528 52.58-52.448l.248-398.5C389.908 23.452 366.364 0 337.324 0zM227.68 31.476h49.36c4.336 0 7.868 3.52 7.868 7.868 0 4.348-3.532 7.868-7.868 7.868h-49.36a7.865 7.865 0 01-7.868-7.868 7.865 7.865 0 017.868-7.868zm-29.66 2.504c2.916-2.912 8.224-2.952 11.136 0a7.973 7.973 0 012.324 5.588c0 2.048-.864 4.088-2.324 5.548-1.452 1.46-3.504 2.32-5.548 2.32-2.084 0-4.088-.86-5.588-2.32-1.452-1.456-2.28-3.5-2.28-5.548-.004-2.088.828-4.132 2.28-5.588zm52.752 454.028c-12.984 0-23.544-10.568-23.544-23.548 0-12.984 10.56-23.548 23.544-23.548s23.544 10.564 23.544 23.548c0 12.98-10.564 23.548-23.544 23.548zm114.716-63.1H141.232V74.756h224.256v350.152z"
}));
const scrollIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "https://www.w3.org/2000/svg",
  width: 14,
  height: 14,
  viewBox: "0 0 330 330"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M100.606 229.393c-5.857-5.857-15.355-5.857-21.213 0-5.858 5.857-5.858 15.355 0 21.213l75 75A14.954 14.954 0 00165 330a14.95 14.95 0 0010.606-4.394l75-75c5.858-5.857 5.858-15.355 0-21.213-5.857-5.857-15.355-5.857-21.213 0L180 278.787V51.212l49.394 49.394A14.95 14.95 0 00240 105a14.95 14.95 0 0010.606-4.394c5.858-5.857 5.858-15.355 0-21.213l-75-75c-5.857-5.858-15.355-5.858-21.213 0l-75 75c-5.858 5.857-5.858 15.355 0 21.213 5.857 5.857 15.355 5.857 21.213 0L150 51.212v227.574l-49.394-49.393z"
}));
const gearIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: 16,
  height: 16,
  viewBox: "0 0 430.848 430.848"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M286.244,249.537l10.992-45.639c0.035-0.143,0.071-0.285,0.109-0.428c2.909-10.867,11.469-19.426,22.339-22.338 l33.347-8.936c-5.472-6.525-13.678-10.682-22.839-10.682h-9.837c-2.511-7.895-5.7-15.59-9.515-22.957l6.96-6.959 c11.622-11.623,11.622-30.535,0-42.156L296.76,68.4c-5.631-5.629-13.117-8.73-21.079-8.73c-7.961,0-15.447,3.102-21.078,8.732 l-6.96,6.959c-7.369-3.814-15.064-7.004-22.956-9.516V56.01c0-16.436-13.372-29.807-29.808-29.807h-29.758 c-16.436,0-29.808,13.371-29.808,29.807v9.836c-7.893,2.512-15.588,5.701-22.957,9.516l-6.96-6.961 c-5.631-5.629-13.117-8.73-21.078-8.73c-7.961,0-15.447,3.102-21.079,8.732L42.2,89.443c-11.622,11.621-11.622,30.533,0,42.156 l6.959,6.959c-3.815,7.367-7.004,15.063-9.515,22.957h-9.837C13.372,161.516,0,174.887,0,191.324v29.758 c0,16.436,13.372,29.807,29.808,29.807h9.837c2.511,7.895,5.7,15.588,9.515,22.957l-6.96,6.959 c-11.623,11.623-11.623,30.533,0,42.158l21.041,21.039c5.632,5.631,13.118,8.732,21.079,8.732s15.447-3.102,21.077-8.732 l6.96-6.959c7.366,3.815,15.061,7.002,22.957,9.514v9.838c0,16.436,13.372,29.809,29.808,29.809h25.809 c-2.388-5.691-3.644-11.852-3.645-18.209c-0.002-12.572,4.892-24.391,13.781-33.279L286.244,249.537z M180,286.201 c-44.112,0-80-35.887-80-79.998c0-44.113,35.888-80.002,80-80.002s80,35.889,80,80.002C260,250.314,224.112,286.201,180,286.201z"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M425.267,218.734l-0.319-0.32c-0.939-0.941-2.189-1.428-3.541-1.469c-1.326,0-2.598,0.525-3.536,1.465l-21.596,21.596 c-3.304,3.305-7.699,5.125-12.375,5.125c-4.676,0-9.072-1.82-12.379-5.129c-3.307-3.305-5.128-7.701-5.128-12.377 c0.001-4.676,1.821-9.072,5.126-12.377l21.596-21.596c0.939-0.939,1.465-2.213,1.464-3.539c-0.001-1.328-0.53-2.6-1.47-3.537 l-0.314-0.313c-3.605-3.605-8.399-5.592-13.499-5.592c-1.665,0-3.325,0.219-4.936,0.65l-44.348,11.885 c-6.568,1.76-11.741,6.932-13.498,13.496c-0.011,0.041-0.021,0.08-0.031,0.121l-11.817,49.063l-87.667,87.666 c-6.528,6.527-10.122,15.207-10.121,24.44c0.002,9.232,3.598,17.91,10.126,24.439l2.088,2.088 c6.528,6.529,15.209,10.125,24.443,10.125h0c9.231,0,17.909-3.594,24.437-10.121l87.667-87.666l49.061-11.816 c0.041-0.01,0.082-0.022,0.122-0.031c6.563-1.758,11.735-6.928,13.497-13.496l11.883-44.352 C431.959,230.598,430.066,223.535,425.267,218.734z M257.26,368.406c-1.888,1.889-4.399,2.93-7.071,2.93 c-2.671,0-5.183-1.041-7.072-2.932c-1.887-1.885-2.928-4.397-2.928-7.068c-0.001-2.672,1.041-5.185,2.931-7.072 c1.886-1.887,4.398-2.928,7.069-2.928c2.672,0,5.184,1.041,7.072,2.93c1.887,1.885,2.928,4.396,2.928,7.068 C260.189,364.006,259.148,366.518,257.26,368.406z M316.194,305.935L274.82,347.31c-1.416,1.416-3.3,2.197-5.303,2.197 c-2.003,0-3.887-0.781-5.303-2.197c-1.417-1.416-2.197-3.299-2.197-5.303s0.78-3.887,2.197-5.303l41.374-41.375 c1.417-1.418,3.3-2.197,5.303-2.197s3.887,0.779,5.303,2.197c1.417,1.416,2.197,3.299,2.197,5.303S317.611,304.519,316.194,305.935 z"
}));
const bookIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: 30,
  height: 30,
  viewBox: "0 0 448 512"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M96 0C43 0 0 43 0 96V416c0 53 43 96 96 96H384h32c17.7 0 32-14.3 32-32s-14.3-32-32-32V384c17.7 0 32-14.3 32-32V32c0-17.7-14.3-32-32-32H384 96zm0 384H352v64H96c-17.7 0-32-14.3-32-32s14.3-32 32-32zm32-240c0-8.8 7.2-16 16-16H336c8.8 0 16 7.2 16 16s-7.2 16-16 16H144c-8.8 0-16-7.2-16-16zm16 48H336c8.8 0 16 7.2 16 16s-7.2 16-16 16H144c-8.8 0-16-7.2-16-16s7.2-16 16-16z"
}));
const headsetIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: 30,
  height: 30,
  viewBox: "0 0 512 512"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M256 48C141.1 48 48 141.1 48 256v40c0 13.3-10.7 24-24 24s-24-10.7-24-24V256C0 114.6 114.6 0 256 0S512 114.6 512 256V400.1c0 48.6-39.4 88-88.1 88L313.6 488c-8.3 14.3-23.8 24-41.6 24H240c-26.5 0-48-21.5-48-48s21.5-48 48-48h32c17.8 0 33.3 9.7 41.6 24l110.4 .1c22.1 0 40-17.9 40-40V256c0-114.9-93.1-208-208-208zM144 208h16c17.7 0 32 14.3 32 32V352c0 17.7-14.3 32-32 32H144c-35.3 0-64-28.7-64-64V272c0-35.3 28.7-64 64-64zm224 0c35.3 0 64 28.7 64 64v48c0 35.3-28.7 64-64 64H352c-17.7 0-32-14.3-32-32V240c0-17.7 14.3-32 32-32h16z"
}));
const starIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: 30,
  height: 30,
  viewBox: "0 0 576 512"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"
}));
const rightArrowIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: 30,
  height: 30,
  viewBox: "0 0 448 512"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z"
}));
const copyIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: 18,
  height: 18,
  viewBox: "0 0 448 512"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M384 336H192c-8.8 0-16-7.2-16-16V64c0-8.8 7.2-16 16-16l140.1 0L400 115.9V320c0 8.8-7.2 16-16 16zM192 384H384c35.3 0 64-28.7 64-64V115.9c0-12.7-5.1-24.9-14.1-33.9L366.1 14.1c-9-9-21.2-14.1-33.9-14.1H192c-35.3 0-64 28.7-64 64V320c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64V448c0 35.3 28.7 64 64 64H256c35.3 0 64-28.7 64-64V416H272v32c0 8.8-7.2 16-16 16H64c-8.8 0-16-7.2-16-16V192c0-8.8 7.2-16 16-16H96V128H64z"
}));
const closeIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 -960 960 960"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M480-424 284-228q-11 11-28 11t-28-11q-11-11-11-28t11-28l196-196-196-196q-11-11-11-28t11-28q11-11 28-11t28 11l196 196 196-196q11-11 28-11t28 11q11 11 11 28t-11 28L536-480l196 196q11 11 11 28t-11 28q-11 11-28 11t-28-11L480-424Z"
}));
const gripIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  fill: "currentColor",
  viewBox: "0 0 320 512",
  width: 16,
  height: 16
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M40 352l48 0c22.1 0 40 17.9 40 40l0 48c0 22.1-17.9 40-40 40l-48 0c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40zm192 0l48 0c22.1 0 40 17.9 40 40l0 48c0 22.1-17.9 40-40 40l-48 0c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40zM40 320c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40l48 0c22.1 0 40 17.9 40 40l0 48c0 22.1-17.9 40-40 40l-48 0zM232 192l48 0c22.1 0 40 17.9 40 40l0 48c0 22.1-17.9 40-40 40l-48 0c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40zM40 160c-22.1 0-40-17.9-40-40L0 72C0 49.9 17.9 32 40 32l48 0c22.1 0 40 17.9 40 40l0 48c0 22.1-17.9 40-40 40l-48 0zM232 32l48 0c22.1 0 40 17.9 40 40l0 48c0 22.1-17.9 40-40 40l-48 0c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40z"
}));
const listIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  stroke: "currentColor",
  fill: "currentColor",
  strokeWidth: "0",
  viewBox: "0 0 512 512",
  height: "1em",
  width: "1em",
  xmlns: "http://www.w3.org/2000/svg"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M80 368H16a16 16 0 0 0-16 16v64a16 16 0 0 0 16 16h64a16 16 0 0 0 16-16v-64a16 16 0 0 0-16-16zm0-320H16A16 16 0 0 0 0 64v64a16 16 0 0 0 16 16h64a16 16 0 0 0 16-16V64a16 16 0 0 0-16-16zm0 160H16a16 16 0 0 0-16 16v64a16 16 0 0 0 16 16h64a16 16 0 0 0 16-16v-64a16 16 0 0 0-16-16zm416 176H176a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h320a16 16 0 0 0 16-16v-32a16 16 0 0 0-16-16zm0-320H176a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h320a16 16 0 0 0 16-16V80a16 16 0 0 0-16-16zm0 160H176a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h320a16 16 0 0 0 16-16v-32a16 16 0 0 0-16-16z"
}));
const minusIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320z"
}));
const plusIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"
}));
const prevIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 320 512"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M41.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.3 256 246.6 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160z"
}));
const nextIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 320 512"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M278.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L210.7 256 73.4 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160z"
}));
const checkIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  className: "check",
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 -960 960 960"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m382-354 339-339q12-12 28-12t28 12q12 12 12 28.5T777-636L410-268q-12 12-28 12t-28-12L182-440q-12-12-11.5-28.5T183-497q12-12 28.5-12t28.5 12l142 143Z"
}));
const circleCheckIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M320 576C178.6 576 64 461.4 64 320C64 178.6 178.6 64 320 64C461.4 64 576 178.6 576 320C576 461.4 461.4 576 320 576zM438 209.7C427.3 201.9 412.3 204.3 404.5 215L285.1 379.2L233 327.1C223.6 317.7 208.4 317.7 199.1 327.1C189.8 336.5 189.7 351.7 199.1 361L271.1 433C276.1 438 282.9 440.5 289.9 440C296.9 439.5 303.3 435.9 307.4 430.2L443.3 243.2C451.1 232.5 448.7 217.5 438 209.7z"
}));
const searchIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  width: "18px",
  height: "18px"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M10 2a8 8 0 105.29 13.71l5 5a1 1 0 001.42-1.42l-5-5A8 8 0 0010 2zm0 2a6 6 0 110 12 6 6 0 010-12z"
}));
const demoIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  width: 25,
  height: 25,
  viewBox: "0 0 14 14",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M4.66667 12.25H11.9C11.9928 12.25 12.0818 12.2131 12.1475 12.1475C12.2131 12.0818 12.25 11.9928 12.25 11.9V2.1C12.25 2.00717 12.2131 1.91815 12.1475 1.85251C12.0818 1.78687 11.9928 1.75 11.9 1.75H2.1C2.00717 1.75 1.91815 1.78687 1.85251 1.85251C1.78687 1.91815 1.75 2.00717 1.75 2.1V9.33333M5.83333 3.5H10.5M3.5 3.5H4.08333M2.04167 11.9583L7 7M7 7V9.33333M7 7H4.66667",
  stroke: "#6A72A5",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}));
const docsIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  width: 25,
  height: 25,
  viewBox: "0 0 14 14",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M11.6667 6.99999V3.35357C11.6667 3.30753 11.6577 3.26193 11.6401 3.21939C11.6225 3.17684 11.5966 3.1382 11.564 3.10566L9.72771 1.26932C9.66213 1.20367 9.57317 1.16674 9.48037 1.16666H2.68337C2.59055 1.16666 2.50152 1.20353 2.43589 1.26917C2.37025 1.33481 2.33337 1.42383 2.33337 1.51666V12.4833C2.33337 12.5761 2.37025 12.6652 2.43589 12.7308C2.50152 12.7964 2.59055 12.8333 2.68337 12.8333H6.41671M4.66671 5.83332H9.33337M4.66671 3.49999H7.00004M4.66671 8.16666H6.41671",
  stroke: "#6A72A5",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M9.33337 3.14999V1.37315C9.33345 1.33237 9.3456 1.29251 9.36829 1.25862C9.39099 1.22473 9.42321 1.19832 9.4609 1.18272C9.49859 1.16712 9.54005 1.16303 9.58006 1.17097C9.62007 1.17891 9.65683 1.19852 9.68571 1.22732L11.606 3.14765C11.6351 3.17642 11.655 3.21321 11.6631 3.25331C11.6712 3.29341 11.6672 3.33502 11.6515 3.37283C11.6359 3.41063 11.6093 3.44291 11.5752 3.46556C11.5412 3.48821 11.5011 3.5002 11.4602 3.49999H9.68337C9.59055 3.49999 9.50152 3.46311 9.43589 3.39748C9.37025 3.33184 9.33337 3.24281 9.33337 3.14999V3.14999Z",
  fill: "#6A72A5",
  stroke: "#6A72A5",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M10.4731 9.88165L11.0565 9.29832C11.1172 9.23754 11.1893 9.18932 11.2687 9.15643C11.3481 9.12353 11.4331 9.1066 11.5191 9.1066C11.605 9.1066 11.6901 9.12353 11.7694 9.15643C11.8488 9.18932 11.9209 9.23754 11.9816 9.29832C12.1042 9.42095 12.1731 9.58723 12.1731 9.76061C12.1731 9.93399 12.1042 10.1003 11.9816 10.2229L11.3983 10.8062M10.4731 9.88107L8.7284 11.6258C8.64116 11.7133 8.58397 11.8263 8.56506 11.9484L8.42273 12.8567L9.33098 12.7149C9.45309 12.696 9.56605 12.6388 9.65356 12.5516L11.3977 10.8062M10.4731 9.88107L11.3983 10.8062",
  stroke: "#6A72A5",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}));
const playIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M187.2 100.9C174.8 94.1 159.8 94.4 147.6 101.6C135.4 108.8 128 121.9 128 136L128 504C128 518.1 135.5 531.2 147.6 538.4C159.7 545.6 174.8 545.9 187.2 539.1L523.2 355.1C536 348.1 544 334.6 544 320C544 305.4 536 291.9 523.2 284.9L187.2 100.9z"
}));
const questionIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576zM320 240C302.3 240 288 254.3 288 272C288 285.3 277.3 296 264 296C250.7 296 240 285.3 240 272C240 227.8 275.8 192 320 192C364.2 192 400 227.8 400 272C400 319.2 364 339.2 344 346.5L344 350.3C344 363.6 333.3 374.3 320 374.3C306.7 374.3 296 363.6 296 350.3L296 342.2C296 321.7 310.8 307 326.1 302C332.5 299.9 339.3 296.5 344.3 291.7C348.6 287.5 352 281.7 352 272.1C352 254.4 337.7 240.1 320 240.1zM288 432C288 414.3 302.3 400 320 400C337.7 400 352 414.3 352 432C352 449.7 337.7 464 320 464C302.3 464 288 449.7 288 432z"
}));
const pluginIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M224 32C241.7 32 256 46.3 256 64L256 160L384 160L384 64C384 46.3 398.3 32 416 32C433.7 32 448 46.3 448 64L448 160L512 160C529.7 160 544 174.3 544 192C544 209.7 529.7 224 512 224L512 288C512 383.1 442.8 462.1 352 477.3L352 544C352 561.7 337.7 576 320 576C302.3 576 288 561.7 288 544L288 477.3C197.2 462.1 128 383.1 128 288L128 224C110.3 224 96 209.7 96 192C96 174.3 110.3 160 128 160L192 160L192 64C192 46.3 206.3 32 224 32z"
}));
const linkIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M451.5 160C434.9 160 418.8 164.5 404.7 172.7C388.9 156.7 370.5 143.3 350.2 133.2C378.4 109.2 414.3 96 451.5 96C537.9 96 608 166 608 252.5C608 294 591.5 333.8 562.2 363.1L491.1 434.2C461.8 463.5 422 480 380.5 480C294.1 480 224 410 224 323.5C224 322 224 320.5 224.1 319C224.6 301.3 239.3 287.4 257 287.9C274.7 288.4 288.6 303.1 288.1 320.8C288.1 321.7 288.1 322.6 288.1 323.4C288.1 374.5 329.5 415.9 380.6 415.9C405.1 415.9 428.6 406.2 446 388.8L517.1 317.7C534.4 300.4 544.2 276.8 544.2 252.3C544.2 201.2 502.8 159.8 451.7 159.8zM307.2 237.3C305.3 236.5 303.4 235.4 301.7 234.2C289.1 227.7 274.7 224 259.6 224C235.1 224 211.6 233.7 194.2 251.1L123.1 322.2C105.8 339.5 96 363.1 96 387.6C96 438.7 137.4 480.1 188.5 480.1C205 480.1 221.1 475.7 235.2 467.5C251 483.5 269.4 496.9 289.8 507C261.6 530.9 225.8 544.2 188.5 544.2C102.1 544.2 32 474.2 32 387.7C32 346.2 48.5 306.4 77.8 277.1L148.9 206C178.2 176.7 218 160.2 259.5 160.2C346.1 160.2 416 230.8 416 317.1C416 318.4 416 319.7 416 321C415.6 338.7 400.9 352.6 383.2 352.2C365.5 351.8 351.6 337.1 352 319.4C352 318.6 352 317.9 352 317.1C352 283.4 334 253.8 307.2 237.5z"
}));
const crownIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 544 432"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m297 71.2c9.2-7.3 15-18.6 15-31.2 0-22.1-17.9-40-40-40-22.1 0-40 17.9-40 40 0 12.6 5.9 23.9 15 31.2l-68.4 107.6c-10 15.7-31.3 19.6-46.2 8.4l-59.5-44.5c4.5-6.4 7.1-14.3 7.1-22.7 0-22.1-17.9-40-40-40-22.1 0-40 17.9-40 40 0 21.8 17.5 39.6 39.2 40l32.6 217.5c4.7 31.3 31.6 54.5 63.3 54.5h273.8c31.7 0 58.6-23.2 63.3-54.5l32.6-217.5c21.7-0.4 39.2-18.2 39.2-40 0-22.1-17.9-40-40-40-22.1 0-40 17.9-40 40 0 8.4 2.6 16.3 7.1 22.7l-59.4 44.6c-14.9 11.2-36.2 7.3-46.2-8.4z"
}));
const externalIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 512 512"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m290.4 19.8c5-12 16.7-19.8 29.6-19.8h160c17.7 0 32 14.3 32 32v160c0 12.9-7.8 24.6-19.8 29.6-12 5-25.7 2.2-34.9-6.9l-57.3-57.4-153.4 153.3c-12.5 12.5-32.8 12.5-45.3 0-12.5-12.5-12.5-32.8 0-45.3l153.4-153.3-57.3-57.4c-9.2-9.2-11.9-22.9-6.9-34.9zm-290.4 156.2c0-44.2 35.8-80 80-80h80c17.7 0 32 14.3 32 32 0 17.7-14.3 32-32 32h-80c-8.8 0-16 7.2-16 16v256c0 8.8 7.2 16 16 16h256c8.8 0 16-7.2 16-16v-80c0-17.7 14.3-32 32-32 17.7 0 32 14.3 32 32v80c0 44.2-35.8 80-80 80h-256c-44.2 0-80-35.8-80-80z"
}));
const heartIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 512 448"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m271 55.1c25-34.6 65.2-55.1 107.9-55.1 73.5 0 133.1 59.6 133.1 133.1 0 68.6-42.9 128.9-79.1 172.8-44.1 53.6-97.3 100.1-133.8 127.9-12.3 9.4-27.5 14.1-43.1 14.1-15.6 0-30.8-4.7-43.1-14.1-36.5-27.8-89.7-74.3-133.8-127.8-36.2-43.9-79.1-104.3-79.1-172.9 0-73.5 59.6-133.1 133.1-133.1 42.7 0 82.9 20.5 107.9 55.1l15 20.7zm107.9-7.1c-27.3 0-53 13.1-69 35.2l-34.4 47.6c-4.5 6.2-11.7 9.9-19.4 9.9-7.7 0-14.9-3.7-19.4-9.9l-34.4-47.6c-16-22.1-41.7-35.2-69-35.2-47 0-85.1 38.1-85.1 85.1 0 49.9 32 98.4 68.1 142.3 41.1 50 91.4 94 125.9 120.3 3.2 2.4 7.9 4.2 14 4.2 6.1 0 10.8-1.8 14-4.2 34.5-26.3 84.8-70.4 125.9-120.3 36.2-43.9 68.1-92.4 68.1-142.3 0-47-38.1-85.1-85.1-85.1z"
}));
const heartFillIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 512 448"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m241 55.1l15 20.7 15-20.7c25-34.6 65.2-55.1 107.9-55.1 73.5 0 133.1 59.6 133.1 133.1v2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1-15.5 0-30.8-4.6-43.1-14.1-73-55.7-212.9-186-212.9-298.2v-2.6c0-73.5 59.6-133.1 133.1-133.1 42.7 0 82.9 20.5 107.9 55.1z"
}));
const filterIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 512 512",
  fill: "currentColor"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M3.9 54.9C10.5 40.9 24.5 32 40 32l432 0c15.5 0 29.5 8.9 36.1 22.9s4.6 30.5-5.2 42.5L320 320.9 320 448c0 12.1-6.8 23.2-17.7 28.6s-23.8 4.3-33.5-3l-64-48c-8.1-6-12.8-15.5-12.8-25.6l0-79.1L9 97.3C-.7 85.4-2.8 68.8 3.9 54.9z"
}));

/***/ }),

/***/ "../bpl-tools/utils/options.js":
/*!*************************************!*\
  !*** ../bpl-tools/utils/options.js ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   animationTypes: () => (/* binding */ animationTypes),
/* harmony export */   bgTypes: () => (/* binding */ bgTypes),
/* harmony export */   borderStyles: () => (/* binding */ borderStyles),
/* harmony export */   emUnit: () => (/* binding */ emUnit),
/* harmony export */   gradients: () => (/* binding */ gradients),
/* harmony export */   normalHoverTabs: () => (/* binding */ normalHoverTabs),
/* harmony export */   overflows: () => (/* binding */ overflows),
/* harmony export */   perUnit: () => (/* binding */ perUnit),
/* harmony export */   pxUnit: () => (/* binding */ pxUnit),
/* harmony export */   remUnit: () => (/* binding */ remUnit),
/* harmony export */   sides: () => (/* binding */ sides),
/* harmony export */   vhUnit: () => (/* binding */ vhUnit),
/* harmony export */   vwUnit: () => (/* binding */ vwUnit)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);

const normalHoverTabs = [{
  title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Normal', "services-section"),
  name: 'normal'
}, {
  title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Hover', "services-section"),
  name: 'hover'
}];
const borderStyles = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Solid', "services-section"),
  value: 'solid'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Dashed', "services-section"),
  value: 'dashed'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Dotted', "services-section"),
  value: 'dotted'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Double', "services-section"),
  value: 'double'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Groove', "services-section"),
  value: 'groove'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Inset', "services-section"),
  value: 'inset'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Outset', "services-section"),
  value: 'outset'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Ridge', "services-section"),
  value: 'ridge'
}];
const pxUnit = (def = 0) => ({
  value: 'px',
  label: 'px',
  default: def
});
const perUnit = (def = 0) => ({
  value: '%',
  label: '%',
  default: def
});
const emUnit = (def = 0) => ({
  value: 'em',
  label: 'em',
  default: def
});
const remUnit = (def = 0) => ({
  value: 'rem',
  label: 'rem',
  default: def
});
const vwUnit = (def = 0) => ({
  value: 'vw',
  label: 'vw',
  default: def
});
const vhUnit = (def = 0) => ({
  value: 'vh',
  label: 'vh',
  default: def
});
const sides = [{
  value: 'all',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('All Sides', "services-section")
}, {
  value: 'top',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Top', "services-section")
}, {
  value: 'right',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Right', "services-section")
}, {
  value: 'bottom',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Bottom', "services-section")
}, {
  value: 'left',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Left', "services-section")
}, {
  value: 'topRight',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Top Right', "services-section")
}, {
  value: 'topBottom',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Top Bottom', "services-section")
}, {
  value: 'topLeft',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Top Left', "services-section")
}, {
  value: 'topRightBottom',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Top Right Bottom', "services-section")
}, {
  value: 'topRightLeft',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Top Right Left', "services-section")
}, {
  value: 'topBottomLeft',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Top Bottom Left', "services-section")
}, {
  value: 'rightBottom',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Right Bottom', "services-section")
}, {
  value: 'rightLeft',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Right Left', "services-section")
}, {
  value: 'rightBottomLeft',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Right Bottom Left', "services-section")
}, {
  value: 'bottomLeft',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Bottom Left', "services-section")
}];
const gradients = [{
  name: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Rose Pink', "services-section"),
  slug: 'rose-pink',
  gradient: 'linear-gradient(135deg, #F64C7F, #FC8CAD)'
}, {
  name: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Sky Blue', "services-section"),
  slug: 'sky-blue',
  gradient: 'linear-gradient(135deg, #0040E3, #18D4FD)'
}, {
  name: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Sunset Orange', "services-section"),
  slug: 'sunset-orange',
  gradient: 'linear-gradient(135deg, #E47B00, #FFB460)'
}, {
  name: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Emerald Green', "services-section"),
  slug: 'emerald-green',
  gradient: 'linear-gradient(135deg, #0B8E41, #34E074)'
}, {
  name: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Lavender Red', "services-section"),
  slug: 'lavender-red',
  gradient: 'linear-gradient(135deg, #8237FF, #EF6D7F)'
}, {
  name: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Violet Purple', "services-section"),
  slug: 'violet-purple',
  gradient: 'linear-gradient(135deg, #856BFE, #A997F7)'
}];
const bgTypes = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Solid', "services-section"),
  value: 'solid'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Gradient', "services-section"),
  value: 'gradient'
}];
const overflows = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Default', "services-section"),
  value: ''
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Auto', "services-section"),
  value: 'auto'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Hidden', "services-section"),
  value: 'hidden'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Visible', "services-section"),
  value: 'visible'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Scroll', "services-section"),
  value: 'scroll'
}];
const animationTypes = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('None', "services-section"),
  value: ''
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Fade Up', "services-section"),
  value: 'fade-up'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Fade Down', "services-section"),
  value: 'fade-down'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Fade Left', "services-section"),
  value: 'fade-left'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Fade Right', "services-section"),
  value: 'fade-right'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Fade Up Left', "services-section"),
  value: 'fade-up-left'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Fade Up Right', "services-section"),
  value: 'fade-up-right'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Fade Down Left', "services-section"),
  value: 'fade-down-left'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Fade Down Right', "services-section"),
  value: 'fade-down-right'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Flip Left', "services-section"),
  value: 'flip-left'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Flip Right', "services-section"),
  value: 'flip-right'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Flip Up', "services-section"),
  value: 'flip-up'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Flip Down', "services-section"),
  value: 'flip-down'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Zoom In', "services-section"),
  value: 'zoom-in'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Zoom In Up', "services-section"),
  value: 'zoom-in-up'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Zoom In Down', "services-section"),
  value: 'zoom-in-down'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Zoom In Left', "services-section"),
  value: 'zoom-in-left'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Zoom In Right', "services-section"),
  value: 'zoom-in-right'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Zoom Out', "services-section"),
  value: 'zoom-out'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Zoom Out Up', "services-section"),
  value: 'zoom-out-up'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Zoom Out Down', "services-section"),
  value: 'zoom-out-down'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Zoom Out Right', "services-section"),
  value: 'zoom-out-right'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Zoom Out Left', "services-section"),
  value: 'zoom-out-left'
}];

/***/ }),

/***/ "./src/blocks/service/Components/Backend/Edit.js":
/*!*******************************************************!*\
  !*** ./src/blocks/service/Components/Backend/Edit.js ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _Settings_Settings__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Settings/Settings */ "./src/blocks/service/Components/Backend/Settings/Settings.js");
/* harmony import */ var _Common_Style__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Common/Style */ "./src/blocks/service/Components/Common/Style.js");
/* harmony import */ var _LayoutSwitch__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./LayoutSwitch */ "./src/blocks/service/Components/Backend/LayoutSwitch.js");






const Edit = props => {
  const {
    attributes,
    setAttributes,
    clientId,
    layout
  } = props;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Settings_Settings__WEBPACK_IMPORTED_MODULE_3__["default"], {
    attributes,
    setAttributes,
    layout
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    ...(0,_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.useBlockProps)({
      className: layout
    })
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Common_Style__WEBPACK_IMPORTED_MODULE_4__["default"], {
    attributes,
    id: `block-${clientId}`,
    layout
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_LayoutSwitch__WEBPACK_IMPORTED_MODULE_5__["default"], {
    layout,
    attributes,
    setAttributes
  })));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,_wordpress_data__WEBPACK_IMPORTED_MODULE_2__.withSelect)((select, props) => {
  const {
    clientId
  } = props;
  const parentClientId = select("core/block-editor").getBlockParents(clientId)?.[0];
  const parentBlock = parentClientId ? select("core/block-editor").getBlocksByClientId(parentClientId)[0]?.attributes : null;
  return {
    layout: parentBlock?.layout
  };
})(Edit));

/***/ }),

/***/ "./src/blocks/service/Components/Backend/LayoutSwitch.js":
/*!***************************************************************!*\
  !*** ./src/blocks/service/Components/Backend/LayoutSwitch.js ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _Common_Layouts_Default_Default__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Common/Layouts/Default/Default */ "./src/blocks/service/Components/Common/Layouts/Default/Default.js");
/* harmony import */ var _Common_Layouts_Layout2_Layout2__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Common/Layouts/Layout2/Layout2 */ "./src/blocks/service/Components/Common/Layouts/Layout2/Layout2.js");
/* harmony import */ var _Common_Layouts_Layout3_Layout3__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Common/Layouts/Layout3/Layout3 */ "./src/blocks/service/Components/Common/Layouts/Layout3/Layout3.js");
/* harmony import */ var _Common_Layouts_Layout4_Layout4__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Common/Layouts/Layout4/Layout4 */ "./src/blocks/service/Components/Common/Layouts/Layout4/Layout4.js");
/* harmony import */ var _Common_Layouts_Layout5_Layout5__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../Common/Layouts/Layout5/Layout5 */ "./src/blocks/service/Components/Common/Layouts/Layout5/Layout5.js");
/* harmony import */ var _Common_Layouts_Layout6_Layout6__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../Common/Layouts/Layout6/Layout6 */ "./src/blocks/service/Components/Common/Layouts/Layout6/Layout6.js");
/* harmony import */ var _Common_Layouts_Layout7_Layout7__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../Common/Layouts/Layout7/Layout7 */ "./src/blocks/service/Components/Common/Layouts/Layout7/Layout7.js");
/* harmony import */ var _Common_Layouts_Layout8_Layout8__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../Common/Layouts/Layout8/Layout8 */ "./src/blocks/service/Components/Common/Layouts/Layout8/Layout8.js");
/* harmony import */ var _Single_Desc__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./Single/Desc */ "./src/blocks/service/Components/Backend/Single/Desc.js");
/* harmony import */ var _Single_Title__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./Single/Title */ "./src/blocks/service/Components/Backend/Single/Title.js");











const LayoutSwitch = ({
  layout = "default",
  attributes,
  setAttributes
}) => {
  switch (layout) {
    case "default":
    case "layout1":
      return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Common_Layouts_Default_Default__WEBPACK_IMPORTED_MODULE_1__["default"], {
        attributes: attributes
      }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Single_Title__WEBPACK_IMPORTED_MODULE_10__["default"], {
        attributes,
        setAttributes
      }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Single_Desc__WEBPACK_IMPORTED_MODULE_9__["default"], {
        attributes,
        setAttributes
      }));
    case "layout2":
      return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Common_Layouts_Layout2_Layout2__WEBPACK_IMPORTED_MODULE_2__["default"], {
        attributes: attributes
      }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Single_Title__WEBPACK_IMPORTED_MODULE_10__["default"], {
        attributes,
        setAttributes
      }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Single_Desc__WEBPACK_IMPORTED_MODULE_9__["default"], {
        attributes,
        setAttributes
      }));
    case "layout3":
      return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Common_Layouts_Layout3_Layout3__WEBPACK_IMPORTED_MODULE_3__["default"], {
        attributes: attributes
      }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Single_Title__WEBPACK_IMPORTED_MODULE_10__["default"], {
        attributes,
        setAttributes
      }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Single_Desc__WEBPACK_IMPORTED_MODULE_9__["default"], {
        attributes,
        setAttributes
      }));
    case "layout4":
      return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Common_Layouts_Layout4_Layout4__WEBPACK_IMPORTED_MODULE_4__["default"], {
        attributes: attributes
      }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Single_Title__WEBPACK_IMPORTED_MODULE_10__["default"], {
        attributes,
        setAttributes
      }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Single_Desc__WEBPACK_IMPORTED_MODULE_9__["default"], {
        attributes,
        setAttributes
      }));
    case "layout5":
      return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Common_Layouts_Layout5_Layout5__WEBPACK_IMPORTED_MODULE_5__["default"], {
        attributes: attributes
      }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Single_Title__WEBPACK_IMPORTED_MODULE_10__["default"], {
        attributes,
        setAttributes
      }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Single_Desc__WEBPACK_IMPORTED_MODULE_9__["default"], {
        attributes,
        setAttributes
      }));
    case "layout6":
      return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Common_Layouts_Layout6_Layout6__WEBPACK_IMPORTED_MODULE_6__["default"], {
        attributes: attributes
      }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Single_Title__WEBPACK_IMPORTED_MODULE_10__["default"], {
        attributes,
        setAttributes
      }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Single_Desc__WEBPACK_IMPORTED_MODULE_9__["default"], {
        attributes,
        setAttributes
      }));
    case "layout7":
      return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Common_Layouts_Layout7_Layout7__WEBPACK_IMPORTED_MODULE_7__["default"], {
        attributes: attributes
      }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Single_Title__WEBPACK_IMPORTED_MODULE_10__["default"], {
        attributes,
        setAttributes
      }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Single_Desc__WEBPACK_IMPORTED_MODULE_9__["default"], {
        attributes,
        setAttributes
      }));
    case "layout8":
      return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Common_Layouts_Layout8_Layout8__WEBPACK_IMPORTED_MODULE_8__["default"], {
        attributes: attributes
      }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Single_Title__WEBPACK_IMPORTED_MODULE_10__["default"], {
        attributes,
        setAttributes
      }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Single_Desc__WEBPACK_IMPORTED_MODULE_9__["default"], {
        attributes,
        setAttributes
      }));
    default:
      break;
  }
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (LayoutSwitch);

/***/ }),

/***/ "./src/blocks/service/Components/Backend/Settings/Settings.js":
/*!********************************************************************!*\
  !*** ./src/blocks/service/Components/Backend/Settings/Settings.js ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _bpl_tools_Components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../../../../bpl-tools/Components */ "../bpl-tools/Components/index.js");
/* harmony import */ var _bpl_tools_Components_Deprecated__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../../../../bpl-tools/Components/Deprecated */ "../bpl-tools/Components/Deprecated/BorderControl/BorderControl.js");
/* harmony import */ var _bpl_tools_utils_options__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../../../../bpl-tools/utils/options */ "../bpl-tools/utils/options.js");
/* harmony import */ var _utils_data__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../../utils/data */ "./src/utils/data.js");
/* harmony import */ var _bpl_tools_utils_functions__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../../../../bpl-tools/utils/functions */ "../bpl-tools/utils/functions.js");
/* harmony import */ var _utils_hoverBG__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../../utils/hoverBG */ "./src/utils/hoverBG.js");










const Settings = ({
  attributes,
  setAttributes,
  layout
}) => {
  const {
    background,
    hoverBG,
    afterBackground = {
      color: "#37473A"
    },
    contentBox = {
      bg: "#6A3434",
      padding: {
        side: 4,
        top: "0px",
        right: "20px",
        bottom: "20px",
        left: "20px"
      },
      border: {
        side: "top",
        color: "#fa5b0f",
        width: "15px",
        style: "solid",
        radius: ""
      }
    },
    cardData = {
      bg: "#282828",
      radius: "10px"
    },
    isIcon,
    isUpIcon,
    icon,
    iconHovColor = "#000",
    iconBgColor = "#0000",
    iconBgHovColor = "#0000",
    upIcon,
    iconWidth,
    iconBorder,
    isTitle,
    titleColor,
    titleHovColor = "#222",
    isDesc,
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
        radius: "50%"
      }
    },
    isLink,
    link,
    linkIn,
    linkIconColor,
    linkBGColor,
    linkBGHovColor
  } = attributes;
  const {
    width,
    height,
    bg
  } = circleBefore;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__.InspectorControls, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_4__.HelpPanel, {
    slug: _utils_data__WEBPACK_IMPORTED_MODULE_5__.pluginSlug,
    docsLink: _utils_data__WEBPACK_IMPORTED_MODULE_5__.servicesDocs
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelBody, {
    className: "bPlPanelBody",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Service Settings", "services-section")
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_4__.Background, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Background:", "services-section"),
    value: background,
    onChange: val => setAttributes({
      background: val
    }),
    defaults: {
      color: "#0000"
    }
  }), layout !== "layout3" && layout !== "layout4" && layout !== "layout5" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_4__.Background, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Hover Background:", "services-section"),
    value: (0,_utils_hoverBG__WEBPACK_IMPORTED_MODULE_6__.resolveHoverBG)(hoverBG),
    onChange: val => setAttributes({
      hoverBG: (0,_utils_hoverBG__WEBPACK_IMPORTED_MODULE_6__.unresolveHoverBG)(val)
    }),
    defaults: {
      type: "image",
      image: {
        url: _utils_hoverBG__WEBPACK_IMPORTED_MODULE_6__.DEFAULT_HOVER_IMAGE
      },
      overlayColor: "#0000",
      position: "bottom left",
      size: "auto"
    }
  }), layout === "layout4" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_4__.Background, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("After Background:", "services-section"),
    value: afterBackground,
    onChange: val => setAttributes({
      afterBackground: val
    })
  }))), isIcon && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelBody, {
    className: "bPlPanelBody",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Icon Settings", "services-section"),
    initialOpen: false
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.ToggleControl, {
    label: "Upload Icon?",
    checked: isUpIcon,
    onChange: val => setAttributes({
      isUpIcon: val
    })
  }), isUpIcon ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_4__.Label, null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Icon:", "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_4__.InlineDetailMediaUpload, {
    value: upIcon,
    onChange: val => setAttributes({
      upIcon: val
    }),
    placeholder: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Enter Icon URL", "services-section")
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.__experimentalUnitControl, {
    className: "mt20",
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Icon Width:", "services-section"),
    labelPosition: "left",
    value: iconWidth,
    onChange: val => setAttributes({
      iconWidth: val
    }),
    units: [(0,_bpl_tools_utils_options__WEBPACK_IMPORTED_MODULE_7__.pxUnit)(), (0,_bpl_tools_utils_options__WEBPACK_IMPORTED_MODULE_7__.perUnit)(), (0,_bpl_tools_utils_options__WEBPACK_IMPORTED_MODULE_7__.emUnit)()]
  })) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_4__.IconControl, {
    value: icon,
    onChange: val => setAttributes({
      icon: val
    }),
    defaults: {
      class: "fa-brands fa-wordpress",
      fontSize: 70
    }
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_4__.ColorControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Icon Hover Color:", "services-section"),
    value: iconHovColor,
    onChange: val => setAttributes({
      iconHovColor: val
    })
  }), layout !== "layout6" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_4__.ColorControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Icon Background:", "services-section"),
    value: iconBgColor,
    onChange: val => setAttributes({
      iconBgColor: val
    })
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_4__.ColorControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Icon Hover Background:", "services-section"),
    value: iconBgHovColor,
    onChange: val => setAttributes({
      iconBgHovColor: val
    })
  }))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components_Deprecated__WEBPACK_IMPORTED_MODULE_8__["default"], {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Border:", "services-section"),
    value: iconBorder,
    onChange: val => setAttributes({
      iconBorder: val
    })
  })), (layout === "layout5" || layout === "layout6") && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelBody, {
    className: "bPlPanelBody",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Content Box Settings", "services-section"),
    initialOpen: false
  }, layout === "layout5" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_4__.ColorControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Background:", "services-section"),
    value: contentBox?.bg,
    onChange: val => setAttributes({
      contentBox: (0,_bpl_tools_utils_functions__WEBPACK_IMPORTED_MODULE_9__.updateData)(contentBox, val, "bg")
    })
  })), layout === "layout6" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_4__.ColorControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Background:", "services-section"),
    value: cardData?.bg,
    onChange: val => setAttributes({
      cardData: (0,_bpl_tools_utils_functions__WEBPACK_IMPORTED_MODULE_9__.updateData)(cardData, val, "bg")
    })
  }))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelBody, {
    className: "bPlPanelBody",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Colors Settings", "services-section"),
    initialOpen: false
  }, isTitle && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, layout !== "layout2" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_4__.ColorControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Title Color:", "services-section"),
    value: titleColor,
    onChange: val => setAttributes({
      titleColor: val
    })
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_4__.ColorControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Title Hover Color:", "services-section"),
    value: titleHovColor,
    onChange: val => setAttributes({
      titleHovColor: val
    })
  })), isDesc && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, layout !== "layout2" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_4__.ColorControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Description Color:", "services-section"),
    value: descColor,
    onChange: val => setAttributes({
      descColor: val
    })
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_4__.ColorControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Description Hover Color:", "services-section"),
    value: descHovColor,
    onChange: val => setAttributes({
      descHovColor: val
    })
  }))), layout === "layout3" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelBody, {
    className: "bPlPanelBody",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Circle Before Settings", "services-section"),
    initialOpen: false
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.__experimentalUnitControl, {
    className: "mt20",
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Width:", "services-section"),
    labelPosition: "left",
    value: width,
    onChange: val => setAttributes({
      circleBefore: (0,_bpl_tools_utils_functions__WEBPACK_IMPORTED_MODULE_9__.updateData)(circleBefore, val, "width")
    }),
    units: [(0,_bpl_tools_utils_options__WEBPACK_IMPORTED_MODULE_7__.pxUnit)(), (0,_bpl_tools_utils_options__WEBPACK_IMPORTED_MODULE_7__.perUnit)(), (0,_bpl_tools_utils_options__WEBPACK_IMPORTED_MODULE_7__.emUnit)()]
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.__experimentalUnitControl, {
    className: "mt20",
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Height:", "services-section"),
    labelPosition: "left",
    value: height,
    onChange: val => setAttributes({
      circleBefore: (0,_bpl_tools_utils_functions__WEBPACK_IMPORTED_MODULE_9__.updateData)(circleBefore, val, "height")
    }),
    units: [(0,_bpl_tools_utils_options__WEBPACK_IMPORTED_MODULE_7__.pxUnit)(), (0,_bpl_tools_utils_options__WEBPACK_IMPORTED_MODULE_7__.perUnit)(), (0,_bpl_tools_utils_options__WEBPACK_IMPORTED_MODULE_7__.emUnit)()]
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_4__.ColorControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Background:", "services-section"),
    value: bg,
    onChange: val => setAttributes({
      circleBefore: (0,_bpl_tools_utils_functions__WEBPACK_IMPORTED_MODULE_9__.updateData)(circleBefore, val, "bg")
    })
  })), isLink && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelBody, {
    className: "bPlPanelBody",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Link Settings", "services-section"),
    initialOpen: false
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_4__.Label, {
    className: "mb5"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Link:", "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.TextControl, {
    value: link,
    onChange: val => setAttributes({
      link: val
    })
  }), "button" === linkIn && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_4__.ColorControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Icon Color:", "services-section"),
    value: linkIconColor,
    onChange: val => setAttributes({
      linkIconColor: val
    }),
    defaultColor: "#fff"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_4__.ColorControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Background Color:", "services-section"),
    value: linkBGColor,
    onChange: val => setAttributes({
      linkBGColor: val
    }),
    defaultColor: "#d2d2d2"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_4__.ColorControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Background Hover Color:", "services-section"),
    value: linkBGHovColor,
    onChange: val => setAttributes({
      linkBGHovColor: val
    }),
    defaultColor: "#4527a4"
  })))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Settings);

/***/ }),

/***/ "./src/blocks/service/Components/Backend/Single/Desc.js":
/*!**************************************************************!*\
  !*** ./src/blocks/service/Components/Backend/Single/Desc.js ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);



const Desc = ({
  attributes,
  setAttributes
}) => {
  const {
    isDesc,
    desc
  } = attributes;
  return isDesc && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__.RichText, {
    className: "description",
    tagName: "p",
    value: desc,
    onChange: val => setAttributes({
      desc: val
    }),
    placeholder: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Service Description", "services-section"),
    inlineToolbar: true
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Desc);

/***/ }),

/***/ "./src/blocks/service/Components/Backend/Single/Title.js":
/*!***************************************************************!*\
  !*** ./src/blocks/service/Components/Backend/Single/Title.js ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);



const Title = ({
  attributes,
  setAttributes
}) => {
  const {
    isTitle,
    title
  } = attributes;
  return isTitle && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__.RichText, {
    className: "title",
    tagName: "h3",
    value: title,
    onChange: val => setAttributes({
      title: val
    }),
    placeholder: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Service Title", "services-section"),
    inlineToolbar: true
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Title);

/***/ }),

/***/ "./src/blocks/service/Components/Common/Layouts/Default/Default.js":
/*!*************************************************************************!*\
  !*** ./src/blocks/service/Components/Common/Layouts/Default/Default.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_icons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../../utils/icons */ "./src/utils/icons.js");
/* harmony import */ var _utils_data__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../../utils/data */ "./src/utils/data.js");
/* harmony import */ var _Single_Icon__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Single/Icon */ "./src/blocks/service/Components/Common/Single/Icon.js");
/* harmony import */ var _ServiceLink_ServiceLink__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../ServiceLink/ServiceLink */ "./src/blocks/service/Components/Common/ServiceLink/ServiceLink.js");
/* harmony import */ var _utils_sanitizeURL__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../../../utils/sanitizeURL */ "./src/utils/sanitizeURL.js");






const Default = ({
  attributes,
  children
}) => {
  const {
    title,
    isLink = true,
    link,
    linkIn,
    isOpenInNewTab = false
  } = attributes;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: _utils_data__WEBPACK_IMPORTED_MODULE_2__.childPrefix
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_ServiceLink_ServiceLink__WEBPACK_IMPORTED_MODULE_4__["default"], {
    link,
    linkIn,
    isOpenInNewTab
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bgLayer"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Single_Icon__WEBPACK_IMPORTED_MODULE_3__["default"], {
    attributes: attributes
  }), children, isLink && "button" === linkIn && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "link"
  }, link ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    href: (0,_utils_sanitizeURL__WEBPACK_IMPORTED_MODULE_5__.sanitizeURL)(link),
    target: isOpenInNewTab ? "_blank" : "_self",
    rel: isOpenInNewTab ? "noopener noreferrer" : ""
  }, (0,_utils_icons__WEBPACK_IMPORTED_MODULE_1__.longArrowToRightIcon)(title)) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", null, (0,_utils_icons__WEBPACK_IMPORTED_MODULE_1__.longArrowToRightIcon)(title))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Default);

/***/ }),

/***/ "./src/blocks/service/Components/Common/Layouts/Layout2/Layout2.js":
/*!*************************************************************************!*\
  !*** ./src/blocks/service/Components/Common/Layouts/Layout2/Layout2.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_data__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../../utils/data */ "./src/utils/data.js");
/* harmony import */ var _ServiceLink_ServiceLink__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../ServiceLink/ServiceLink */ "./src/blocks/service/Components/Common/ServiceLink/ServiceLink.js");
/* harmony import */ var _Single_Icon__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Single/Icon */ "./src/blocks/service/Components/Common/Single/Icon.js");




const Layout2 = ({
  attributes,
  children
}) => {
  const {
    link,
    linkIn,
    isOpenInNewTab
  } = attributes;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: _utils_data__WEBPACK_IMPORTED_MODULE_1__.childPrefix
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_ServiceLink_ServiceLink__WEBPACK_IMPORTED_MODULE_2__["default"], {
    link,
    linkIn,
    isOpenInNewTab
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bgLayer"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Single_Icon__WEBPACK_IMPORTED_MODULE_3__["default"], {
    attributes: attributes
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "content"
  }, children));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Layout2);

/***/ }),

/***/ "./src/blocks/service/Components/Common/Layouts/Layout3/Layout3.js":
/*!*************************************************************************!*\
  !*** ./src/blocks/service/Components/Common/Layouts/Layout3/Layout3.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_data__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../../utils/data */ "./src/utils/data.js");
/* harmony import */ var _ServiceLink_ServiceLink__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../ServiceLink/ServiceLink */ "./src/blocks/service/Components/Common/ServiceLink/ServiceLink.js");
/* harmony import */ var _Single_Icon__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Single/Icon */ "./src/blocks/service/Components/Common/Single/Icon.js");




const Layout3 = ({
  attributes,
  children
}) => {
  const {
    link,
    linkIn,
    isOpenInNewTab
  } = attributes;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: _utils_data__WEBPACK_IMPORTED_MODULE_1__.childPrefix
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_ServiceLink_ServiceLink__WEBPACK_IMPORTED_MODULE_2__["default"], {
    link,
    linkIn,
    isOpenInNewTab
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "content"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Single_Icon__WEBPACK_IMPORTED_MODULE_3__["default"], {
    attributes: attributes
  }), children), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "circle-before"
  }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Layout3);

/***/ }),

/***/ "./src/blocks/service/Components/Common/Layouts/Layout4/Layout4.js":
/*!*************************************************************************!*\
  !*** ./src/blocks/service/Components/Common/Layouts/Layout4/Layout4.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_data__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../../utils/data */ "./src/utils/data.js");
/* harmony import */ var _ServiceLink_ServiceLink__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../ServiceLink/ServiceLink */ "./src/blocks/service/Components/Common/ServiceLink/ServiceLink.js");
/* harmony import */ var _Single_Icon__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Single/Icon */ "./src/blocks/service/Components/Common/Single/Icon.js");




const Layout4 = ({
  attributes,
  children
}) => {
  const {
    link,
    linkIn,
    isOpenInNewTab
  } = attributes;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${_utils_data__WEBPACK_IMPORTED_MODULE_1__.childPrefix}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_ServiceLink_ServiceLink__WEBPACK_IMPORTED_MODULE_2__["default"], {
    link,
    linkIn,
    isOpenInNewTab
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Single_Icon__WEBPACK_IMPORTED_MODULE_3__["default"], {
    attributes: attributes
  }), children);
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Layout4);

/***/ }),

/***/ "./src/blocks/service/Components/Common/Layouts/Layout5/Layout5.js":
/*!*************************************************************************!*\
  !*** ./src/blocks/service/Components/Common/Layouts/Layout5/Layout5.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_data__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../../utils/data */ "./src/utils/data.js");
/* harmony import */ var _ServiceLink_ServiceLink__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../ServiceLink/ServiceLink */ "./src/blocks/service/Components/Common/ServiceLink/ServiceLink.js");
/* harmony import */ var _Single_Icon__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Single/Icon */ "./src/blocks/service/Components/Common/Single/Icon.js");




const Layout5 = ({
  attributes,
  children
}) => {
  const {
    link,
    linkIn,
    isOpenInNewTab
  } = attributes;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${_utils_data__WEBPACK_IMPORTED_MODULE_1__.childPrefix}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_ServiceLink_ServiceLink__WEBPACK_IMPORTED_MODULE_2__["default"], {
    link,
    linkIn,
    isOpenInNewTab
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "contentBox"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Single_Icon__WEBPACK_IMPORTED_MODULE_3__["default"], {
    attributes: attributes
  }), children));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Layout5);

/***/ }),

/***/ "./src/blocks/service/Components/Common/Layouts/Layout6/Layout6.js":
/*!*************************************************************************!*\
  !*** ./src/blocks/service/Components/Common/Layouts/Layout6/Layout6.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_data__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../../utils/data */ "./src/utils/data.js");
/* harmony import */ var _ServiceLink_ServiceLink__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../ServiceLink/ServiceLink */ "./src/blocks/service/Components/Common/ServiceLink/ServiceLink.js");
/* harmony import */ var _Single_Icon__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Single/Icon */ "./src/blocks/service/Components/Common/Single/Icon.js");




const Layout6 = ({
  attributes,
  children
}) => {
  const {
    link,
    linkIn,
    isOpenInNewTab
  } = attributes;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${_utils_data__WEBPACK_IMPORTED_MODULE_1__.childPrefix}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_ServiceLink_ServiceLink__WEBPACK_IMPORTED_MODULE_2__["default"], {
    link,
    linkIn,
    isOpenInNewTab
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bgLayer"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "cardData"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Single_Icon__WEBPACK_IMPORTED_MODULE_3__["default"], {
    attributes: attributes
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "cardContent"
  }, " ", children, " "));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Layout6);

/***/ }),

/***/ "./src/blocks/service/Components/Common/Layouts/Layout7/Layout7.js":
/*!*************************************************************************!*\
  !*** ./src/blocks/service/Components/Common/Layouts/Layout7/Layout7.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_data__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../../utils/data */ "./src/utils/data.js");
/* harmony import */ var _ServiceLink_ServiceLink__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../ServiceLink/ServiceLink */ "./src/blocks/service/Components/Common/ServiceLink/ServiceLink.js");
/* harmony import */ var _Single_Icon__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Single/Icon */ "./src/blocks/service/Components/Common/Single/Icon.js");




const Layout7 = ({
  attributes,
  children
}) => {
  const {
    link,
    linkIn,
    isOpenInNewTab
  } = attributes;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: _utils_data__WEBPACK_IMPORTED_MODULE_1__.childPrefix
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_ServiceLink_ServiceLink__WEBPACK_IMPORTED_MODULE_2__["default"], {
    link,
    linkIn,
    isOpenInNewTab
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bgLayer"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Single_Icon__WEBPACK_IMPORTED_MODULE_3__["default"], {
    attributes: attributes
  }), children);
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Layout7);

/***/ }),

/***/ "./src/blocks/service/Components/Common/Layouts/Layout8/Layout8.js":
/*!*************************************************************************!*\
  !*** ./src/blocks/service/Components/Common/Layouts/Layout8/Layout8.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_data__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../../utils/data */ "./src/utils/data.js");
/* harmony import */ var _ServiceLink_ServiceLink__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../ServiceLink/ServiceLink */ "./src/blocks/service/Components/Common/ServiceLink/ServiceLink.js");
/* harmony import */ var _Single_Icon__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Single/Icon */ "./src/blocks/service/Components/Common/Single/Icon.js");




const Layout8 = ({
  attributes,
  children
}) => {
  const {
    link,
    linkIn,
    isOpenInNewTab
  } = attributes;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${_utils_data__WEBPACK_IMPORTED_MODULE_1__.childPrefix}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_ServiceLink_ServiceLink__WEBPACK_IMPORTED_MODULE_2__["default"], {
    link,
    linkIn,
    isOpenInNewTab
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bgLayer"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "border"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Single_Icon__WEBPACK_IMPORTED_MODULE_3__["default"], {
    attributes: attributes
  }), children);
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Layout8);

/***/ }),

/***/ "./src/blocks/service/Components/Common/ServiceLink/ServiceLink.js":
/*!*************************************************************************!*\
  !*** ./src/blocks/service/Components/Common/ServiceLink/ServiceLink.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_sanitizeURL__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../utils/sanitizeURL */ "./src/utils/sanitizeURL.js");



const ServiceLink = ({
  link,
  linkIn,
  isOpenInNewTab = false
}) => {
  const [isEditor, setIsEditor] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    try {
      const wpSettings = wp?.data?.select('core/block-editor')?.getSettings();
      if (wpSettings !== undefined) {
        setIsEditor(true);
      }
    } catch (e) {
      setIsEditor(false);
    }
  }, []);
  if (isEditor || linkIn !== "service" || !link) return null;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    className: "serviceLink",
    href: (0,_utils_sanitizeURL__WEBPACK_IMPORTED_MODULE_1__.sanitizeURL)(link),
    target: isOpenInNewTab ? "_blank" : "_self",
    rel: isOpenInNewTab ? "noopener noreferrer" : ""
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (ServiceLink);

/***/ }),

/***/ "./src/blocks/service/Components/Common/Single/Icon.js":
/*!*************************************************************!*\
  !*** ./src/blocks/service/Components/Common/Single/Icon.js ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_sanitizeURL__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../utils/sanitizeURL */ "./src/utils/sanitizeURL.js");


const Icon = ({
  attributes
}) => {
  const {
    isIcon,
    isUpIcon,
    icon,
    upIcon
  } = attributes;
  return isIcon && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "icon"
  }, isUpIcon ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("img", {
    src: (0,_utils_sanitizeURL__WEBPACK_IMPORTED_MODULE_1__.sanitizeURL)(upIcon?.url),
    alt: upIcon?.alt
  }) : icon?.class && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("i", {
    className: icon?.class
  })));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Icon);

/***/ }),

/***/ "./src/blocks/service/Components/Common/Style.js":
/*!*******************************************************!*\
  !*** ./src/blocks/service/Components/Common/Style.js ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _bpl_tools_utils_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../../../bpl-tools/utils/common */ "../bpl-tools/utils/common.js");
/* harmony import */ var _bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../../../bpl-tools/utils/getCSS */ "../bpl-tools/utils/getCSS.js");
/* harmony import */ var _utils_data__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../utils/data */ "./src/utils/data.js");
/* harmony import */ var _utils_hoverBG__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../utils/hoverBG */ "./src/utils/hoverBG.js");
/* harmony import */ var _utils_cssSafe__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../utils/cssSafe */ "./src/utils/cssSafe.js");






const Style = ({
  attributes: savedAttributes,
  id,
  layout
}) => {
  // Values go into CSS text: drop characters that could end the rule (see utils/cssSafe.js).
  const attributes = (0,_utils_cssSafe__WEBPACK_IMPORTED_MODULE_3__.cssSafeAttributes)(savedAttributes);
  const {
    background,
    hoverBG: savedHoverBG,
    afterBackground = {
      color: "#37473A"
    },
    contentBox = {
      bg: "#6A3434",
      padding: {
        side: 4,
        top: "0px",
        right: "20px",
        bottom: "20px",
        left: "20px"
      },
      border: {
        side: "top",
        color: "#fa5b0f",
        width: "15px",
        style: "solid",
        radius: ""
      }
    },
    cardData = {
      bg: "#282828",
      radius: "10px"
    },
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
        radius: "50%"
      }
    },
    linkIconColor,
    linkBGColor,
    linkBGHovColor
  } = attributes;

  // The default hover image is bundled with the plugin (see utils/hoverBG.js).
  const hoverBG = (0,_utils_hoverBG__WEBPACK_IMPORTED_MODULE_2__.resolveHoverBG)(savedHoverBG);
  const {
    width,
    height,
    bg,
    opacity,
    hovOpacity,
    border
  } = circleBefore;
  const mainSl = `#${id}`;
  const serviceSl = `${mainSl} .${_utils_data__WEBPACK_IMPORTED_MODULE_1__.childPrefix}`;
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
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("style", {
    dangerouslySetInnerHTML: {
      __html: (0,_bpl_tools_utils_common__WEBPACK_IMPORTED_MODULE_4__.escapeHTML)(`

		${serviceSl}{
			${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_5__.getBackgroundCSS)(background)}
		}

		${serviceSl}::after {
			${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_5__.getBackgroundCSS)(afterBackground)}
			${afterPosition}
		}

	 	${serviceSl} .bgLayer{
			${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_5__.getBackgroundCSS)(hoverBG)}
		}
	 	${serviceSl} .contentBox{
			background:${contentBox.bg};
			${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_5__.getBorderCSS)(contentBox.border)}
			padding: ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_5__.getSpaceCSS)(contentBox.padding)};
		}

		${iconSl}{
			${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_5__.getBorderCSS)(iconBorder)}	
			${layout !== 'layout6' && !isUpIcon && `background-color: ${iconBgColor};`};
			${layout === 'layout6' && `${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_5__.getBackgroundCSS)(background)}`}
		}
		${iconSl} i{
			${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_5__.getIconCSS)(icon)}
			${layout === 'layout6' && `background-color: ${cardData?.bg}`}
		}
		${iconSl} img{
			width: ${iconWidth};
		}

		${serviceSl}:hover .icon {
			${layout !== 'layout6' && !isUpIcon && `background-color: ${iconBgHovColor};`};	
			${layout === 'layout6' && `${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_5__.getBackgroundCSS)(hoverBG)}`}	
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
			${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_5__.getBorderCSS)(border)}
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
		`).replace(/\s+/g, " ")
    }
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Style);

/***/ }),

/***/ "./src/blocks/service/block.json":
/*!***************************************!*\
  !*** ./src/blocks/service/block.json ***!
  \***************************************/
/***/ ((module) => {

module.exports = /*#__PURE__*/JSON.parse('{"apiVersion":3,"name":"services-section/service","title":"Service","description":"Service item for services.","parent":["services-section/services"],"category":"services-section","keywords":["our service","service item","service card"],"textdomain":"services-section","attributes":{"align":{"type":"string","default":""},"background":{"type":"object","default":{"color":"#0000"}},"hoverBG":{"type":"object","default":{"type":"image","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat"}},"afterBackground":{"type":"object","default":{"color":"#37473A"}},"animationDirection":{"type":"string","default":"left"},"contentBox":{"type":"object","default":{"bg":"#6A3434","padding":{"side":4,"top":"0px","right":"20px","bottom":"20px","left":"20px"},"border":{"side":"top","color":"#fa5b0f","width":"15px","style":"solid","radius":""}}},"cardData":{"type":"object","default":{"bg":"#282828","radius":"10px"}},"isIcon":{"type":"boolean","default":true},"isUpIcon":{"type":"boolean","default":false},"icon":{"type":"object","default":{"class":"fa-brands fa-wordpress","fontSize":70}},"iconHovColor":{"type":"string","default":"#000"},"iconBgColor":{"type":"string","default":"#0000"},"iconBgHovColor":{"type":"string","default":"#0000"},"upIcon":{"type":"object","default":{"id":null,"url":"","alt":"","title":""}},"iconWidth":{"type":"string","default":"70px"},"iconBorder":{"type":"object","default":{}},"isTitle":{"type":"boolean","default":true},"title":{"type":"string","selector":".ssbService h3.title","default":"Service title"},"titleColor":{"type":"string","default":"#222"},"titleHovColor":{"type":"string","default":"#222"},"isDesc":{"type":"boolean","default":true},"desc":{"type":"string","selector":".ssbService h3.description","default":"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Accusamus, fuga."},"descColor":{"type":"string","default":"#333"},"descHovColor":{"type":"string","default":"#333"},"circleBefore":{"type":"object","default":{"width":"150px","height":"150px"},"bg":"#ff4500","opacity":0.5,"hovOpacity":1,"border":{"color":"#504f93","width":"6px","style":"solid","radius":"50%"}},"isLink":{"type":"boolean","default":true},"link":{"type":"string","default":"#"},"linkIn":{"type":"string","default":"button"},"isOpenInNewTab":{"type":"boolean","default":false},"linkIconColor":{"type":"string","default":"#fff"},"linkBGColor":{"type":"string","default":"#d2d2d2"},"linkBGHovColor":{"type":"string","default":"#4527a4"}},"supports":{"align":false,"reusable":false,"html":false},"example":{"attributes":{"preview":true}},"editorScript":"file:../services/index.js","render":"file:./render.php","viewScript":"file:./view.js"}');

/***/ }),

/***/ "./src/blocks/service/index.js":
/*!*************************************!*\
  !*** ./src/blocks/service/index.js ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _block_json__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./block.json */ "./src/blocks/service/block.json");
/* harmony import */ var _Components_Backend_Edit__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Components/Backend/Edit */ "./src/blocks/service/Components/Backend/Edit.js");
/* harmony import */ var _utils_icons__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils/icons */ "./src/utils/icons.js");




(0,_wordpress_blocks__WEBPACK_IMPORTED_MODULE_0__.registerBlockType)(_block_json__WEBPACK_IMPORTED_MODULE_1__, {
  icon: _utils_icons__WEBPACK_IMPORTED_MODULE_3__.servicesIcon,
  edit: _Components_Backend_Edit__WEBPACK_IMPORTED_MODULE_2__["default"],
  save: () => null
});

/***/ }),

/***/ "./src/blocks/services/Components/Backend/Edit.js":
/*!********************************************************!*\
  !*** ./src/blocks/services/Components/Backend/Edit.js ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _Settings_Settings__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Settings/Settings */ "./src/blocks/services/Components/Backend/Settings/Settings.js");
/* harmony import */ var _Common_Style__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Common/Style */ "./src/blocks/services/Components/Common/Style.js");
/* harmony import */ var _utils_data__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../utils/data */ "./src/utils/data.js");
/* harmony import */ var _components_ClipBoardCopy__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../components/ClipBoardCopy */ "./src/components/ClipBoardCopy.js");







const Edit = props => {
  const {
    attributes,
    setAttributes,
    clientId,
    currentPostId,
    CPTType
  } = props;
  const {
    layout,
    columns
  } = attributes;
  const shortcode = `[services_section id=${currentPostId}]`;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Settings_Settings__WEBPACK_IMPORTED_MODULE_3__["default"], {
    attributes,
    setAttributes,
    clientId
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    ...(0,_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.useBlockProps)()
  }, CPTType === "services_section" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_components_ClipBoardCopy__WEBPACK_IMPORTED_MODULE_6__["default"], {
    shortcode
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Common_Style__WEBPACK_IMPORTED_MODULE_4__["default"], {
    attributes: attributes,
    id: `block-${clientId}`,
    isBackend: true
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `${_utils_data__WEBPACK_IMPORTED_MODULE_5__.prefix} ${layout} columns-${columns.desktop} columns-tablet-${columns.tablet} columns-mobile-${columns.mobile}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.InnerBlocks, {
    allowedBlocks: ["services-section/service"],
    template: [["services-section/service"], ["services-section/service"], ["services-section/service"]],
    templateLock: false
  }))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,_wordpress_data__WEBPACK_IMPORTED_MODULE_2__.withSelect)(select => {
  const currentPostId = select('core/editor').getCurrentPostId();
  const CPTType = select('core/editor').getCurrentPostType?.();
  return {
    currentPostId,
    CPTType
  };
})(Edit));

/***/ }),

/***/ "./src/blocks/services/Components/Backend/Settings/Settings.js":
/*!*********************************************************************!*\
  !*** ./src/blocks/services/Components/Backend/Settings/Settings.js ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _bpl_tools_Components__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../../../../bpl-tools/Components */ "../bpl-tools/Components/index.js");
/* harmony import */ var _bpl_tools_utils_options__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../../../../bpl-tools/utils/options */ "../bpl-tools/utils/options.js");
/* harmony import */ var _utils_options__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../../utils/options */ "./src/utils/options.js");
/* harmony import */ var _utils_data__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../../utils/data */ "./src/utils/data.js");
/* harmony import */ var _utils_themes__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../../utils/themes */ "./src/utils/themes.js");











const Settings = ({
  attributes,
  setAttributes,
  innerBlocks,
  device,
  clientId
}) => {
  const {
    layout,
    columns,
    background,
    textAlign,
    itemHeight,
    showBorderDiv = true,
    borderDivBg = "#21759b"
  } = attributes;
  const childAttributes = innerBlocks && innerBlocks[0]?.attributes;
  const [linkIn, setLinkIn] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(childAttributes?.linkIn);
  const setChildAttributes = args => innerBlocks.forEach(block => {
    (0,_wordpress_data__WEBPACK_IMPORTED_MODULE_2__.dispatch)("core/block-editor").updateBlockAttributes(block.clientId, args);
  });
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__.InspectorControls, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_5__.HelpPanel, {
    slug: _utils_data__WEBPACK_IMPORTED_MODULE_7__.pluginSlug,
    docsLink: _utils_data__WEBPACK_IMPORTED_MODULE_7__.servicesDocs
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.PanelBody, {
    className: "bPlPanelBody",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Layout Settings", "services-section")
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.SelectControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Choose a Layout:", "services-section"),
    labelPosition: "left",
    help: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Some settings will be change when you will change the layout.", "services-section"),
    value: layout,
    onChange: val => (0,_utils_data__WEBPACK_IMPORTED_MODULE_7__.handleLayoutAttributes)({
      attributes,
      setAttributes,
      val,
      dispatch: _wordpress_data__WEBPACK_IMPORTED_MODULE_2__.dispatch,
      innerBlocks
    }),
    options: _utils_options__WEBPACK_IMPORTED_MODULE_6__.layouts
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.PanelRow, {
    className: "mt20"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_5__.Label, {
    className: "mb5"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Columns:", "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_5__.Device, null)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.RangeControl, {
    value: columns[device],
    onChange: val => {
      setAttributes({
        columns: {
          ...columns,
          [device]: val
        }
      });
    },
    min: 1,
    max: 6,
    step: 1,
    beforeIcon: "grid-view"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_5__.Background, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Background:", "services-section"),
    value: background,
    onChange: val => setAttributes({
      background: val
    }),
    defaults: {
      color: "#0000"
    }
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.PanelBody, {
    className: "bPlPanelBody",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Item Settings", "services-section"),
    initialOpen: false
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.__experimentalUnitControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Min Height:", "services-section"),
    labelPosition: "left",
    value: itemHeight,
    onChange: val => setAttributes({
      itemHeight: val
    }),
    units: [(0,_bpl_tools_utils_options__WEBPACK_IMPORTED_MODULE_9__.pxUnit)(), (0,_bpl_tools_utils_options__WEBPACK_IMPORTED_MODULE_9__.emUnit)()]
  }), layout === "layout8" && showBorderDiv && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_5__.ColorControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Border Div Background", "services-section"),
    value: borderDivBg,
    onChange: val => setAttributes({
      borderDivBg: val
    })
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.PanelRow, {
    className: "mt20"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_5__.Label, {
    className: ""
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Link In:", "services-section")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.SelectControl, {
    value: linkIn,
    onChange: val => {
      setChildAttributes({
        linkIn: val
      });
      setLinkIn(val);
    },
    options: (0,_utils_options__WEBPACK_IMPORTED_MODULE_6__.filteredLinkPosition)(layout)
  })))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__.BlockControls, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__.AlignmentToolbar, {
    value: textAlign,
    onChange: val => setAttributes({
      textAlign: val
    })
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_5__.BplBlockPreview, {
    blocks: (0,_utils_themes__WEBPACK_IMPORTED_MODULE_8__.themes)(),
    clientId: clientId,
    value: layout
  })));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,_wordpress_data__WEBPACK_IMPORTED_MODULE_2__.withSelect)((select, ownProps) => {
  const {
    getBlocksByClientId
  } = select("core/block-editor");
  const {
    getDeviceType
  } = select("core/editor");
  return {
    innerBlocks: getBlocksByClientId(ownProps?.clientId)?.[0]?.innerBlocks || [],
    device: getDeviceType()?.toLowerCase()
  };
})(Settings));

/***/ }),

/***/ "./src/blocks/services/Components/Common/Style.js":
/*!********************************************************!*\
  !*** ./src/blocks/services/Components/Common/Style.js ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _bpl_tools_utils_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../../bpl-tools/utils/common */ "../bpl-tools/utils/common.js");
/* harmony import */ var _bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../../../bpl-tools/utils/getCSS */ "../bpl-tools/utils/getCSS.js");
/* harmony import */ var _utils_data__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../utils/data */ "./src/utils/data.js");
/* harmony import */ var _utils_cssSafe__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../utils/cssSafe */ "./src/utils/cssSafe.js");





const Style = ({
  attributes: savedAttributes,
  id,
  isBackend = false
}) => {
  // Values go into CSS text: drop characters that could end the rule (see utils/cssSafe.js).
  const attributes = (0,_utils_cssSafe__WEBPACK_IMPORTED_MODULE_2__.cssSafeAttributes)(savedAttributes);
  const {
    columnGap,
    rowGap,
    background,
    padding = {
      side: 4
    },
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
      color: "rgba(0, 0, 0, 0.2)"
    },
    iconPadding,
    iconMargin,
    titleTypo,
    titleMargin,
    descTypo,
    showBorderDiv = true,
    borderDivBg = "#21759b"
  } = attributes;
  const servicesSl = `#${id} .${_utils_data__WEBPACK_IMPORTED_MODULE_1__.prefix}`;
  const serviceSl = `${servicesSl} .${_utils_data__WEBPACK_IMPORTED_MODULE_1__.childPrefix}`;
  const gapStyle = isBackend ? `${servicesSl} .block-editor-inner-blocks .block-editor-block-list__layout{
		grid-gap: ${rowGap} ${columnGap};
	}` : `${servicesSl}{grid-gap: ${rowGap} ${columnGap}}`;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("style", {
    dangerouslySetInnerHTML: {
      __html: (0,_bpl_tools_utils_common__WEBPACK_IMPORTED_MODULE_3__.escapeHTML)(`
          ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_4__.getTypoCSS)(`${serviceSl} .title`, titleTypo)?.styles}
          ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_4__.getTypoCSS)(`${serviceSl} .description`, descTypo)?.styles}

          ${servicesSl}{
            ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_4__.getBackgroundCSS)(background)}
            padding: ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_4__.getSpaceCSS)(padding)};
            ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_4__.getBorderCSS)(border)}
          }

          ${gapStyle}

          ${serviceSl}{
            text-align: ${textAlign};
            min-height: ${itemHeight};
            padding: ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_4__.getSpaceCSS)(itemPadding)};
            ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_4__.getBorderCSS)(itemBorder) || "border-radius: 15px;"}
            box-shadow: ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_4__.getShadowCSS)(itemShadow)};
          }
          ${serviceSl}:hover{
            box-shadow: ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_4__.getShadowCSS)(itemHovShadow)};
          }
          ${serviceSl} .bgLayer{
            border-radius: ${itemBorder?.radius || "15px"}
          }
          ${serviceSl} .border{
          ${showBorderDiv && `background: ${borderDivBg};`} 
          }
          ${serviceSl} .icon{
            padding: ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_4__.getSpaceCSS)(iconPadding)};
            margin: ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_4__.getSpaceCSS)(iconMargin)};
          }
          ${serviceSl} .title{
            margin: ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_4__.getSpaceCSS)(titleMargin)};
          }
        `).replace(/\s+/g, " ")
    }
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Style);

/***/ }),

/***/ "./src/blocks/services/block.json":
/*!****************************************!*\
  !*** ./src/blocks/services/block.json ***!
  \****************************************/
/***/ ((module) => {

module.exports = /*#__PURE__*/JSON.parse('{"apiVersion":3,"name":"services-section/services","title":"Services Section","description":"Display your business services in a clean, responsive, and customizable section.","category":"services-section","keywords":["our services","services template","services section"],"textdomain":"services-section","attributes":{"align":{"type":"string","default":"wide"},"cId":{"type":"string","default":""},"layout":{"type":"string","default":"default"},"columns":{"type":"object","default":{"desktop":3,"tablet":2,"mobile":1}},"columnGap":{"type":"string","default":"30px"},"rowGap":{"type":"string","default":"30px"},"background":{"type":"object","default":{"color":"#0000"}},"padding":{"type":"object","default":{"side":4}},"border":{"type":"object","default":{}},"textAlign":{"type":"string","default":"left"},"itemHeight":{"type":"string","default":"375px"},"itemPadding":{"type":"object","default":{"side":4,"top":"50px","right":"30px","bottom":"50px","left":"50px"}},"itemBorder":{"type":"object","default":{"radius":"15px"}},"itemShadow":{"type":"object","default":{"blur":"20px","color":"#0000001a"}},"itemHovShadow":{"type":"object","default":{"hOffset":0,"vOffset":"12px","blur":"20px","spreed":"-7px","color":"rgba(0, 0, 0, 0.2)"}},"showBorderDiv":{"type":"boolean","default":true},"borderDivBg":{"type":"string","default":"#21759b"},"iconPadding":{"type":"object","default":{"side":4,"bottom":"10px"}},"iconMargin":{"type":"object","default":{"side":4,"bottom":"20px"}},"titleTypo":{"type":"object","default":{"fontSize":{"desktop":23,"tablet":20,"mobile":18}}},"titleMargin":{"type":"object","default":{"side":4,"bottom":"30px"}},"descTypo":{"type":"object","default":{"fontSize":{"desktop":16,"tablet":16,"mobile":16}}}},"supports":{"align":["wide","full"],"html":false},"example":{"attributes":{"preview":true,"columns":{"desktop":1,"tablet":1,"mobile":1}}},"editorScript":"file:./index.js","editorStyle":"file:./index.css","style":["file:./view.css","services-section-font-awesome"],"render":"file:./render.php","viewScript":"file:./view.js"}');

/***/ }),

/***/ "./src/blocks/services/editor.scss":
/*!*****************************************!*\
  !*** ./src/blocks/services/editor.scss ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./src/components/ClipBoard.scss":
/*!***************************************!*\
  !*** ./src/components/ClipBoard.scss ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./src/components/ClipBoardCopy.js":
/*!*****************************************!*\
  !*** ./src/components/ClipBoardCopy.js ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _ClipBoard_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ClipBoard.scss */ "./src/components/ClipBoard.scss");




/**
 * Inline shortcode copier shown inside the `services_section` shortcode CPT.
 *
 * Every Services block renders this when `CPTType === 'services_section'`, so the
 * post's own `[services_section id=…]` is always one click away regardless of which
 * block the selector inserted. Markup and behaviour are unchanged from the copy that
 * used to live inside the `services` block — it was moved here so the Pro blocks can
 * share it instead of each carrying a duplicate.
 */
/**
 * `navigator.clipboard` only exists in a secure context, so on plain-HTTP sites
 * (local dev domains like `http://example.local`) it is undefined and the copy
 * silently fails. Fall back to the legacy `execCommand('copy')` flow, running it
 * against the button's own document so it also works inside the editor iframe.
 */
const writeToClipboard = async (text, doc) => {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      // Blocked by permissions policy — fall through to execCommand.
    }
  }
  const textarea = doc.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "-9999px";
  doc.body.appendChild(textarea);
  const selection = doc.getSelection();
  const previousRange = selection.rangeCount > 0 ? selection.getRangeAt(0) : null;
  textarea.select();
  textarea.setSelectionRange(0, textarea.value.length);
  let copied = false;
  try {
    copied = doc.execCommand("copy");
  } catch (err) {
    copied = false;
  }
  doc.body.removeChild(textarea);
  if (previousRange) {
    selection.removeAllRanges();
    selection.addRange(previousRange);
  }
  return copied;
};
const ClipBoard = ({
  shortcode
}) => {
  const [hasCopied, setHasCopied] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const handleCopy = async e => {
    const copied = await writeToClipboard(shortcode, e.target.ownerDocument);
    if (!copied) {
      console.error("Failed to copy shortcode:", shortcode);
      return;
    }
    setHasCopied(true);
    setTimeout(() => setHasCopied(false), 2000);
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("section", {
    className: "clipBoard"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "clipBtnWrapper"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, "Copy this shortcode and paste it into your post, page, or text widget content"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    onClick: handleCopy
  }, hasCopied ? "Copied Shortcode!" : shortcode)));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (ClipBoard);

/***/ }),

/***/ "./src/images/service-hover-bg.png":
/*!*****************************************!*\
  !*** ./src/images/service-hover-bg.png ***!
  \*****************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "images/service-hover-bg.a15049e5.png";

/***/ }),

/***/ "./src/utils/cssSafe.js":
/*!******************************!*\
  !*** ./src/utils/cssSafe.js ***!
  \******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   cssSafeAttributes: () => (/* binding */ cssSafeAttributes)
/* harmony export */ });
/**
 * Makes block attributes safe to write into the block's <style> text.
 *
 * Style.js builds CSS from saved attribute values. A value such as `red;}body{...}`
 * would otherwise close the block's rule and add CSS for the whole page.
 * This returns a deep copy in which every string value has control characters and
 * `{ } < > ;` removed. Values under a key named `url` keep `{ } ;` because bpl-tools
 * writes them inside a quoted `url('...')` (and strips quotes and parentheses there).
 *
 * Real CSS values (colours, sizes, gradients, rgba(), font names, image URLs) never
 * contain these characters, so the CSS of existing blocks stays exactly the same.
 * Only used for building CSS: the saved attributes are not changed.
 */
// eslint-disable-next-line no-control-regex
const UNSAFE = /[\u0000-\u001F\u007F{}<>;]/g;
// eslint-disable-next-line no-control-regex
const UNSAFE_URL = /[\u0000-\u001F\u007F<>]/g;
const clean = (value, key) => {
  if ('string' === typeof value) {
    return value.replace('url' === key ? UNSAFE_URL : UNSAFE, '');
  }
  if (Array.isArray(value)) {
    return value.map(item => clean(item));
  }
  if (value && 'object' === typeof value) {
    const copy = {};
    Object.keys(value).forEach(k => {
      copy[k] = clean(value[k], k);
    });
    return copy;
  }
  return value;
};
const cssSafeAttributes = attributes => clean(attributes || {});

/***/ }),

/***/ "./src/utils/data.js":
/*!***************************!*\
  !*** ./src/utils/data.js ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   childPrefix: () => (/* binding */ childPrefix),
/* harmony export */   handleLayoutAttributes: () => (/* binding */ handleLayoutAttributes),
/* harmony export */   pluginSlug: () => (/* binding */ pluginSlug),
/* harmony export */   prefix: () => (/* binding */ prefix),
/* harmony export */   servicesDocs: () => (/* binding */ servicesDocs)
/* harmony export */ });
/* harmony import */ var _hoverBG__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./hoverBG */ "./src/utils/hoverBG.js");

const prefix = 'ssbServices';
const childPrefix = 'ssbService';
const pluginSlug = 'services-section';
const servicesDocs = 'https://bblockswp.com/docs/services-section-block';
const handleLayoutAttributes = ({
  attributes,
  setAttributes,
  val,
  dispatch,
  innerBlocks
}) => {
  const {
    background,
    itemHovShadow,
    itemBorder,
    itemShadow,
    iconPadding,
    titleTypo
  } = attributes;
  setAttributes({
    layout: val
  });
  switch (val) {
    case 'default':
      setAttributes({
        background: {
          ...background,
          type: 'solid',
          color: '#0000'
        },
        itemBorder: {
          ...itemBorder,
          width: '0px',
          style: 'solid',
          color: '#0000',
          side: 'all',
          radius: "15px"
        },
        itemShadow: {
          ...itemShadow,
          hOffset: 0,
          vOffset: 0,
          blur: '20px',
          spreed: 0,
          color: '#0000001a'
        },
        itemHovShadow: {
          ...itemHovShadow,
          hOffset: 0,
          vOffset: 0,
          blur: '20px',
          spreed: 0,
          color: '#0000001a'
        },
        iconPadding: {
          ...iconPadding,
          bottom: '10px'
        },
        textAlign: 'left',
        titleTypo: {
          ...titleTypo,
          fontWeight: 400
        }
      });
      innerBlocks.forEach(block => {
        const {
          hoverBG,
          icon,
          iconBorder
        } = block?.attributes;
        dispatch('core/block-editor').updateBlockAttributes(block.clientId, {
          background: {
            ...background,
            type: 'solid',
            color: '#0000'
          },
          hoverBG: {
            ...hoverBG,
            type: 'image',
            image: {
              url: _hoverBG__WEBPACK_IMPORTED_MODULE_0__.DEFAULT_HOVER_IMAGE
            },
            overlayColor: '#0000',
            position: 'bottom left',
            size: 'auto'
          },
          icon: {
            ...icon,
            colorType: 'solid',
            color: '#000',
            class: 'fa-brands fa-wordpress',
            fontSize: 70
          },
          iconHovColor: '#000',
          iconBorder: {
            ...iconBorder,
            width: '0px',
            color: '#0000',
            side: 'all',
            radius: "0px"
          },
          iconBgColor: '#0000',
          iconBgHovColor: '#0000',
          titleColor: '#222',
          titleHovColor: '#222',
          descColor: '#333',
          descHovColor: '#333',
          linkIn: 'button'
        });
      });
      break;
    case 'layout1':
      setAttributes({
        background: {
          ...background,
          type: 'solid',
          color: '#121212'
        },
        itemBorder: {
          ...itemBorder,
          width: '0px',
          style: 'solid',
          color: '#0000',
          side: 'all',
          radius: "15px"
        },
        itemShadow: {
          ...itemShadow,
          hOffset: 0,
          vOffset: 0,
          blur: '20px',
          spreed: 0,
          color: '#0000001a'
        },
        itemHovShadow: {
          ...itemHovShadow,
          hOffset: 0,
          vOffset: 0,
          blur: '20px',
          spreed: 0,
          color: '#0000001a'
        },
        iconPadding: {
          ...iconPadding,
          bottom: '10px'
        },
        textAlign: 'left',
        titleTypo: {
          ...titleTypo,
          fontWeight: 400
        }
      });
      innerBlocks.forEach(block => {
        const {
          hoverBG,
          icon,
          iconBorder
        } = block?.attributes;
        dispatch('core/block-editor').updateBlockAttributes(block.clientId, {
          background: {
            ...background,
            type: 'solid',
            color: '#0000'
          },
          hoverBG: {
            ...hoverBG,
            type: 'solid',
            color: '#0000'
          },
          icon: {
            ...icon,
            colorType: 'gradient',
            gradient: 'linear-gradient(135deg, #7f246b, #c70d2b)',
            class: 'fa-brands fa-wordpress',
            fontSize: 70
          },
          iconHovColor: '#7f246b',
          iconBorder: {
            ...iconBorder,
            width: '1px',
            color: '#777',
            side: 'bottom',
            radius: "0px"
          },
          iconBgColor: '#0000',
          iconBgHovColor: '#0000',
          titleColor: '#fff',
          titleHovColor: '#fff',
          descColor: '#777',
          descHovColor: '#777',
          linkIn: 'title'
        });
      });
      break;
    case 'layout2':
      setAttributes({
        background: {
          ...background,
          type: 'solid',
          color: '#0000'
        },
        itemBorder: {
          ...itemBorder,
          width: '0px',
          style: 'solid',
          color: '#0000',
          side: 'all',
          radius: "15px"
        },
        itemShadow: {
          ...itemShadow,
          hOffset: 0,
          vOffset: 0,
          blur: 0,
          spreed: 0,
          color: '#0000'
        },
        itemHovShadow: {
          ...itemHovShadow,
          hOffset: 0,
          vOffset: 0,
          blur: 0,
          spreed: 0,
          color: '#0000'
        },
        iconPadding: {
          ...iconPadding,
          bottom: '10px'
        },
        textAlign: 'center',
        titleTypo: {
          ...titleTypo,
          fontWeight: 400
        }
      });
      innerBlocks.forEach(block => {
        const {
          background,
          hoverBG,
          icon,
          iconBorder
        } = block?.attributes;
        dispatch('core/block-editor').updateBlockAttributes(block.clientId, {
          background: {
            ...background,
            type: 'solid',
            color: '#191229'
          },
          hoverBG: {
            ...hoverBG,
            type: 'solid',
            color: '#212824'
          },
          icon: {
            ...icon,
            colorType: 'solid',
            color: '#ffd800',
            class: 'fa-solid fa-coins',
            fontSize: 70
          },
          iconHovColor: '#76C410',
          iconBorder: {
            ...iconBorder,
            width: '0px',
            color: '#0000',
            side: 'all',
            radius: "0px"
          },
          iconBgColor: '#0000',
          iconBgHovColor: '#0000',
          titleColor: '#0000',
          titleHovColor: '#fff',
          descColor: '#0000',
          descHovColor: '#fff',
          linkIn: 'service'
        });
      });
      break;
    case 'layout3':
      setAttributes({
        background: {
          ...background,
          type: 'solid',
          color: '#0000'
        },
        itemBorder: {
          ...itemBorder,
          width: '0px',
          style: 'solid',
          color: '#0000',
          side: 'all',
          radius: "15px"
        },
        itemShadow: {
          ...itemShadow,
          hOffset: 0,
          vOffset: 0,
          blur: 0,
          spreed: 0,
          color: '#0000'
        },
        itemHovShadow: {
          ...itemHovShadow,
          hOffset: 0,
          vOffset: 0,
          blur: 0,
          spreed: 0,
          color: '#0000'
        },
        iconPadding: {
          ...iconPadding,
          bottom: '10px'
        },
        textAlign: 'left',
        titleTypo: {
          ...titleTypo,
          fontWeight: 700
        }
      });
      innerBlocks.forEach(block => {
        const {
          background,
          icon,
          iconBorder,
          circleBefore
        } = block?.attributes;
        dispatch('core/block-editor').updateBlockAttributes(block.clientId, {
          background: {
            ...background,
            type: 'solid',
            color: '#F7F2F296'
          },
          icon: {
            ...icon,
            colorType: 'solid',
            color: '#fff',
            class: 'fas fa-laptop-code',
            fontSize: 30
          },
          iconHovColor: '#ff4500',
          iconBorder: {
            ...iconBorder,
            width: '0px',
            color: '#0000',
            side: 'all',
            radius: "5px"
          },
          iconBgColor: '#ff4500',
          iconBgHovColor: '#ffff',
          titleColor: '#222',
          titleHovColor: '#fff',
          descColor: '#333',
          descHovColor: '#fff',
          circleBefore: {
            ...circleBefore,
            width: '150px',
            height: '150px',
            bg: '#ff4500',
            opacity: 0.5,
            hovOpacity: 1,
            border: {
              width: '6px',
              style: 'solid',
              color: '#504f93',
              radius: "50%"
            }
          },
          linkIn: 'service'
        });
      });
      break;
    case 'layout4':
      setAttributes({
        background: {
          ...background,
          type: 'solid',
          color: '#0000'
        },
        itemBorder: {
          ...itemBorder,
          width: '5px',
          style: 'solid',
          color: '#37473A',
          side: 'left',
          radius: "0px"
        },
        itemShadow: {
          ...itemShadow,
          hOffset: 0,
          vOffset: 0,
          blur: '10px',
          spreed: 0,
          color: '#cccccc'
        },
        itemHovShadow: {
          ...itemHovShadow,
          hOffset: 0,
          vOffset: 0,
          blur: '10px',
          spreed: 0,
          color: '#cccccc'
        },
        iconPadding: {
          ...iconPadding,
          bottom: '0px'
        },
        textAlign: 'left',
        titleTypo: {
          ...titleTypo,
          fontWeight: 600
        }
      });
      innerBlocks.forEach(block => {
        const {
          background,
          icon,
          iconBorder
        } = block?.attributes;
        dispatch('core/block-editor').updateBlockAttributes(block.clientId, {
          background: {
            ...background,
            type: 'solid',
            color: '#ffffff'
          },
          icon: {
            ...icon,
            colorType: 'solid',
            color: '#ffffff',
            class: 'fa-solid fa-cubes',
            fontSize: 40
          },
          iconHovColor: '#37473A',
          iconBorder: {
            ...iconBorder,
            width: '0px',
            color: '#0000',
            side: 'all',
            radius: "50%"
          },
          iconBgColor: '#37473A',
          iconBgHovColor: '#ffffff',
          titleColor: '#222',
          titleHovColor: '#ffffff',
          descColor: '#333',
          descHovColor: '#ffffff',
          linkIn: 'service'
        });
      });
      break;
    case 'layout5':
      setAttributes({
        background: {
          ...background,
          type: 'solid',
          color: '#0000'
        },
        itemBorder: {
          ...itemBorder,
          width: '0px',
          style: 'solid',
          color: '#37473A',
          side: 'all',
          radius: "150px"
        },
        itemShadow: {
          ...itemShadow,
          hOffset: 0,
          vOffset: '12px',
          blur: '7px',
          spreed: '-7px',
          color: 'rgba(0, 0, 0, 0.2)'
        },
        itemHovShadow: {
          ...itemHovShadow,
          hOffset: 0,
          vOffset: '12px',
          blur: '20px',
          spreed: '-7px',
          color: 'rgba(0, 0, 0, 0.2)'
        },
        iconPadding: {
          ...iconPadding,
          bottom: '0px'
        },
        textAlign: 'center',
        titleTypo: {
          ...titleTypo,
          fontWeight: 600
        }
      });
      innerBlocks.forEach(block => {
        const {
          background,
          icon,
          iconBorder
        } = block?.attributes;
        dispatch('core/block-editor').updateBlockAttributes(block.clientId, {
          background: {
            ...background,
            type: 'gradient',
            gradient: 'linear-gradient(transparent 65%, #fa5b0f 65%)'
          },
          icon: {
            ...icon,
            colorType: 'solid',
            color: '#fff',
            class: 'fa-brands fa-java',
            fontSize: 50
          },
          iconHovColor: '#fff',
          iconBorder: {
            ...iconBorder,
            width: '0px',
            color: '#0000',
            side: 'all',
            radius: ''
          },
          iconBgColor: '#fa5b0f',
          iconBgHovColor: '#fa5b0f',
          titleColor: '#fff',
          titleHovColor: '#fff',
          descColor: '#fff',
          descHovColor: '#fff',
          linkIn: 'title'
        });
      });
      break;
    case 'layout6':
      setAttributes({
        background: {
          ...background,
          type: 'solid',
          color: '#0000'
        },
        itemBorder: {
          ...itemBorder,
          width: '0px',
          style: 'solid',
          color: '#37473A',
          side: 'all',
          radius: "20px"
        },
        itemShadow: {
          ...itemShadow,
          hOffset: 0,
          vOffset: 0,
          blur: 0,
          spreed: 0,
          color: '#0000'
        },
        itemHovShadow: {
          ...itemHovShadow,
          hOffset: 0,
          vOffset: 0,
          blur: 0,
          spreed: 0,
          color: '#0000'
        },
        iconPadding: {
          ...iconPadding,
          bottom: '0px'
        },
        textAlign: 'center',
        titleTypo: {
          ...titleTypo,
          fontWeight: 700
        }
      });
      innerBlocks.forEach(block => {
        const {
          background,
          hoverBG,
          icon,
          iconBorder
        } = block?.attributes;
        dispatch('core/block-editor').updateBlockAttributes(block.clientId, {
          background: {
            ...background,
            type: 'solid',
            color: '#249eff'
          },
          hoverBG: {
            ...hoverBG,
            type: 'solid',
            color: '#249eff'
          },
          icon: {
            ...icon,
            colorType: 'solid',
            color: '#249eff',
            class: 'fa-solid fa-charging-station',
            fontSize: 60
          },
          iconHovColor: '#fff',
          iconBorder: {
            ...iconBorder,
            width: '0px',
            color: '#0000',
            side: 'all',
            radius: ''
          },
          iconBgColor: '#0000',
          iconBgHovColor: '#0000',
          titleColor: '#ffffff',
          titleHovColor: '#ffffff',
          descColor: '#f6f6f6',
          descHovColor: '#f6f6f6',
          linkIn: 'title'
        });
      });
      break;
    case 'layout7':
      setAttributes({
        background: {
          ...background,
          type: 'solid',
          color: '#0000'
        },
        itemBorder: {
          ...itemBorder,
          width: '0px',
          style: 'solid',
          color: '#37473A',
          side: 'all',
          radius: "10px"
        },
        itemShadow: {
          ...itemShadow,
          hOffset: 0,
          vOffset: '4px',
          blur: '8px',
          spreed: 0,
          color: 'rgba(0, 0, 0, 0.1)'
        },
        itemHovShadow: {
          ...itemHovShadow,
          hOffset: 0,
          vOffset: '8px',
          blur: '16px',
          spreed: 0,
          color: 'rgba(0, 0, 0, 0.2)'
        },
        iconPadding: {
          ...iconPadding,
          bottom: '0px'
        },
        textAlign: 'center',
        titleTypo: {
          ...titleTypo,
          fontWeight: 600
        }
      });
      innerBlocks.forEach(block => {
        const {
          background,
          hoverBG,
          icon,
          iconBorder
        } = block?.attributes;
        dispatch('core/block-editor').updateBlockAttributes(block.clientId, {
          background: {
            ...background,
            type: 'solid',
            color: '#9CD6A661'
          },
          hoverBG: {
            ...hoverBG,
            type: 'solid',
            color: '#b9d1bd61'
          },
          icon: {
            ...icon,
            colorType: 'solid',
            color: 'white',
            class: 'fa-brands fa-wordpress',
            fontSize: 50
          },
          iconHovColor: 'white',
          iconBorder: {
            ...iconBorder,
            width: '0px',
            color: '#0000',
            side: 'all',
            radius: '10px'
          },
          iconBgColor: '#5DBB6DA6',
          iconBgHovColor: '#7EA384F2',
          titleColor: '#555',
          titleHovColor: '#555',
          descColor: '#555',
          descHovColor: '#555',
          linkIn: 'service'
        });
      });
      break;
    case 'layout8':
      setAttributes({
        background: {
          ...background,
          type: 'solid',
          color: '#0000'
        },
        itemBorder: {
          ...itemBorder,
          width: '0px',
          style: 'solid',
          color: '#37473A',
          side: 'all',
          radius: "8px"
        },
        itemShadow: {
          ...itemShadow,
          hOffset: 0,
          vOffset: '5px',
          blur: '15px',
          spreed: 0,
          color: 'rgba(0, 0, 0, 0.05)'
        },
        itemHovShadow: {
          ...itemHovShadow,
          hOffset: 0,
          vOffset: '15px',
          blur: '30px',
          spreed: 0,
          color: 'rgba(0, 0, 0, 0.1)'
        },
        iconPadding: {
          ...iconPadding,
          bottom: '0px'
        },
        textAlign: 'left',
        titleTypo: {
          ...titleTypo,
          fontWeight: 600
        }
      });
      innerBlocks.forEach(block => {
        const {
          background,
          hoverBG,
          icon,
          iconBorder
        } = block?.attributes;
        dispatch('core/block-editor').updateBlockAttributes(block.clientId, {
          background: {
            ...background,
            type: 'solid',
            color: '#B7C0B473'
          },
          hoverBG: {
            ...hoverBG,
            type: 'solid',
            color: '#0000'
          },
          icon: {
            ...icon,
            colorType: 'solid',
            color: '#21759b',
            class: 'fa-solid fa-bag-shopping',
            fontSize: 50
          },
          iconHovColor: 'white',
          iconBorder: {
            ...iconBorder,
            width: '0px',
            color: '#0000',
            side: 'all',
            radius: '50%'
          },
          iconBgColor: '#f0f9ff',
          iconBgHovColor: '#21759b',
          titleColor: '#23282d',
          titleHovColor: '#21759b',
          descColor: '#646970',
          descHovColor: '#646970',
          linkIn: 'service'
        });
      });
      break;
    default:
      break;
  }
};

/***/ }),

/***/ "./src/utils/hoverBG.js":
/*!******************************!*\
  !*** ./src/utils/hoverBG.js ***!
  \******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DEFAULT_HOVER_IMAGE: () => (/* binding */ DEFAULT_HOVER_IMAGE),
/* harmony export */   resolveHoverBG: () => (/* binding */ resolveHoverBG),
/* harmony export */   unresolveHoverBG: () => (/* binding */ unresolveHoverBG)
/* harmony export */ });
/* harmony import */ var _images_service_hover_bg_png__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../images/service-hover-bg.png */ "./src/images/service-hover-bg.png");
/**
 * Default "Hover Background" image of the Service block.
 *
 * The image ships with the plugin (src/images → build/images) so nothing is
 * loaded from a third-party host. Saved content refers to it in one of two ways,
 * and both are resolved to the bundled file at render time:
 *  - DEFAULT_HOVER_IMAGE: the token used by block.json, the templates and the
 *    layout presets (kept as a token so saved content stays portable).
 *  - Versions up to 1.4.8 stored a remote URL of this same image in post
 *    content. It is recognised by the image's unique file name
 *    (LEGACY_HOVER_IMAGE_FILE), only compared as text and never requested, so
 *    old designs keep the exact same image.
 */

const DEFAULT_HOVER_IMAGE = 'ssb-default-hover-bg';
const LEGACY_HOVER_IMAGE_FILE = '/i6qCSdM.png';
const isLegacyImage = url => 'string' === typeof url && url.endsWith(LEGACY_HOVER_IMAGE_FILE);
const isDefaultImage = url => DEFAULT_HOVER_IMAGE === url || isLegacyImage(url);

// Saved value → value with a real, bundled image URL (for CSS and the editor control).
const resolveHoverBG = hoverBG => {
  const url = hoverBG?.image?.url;
  return isDefaultImage(url) ? {
    ...hoverBG,
    image: {
      ...hoverBG.image,
      url: _images_service_hover_bg_png__WEBPACK_IMPORTED_MODULE_0__
    }
  } : hoverBG;
};

// Control value → value to save: the bundled URL goes back to the portable token.
const unresolveHoverBG = hoverBG => {
  const url = hoverBG?.image?.url;
  return url && url === _images_service_hover_bg_png__WEBPACK_IMPORTED_MODULE_0__ ? {
    ...hoverBG,
    image: {
      ...hoverBG.image,
      url: DEFAULT_HOVER_IMAGE
    }
  } : hoverBG;
};

/***/ }),

/***/ "./src/utils/icons.js":
/*!****************************!*\
  !*** ./src/utils/icons.js ***!
  \****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   longArrowToRightIcon: () => (/* binding */ longArrowToRightIcon),
/* harmony export */   servicesIcon: () => (/* binding */ servicesIcon),
/* harmony export */   titleIcon: () => (/* binding */ titleIcon)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);

const iconColor = '#4527a4';
const servicesIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  className: "bPlBlockIcon",
  width: 24,
  height: 24,
  viewBox: "0 0 512.013 512.013"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m469.481 127.589h-5.19c-3.068-10.775-7.354-21.113-12.802-30.887l3.689-3.69c4.221-4.219 6.544-9.846 6.544-15.845s-2.323-11.625-6.547-15.849l-24.58-24.551c-4.221-4.247-9.855-6.585-15.865-6.585-6.009 0-11.644 2.338-15.844 6.564l-3.685 3.685c-9.781-5.465-20.123-9.759-30.891-12.826v-5.189c.001-12.36-10.054-22.416-22.415-22.416h-34.752c-12.36 0-22.416 10.056-22.416 22.416v5.189c-10.766 3.066-21.114 7.361-30.915 12.83l-3.668-3.668c-4.223-4.247-9.857-6.585-15.866-6.584-6.009 0-11.643 2.339-15.843 6.564l-24.575 24.576c-4.221 4.219-6.544 9.846-6.544 15.845s2.323 11.625 6.543 15.844l3.688 3.689c-5.471 9.804-9.759 20.144-12.81 30.888h-5.209c-12.36 0-22.416 10.056-22.416 22.416v34.782c0 12.36 10.056 22.416 22.416 22.416h5.209c3.051 10.743 7.339 21.083 12.81 30.888l-3.688 3.689c-4.221 4.219-6.544 9.846-6.544 15.845 0 5.998 2.323 11.625 6.543 15.844l24.556 24.556c4.221 4.247 9.854 6.585 15.863 6.585h.001c6.009 0 11.644-2.338 15.845-6.564l3.688-3.689c9.811 5.474 20.159 9.763 30.915 12.813v5.207c0 12.36 10.056 22.416 22.416 22.416h34.752c12.36 0 22.416-10.056 22.416-22.416v-5.207c10.759-3.051 21.099-7.338 30.891-12.809l3.664 3.664c4.221 4.247 9.855 6.585 15.864 6.585 6.01 0 11.645-2.339 15.841-6.56l24.608-24.581c4.22-4.22 6.543-9.847 6.543-15.845 0-5.999-2.323-11.625-6.543-15.844l-3.69-3.69c5.448-9.774 9.733-20.112 12.802-30.887h5.19c12.36 0 22.416-10.056 22.416-22.416v-34.782c.001-12.36-10.054-22.416-22.415-22.416zm-125.17 184.787c0 1.31-1.106 2.416-2.416 2.416h-34.752c-1.31 0-2.416-1.106-2.416-2.416v-12.983-63.043c0-4.182-2.602-7.922-6.522-9.376-26.872-9.966-44.926-35.828-44.926-64.354 0-22.607 11.257-43.799 30.107-56.684.846-.578 1.594-1.05 2.248-1.437-.036 1.3-.128 2.536-.177 3.181-.075 1.015-.135 1.816-.135 2.611v47.197c0 21.663 16.927 39.755 38.534 41.188.441.029.883.029 1.324 0 21.592-1.432 38.506-19.524 38.506-41.188v-47.197c0-.791-.059-1.587-.133-2.596-.048-.648-.14-1.891-.175-3.197.652.386 1.396.857 2.239 1.434 18.855 12.888 30.112 34.08 30.112 56.687 0 28.523-18.044 54.386-44.9 64.355-3.919 1.455-6.52 5.194-6.52 9.375v63.043 12.984zm127.586-127.589c0 1.287-1.129 2.416-2.416 2.416h-12.954c-4.672 0-8.722 3.235-9.753 7.792-3.167 13.993-8.652 27.225-16.303 39.328-2.498 3.952-1.924 9.108 1.382 12.414l9.185 9.185c.596.596.685 1.322.685 1.702 0 .379-.089 1.106-.682 1.698l-24.629 24.602c-.563.566-1.226.685-1.682.685-.455 0-1.117-.119-1.701-.707l-9.185-9.185c-3.311-3.31-8.472-3.88-12.424-1.376-8.536 5.409-17.622 9.701-27.109 12.873v-43.213c31.024-14.438 51.42-45.901 51.42-80.383 0-29.217-14.515-56.581-38.825-73.198-3.724-2.545-15.049-10.288-24.954-4.587-9.726 5.6-8.757 18.727-8.344 24.333.036.487.071.896.079 1.125v47.197c0 10.946-8.366 20.123-19.168 21.178-10.817-1.056-19.196-10.233-19.196-21.178l-.001-47.125c.009-.301.045-.71.081-1.199.417-5.603 1.394-18.723-8.324-24.326-9.901-5.711-21.243 2.035-24.974 4.582-24.312 16.618-38.826 43.982-38.826 73.199 0 34.487 20.407 65.952 51.448 80.386v43.21c-9.489-3.172-18.586-7.466-27.147-12.878-1.646-1.04-3.498-1.547-5.341-1.547-2.583 0-5.145.999-7.074 2.929l-9.204 9.205c-.563.567-1.226.686-1.682.686s-1.117-.119-1.701-.706l-24.576-24.577c-.597-.596-.686-1.323-.686-1.702 0-.38.089-1.106.686-1.703l9.184-9.185c3.306-3.306 3.88-8.462 1.382-12.414-7.69-12.167-13.174-25.393-16.299-39.311-1.024-4.565-5.078-7.81-9.757-7.81h-12.982c-1.287 0-2.416-1.129-2.416-2.416v-34.782c0-1.31 1.106-2.416 2.416-2.416h12.982c4.679 0 8.732-3.245 9.757-7.81 3.125-13.918 8.608-27.145 16.299-39.311 2.498-3.952 1.924-9.108-1.382-12.414l-9.185-9.185c-.596-.596-.685-1.322-.685-1.702s.089-1.106.686-1.703l24.597-24.598c.563-.566 1.225-.685 1.681-.685s1.118.119 1.702.706l9.184 9.185c3.308 3.307 8.464 3.88 12.415 1.382 12.151-7.682 25.392-13.177 39.351-16.33 4.56-1.03 7.797-5.081 7.797-9.754v-12.953c0-1.31 1.106-2.416 2.416-2.416h34.752c1.31 0 2.416 1.106 2.416 2.416v12.955c0 4.674 3.237 8.724 7.796 9.754 13.972 3.156 27.198 8.648 39.313 16.325 3.953 2.504 9.113 1.934 12.424-1.376l9.205-9.206c.563-.566 1.226-.685 1.681-.685.456 0 1.118.119 1.706.71l24.602 24.573c.596.596.685 1.322.685 1.702s-.089 1.106-.686 1.703l-9.184 9.185c-3.306 3.306-3.88 8.462-1.382 12.414 7.65 12.103 13.136 25.334 16.303 39.328 1.031 4.557 5.081 7.792 9.753 7.792h12.954c1.31 0 2.416 1.106 2.416 2.416v34.781z"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m382.786 440.321c-3.905 3.905-3.905 10.237 0 14.143 1.953 1.952 4.512 2.929 7.071 2.929s5.118-.977 7.071-2.929l.028-.028c3.905-3.905 3.891-10.223-.015-14.128s-10.25-3.89-14.155.013z"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m429.112 343.45-79.391 40.771c-6.73-6.97-16.16-11.318-26.591-11.318h-54.396c-3.046 0-3.79-.242-3.84-.259-.441-.232-1.835-1.542-2.954-2.594l-.496-.466c-44.008-41.427-81.183-38.802-123.458-22.118-6.84 2.7-6.972 2.706-13.841 2.999l-12.3.009c-3.504-10.571-13.476-18.221-25.207-18.221h-39.996c-14.627 0-26.526 11.913-26.526 26.555v104.969c0 14.626 11.899 26.526 26.526 26.526h39.996c11.73 0 21.701-7.641 25.206-18.199h22.5c1.987 0 1.987 0 4.298.651.84.237 1.862.525 3.182.88l103.494 27.688c4.562 1.232 8.746 2.445 12.793 3.617 13.26 3.842 24.406 7.072 36.023 7.072 13.13 0 26.859-4.126 44.916-16.16.087-.058.174-.118.26-.179l19.758-14.089c4.497-3.207 5.543-9.451 2.336-13.948-3.207-4.498-9.453-5.543-13.947-2.336l-19.627 13.995c-26.204 17.429-37.331 14.207-64.153 6.435-4.132-1.197-8.404-2.435-13.165-3.721l-103.502-27.689c-1.212-.326-2.163-.594-2.943-.814-3.776-1.064-5.188-1.4-9.722-1.4h-21.152v-81.624h10.807c.144 0 .286-.003.43-.009l.57-.024c8.383-.358 10.728-.587 20.33-4.378 37.129-14.652 65.789-16.393 102.419 18.09l.495.465c6.26 5.883 9.865 8.279 20.491 8.279h54.396c6.384 0 11.951 3.544 14.853 8.765.031.058.067.113.099.171 1.296 2.397 2.034 5.139 2.034 8.051 0 9.351-7.619 16.958-16.985 16.958h-88.157c-5.522 0-10 4.477-10 10s4.478 10 10 10h88.157c20.394 0 36.985-16.579 36.985-36.958 0-2.77-.316-5.466-.896-8.063l79.028-40.585c7.48-3.84 17.708-3.428 22.786 4.812 4.492 7.263 2.021 16.917-5.744 22.453l-34.667 24.69c-4.499 3.204-5.549 9.448-2.345 13.947 1.951 2.739 5.029 4.2 8.154 4.2 2.007 0 4.033-.603 5.792-1.855l34.671-24.693c16.466-11.739 21.258-32.917 11.156-49.248-9.934-16.122-30.972-21.324-48.94-12.1zm-335.92 120.327c0 3.538-3.001 6.526-6.554 6.526h-39.996c-3.538 0-6.526-2.989-6.526-6.526v-104.968c0-3.614 2.928-6.555 6.526-6.555h39.996c3.553 0 6.554 3.001 6.554 6.555z"
}));
const longArrowToRightIcon = (label = 'Service') => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 493.356 493.356",
  role: "img",
  "aria-label": label.replace(/(<([^>]+)>)/gi, '')
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M490.498,239.278l-109.632-99.929c-3.046-2.474-6.376-2.95-9.993-1.427c-3.613,1.525-5.427,4.283-5.427,8.282v63.954H9.136 c-2.666,0-4.856,0.855-6.567,2.568C0.859,214.438,0,216.628,0,219.292v54.816c0,2.663,0.855,4.853,2.568,6.563 c1.715,1.712,3.905,2.567,6.567,2.567h356.313v63.953c0,3.812,1.817,6.57,5.428,8.278c3.62,1.529,6.95,0.951,9.996-1.708 l109.632-101.077c1.903-1.902,2.852-4.182,2.852-6.849C493.356,243.367,492.401,241.181,490.498,239.278z"
}));
const titleIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  fill: iconColor,
  d: "M12.25 12a.75.75 0 0 1-.75-.75v-.75h-7v.75a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 3.75 9h8.5a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-.75.75z"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  fill: iconColor,
  d: "M8 18.75a.75.75 0 0 1-.75-.75v-8a.75.75 0 0 1 1.5 0v8a.75.75 0 0 1-.75.75z"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  fill: iconColor,
  d: "M9.25 19h-2.5a.75.75 0 0 1 0-1.5h2.5a.75.75 0 0 1 0 1.5zm11-8.5h-4.5a.75.75 0 0 1 0-1.5h4.5a.75.75 0 0 1 0 1.5zm0 4h-4.5a.75.75 0 0 1 0-1.5h4.5a.75.75 0 0 1 0 1.5zm0 4h-4.5a.75.75 0 0 1 0-1.5h4.5a.75.75 0 0 1 0 1.5z"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  fill: iconColor,
  d: "M21.25 23H2.75A2.752 2.752 0 0 1 0 20.25V3.75A2.752 2.752 0 0 1 2.75 1h18.5A2.752 2.752 0 0 1 24 3.75v16.5A2.752 2.752 0 0 1 21.25 23zM2.75 2.5c-.689 0-1.25.561-1.25 1.25v16.5c0 .689.561 1.25 1.25 1.25h18.5c.689 0 1.25-.561 1.25-1.25V3.75c0-.689-.561-1.25-1.25-1.25z"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  fill: iconColor,
  d: "M23.25 6H.75a.75.75 0 0 1 0-1.5h22.5a.75.75 0 0 1 0 1.5z"
}));

/***/ }),

/***/ "./src/utils/options.js":
/*!******************************!*\
  !*** ./src/utils/options.js ***!
  \******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   animationDirectionOption: () => (/* binding */ animationDirectionOption),
/* harmony export */   filteredLinkPosition: () => (/* binding */ filteredLinkPosition),
/* harmony export */   layouts: () => (/* binding */ layouts)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);

const layouts = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Default", "services-section"),
  value: "default"
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Layout 1", "services-section"),
  value: "layout1"
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Layout 2", "services-section"),
  value: "layout2"
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Layout 3", "services-section"),
  value: "layout3"
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Layout 4", "services-section"),
  value: "layout4"
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Layout 5", "services-section"),
  value: "layout5"
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Layout 6", "services-section"),
  value: "layout6"
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Layout 7", "services-section"),
  value: "layout7"
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Layout 8", "services-section"),
  value: "layout8"
}];
const animationDirectionOption = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Left", "services-section"),
  value: "left"
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Right", "services-section"),
  value: "right"
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Top", "services-section"),
  value: "top"
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Bottom", "services-section"),
  value: "bottom"
}];
const linkPosition = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Service Element", "services-section"),
  value: "service"
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Title", "services-section"),
  value: "title"
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Button", "services-section"),
  value: "button"
}];
const filteredLinkPosition = layout => {
  if (layout === "default" || layout === "layout1") {
    return linkPosition;
  } else {
    return linkPosition.filter(option => option.value !== "button");
  }
};

/***/ }),

/***/ "./src/utils/sanitizeURL.js":
/*!**********************************!*\
  !*** ./src/utils/sanitizeURL.js ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   sanitizeURL: () => (/* binding */ sanitizeURL)
/* harmony export */ });
/**
 * Sanitizes a URL by validating it against a list of safe protocols.
 * Returns an empty string if the URL uses a dangerous protocol
 * (e.g., javascript:, data:, vbscript:).
 *
 * @param {string} url - The URL to sanitize.
 * @returns {string} The original URL if safe, or an empty string if dangerous.
 */
const SAFE_PROTOCOLS = ['http:', 'https:', 'mailto:', 'tel:'];
function sanitizeURL(url) {
  if (!url || typeof url !== 'string') {
    return '';
  }
  const trimmed = url.trim();

  // Allow empty strings
  if (!trimmed) {
    return '';
  }

  // Allow fragment-only links (#, #section, etc.)
  if (trimmed.startsWith('#')) {
    return trimmed;
  }

  // Allow protocol-relative and relative URLs
  if (trimmed.startsWith('/') || trimmed.startsWith('./') || trimmed.startsWith('../')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed, window.location.href);
    if (SAFE_PROTOCOLS.includes(parsed.protocol)) {
      return trimmed;
    }
  } catch (e) {
    // If URL parsing fails, reject the value
    return '';
  }
  return '';
}

/***/ }),

/***/ "./src/utils/themes.js":
/*!*****************************!*\
  !*** ./src/utils/themes.js ***!
  \*****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   themes: () => (/* binding */ themes)
/* harmony export */ });
const themes = () => [{
  label: "Default",
  value: "default",
  content: `<!-- wp:services-section/services {"background":{"color":"#0000","type":"solid"},"itemBorder":{"radius":"15px","width":"0px","style":"solid","color":"#0000","side":"all"},"itemShadow":{"blur":"20px","color":"#0000001a","hOffset":0,"vOffset":0,"spreed":0},"itemHovShadow":{"hOffset":0,"vOffset":0,"blur":"20px","spreed":0,"color":"#0000001a"},"titleTypo":{"fontSize":{"desktop":23,"tablet":20,"mobile":18},"fontWeight":400}} -->
                <!-- wp:services-section/service {"background":{"color":"#0000","type":"solid"},"hoverBG":{"type":"image","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#0000"},"icon":{"class":"fa-brands fa-wordpress","fontSize":70,"colorType":"solid","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"#000"},"iconBorder":{"width":"0px","color":"#0000","side":"all","radius":"0px"}} /-->

                <!-- wp:services-section/service {"background":{"color":"#0000","type":"solid"},"hoverBG":{"type":"image","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#0000"},"icon":{"class":"fa-brands fa-wordpress","fontSize":70,"colorType":"solid","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"#000"},"iconBorder":{"width":"0px","color":"#0000","side":"all","radius":"0px"}} /-->

                <!-- wp:services-section/service {"background":{"color":"#0000","type":"solid"},"hoverBG":{"type":"image","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#0000"},"icon":{"class":"fa-brands fa-wordpress","fontSize":70,"colorType":"solid","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"#000"},"iconBorder":{"width":"0px","color":"#0000","side":"all","radius":"0px"}} /-->
                <!-- /wp:services-section/services -->`
}, {
  label: "Layout-1",
  value: "layout1",
  content: `<!-- wp:services-section/services {"layout":"layout1","background":{"color":"#121212","type":"solid"},"itemBorder":{"radius":"15px","width":"0px","style":"solid","color":"#0000","side":"all"},"itemShadow":{"blur":"20px","color":"#0000001a","hOffset":0,"vOffset":0,"spreed":0},"itemHovShadow":{"hOffset":0,"vOffset":0,"blur":"20px","spreed":0,"color":"#0000001a"},"titleTypo":{"fontSize":{"desktop":23,"tablet":20,"mobile":18},"fontWeight":400}} -->
                <!-- wp:services-section/service {"background":{"color":"#0000","type":"solid"},"hoverBG":{"type":"solid","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#0000"},"icon":{"class":"fa-brands fa-wordpress","fontSize":70,"colorType":"gradient","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"#000"},"iconHovColor":"#7f246b","iconBorder":{"width":"1px","color":"#777","side":"bottom","radius":"0px"},"titleColor":"#fff","titleHovColor":"#fff","descColor":"#777","descHovColor":"#777","linkIn":"title"} /-->

                <!-- wp:services-section/service {"background":{"color":"#0000","type":"solid"},"hoverBG":{"type":"solid","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#0000"},"icon":{"class":"fa-brands fa-wordpress","fontSize":70,"colorType":"gradient","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"#000"},"iconHovColor":"#7f246b","iconBorder":{"width":"1px","color":"#777","side":"bottom","radius":"0px"},"titleColor":"#fff","titleHovColor":"#fff","descColor":"#777","descHovColor":"#777","linkIn":"title"} /-->

                <!-- wp:services-section/service {"background":{"color":"#0000","type":"solid"},"hoverBG":{"type":"solid","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#0000"},"icon":{"class":"fa-brands fa-wordpress","fontSize":70,"colorType":"gradient","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"#000"},"iconHovColor":"#7f246b","iconBorder":{"width":"1px","color":"#777","side":"bottom","radius":"0px"},"titleColor":"#fff","titleHovColor":"#fff","descColor":"#777","descHovColor":"#777","linkIn":"title"} /-->
                <!-- /wp:services-section/services -->`
}, {
  label: "Layout-2",
  value: "layout2",
  content: `<!-- wp:services-section/services {"layout":"layout2","background":{"color":"#0000","type":"solid"},"textAlign":"center","itemBorder":{"radius":"15px","width":"0px","style":"solid","color":"#0000","side":"all"},"itemShadow":{"blur":0,"color":"#0000","hOffset":0,"vOffset":0,"spreed":0},"itemHovShadow":{"hOffset":0,"vOffset":0,"blur":0,"spreed":0,"color":"#0000"},"titleTypo":{"fontSize":{"desktop":23,"tablet":20,"mobile":18},"fontWeight":400}} -->
                <!-- wp:services-section/service {"background":{"color":"#191229","type":"solid"},"hoverBG":{"type":"solid","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#212824"},"icon":{"class":"fa-solid fa-coins","fontSize":70,"colorType":"solid","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"#ffd800"},"iconHovColor":"#76C410","iconBorder":{"width":"0px","color":"#0000","side":"all","radius":"0px"},"titleColor":"#0000","titleHovColor":"#fff","descColor":"#0000","descHovColor":"#fff","linkIn":"service"} /-->

                <!-- wp:services-section/service {"background":{"color":"#191229","type":"solid"},"hoverBG":{"type":"solid","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#212824"},"icon":{"class":"fa-solid fa-coins","fontSize":70,"colorType":"solid","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"#ffd800"},"iconHovColor":"#76C410","iconBorder":{"width":"0px","color":"#0000","side":"all","radius":"0px"},"titleColor":"#0000","titleHovColor":"#fff","descColor":"#0000","descHovColor":"#fff","linkIn":"service"} /-->

                <!-- wp:services-section/service {"background":{"color":"#191229","type":"solid"},"hoverBG":{"type":"solid","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#212824"},"icon":{"class":"fa-solid fa-coins","fontSize":70,"colorType":"solid","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"#ffd800"},"iconHovColor":"#76C410","iconBorder":{"width":"0px","color":"#0000","side":"all","radius":"0px"},"titleColor":"#0000","titleHovColor":"#fff","descColor":"#0000","descHovColor":"#fff","linkIn":"service"} /-->
                <!-- /wp:services-section/services -->`
}, {
  label: "Layout-3",
  value: "layout3",
  content: `<!-- wp:services-section/services {"layout":"layout3","background":{"color":"#0000","type":"solid"},"itemBorder":{"radius":"15px","width":"0px","style":"solid","color":"#0000","side":"all"},"itemShadow":{"blur":0,"color":"#0000","hOffset":0,"vOffset":0,"spreed":0},"itemHovShadow":{"hOffset":0,"vOffset":0,"blur":0,"spreed":0,"color":"#0000"},"titleTypo":{"fontSize":{"desktop":23,"tablet":20,"mobile":18},"fontWeight":700}} -->
                <!-- wp:services-section/service {"background":{"color":"#F7F2F296","type":"solid"},"hoverBG":{"type":"solid","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#212824"},"icon":{"class":"fas fa-laptop-code","fontSize":30,"colorType":"solid","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"#fff"},"iconHovColor":"#ff4500","iconBgColor":"#ff4500","iconBgHovColor":"#ffff","iconBorder":{"width":"0px","color":"#0000","side":"all","radius":"5px"},"titleHovColor":"#fff","descHovColor":"#fff","circleBefore":{"width":"150px","height":"150px","bg":"#ff4500","opacity":0.5,"hovOpacity":1,"border":{"width":"6px","style":"solid","color":"#504f93","radius":"50%"}},"linkIn":"service"} /-->

                <!-- wp:services-section/service {"background":{"color":"#F7F2F296","type":"solid"},"hoverBG":{"type":"solid","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#212824"},"icon":{"class":"fas fa-laptop-code","fontSize":30,"colorType":"solid","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"#fff"},"iconHovColor":"#ff4500","iconBgColor":"#ff4500","iconBgHovColor":"#ffff","iconBorder":{"width":"0px","color":"#0000","side":"all","radius":"5px"},"titleHovColor":"#fff","descHovColor":"#fff","circleBefore":{"width":"150px","height":"150px","bg":"#ff4500","opacity":0.5,"hovOpacity":1,"border":{"width":"6px","style":"solid","color":"#504f93","radius":"50%"}},"linkIn":"service"} /-->

                <!-- wp:services-section/service {"background":{"color":"#F7F2F296","type":"solid"},"hoverBG":{"type":"solid","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#212824"},"icon":{"class":"fas fa-laptop-code","fontSize":30,"colorType":"solid","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"#fff"},"iconHovColor":"#ff4500","iconBgColor":"#ff4500","iconBgHovColor":"#ffff","iconBorder":{"width":"0px","color":"#0000","side":"all","radius":"5px"},"titleHovColor":"#fff","descHovColor":"#fff","circleBefore":{"width":"150px","height":"150px","bg":"#ff4500","opacity":0.5,"hovOpacity":1,"border":{"width":"6px","style":"solid","color":"#504f93","radius":"50%"}},"linkIn":"service"} /-->
                <!-- /wp:services-section/services -->`
}, {
  label: "Layout-4",
  value: "layout4",
  content: `<!-- wp:services-section/services {"layout":"layout4","background":{"color":"#0000","type":"solid"},"itemBorder":{"radius":"0px","width":"5px","style":"solid","color":"#37473A","side":"left"},"itemShadow":{"blur":"10px","color":"#cccccc","hOffset":0,"vOffset":0,"spreed":0},"itemHovShadow":{"hOffset":0,"vOffset":0,"blur":"10px","spreed":0,"color":"#cccccc"},"iconPadding":{"side":4,"bottom":"0px"},"titleTypo":{"fontSize":{"desktop":23,"tablet":20,"mobile":18},"fontWeight":600}} -->
                <!-- wp:services-section/service {"background":{"color":"#ffffff","type":"solid"},"hoverBG":{"type":"solid","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#0000"},"icon":{"class":"fa-solid fa-cubes","fontSize":40,"colorType":"solid","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"#ffffff"},"iconHovColor":"#37473A","iconBgColor":"#37473A","iconBgHovColor":"#ffffff","iconBorder":{"width":"0px","color":"#0000","side":"all","radius":"50%"},"titleHovColor":"#ffffff","descHovColor":"#ffffff","linkIn":"service"} /-->

                <!-- wp:services-section/service {"background":{"color":"#ffffff","type":"solid"},"hoverBG":{"type":"solid","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#0000"},"icon":{"class":"fa-solid fa-cubes","fontSize":40,"colorType":"solid","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"#ffffff"},"iconHovColor":"#37473A","iconBgColor":"#37473A","iconBgHovColor":"#ffffff","iconBorder":{"width":"0px","color":"#0000","side":"all","radius":"50%"},"titleHovColor":"#ffffff","descHovColor":"#ffffff","linkIn":"service"} /-->

                <!-- wp:services-section/service {"background":{"color":"#ffffff","type":"solid"},"hoverBG":{"type":"solid","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#0000"},"icon":{"class":"fa-solid fa-cubes","fontSize":40,"colorType":"solid","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"#ffffff"},"iconHovColor":"#37473A","iconBgColor":"#37473A","iconBgHovColor":"#ffffff","iconBorder":{"width":"0px","color":"#0000","side":"all","radius":"50%"},"titleHovColor":"#ffffff","descHovColor":"#ffffff","linkIn":"service"} /-->
                <!-- /wp:services-section/services -->`
}, {
  label: "Layout-5",
  value: "layout5",
  content: `<!-- wp:services-section/services {"layout":"layout5","background":{"color":"#0000","type":"solid"},"textAlign":"center","itemBorder":{"radius":"150px","width":"0px","style":"solid","color":"#37473A","side":"all"},"itemShadow":{"blur":"7px","color":"rgba(0, 0, 0, 0.2)","hOffset":0,"vOffset":"12px","spreed":"-7px"},"iconPadding":{"side":4,"bottom":"0px"},"titleTypo":{"fontSize":{"desktop":23,"tablet":20,"mobile":18},"fontWeight":600}} -->
                <!-- wp:services-section/service {"background":{"color":"#ffffff","type":"gradient","gradient":"linear-gradient(transparent 65%, #fa5b0f 65%)"},"hoverBG":{"type":"solid","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#0000"},"icon":{"class":"fa-brands fa-java","fontSize":50,"colorType":"solid","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"#fff"},"iconHovColor":"#fff","iconBgColor":"#fa5b0f","iconBgHovColor":"#fa5b0f","iconBorder":{"width":"0px","color":"#0000","side":"all","radius":""},"titleColor":"#fff","titleHovColor":"#fff","descColor":"#fff","descHovColor":"#fff","linkIn":"title"} /-->

                <!-- wp:services-section/service {"background":{"color":"#ffffff","type":"gradient","gradient":"linear-gradient(transparent 65%, #fa5b0f 65%)"},"hoverBG":{"type":"solid","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#0000"},"icon":{"class":"fa-brands fa-java","fontSize":50,"colorType":"solid","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"#fff"},"iconHovColor":"#fff","iconBgColor":"#fa5b0f","iconBgHovColor":"#fa5b0f","iconBorder":{"width":"0px","color":"#0000","side":"all","radius":""},"titleColor":"#fff","titleHovColor":"#fff","descColor":"#fff","descHovColor":"#fff","linkIn":"title"} /-->

                <!-- wp:services-section/service {"background":{"color":"#ffffff","type":"gradient","gradient":"linear-gradient(transparent 65%, #fa5b0f 65%)"},"hoverBG":{"type":"solid","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#0000"},"icon":{"class":"fa-brands fa-java","fontSize":50,"colorType":"solid","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"#fff"},"iconHovColor":"#fff","iconBgColor":"#fa5b0f","iconBgHovColor":"#fa5b0f","iconBorder":{"width":"0px","color":"#0000","side":"all","radius":""},"titleColor":"#fff","titleHovColor":"#fff","descColor":"#fff","descHovColor":"#fff","linkIn":"title"} /-->
                <!-- /wp:services-section/services -->`
}, {
  label: "Layout-6",
  value: "layout6",
  content: `<!-- wp:services-section/services {"layout":"layout6","background":{"color":"#0000","type":"solid"},"textAlign":"center","itemBorder":{"radius":"20px","width":"0px","style":"solid","color":"#37473A","side":"all"},"itemShadow":{"blur":0,"color":"#0000","hOffset":0,"vOffset":0,"spreed":0},"itemHovShadow":{"hOffset":0,"vOffset":0,"blur":0,"spreed":0,"color":"#0000"},"iconPadding":{"side":4,"bottom":"0px"},"titleTypo":{"fontSize":{"desktop":23,"tablet":20,"mobile":18},"fontWeight":700}} -->
                <!-- wp:services-section/service {"background":{"color":"#249eff","type":"solid","gradient":"linear-gradient(transparent 65%, #fa5b0f 65%)"},"hoverBG":{"type":"solid","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#249eff"},"icon":{"class":"fa-solid fa-charging-station","fontSize":60,"colorType":"solid","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"#249eff"},"iconHovColor":"#fff","iconBorder":{"width":"0px","color":"#0000","side":"all","radius":""},"titleColor":"#ffffff","titleHovColor":"#ffffff","descColor":"#f6f6f6","descHovColor":"#f6f6f6","linkIn":"title"} /-->

                <!-- wp:services-section/service {"background":{"color":"#249eff","type":"solid","gradient":"linear-gradient(transparent 65%, #fa5b0f 65%)"},"hoverBG":{"type":"solid","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#249eff"},"icon":{"class":"fa-solid fa-charging-station","fontSize":60,"colorType":"solid","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"#249eff"},"iconHovColor":"#fff","iconBorder":{"width":"0px","color":"#0000","side":"all","radius":""},"titleColor":"#ffffff","titleHovColor":"#ffffff","descColor":"#f6f6f6","descHovColor":"#f6f6f6","linkIn":"title"} /-->

                <!-- wp:services-section/service {"background":{"color":"#249eff","type":"solid","gradient":"linear-gradient(transparent 65%, #fa5b0f 65%)"},"hoverBG":{"type":"solid","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#249eff"},"icon":{"class":"fa-solid fa-charging-station","fontSize":60,"colorType":"solid","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"#249eff"},"iconHovColor":"#fff","iconBorder":{"width":"0px","color":"#0000","side":"all","radius":""},"titleColor":"#ffffff","titleHovColor":"#ffffff","descColor":"#f6f6f6","descHovColor":"#f6f6f6","linkIn":"title"} /-->
                <!-- /wp:services-section/services -->`
}, {
  label: "Layout-7",
  value: "layout7",
  content: `<!-- wp:services-section/services {"layout":"layout7","background":{"color":"#0000","type":"solid"},"textAlign":"center","itemBorder":{"radius":"10px","width":"0px","style":"solid","color":"#37473A","side":"all"},"itemShadow":{"blur":"8px","color":"rgba(0, 0, 0, 0.1)","hOffset":0,"vOffset":"4px","spreed":0},"itemHovShadow":{"hOffset":0,"vOffset":"8px","blur":"16px","spreed":0,"color":"rgba(0, 0, 0, 0.2)"},"iconPadding":{"side":4,"bottom":"0px"},"titleTypo":{"fontSize":{"desktop":23,"tablet":20,"mobile":18},"fontWeight":600}} -->
                <!-- wp:services-section/service {"background":{"color":"#9CD6A661","type":"solid","gradient":"linear-gradient(transparent 65%, #fa5b0f 65%)"},"hoverBG":{"type":"solid","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#b9d1bd61"},"icon":{"class":"fa-brands fa-wordpress","fontSize":50,"colorType":"solid","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"white"},"iconHovColor":"white","iconBgColor":"#5DBB6DA6","iconBgHovColor":"#7EA384F2","iconBorder":{"width":"0px","color":"#0000","side":"all","radius":"10px"},"titleColor":"#555","titleHovColor":"#555","descColor":"#555","descHovColor":"#555","linkIn":"service"} /-->

                <!-- wp:services-section/service {"background":{"color":"#9CD6A661","type":"solid","gradient":"linear-gradient(transparent 65%, #fa5b0f 65%)"},"hoverBG":{"type":"solid","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#b9d1bd61"},"icon":{"class":"fa-brands fa-wordpress","fontSize":50,"colorType":"solid","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"white"},"iconHovColor":"white","iconBgColor":"#5DBB6DA6","iconBgHovColor":"#7EA384F2","iconBorder":{"width":"0px","color":"#0000","side":"all","radius":"10px"},"titleColor":"#555","titleHovColor":"#555","descColor":"#555","descHovColor":"#555","linkIn":"service"} /-->

                <!-- wp:services-section/service {"background":{"color":"#9CD6A661","type":"solid","gradient":"linear-gradient(transparent 65%, #fa5b0f 65%)"},"hoverBG":{"type":"solid","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#b9d1bd61"},"icon":{"class":"fa-brands fa-wordpress","fontSize":50,"colorType":"solid","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"white"},"iconHovColor":"white","iconBgColor":"#5DBB6DA6","iconBgHovColor":"#7EA384F2","iconBorder":{"width":"0px","color":"#0000","side":"all","radius":"10px"},"titleColor":"#555","titleHovColor":"#555","descColor":"#555","descHovColor":"#555","linkIn":"service"} /-->
                <!-- /wp:services-section/services -->`
}, {
  label: "Layout-8",
  value: "layout8",
  content: `<!-- wp:services-section/services {"layout":"layout8","background":{"color":"#0000","type":"solid"},"itemBorder":{"radius":"8px","width":"0px","style":"solid","color":"#37473A","side":"all"},"itemShadow":{"blur":"15px","color":"rgba(0, 0, 0, 0.05)","hOffset":0,"vOffset":"5px","spreed":0},"itemHovShadow":{"hOffset":0,"vOffset":"15px","blur":"30px","spreed":0,"color":"rgba(0, 0, 0, 0.1)"},"iconPadding":{"side":4,"bottom":"0px"},"titleTypo":{"fontSize":{"desktop":23,"tablet":20,"mobile":18},"fontWeight":600}} -->
                <!-- wp:services-section/service {"background":{"color":"#B7C0B473","type":"solid","gradient":"linear-gradient(transparent 65%, #fa5b0f 65%)"},"hoverBG":{"type":"solid","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#0000"},"icon":{"class":"fa-solid fa-bag-shopping","fontSize":50,"colorType":"solid","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"#21759b"},"iconHovColor":"white","iconBgColor":"#f0f9ff","iconBgHovColor":"#21759b","iconBorder":{"width":"0px","color":"#0000","side":"all","radius":"50%"},"titleColor":"#23282d","titleHovColor":"#21759b","descColor":"#646970","descHovColor":"#646970","linkIn":"service"} /-->

                <!-- wp:services-section/service {"background":{"color":"#B7C0B473","type":"solid","gradient":"linear-gradient(transparent 65%, #fa5b0f 65%)"},"hoverBG":{"type":"solid","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#0000"},"icon":{"class":"fa-solid fa-bag-shopping","fontSize":50,"colorType":"solid","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"#21759b"},"iconHovColor":"white","iconBgColor":"#f0f9ff","iconBgHovColor":"#21759b","iconBorder":{"width":"0px","color":"#0000","side":"all","radius":"50%"},"titleColor":"#23282d","titleHovColor":"#21759b","descColor":"#646970","descHovColor":"#646970","linkIn":"service"} /-->

                <!-- wp:services-section/service {"background":{"color":"#B7C0B473","type":"solid","gradient":"linear-gradient(transparent 65%, #fa5b0f 65%)"},"hoverBG":{"type":"solid","image":{"url":"ssb-default-hover-bg"},"overlayColor":"#0000","position":"bottom left","size":"auto","repeat":"no-repeat","color":"#0000"},"icon":{"class":"fa-solid fa-bag-shopping","fontSize":50,"colorType":"solid","gradient":"linear-gradient(135deg, #7f246b, #c70d2b)","color":"#21759b"},"iconHovColor":"white","iconBgColor":"#f0f9ff","iconBgHovColor":"#21759b","iconBorder":{"width":"0px","color":"#0000","side":"all","radius":"50%"},"titleColor":"#23282d","titleHovColor":"#21759b","descColor":"#646970","descHovColor":"#646970","linkIn":"service"} /-->
                <!-- /wp:services-section/services -->`
}];

/***/ }),

/***/ "@wordpress/block-editor":
/*!*************************************!*\
  !*** external ["wp","blockEditor"] ***!
  \*************************************/
/***/ ((module) => {

module.exports = window["wp"]["blockEditor"];

/***/ }),

/***/ "@wordpress/blocks":
/*!********************************!*\
  !*** external ["wp","blocks"] ***!
  \********************************/
/***/ ((module) => {

module.exports = window["wp"]["blocks"];

/***/ }),

/***/ "@wordpress/components":
/*!************************************!*\
  !*** external ["wp","components"] ***!
  \************************************/
/***/ ((module) => {

module.exports = window["wp"]["components"];

/***/ }),

/***/ "@wordpress/compose":
/*!*********************************!*\
  !*** external ["wp","compose"] ***!
  \*********************************/
/***/ ((module) => {

module.exports = window["wp"]["compose"];

/***/ }),

/***/ "@wordpress/data":
/*!******************************!*\
  !*** external ["wp","data"] ***!
  \******************************/
/***/ ((module) => {

module.exports = window["wp"]["data"];

/***/ }),

/***/ "@wordpress/element":
/*!*********************************!*\
  !*** external ["wp","element"] ***!
  \*********************************/
/***/ ((module) => {

module.exports = window["wp"]["element"];

/***/ }),

/***/ "@wordpress/i18n":
/*!******************************!*\
  !*** external ["wp","i18n"] ***!
  \******************************/
/***/ ((module) => {

module.exports = window["wp"]["i18n"];

/***/ }),

/***/ "@wordpress/keyboard-shortcuts":
/*!*******************************************!*\
  !*** external ["wp","keyboardShortcuts"] ***!
  \*******************************************/
/***/ ((module) => {

module.exports = window["wp"]["keyboardShortcuts"];

/***/ }),

/***/ "react":
/*!************************!*\
  !*** external "React" ***!
  \************************/
/***/ ((module) => {

module.exports = window["React"];

/***/ }),

/***/ "react-dom":
/*!***************************!*\
  !*** external "ReactDOM" ***!
  \***************************/
/***/ ((module) => {

module.exports = window["ReactDOM"];

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/create fake namespace object */
/******/ 	(() => {
/******/ 		var getProto = Object.getPrototypeOf ? (obj) => (Object.getPrototypeOf(obj)) : (obj) => (obj.__proto__);
/******/ 		var leafPrototypes;
/******/ 		// create a fake namespace object
/******/ 		// mode & 1: value is a module id, require it
/******/ 		// mode & 2: merge all properties of value into the ns
/******/ 		// mode & 4: return value when already ns object
/******/ 		// mode & 16: return value when it's Promise-like
/******/ 		// mode & 8|1: behave like require
/******/ 		__webpack_require__.t = function(value, mode) {
/******/ 			if(mode & 1) value = this(value);
/******/ 			if(mode & 8) return value;
/******/ 			if(typeof value === 'object' && value) {
/******/ 				if((mode & 4) && value.__esModule) return value;
/******/ 				if((mode & 16) && typeof value.then === 'function') return value;
/******/ 			}
/******/ 			var ns = Object.create(null);
/******/ 			__webpack_require__.r(ns);
/******/ 			var def = {};
/******/ 			leafPrototypes = leafPrototypes || [null, getProto({}), getProto([]), getProto(getProto)];
/******/ 			for(var current = mode & 2 && value; typeof current == 'object' && !~leafPrototypes.indexOf(current); current = getProto(current)) {
/******/ 				Object.getOwnPropertyNames(current).forEach((key) => (def[key] = () => (value[key])));
/******/ 			}
/******/ 			def['default'] = () => (value);
/******/ 			__webpack_require__.d(ns, def);
/******/ 			return ns;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/ensure chunk */
/******/ 	(() => {
/******/ 		__webpack_require__.f = {};
/******/ 		// This file contains only the entry chunk.
/******/ 		// The chunk loading function for additional chunks
/******/ 		__webpack_require__.e = (chunkId) => {
/******/ 			return Promise.all(Object.keys(__webpack_require__.f).reduce((promises, key) => {
/******/ 				__webpack_require__.f[key](chunkId, promises);
/******/ 				return promises;
/******/ 			}, []));
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/get javascript chunk filename */
/******/ 	(() => {
/******/ 		// This function allow to reference async chunks
/******/ 		__webpack_require__.u = (chunkId) => {
/******/ 			// return url for filenames based on template
/******/ 			return "" + chunkId + ".js";
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/get mini-css chunk filename */
/******/ 	(() => {
/******/ 		// This function allow to reference async chunks
/******/ 		__webpack_require__.miniCssF = (chunkId) => {
/******/ 			// return url for filenames based on template
/******/ 			return undefined;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/load script */
/******/ 	(() => {
/******/ 		var inProgress = {};
/******/ 		var dataWebpackPrefix = "services-section:";
/******/ 		// loadScript function to load a script via script tag
/******/ 		__webpack_require__.l = (url, done, key, chunkId) => {
/******/ 			if(inProgress[url]) { inProgress[url].push(done); return; }
/******/ 			var script, needAttach;
/******/ 			if(key !== undefined) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				for(var i = 0; i < scripts.length; i++) {
/******/ 					var s = scripts[i];
/******/ 					if(s.getAttribute("src") == url || s.getAttribute("data-webpack") == dataWebpackPrefix + key) { script = s; break; }
/******/ 				}
/******/ 			}
/******/ 			if(!script) {
/******/ 				needAttach = true;
/******/ 				script = document.createElement('script');
/******/ 		
/******/ 				script.charset = 'utf-8';
/******/ 				script.timeout = 120;
/******/ 				if (__webpack_require__.nc) {
/******/ 					script.setAttribute("nonce", __webpack_require__.nc);
/******/ 				}
/******/ 				script.setAttribute("data-webpack", dataWebpackPrefix + key);
/******/ 		
/******/ 				script.src = url;
/******/ 			}
/******/ 			inProgress[url] = [done];
/******/ 			var onScriptComplete = (prev, event) => {
/******/ 				// avoid mem leaks in IE.
/******/ 				script.onerror = script.onload = null;
/******/ 				clearTimeout(timeout);
/******/ 				var doneFns = inProgress[url];
/******/ 				delete inProgress[url];
/******/ 				script.parentNode && script.parentNode.removeChild(script);
/******/ 				doneFns && doneFns.forEach((fn) => (fn(event)));
/******/ 				if(prev) return prev(event);
/******/ 			}
/******/ 			var timeout = setTimeout(onScriptComplete.bind(null, undefined, { type: 'timeout', target: script }), 120000);
/******/ 			script.onerror = onScriptComplete.bind(null, script.onerror);
/******/ 			script.onload = onScriptComplete.bind(null, script.onload);
/******/ 			needAttach && document.head.appendChild(script);
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl + "../../";
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			"blocks/services/index": 0
/******/ 		};
/******/ 		
/******/ 		__webpack_require__.f.j = (chunkId, promises) => {
/******/ 				// JSONP chunk loading for javascript
/******/ 				var installedChunkData = __webpack_require__.o(installedChunks, chunkId) ? installedChunks[chunkId] : undefined;
/******/ 				if(installedChunkData !== 0) { // 0 means "already installed".
/******/ 		
/******/ 					// a Promise means "currently loading".
/******/ 					if(installedChunkData) {
/******/ 						promises.push(installedChunkData[2]);
/******/ 					} else {
/******/ 						if(true) { // all chunks have JS
/******/ 							// setup Promise in chunk cache
/******/ 							var promise = new Promise((resolve, reject) => (installedChunkData = installedChunks[chunkId] = [resolve, reject]));
/******/ 							promises.push(installedChunkData[2] = promise);
/******/ 		
/******/ 							// start chunk loading
/******/ 							var url = __webpack_require__.p + __webpack_require__.u(chunkId);
/******/ 							// create error before stack unwound to get useful stacktrace later
/******/ 							var error = new Error();
/******/ 							var loadingEnded = (event) => {
/******/ 								if(__webpack_require__.o(installedChunks, chunkId)) {
/******/ 									installedChunkData = installedChunks[chunkId];
/******/ 									if(installedChunkData !== 0) installedChunks[chunkId] = undefined;
/******/ 									if(installedChunkData) {
/******/ 										var errorType = event && (event.type === 'load' ? 'missing' : event.type);
/******/ 										var realSrc = event && event.target && event.target.src;
/******/ 										error.message = 'Loading chunk ' + chunkId + ' failed.\n(' + errorType + ': ' + realSrc + ')';
/******/ 										error.name = 'ChunkLoadError';
/******/ 										error.type = errorType;
/******/ 										error.request = realSrc;
/******/ 										installedChunkData[1](error);
/******/ 									}
/******/ 								}
/******/ 							};
/******/ 							__webpack_require__.l(url, loadingEnded, "chunk-" + chunkId, chunkId);
/******/ 						}
/******/ 					}
/******/ 				}
/******/ 		};
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		// no on chunks loaded
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		var webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			var [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 		
/******/ 		}
/******/ 		
/******/ 		var chunkLoadingGlobal = globalThis["webpackChunkservices_section"] = globalThis["webpackChunkservices_section"] || [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!**************************************!*\
  !*** ./src/blocks/services/index.js ***!
  \**************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _editor_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./editor.scss */ "./src/blocks/services/editor.scss");
/* harmony import */ var _service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../service */ "./src/blocks/service/index.js");
/* harmony import */ var _block_json__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./block.json */ "./src/blocks/services/block.json");
/* harmony import */ var _Components_Backend_Edit__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./Components/Backend/Edit */ "./src/blocks/services/Components/Backend/Edit.js");
/* harmony import */ var _utils_icons__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../utils/icons */ "./src/utils/icons.js");








(0,_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__.registerBlockType)(_block_json__WEBPACK_IMPORTED_MODULE_5__, {
  icon: _utils_icons__WEBPACK_IMPORTED_MODULE_7__.servicesIcon,
  edit: _Components_Backend_Edit__WEBPACK_IMPORTED_MODULE_6__["default"],
  save: () => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__.InnerBlocks.Content, null)
});
})();

/******/ })()
;
//# sourceMappingURL=index.js.map