export const getBgCSS =(type,value)=>{
    if (!type || !value) return '';
    return `background:${value[type]}`;
}


