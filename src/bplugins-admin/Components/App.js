import { __ } from '@wordpress/i18n';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Welcome from '../../../../bpl-tools/Admin/Welcome';
import Demos from '../../../../bpl-tools/Admin/Demos';
import Pricing from '../../../../bpl-tools/Admin/Pricing';
import FeatureCompare from '../../../../bpl-tools/Admin/FeatureCompare';
import Settings from '../../../../bpl-tools/Admin/Settings';

import Layout from './Layout';
import { demoInfo, pricingInfo, welcomeInfo } from '../utils/data';

// What uninstall.php deletes when "Delete data on uninstall" is on (the bpl-tools default list names data this plugin does not have).
const cleanupItems = [
	__('All Services Section shortcode posts, with their meta data and revisions', 'services-section'),
	__('Plugin settings and options', 'services-section'),
];

const App = (props) => {
	const { adminUrl, pluginUrl } = props;

	return <Router>
		<Routes>
			<Route path='/' element={<Layout {...props} />}>
				<Route index element={<Welcome {...props} {...welcomeInfo(adminUrl)} />} />

				<Route path='welcome' element={<Welcome {...props} {...welcomeInfo(adminUrl)} />} />

				<Route path='demos' element={<Demos demoInfo={demoInfo} {...props} />} />

				<Route path='pricing' element={<Pricing pricingInfo={pricingInfo(pluginUrl)} options={{}} {...props} />} />

				<Route path='feature-comparison' element={<FeatureCompare plans={['free', 'pro']} {...props} />} />

				{/* No "Our Plugins" page: it installed and activated other plugins (WordPress.org guideline). Old #/our-plugins links go to Welcome. */}

				<Route path='settings' element={<Settings {...props} ajaxAction='services_section_save_uninstall_option' cleanupItems={cleanupItems} />} />

				<Route path='*' element={<Navigate to='/welcome' replace />} />
			</Route>
		</Routes>
	</Router>
}
export default App;
