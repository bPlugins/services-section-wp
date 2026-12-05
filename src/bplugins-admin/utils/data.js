import { __, sprintf } from '@wordpress/i18n';

const slug = 'services-section';


export const dashboardInfo = (info) => {
	const { version, isPremium, hasPro, licenseActiveNonce, action, nonce, adminUrl, deleteDataOnUninstall, uninstallNonce } = info;

	const proSuffix = isPremium ? ' Pro' : '';

	return {
		name: `Services Section${proSuffix}`,
		displayName: `Services Section Block${proSuffix} - Showcase Service Details in Grid or Columns`,
		description: 'Use Services Section Block to provide services of your business to clients with customizable settings.',
		slug,
		version,
		isPremium,
		hasPro,
		displayOurPlugins: true,
		media: {
			logo: `https://ps.w.org/${slug}/assets/icon-128x128.png`,
			banner: `https://ps.w.org/${slug}/assets/banner-772x250.png`,
			thumbnail: `https://ps.w.org/services-section/assets/icon.svg?rev=3623350`,
			// proThumbnail: `https://bplugins.com/wp-content/themes/b-technologies/assets/images/products/${slug}-pro.png`,
			// video: 'https://youtu.be/n3B4SpbDS30',
			// isYoutube: true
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
		licenseActiveNonce,
		action,
		nonce,
		adminUrl,
		deleteDataOnUninstall,
		uninstallNonce,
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
						body: 'Adjust colors, typography, spacing, borders, and shadows, then publish.',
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
				'<strong>Fix:</strong> Class naming conflict and namespace resolution issue in LicenseActivation.',
				'<strong>Update:</strong> Freemius SDK to latest version.'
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
		'Advanced Layout Variations (Layouts 2–8)',
		'Pro-Level Padding & Spacing Controls',
		'Enhanced Border Customization (individual sides, radius options)',
		'Animation Direction Settings (e.g., Layout 4)',
		'Advanced Shadow Effects with hover transitions',
		'Flexible Linking Options (button, title, or full box)',
		'Open in New Tab option',
		'Opacity & Hover Opacity Controls',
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
			type: 'iframe',
			url: 'https://bblockswp.com/demo/services-section-default/'
		},
		{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<rect x="3" y="4" width="18" height="6"/>
			<rect x="3" y="14" width="8" height="6"/>
			<rect x="13" y="14" width="8" height="6"/>
		</svg>`,
			title: 'Layout 1',
			type: 'iframe',
			url: 'https://bblockswp.com/demo/services-section-block-layout1/'
		},
		{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<rect x="3" y="4" width="8" height="16"/>
			<rect x="13" y="4" width="8" height="7"/>
			<rect x="13" y="13" width="8" height="7"/>
		</svg>`,
			title: 'Layout 2',
			type: 'iframe',
			url: 'https://bblockswp.com/demo/services-section-block-layout2/'
		},
		{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<rect x="3" y="4" width="18" height="5"/>
			<rect x="3" y="11" width="18" height="5"/>
			<rect x="3" y="18" width="18" height="3"/>
		</svg>`,
			title: 'Layout 3',
			type: 'iframe',
			url: 'https://bblockswp.com/demo/services-section-block-layout3/'
		},
		{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<rect x="3" y="4" width="5" height="16"/>
			<rect x="10" y="4" width="11" height="7"/>
			<rect x="10" y="13" width="11" height="7"/>
		</svg>`,
			title: 'Layout 4',
			type: 'iframe',
			url: 'https://bblockswp.com/demo/services-section-block-layout4/'
		},
		{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<rect x="3" y="4" width="18" height="8"/>
			<rect x="3" y="14" width="18" height="6"/>
		</svg>`,
			title: 'Layout 5',
			type: 'iframe',
			url: 'https://bblockswp.com/demo/services-section-block-layout5/'
		},
		{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<rect x="3" y="4" width="7" height="7"/>
			<rect x="14" y="4" width="7" height="7"/>
			<rect x="3" y="13" width="18" height="7"/>
		</svg>`,
			title: 'Layout 6',
			type: 'iframe',
			url: 'https://bblockswp.com/demo/services-section-block-layout6/'
		},
		{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<rect x="3" y="4" width="18" height="6"/>
			<rect x="3" y="12" width="6" height="8"/>
			<rect x="11" y="12" width="10" height="8"/>
		</svg>`,
			title: 'Layout 7',
			type: 'iframe',
			url: 'https://bblockswp.com/demo/services-section-block-layout7/'
		},
		{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<rect x="3" y="4" width="9" height="7"/>
			<rect x="14" y="4" width="7" height="16"/>
			<rect x="3" y="13" width="9" height="7"/>
		</svg>`,
			title: 'Layout 8',
			type: 'iframe',
			url: 'https://bblockswp.com/demo/services-section-block-layout8/'
		},
		{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<circle cx="12" cy="8" r="4.75" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2.4 2.4"/>
			<circle cx="12" cy="8" r="2"/>
			<rect x="6" y="15.5" width="12" height="2" rx="1"/>
			<rect x="8" y="19" width="8" height="1.5" rx=".75" opacity=".5"/>
		</svg>`,
			title: 'Centered Circle',
			type: 'iframe',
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
			title: 'Elegant Cards',
			type: 'iframe',
			url: 'https://bblockswp.com/demo/services-section-elegant-cards-block/'
		},
		{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<rect x="2.5" y="4" width="11" height="16" rx="2"/>
			<rect x="15" y="4" width="6.5" height="7.5" rx="1.5" opacity=".4"/>
			<rect x="15" y="12.5" width="6.5" height="7.5" rx="1.5" opacity=".4"/>
		</svg>`,
			title: 'Feature Spotlight',
			type: 'iframe',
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
			title: 'Glow Cards',
			type: 'iframe',
			url: 'https://bblockswp.com/demo/services-section-glow-cards-block/'
		},
		{
			icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
			<rect x="7" y="2.5" width="14.5" height="14.5" rx="2" opacity=".35"/>
			<rect x="2.5" y="7" width="14.5" height="14.5" rx="2"/>
		</svg>`,
			title: 'Layered Cards',
			type: 'iframe',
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
			title: 'Minimal Features',
			type: 'iframe',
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
			title: 'Ribbon Cards',
			type: 'iframe',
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
			title: 'Vertical Timeline',
			type: 'iframe',
			url: 'https://bblockswp.com/demo/services-sectio-vertical-timeline-block/'
		},
	]
}

export const pricingInfo = {
	logo: `https://ps.w.org/${slug}/assets/icon-128x128.png`,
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
}

// Sale page (the "Black Friday" submenu). Dates, discount and coupon come from PHP (SSB\Deal).
export const dealPageInfo = (info) => {
	const { version, endTime = 0, discount = 0, upTo = 0, coupon = '', dashboardUrl = '' } = info;
	const { media, freemius } = dashboardInfo({ version });
	const utm = 'utm_source=admin&utm_medium=deal-page&utm_campaign=bfcm2026';

	const endDate = new Date(endTime).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

	return {
		name: 'Services Section',
		version,
		media,
		freemius,
		deal: {
			endTime,
			discount,
			upTo,
			coupon,
			label: __('Black Friday · Cyber Monday', 'services-section'),
			licenses: [1, 3, null],
			featured: 'unlimited',
			cycles: ['lifetime'],
			hero: {
				description: __('You are on the free version. Upgrade at our lowest price of the year and unlock Layouts 2–8, advanced shadow and hover effects, and flexible item linking.', 'services-section')
			},
			spotlight: {
				licenses: 1,
				cycle: 'lifetime',
				items: [
					{ title: __('Layouts 2–8 with Pro Styles', 'services-section'), description: __('Seven extra service layouts with premium styling', 'services-section') },
					{ title: __('Advanced Shadow & Hover Effects', 'services-section'), description: __('Layered shadows with smooth hover transitions', 'services-section') },
					{ title: __('Flexible Item Linking Options', 'services-section'), description: __('Link the button, the title or the whole box', 'services-section') },
					{ title: __('Full Border & Radius Control', 'services-section'), description: __('Set each side\'s border and corner radius', 'services-section') },
					{ title: __('Advanced Padding & Spacing', 'services-section'), description: __('Fine-tune padding and gaps on every element', 'services-section') },
					{ title: __('Directional Animation Settings', 'services-section'), description: __('Choose which way the card animations play', 'services-section') }
				]
			},
			pricingUrl: `https://bplugins.com/products/${slug}/pricing/?${utm}`,
			supportUrl: 'https://bplugins.com/support/',
			dashboardUrl,
			terms: sprintf(
				/* translators: %s: Last day of the sale. */
				__('Sale ends %s. Prices are in USD.', 'services-section'),
				endDate
			)
		}
	};
};
