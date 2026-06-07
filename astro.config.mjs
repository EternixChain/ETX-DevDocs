// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'ETX Docs',
			head: [
				{
					tag: 'link',
					attrs: {
						rel: 'icon',
						href: '/favicon.ico',
					},
				},
			],
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/EternixChain/ETX-DevDocs' }],
			sidebar: [
				{
					label: 'Introduction',
					items: [{autogenerate: {directory: 'introduction' } }],
				},
				{
					label: 'Core Concepts',
					items: [{autogenerate: {directory: 'core-concepts' } }],
				},
				{
					label: 'Protocol Reference',
					items: [{autogenerate: {directory: 'protocol-ref' } }],
				},
				{
					label: 'Testnet',
					items: [{autogenerate: {directory: 'Testnet' } }],
				},
				{
					label: 'Developers',
					items: [{autogenerate: {directory: 'developers' } }],
				},
				{
					label: 'Contributing',
					items: [{ autogenerate: { directory: 'contributing' } }],
				},
				{
					label: 'Technical Specs',
					items: [{ autogenerate: { directory: 'technical-specs' } }],
				},
		],
				}),
			],
		});
