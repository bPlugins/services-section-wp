import { useState } from "react";
import { __ } from "@wordpress/i18n";
import { withSelect, dispatch } from "@wordpress/data";
import {
  AlignmentToolbar,
  BlockControls,
  InspectorControls,
} from "@wordpress/block-editor";
import {
  PanelBody,
  PanelRow,
  RangeControl,
  SelectControl,
  __experimentalUnitControl as UnitControl,
} from "@wordpress/components";

import {
  Label,
  Background,
  Device,
  HelpPanel,
  ColorControl,
  BplBlockPreview,
} from "../../../../../../../bpl-tools/Components";
import { pxUnit, emUnit } from "../../../../../../../bpl-tools/utils/options";
import AdvertiseCard from "../../../../../../../bpl-tools/ProControls/AdvertiseCard";

import { filteredLinkPosition, layouts } from "../../../../../utils/options";
import {
  handleLayoutAttributes,
  pluginSlug,
  servicesDocs,
} from "../../../../../utils/data";
import { themes } from "../../../../../utils/themes";

// Layouts that can be chosen from the "Choose a Layout" select.
const selectableLayouts = ["default", "layout1"];

const Settings = ({ attributes, setAttributes, siteURL, innerBlocks, device, clientId }) => {
  const {
    layout,
    columns,
    background,
    textAlign,
    itemHeight,
    showBorderDiv = true,
    borderDivBg = "#21759b"
  } = attributes;

  const pricingLink = `${siteURL}/wp-admin/edit.php?post_type=services_section&page=ssb_demo_page#/pricing`;

  // A layout applied from a toolbar template stays listed so the select shows it.
  const layoutOptions = layouts.filter(({ value }) => selectableLayouts.includes(value) || value === layout);

  const childAttributes = innerBlocks && innerBlocks[0]?.attributes;
  const [linkIn, setLinkIn] = useState(childAttributes?.linkIn);

  const setChildAttributes = (args) =>
    innerBlocks.forEach((block) => {
      dispatch("core/block-editor").updateBlockAttributes(block.clientId, args);
    });

  return (
    <>
      <InspectorControls>
        <HelpPanel slug={pluginSlug} docsLink={servicesDocs} />

        <PanelBody
          className="bPlPanelBody"
          title={__("Layout Settings", "services-section")}
        >
          <SelectControl
            label={__("Choose a Layout:", "services-section")}
            labelPosition="left"
            help={__(
              "Some settings will be change when you will change the layout.",
              "services-section"
            )}
            value={layout}
            onChange={(val) =>
              handleLayoutAttributes({
                attributes,
                setAttributes,
                val,
                dispatch,
                innerBlocks,
              })
            }
            options={layoutOptions}
          />

          <PanelRow className="mt20">
            <Label className="mb5">{__("Columns:", "services-section")}</Label>
            <Device />
          </PanelRow>
          <RangeControl
            value={columns[device]}
            onChange={(val) => {
              setAttributes({ columns: { ...columns, [device]: val } });
            }}
            min={1}
            max={6}
            step={1}
            beforeIcon="grid-view"
          />

          <Background
            label={__("Background:", "services-section")}
            value={background}
            onChange={(val) => setAttributes({ background: val })}
            defaults={{ color: "#0000" }}
          />

          <AdvertiseCard className="mt20" planLink={pricingLink} />
        </PanelBody>

        <PanelBody
          className="bPlPanelBody"
          title={__("Item Settings", "services-section")}
          initialOpen={false}
        >
          <UnitControl
            label={__("Min Height:", "services-section")}
            labelPosition="left"
            value={itemHeight}
            onChange={(val) => setAttributes({ itemHeight: val })}
            units={[pxUnit(), emUnit()]}
          />

          {layout === "layout8" && showBorderDiv && (
            <ColorControl
              label={__("Border Div Background", "services-section")}
              value={borderDivBg}
              onChange={(val) => setAttributes({ borderDivBg: val })}
            />
          )}

          <PanelRow className="mt20">
            <Label className="">{__("Link In:", "services-section")}</Label>
            <SelectControl
              value={linkIn}
              onChange={(val) => {
                setChildAttributes({ linkIn: val });
                setLinkIn(val);
              }}
              options={filteredLinkPosition(layout)}
            />
          </PanelRow>

          <AdvertiseCard className="mt20" planLink={pricingLink} />
        </PanelBody>

        <PanelBody
          className="bPlPanelBody"
          title={__("Elements Settings", "services-section")}
          initialOpen={false}
        >
          <AdvertiseCard planLink={pricingLink} />
        </PanelBody>
      </InspectorControls>

      <BlockControls>
        <AlignmentToolbar
          value={textAlign}
          onChange={(val) => setAttributes({ textAlign: val })}
        />
        <BplBlockPreview
          blocks={themes()}
          clientId={clientId}
          value={layout}
        />
      </BlockControls>
    </>
  );
};

export default withSelect((select, ownProps) => {
  const { getBlocksByClientId } = select("core/block-editor");
  const { getDeviceType } = select("core/editor");
  const { getSite } = select("core");

  return {
    innerBlocks: getBlocksByClientId(ownProps?.clientId)?.[0]?.innerBlocks || [],
    device: getDeviceType()?.toLowerCase(),
    siteURL: getSite()?.url || ""
  };
})(Settings);
