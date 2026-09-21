const languagesRaw = ['de', 'en', 'ja'] as const;
const languages = [...languagesRaw, 'la'] as const
export type language = typeof languages[number];
type ITranslation = Record<language, string>;
type ITranslationRaw = Record<typeof languagesRaw[number], string>;

export function getBrowserLanguage(): language {
    for(const language of languages) {
        if (navigator.language.startsWith(language)) {
            return language;
        }
    }
    // Fallback to English if no match is found
    return 'en';
}

export const displayNames: ITranslation = {
    'de': 'Deutsch',
    'en': 'English',
    'ja': '日本語',
    'la': 'Latinum'
} as const;

export const translations: { [id: string]: ITranslationRaw } = {
    'Abies': {
        'de': 'Tanne',
        'en': 'Fir',
        'ja': 'モミ'
    },
    'Acer': {
        'de': 'Ahorn',
        'en': 'Maple',
        'ja': 'カエデ'
    },
    'Aesculus': {
        'de': 'Rosskastanie',
        'en': 'Horse Chestnut',
        'ja': 'トチノキ'
    },
    'Alnus': {
        'de': 'Erle',
        'en': 'Alder',
        'ja': 'ハンノキ'
    },
    'Ambrosia': {
        'de': 'Traubenkräuter',
        'en': 'Ragweed',
        'ja': 'ブタクサ'
    },
    'Artemisia': {
        'de': 'Beifuß',
        'en': 'Mugwort',
        'ja': 'ヨモギ'
    },
    'Asteraceae': {
        'de': 'Korbblütler',
        'en': 'Daisy',
        'ja': 'キク科'
    },
    'Betula': {
        'de': 'Birke',
        'en': 'Birch',
        'ja': 'シラカンバ'
    },
    'Carpinus': {
        'de': 'Hainbuchen',
        'en': 'Hornbeams',
        'ja': 'シデ'
    },
    'Castanea': {
        'de': 'Kastanien',
        'en': 'Chestnut',
        'ja': 'クリ'
    },
    'Chenopodium': {
        'de': 'Gänsefüße',
        'en': 'Goosefoot',
        'ja': 'アカザ'
    },
    'Corylus': {
        'de': 'Hasel',
        'en': 'Hazel',
        'ja': 'ハシバミ'
    },
    'Cruciferae': {
        'de': 'Kreuzblütler',
        'en': 'Mustards',
        'ja': 'アブラナ科'
    },
    'Cyperaceae': {
        'de': 'Sauergras',
        'en': 'Sedges',
        'ja': 'カヤツリグサ科'
    },
    'Erica': {
        'de': 'Heidekräuter',
        'en': 'Heath',
        'ja': 'エリカ'
    },
    'Fagus': {
        'de': 'Buche',
        'en': 'Beech',
        'ja': 'ブナ'
    },
    'Fraxinus': {
        'de': 'Esche',
        'en': 'Ash',
        'ja': 'トネリコ'
    },
    'Fungus': {
        'de': 'Schimmel',
        'en': 'Mold',
        'ja': 'カビ'
    },
    'Galium': {
        'de': 'Labkräuter',
        'en': 'Bedstraw',
        'ja': 'ヤエムグラ'
    },
    'Humulus': {
        'de': 'Hopfen',
        'en': 'Hops',
        'ja': 'ホップ'
    },
    'Impatiens': {
        'de': 'Springkraut',
        'en': 'Balsam',
        'ja': 'ツリフネソウ'
    },
    'Juglans': {
        'de': 'Walnuss',
        'en': 'Walnut',
        'ja': 'クルミ'
    },
    'Larix': {
        'de': 'Lärchen',
        'en': 'Larch',
        'ja': 'カラマツ'
    },
    'Picea': {
        'de': 'Fichten',
        'en': 'Spruce',
        'ja': 'トウヒ'
    },
    'Pinaceae': {
        'de': 'Kieferngewächse',
        'en': 'Pine',
        'ja': 'マツ科'
    },
    'Pinus': {
        'de': 'Kiefern',
        'en': 'Pine',
        'ja': 'マツ'
    },
    'Plantago': {
        'de': 'Wegerich',
        'en': 'Plantain',
        'ja': 'オオバコ'
    },
    'Platanus': {
        'de': 'Platanen',
        'en': 'Plane',
        'ja': 'プラタナス'
    },
    'Poaceae': {
        'de': 'Gräser',
        'en': 'Grass',
        'ja': 'イネ科'
    },
    'Populus': {
        'de': 'Pappeln',
        'en': 'Poplar',
        'ja': 'ポプラ'
    },
    'Quercus': {
        'de': 'Eichen',
        'en': 'Oak',
        'ja': 'コナラ'
    },
    'Quercus ilex': {
        'de': 'Steineiche',
        'en': 'Holm oak',
        'ja': 'セイヨウヒイラギガシ'
    },
    'Rumex': {
        'de': 'Sauerampfer',
        'en': 'Dock',
        'ja': 'スイバ'
    },
    'Salix': {
        'de': 'Weide',
        'en': 'Willow',
        'ja': 'ヤナギ'
    },
    'Sambucus': {
        'de': 'Holunder',
        'en': 'Elder',
        'ja': 'ニワトコ'
    },
    'Secale': {
        'de': 'Roggen',
        'en': 'Rye',
        'ja': 'ライ麦'
    },
    'Taxus': {
        'de': 'Eibe',
        'en': 'Yew',
        'ja': 'イチイ'
    },
    'Tilia': {
        'de': 'Linden',
        'en': 'Linden',
        'ja': 'シナノキ'
    },
    'Ulmus': {
        'de': 'Ulmen',
        'en': 'Elm',
        'ja': 'ニレ'
    },
    'Urtica': {
        'de': 'Brennnessel',
        'en': 'Nettle',
        'ja': 'イラクサ'
    }
}

export const ui: Record<string, ITranslation> = {
    'title': {
        'de': 'Pollen in München',
        'en': 'Pollen in Munich',
        'ja': 'ミュンヘンの花粉情報',
        'la': 'Pollen Monacense'
    },
    'noPollen': {
        'de': 'Derzeit kein Pollenflug in München!',
        'en': 'Currently no pollen in Munich!',
        'ja': '現在、ミュンヘンでは花粉は飛散していません',
        'la': 'Nunc nullum pollen Monaci!'
    },
    'error': {
        'de': 'Ein Fehler ist aufgetreten!',
        'en': 'An error occurred!',
        'ja': 'エラーが発生しました',
        'la': 'Error accidit!'
    },
    'tryAgain': {
        'de': 'Erneut versuchen',
        'en': 'Try again',
        'ja': '再試行',
        'la': 'Iterum tempta'
    },
    'noMeasurement': {
        'de': 'Pollenmessung derzeit nicht verfügbar',
        'en': 'Pollen measurement currently not available',
        'ja': '現在、花粉の観測データはありません',
        'la': 'Mensura pollinis nunc non praesto est'
    },
    'madeBy': {
        'de': 'Erstellt von',
        'en': 'Made by',
        'ja': '制作:',
        'la': 'Fecit'
    },
    'withDataFrom': {
        'de': 'mit Daten von',
        'en': 'with data from',
        'ja': '/ データ提供:',
        'la': 'cum datis ex'
    },
    'hostedBy': {
        'de': 'Gehostet von',
        'en': 'Hosted by',
        'ja': 'ホスティング:',
        'la': 'Hospitatur ab'
    },
    'privacyRegulations': {
        'de': 'Datenschutzbestimmungen',
        'en': 'data privacy regulations',
        'ja': 'プライバシーポリシー',
        'la': 'normas secreti datorum'
    },
    'forecast': {
        'de': 'Vorhersage',
        'en': 'Forecast',
        'ja': '予報',
        'la': 'Praedictio'
    }
}
