import { InnerBlocks, useBlockProps } from "@wordpress/block-editor";
import { withSelect } from "@wordpress/data";
import Settings from "./Settings/Settings";
import Style from "../Common/Style";
import { prefix } from "../../../../utils/data";
import { usePremiumInEditor } from '../../../../../../bpl-tools/hooks';
import ClipBoard from "../../../../components/ClipBoard";

const Edit = (props) => {
  const { attributes, setAttributes, clientId, currentPostId, CPTType } = props;
  const { layout, columns } = attributes;
  const { isPremium } = usePremiumInEditor("ssbUtils", "ssbPremiumChecker");

  const shortcode = `[services_section id=${currentPostId}]`;

  return (
    <>
      <Settings {...{attributes,setAttributes, clientId, isPremium}} />

      <div {...useBlockProps()}>
        { CPTType === "services_section" && <ClipBoard {...{shortcode}} />}

        <Style attributes={attributes} id={`block-${clientId}`} isBackend={true} />

        <div className={`${prefix} ${layout} columns-${columns.desktop} columns-tablet-${columns.tablet} columns-mobile-${columns.mobile}`}>
          {/*
            templateLock={false} is deliberate, not a default. The services_section
            shortcode CPT registers template_lock: 'all' to pin its single root
            block, and a post-level lock cascades into inner blocks — which would
            stop users adding or removing service items. This opts the children
            back out, so editing works the same inside and outside the CPT.
          */}
          <InnerBlocks
            allowedBlocks={["services-section/service"]}
            template={[["services-section/service"],["services-section/service"],["services-section/service"]]}
            templateLock={false}
          />
        </div>
      </div>
    </>
  );
};

export default withSelect((select) => {
  const currentPostId = select('core/editor').getCurrentPostId();
  const CPTType = select('core/editor').getCurrentPostType?.();

  return {
    currentPostId,
    CPTType
  };
})(Edit);
