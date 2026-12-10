const slug = 'services-section';


export const dashboardInfo = (info) => {
	const { version, adminUrl, pluginUrl = '' } = info;

	return {
		name: 'Services Section',
		displayName: 'Services Section Block - Showcase Service Details in Grid or Columns',
		description: 'Use Services Section Block to provide services of your business to clients with customizable settings.',
		slug,
		version,
		// No "Our Plugins" button or page (it installed and activated other plugins, which WordPress.org does not allow).
		displayOurPlugins: false,
		media: {
			// Bundled with the plugin, so the dashboard loads no remote media: logo.png and services-section.svg are the same files
			// browsers got from ps.w.org/services-section/assets/icon-128x128.png and icon.svg. (The remote "banner" entry was
			// dropped: no dashboard component displays it.)
			logo: `${pluginUrl}assets/images/logo.png`,
			thumbnail: `${pluginUrl}assets/images/services-section.svg`,
		},
		pages: {
			org: `https://wordpress.org/plugins/${slug}/`,
			landing: `https://bplugins.com/products/${slug}/`,
			docs: `https://bblockswp.com/docs/${slug}`,
			pricing: `https://bplugins.com/products/${slug}/pricing`,
		},
		freemius: {
			product_id: 18628,
			plan_id: 30791,
			public_key: 'pk_e9793d569da544eb6078cf6a751f1',
		},
		adminUrl,
		pluginUrl,
		startButton: {
			label: 'Start Now',
			url: 'wp-admin/post-new.php?post_type=services_section'
		}
	}
}

export const welcomeInfo = (adminUrl = '') => ({
	// Hero card keyword chips
	keywords: ['8+ Layouts', 'Shortcode', 'Grid / Columns'],
	keywordsLabel: 'Features',

	// Getting Started tabbed steps
	gettingStarted: {
		tabs: [
			{
				key: 'gutenberg',
				label: 'Gutenberg',
				steps: [
					{
						num: 1,
						title: 'Add the Block',
						body: 'Open the block editor. Click <strong>+</strong> or type <strong>/Services Section</strong>.',
						link: { url: `${adminUrl}post-new.php`, label: 'Open Editor' },
					},
					{
						num: 2,
						title: 'Pick a Layout',
						body: 'Choose from <strong>8+ ready-made layouts</strong> (Default, Layout 1–8).',
					},
					{
						num: 3,
						title: 'Add Services',
						body: 'Add your services with icon, title, description, and links.',
					},
					{
						num: 4,
						title: 'Style & Publish',
						body: 'Adjust the layout, columns, colors, backgrounds and icons, then publish.',
					},
				],
			},
			{
				key: 'shortcode',
				label: 'Shortcode',
				steps: [
					{
						num: 1,
						title: 'Create a Services Section',
						body: 'Go to <strong>Services Section</strong> in your admin menu and click <strong>Add New</strong>.',
						link: { url: `${adminUrl}post-new.php?post_type=services_section`, label: 'Add New' },
					},
					{
						num: 2,
						title: 'Build & Publish',
						body: 'Add your services, configure the layout, and <strong>Publish</strong> the post.',
					},
					{
						num: 3,
						title: 'Copy the Shortcode',
						body: 'Go to <strong>Services Section -> All Items</strong> to find and copy the shortcode (e.g. <code>[services_section id="123"]</code>).',
						link: { url: `${adminUrl}edit.php?post_type=services_section`, label: 'All Items' },
					},
					{
						num: 4,
						title: 'Paste & Display',
						body: 'Paste the shortcode into any post, page, widget, or page builder layout.',
					},
				],
			},
			{
				key: 'elementor',
				label: 'Elementor',
				steps: [
					{
						num: 1,
						title: 'Create a Services Section',
						body: 'Go to <strong>Services Section -> Add New</strong> to build and publish, then copy its shortcode.',
						link: { url: `${adminUrl}post-new.php?post_type=services_section`, label: 'Add New' },
					},
					{
						num: 2,
						title: 'Edit with Elementor',
						body: 'Open any post or page in the <strong>Elementor</strong> editor.',
					},
					{
						num: 3,
						title: 'Add Shortcode Widget',
						body: 'Search for the <strong>Shortcode</strong> widget in the Elementor elements panel and drag it into your layout.',
					},
					{
						num: 4,
						title: 'Paste Shortcode',
						body: 'Paste your shortcode (e.g., <code>[services_section id="123"]</code>) into the widget input field and save your changes.',
					},
				],
			},
			{
				key: 'php',
				label: 'PHP',
				steps: [
					{
						num: 1,
						title: 'Get the ID',
						body: 'Go to <strong>Services Section -> All Items</strong> and note the <strong>ID</strong> you want to embed.',
						link: { url: `${adminUrl}edit.php?post_type=services_section`, label: 'All Items' },
					},
					{
						num: 2,
						title: 'Copy PHP Function',
						body: "Copy the WordPress <code>do_shortcode</code> function: <pre><code>&lt;?php echo do_shortcode('[services_section id=\"YOUR_ID\"]'); ?&gt;</code></pre>",
					},
					{
						num: 3,
						title: 'Insert in Template',
						body: 'Open your theme or template files (e.g., <code>single.php</code>, <code>page.php</code>) in an editor.',
					},
					{
						num: 4,
						title: 'Replace ID & Save',
						body: 'Paste the code into your PHP file and replace <code>YOUR_ID</code> with the actual ID.',
					},
				],
			},
		],
	},

	// Changelogs — each list item starts with <strong>Type:</strong> for badges
	changelogs: [
		{
			type: 'update',
			version: '1.5.1 - 10 December, 26',
			list: [
				'<strong>Changed:</strong> The Pricing and Feature Comparison pages use plan data bundled with the plugin, so the admin pages make no request to bplugins.com. The "Our Plugins" page, which could install and activate other plugins, was removed.',
				'<strong>Removed:</strong> The uninstall routine and its "Delete data on uninstall" setting (Help &amp; Demos → Settings). Deleting the plugin no longer deletes anything: Services Section posts and settings stay in the database.',
				'<strong>Improved:</strong> Links in service titles and descriptions are checked after HTML entities are decoded, so encoded javascript: links are removed.',
				'<strong>Changed:</strong> Services Section posts no longer appear in the site search (they have no page of their own and are shown through the shortcode).',
				'<strong>Improved:</strong> Unused code and styles removed from the plugin and its build.',
				'<strong>Updated:</strong> Bundled Font Awesome Free from 6.7.2 to 7.3.1 (WOFF2 fonts). Icons chosen before keep working and keep their size.',
			]
		},
		{
			type: 'update',
			version: '1.5.0 - 07 December, 26',
			list: [
				'<strong>Changed:</strong> The plugin now contains only free code. All 9 layouts are selectable, and no feature is locked or checks a license.',
				'<strong>Removed:</strong> Pro blocks, license activation and premium checks (Pro features ship in the separate Services Section Pro plugin).',
				'<strong>Improved:</strong> The default hover background image and the admin dashboard fonts are now bundled with the plugin instead of loaded from external hosts.',
				'<strong>Improved:</strong> Blocks updated to Block API version 3 for the iframe editor.',
				'<strong>Improved:</strong> Demos in the admin dashboard open on the demo site in a new tab instead of inside the dashboard, and buy buttons open the Freemius hosted checkout in a new tab (no checkout script is bundled anymore).',
				'<strong>Improved:</strong> Direct access protection for all PHP files, an uninstall routine for the "delete data on uninstall" setting, and coding standards fixes.',
				'<strong>Docs:</strong> Added the External services section.',
				'<strong>Improved:</strong> Plugin code uses the services_section prefix, and all admin strings can be translated.',
				'<strong>Changed:</strong> No upgrade card in the block settings; the Plugins screen links and the Help & Demos menu item use the normal WordPress colours.',
				'<strong>Improved:</strong> Safer output of service titles and descriptions, stricter checks of the layout and column values, and more accurate texts on the Help & Demos pages.',
				'<strong>Updated:</strong> Bundled Font Awesome Free from 6.4.2 to 6.7.2. All icons chosen before keep working.',
			]
		},
		{
			type: 'new',
			version: '1.4.8 - 02 December, 26',
			list: [
				'<strong>New:</strong> Added a Black Friday deal page with live sale prices; the promotional banner and plugin action link now open it.',
			]
		},
		{
			type: 'update',
			version: '1.4.7 - 18 November, 26',
			list: [
				'<strong>Update:</strong> Added Black Friday & Cyber Monday (BFCM) promotional banner and plugin action link.',
			]
		},
		{
			type: 'new',
			version: '1.4.6 - 05 September, 26',
			list: [
				'<strong>New:</strong>Added 8 New Blocks.',
			]
		},
		{
			type: 'update',
			version: '1.4.5 - 09 August, 26',
			list: [
				'<strong>Update:</strong> Added a modern and intuitive dashboard layout.',
			]
		},
		{
			type: 'fix',
			version: '1.4.4 - 09 April, 26',
			list: [
				'<strong>Fix:</strong> Class naming conflict and namespace resolution issue in LicenseActivation.'
			],
		},
		{
			type: 'update',
			version: '1.4.3 - 28 Feb, 2026',
			list: ['<strong>Update:</strong> Brand new dashboard with license activation support.'],
		},
		{
			type: 'update',
			version: '1.4.2 - 24 Jan, 2026',
			list: ['<strong>Improve:</strong> Improved section title formatting in dashboard.'],
		},
		{
			type: 'update',
			version: '1.4.1 - 04 Nov, 2025',
			list: ['<strong>Update:</strong> Updated SDK.'],
		},
		{
			type: 'new',
			version: '1.4.0 - 15 October, 2025',
			list: ['<strong>New:</strong> Added modern dashboard and layout switch in toolbar.'],
		},
		{
			type: 'update',
			version: '1.3.8 - 28 July 25',
			list: ['<strong>Update:</strong> Updated admin dashboard page.']
		}
	],
	changelogsLimit: 6,
	changelogsReadMoreLabel: 'View More Changelogs',

	proFeatures: [
		// Same items as the "Services Section Pro" list in readme.txt and the Pro-only rows of product-18628.json.
		'8 extra blocks: Centered Circle, Elegant Cards, Feature Spotlight, Glow Cards, Layered Cards, Minimal Features, Ribbon Cards, Vertical Timeline',
		'Advanced styling for the Services Section block: spacing, borders, shadows and typography',
		'Show or hide the icon, title and description',
		'Open links in a new tab',
		'Sliding direction for Layout 4',
	],
});

export const demoInfo = {
	demos: [
		{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<rect x="3" y="3" width="8" height="8"/>
			<rect x="13" y="3" width="8" height="8"/>
			<rect x="3" y="13" width="8" height="8"/>
			<rect x="13" y="13" width="8" height="8"/>
		</svg>`,
			title: 'Default',
			url: 'https://bblockswp.com/demo/services-section-default/'
		},
		{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<rect x="3" y="4" width="18" height="6"/>
			<rect x="3" y="14" width="8" height="6"/>
			<rect x="13" y="14" width="8" height="6"/>
		</svg>`,
			title: 'Layout 1',
			url: 'https://bblockswp.com/demo/services-section-block-layout1/'
		},
		{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<rect x="3" y="4" width="8" height="16"/>
			<rect x="13" y="4" width="8" height="7"/>
			<rect x="13" y="13" width="8" height="7"/>
		</svg>`,
			title: 'Layout 2',
			url: 'https://bblockswp.com/demo/services-section-block-layout2/'
		},
		{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<rect x="3" y="4" width="18" height="5"/>
			<rect x="3" y="11" width="18" height="5"/>
			<rect x="3" y="18" width="18" height="3"/>
		</svg>`,
			title: 'Layout 3',
			url: 'https://bblockswp.com/demo/services-section-block-layout3/'
		},
		{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<rect x="3" y="4" width="5" height="16"/>
			<rect x="10" y="4" width="11" height="7"/>
			<rect x="10" y="13" width="11" height="7"/>
		</svg>`,
			title: 'Layout 4',
			url: 'https://bblockswp.com/demo/services-section-block-layout4/'
		},
		{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<rect x="3" y="4" width="18" height="8"/>
			<rect x="3" y="14" width="18" height="6"/>
		</svg>`,
			title: 'Layout 5',
			url: 'https://bblockswp.com/demo/services-section-block-layout5/'
		},
		{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<rect x="3" y="4" width="7" height="7"/>
			<rect x="14" y="4" width="7" height="7"/>
			<rect x="3" y="13" width="18" height="7"/>
		</svg>`,
			title: 'Layout 6',
			url: 'https://bblockswp.com/demo/services-section-block-layout6/'
		},
		{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<rect x="3" y="4" width="18" height="6"/>
			<rect x="3" y="12" width="6" height="8"/>
			<rect x="11" y="12" width="10" height="8"/>
		</svg>`,
			title: 'Layout 7',
			url: 'https://bblockswp.com/demo/services-section-block-layout7/'
		},
		{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<rect x="3" y="4" width="9" height="7"/>
			<rect x="14" y="4" width="7" height="16"/>
			<rect x="3" y="13" width="9" height="7"/>
		</svg>`,
			title: 'Layout 8',
			url: 'https://bblockswp.com/demo/services-section-block-layout8/'
		},
		{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<circle cx="12" cy="8" r="4.75" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2.4 2.4"/>
			<circle cx="12" cy="8" r="2"/>
			<rect x="6" y="15.5" width="12" height="2" rx="1"/>
			<rect x="8" y="19" width="8" height="1.5" rx=".75" opacity=".5"/>
		</svg>`,
			title: 'Centered Circle (Pro)',
			url: 'https://bblockswp.com/demo/services-section-centered-circle-block/'
		},
		{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<rect x="9" y="2" width="6" height="1.4" rx=".7" opacity=".5"/>
			<rect x="5" y="5.2" width="14" height="2" rx="1"/>
			<rect x="2.75" y="10.25" width="8.5" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.4"/>
			<circle cx="7" cy="14.25" r="1.75"/>
			<rect x="4.25" y="17.75" width="5.5" height="1.4" rx=".7" opacity=".55"/>
			<rect x="12.75" y="10.25" width="8.5" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.4"/>
			<circle cx="17" cy="14.25" r="1.75"/>
			<rect x="14.25" y="17.75" width="5.5" height="1.4" rx=".7" opacity=".55"/>
		</svg>`,
			title: 'Elegant Cards (Pro)',
			url: 'https://bblockswp.com/demo/services-section-elegant-cards-block/'
		},
		{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<rect x="2.5" y="4" width="11" height="16" rx="2"/>
			<rect x="15" y="4" width="6.5" height="7.5" rx="1.5" opacity=".4"/>
			<rect x="15" y="12.5" width="6.5" height="7.5" rx="1.5" opacity=".4"/>
		</svg>`,
			title: 'Feature Spotlight (Pro)',
			url: 'https://bblockswp.com/demo/services-section-feature-spotlight-block/'
		},
		{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<circle cx="18" cy="8" r="5" opacity=".18"/>
			<circle cx="18" cy="8" r="3" opacity=".35"/>
			<rect x="2.75" y="4.25" width="18.5" height="15.5" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.4"/>
			<circle cx="7.5" cy="9" r="2"/>
			<rect x="5.5" y="13.25" width="9" height="1.8" rx=".9"/>
			<rect x="5.5" y="16.5" width="6" height="1.5" rx=".75" opacity=".5"/>
		</svg>`,
			title: 'Glow Cards (Pro)',
			url: 'https://bblockswp.com/demo/services-section-glow-cards-block/'
		},
		{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<rect x="7" y="2.5" width="14.5" height="14.5" rx="2" opacity=".35"/>
			<rect x="2.5" y="7" width="14.5" height="14.5" rx="2"/>
		</svg>`,
			title: 'Layered Cards (Pro)',
			url: 'https://bblockswp.com/demo/services-section-layered-cards-block/'
		},
		{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<rect x="2.5" y="3" width="3.5" height="3.5" rx="1"/>
			<rect x="2.5" y="8" width="8" height="1.6" rx=".8"/>
			<rect x="2.5" y="11" width="5.5" height="1.3" rx=".65" opacity=".5"/>
			<rect x="13.5" y="3" width="3.5" height="3.5" rx="1"/>
			<rect x="13.5" y="8" width="8" height="1.6" rx=".8"/>
			<rect x="13.5" y="11" width="5.5" height="1.3" rx=".65" opacity=".5"/>
			<rect x="2.5" y="14.5" width="3.5" height="3.5" rx="1"/>
			<rect x="2.5" y="19.5" width="8" height="1.6" rx=".8"/>
			<rect x="13.5" y="14.5" width="3.5" height="3.5" rx="1"/>
			<rect x="13.5" y="19.5" width="8" height="1.6" rx=".8"/>
		</svg>`,
			title: 'Minimal Features (Pro)',
			url: 'https://bblockswp.com/demo/services-section-minimal-features-block/'
		},
			{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<rect x="2.75" y="4.25" width="18.5" height="15.5" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.4"/>
			<path d="M14.5 4.25H18.75a2.5 2.5 0 0 1 2.5 2.5V11z"/>
			<circle cx="7.5" cy="9" r="2"/>
			<rect x="5.5" y="13.25" width="9" height="1.8" rx=".9"/>
			<rect x="5.5" y="16.5" width="6" height="1.5" rx=".75" opacity=".5"/>
		</svg>`,
			title: 'Ribbon Cards (Pro)',
			url: 'https://bblockswp.com/demo/services-section-ribbon-cards-block/'
		},
			{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<rect x="5.25" y="2.5" width="1.5" height="19" rx=".75" opacity=".4"/>
			<circle cx="6" cy="7" r="2.75"/>
			<circle cx="6" cy="17" r="2.75"/>
			<rect x="10.5" y="4.25" width="11" height="5.5" rx="1.5"/>
			<rect x="10.5" y="14.25" width="11" height="5.5" rx="1.5"/>
		</svg>`,
			title: 'Vertical Timeline (Pro)',
			url: 'https://bblockswp.com/demo/services-sectio-vertical-timeline-block/'
		},
	]
}

export const pricingInfo = (pluginUrl = '') => ({
	logo: `${pluginUrl}assets/images/logo.png`,
	pluginId: 18628,
	planId: 30791,
	licenses: [
		1,
		3,
		null
	],
	button: {
		label: 'Buy Now ➜'
	},
	featured: {
		selected: 3,
	}
});
