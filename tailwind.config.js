/* eslint-disable */

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
  	extend: {
  		fontFamily: {
			helvetica: 'HelveticaNeue, sans-serif'
  		},
  		boxShadow: {
  			custom: '0px 8px 16px 0px rgba(50, 28, 1, 0.25), 0px -2.667px 2.667px 0px #CA6E02 inset, 0px 2.667px 2.667px 0px #FFA003 inset'
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		colors: {
  			primary: '#FC8A03',
  			secondary: '#767676',
  			dark: '#333'
  		},
  		backgroundImage: {
  			banner: 'linear-gradient(180deg, rgba(34, 34, 34, 0.00) 0%, rgba(246, 246, 246, 0.84) 16%, rgba(246, 246, 246, 0.84) 50%)',
  			banner2: 'linear-gradient(180deg, #FF9B03 0%, #D47403 100%)',
  		},
  		screens: {
  			xs: '390px',
  			xxs: '480px',
  			sm: '650px',
  			md: '768px',
  			xmd: '992px',
  			lg: '1024px',
  			xlg: '1200px',
  			xl: '1560px',
  			xxl: '1920px'
  		},
  		keyframes: {
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
};
