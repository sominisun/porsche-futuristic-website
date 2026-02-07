import {
    createTheme,
} from '@mantine/core';
import type { MantineColorsTuple, MantineThemeOverride } from '@mantine/core';

// Porsche 2031 "Neural Luxury" Color System

// Neural Red - Primary accent with energy
const neuralRed: MantineColorsTuple = [
    '#ffe5e9',
    '#ffccd4',
    '#ff99a8',
    '#ff667c',
    '#ff3350',
    '#FF1744', // Primary
    '#e6133d',
    '#cc1036',
    '#b30e2f',
    '#990c28'
];

// Holographic Gold - Premium accent
const holoGold: MantineColorsTuple = [
    '#fdf8ed',
    '#f7efd9',
    '#eddcb0',
    '#e4c885',
    '#dcb760',
    '#D4AF37', // Primary
    '#c9a030',
    '#b08a28',
    '#977520',
    '#7e6018'
];

// Electric Cyan - EV/Tech indicator
const electricCyan: MantineColorsTuple = [
    '#e0fcff',
    '#b8f8ff',
    '#8ff4ff',
    '#66f0ff',
    '#33ebff',
    '#00E5FF', // Primary
    '#00cce6',
    '#00b3cc',
    '#0099b3',
    '#008099'
];

// Ambient Purple - AI/Neural features
const ambientPurple: MantineColorsTuple = [
    '#f3f0ff',
    '#e6dbff',
    '#cdb8ff',
    '#b594ff',
    '#9c71ff',
    '#8B5CF6', // Primary
    '#7c52dd',
    '#6e49c4',
    '#5f3fab',
    '#503592'
];

export const theme: MantineThemeOverride = createTheme({
    primaryColor: 'neuralRed',
    colors: {
        neuralRed,
        holoGold,
        electricCyan,
        ambientPurple,
    },
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif',
    headings: {
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif',
        fontWeight: '600',
    },
    black: '#050508', // Quantum Black
    white: '#F0F0F5', // Phantom White
    defaultRadius: 'md',

    // Porsche 2031 Neural Luxury Component Styles
    components: {
        Button: {
            defaultProps: {
                variant: 'filled',
            },
            classNames: {
                root: 'neural-button',
            },
            styles: {
                root: {
                    fontWeight: 600,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase' as const,
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    borderRadius: '4px',
                },
            },
        },

        Card: {
            defaultProps: {
                radius: 'lg',
            },
            classNames: {
                root: 'neural-card',
            },
            styles: {
                root: {
                    backgroundColor: 'rgba(13, 13, 18, 0.7)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                },
            },
        },

        Container: {
            defaultProps: {
                size: 'xl',
            },
        },

        Title: {
            styles: {
                root: {
                    color: '#F0F0F5',
                    letterSpacing: '-0.04em',
                },
            },
        },

        Text: {
            styles: {
                root: {
                    color: '#9090A0',
                },
            },
        },
    },
});

// Export design tokens for use in components
export const neuralLuxuryTokens = {
    // Core colors
    quantumBlack: '#050508',
    neuralGray: '#0D0D12',
    smokeGlass: '#1A1A24',
    phantomWhite: '#F0F0F5',
    silverMist: '#9090A0',

    // Accent colors
    neuralRed: '#FF1744',
    holoGold: '#D4AF37',
    electricCyan: '#00E5FF',
    ambientPurple: '#8B5CF6',

    // Gradients
    neuralPulse: 'linear-gradient(135deg, #FF1744 0%, #8B5CF6 50%, #00E5FF 100%)',
    holoShimmer: 'linear-gradient(45deg, transparent, rgba(212,175,55,0.1), transparent)',
    glassDepth: 'linear-gradient(180deg, rgba(255,255,255,0.05) 0%, transparent 100%)',

    // Shadows
    cardShadow: '0 8px 32px rgba(0,0,0,0.4), 0 2px 8px rgba(0,0,0,0.2)',
    glowRed: '0 0 30px rgba(255,23,68,0.3)',
    glowGold: '0 0 30px rgba(212,175,55,0.3)',

    // Timing
    transitionBase: '0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    transitionSlow: '0.5s cubic-bezier(0.4, 0, 0.2, 1)',
};
