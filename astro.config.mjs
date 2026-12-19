// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://the-green-alley.github.io',
	base: '/docs-platforms/',
	integrations: [
		starlight({
			title: 'The Green Alley Docs',
			logo: { src: './src/assets/logotga1.png', alt: 'TGA Docs' },
			customCss: [
				'./src/home.css',
				'./src/tga-docs.css',
			],
			components: {
				Header: './src/Navbar.astro',
				PageTitle: './src/PageTitle.astro',
				Sidebar: './src/Sidebar.astro',
			},
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/The-Green-Alley/docs-platforms' },
			],
			sidebar: [
				{
					label: 'Website & Apps',
					items: [
						{ label: 'Mở đầu', slug: 'app-website/modau' },
						{ label: 'Voice Chats', slug: 'app-website/voice-room' },
					],
				},
				{
					label: 'Discord Bots',
					items: [
						{ label: 'Bắt đầu', slug: 'tga-bots/bat-dau' },
						{ label: 'Cấp độ và hồ sơ', slug: 'tga-bots/cap-do-va-ho-so' },
						{ label: 'Coin và nhiệm vụ', slug: 'tga-bots/coin-va-nhiem-vu' },
						{ label: 'Cửa hàng và thú cưng', slug: 'tga-bots/cua-hang-va-thu-cung' },
						{ label: 'Trò chơi', slug: 'tga-bots/tro-choi' },
						{ label: 'Aura', slug: 'tga-bots/aura' },
						{ label: 'Giveaway', slug: 'tga-bots/giveaway' },
						{ label: 'Tiện ích và quản trị', slug: 'tga-bots/tien-ich-va-quan-tri' },
					],
				},
				{
					label: 'Guides',
					items: [
						// Each item here is one entry in the navigation menu.
						{ label: 'Home Guides', slug: 'guides/example' },
					],
				},
				{
					label: 'API & Developer',
					items: [
						{ label: 'API Overview', slug: 'api-and-developer/api-overview' },
						{ label: 'Authentication', slug: 'api-and-developer/authentication' },
						{ label: 'Rate Limits', slug: 'api-and-developer/rate-limits' },
						{ label: 'Errors', slug: 'api-and-developer/errors' },
						{ label: 'Webhooks', slug: 'api-and-developer/webhooks' },
					],
				},
				{
					label: 'Reference',
					items: [
						{ label: 'Changelog', slug: 'reference/changelog' },
						{ label: 'Roadmap', slug: 'reference/roadmap' },
						{ label: 'FAQ', slug: 'reference/faq' },
					],
				},
			],
		}),
	],
});
