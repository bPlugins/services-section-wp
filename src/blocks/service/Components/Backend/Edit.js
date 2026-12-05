import { useBlockProps } from "@wordpress/block-editor";
import { withSelect } from "@wordpress/data";
import Settings from "./Settings/Settings";
import Style from "../Common/Style";
import LayoutSwitch from "./LayoutSwitch";
import { usePremiumInEditor } from '../../../../../../bpl-tools/hooks';

const Edit = (props) => {
  const { attributes, setAttributes, clientId, layout } = props;
  const { isPremium } = usePremiumInEditor("ssbUtils", "ssbPremiumChecker");

  return (
    <>
      <Settings {...{attributes,setAttributes,layout,isPremium}} />

      <div {...useBlockProps({className: layout })} >
        <Style {...{attributes, id: `block-${clientId}`, layout}} />

        <LayoutSwitch {...{layout,attributes,setAttributes}}  />
        
      </div>
    </>
  );
};

export default withSelect((select,props) => {
  const {clientId} = props;
  const parentClientId =  select("core/block-editor").getBlockParents(clientId)?.[0];
  const parentBlock = parentClientId ? select("core/block-editor").getBlocksByClientId(parentClientId)[0] ?.attributes : null;

  return {
    layout: parentBlock?.layout 
  };

})(Edit);