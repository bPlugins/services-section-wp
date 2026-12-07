import { DEFAULT_HOVER_IMAGE } from './hoverBG';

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
                    hoverBG: { ...hoverBG, type: 'image', image: { url: DEFAULT_HOVER_IMAGE }, overlayColor: '#0000', position: 'bottom left', size: 'auto' },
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

        case 'layout2':
            setAttributes({
                background: { ...background, type: 'solid', color: '#0000' },
                itemBorder: {...itemBorder, width:'0px', style:'solid', color:'#0000', side:'all', radius: "15px" },
                itemShadow: { ...itemShadow, hOffset: 0, vOffset: 0, blur: 0, spreed: 0, color: '#0000' },
                itemHovShadow: { ...itemHovShadow, hOffset: 0, vOffset: 0, blur: 0, spreed:0, color: '#0000' },
                iconPadding:{...iconPadding, bottom: '10px'},
                textAlign: 'center',
                titleTypo: {...titleTypo, fontWeight: 400 },
            });

            innerBlocks.forEach(block => {
                const { background, hoverBG, icon, iconBorder } = block?.attributes;

                dispatch('core/block-editor').updateBlockAttributes(block.clientId, {
                    background: { ...background, type: 'solid', color: '#191229' },
                    hoverBG: { ...hoverBG, type: 'solid', color: '#212824' },
                    icon: { ...icon, colorType: 'solid', color: '#ffd800', class:'fa-solid fa-coins',fontSize:70 },
                    iconHovColor: '#76C410',
                    iconBorder: { ...iconBorder, width: '0px', color: '#0000', side: 'all', radius: "0px" },
                    iconBgColor: '#0000',
                    iconBgHovColor: '#0000',
                    titleColor: '#0000',
                    titleHovColor: '#fff',
                    descColor: '#0000',
                    descHovColor: '#fff',
                    linkIn: 'service'
                });
            });
            break;
        
        case 'layout3':
            setAttributes({
                background: { ...background, type: 'solid', color: '#0000' },
                itemBorder: {...itemBorder, width:'0px', style:'solid', color:'#0000', side:'all', radius: "15px" },
                itemShadow: { ...itemShadow, hOffset: 0, vOffset: 0, blur: 0, spreed: 0, color: '#0000' },
                itemHovShadow: { ...itemHovShadow, hOffset: 0, vOffset: 0, blur: 0, spreed:0, color: '#0000' },
                iconPadding:{...iconPadding, bottom: '10px'},
                textAlign: 'left',
                titleTypo: {...titleTypo, fontWeight: 700 },
            });

            innerBlocks.forEach(block => {
                const { background, icon, iconBorder,circleBefore } = block?.attributes;

                dispatch('core/block-editor').updateBlockAttributes(block.clientId, {
                    background: { ...background, type: 'solid', color: '#F7F2F296' },
                    icon: { ...icon, colorType: 'solid', color: '#fff', class:'fas fa-laptop-code',fontSize:30 },
                    iconHovColor: '#ff4500',
                    iconBorder: { ...iconBorder, width: '0px', color: '#0000', side: 'all', radius: "5px" },
                    iconBgColor: '#ff4500',
                    iconBgHovColor: '#ffff',
                    titleColor: '#222',
                    titleHovColor: '#fff',
                    descColor: '#333',
                    descHovColor: '#fff',
                    circleBefore: { ...circleBefore, width:'150px', height:'150px', bg:'#ff4500', opacity:0.5, hovOpacity:1, border:{width: '6px', style:'solid', color: '#504f93', radius: "50%" }},
                    linkIn: 'service'
                });
            });
            break;

        case 'layout4':
            setAttributes({
                background: { ...background, type: 'solid', color: '#0000' },
                itemBorder: {...itemBorder, width:'5px', style:'solid', color:'#37473A', side:'left', radius: "0px" },
                itemShadow: { ...itemShadow, hOffset: 0, vOffset: 0, blur: '10px', spreed: 0, color: '#cccccc' },
                itemHovShadow: { ...itemHovShadow, hOffset: 0, vOffset: 0, blur: '10px', spreed: 0, color: '#cccccc'  },
                iconPadding:{...iconPadding, bottom: '0px'},
                textAlign: 'left',
                titleTypo: {...titleTypo, fontWeight: 600 },
            });

            innerBlocks.forEach(block => {
                const { background, icon, iconBorder } = block?.attributes;

                dispatch('core/block-editor').updateBlockAttributes(block.clientId, {
                    background: { ...background, type: 'solid', color: '#ffffff' },
                    icon: { ...icon, colorType: 'solid', color: '#ffffff', class:'fa-solid fa-cubes',fontSize:40 },
                    iconHovColor: '#37473A',
                    iconBorder: { ...iconBorder, width: '0px', color: '#0000', side: 'all', radius: "50%" },
                    iconBgColor: '#37473A',
                    iconBgHovColor: '#ffffff',
                    titleColor: '#222',
                    titleHovColor: '#ffffff',
                    descColor: '#333',
                    descHovColor: '#ffffff',
                    linkIn: 'service'
                });
            });
            break;

        case 'layout5':
            setAttributes({
                background: { ...background, type: 'solid', color: '#0000' },
                itemBorder: {...itemBorder, width:'0px', style:'solid', color:'#37473A', side:'all', radius: "150px" },
                itemShadow: { ...itemShadow, hOffset: 0, vOffset: '12px', blur: '7px', spreed:'-7px', color: 'rgba(0, 0, 0, 0.2)' },
                itemHovShadow: { ...itemHovShadow, hOffset: 0, vOffset: '12px', blur: '20px', spreed:'-7px', color: 'rgba(0, 0, 0, 0.2)' },
                iconPadding:{...iconPadding, bottom: '0px'},
                textAlign: 'center',
                titleTypo: {...titleTypo, fontWeight: 600 },
            });

            innerBlocks.forEach(block => {
                const { background, icon, iconBorder } = block?.attributes;

                dispatch('core/block-editor').updateBlockAttributes(block.clientId, {
                    background: { ...background, type: 'gradient', gradient: 'linear-gradient(transparent 65%, #fa5b0f 65%)' },
                    icon: { ...icon, colorType: 'solid', color: '#fff', class:'fa-brands fa-java',fontSize:50 },
                    iconHovColor: '#fff',
                    iconBorder: { ...iconBorder, width: '0px', color: '#0000', side: 'all', radius: '' },
                    iconBgColor: '#fa5b0f',
                    iconBgHovColor: '#fa5b0f',
                    titleColor: '#fff',
                    titleHovColor: '#fff',
                    descColor: '#fff',
                    descHovColor: '#fff',
                    linkIn: 'title'
                });
            });
            break;

        case 'layout6':
            setAttributes({
                background: { ...background, type: 'solid', color: '#0000' },
                itemBorder: {...itemBorder, width:'0px', style:'solid', color:'#37473A', side:'all', radius: "20px" },
                itemShadow: { ...itemShadow, hOffset: 0, vOffset: 0, blur: 0, spreed: 0, color: '#0000' },
                itemHovShadow: { ...itemHovShadow,hOffset: 0, vOffset: 0, blur: 0, spreed: 0, color: '#0000' },
                iconPadding:{...iconPadding, bottom: '0px'},
                textAlign: 'center',
                titleTypo: {...titleTypo, fontWeight: 700 },
            });

            innerBlocks.forEach(block => {
                const { background, hoverBG, icon, iconBorder } = block?.attributes;

                dispatch('core/block-editor').updateBlockAttributes(block.clientId, {
                    background: { ...background, type: 'solid', color: '#249eff' },
                    hoverBG: { ...hoverBG, type: 'solid', color: '#249eff' },
                    icon: { ...icon, colorType: 'solid', color: '#249eff', class:'fa-solid fa-charging-station',fontSize:60 },
                    iconHovColor: '#fff',
                    iconBorder: { ...iconBorder, width: '0px', color: '#0000', side: 'all', radius: '' },
                    iconBgColor: '#0000',
                    iconBgHovColor: '#0000',
                    titleColor: '#ffffff',
                    titleHovColor: '#ffffff',
                    descColor: '#f6f6f6',
                    descHovColor: '#f6f6f6',
                    linkIn: 'title'
                });
            });
            break;
        case 'layout7':
            setAttributes({
                background: { ...background, type: 'solid', color: '#0000' },
                itemBorder: {...itemBorder, width:'0px', style:'solid', color:'#37473A', side:'all', radius: "10px" },
                itemShadow: { ...itemShadow, hOffset: 0, vOffset: '4px', blur: '8px', spreed: 0, color: 'rgba(0, 0, 0, 0.1)' },
                itemHovShadow: { ...itemHovShadow,hOffset: 0, vOffset: '8px', blur: '16px', spreed: 0, color: 'rgba(0, 0, 0, 0.2)' },
                iconPadding:{...iconPadding, bottom: '0px'},
                textAlign: 'center',
                titleTypo: {...titleTypo, fontWeight: 600 },
            });

            innerBlocks.forEach(block => {
                const { background, hoverBG, icon, iconBorder } = block?.attributes;

                dispatch('core/block-editor').updateBlockAttributes(block.clientId, {
                    background: { ...background, type: 'solid', color: '#9CD6A661' },
                    hoverBG: { ...hoverBG, type: 'solid', color: '#b9d1bd61' },
                    icon: { ...icon, colorType: 'solid', color: 'white', class:'fa-brands fa-wordpress',fontSize:50 },
                    iconHovColor: 'white',
                    iconBorder: { ...iconBorder, width: '0px', color: '#0000', side: 'all', radius: '10px' },
                    iconBgColor: '#5DBB6DA6',
                    iconBgHovColor: '#7EA384F2',
                    titleColor: '#555',
                    titleHovColor: '#555',
                    descColor: '#555',
                    descHovColor: '#555',
                    linkIn: 'service'
                });
            });
            break;
        case 'layout8':
            setAttributes({
                background: { ...background, type: 'solid', color: '#0000' },
                itemBorder: {...itemBorder, width:'0px', style:'solid', color:'#37473A', side:'all', radius: "8px" },
                itemShadow: { ...itemShadow, hOffset: 0, vOffset: '5px', blur: '15px', spreed: 0, color: 'rgba(0, 0, 0, 0.05)' },
                itemHovShadow: { ...itemHovShadow,hOffset: 0, vOffset: '15px', blur: '30px', spreed: 0, color: 'rgba(0, 0, 0, 0.1)' },
                iconPadding:{...iconPadding, bottom: '0px'},
                textAlign: 'left',
                titleTypo: {...titleTypo, fontWeight: 600 },
            });

            innerBlocks.forEach(block => {
                const { background, hoverBG, icon, iconBorder } = block?.attributes;

                dispatch('core/block-editor').updateBlockAttributes(block.clientId, {
                    background: { ...background, type: 'solid', color: '#B7C0B473' },
                    hoverBG: { ...hoverBG, type: 'solid', color: '#0000' },
                    icon: { ...icon, colorType: 'solid', color: '#21759b', class:'fa-solid fa-bag-shopping',fontSize:50 },
                    iconHovColor: 'white',
                    iconBorder: { ...iconBorder, width: '0px', color: '#0000', side: 'all', radius: '50%' },
                    iconBgColor: '#f0f9ff',
                    iconBgHovColor: '#21759b',
                    titleColor: '#23282d',
                    titleHovColor: '#21759b',
                    descColor: '#646970',
                    descHovColor: '#646970',
                    linkIn: 'service'
                });
            });
            break;

        default:
            break;
    }
}

  






