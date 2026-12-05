import { useState } from "react";
import { __ } from "@wordpress/i18n";
import { withSelect } from "@wordpress/data";
import { InspectorControls } from "@wordpress/block-editor";
import {
  PanelBody,
  TextControl,
  ToggleControl,
  __experimentalUnitControl as UnitControl,
} from "@wordpress/components";

import {
  Label,
  Background,
  ColorControl,
  IconControl,
  InlineDetailMediaUpload,
  HelpPanel,
} from "../../../../../../../bpl-tools/Components";
import {
  BorderControl,
  SpaceControl,
} from "../../../../../../../bpl-tools/Components/Deprecated";
import {
  pxUnit,
  perUnit,
  emUnit,
} from "../../../../../../../bpl-tools/utils/options";

import { pluginSlug, servicesDocs } from "../../../../../utils/data";
import { RangeControl } from "@wordpress/components";
import { updateData } from "../../../../../../../bpl-tools/utils/functions";
import { BControlPro, AboutProModal } from "../../../../../../../bpl-tools/ProControls";

const Settings = ({ attributes, setAttributes, layout, isPremium, siteURL }) => {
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
    isIcon,
    isUpIcon,
    icon,
    iconHovColor = "#000",
    iconBgColor = "#0000",
    iconBgHovColor = "#0000",
    isOpenInNewTab = false,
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
        radius: "50%",
      },
    },
    isLink,
    link,
    linkIn,
    linkIconColor,
    linkBGColor,
    linkBGHovColor,
  } = attributes;

  const { width, height, bg, opacity, hovOpacity, border } = circleBefore;

  const siteLocation = `${siteURL}/wp-admin/edit.php?post_type=services_section&page=ssb_demo_page#pricing`;
  const [isProModalOpen, setIsProModalOpen] = useState(false);
  const premiumProps = { isPremium, setIsProModalOpen };

  return (
   <>
    <InspectorControls>
      <HelpPanel slug={pluginSlug} docsLink={servicesDocs} />

      <PanelBody
        className="bPlPanelBody"
        title={__("Service Settings", "services-section")}
      >
        <Background
          label={__("Background:", "services-section")}
          value={background}
          onChange={(val) => setAttributes({ background: val })}
          defaults={{ color: "#0000" }}
        />

        {layout !== "layout3" &&
          layout !== "layout4" &&
          layout !== "layout5" && (
            <Background
              label={__("Hover Background:", "services-section")}
              value={hoverBG}
              onChange={(val) => setAttributes({ hoverBG: val })}
              defaults={{
                type: "image",
                image: { url: "https://i.imgur.com/i6qCSdM.png" },
                overlayColor: "#0000",
                position: "bottom left",
                size: "auto",
              }}
            />
          )}

        {layout === "layout4" && (
          <>
            <Background
              label={__("After Background:", "services-section")}
              value={afterBackground}
              onChange={(val) => setAttributes({ afterBackground: val })}
            />
          </>
        )}
      </PanelBody>

      {isIcon && (
        <PanelBody
          className="bPlPanelBody"
          title={__("Icon Settings", "services-section")}
          initialOpen={false}
        >
          <ToggleControl
            label="Upload Icon?"
            checked={isUpIcon}
            onChange={(val) => setAttributes({ isUpIcon: val })}
          />

          {isUpIcon ? (
            <>
              <Label>{__("Icon:", "services-section")}</Label>
              <InlineDetailMediaUpload
                value={upIcon}
                onChange={(val) => setAttributes({ upIcon: val })}
                placeholder={__("Enter Icon URL", "services-section")}
              />

              <UnitControl
                className="mt20"
                label={__("Icon Width:", "services-section")}
                labelPosition="left"
                value={iconWidth}
                onChange={(val) => setAttributes({ iconWidth: val })}
                units={[pxUnit(), perUnit(), emUnit()]}
              />
            </>
          ) : (
            <>
              <IconControl
                value={icon}
                onChange={(val) => setAttributes({ icon: val })}
                defaults={{ class: "fa-brands fa-wordpress", fontSize: 70 }}
              />
              <ColorControl
                label={__("Icon Hover Color:", "services-section")}
                value={iconHovColor}
                onChange={(val) => setAttributes({ iconHovColor: val })}
              />

              {layout !== "layout6" && (
                <>
                  <ColorControl
                    label={__("Icon Background:", "services-section")}
                    value={iconBgColor}
                    onChange={(val) => setAttributes({ iconBgColor: val })}
                  />
                  <ColorControl
                    label={__("Icon Hover Background:", "services-section")}
                    value={iconBgHovColor}
                    onChange={(val) => setAttributes({ iconBgHovColor: val })}
                  />
                </>
              )}
            </>
          )}

          <BorderControl
            label={__("Border:", "services-section")}
            value={iconBorder}
            onChange={(val) => setAttributes({ iconBorder: val })}
          />
        </PanelBody>
      )}

      {(layout === "layout5" || layout === "layout6") && (
        <PanelBody
          className="bPlPanelBody"
          title={__("Content Box Settings", "services-section")}
          initialOpen={false}
        >
          {layout === "layout5" && (
            <>
              <ColorControl
                label={__("Background:", "services-section")}
                value={contentBox?.bg}
                onChange={(val) =>
                  setAttributes({
                    contentBox: updateData(contentBox, val, "bg"),
                  })
                }
              />

              <BControlPro
                className="mt10"
                label={__("Padding:", "services-section")}
                value={contentBox?.padding}
                onChange={(val) =>
                  setAttributes({
                    contentBox: updateData(contentBox, val, "padding"),
                  })
                }
                Component={SpaceControl}
                {...premiumProps}
              />
              <BControlPro
                label={__("Border:", "services-section")}
                value={contentBox?.border}
                onChange={(val) =>
                  setAttributes({
                    contentBox: updateData(contentBox, val, "border"),
                  })
                }
                Component={BorderControl}
                {...premiumProps}
              />
            </>
          )}
          {layout === "layout6" && (
            <>
              <ColorControl
                label={__("Background:", "services-section")}
                value={cardData?.bg}
                onChange={(val) =>
                  setAttributes({
                    cardData: updateData(cardData, val, "bg"),
                  })
                }
              />

              <BControlPro
                className="mt10"
                label={__("Radius:", "services-section")}
                labelPosition="left"
                value={cardData.radius}
                onChange={(val) =>
                  setAttributes({
                    cardData: updateData(cardData, val, "radius"),
                  })
                }
                units={[pxUnit(), perUnit(), emUnit()]}
                Component={UnitControl}
                {...premiumProps}
              />
            </>
          )}
        </PanelBody>
      )}

      <PanelBody
        className="bPlPanelBody"
        title={__("Colors Settings", "services-section")}
        initialOpen={false}
      >
        {isTitle && (
          <>
            {layout !== "layout2" && (
              <ColorControl
                label={__("Title Color:", "services-section")}
                value={titleColor}
                onChange={(val) => setAttributes({ titleColor: val })}
              />
            )}
            <ColorControl
              label={__("Title Hover Color:", "services-section")}
              value={titleHovColor}
              onChange={(val) => setAttributes({ titleHovColor: val })}
            />
          </>
        )}

        {isDesc && (
          <>
            {layout !== "layout2" && (
              <ColorControl
                label={__("Description Color:", "services-section")}
                value={descColor}
                onChange={(val) => setAttributes({ descColor: val })}
              />
            )}
            <ColorControl
              label={__("Description Hover Color:", "services-section")}
              value={descHovColor}
              onChange={(val) => setAttributes({ descHovColor: val })}
            />
          </>
        )}
      </PanelBody>

      {layout === "layout3" && (
        <PanelBody
          className="bPlPanelBody"
          title={__("Circle Before Settings", "services-section")}
          initialOpen={false}
        >
          <UnitControl
            className="mt20"
            label={__("Width:", "services-section")}
            labelPosition="left"
            value={width}
            onChange={(val) =>
              setAttributes({
                circleBefore: updateData(circleBefore, val, "width"),
              })
            }
            units={[pxUnit(), perUnit(), emUnit()]}
          />
          <UnitControl
            className="mt20"
            label={__("Height:", "services-section")}
            labelPosition="left"
            value={height}
            onChange={(val) =>
              setAttributes({
                circleBefore: updateData(circleBefore, val, "height"),
              })
            }
            units={[pxUnit(), perUnit(), emUnit()]}
          />
          <ColorControl
            label={__("Background:", "services-section")}
            value={bg}
            onChange={(val) =>
              setAttributes({
                circleBefore: updateData(circleBefore, val, "bg"),
              })
            }
          />
          <BControlPro
            label={__("Border:", "services-section")}
            value={border}
            onChange={(val) =>
              setAttributes({
                circleBefore: updateData(circleBefore, val, "border"),
              })
            }
            Component={BorderControl}
            {...premiumProps}
          />
          <BControlPro
            className="mt10"
            label={__("Opacity:", "services-section")}
            value={opacity}
            onChange={(val) =>
              setAttributes({
                circleBefore: updateData(circleBefore, val, "opacity"),
              })
            }
            min={0}
            max={1}
            step={0.1}
            Component={RangeControl}
            {...premiumProps}
          />
          <BControlPro
            label={__("Hover Opacity:", "services-section")}
            value={hovOpacity}
            onChange={(val) =>
              setAttributes({
                circleBefore: updateData(circleBefore, val, "hovOpacity"),
              })
            }
            min={0}
            max={1}
            step={0.1}
            Component={RangeControl}
            {...premiumProps}
          />
        </PanelBody>
      )}

      {isLink && (
        <PanelBody
          className="bPlPanelBody"
          title={__("Link Settings", "services-section")}
          initialOpen={false}
        >
          <Label className="mb5">{__("Link:", "services-section")}</Label>
          <TextControl
            value={link}
            onChange={(val) => setAttributes({ link: val })}
          />
          <BControlPro
            className="mt15"
            label={__("Open in New Tab?", "services-section")}
            checked={isOpenInNewTab}
            onChange={(val) => setAttributes({ isOpenInNewTab: val })}
            Component={ToggleControl}
            {...premiumProps}
          />

          {"button" === linkIn && (
            <>
              <ColorControl
                label={__("Icon Color:", "services-section")}
                value={linkIconColor}
                onChange={(val) => setAttributes({ linkIconColor: val })}
                defaultColor={"#fff"}
              />

              <ColorControl
                label={__("Background Color:", "services-section")}
                value={linkBGColor}
                onChange={(val) => setAttributes({ linkBGColor: val })}
                defaultColor={"#d2d2d2"}
              />

              <ColorControl
                label={__("Background Hover Color:", "services-section")}
                value={linkBGHovColor}
                onChange={(val) => setAttributes({ linkBGHovColor: val })}
                defaultColor={"#4527a4"}
              />
            </>
          )}
        </PanelBody>
      )}
    </InspectorControls>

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

export default withSelect((select) => {
  const { getSite } = select("core");

  return {
    siteURL: getSite()?.url || ""
  };
})(Settings);
