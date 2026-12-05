import { useEffect, useState } from "react";
import { sanitizeURL } from "../../../../../utils/sanitizeURL";

const ServiceLink = ({ link, linkIn, isOpenInNewTab = false }) => {
    const [isEditor, setIsEditor] = useState(false);

    useEffect(() => {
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

    return (
        <a
            className="serviceLink"
            href={sanitizeURL(link)}
            target={isOpenInNewTab ? "_blank" : "_self"}
            rel={isOpenInNewTab ? "noopener noreferrer" : ""}
        ></a>
    );
};

export default ServiceLink;

