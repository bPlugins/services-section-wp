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
import { BorderControl } from "../../../../../../../bpl-tools/Components/Deprecated";
import {
  pxUnit,
  perUnit,
  emUnit,
} from "../../../../../../../bpl-tools/utils/options";

import { pluginSlug, servicesDocs } from "../../../../../utils/data";
import { updateData } from "../../../../../../../bpl-tools/utils/functions";
import AdvertiseCard from "../../../../../../../bpl-tools/ProControls/AdvertiseCard";

const Settings = ({ attributes, setAttributes, layout, siteURL }) => {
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

  const { width, height, bg } = circleBefore;

  const pricingLink = `${siteURL}/wp-admin/edit.php?post_type=services_section&page=ssb_demo_page#/pricing`;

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
            </>
          )}

          <AdvertiseCard className="mt20" planLink={pricingLink} />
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
          <AdvertiseCard className="mt20" planLink={pricingLink} />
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

          <AdvertiseCard className="mt20" planLink={pricingLink} />
        </PanelBody>
      )}
    </InspectorControls>
   </>
  );
};

export default withSelect((select) => {
  const { getSite } = select("core");

  return {
    siteURL: getSite()?.url || ""
  };
})(Settings);
