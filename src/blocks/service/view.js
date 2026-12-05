import { createRoot } from "react-dom/client";
import Style from "./Components/Common/Style";
import LayoutSwitch from "./Components/Frontend/LayoutSwitch";

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".wp-block-services-section-service").forEach((el) => {
    let attributes;

    const parentEl = el.parentElement.parentElement;
    const { layout } = JSON.parse(parentEl.dataset.attributes);

    try {
      attributes = JSON.parse(el.dataset.attributes);
    } catch {
      return;
    }

    el.classList.add(layout);

    createRoot(el).render(
      <>
        <Style attributes={attributes} id={el.id} layout={layout} />
        <LayoutSwitch layout={layout} attributes={attributes} />
      </>
    );

    el.removeAttribute("data-attributes");
  });
});

