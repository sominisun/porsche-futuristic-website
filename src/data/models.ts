export interface PorscheModel {
    id: string;
    name: string;
    tagline: string;
    description: string;
    image: string;
    startingPrice: number;
    isElectric: boolean;
    specs: {
        power: string;
        acceleration: string;
        topSpeed?: string;
        transmission?: string;
        range?: string;
    };
}

export const porscheModels: PorscheModel[] = [
    {
        id: '911',
        name: 'Porsche 911',
        tagline: 'Timeless Machine',
        description: 'The icon that started it all. Pure performance meets timeless design.',
        image: '/images/card-911.jpg',
        startingPrice: 106100,
        isElectric: false,
        specs: {
            power: '379 hp',
            acceleration: '3.5s',
            topSpeed: '182 mph',
            transmission: '8-speed PDK',
        },
    },
    {
        id: 'taycan',
        name: 'Porsche Taycan',
        tagline: 'Soul, Electrified',
        description: 'The electric sports car that rewrites the rules.',
        image: '/images/card-taycan.jpg',
        startingPrice: 86700,
        isElectric: true,
        specs: {
            power: '402 hp',
            acceleration: '5.1s',
            topSpeed: '143 mph',
            range: '246 miles',
        },
    },
    {
        id: 'cayenne',
        name: 'Porsche Cayenne',
        tagline: 'Sportscar Together',
        description: 'The sports car for five. Powerful, versatile, unmistakably Porsche.',
        image: '/images/card-cayenne.jpg',
        startingPrice: 76550,
        isElectric: false,
        specs: {
            power: '348 hp',
            acceleration: '5.7s',
            topSpeed: '152 mph',
            transmission: '8-speed Tiptronic S',
        },
    },
    {
        id: 'panamera',
        name: 'Porsche Panamera',
        tagline: 'The Executive Athlete',
        description: 'Luxury and performance in perfect harmony.',
        image: '/images/card-panamera.jpg',
        startingPrice: 99900,
        isElectric: false,
        specs: {
            power: '348 hp',
            acceleration: '5.0s',
            topSpeed: '164 mph',
            transmission: '8-speed PDK',
        },
    },
    {
        id: 'macan',
        name: 'Porsche Macan',
        tagline: 'Life, Intensified',
        description: 'Compact SUV with the heart of a sports car.',
        image: '/images/card-macan.jpg',
        startingPrice: 62900,
        isElectric: false,
        specs: {
            power: '261 hp',
            acceleration: '6.2s',
            topSpeed: '144 mph',
            transmission: '7-speed PDK',
        },
    },
];
