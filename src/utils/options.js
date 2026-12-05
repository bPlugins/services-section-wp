import { __ } from "@wordpress/i18n";

import { selectableBlocks } from "./blocks";

/**
 * Buttons rendered by the parent selector block (src/blocks/parent/Edit.js).
 *
 * Derived from the block registry so a new block never has to be listed twice.
 * `className` doubles as the build/blocks folder name, which is what the selector
 * matches against SSB_BLOCK_DATA.disabledBlocks and what the per-block button
 * colours in parent/editor.scss key off.
 */
export const servicesTemplates = selectableBlocks.map(({ name, block, title, icon }) => ({
  name: title,
  block,
  icon,
  className: name,
}));

export const layouts = [
  { label: __("Default", "services-section"), value: "default" },
  { label: __("Layout 1", "services-section"), value: "layout1" },
  { label: __("Layout 2", "services-section"), value: "layout2" },
  { label: __("Layout 3", "services-section"), value: "layout3" },
  { label: __("Layout 4", "services-section"), value: "layout4" },
  { label: __("Layout 5", "services-section"), value: "layout5" },
  { label: __("Layout 6", "services-section"), value: "layout6" },
  { label: __("Layout 7", "services-section"), value: "layout7" },
  { label: __("Layout 8", "services-section"), value: "layout8" }
];

export const animationDirectionOption = [
  { label: __("Left", "services-section"), value: "left" },
  { label: __("Right", "services-section"), value: "right" },
  { label: __("Top", "services-section"), value: "top" },
  { label: __("Bottom", "services-section"), value: "bottom" },
]

 const linkPosition = [
  { label: __("Service Element", "services-section"), value: "service" },
  { label: __("Title", "services-section"), value: "title" },
  { label: __("Button", "services-section"), value: "button" },
];

export const filteredLinkPosition = (layout) => {
  if (layout === "default" || layout === "layout1") {
    return linkPosition;
  } else {
    return linkPosition.filter((option) => option.value !== "button");
  }
};

