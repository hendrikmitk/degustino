// Color data for seeding the database

interface ColorShade {
  name: string;
  hex: string;
}

interface ColorGroup {
  color: string;
  shades: ColorShade[];
}

const colors: ColorGroup[] = [
  {
    color: 'blue',
    shades: [
      {
        name: 'Turquoise',
        hex: '#40E0D0',
      },
      {
        name: 'Powder Blue',
        hex: '#B0E0E6',
      },
      {
        name: 'Sky blue',
        hex: '#ADD8E6',
      },
      {
        name: 'Electric blue',
        hex: '#7DF9FF',
      },
      {
        name: 'Baby blue',
        hex: '#89CFF0',
      },
      {
        name: 'Tiffany blue',
        hex: '#81D8D0',
      },
      {
        name: 'Steel Blue',
        hex: '#4682B4',
      },
      {
        name: 'Carolina blue',
        hex: '#4B9CD3',
      },
      {
        name: 'Turkish blue',
        hex: '#4F97A3',
      },
      {
        name: 'Maya blue',
        hex: '#73C2FB',
      },
      {
        name: 'Slate',
        hex: '#757C88',
      },
      {
        name: 'Sky',
        hex: '#63C5DA',
      },
      {
        name: 'Navy',
        hex: '#0A1172',
      },
      {
        name: 'Indigo',
        hex: '#281E5D',
      },
      {
        name: 'Cobalt',
        hex: '#1338BE',
      },
      {
        name: 'Teal',
        hex: '#48AAAD',
      },
      {
        name: 'Ocean',
        hex: '#016064',
      },
      {
        name: 'Peacock',
        hex: '#022D36',
      },
      {
        name: 'Azure',
        hex: '#1520A6',
      },
      {
        name: 'Cerulean',
        hex: '#0492C2',
      },
      {
        name: 'Lapis',
        hex: '#2832C2',
      },
      {
        name: 'Spruce',
        hex: '#2C3E4C',
      },
      {
        name: 'Stone',
        hex: '#59788E',
      },
      {
        name: 'Aegean',
        hex: '#1F456E',
      },
      {
        name: 'Blueberry',
        hex: '#241571',
      },
      {
        name: 'Denim',
        hex: '#151E3D',
      },
      {
        name: 'Admiral',
        hex: '#051094',
      },
      {
        name: 'Sapphire',
        hex: '#52B2BF',
      },
      {
        name: 'Arctic',
        hex: '#82EEFD',
      },
    ],
  },
  {
    color: 'brown',
    shades: [
      {
        name: 'Brown Oil',
        hex: '#231709',
      },
      {
        name: 'Roasted Coffee',
        hex: '#4B371C',
      },
      {
        name: 'Mocha',
        hex: '#3C280D',
      },
      {
        name: 'Peanut Brown',
        hex: '#795C34',
      },
      {
        name: 'Carob',
        hex: '#362511',
      },
      {
        name: 'Hickory',
        hex: '#371D10',
      },
      {
        name: 'Wood',
        hex: '#3F301D',
      },
      {
        name: 'Pecan',
        hex: '#4A2511',
      },
      {
        name: 'Walnut',
        hex: '#432616',
      },
      {
        name: 'Caramel',
        hex: '#65350F',
      },
      {
        name: 'Gingerbread',
        hex: '#5E2C04',
      },
      {
        name: 'Syrup',
        hex: '#481F01',
      },
      {
        name: 'Dark Chocolate',
        hex: '#2E1503',
      },
      {
        name: 'Tortilla',
        hex: '#9A7B4F',
      },
      {
        name: 'Umber',
        hex: '#352315',
      },
      {
        name: 'Tawny',
        hex: '#80471C',
      },
      {
        name: 'Brunette',
        hex: '#3B1E08',
      },
      {
        name: 'Cinnamon Brown',
        hex: '#652A0E',
      },
      {
        name: 'Penny',
        hex: '#532915',
      },
      {
        name: 'Cedar Brown',
        hex: '#4A3728',
      },
    ],
  },
  {
    color: 'green',
    shades: [
      {
        name: 'Chartreuse',
        hex: '#B0FC38',
      },
      {
        name: 'Juniper',
        hex: '#3A5311',
      },
      {
        name: 'Sage',
        hex: '#728C69',
      },
      {
        name: 'Lime',
        hex: '#AEF359',
      },
      {
        name: 'Fern',
        hex: '#5DBB63',
      },
      {
        name: 'Olive',
        hex: '#98BF64',
      },
      {
        name: 'Emerald',
        hex: '#028A0F',
      },
      {
        name: 'Pear',
        hex: '#74B72E',
      },
      {
        name: 'Moss',
        hex: '#466D1D',
      },
      {
        name: 'Shamrock',
        hex: '#03AC13',
      },
      {
        name: 'Seafoam',
        hex: '#3DED97',
      },
      {
        name: 'Pine',
        hex: '#234F1E',
      },
      {
        name: 'Parakeet',
        hex: '#03C04A',
      },
      {
        name: 'Mint',
        hex: '#99EDC3',
      },
      {
        name: 'Seaweed',
        hex: '#354A21',
      },
      {
        name: 'Pickle',
        hex: '#597D35',
      },
      {
        name: 'Pistachio',
        hex: '#B2D3C2',
      },
      {
        name: 'Basil',
        hex: '#32612D',
      },
      {
        name: 'Crocodile',
        hex: '#607D3B',
      },
    ],
  },
  {
    color: 'orange',
    shades: [
      {
        name: 'Orange',
        hex: '#ED7014',
      },
      {
        name: 'Tangerine',
        hex: '#FA8128',
      },
      {
        name: 'Merigold',
        hex: '#FCAE1E',
      },
      {
        name: 'Cider',
        hex: '#B56727',
      },
      {
        name: 'Rust',
        hex: '#8D4004',
      },
      {
        name: 'Ginger',
        hex: '#BE5504',
      },
      {
        name: 'Tiger',
        hex: '#FC6A03',
      },
      {
        name: 'Fire',
        hex: '#DD571C',
      },
      {
        name: 'Bronze',
        hex: '#B2560D',
      },
      {
        name: 'Cantaloupe',
        hex: '#FDA172',
      },
      {
        name: 'Apricot',
        hex: '#ED820E',
      },
      {
        name: 'Clay',
        hex: '#80400B',
      },
      {
        name: 'Honey',
        hex: '#EC9706',
      },
      {
        name: 'Carrot',
        hex: '#ED7117',
      },
      {
        name: 'Squash',
        hex: '#C95B0C',
      },
      {
        name: 'Spice',
        hex: '#7A3803',
      },
      {
        name: 'Marmalade',
        hex: '#D16002',
      },
      {
        name: 'Amber',
        hex: '#893101',
      },
      {
        name: 'Sandstone',
        hex: '#D67229',
      },
      {
        name: 'Yam',
        hex: '#CC5801',
      },
    ],
  },
  {
    color: 'pink',
    shades: [
      {
        name: 'Rose',
        hex: '#FC94AF',
      },
      {
        name: 'French Fuchsia',
        hex: '#FC46AA',
      },
      {
        name: 'Punch',
        hex: '#F25278',
      },
      {
        name: 'Blush',
        hex: '#FEC5E5',
      },
      {
        name: 'Watermelon',
        hex: '#FE7F9C',
      },
      {
        name: 'Flamingo',
        hex: '#FDA4BA',
      },
      {
        name: 'Rouge',
        hex: '#F26B8A',
      },
      {
        name: 'Light Salmon',
        hex: '#FDAB9F',
      },
      {
        name: 'Coral Pink',
        hex: '#FE7D6A',
      },
      {
        name: 'Peach',
        hex: '#FC9483',
      },
      {
        name: 'Strawberry',
        hex: '#FC4C4E',
      },
      {
        name: 'Rosewood',
        hex: '#9E4244',
      },
      {
        name: 'Lemonade',
        hex: '#FCBACB',
      },
      {
        name: 'Taffy',
        hex: '#FA86C4',
      },
      {
        name: 'Bubblegum',
        hex: '#FD5DA8',
      },
      {
        name: 'Ballet Slipper',
        hex: '#F79AC0',
      },
      {
        name: 'Lemonade Crepe',
        hex: '#F2B8C6',
      },
      {
        name: 'Magenta Process',
        hex: '#E11584',
      },
      {
        name: 'Hot Pink',
        hex: '#FF1694',
      },
    ],
  },
  {
    color: 'purple',
    shades: [
      {
        name: 'Mauve',
        hex: '#7A4988',
      },
      {
        name: 'Dark Violet',
        hex: '#710193',
      },
      {
        name: 'Boysenberry',
        hex: '#630436',
      },
      {
        name: 'Electric Lavender',
        hex: '#E39FF6',
      },
      {
        name: 'Plum',
        hex: '#601A35',
      },
      {
        name: 'Strong Magenta',
        hex: '#A1045A',
      },
      {
        name: 'Deep Lilac',
        hex: '#B65FCF',
      },
      {
        name: 'Grape',
        hex: '#663046',
      },
      {
        name: 'Royal Periwinkle',
        hex: '#BE93D4',
      },
      {
        name: 'Sangria',
        hex: '#4D0F28',
      },
      {
        name: 'Eggplant',
        hex: '#311432',
      },
      {
        name: 'Jazzberry Jam',
        hex: '#67032F',
      },
      {
        name: 'Iris',
        hex: '#9867C5',
      },
      {
        name: 'Heather',
        hex: '#9E7BB5',
      },
      {
        name: 'Amethyst',
        hex: '#A45EE5',
      },
      {
        name: 'Raisin',
        hex: '#290916',
      },
      {
        name: 'Medium Orchid',
        hex: '#AF69EF',
      },
      {
        name: 'Dark Mulberry',
        hex: '#4C0121',
      },
      {
        name: 'Deep Wine',
        hex: '#2C041C',
      },
    ],
  },
  {
    color: 'red',
    shades: [
      {
        name: 'Imperial Red',
        hex: '#ED2939',
      },
      {
        name: 'Scarlet',
        hex: '#FF2400',
      },
      {
        name: 'Indian Red',
        hex: '#CD5C5C',
      },
      {
        name: 'Barn Red',
        hex: '#7C0A02',
      },
      {
        name: 'Chili Red',
        hex: '#C21807',
      },
      {
        name: 'Ruby',
        hex: '#E0115F',
      },
      {
        name: 'Maroon',
        hex: '#800000',
      },
      {
        name: 'Fire Brick',
        hex: '#B22222',
      },
      {
        name: 'Redwood',
        hex: '#A45A52',
      },
      {
        name: 'Carmine',
        hex: '#960018',
      },
      {
        name: 'Cherry',
        hex: '#990F02',
      },
      {
        name: 'Rose',
        hex: '#E3242B',
      },
      {
        name: 'Jam',
        hex: '#60100B',
      },
      {
        name: 'Merlot',
        hex: '#541E1B',
      },
      {
        name: 'Garnet',
        hex: '#610C04',
      },
      {
        name: 'Crimson',
        hex: '#B90E0A',
      },
      {
        name: 'Wine',
        hex: '#4E0707',
      },
      {
        name: 'Brick',
        hex: '#7E2811',
      },
      {
        name: 'Apple',
        hex: '#A91B0D',
      },
      {
        name: 'Mahogany',
        hex: '#420C09',
      },
      {
        name: 'Blood',
        hex: '#710C04',
      },
      {
        name: 'Sangria',
        hex: '#5E1916',
      },
      {
        name: 'Berry',
        hex: '#7A1712',
      },
      {
        name: 'Currant',
        hex: '#680C07',
      },
      {
        name: 'Blush',
        hex: '#BC544B',
      },
      {
        name: 'Candy',
        hex: '#D21404',
      },
      {
        name: 'Lipstick',
        hex: '#9B1003',
      },
    ],
  },
  {
    color: 'yellow',
    shades: [
      {
        name: 'Tan',
        hex: '#E6DBAC',
      },
      {
        name: 'Beige',
        hex: '#EEDC9A',
      },
      {
        name: 'Macaroon',
        hex: '#F9E076',
      },
      {
        name: 'Hazel Wood',
        hex: '#C9BB8E',
      },
      {
        name: 'Granola',
        hex: '#D6B85A',
      },
      {
        name: 'Oat',
        hex: '#DFC98A',
      },
      {
        name: 'Egg Nog',
        hex: '#FAE29C',
      },
      {
        name: 'Fawn',
        hex: '#C8A951',
      },
      {
        name: 'Sugar Cookie',
        hex: '#F3EAAF',
      },
      {
        name: 'Sand',
        hex: '#D8B863',
      },
      {
        name: 'Sepia',
        hex: '#E3B778',
      },
      {
        name: 'Latte',
        hex: '#E7C27D',
      },
      {
        name: 'Oyster',
        hex: '#DCD7A0',
      },
      {
        name: 'Biscotti',
        hex: '#E3C565',
      },
      {
        name: 'Parmesan',
        hex: '#FDE992',
      },
      {
        name: 'Hazelnut',
        hex: '#BDA55D',
      },
      {
        name: 'Sandcastle',
        hex: '#DAC17C',
      },
      {
        name: 'Buttermilk',
        hex: '#FDEFB2',
      },
      {
        name: 'Sand Dollar',
        hex: '#EDE8BA',
      },
      {
        name: 'Shortbread',
        hex: '#FBE790',
      },
    ],
  },
];

export default colors;
