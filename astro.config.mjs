// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://the-green-alley.github.io',
	base: '/docs-platforms',
	integrations: [
		starlight({
			title: '',
			logo: { src: './src/assets/logotga1.png', alt: 'TGA Docs' },
			customCss: ['./src/home.css'],
			components: {
				PageTitle: './src/PageTitle.astro',
				Sidebar: './src/Sidebar.astro',
			},
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/The-Green-Alley/docs-platforms' },
			],
			sidebar: [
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
						{ label: 'Example Guide', slug: 'guides/example' },
					],
				},
				{
					label: 'Reference',
					items: [{ autogenerate: { directory: 'reference' } }],
				},
			],
		}),
	],
});
