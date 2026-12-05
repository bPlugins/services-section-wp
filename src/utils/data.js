export const prefix = 'ssbServices';
export const childPrefix = 'ssbService';
export const pluginSlug = 'services-section';
export const servicesDocs = 'https://bblockswp.com/docs/services-section-block';


export const handleLayoutAttributes = ({ attributes, setAttributes, val, dispatch, innerBlocks }) => {
    const { background, itemHovShadow, itemBorder, itemShadow, iconPadding, titleTypo } = attributes;

    setAttributes({ layout: val });

    switch (val) {
        case 'default':
            setAttributes({
                background: { ...background, type: 'solid', color: '#0000' },
                itemBorder: {...itemBorder, width:'0px', style:'solid', color:'#0000', side:'all', radius: "15px" },
                itemShadow: { ...itemShadow, hOffset: 0, vOffset: 0, blur: '20px', spreed: 0, color: '#0000001a' },
                itemHovShadow: { ...itemHovShadow, hOffset: 0, vOffset: 0, blur: '20px', spreed:0, color: '#0000001a' },
                iconPadding:{...iconPadding, bottom: '10px'},
                textAlign: 'left',
                titleTypo: {...titleTypo, fontWeight: 400 },
            });

            innerBlocks.forEach(block => {
                const { hoverBG, icon, iconBorder } = block?.attributes;

                dispatch('core/block-editor').updateBlockAttributes(block.clientId, {
                    background: { ...background, type: 'solid', color: '#0000' },
                    hoverBG: { ...hoverBG, type: 'image', image: { url: 'https://i.imgur.com/i6qCSdM.png' }, overlayColor: '#0000', position: 'bottom left', size: 'auto' },
                    icon: { ...icon, colorType: 'solid', color: '#000', class:'fa-brands fa-wordpress',fontSize:70  },
                    iconHovColor: '#000',
                    iconBorder: { ...iconBorder, width: '0px', color: '#0000', side: 'all', radius: "0px" },
                    iconBgColor: '#0000',
                    iconBgHovColor: '#0000',
                    titleColor: '#222',
                    titleHovColor: '#222',
                    descColor: '#333',
                    descHovColor: '#333',
                    linkIn: 'button'
                });
            });
            break;

        case 'layout1':
            setAttributes({
                background: { ...background, type: 'solid', color: '#121212' },
                itemBorder: {...itemBorder, width:'0px', style:'solid', color:'#0000', side:'all', radius: "15px" },
                itemShadow: { ...itemShadow, hOffset: 0, vOffset: 0, blur: '20px', spreed: 0, color: '#0000001a' },
                itemHovShadow: { ...itemHovShadow, hOffset: 0, vOffset: 0, blur: '20px', spreed:0, color: '#0000001a' },
                iconPadding:{...iconPadding, bottom: '10px'},
                textAlign: 'left',
                titleTypo: {...titleTypo, fontWeight: 400 },
            });

            innerBlocks.forEach(block => {
                const { hoverBG, icon, iconBorder } = block?.attributes;

                dispatch('core/block-editor').updateBlockAttributes(block.clientId, {
                    background: { ...background, type: 'solid', color: '#0000' },
                    hoverBG: { ...hoverBG, type: 'solid', color: '#0000' },
                    icon: { ...icon, colorType: 'gradient', gradient: 'linear-gradient(135deg, #7f246b, #c70d2b)', class:'fa-brands fa-wordpress',fontSize:70  },
                    iconHovColor: '#7f246b',
                    iconBorder: { ...iconBorder, width: '1px', color: '#777', side: 'bottom', radius: "0px" },
                    iconBgColor: '#0000',
                    iconBgHovColor: '#0000',
                    titleColor: '#fff',
                    titleHovColor: '#fff',
                    descColor: '#777',
                    descHovColor: '#777',
                    linkIn: 'title'
                });
            });
            break;

        default:
            break;
    }
}

  






