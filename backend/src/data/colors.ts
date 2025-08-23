// This is a copy of the frontend colors data for seeding the database

interface ColorShade {
  id: string;
  name: string;
  hex: string;
}

interface ColorGroup {
  color: string;
  shades: ColorShade[];
}

// Mock UUID function for seeding purposes
const mockUuid = () => Math.random().toString(36).substring(2, 15);

const colors: ColorGroup[] = [
  {
    color: 'blue',
    shades: [
      {
        id: mockUuid(),
        name: 'Turquoise',
        hex: '#40E0D0',
      },
      {
        id: mockUuid(),
        name: 'Powder Blue',
        hex: '#B0E0E6',
      },
      {
        id: mockUuid(),
        name: 'Sky blue',
        hex: '#ADD8E6',
      },
      {
        id: mockUuid(),
        name: 'Electric blue',
        hex: '#7DF9FF',
      },
      {
        id: mockUuid(),
        name: 'Baby blue',
        hex: '#89CFF0',
      },
      {
        id: mockUuid(),
        name: 'Tiffany blue',
        hex: '#81D8D0',
      },
      {
        id: mockUuid(),
        name: 'Steel Blue',
        hex: '#4682B4',
      },
      {
        id: mockUuid(),
        name: 'Carolina blue',
        hex: '#4B9CD3',
      },
      {
        id: mockUuid(),
        name: 'Turkish blue',
        hex: '#4F97A3',
      },
      {
        id: mockUuid(),
        name: 'Maya blue',
        hex: '#73C2FB',
      },
      {
        id: mockUuid(),
        name: 'Slate',
        hex: '#757C88',
      },
      {
        id: mockUuid(),
        name: 'Sky',
        hex: '#63C5DA',
      },
      {
        id: mockUuid(),
        name: 'Navy',
        hex: '#0A1172',
      },
      {
        id: mockUuid(),
        name: 'Indigo',
        hex: '#281E5D',
      },
      {
        id: mockUuid(),
        name: 'Cobalt',
        hex: '#1338BE',
      },
      {
        id: mockUuid(),
        name: 'Teal',
        hex: '#48AAAD',
      },
      {
        id: mockUuid(),
        name: 'Ocean',
        hex: '#016064',
      },
      {
        id: mockUuid(),
        name: 'Peacock',
        hex: '#022D36',
      },
      {
        id: mockUuid(),
        name: 'Azure',
        hex: '#1520A6',
      },
      {
        id: mockUuid(),
        name: 'Cerulean',
        hex: '#0492C2',
      },
      {
        id: mockUuid(),
        name: 'Lapis',
        hex: '#2832C2',
      },
      {
        id: mockUuid(),
        name: 'Spruce',
        hex: '#2C3E4C',
      },
      {
        id: mockUuid(),
        name: 'Stone',
        hex: '#59788E',
      },
      {
        id: mockUuid(),
        name: 'Aegean',
        hex: '#1F456E',
      },
      {
        id: mockUuid(),
        name: 'Blueberry',
        hex: '#241571',
      },
      {
        id: mockUuid(),
        name: 'Denim',
        hex: '#151E3D',
      },
      {
        id: mockUuid(),
        name: 'Admiral',
        hex: '#051094',
      },
      {
        id: mockUuid(),
        name: 'Sapphire',
        hex: '#52B2BF',
      },
      {
        id: mockUuid(),
        name: 'Arctic',
        hex: '#82EEFD',
      },
    ],
  },
  {
    color: 'brown',
    shades: [
      {
        id: mockUuid(),
        name: 'Brown Oil',
        hex: '#231709',
      },
      {
        id: mockUuid(),
        name: 'Roasted Coffee',
        hex: '#4B371C',
      },
      {
        id: mockUuid(),
        name: 'Mocha',
        hex: '#3C280D',
      },
      {
        id: mockUuid(),
        name: 'Peanut Brown',
        hex: '#795C34',
      },
      {
        id: mockUuid(),
        name: 'Carob',
        hex: '#362511',
      },
      {
        id: mockUuid(),
        name: 'Hickory',
        hex: '#371D10',
      },
      {
        id: mockUuid(),
        name: 'Wood',
        hex: '#3F301D',
      },
      {
        id: mockUuid(),
        name: 'Pecan',
        hex: '#4A2511',
      },
      {
        id: mockUuid(),
        name: 'Walnut',
        hex: '#432616',
      },
      {
        id: mockUuid(),
        name: 'Caramel',
        hex: '#65350F',
      },
      {
        id: mockUuid(),
        name: 'Gingerbread',
        hex: '#5E2C04',
      },
      {
        id: mockUuid(),
        name: 'Syrup',
        hex: '#481F01',
      },
      {
        id: mockUuid(),
        name: 'Dark Chocolate',
        hex: '#2E1503',
      },
      {
        id: mockUuid(),
        name: 'Tortilla',
        hex: '#9A7B4F',
      },
      {
        id: mockUuid(),
        name: 'Umber',
        hex: '#352315',
      },
      {
        id: mockUuid(),
        name: 'Tawny',
        hex: '#80471C',
      },
      {
        id: mockUuid(),
        name: 'Brunette',
        hex: '#3B1E08',
      },
      {
        id: mockUuid(),
        name: 'Cinnamon Brown',
        hex: '#652A0E',
      },
      {
        id: mockUuid(),
        name: 'Penny',
        hex: '#532915',
      },
      {
        id: mockUuid(),
        name: 'Cedar Brown',
        hex: '#4A3728',
      },
    ],
  },
  {
    color: 'green',
    shades: [
      {
        id: mockUuid(),
        name: 'Chartreuse',
        hex: '#B0FC38',
      },
      {
        id: mockUuid(),
        name: 'Juniper',
        hex: '#3A5311',
      },
      {
        id: mockUuid(),
        name: 'Sage',
        hex: '#728C69',
      },
      {
        id: mockUuid(),
        name: 'Lime',
        hex: '#AEF359',
      },
      {
        id: mockUuid(),
        name: 'Fern',
        hex: '#5DBB63',
      },
      {
        id: mockUuid(),
        name: 'Olive',
        hex: '#98BF64',
      },
      {
        id: mockUuid(),
        name: 'Emerald',
        hex: '#028A0F',
      },
      {
        id: mockUuid(),
        name: 'Pear',
        hex: '#74B72E',
      },
      {
        id: mockUuid(),
        name: 'Moss',
        hex: '#466D1D',
      },
      {
        id: mockUuid(),
        name: 'Shamrock',
        hex: '#03AC13',
      },
      {
        id: mockUuid(),
        name: 'Seafoam',
        hex: '#3DED97',
      },
      {
        id: mockUuid(),
        name: 'Pine',
        hex: '#234F1E',
      },
      {
        id: mockUuid(),
        name: 'Parakeet',
        hex: '#03C04A',
      },
      {
        id: mockUuid(),
        name: 'Mint',
        hex: '#99EDC3',
      },
      {
        id: mockUuid(),
        name: 'Seaweed',
        hex: '#354A21',
      },
      {
        id: mockUuid(),
        name: 'Pickle',
        hex: '#597D35',
      },
      {
        id: mockUuid(),
        name: 'Pistachio',
        hex: '#B2D3C2',
      },
      {
        id: mockUuid(),
        name: 'Basil',
        hex: '#32612D',
      },
      {
        id: mockUuid(),
        name: 'Crocodile',
        hex: '#607D3B',
      },
    ],
  },
  {
    color: 'orange',
    shades: [
      {
        id: mockUuid(),
        name: 'Orange',
        hex: '#ED7014',
      },
      {
        id: mockUuid(),
        name: 'Tangerine',
        hex: '#FA8128',
      },
      {
        id: mockUuid(),
        name: 'Merigold',
        hex: '#FCAE1E',
      },
      {
        id: mockUuid(),
        name: 'Cider',
        hex: '#B56727',
      },
      {
        id: mockUuid(),
        name: 'Rust',
        hex: '#8D4004',
      },
      {
        id: mockUuid(),
        name: 'Ginger',
        hex: '#BE5504',
      },
      {
        id: mockUuid(),
        name: 'Tiger',
        hex: '#FC6A03',
      },
      {
        id: mockUuid(),
        name: 'Fire',
        hex: '#DD571C',
      },
      {
        id: mockUuid(),
        name: 'Bronze',
        hex: '#B2560D',
      },
      {
        id: mockUuid(),
        name: 'Cantaloupe',
        hex: '#FDA172',
      },
      {
        id: mockUuid(),
        name: 'Apricot',
        hex: '#ED820E',
      },
      {
        id: mockUuid(),
        name: 'Clay',
        hex: '#80400B',
      },
      {
        id: mockUuid(),
        name: 'Honey',
        hex: '#EC9706',
      },
      {
        id: mockUuid(),
        name: 'Carrot',
        hex: '#ED7117',
      },
      {
        id: mockUuid(),
        name: 'Squash',
        hex: '#C95B0C',
      },
      {
        id: mockUuid(),
        name: 'Spice',
        hex: '#7A3803',
      },
      {
        id: mockUuid(),
        name: 'Marmalade',
        hex: '#D16002',
      },
      {
        id: mockUuid(),
        name: 'Amber',
        hex: '#893101',
      },
      {
        id: mockUuid(),
        name: 'Sandstone',
        hex: '#D67229',
      },
      {
        id: mockUuid(),
        name: 'Yam',
        hex: '#CC5801',
      },
    ],
  },
  {
    color: 'pink',
    shades: [
      {
        id: mockUuid(),
        name: 'Rose',
        hex: '#FC94AF',
      },
      {
        id: mockUuid(),
        name: 'French Fuchsia',
        hex: '#FC46AA',
      },
      {
        id: mockUuid(),
        name: 'Punch',
        hex: '#F25278',
      },
      {
        id: mockUuid(),
        name: 'Blush',
        hex: '#FEC5E5',
      },
      {
        id: mockUuid(),
        name: 'Watermelon',
        hex: '#FE7F9C',
      },
      {
        id: mockUuid(),
        name: 'Flamingo',
        hex: '#FDA4BA',
      },
      {
        id: mockUuid(),
        name: 'Rouge',
        hex: '#F26B8A',
      },
      {
        id: mockUuid(),
        name: 'Light Salmon',
        hex: '#FDAB9F',
      },
      {
        id: mockUuid(),
        name: 'Coral Pink',
        hex: '#FE7D6A',
      },
      {
        id: mockUuid(),
        name: 'Peach',
        hex: '#FC9483',
      },
      {
        id: mockUuid(),
        name: 'Strawberry',
        hex: '#FC4C4E',
      },
      {
        id: mockUuid(),
        name: 'Rosewood',
        hex: '#9E4244',
      },
      {
        id: mockUuid(),
        name: 'Lemonade',
        hex: '#FCBACB',
      },
      {
        id: mockUuid(),
        name: 'Taffy',
        hex: '#FA86C4',
      },
      {
        id: mockUuid(),
        name: 'Bubblegum',
        hex: '#FD5DA8',
      },
      {
        id: mockUuid(),
        name: 'Ballet Slipper',
        hex: '#F79AC0',
      },
      {
        id: mockUuid(),
        name: 'Lemonade Crepe',
        hex: '#F2B8C6',
      },
      {
        id: mockUuid(),
        name: 'Magenta Process',
        hex: '#E11584',
      },
      {
        id: mockUuid(),
        name: 'Hot Pink',
        hex: '#FF1694',
      },
    ],
  },
  {
    color: 'purple',
    shades: [
      {
        id: mockUuid(),
        name: 'Mauve',
        hex: '#7A4988',
      },
      {
        id: mockUuid(),
        name: 'Dark Violet',
        hex: '#710193',
      },
      {
        id: mockUuid(),
        name: 'Boysenberry',
        hex: '#630436',
      },
      {
        id: mockUuid(),
        name: 'Electric Lavender',
        hex: '#E39FF6',
      },
      {
        id: mockUuid(),
        name: 'Plum',
        hex: '#601A35',
      },
      {
        id: mockUuid(),
        name: 'Strong Magenta',
        hex: '#A1045A',
      },
      {
        id: mockUuid(),
        name: 'Deep Lilac',
        hex: '#B65FCF',
      },
      {
        id: mockUuid(),
        name: 'Grape',
        hex: '#663046',
      },
      {
        id: mockUuid(),
        name: 'Royal Periwinkle',
        hex: '#BE93D4',
      },
      {
        id: mockUuid(),
        name: 'Sangria',
        hex: '#4D0F28',
      },
      {
        id: mockUuid(),
        name: 'Eggplant',
        hex: '#311432',
      },
      {
        id: mockUuid(),
        name: 'Jazzberry Jam',
        hex: '#67032F',
      },
      {
        id: mockUuid(),
        name: 'Iris',
        hex: '#9867C5',
      },
      {
        id: mockUuid(),
        name: 'Heather',
        hex: '#9E7BB5',
      },
      {
        id: mockUuid(),
        name: 'Amethyst',
        hex: '#A45EE5',
      },
      {
        id: mockUuid(),
        name: 'Raisin',
        hex: '#290916',
      },
      {
        id: mockUuid(),
        name: 'Medium Orchid',
        hex: '#AF69EF',
      },
      {
        id: mockUuid(),
        name: 'Dark Mulberry',
        hex: '#4C0121',
      },
      {
        id: mockUuid(),
        name: 'Deep Wine',
        hex: '#2C041C',
      },
    ],
  },
  {
    color: 'red',
    shades: [
      {
        id: mockUuid(),
        name: 'Imperial Red',
        hex: '#ED2939',
      },
      {
        id: mockUuid(),
        name: 'Scarlet',
        hex: '#FF2400',
      },
      {
        id: mockUuid(),
        name: 'Indian Red',
        hex: '#CD5C5C',
      },
      {
        id: mockUuid(),
        name: 'Barn Red',
        hex: '#7C0A02',
      },
      {
        id: mockUuid(),
        name: 'Chili Red',
        hex: '#C21807',
      },
      {
        id: mockUuid(),
        name: 'Ruby',
        hex: '#E0115F',
      },
      {
        id: mockUuid(),
        name: 'Maroon',
        hex: '#800000',
      },
      {
        id: mockUuid(),
        name: 'Fire Brick',
        hex: '#B22222',
      },
      {
        id: mockUuid(),
        name: 'Redwood',
        hex: '#A45A52',
      },
      {
        id: mockUuid(),
        name: 'Carmine',
        hex: '#960018',
      },
      {
        id: mockUuid(),
        name: 'Cherry',
        hex: '#990F02',
      },
      {
        id: mockUuid(),
        name: 'Rose',
        hex: '#E3242B',
      },
      {
        id: mockUuid(),
        name: 'Jam',
        hex: '#60100B',
      },
      {
        id: mockUuid(),
        name: 'Merlot',
        hex: '#541E1B',
      },
      {
        id: mockUuid(),
        name: 'Garnet',
        hex: '#610C04',
      },
      {
        id: mockUuid(),
        name: 'Crimson',
        hex: '#B90E0A',
      },
      {
        id: mockUuid(),
        name: 'Wine',
        hex: '#4E0707',
      },
      {
        id: mockUuid(),
        name: 'Brick',
        hex: '#7E2811',
      },
      {
        id: mockUuid(),
        name: 'Apple',
        hex: '#A91B0D',
      },
      {
        id: mockUuid(),
        name: 'Mahogany',
        hex: '#420C09',
      },
      {
        id: mockUuid(),
        name: 'Blood',
        hex: '#710C04',
      },
      {
        id: mockUuid(),
        name: 'Sangria',
        hex: '#5E1916',
      },
      {
        id: mockUuid(),
        name: 'Berry',
        hex: '#7A1712',
      },
      {
        id: mockUuid(),
        name: 'Currant',
        hex: '#680C07',
      },
      {
        id: mockUuid(),
        name: 'Blush',
        hex: '#BC544B',
      },
      {
        id: mockUuid(),
        name: 'Candy',
        hex: '#D21404',
      },
      {
        id: mockUuid(),
        name: 'Lipstick',
        hex: '#9B1003',
      },
    ],
  },
  {
    color: 'yellow',
    shades: [
      {
        id: mockUuid(),
        name: 'Tan',
        hex: '#E6DBAC',
      },
      {
        id: mockUuid(),
        name: 'Beige',
        hex: '#EEDC9A',
      },
      {
        id: mockUuid(),
        name: 'Macaroon',
        hex: '#F9E076',
      },
      {
        id: mockUuid(),
        name: 'Hazel Wood',
        hex: '#C9BB8E',
      },
      {
        id: mockUuid(),
        name: 'Granola',
        hex: '#D6B85A',
      },
      {
        id: mockUuid(),
        name: 'Oat',
        hex: '#DFC98A',
      },
      {
        id: mockUuid(),
        name: 'Egg Nog',
        hex: '#FAE29C',
      },
      {
        id: mockUuid(),
        name: 'Fawn',
        hex: '#C8A951',
      },
      {
        id: mockUuid(),
        name: 'Sugar Cookie',
        hex: '#F3EAAF',
      },
      {
        id: mockUuid(),
        name: 'Sand',
        hex: '#D8B863',
      },
      {
        id: mockUuid(),
        name: 'Sepia',
        hex: '#E3B778',
      },
      {
        id: mockUuid(),
        name: 'Latte',
        hex: '#E7C27D',
      },
      {
        id: mockUuid(),
        name: 'Oyster',
        hex: '#DCD7A0',
      },
      {
        id: mockUuid(),
        name: 'Biscotti',
        hex: '#E3C565',
      },
      {
        id: mockUuid(),
        name: 'Parmesan',
        hex: '#FDE992',
      },
      {
        id: mockUuid(),
        name: 'Hazelnut',
        hex: '#BDA55D',
      },
      {
        id: mockUuid(),
        name: 'Sandcastle',
        hex: '#DAC17C',
      },
      {
        id: mockUuid(),
        name: 'Buttermilk',
        hex: '#FDEFB2',
      },
      {
        id: mockUuid(),
        name: 'Sand Dollar',
        hex: '#EDE8BA',
      },
      {
        id: mockUuid(),
        name: 'Shortbread',
        hex: '#FBE790',
      },
    ],
  },
];

export default colors;
