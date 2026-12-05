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
  ToggleControl,
  __experimentalUnitControl as UnitControl,
} from "@wordpress/components";

import {
  Label,
  Background,
  Device,
  Typography,
  HelpPanel,
  ColorControl,
  BplBlockPreview,
} from "../../../../../../../bpl-tools/Components";
import {
  BorderControl,
  SpaceControl,
  ShadowControl,
} from "../../../../../../../bpl-tools/Components/Deprecated";
import {
  pxUnit,
  perUnit,
  emUnit,
} from "../../../../../../../bpl-tools/utils/options";

import {
  animationDirectionOption,
  filteredLinkPosition,
  layouts,
} from "../../../../../utils/options";
import {
  handleLayoutAttributes,
  pluginSlug,
  servicesDocs,
} from "../../../../../utils/data";
import { SelectControlPro, BControlPro, AboutProModal } from "../../../../../../../bpl-tools/ProControls";
import { themes } from "../../../../../utils/themes";

const Settings = ({ attributes, setAttributes, isPremium, siteURL, innerBlocks, device, clientId }) => {
  const {
    layout,
    columns,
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

  const siteLocation = `${siteURL}/wp-admin/edit.php?post_type=services_section&page=ssb_demo_page#pricing`;
  const [isProModalOpen, setIsProModalOpen] = useState(false);
  const premiumProps = { isPremium, setIsProModalOpen };

  const childAttributes = innerBlocks && innerBlocks[0]?.attributes;
  const [isIcon, setIsIcon] = useState(childAttributes?.isIcon);
  const [isTitle, setIsTitle] = useState(childAttributes?.isTitle);
  const [isDesc, setIsDesc] = useState(childAttributes?.isDesc);
  const [linkIn, setLinkIn] = useState(childAttributes?.linkIn);
  const [isLink, setIsLink] = useState(childAttributes?.isLink || true);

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
          <SelectControlPro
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
            options={layouts}
            Component={SelectControl}
            {...premiumProps}
            proValues={["layout2", "layout3", "layout4", "layout5", "layout6", "layout7", "layout8"]}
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

          <BControlPro
            className="mt20"
            label={__("Column Gap:", "services-section")}
            labelPosition="left"
            value={columnGap}
            onChange={(val) => setAttributes({ columnGap: val })}
            units={[pxUnit(), perUnit(), emUnit()]}
            Component={UnitControl}
            {...premiumProps}
          />

          <BControlPro
            className="mt20"
            label={__("Row Gap:", "services-section")}
            labelPosition="left"
            value={rowGap}
            onChange={(val) => setAttributes({ rowGap: val })}
            units={[pxUnit(), perUnit(), emUnit()]}
            Component={UnitControl}
            {...premiumProps}
          />

          <Background
            label={__("Background:", "services-section")}
            value={background}
            onChange={(val) => setAttributes({ background: val })}
            defaults={{ color: "#0000" }}
          />
          <BControlPro
            className="mt10"
            label={__("Padding:", "services-section")}
            value={padding}
            onChange={(val) => setAttributes({ padding: val })}
            defaults={{
              side: 4,
            }}
            Component={SpaceControl}
            {...premiumProps}
          />
          <BControlPro
            className="mt10"
            label={__("Border", "services-section")}
            value={border}
            onChange={(val) => setAttributes({ border: val })}
            Component={BorderControl}
            {...premiumProps}
          />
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

          <BControlPro
            className="mt20"
            label={__("Padding:", "services-section")}
            value={itemPadding}
            onChange={(val) => setAttributes({ itemPadding: val })}
            defaults={{
              side: 4,
              top: "50px",
              right: "30px",
              bottom: "50px",
              left: "50px",
            }}
            Component={SpaceControl}
            {...premiumProps}
          />

          <BControlPro
            label={__("Border", "services-section")}
            value={itemBorder}
            onChange={(val) => setAttributes({ itemBorder: val })}
            defaults={{ radius: "15px" }}
            Component={BorderControl}
            {...premiumProps}
          />

          {layout === "layout8" && (
            <>
              <BControlPro
                className="mt20"
                label={__("Show Border Div", "services-section")}
                checked={showBorderDiv}
                onChange={(val) => setAttributes({ showBorderDiv: val })}
                Component={ToggleControl}
                {...premiumProps}
              />

              {showBorderDiv && (
                <ColorControl
                  label={__("Border Div Background", "services-section")}
                  value={borderDivBg}
                  onChange={(val) => setAttributes({ borderDivBg: val })}
                />
              )}
            </>
          )}

          {layout === "layout4" && (
            <SelectControlPro
              className="mt10"
              label="Animation Direction: "
              labelPosition="left"
              value={childAttributes?.animationDirection || "left"}
              options={animationDirectionOption}
              onChange={(val) => setChildAttributes({ animationDirection: val })}
              Component={SelectControl}
              {...premiumProps}
              proValues={["top", "right", "bottom"]}
            />
          )}

          <BControlPro
            label={__("Shadow:", "services-section")}
            value={itemShadow}
            onChange={(val) => setAttributes({ itemShadow: val })}
            defaults={{ blur: "20px", color: "#0000001a" }}
            Component={ShadowControl}
            {...premiumProps}
          />

          <BControlPro
            label={__("Hover Shadow:", "services-section")}
            value={itemHovShadow}
            onChange={(val) => setAttributes({ itemHovShadow: val })}
            Component={ShadowControl}
            {...premiumProps}
          />

          <BControlPro
            className="mt10"
            label={__("Enable Link", "services-section")}
            checked={isLink || childAttributes?.isLink}
            onChange={(val) => {
              setChildAttributes({ isLink: val });
              setIsLink(val);
            }}
            Component={ToggleControl}
            {...premiumProps}
          />
          {(isLink || childAttributes?.isLink) && (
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
          )}
        </PanelBody>

        <PanelBody
          className="bPlPanelBody"
          title={__("Elements Settings", "services-section")}
          initialOpen={false}
        >
          <BControlPro
            className="mt15"
            label={__("Show / Hide Icon", "services-section")}
            checked={isIcon || childAttributes?.isIcon}
            onChange={(val) => {
              setChildAttributes({ isIcon: val });
              setIsIcon(val);
            }}
            Component={ToggleControl}
            {...premiumProps}
          />

          {isIcon || childAttributes?.isIcon ? (
            <>
              <BControlPro
                className="mt20"
                label={__("Icon Padding:", "services-section")}
                value={iconPadding}
                onChange={(val) => setAttributes({ iconPadding: val })}
                defaults={{ side: 4, bottom: "10px" }}
                Component={SpaceControl}
                {...premiumProps}
              />

              <BControlPro
                className="mt20"
                label={__("Icon Margin:", "services-section")}
                value={iconMargin}
                onChange={(val) => setAttributes({ iconMargin: val })}
                defaults={{ side: 4, bottom: "20px" }}
                Component={SpaceControl}
                {...premiumProps}
              />
            </>
          ) : (
            ""
          )}

          <BControlPro
            className={`${isIcon || childAttributes?.isIcon ? "mt20" : "mt10"}`}
            label={__("Show / Hide Title", "services-section")}
            checked={isTitle || childAttributes?.isTitle}
            onChange={(val) => {
              setChildAttributes({ isTitle: val });
              setIsTitle(val);
            }}
            Component={ToggleControl}
            {...premiumProps}

          />

          {isTitle || childAttributes?.isTitle ? (
            <>
              <BControlPro
                label={__("Title Typo:", "services-section")}
                value={titleTypo}
                onChange={(val) => setAttributes({ titleTypo: val })}
                defaults={{ fontSize: { desktop: 23, tablet: 20, mobile: 18 } }}
                Component={Typography}
                {...premiumProps}
              />

              <BControlPro
                className="mt20"
                label={__("Title Margin:", "services-section")}
                value={titleMargin}
                onChange={(val) => setAttributes({ titleMargin: val })}
                defaults={{ side: 4, bottom: "30px" }}
                Component={SpaceControl}
                {...premiumProps}
              />
            </>
          ) : (
            ""
          )}

          <BControlPro
            className={`${isTitle || childAttributes?.isTitle ? "mt20" : "mt10"
              }`}
            label={__("Show / Hide Description", "services-section")}
            checked={isDesc || childAttributes?.isDesc}
            onChange={(val) => {
              setChildAttributes({ isDesc: val });
              setIsDesc(val);
            }}
            Component={ToggleControl}
            {...premiumProps}
          />

          {isDesc || childAttributes?.isDesc ? (
            <BControlPro
              className="mt20"
              label={__("Description Typo:", "services-section")}
              value={descTypo}
              onChange={(val) => setAttributes({ descTypo: val })}
              defaults={{ fontSize: { desktop: 16, tablet: 16, mobile: 16 } }}
              Component={Typography}
              {...premiumProps}
            />
          ) : (
            ""
          )}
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

      <AboutProModal
        isProModalOpen={isProModalOpen}
        setIsProModalOpen={setIsProModalOpen}
        link={siteLocation}
      >
        <li>
          <strong>
            {__("Advanced Layout Variations:", "services-section")}
          </strong>
          {__(
            "Unlock exclusive layouts like Layout 2 to Layout 8 with unique styles and structures.",
            "services-section"
          )}
        </li>

        <li>
          <strong>
            {__("Pro-Level Padding & Spacing Controls:", "services-section")}
          </strong>
          {__(
            "Set custom padding and spacing per side with more flexibility using Pro controls.",
            "services-section"
          )}
        </li>

        <li>
          <strong>
            {__("Enhanced Border Customization:", "services-section")}
          </strong>
          {__(
            "Access full border controls including individual side styles and advanced radius options.",
            "services-section"
          )}
        </li>

        <li>
          <strong>
            {__("Animation Direction Settings:", "services-section")}
          </strong>
          {__(
            "Enable directional animation control for layout-specific designs like Layout 4.",
            "services-section"
          )}
        </li>

        <li>
          <strong>
            {__("Border Div Customization (Layout 8):", "services-section")}
          </strong>
          {__(
            "Toggle and style an additional decorative border layer behind items.",
            "services-section"
          )}
        </li>

        <li>
          <strong>
            {__("Advanced Shadow Effects:", "services-section")}
          </strong>
          {__(
            "Apply smooth box shadows and hover transitions for more modern aesthetics.",
            "services-section"
          )}
        </li>

        <li>
          <strong>
            {__("Flexible Linking Options:", "services-section")}
          </strong>
          {__(
            "Enable links on items and choose where they apply — on button, title, or entire box.",
            "services-section"
          )}
        </li>
        <li>
          <strong>
            {__("Open in New Tab:", "services-section")}
          </strong>
          {__(
            "Choose whether links open in a new browser tab.",
            "services-section"
          )}
        </li>
        <li>
          <strong>
            {__("Opacity:", "services-section")}
          </strong>
          {__(
            "Control the transparency level of the circle background.",
            "services-section"
          )}
        </li>
        <li>
          <strong>
            {__("Hover Opacity:", "services-section")}
          </strong>
          {__(
            "Set the transparency when hovering over the circle.",
            "services-section"
          )}
        </li>
        <li>
          <strong>
            {__("Radius:", "services-section")}
          </strong>
          {__(
            "Control the corner roundness of the box.",
            "services-section"
          )}
        </li>
        <li>
          <strong>
            {__("Border:", "services-section")}
          </strong>
          {__(
            "Customize the border style, width, and color.",
            "services-section"
          )}
        </li>

      </AboutProModal>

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
