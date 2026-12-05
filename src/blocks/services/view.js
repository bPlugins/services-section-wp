import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import { prefix } from '../../utils/data';

document.addEventListener('DOMContentLoaded', () => {
  const servicesEls = document.querySelectorAll('.wp-block-services-section-services');
  
  servicesEls.forEach(servicesEl => {
    const attributesStr =servicesEl.dataset.attributes;
   
    let attributes = {};

    try {
      if (attributesStr) {
        attributes = JSON.parse(attributesStr); 
      }
    } catch (error) {
      return; 
    }

    const styleSl = document.querySelector(`#${servicesEl.id} .${prefix}Style`);

    if (styleSl) {
      createRoot(styleSl).render(<Style attributes={attributes} id={servicesEl.id} />);
    }

    servicesEl?.removeAttribute('data-attributes');
  });
});
