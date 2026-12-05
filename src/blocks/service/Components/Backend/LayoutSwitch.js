import Default from "../Common/Layouts/Default/Default";
import Layout2 from "../Common/Layouts/Layout2/Layout2";
import Layout3 from "../Common/Layouts/Layout3/Layout3";
import Layout4 from "../Common/Layouts/Layout4/Layout4";
import Layout5 from "../Common/Layouts/Layout5/Layout5";
import Layout6 from "../Common/Layouts/Layout6/Layout6";
import Layout7 from "../Common/Layouts/Layout7/Layout7";
import Layout8 from "../Common/Layouts/Layout8/Layout8";
import Desc from "./Single/Desc";
import Title from "./Single/Title";

const LayoutSwitch = ({ layout = "default", attributes, setAttributes }) => {
  switch (layout) {
    case "default":
    case "layout1":
      return (
        <Default attributes={attributes}>
          <Title {...{ attributes, setAttributes }} />
          <Desc {...{ attributes, setAttributes }} />
        </Default>
      );
    case "layout2":
      return (
        <Layout2 attributes={attributes}>
          <Title {...{ attributes, setAttributes }} />
          <Desc {...{ attributes, setAttributes }} />
        </Layout2>
      );
    case "layout3":
      return (
        <Layout3 attributes={attributes}>
          <Title {...{ attributes, setAttributes }} />
          <Desc {...{ attributes, setAttributes }} />
        </Layout3>
      );
    case "layout4":
      return (
        <Layout4 attributes={attributes}>
          <Title {...{ attributes, setAttributes }} />
          <Desc {...{ attributes, setAttributes }} />
        </Layout4>
      );
    case "layout5":
      return (
        <Layout5 attributes={attributes}>
          <Title {...{ attributes, setAttributes }} />
          <Desc {...{ attributes, setAttributes }} />
        </Layout5>
      );
    case "layout6":
      return (
        <Layout6 attributes={attributes}>
          <Title {...{ attributes, setAttributes }} />
          <Desc {...{ attributes, setAttributes }} />
        </Layout6>
      );
    case "layout7":
      return (
        <Layout7 attributes={attributes}>
          <Title {...{ attributes, setAttributes }} />
          <Desc {...{ attributes, setAttributes }} />
        </Layout7>
      );
    case "layout8":
      return (
        <Layout8 attributes={attributes}>
          <Title {...{ attributes, setAttributes }} />
          <Desc {...{ attributes, setAttributes }} />
        </Layout8>
      );

    default:
      break;
  }
};
export default LayoutSwitch;
