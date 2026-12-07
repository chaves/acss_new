import type { Config } from 'tailwindcss';
import containerQueries from '@tailwindcss/container-queries';
import forms from '@tailwindcss/forms';
import typography from '@tailwindcss/typography';
import flowbitePlugin from 'flowbite/plugin';

const config: Config = {
	darkMode: ['class'],
	content: [
		'./src/**/*.{html,js,svelte,ts}',
		'./node_modules/flowbite-svelte/**/*.{html,js,svelte,ts}'
	],
	safelist: ['dark'],

	theme: {
		screens: {
			sm: '640px',
			md: '768px',
			lg: '1024px',
			xl: '1200px',
			'2xl': '1400px'
		},
		container: {
			center: true,
			padding: {
				DEFAULT: '1rem',
				md: '1.5rem',
				xl: '2rem'
			}
		},
		fontFamily: {
			heading: ['Source Serif 4', 'Georgia', 'serif'],
			body: ['Montserrat Variable', 'Montserrat', 'sans-serif']
		},
		boxShadow: {
			sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
			DEFAULT: '0px 2px 4px rgba(148, 163, 184, 0.05), 0px 6px 24px rgba(235, 238, 251, 0.4)',
			md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
			lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
			xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
			'2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
			'3xl': '0 35px 60px -15px rgba(0, 0, 0, 0.3)',
			inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
			none: 'none'
		},
		fontSize: {
			xs: '.75rem',
			sm: '.875rem',
			tiny: '.875rem',
			base: '1rem',
			lg: '1.125rem',
			xl: '1.25rem',
			'2xl': '1.5rem',
			'3xl': '1.875rem',
			'4xl': ['2.25rem', '3.2rem'],
			'5xl': ['3rem', '4rem'],
			'6xl': ['4rem', '1rem'],
			'7xl': ['5rem', '1rem']
		},
		extend: {
			colors: {
				// flowbite-svelte
				primary: {
					50: '#f5f7fb',
					100: '#e9eef7',
					200: '#cfdaf0',
					300: '#a9bee2',
					400: '#7d9bcf',
					500: '#5d7dbc',
					600: '#4a6caa',
					700: '#3d588b',
					800: '#344a72',
					900: '#1d4796'
				},
				white: '#ffffff',
				body: '#475569',
				'blueGray-50': '#f8fafc',
				'blueGray-100': '#f1f5f9',
				'blueGray-200': '#e2e8f0',
				'blueGray-300': '#cbd5e1',
				'blueGray-400': '#94a3b8',
				'blueGray-500': '#64748b',
				'blueGray-600': '#475569',
				'blueGray-700': '#334155',
				'blueGray-800': '#1e293b',
				'blueGray-900': '#0f172a',
				// Numbered blues follow the ACSS scale, so utility classes (text-blue-600, bg-blue-50…)
				// stay within the palette instead of Tailwind's default bright blue.
				blue: {
					light: '#85d7ff',
					DEFAULT: '#009eeb',
					dark: '#1573a1',
					50: '#f3f5f9',
					100: '#e6ecf6',
					200: '#cfdaf0',
					300: '#a9bee2',
					400: '#7d9bcf',
					500: '#4a6caa',
					600: '#1d4796',
					700: '#183d82',
					800: '#14244a',
					900: '#0f1c3a'
				},
				pink: {
					light: '#ff7ce5',
					DEFAULT: '#ff49db',
					dark: '#ff16d1'
				},
				gray: {
					darkest: '#1f2d3d',
					dark: '#3c4858',
					DEFAULT: '#c0ccda',
					light: '#e0e6ed',
					lightest: '#f9fafc'
				},
				acss: {
					blue: '#4a6caa',
					blueDark: '#1d4796',
					red: '#b6467c',
					redDark: '#9a3d65'
				},
				acss_red: '#b6467c',
				acss_blue: '#1d4796'
			},
			height: {
				128: '32rem'
			}
		}
	},
	plugins: [flowbitePlugin, typography, forms, containerQueries]
};

export default config;
