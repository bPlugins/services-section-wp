import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Welcome from '../../../../bpl-tools/Admin/Welcome';
import Demos from '../../../../bpl-tools/Admin/Demos';
import Pricing from '../../../../bpl-tools/Admin/Pricing';
import FeatureCompare from '../../../../bpl-tools/Admin/FeatureCompare';

import Layout from './Layout';
import { demoInfo, pricingInfo, welcomeInfo } from '../utils/data';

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

				{/* No Settings page: the plugin has no uninstall routine, so there is no "Delete data on uninstall" setting. Old #/settings links go to Welcome. */}

				<Route path='*' element={<Navigate to='/welcome' replace />} />
			</Route>
		</Routes>
	</Router>
}
export default App;
