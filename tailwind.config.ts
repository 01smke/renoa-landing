import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ['class', 'class'],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
  	container: {
  		center: true,
  		padding: '2rem',
  		screens: {
  			'2xl': '1400px'
  		}
  	},
  	extend: {
  		colors: {
  			sage: {
  				DEFAULT: '#a3be8c',
  				light: '#c8d5b9',
  			},
  			green: {
  				dark: '#2d5016',
  				darker: '#1f3a0f',
  			},
  			cream: '#ebe8df',
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		fontFamily: {
  			sans: ['Inter', '"SF Pro Display"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'system-ui', 'sans-serif'],
  		},
  		animation: {
  			'float': 'float 20s ease-in-out infinite',
  			'float-delayed': 'float 25s ease-in-out infinite',
  			'appear': 'appear 0.5s ease-out forwards',
  			'appear-zoom': 'appear-zoom 0.5s ease-out forwards',
  			'shimmer-slide': 'shimmer-slide var(--speed) ease-in-out infinite alternate',
  			'spin-around': 'spin-around calc(var(--speed) * 2) infinite linear',
  			'pulse-border': 'pulse-border 0.6s ease-out',
  			'scroll-left': 'scroll-left 30s linear infinite',
  		},
  		keyframes: {
  			float: {
  				'0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
  				'50%': { transform: 'translateY(-20px) translateX(10px)' },
  			},
  			appear: {
  				'0%': { opacity: '0', transform: 'translateY(10px)' },
  				'100%': { opacity: '1', transform: 'translateY(0)' },
  			},
  			'appear-zoom': {
  				'0%': { opacity: '0', transform: 'scale(0.95)' },
  				'100%': { opacity: '1', transform: 'scale(1)' },
  			},
  			'spin-around': {
  				'0%': { transform: 'translateZ(0) rotate(0)' },
  				'15%, 35%': { transform: 'translateZ(0) rotate(90deg)' },
  				'65%, 85%': { transform: 'translateZ(0) rotate(270deg)' },
  				'100%': { transform: 'translateZ(0) rotate(360deg)' },
  			},
  			'shimmer-slide': {
  				to: { transform: 'translate(calc(100cqw - 100%), 0)' },
  			},
  			'pulse-border': {
  				'0%, 100%': {
  					borderColor: '#2d5016',
  					boxShadow: '0 0 0 0 rgba(45, 80, 22, 0.7)'
  				},
  				'50%': {
  					borderColor: '#a3be8c',
  					boxShadow: '0 0 0 8px rgba(163, 190, 140, 0)'
  				}
  			},
  			'scroll-left': {
  				'0%': { transform: 'translateX(0)' },
  				'100%': { transform: 'translateX(-50%)' }
  			}
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;

