import { getRuntimeEnv } from 'src/utils/runtimeEnv'
import FacebookIcon from '@mui/icons-material/Facebook'
import { STORY_STATUS } from 'src/components/writingStory/utils'
import { permissionsList } from 'src/helper/constant'
import { PATH } from 'src/router/Path'
import { GET_AGENCY_STORY } from 'src/services/http/EndPoints'
import { MODULE } from 'src/translations/constants'
import { ENGLISH } from 'src/translations/en'
import { HINDI } from 'src/translations/hi'


export const ACCESS_TOKEN_KEYWORD = 'accessToken'

export const IMAGEKIT_BASE_URL = 'https://img.republicworld.com/'

export const USER_INFO = 'userData'

export const NEWS_TYPE = {
  BREAKING: {
    display: translation => translation?.newsType?.breaking,
    value: 'BREAKING',
    className: 'red'
  },
  GENERAL: {
    display: translation => translation?.newsType?.general,
    value: 'GENERAL',
    className: ''
  }
}

export const STORY_CONTENT_TYPE = {
  ARTICLE: {
    key: 'ARTICLE',
    value: 'ARTICLE',
    display: 'Article'
  },
  VIDEO: {
    key: 'VIDEO',
    value: 'VIDEO',
    display: 'Video'
  },
  PHOTO: {
    key: 'PHOTO',
    value: 'PHOTO',
    display: 'Photo'
  },
  WEB_STORY: {
    key: 'WEB-STORIES',
    value: 'WEB-STORIES',
    display: 'Web Story'
  },
  VISUAL_STORY: {
    key: 'VISUAL-STORIES',
    value: 'VISUAL-STORIES',
    display: 'Visual Story'
  }
}

export const STORY_TYPE = {
  REGULAR: {
    display: 'Text Story',
    value: 'REGULAR',
    assignStory: {
      visibility: true
    },
    defaultNewsType: NEWS_TYPE.GENERAL,
    defaultContentType: STORY_CONTENT_TYPE.ARTICLE
  },
  DEEP_FOCUS: {
    display: 'Deep focus Story',
    value: 'DEEP-FOCUS',
    assignStory: {
      visibility: true
    },
    defaultNewsType: NEWS_TYPE.GENERAL,
    defaultContentType: STORY_CONTENT_TYPE.ARTICLE
  },
  LIVE_BLOG: {
    display: 'Live Blog Story',
    value: 'LIVE-BLOG',
    assignStory: {
      visibility: false
    },
    defaultNewsType: NEWS_TYPE.GENERAL,
    defaultContentType: STORY_CONTENT_TYPE.ARTICLE
  },
  OPINION: {
    display: 'Opinion Story',
    value: 'OPINION',
    assignStory: {
      visibility: true
    },
    defaultNewsType: NEWS_TYPE.GENERAL,
    defaultContentType: STORY_CONTENT_TYPE.ARTICLE
  },
  VIDEO: {
    display: 'Video Story',
    value: 'VIDEO',
    assignStory: {
      visibility: true
    },
    defaultNewsType: NEWS_TYPE.GENERAL,
    defaultContentType: STORY_CONTENT_TYPE.VIDEO
  },
  GALLERY: {
    display: 'Gallery Story',
    value: 'GALLERY',
    assignStory: {
      visibility: true
    },
    defaultNewsType: NEWS_TYPE.GENERAL,
    defaultContentType: STORY_CONTENT_TYPE.PHOTO
  },
  DEBATE: {
    display: 'Debate Story',
    value: 'DEBATE',
    assignStory: {
      visibility: false
    },
    defaultNewsType: NEWS_TYPE.GENERAL,
    defaultContentType: STORY_CONTENT_TYPE.VIDEO
  },
  SHOW: {
    display: 'Show Story',
    value: 'SHOW',
    assignStory: {
      visibility: false
    },
    defaultNewsType: NEWS_TYPE.GENERAL,
    defaultContentType: STORY_CONTENT_TYPE.VIDEO
  },
  SHORT: {
    display: 'Short Story',
    value: 'SHORT',
    assignStory: {
      visibility: true
    },
    defaultNewsType: NEWS_TYPE.GENERAL,
    defaultContentType: STORY_CONTENT_TYPE.VIDEO
  },
  WEB_STORY: {
    display: 'Web Story',
    value: 'WEB-STORIES',
    assignStory: {
      visibility: true
    },
    defaultNewsType: NEWS_TYPE.GENERAL,
    defaultContentType: STORY_CONTENT_TYPE.WEB_STORY
  },
  VISUAL_STORY: {
    display: 'Visual Story',
    value: 'VISUAL-STORIES',
    assignStory: {
      visibility: true
    },
    defaultNewsType: NEWS_TYPE.GENERAL,
    defaultContentType: STORY_CONTENT_TYPE.VISUAL_STORY
  },
  QUESTIONNAIRE: {
    display: 'Questionnaire Story',
    value: 'QUESTIONNAIRE',
    assignStory: {
      visibility: true
    },
    defaultNewsType: NEWS_TYPE.GENERAL,
    defaultContentType: STORY_CONTENT_TYPE.ARTICLE
  },
  AGENCY: {
    display: 'Agency Story',
    value: 'AGENCY',
    assignStory: {
      visibility: false
    },
    disabled: true,
    visibility: false,
    endpoint: storyUuid => GET_AGENCY_STORY(storyUuid),
    headers: {
      lang: false
    },
    defaultNewsType: NEWS_TYPE.GENERAL,
    defaultContentType: STORY_CONTENT_TYPE.ARTICLE
  }
}

export const AGENCY_STORY_SOURCE = translation => {
  return {
    [LANGUAGE.ENGLISH.value]: {
      PTI: {
        visibility: false,
        key: 'pti_official',
        value: 'pti_official',
        display: translation?.PTI,
        email: 'pti@republicworld.com'
      },
      APNEWS: {
        visibility: true,
        key: 'apnews_official',
        value: 'apnews_official',
        display: translation?.APNEWS,
        email: 'aptn@republicworld.com'
      },
      ANI: {
        visibility: true,
        key: 'ani_official',
        value: 'ani_official',
        display: translation?.ANI,
        email: 'ani+eng@republicworld.com'
      },
      IANI: {
        visibility: true,
        key: 'iani_official',
        value: 'iani_official',
        display: translation?.IANI,
        email: 'ians@republicworld.com'
      },
      REUTERS: {
        visibility: true,
        key: 'reuters_official',
        value: 'reuters_official',
        display: translation?.REUTERS,
        email: 'reuters@republicworld.com'
      }
    },
    [LANGUAGE.HINDI.value]: {
      PTI: {
        visibility: false,
        key: 'pti_official',
        value: 'pti_official',
        display: translation?.PTI,
        email: 'pti.hin@republicworld.com'
      },
      APNEWS: {
        visibility: true,
        key: 'apnews_official',
        value: 'apnews_official',
        display: translation?.APNEWS,
        email: 'aptn.hin@republicworld.com'
      },
      ANI: {
        visibility: true,
        key: 'ani_official',
        value: 'ani_official',
        display: translation?.ANI,
        email: 'ani+hin@republicworld.com'
      },
      IANI: {
        visibility: true,
        key: 'iani_official',
        value: 'iani_official',
        display: translation?.IANI,
        email: 'ians.hin@republicworld.com'
      },
      REUTERS: {
        visibility: true,
        key: 'reuters_official',
        value: 'reuters_official',
        display: translation?.REUTERS,
        email: 'reuters.hin@republicworld.com'
      }
    },
    [LANGUAGE.RBUSINESS.value]: {
      PTI: {
        visibility: false,
        key: 'pti_official',
        value: 'pti_official',
        display: translation?.PTI,
        email: 'pti+biz@republicworld.com'
      },
      APNEWS: {
        visibility: true,
        key: 'apnews_official',
        value: 'apnews_official',
        display: translation?.APNEWS,
        email: 'aptn+biz@republicworld.com'
      },
      ANI: {
        visibility: true,
        key: 'ani_official',
        value: 'ani_official',
        display: translation?.ANI,
        email: 'ani+biz@republicworld.com'
      },
      IANI: {
        visibility: true,
        key: 'iani_official',
        value: 'iani_official',
        display: translation?.IANI,
        email: 'ians+biz@republicworld.com'
      },
      REUTERS: {
        visibility: true,
        key: 'reuters_official',
        value: 'reuters_official',
        display: translation?.REUTERS,
        email: 'reuters+biz@republicworld.com'
      }
    },
    [LANGUAGE.RKANNADA.value]: {
      PTI: {
        visibility: false,
        key: 'pti_official',
        value: 'pti_official',
        display: translation?.PTI,
        email: 'pti+kan@republicworld.com'
      },
      APNEWS: {
        visibility: true,
        key: 'apnews_official',
        value: 'apnews_official',
        display: translation?.APNEWS,
        email: 'aptn+kan@republicworld.com'
      },
      ANI: {
        visibility: true,
        key: 'ani_official',
        value: 'ani_official',
        display: translation?.ANI,
        email: 'ani+kan@republicworld.com'
      },
      IANI: {
        visibility: true,
        key: 'iani_official',
        value: 'iani_official',
        display: translation?.IANI,
        email: 'ians+kan@republicworld.com'
      },
      REUTERS: {
        visibility: true,
        key: 'reuters_official',
        value: 'reuters_official',
        display: translation?.REUTERS,
        email: 'reuters+kan@republicworld.com'
      }
    }
  }
}

export const STATES = {
  // States
  ANDHRA_PRADESH: 'Andhra Pradesh',
  ARUNACHAL_PRADESH: 'Arunachal Pradesh',
  ASSAM: 'Assam',
  BIHAR: 'Bihar',
  CHHATTISGARH: 'Chhattisgarh',
  GOA: 'Goa',
  GUJARAT: 'Gujarat',
  HARYANA: 'Haryana',
  HIMACHAL_PRADESH: 'Himachal Pradesh',
  JHARKHAND: 'Jharkhand',
  KARNATAKA: 'Karnataka',
  KERALA: 'Kerala',
  MADHYA_PRADESH: 'Madhya Pradesh',
  MAHARASHTRA: 'Maharashtra',
  MANIPUR: 'Manipur',
  MEGHALAYA: 'Meghalaya',
  MIZORAM: 'Mizoram',
  NAGALAND: 'Nagaland',
  ODISHA: 'Odisha',
  PUNJAB: 'Punjab',
  RAJASTHAN: 'Rajasthan',
  SIKKIM: 'Sikkim',
  TAMIL_NADU: 'Tamil Nadu',
  TELANGANA: 'Telangana',
  TRIPURA: 'Tripura',
  UTTAR_PRADESH: 'Uttar Pradesh',
  UTTARAKHAND: 'Uttarakhand',
  WEST_BENGAL: 'West Bengal',

  // Union Territories
  ANDAMAN_AND_NICOBAR_ISLANDS: 'Andaman and Nicobar Islands',
  CHANDIGARH: 'Chandigarh',
  DADRA_AND_NAGAR_HAVELI_AND_DAMAN_AND_DIU: 'Dadra and Nagar Haveli and Daman and Diu',
  DELHI: 'Delhi',
  JAMMU_AND_KASHMIR: 'Jammu and Kashmir',
  LADAKH: 'Ladakh',
  LAKSHADWEEP: 'Lakshadweep',
  PUDUCHERRY: 'Puducherry'
}


export const CITIES = {
  [STATES.ANDHRA_PRADESH]: [
    'Hyderabad',
    'Visakhapatnam',
    'Vijayawada',
    'Guntur',
    'Warangal',
    'Nellore',
    'Kurnool',
    'Rajahmundry',
    'Tirupati',
    'Kakinada',
    'Kadapa',
    'Anantapur',
    'Vizianagaram',
    'Eluru',
    'Ongole',
    'Nandyal',
    'Machilipatnam',
    'Adoni',
    'Tenali',
    'Proddatur',
    'Chittoor',
    'Hindupur',
    'Bhimavaram',
    'Madanapalle',
    'Guntakal',
    'Dharmavaram',
    'Gudivada',
    'Srikakulam',
    'Narasaraopet',
    'Tadipatri',
    'Tadepalligudem',
    'Chilakaluripet',
    'Yemmiganur',
    'Mandapeta',
    'Tenali',
    'Amalapuram'
  ],
  [STATES.ARUNACHAL_PRADESH]: [
    'Itanagar',
    'Naharlagun',
    'Pasighat',
    'Tawang',
    'Ziro',
    'Along',
    'Tezu',
    'Bomdila',
    'Aalo',
    'Daporijo',
    'Roing',
    'Khonsa',
    'Seppa'
  ],
  [STATES.ASSAM]: [
    'Guwahati',
    'Silchar',
    'Dibrugarh',
    'Jorhat',
    'Nagaon',
    'Tinsukia',
    'Tezpur',
    'Bongaigaon',
    'Karimganj',
    'Sivasagar',
    'Goalpara',
    'Dhubri',
    'Diphu',
    'North Lakhimpur',
    'Lanka',
    'Hailakandi',
    'Barpeta',
    'Rangia',
    'Nalbari',
    'Mangaldoi',
    'Morigaon',
    'Dhemaji',
    'Kokrajhar',
    'Lumding',
    'Sibsagar'
  ],
  [STATES.BIHAR]: [
    'Patna',
    'Gaya',
    'Bhagalpur',
    'Muzaffarpur',
    'Darbhanga',
    'Arrah',
    'Bihar Sharif',
    'Hajipur',
    'Siwan',
    'Motihari',
    'Chhapra',
    'Purnia',
    'Saharsa',
    'Bettiah',
    'Sasaram',
    'Dehri',
    'Buxar',
    'Kishanganj',
    'Jamalpur',
    'Sitamarhi',
    'Jehanabad',
    'Aurangabad',
    'Katihar',
    'Navada',
    'Munger',
    'Danapur',
    'Chapra'
  ],
  [STATES.CHHATTISGARH]: [
    'Raipur',
    'Bilaspur',
    'Durg',
    'Bhilai',
    'Korba',
    'Rajnandgaon',
    'Jagdalpur',
    'Raigarh',
    'Ambikapur',
    'Mahasamund',
    'Dhamtari',
    'Chirmiri',
    'Bhatapara',
    'Dipka',
    'Dongargarh',
    'Jashpur',
    'Kanker',
    'Kawardha',
    'Kondagaon',
    'Rajpur',
    'Sakti',
    'Sarangarh',
    'Manendragarh',
    'Baloda Bazar'
  ],
  [STATES.GOA]: [
    'Panaji',
    'Margao',
    'Vasco da Gama',
    'Ponda',
    'Mapusa',
    'Bicholim',
    'Curchorem',
    'Cuncolim',
    'Valpoi',
    'Canacona',
    'Quepem',
    'Cortalim',
    'Sanguem',
    'Sanquelim'
  ],
  [STATES.GUJARAT]: [
    'Ahmedabad',
    'Surat',
    'Vadodara',
    'Rajkot',
    'Bhavnagar',
    'Jamnagar',
    'Junagadh',
    'Gandhinagar',
    'Gandhidham',
    'Nadiad',
    'Mehsana',
    'Anand',
    'Navsari',
    'Morbi',
    'Surendranagar',
    'Bharuch',
    'Porbandar',
    'Godhra',
    'Vapi',
    'Valsad',
    'Bhuj',
    'Veraval',
    'Palanpur',
    'Patan',
    'Deesa',
    'Amreli',
    'Ankleshwar'
  ],
  [STATES.HARYANA]: [
    'Chandigarh',
    'Mohali',
    'Panchkula',
    'Ambala',
    'Yamunanagar',
    'Karnal',
    'Panipat',
    'Hisar',
    'Rohtak',
    'Sirsa',
    'Sonipat',
    'Bhiwani',
    'Kaithal',
    'Pehowa',
    'Kurukshetra',
    'Jind',
    'Rewari',
    'Palwal',
    'Fatehabad',
    'Gurgaon',
    'Faridabad'
  ],
  [STATES.HIMACHAL_PRADESH]: [
    'Shimla',
    'Manali',
    'Dharamshala',
    'Solan',
    'Baddi',
    'Nahan',
    'Una',
    'Mandi',
    'Chamba',
    'Kullu',
    'Hamirpur',
    'Nalagarh',
    'Sundarnagar',
    'Paonta Sahib',
    'Bilaspur',
    'Rampur',
    'Parwanoo'
  ],
  [STATES.JHARKHAND]: [
    'Ranchi',
    'Jamshedpur',
    'Dhanbad',
    'Bokaro',
    'Deoghar',
    'Phusro',
    'Hazaribagh',
    'Giridih',
    'Ramgarh',
    'Medininagar',
    'Chirkunda',
    'Jhumri Tilaiya',
    'Chaibasa',
    'Gumla',
    'Gobindpur',
    'Chatra',
    'Lohardaga',
    'Kodarma',
    'Simdega',
    'Madhupur',
    'Garhwa',
    'Bundu',
    'Sahibganj'
  ],
  [STATES.KARNATAKA]: [
    'Bengaluru',
    'Mysore',
    'Hubli',
    'Mangalore',
    'Belgaum',
    'Davanagere',
    'Bellary',
    'Bijapur',
    'Shimoga',
    'Tumkur',
    'Raichur',
    'Bidar',
    'Hospet',
    'Hassan',
    'Gadag',
    'Udupi',
    'Robertsonpet',
    'Gulbarga',
    'Chitradurga',
    'Kolar',
    'Mandya',
    'Chikmagalur',
    'Gangawati',
    'Bagalkot',
    'Hosur'
  ],
  [STATES.KERALA]: [
    'Thiruvananthapuram',
    'Kochi',
    'Kozhikode',
    'Kollam',
    'Thrissur',
    'Palakkad',
    'Alappuzha',
    'Malappuram',
    'Kannur',
    'Kottayam',
    'Kasargod',
    'Mangalore',
    'Pathanamthitta',
    'Wayanad',
    'Idukki'
  ],
  [STATES.MADHYA_PRADESH]: [
    'Bhopal',
    'Indore',
    'Jabalpur',
    'Gwalior',
    'Ujjain',
    'Sagar',
    'Dewas',
    'Satna',
    'Ratlam',
    'Rewa',
    'Murwara (Katni)',
    'Singrauli',
    'Burhanpur',
    'Khandwa',
    'Morena',
    'Bhind',
    'Shivpuri',
    'Damoh',
    'Chhindwara',
    'Shivpuri',
    'Guna',
    'Khargone',
    'Mandsaur',
    'Sehore',
    'Raisen',
    'Betul',
    'Vidisha'
  ],
  [STATES.MAHARASHTRA]: [
    'Mumbai',
    'Pune',
    'Nagpur',
    'Thane',
    'Nashik',
    'Kalyan-Dombivali',
    'Vasai-Virar',
    'Aurangabad',
    'Navi Mumbai',
    'Solapur',
    'Bhiwandi',
    'Amravati',
    'Malegaon',
    'Kolhapur',
    'Sangli',
    'Jalgaon',
    'Akola',
    'Latur',
    'Dhule',
    'Ahmednagar',
    'Ichalkaranji',
    'Chandrapur',
    'Parbhani',
    'Jalna',
    'Bhusawal',
    'Nanded',
    'Satara',
    'Beed',
    'Yavatmal',
    'Panvel'
  ],
  [STATES.MANIPUR]: [
    'Imphal',
    'Thoubal',
    'Bishnupur',
    'Churachandpur',
    'Senapati',
    'Tamenglong',
    'Ukhrul',
    'Kakching',
    'Jiribam',
    'Lilong',
    'Kumbi'
  ],
  [STATES.MEGHALAYA]: [
    'Shillong',
    'Tura',
    'Jowai',
    'Nongpoh',
    'Baghmara',
    'Williamnagar',
    'Nongstoin',
    'Resubelpara',
    'Mawlai'
  ],
  [STATES.MIZORAM]: [
    'Aizawl',
    'Lunglei',
    'Champhai',
    'Serchhip',
    'Kolasib',
    'Saiha',
    'Bairabi',
    'Khawhai',
    'North Vanlaiphai',
    'North Vanlaiphai',
    'Tualbung'
  ],
  [STATES.NAGALAND]: ['Kohima', 'Dimapur', 'Wokha', 'Mokokchung', 'Tuensang', 'Phek', 'Zunheboto', 'Chumukedima'],
  [STATES.ODISHA]: [
    'Bhubaneswar',
    'Cuttack',
    'Rourkela',
    'Berhampur',
    'Sambalpur',
    'Puri',
    'Balasore',
    'Brahmapur',
    'Baripada',
    'Bhadrak',
    'Balangir',
    'Jharsuguda',
    'Jeypore',
    'Bargarh',
    'Paradip',
    'Baleshwar',
    'Bhawanipatna',
    'Dhenkanal',
    'Barbil',
    'Kendujhar',
    'Sunabeda',
    'Rayagada',
    'Bhadrak',
    'Angul',
    'Koraput',
    'Kendrapara',
    'Jajpur',
    'Paradip'
  ],
  [STATES.PUNJAB]: [
    'Chandigarh',
    'Ludhiana',
    'Amritsar',
    'Jalandhar',
    'Patiala',
    'Bathinda',
    'Pathankot',
    'Hoshiarpur',
    'Mohali',
    'Moga',
    'Batala',
    'Pathankot',
    'Abohar',
    'Malerkotla',
    'Khanna',
    'Phagwara',
    'Muktasar',
    'Firozpur',
    'Kapurthala',
    'Rajpura',
    'Sangrur',
    'Fatehgarh Sahib',
    'Faridkot',
    'Gurdaspur',
    'Sahibzada Ajit Singh Nagar'
  ],
  [STATES.RAJASTHAN]: [
    'Jaipur',
    'Jodhpur',
    'Udaipur',
    'Kota',
    'Bikaner',
    'Ajmer',
    'Bhilwara',
    'Alwar',
    'Bharatpur',
    'Sikar',
    'Pali',
    'Sri Ganganagar',
    'Hanumangarh',
    'Barmer',
    'Chittorgarh',
    'Sawai Madhopur',
    'Dausa',
    'Nagaur',
    'Tonk',
    'Jaisalmer',
    'Churu',
    'Jhunjhunu',
    'Kishangarh',
    'Dholpur',
    'Banswara',
    'Dungarpur',
    'Sikar',
    'Jhunjhunu'
  ],
  [STATES.SIKKIM]: [
    'Gangtok',
    'Namchi',
    'Gyalshing',
    'Rangpo',
    'Soreng',
    'Singtam',
    'Mangan',
    'Nayabazar',
    'Mangan',
    'Nayabazar'
  ],
  [STATES.TAMIL_NADU]: [
    'Chennai',
    'Coimbatore',
    'Madurai',
    'Tiruchirappalli',
    'Tiruppur',
    'Salem',
    'Erode',
    'Tirunelveli',
    'Vellore',
    'Thoothukudi',
    'Dindigul',
    'Thanjavur',
    'Ranipet',
    'Sivakasi',
    'Karur',
    'Udhagamandalam',
    'Nagercoil',
    'Kumbakonam',
    'Rajapalayam',
    'Pollachi',
    'Ambur',
    'Mayiladuthurai',
    'Neyveli',
    'Pudukkottai',
    'Cuddalore',
    'Kanchipuram',
    'Tiruvannamalai',
    'Karaikkudi',
    'Nagapattinam',
    'Srivilliputhur',
    'Perambalur'
  ],
  [STATES.TELANGANA]: [
    'Hyderabad',
    'Warangal',
    'Karimnagar',
    'Nizamabad',
    'Khammam',
    'Ramagundam',
    'Mahbubnagar',
    'Nalgonda',
    'Adilabad',
    'Suryapet',
    'Miryalaguda',
    'Bhadradri Kothagudem',
    'Jagtial',
    'Wanaparthy',
    'Mancherial',
    'Nirmal',
    'Kamareddy',
    'Sangareddy',
    'Siddipet',
    'Medak',
    'Kothagudem',
    'Vikarabad',
    'Jangaon',
    'Bodhan',
    'Bellampalle',
    'Mahbubabad',
    'Jagtial',
    'Basar',
    'Sircilla'
  ],
  [STATES.TRIPURA]: [
    'Agartala',
    'Dharmanagar',
    'Udaipur',
    'Kailashahar',
    'Ambassa',
    'Khowai',
    'Belonia',
    'Kamalpur',
    'Sonamura',
    'Bishalgarh',
    'Jogendranagar'
  ],
  [STATES.UTTAR_PRADESH]: [
    'Lucknow',
    'Kanpur',
    'Varanasi',
    'Prayagraj',
    'Agra',
    'Noida',
    'Meerut',
    'Ghaziabad',
    'Aligarh',
    'Moradabad',
    'Bareilly',
    'Saharanpur',
    'Gorakhpur',
    'Firozabad',
    'Jhansi',
    'Muzaffarnagar',
    'Mathura',
    'Budaun',
    'Rampur',
    'Shahjahanpur',
    'Ayodhya',
    'Hapur',
    'Sambhal',
    'Amroha',
    'Farrukhabad',
    'Loni',
    'Mirzapur',
    'Basti',
    'Unnao'
  ],
  [STATES.UTTARAKHAND]: [
    'Dehradun',
    'Haridwar',
    'Roorkee',
    'Haldwani',
    'Rudrapur',
    'Kashipur',
    'Rishikesh',
    'Roorkee',
    'Kotdwara',
    'Kichha',
    'Nainital',
    'Pithoragarh',
    'Ramnagar',
    'Manglaur',
    'Jaspur',
    'Sitarganj'
  ],
  [STATES.WEST_BENGAL]: [
    'Kolkata',
    'Asansol',
    'Siliguri',
    'Durgapur',
    'Bardhaman',
    'Malda',
    'Baharampur',
    'Kharagpur',
    'Haldia',
    'Raiganj',
    'English Bazar',
    'Krishnanagar',
    'Santipur',
    'Ranaghat',
    'Jalpaiguri',
    'Balurghat',
    'Bangaon',
    'Basirhat',
    'Bankura',
    'Chinsurah',
    'Alipurduar',
    'Purulia',
    'Jangipur',
    'Medinipur',
    'Cooch Behar'
  ],
  [STATES.JAMMU_AND_KASHMIR]: [
    'Srinagar',
    'Jammu',
    'Anantnag',
    'Baramulla',
    'Udhampur',
    'Pulwama',
    'Kathua',
    'Kupwara',
    'Rajouri',
    'Sopore',
    'Poonch',
    'Kulgam',
    'Ganderbal',
    'Budgam'
  ],
  [STATES.LADAKH]: [
    'Leh',
    'Kargil',
    'Diskit',
    'Nubra',
    'Padum',
    'Tangtse'
  ],
  [STATES.DELHI]: [
    'New Delhi',
    'Dwarka',
    'Rohini',
    'Karol Bagh',
    'Saket',
    'Vasant Kunj',
    'Janakpuri',
    'Pitampura'
  ],
  [STATES.ANDAMAN_AND_NICOBAR_ISLANDS]: ['Port Blair'],
  [STATES.CHANDIGARH]: ['Chandigarh'],
  [STATES.DADRA_AND_NAGAR_HAVELI_AND_DAMAN_AND_DIU]: ['Daman', 'Silvassa'],
  [STATES.LADAKH]: ['Leh', 'Kargil'],
  [STATES.LAKSHADWEEP]: ['Kavaratti'],
  [STATES.PUDUCHERRY]: ['Puducherry', 'Karaikal', 'Mahe', 'Yanam']
}

export const STORY_INITIAL_ACTION = {
  WRITE: {
    value: 'WRITE',
    display: translation => translation
  },
  ASSIGN: {
    value: 'ASSIGN',
    display: translation => translation
  }
}

export const ACCOUNT_TYPE = {
  author: {
    value: 'AUTHOR',
    display: 'Author'
  },
  anchor: {
    value: 'ANCHOR',
    display: 'Anchor'
  },
  admin: {
    value: 'ADMIN',
    display: 'Admin'
  },
  super: {
    value: 'SUPER',
    display: 'Super Admin'
  }
}

export const USER_ROLE = {
  ADMIN: {
    key: 'ADMIN',
    display: 'Admin',
    dashboardPath: PATH.EDITOR_DASHBOARD,
    homePath: PATH.HOME,
    accountTypes: [ACCOUNT_TYPE.admin],
    defaultAccess: [
      permissionsList.ACCOUNTS_AND_ACCESS_MANAGER,
      permissionsList.CATEGORY_MANAGER,
      permissionsList.AGENCY_STORY,
      permissionsList.ASSIGN_STORY,
      permissionsList.EDITOR_DASHBOARD,
      permissionsList.DEBATES,
      permissionsList.POLL_MANAGER,
      permissionsList.WRITING_STORY,
      permissionsList.WRITERS_DASHBOARD,
      permissionsList.BREAKING_NEWS,
      permissionsList.GLOBAL_BREAKING_NEWS,
      permissionsList.PAGE_MANAGER,
      permissionsList.IMAGE_BANK_MANAGER,
      permissionsList.QUICKS,
      permissionsList.STICKER,
      permissionsList.PREFIX,
      permissionsList.TAG_MANAGER,
      permissionsList.DISCLAIMER_MANAGER,
      permissionsList.PLAYLIST_MANAGER,
      permissionsList.NOTIFICATION,
      permissionsList.ARTICLES_REPORT,
      permissionsList.STATIC_PAGES,
      permissionsList.ADS_FILE,
      permissionsList.VIDEO_BANK_MANAGER
    ],
    filterModulesFromList: [permissionsList.WRITERS_DASHBOARD],
    moduleConfig: {
      story: {
        defaultSelectedTab: STORY_INITIAL_ACTION.WRITE,
        lockAccess: false,
        unlockAccess: (storyInfo, userId) => true,
        create: {
          write: {
            showGenerateStoryUsingAI: true,
            allowedStoryType: Object.values(STORY_TYPE).filter(story => story !== STORY_TYPE.AGENCY),
            actions: () => {
              return {
                saveAsDraft: {
                  visibility: false
                },
                saveAndContinue: {
                  visibility: true
                },
                assign: {
                  visibility: false
                }
              }
            }
          },
          media: {
            actions: () => {
              return {
                saveAsDraft: {
                  visibility: false
                }
              }
            }
          },
          publish: {
            actions: () => {
              return {
                submit: {
                  visibility: true
                },
                schedule: {
                  visibility: true
                },
                preview: {
                  visibility: true
                },
                publish: {
                  visibility: true
                }
              }
            }
          },
          visibility: true,
          allowForceUpdate: true
        },
        assign: {
          visibility: false
        }
      },
      category: {
        type: {
          disabled: false,
          visibility: true
        },
        template: {
          disabled: false,
          visibility: true
        },
        isPinable: {
          disabled: false,
          visibility: true
        }
      },
      shouldDeleteUser: false,
      shouldDisableUser: false,
      shouldEditUser: true,
      resetPassword: {
        allowSelfReset: true,
        allowResetOfAllUsers: false
      }
    }
  },

  EDITOR: {
    key: 'EDITOR',
    display: 'Editor',
    dashboardColumnHeader: 'Pending to publish',
    dashboardPath: PATH.EDITOR_DASHBOARD,
    accountTypes: [ACCOUNT_TYPE.author, ACCOUNT_TYPE.anchor],
    defaultAccess: [
      permissionsList.WRITERS_DASHBOARD,
      permissionsList.AGENCY_STORY,
      permissionsList.ASSIGN_STORY,
      permissionsList.EDITOR_DASHBOARD,
      permissionsList.WRITING_STORY,
      permissionsList.DEBATES,
      permissionsList.POLL_MANAGER,
      permissionsList.BREAKING_NEWS,
      permissionsList.GLOBAL_BREAKING_NEWS,
      permissionsList.IMAGE_BANK_MANAGER,
      permissionsList.QUICKS,
      permissionsList.STICKER,
      permissionsList.PREFIX,
      permissionsList.TAG_MANAGER,
      permissionsList.DISCLAIMER_MANAGER,
      permissionsList.PLAYLIST_MANAGER,
      permissionsList.NOTIFICATION,
      permissionsList.ARTICLES_REPORT,
    ],
    filterModulesFromList: [permissionsList.WRITERS_DASHBOARD],
    homePath: PATH.HOME,
    moduleConfig: {
      story: {
        defaultSelectedTab: STORY_INITIAL_ACTION.ASSIGN,
        lockAccess: true,
        unlockAccess: (storyInfo, userId) => storyInfo?.picked_by === userId,
        create: {
          write: {
            showGenerateStoryUsingAI: false,
            allowedStoryType: Object.values(STORY_TYPE).filter(story => story !== STORY_TYPE.AGENCY),
            actions: storyDetails => {
              return {
                saveAsDraft: {
                  visibility: true
                },
                saveAndContinue: {
                  visibility: true
                },
                assign: {
                  visibility: false

                  // visibility: storyDetails?.status !== STORY_STATUS.PUBLISH
                }
              }
            }
          },
          media: {
            actions: () => {
              return {
                saveAsDraft: {
                  visibility: true
                }
              }
            }
          },
          publish: {
            actions: () => {
              return {
                submit: {
                  visibility: false
                },
                schedule: {
                  visibility: true
                },
                preview: {
                  visibility: true
                },
                publish: {
                  visibility: true
                }
              }
            }
          },
          visibility: true,
          allowForceUpdate: false
        },
        assign: {
          visibility: false
        }
      },
      category: {
        type: {
          disabled: false,
          visibility: true
        },
        template: {
          disabled: false,
          visibility: true
        },
        isPinable: {
          disabled: false,
          visibility: true
        }
      },
      shouldDeleteUser: false,
      shouldDisableUser: false,
      shouldEditUser: false,
      resetPassword: {
        allowSelfReset: true,
        allowResetOfAllUsers: false
      }
    }
  },

  WRITER: {
    key: 'WRITER',
    display: 'Writer',
    dashboardColumnHeader: 'Todo',
    dashboardPath: PATH.WRITER_DASHBOARD,
    homePath: PATH.HOME,
    accountTypes: [ACCOUNT_TYPE.author, ACCOUNT_TYPE.anchor],
    defaultAccess: [
      permissionsList.AGENCY_STORY,
      permissionsList.WRITERS_DASHBOARD,
      permissionsList.WRITING_STORY,
      permissionsList.IMAGE_BANK_MANAGER
    ],
    filterModulesFromList: [permissionsList.EDITOR_DASHBOARD],
    moduleConfig: {
      story: {
        defaultSelectedTab: STORY_INITIAL_ACTION.WRITE,
        lockAccess: false,
        unlockAccess: (storyInfo, userId) => false,
        create: {
          write: {
            showGenerateStoryUsingAI: false,
            allowedStoryType: Object.values(STORY_TYPE).filter(story => story !== STORY_TYPE.AGENCY), //ASSIGN STORY
            actions: (storyInfo, userId) => {
              const selfWrittenStory = storyInfo?.createdBy === undefined || storyInfo?.createdBy === userId
              const nonPublishedStory = storyInfo?.status !== STORY_STATUS.PUBLISH

              return {
                saveAsDraft: {
                  visibility: selfWrittenStory && nonPublishedStory
                },
                saveAndContinue: {
                  visibility: true
                },
                assign: {
                  visibility: false
                }
              }
            }
          },
          media: {
            actions: (storyInfo, userId) => {
              const selfWrittenStory = storyInfo?.createdBy === undefined || storyInfo?.createdBy === userId
              const nonPublishedStory = storyInfo?.status !== STORY_STATUS.PUBLISH

              return {
                saveAsDraft: {
                  visibility: selfWrittenStory && nonPublishedStory
                }
              }
            }
          },
          publish: {
            actions: (storyInfo, userId) => {
              const selfWrittenStory = storyInfo?.createdBy === userId

              return {
                submit: {
                  visibility: !selfWrittenStory && storyInfo?.status !== STORY_STATUS.PUBLISH
                },
                schedule: {
                  visibility: selfWrittenStory
                },
                preview: {
                  visibility: true
                },
                publish: {
                  visibility: storyInfo?.status === STORY_STATUS.PUBLISH ? true : selfWrittenStory ? true : false
                }
              }
            }
          },
          visibility: true,
          allowForceUpdate: false
        },
        assign: {
          visibility: false
        }
      },
      shouldDeleteUser: false,
      shouldDisableUser: false,
      shouldEditUser: false,
      resetPassword: {
        allowSelfReset: true,
        allowResetOfAllUsers: false
      }
    }
  },

  LEADS: {
    key: 'LEADS',
    display: 'Lead',
    homePath: PATH.HOME,
    accountTypes: [ACCOUNT_TYPE.author, ACCOUNT_TYPE.anchor],
    defaultAccess: [
      permissionsList.AGENCY_STORY,
      permissionsList.WRITERS_DASHBOARD,
      permissionsList.IMAGE_BANK_MANAGER
    ],
    filterModulesFromList: [permissionsList.WRITERS_DASHBOARD],
    moduleConfig: {
      story: {
        defaultSelectedTab: STORY_INITIAL_ACTION.WRITE,
        lockAccess: false,
        unlockAccess: (storyInfo, userId) => false,
        create: {
          write: {
            showGenerateStoryUsingAI: false,
            allowedStoryType: Object.values(STORY_TYPE).filter(story => story !== STORY_TYPE.AGENCY),
            actions: () => {
              return {
                saveAsDraft: {
                  visibility: false
                },
                saveAndContinue: {
                  visibility: false
                },
                assign: {
                  visibility: false
                }
              }
            }
          },
          media: {
            actions: () => {
              return {
                saveAsDraft: {
                  visibility: false
                }
              }
            }
          },
          publish: {
            actions: () => {
              return {
                submit: {
                  visibility: false
                },
                schedule: {
                  visibility: false
                },
                publish: {
                  visibility: false
                }
              }
            }
          },
          visibility: true,
          allowForceUpdate: false
        },
        assign: {
          visibility: false
        }
      },
      shouldDeleteUser: false,
      shouldDisableUser: false,
      shouldEditUser: false,
      resetPassword: {
        allowSelfReset: true,
        allowResetOfAllUsers: false
      }
    }
  },

  SEO: {
    key: 'SEO',
    display: 'Seo',
    homePath: PATH.HOME,
    accountTypes: [ACCOUNT_TYPE.author, ACCOUNT_TYPE.anchor],
    defaultAccess: [
      permissionsList.ARTICLES_REPORT,
      permissionsList.DISCLAIMER_MANAGER,
      permissionsList.IMAGE_BANK_MANAGER,
      permissionsList.EDITOR_DASHBOARD,
      permissionsList.AGENCY_STORY
    ],
    filterModulesFromList: [permissionsList.WRITERS_DASHBOARD],
    moduleConfig: {
      story: {
        defaultSelectedTab: STORY_INITIAL_ACTION.WRITE,
        lockAccess: false,
        unlockAccess: (storyInfo, userId) => false,
        create: {
          write: {
            showGenerateStoryUsingAI: false,
            allowedStoryType: Object.values(STORY_TYPE).filter(story => story !== STORY_TYPE.AGENCY), //ASSIGN STORY
            actions: (storyInfo, userId) => {
              const selfWrittenStory = storyInfo?.createdBy === undefined || storyInfo?.createdBy === userId
              const nonPublishedStory = storyInfo?.status !== STORY_STATUS.PUBLISH

              return {
                saveAsDraft: {
                  visibility: selfWrittenStory && nonPublishedStory
                },
                saveAndContinue: {
                  visibility: true
                },
                assign: {
                  visibility: false
                }
              }
            }
          },
          media: {
            actions: (storyInfo, userId) => {
              const selfWrittenStory = storyInfo?.createdBy === undefined || storyInfo?.createdBy === userId
              const nonPublishedStory = storyInfo?.status !== STORY_STATUS.PUBLISH

              return {
                saveAsDraft: {
                  visibility: selfWrittenStory && nonPublishedStory
                }
              }
            }
          },
          publish: {
            actions: (storyInfo, userId) => {
              const selfWrittenStory = storyInfo?.createdBy === userId

              return {
                submit: {
                  visibility: false
                },
                schedule: {
                  visibility: true
                },
                preview: {
                  visibility: true
                },
                publish: {
                  visibility: true
                }
              }
            }
          },
          visibility: true,
          allowForceUpdate: false
        },
        assign: {
          visibility: false
        }
      },
      shouldDeleteUser: false,
      shouldDisableUser: false,
      shouldEditUser: false,
      resetPassword: {
        allowSelfReset: true,
        allowResetOfAllUsers: false
      }
    }
  },

  HR_ADMIN: {
    key: 'HR_ADMIN',
    display: 'HR Admin',
    dashboardPath: PATH.CAREER,
    homePath: PATH.HOME,
    accountTypes: [ACCOUNT_TYPE.admin],
    defaultAccess: [permissionsList.CAREER, permissionsList.CAREER_LOGS],
    filterModulesFromList: [permissionsList.WRITERS_DASHBOARD, permissionsList.EDITOR_DASHBOARD],
    moduleConfig: {
      shouldDeleteUser: false,
      shouldDisableUser: false,
      shouldEditUser: false,
      resetPassword: {
        allowSelfReset: true,
        allowResetOfAllUsers: false
      }
    }
  },

  HR: {
    key: 'HR',
    display: 'HR',
    dashboardPath: PATH.CAREER,
    homePath: PATH.HOME,
    accountTypes: [ACCOUNT_TYPE.admin],
    defaultAccess: [permissionsList.CAREER],
    filterModulesFromList: [permissionsList.WRITERS_DASHBOARD, permissionsList.EDITOR_DASHBOARD],
    moduleConfig: {
      shouldDeleteUser: false,
      shouldDisableUser: false,
      shouldEditUser: false,
      resetPassword: {
        allowSelfReset: true,
        allowResetOfAllUsers: false
      }
    }
  },

  RECRUITER: {
    key: 'RECRUITER',
    display: 'RECRUITER',
    homePath: PATH.HOME,
    accountTypes: [ACCOUNT_TYPE.admin],
    defaultAccess: [permissionsList.CAREER],
    filterModulesFromList: [permissionsList.WRITERS_DASHBOARD, permissionsList.EDITOR_DASHBOARD],
    moduleConfig: {
      shouldDeleteUser: false,
      shouldDisableUser: false,
      shouldEditUser: false,
      resetPassword: {
        allowSelfReset: true,
        allowResetOfAllUsers: false
      }
    }
  },

  AD_OPS: {
    key: 'AD_OPS',
    display: 'Ad Ops',
    homePath: PATH.HOME,
    accountTypes: [ACCOUNT_TYPE.author, ACCOUNT_TYPE.anchor],
    defaultAccess: [permissionsList.ADS_FILE],
    filterModulesFromList: [],
    moduleConfig: {
      story: {
        defaultSelectedTab: STORY_INITIAL_ACTION.WRITE,
        lockAccess: false,
        unlockAccess: (storyInfo, userId) => false,
        create: {
          write: {
            showGenerateStoryUsingAI: false,
            allowedStoryType: Object.values(STORY_TYPE).filter(story => story !== STORY_TYPE.AGENCY), //ASSIGN STORY
            actions: (storyInfo, userId) => {
              const selfWrittenStory = storyInfo?.createdBy === undefined || storyInfo?.createdBy === userId
              const nonPublishedStory = storyInfo?.status !== STORY_STATUS.PUBLISH

              return {
                saveAsDraft: {
                  visibility: selfWrittenStory && nonPublishedStory
                },
                saveAndContinue: {
                  visibility: false
                },
                assign: {
                  visibility: false
                }
              }
            }
          },
          media: {
            actions: (storyInfo, userId) => {
              const selfWrittenStory = storyInfo?.createdBy === undefined || storyInfo?.createdBy === userId
              const nonPublishedStory = storyInfo?.status !== STORY_STATUS.PUBLISH

              return {
                saveAsDraft: {
                  visibility: selfWrittenStory && nonPublishedStory
                }
              }
            }
          },
          publish: {
            actions: (storyInfo, userId) => {
              const selfWrittenStory = storyInfo?.createdBy === userId

              return {
                submit: {
                  visibility: false
                },
                schedule: {
                  visibility: false
                },
                preview: {
                  visibility: false
                },
                publish: {
                  visibility: false
                }
              }
            }
          },
          visibility: false,
          allowForceUpdate: false
        },
        assign: {
          visibility: false
        }
      },
      shouldDeleteUser: false,
      shouldDisableUser: false,
      shouldEditUser: false,
      resetPassword: {
        allowSelfReset: false,
        allowResetOfAllUsers: false
      }
    }
  },

  SUPER: {
    key: 'SUPER',
    display: 'Super Admin',
    dashboardPath: PATH.EDITOR_DASHBOARD,
    homePath: PATH.HOME,
    accountTypes: [ACCOUNT_TYPE.super],

    // SUPER admin has access to all modules
    defaultAccess: Object.values(permissionsList),
    filterModulesFromList: [],
    isSuperAdmin: true, // Flag to identify super admin
    moduleConfig: {
      story: {
        defaultSelectedTab: STORY_INITIAL_ACTION.WRITE,
        lockAccess: false,
        unlockAccess: (storyInfo, userId) => true,
        create: {
          write: {
            showGenerateStoryUsingAI: true,
            allowedStoryType: Object.values(STORY_TYPE).filter(story => story !== STORY_TYPE.AGENCY),
            actions: () => {
              return {
                saveAsDraft: {
                  visibility: true
                },
                saveAndContinue: {
                  visibility: true
                },
                assign: {
                  visibility: true
                }
              }
            }
          },
          media: {
            actions: () => {
              return {
                saveAsDraft: {
                  visibility: true
                }
              }
            }
          },
          publish: {
            actions: () => {
              return {
                submit: {
                  visibility: true
                },
                schedule: {
                  visibility: true
                },
                preview: {
                  visibility: true
                },
                publish: {
                  visibility: true
                }
              }
            }
          },
          visibility: true,
          allowForceUpdate: true
        },
        assign: {
          visibility: true
        }
      },
      category: {
        type: {
          disabled: false,
          visibility: true
        },
        template: {
          disabled: false,
          visibility: true
        },
        isPinable: {
          disabled: false,
          visibility: true
        }
      },
      shouldDeleteUser: true,
      shouldDisableUser: true,
      shouldEditUser: true,
      resetPassword: {
        allowSelfReset: true,
        allowResetOfAllUsers: true
      }
    }
  }
}

export const BREAKING_NEWS_TYPE = {
  BREAKING_NEWS: {
    key: 'BREAKING_NEWS',
    translationKey: MODULE.breakingNews,
    display: 'Breaking News',
    paramValue: 'BREAKINGNEWS',
    requestValue: 'BREAKINGNEWS'
  },
  BIG_BREAKING_NEWS: {
    key: 'BIG_BREAKING_NEWS',
    translationKey: null,
    display: 'Big Breaking News',
    paramValue: 'BIGBREAKINGNEWS',
    requestValue: 'BIGBREAKINGNEWS'
  },
  GLOBAL_BREAKING_NEWS: {
    key: 'GLOBAL_BREAKING_NEWS',
    translationKey: MODULE.globalBreakingNews,
    display: 'Global Breaking News',
    paramValue: 'GLOBALBREAKINGNEWS',
    requestValue: 'GLOBALBREAKINGNEWS'
  }
}

export const WIDGET_TYPE = {
  ANCHOR: {
    type: 'ANCHOR',
    display: 'Anchor',
    allowCreation: true,
    pinAnchorSectionVisibility: true
  },
  PIN_GROUP: {
    type: 'PIN-GROUP',
    display: 'Pin Group',
    endpointKey: 'pin-group',
    allowCreation: true,
    pinStorySectionVisibility: false
  },
  PIN_STORIES: {
    type: 'PIN-STORIES',
    display: 'Pin Stories',
    allowCreation: true,
    pinStorySectionVisibility: true
  },
  LIVE_TV: {
    type: 'LIVE-TV',
    display: 'Live Tv',
    allowCreation: true,
    multiple: false
  },
  LIVE_TV_STREAM: {
    type: 'LIVE-TV-STREAM',
    display: 'Live Tv Stream',
    allowCreation: true,
    multiple: true
  },
  POLL: {
    type: 'POLL',
    display: 'Poll',
    allowCreation: true
  },
  PIN_CATEGORY: {
    type: 'PIN-CATEGORY',
    display: 'Pin Category'
  },
  PIN_PLAYLIST: {
    type: 'PIN-PLAYLIST',
    display: 'Pin Playlist',
    allowCreation: true,
    pinPlaylistSectionVisibility: true
  },
  PIN_COMMENT: {
    type: 'PIN-COMMENT',
    display: 'Quote',
    allowCreation: true
  },
  PIN_EMBED: {
    type: 'PIN-EMBED',
    display: 'Pin Embed',
    allowCreation: true
  },
  PIN_WIDGET: {
    type: 'PIN-WIDGET',
    display: 'Pin WIDGET',
    endpointKey: 'pin-group',
    allowCreation: true,
    pinStorySectionVisibility: true
  },
  PIN_ADS: {
    type: 'PIN-ADS',
    display: 'Pin ADS',
    allowCreation: true,
    pinStorySectionVisibility: true
  },
  PIN_BANNER: {
    type: 'PIN-BANNER',
    display: 'PIN BANNER',
    allowCreation: true,
    pinStorySectionVisibility: true
  },
  PIN_CONTENT: {
    type: 'PIN-CONTENT',
    display: 'PIN CONTENT',
    allowCreation: true,
    pinStorySectionVisibility: true
  },
  PIN_SHORTCODE: {
    type: 'PIN-SHORTCODE',
    display: 'PIN SHORTCODE',
    allowCreation: true,
    pinStorySectionVisibility: true
  },
  SEO: {
    type: 'SEO',
    display: 'Seo Page Configuration',
    allowCreation: false
  },
  SEO_FOOTER: {
    type: 'SEO_FOOTER',
    display: 'Seo Footer',
    endpointKey: 'pin-group',
    allowCreation: true
  },
  TOP_NAVIGATION: {
    allowCreation: false
  }
}

export const STATUS = {
  ACTIVE: 1,
  INACTIVE: 0
}

export const BOOLEAN_STATUS = {
  ACTIVE: true,
  INACTIVE: false
}

export const STATUS_TYPE = {
  ACTIVE: {
    key: 'ACTIVE',
    value: true,
    display: 'Active'
  },
  INACTIVE: {
    key: 'INACTIVE',
    value: false,
    display: 'Inactive'
  }
}

export const SOCIAL_POST_PLATFORMS = [
  {
    title: 'Facebook',
    checked: false,
    link: '#'
  },
  {
    title: 'Instagram',
    checked: false,
    link: '#'
  },
  {
    title: 'Koo',
    checked: false,
    link: '#'
  }
]

export const SAVE_MODE = {
  CREATE: {
    key: 'create',
    type: 'CREATE',
    display: 'Create'
  },
  UPDATE: {
    key: 'update',
    type: 'UPDATE',
    display: 'Update'
  },
  DELETE: {
    type: 'DELETE',
    display: 'Delete'
  }
}

export const WIDGET_TEMPLATE_TYPE = {
  DEFAULT: {
    value: 'DEFAULT',
    display: 'DEFAULT',
    status: STATUS.ACTIVE,
    variants: [
      {
        value: 'DEFAULT',
        display: 'DEFAULT'
      }
    ]
  },
  GRID: {
    value: 'GRID',
    display: 'GRID',
    status: STATUS.ACTIVE,
    variants: [
      {
        value: 'DEFAULT',
        display: 'DEFAULT'
      }
    ]
  },
  VIDEO_CENTER: {
    value: 'VIDEO_CENTER',
    display: 'VIDEO_CENTER',
    status: STATUS.ACTIVE,
    variants: [
      {
        value: 'DEFAULT',
        display: 'DEFAULT'
      }
    ]
  },
  STORY_CARD: {
    value: 'STORY_CARD',
    display: 'STORY_CARD',
    status: STATUS.ACTIVE,
    variants: [
      {
        value: 'DEFAULT',
        display: 'DEFAULT'
      },
      {
        value: 'BIG',
        display: 'BIG'
      },
      {
        value: 'MEDIUM',
        display: 'MEDIUM'
      },
      {
        value: 'NOIMAGE',
        display: 'NOIMAGE'
      },
      { visibleInStory: false, visibleInCategory: false, value: 'FLIP', display: 'FLIP' }
    ]
  },
  STORY_CARD_IN_PCITURE: {
    value: 'STORY_CARD_IN_PCITURE',
    display: 'STORY_CARD_IN_PCITURE',
    status: STATUS.ACTIVE,
    variants: [
      {
        value: 'DEFAULT',
        display: 'DEFAULT'
      },
      {
        value: 'BIG',
        display: 'BIG'
      },
      {
        value: 'MEDIUM',
        display: 'MEDIUM'
      },
      {
        value: 'NOIMAGE',
        display: 'NOIMAGE'
      },
      { visibleInStory: false, visibleInCategory: false, value: 'FLIP', display: 'FLIP' }
    ]
  },
  POLL_CARD: {
    value: 'POLL_CARD',
    display: 'POLL_CARD',
    status: STATUS.ACTIVE,
    variants: [
      {
        value: 'DEFAULT',
        display: 'DEFAULT'
      }
    ]
  },
  SWIPER: {
    value: 'SWIPER',
    display: 'SWIPER',
    status: STATUS.ACTIVE,
    variants: [
      {
        value: 'DEFAULT',
        display: 'DEFAULT'
      }
    ]
  },
  LIVE_BLOG: {
    value: 'LIVE_BLOG',
    display: 'LIVE_BLOG',
    status: STATUS.ACTIVE,
    variants: [
      {
        value: 'DEFAULT',
        display: 'DEFAULT'
      }
    ]
  },
  LIVE_TV: {
    value: 'LIVE_TV',
    display: 'LIVE_TV',
    status: STATUS.ACTIVE,
    variants: [
      {
        value: 'DEFAULT',
        display: 'DEFAULT'
      }
    ]
  },
  SWIPER_IN_PICTURE: {
    value: 'SWIPER_IN_PICTURE',
    display: 'SWIPER_IN_PICTURE',
    status: STATUS.ACTIVE,
    variants: [
      {
        value: 'DEFAULT',
        display: 'DEFAULT'
      }
    ]
  },
  SWIPER_STORY_CARD: {
    value: 'SWIPER_STORY_CARD',
    display: 'SWIPER_STORY_CARD',
    status: STATUS.ACTIVE,
    variants: [
      {
        value: 'DEFAULT',
        display: 'DEFAULT'
      }
    ]
  },
  ADS_CARD: {
    value: 'ADS_CARD',
    display: 'ADS_CARD',
    status: STATUS.ACTIVE,
    variants: [
      {
        value: 'DEFAULT',
        display: 'DEFAULT'
      }
    ]
  },
  EMBED: {
    value: 'EMBED',
    display: 'EMBED',
    status: STATUS.ACTIVE,
    variants: [
      {
        value: 'DEFAULT',
        display: 'DEFAULT'
      }
    ]
  },
  ELECTION_KEY_DATES: {
    value: 'ELECTION_KEY_DATES',
    display: 'ELECTION_KEY_DATES',
    status: STATUS.ACTIVE,
    variants: [
      {
        value: 'DEFAULT',
        display: 'DEFAULT'
      }
    ]
  },
  ELECTION_KEY_CANDIDATES: {
    value: 'ELECTION_KEY_CANDIDATES',
    display: 'ELECTION_KEY_CANDIDATES',
    status: STATUS.ACTIVE,
    variants: [
      {
        value: 'DEFAULT',
        display: 'DEFAULT'
      }
    ]
  },
  GAINERS_AND_LOSERS: {
    value: 'GAINERS_AND_LOSERS',
    display: 'GAINERS_AND_LOSERS',
    status: STATUS.ACTIVE,
    variants: [
      {
        value: 'DEFAULT',
        display: 'DEFAULT'
      }
    ]
  },
  MARKETS: {
    value: 'MARKETS',
    display: 'MARKETS',
    status: STATUS.ACTIVE,
    variants: [
      {
        value: 'DEFAULT',
        display: 'DEFAULT'
      }
    ]
  },
  STORY_CARD_LISTING: {
    value: 'STORY_CARD_LISTING',
    display: 'STORY_CARD_LISTING',
    status: STATUS.ACTIVE,
    variants: [
      {
        value: 'DEFAULT',
        display: 'DEFAULT'
      }
    ]
  },
  STORY_CARD_LISTING_IN_PICTURE: {
    value: 'STORY_CARD_LISTING_IN_PICTURE',
    display: 'STORY_CARD_LISTING_IN_PICTURE',
    status: STATUS.ACTIVE,
    variants: [
      {
        value: 'DEFAULT',
        display: 'DEFAULT'
      }
    ]
  },
  BIG_BREAKING_NEWS: {
    value: 'BIG_BREAKING_NEWS',
    display: 'BIG_BREAKING_NEWS',
    status: STATUS.ACTIVE
  },
  JSON_CARD: {
    value: 'JSON_CARD',
    display: 'JSON_CARD',
    status: STATUS.ACTIVE
  },
  CONTENT: {
    value: 'HTMLCONTENT',
    display: 'HTMLCONTENT',
    status: STATUS.ACTIVE
  },
  SHORTCODE: {
    value: 'SHORTCODE',
    display: 'SHORTCODE',
    status: STATUS.ACTIVE
  },
  FAQ: {
    value: 'FAQ',
    display: 'FAQ',
    status: STATUS.ACTIVE
  },
  SEO_FOOTER: {
    value: 'SEO_FOOTER',
    display: 'SEO_FOOTER',
    status: STATUS.ACTIVE
  },
}

export const WIDGET_TEMPLATE_TYPE_FORM = {
  default: {
    value: 'DEFAULT',
    display: 'DEFAULT',
    status: STATUS.ACTIVE
  },
  BIG: {
    value: 'BIG',
    display: 'BIG',
    status: STATUS.ACTIVE
  },
  BIGNOIMAGE: {
    value: 'BIGNOIMAGE',
    display: 'BIGNOIMAGE',
    status: STATUS.ACTIVE
  },
  BIGFLIP: {
    value: 'BIGFLIP',
    display: 'BIGFLIP',
    status: STATUS.ACTIVE
  },
  MEDIUM: {
    value: 'MEDIUM',
    display: 'MEDIUM',
    status: STATUS.ACTIVE
  },
  NOIMAGE: {
    value: 'NOIMAGE',
    display: 'NOIMAGE',
    status: STATUS.ACTIVE
  },
  FLIP: {
    value: 'FLIP',
    display: 'FLIP',
    status: STATUS.ACTIVE
  },
  '16_9': {
    value: '16_9',
    display: '16_9',
    status: STATUS.ACTIVE
  },
  '9_16': {
    value: '9_16',
    display: '9_16',
    status: STATUS.ACTIVE
  },
  '1_1': {
    value: '1_1',
    display: '1_1',
    status: STATUS.ACTIVE
  },
  '3_4': {
    value: '3_4',
    display: '3_4',
    status: STATUS.ACTIVE
  },
  '4_3': {
    value: '4_3',
    display: '4_3',
    status: STATUS.ACTIVE
  },
  LIVEUPDATE: {
    value: 'LIVEUPDATE',
    display: 'LIVEUPDATE',
    status: STATUS.ACTIVE
  },
  JSON: {
    value: 'JSON',
    display: 'JSON',
    status: STATUS.ACTIVE
  },
  HIDDEN: {
    value: 'HIDDEN',
    display: 'HIDDEN',
    status: STATUS.ACTIVE
  },
  ANCHOR_STORY: {
    value: 'ANCHOR_STORY',
    display: 'ANCHOR_STORY',
    status: STATUS.ACTIVE
  },
  ANCHOR_STORY_FLIP: {
    value: 'ANCHOR_STORY_FLIP',
    display: 'ANCHOR_STORY_FLIP',
    status: STATUS.ACTIVE
  },
  STICKY_ADS: {
    value: 'STICKY_ADS',
    display: 'STICKY_ADS',
    status: STATUS.ACTIVE
  },
  FLIP_4_3: {
    value: "FLIP_4_3",
    display: "FLIP_4_3",
    status: STATUS.ACTIVE
  },
  MGADS: {
    value: "MGADS",
    display: "MGADS",
    status: STATUS.ACTIVE
  },
  VDO_ADS: {
    value: "VDO_ADS",
    display: "VDO_ADS",
    status: STATUS.ACTIVE
  },
  INFOGRAPIHCS: {
    value: "INFOGRAPIHCS",
    display: "INFOGRAPIHCS",
    status: STATUS.ACTIVE
  },
  LIVETV: {
    value: "LIVETV",
    display: "LIVETV",
    status: STATUS.ACTIVE
  },
  BANNER: {
    value: "BANNER",
    display: "BANNER",
    status: STATUS.ACTIVE
  },
  COMINGSOON: {
    value: "COMINGSOON",
    display: "COMINGSOON",
    status: STATUS.ACTIVE
  },
  SHOWS: {
    value: "SHOWS",
    display: "SHOWS",
    status: STATUS.ACTIVE
  },
  DEFAULTWITHCOUNT: {
    value: 'DEFAULTWITHCOUNT',
    display: 'DEFAULTWITHCOUNT',
    status: STATUS.ACTIVE
  },
  ANCHOR: {
    value: 'ANCHOR',
    display: 'ANCHOR',
    status: STATUS.ACTIVE
  },
  BROWSERBYCATEGORY: {
    value: 'BROWSERBYCATEGORY',
    display: 'BROWSERBYCATEGORY',
    status: STATUS.ACTIVE
  },
  LIST: {
    value: 'LIST',
    display: 'LIST',
    status: STATUS.ACTIVE
  },
  STORYDETAIL: {
    value: 'STORYDETAIL',
    display: 'STORYDETAIL',
    status: STATUS.ACTIVE
  },
  BIGSTORYDETAIL: {
    value: 'BIGSTORYDETAIL',
    display: 'BIGSTORYDETAIL',
    status: STATUS.ACTIVE
  },
  BIGINPICTURE: {
    value: 'BIGINPICTURE',
    display: 'BIGINPICTURE',
    status: STATUS.ACTIVE
  }
}

export const WIDGET_TEMPLATE_TYPE_GRID = {
  1: {
    value: '1',
    display: '1'
  },
  2: {
    value: '2',
    display: '2'
  },
  3: {
    value: '3',
    display: '3'
  },
  4: {
    value: '4',
    display: '4'
  },
  5: {
    value: '5',
    display: '5'
  },
  6: {
    value: '6',
    display: '6'
  },
  7: {
    value: '7',
    display: '7'
  },
  8: {
    value: '8',
    display: '8'
  },
  9: {
    value: '9',
    display: '9'
  },
  10: {
    value: '10',
    display: '10'
  },
  11: {
    value: '11',
    display: '11'
  },
  12: {
    value: '12',
    display: '12'
  }
}

export const REPUBLIC_LOGO_PATH = '/images/RLogo.svg'

export const DEFAULT_IMAGE_STYLE = {
  square: {
    width: '100%',
    aspectRatio: 1 / 1,
    objectFit: 'cover',
    objectPosition: '50% 50%'
  }
}

export const CATEGORY_LEVEL = {
  l1: 1,
  l2: 2,
  l3: 3,
  l4: 4
}

export const CARD_TEMPLATE_TYPE = {
  cardWithImage: 'CardWithImage',
  smallCard: 'SmallCard',
  bannerImageCard: 'BannerImageCard'
}

export const PAGE_TYPE = {
  PAGE: {
    key: 'page',
    visibility: true,
    disabled: true,
    value: 'PAGE',
    display: 'Page'
  },
  CATEGORY: {
    key: 'category',
    disabled: true,
    visibility: true,
    value: 'CATEGORY',
    display: 'Category'
  },
  TVAPP: {
    key: 'TV-APP',
    disabled: true,
    visibility: true,
    value: 'TV-APP',
    display: 'TV-APP',
  }
}

export const IMAGE_ASPECT_RATIO = {
  '16_9': {
    key: '16_9',
    value: 16 / 9,
    display: '16:9'
  },
  '1_1': {
    key: '1_1',
    value: 1 / 1,
    display: '1:1'
  },
  '4_3': {
    key: '4_3',
    value: 4 / 3,
    display: '4:3'
  },
  '3_4': {
    key: '3_4',
    value: 3 / 4,
    display: '3:4'
  },
  '9_16': {
    key: '9_16',
    value: 9 / 16,
    display: '9:16'
  }
}

export const CONTENT_TYPE = {
  STORY: {
    display: 'Story',
    value: 'STORY'
  },
  PLAYLIST: {
    display: 'Playlist',
    value: 'PLAYLIST'
  }
}

export const BORDER_RADIUS = '10px'

// Comments
export const COMMENT_STATUS = {
  PENDING: 0,
  APPROVED: 1,
  REJECTED: 2
}

export const COMMENT_TYPE = {
  [COMMENT_STATUS.APPROVED]: {
    display: 'Approved',
    checked: true,
    color: 'success',
    disabled: {
      value: false
    }
  },
  [COMMENT_STATUS.PENDING]: {
    display: 'Pending',
    checked: false,
    color: 'secondary',
    disabled: {
      value: false
    }
  },
  [COMMENT_STATUS.REJECTED]: {
    display: 'Rejected',
    checked: false,
    color: 'error',
    unCheckedColor: 'red',
    disabled: {
      value: true,
      display: 'Blocked',
      color: 'secondary'
    }
  }
}

export const USER_TYPE = {
  ANCHOR: 'ANCHOR',
  AUTHOR: 'AUTHOR'
}

export const VIDEO_PLAYER_TYPE = {
  LIVE: {
    loadMore: true,
    hostingType: 'external',
    value: 'LIVE',
    display: 'Live Streaming Videos'
  },
  RECORDED: {
    loadMore: true,
    hostingType: '',
    value: 'RECORDED',
    display: 'All Videos'
  },
  CUSTOM: {
    loadMore: false,
    hostingType: '',
    value: 'CUSTOM',
    display: 'Video URL'
  },
  VIDEO_BANK: {
    loadMore: true,
    hostingType: '',
    value: 'VIDEO_BANK',
    display: 'Video Bank'
  }
}

export const LINK_SOURCE_TYPE = {
  CUSTOM: {
    value: 'CUSTOM',
    display: 'Custom'
  },
  YOUTUBE: {
    value: 'YOUTUBE',
    display: 'Youtube'
  }
}

export const VAST_ADS_TYPE = {
  PRE_ROLL: {
    display: 'Pre-Roll',
    value: 'PRE_ROLL'
  },
  MID_ROLL: {
    display: 'Mid-Roll',
    value: 'MID_ROLL'
  },
  POST_ROLL: {
    display: 'Post-Roll',
    value: 'POST_ROLL'
  }
}

export const REDIRECT_TYPE = {
  category: {
    display: 'Category',
    value: 'category'
  },
  webView: {
    display: 'Web View',
    externalLink: true,
    value: 'web-view'
  },
  story: {
    display: 'Story',
    value: 'story'
  },
  topic: {
    display: 'Topic',
    value: 'topic'
  }
}

export const TRENDING_BAR_SOURCE = {
  PAGE: {
    key: 'page',
    visibility: true,
    disabled: true,
    value: 'PAGE',
    display: 'Page',
    fields: {
      headline: { visibility: false },
      keyword: { visibility: true }
    }
  },
  CATEGORY: {
    key: 'category',
    disabled: true,
    visibility: true,
    value: 'CATEGORY',
    display: 'Category',
    fields: {
      headline: { visibility: false },
      keyword: { visibility: true }
    }
  },
  STORY: {
    key: 'story',
    visibility: true,
    disabled: true,
    value: 'STORY',
    display: 'Story',
    fields: {
      headline: { visibility: true },
      keyword: { visibility: false }
    }
  }
}

export const HEADING_STYLE = { color: 'red', fontWeight: 600 }

export const SOCIAL_SHARING_PLATFORM = ({ facebookChecked = false, twitterChecked = false }) => {
  return {
    FACEBOOK: {
      key: 'facebook',
      visibility: true,
      display: translation => translation?.socialSharing?.facebook,
      icon: <FacebookIcon />,
      value: 'FACEBOOK',
      requestKey: 'share_on_facebook',
      checked: facebookChecked,
      checkboxStyle: { display: 'flex', alignItems: 'center', gap: 2, color: '#0866FF' }
    },
    TWITTER: {
      key: 'twitter',
      visibility: false,
      display: translation => translation?.socialSharing?.twitter,
      value: 'TWITTER',
      requestKey: 'share_on_twitter',
      checked: twitterChecked,
      checkboxStyle: {}
    }
  }
}

export const LANGUAGE = {
  ENGLISH: {
    key: 'ENGLISH',
    value: 'E',
    display: 'Republic TV',
    translations: ENGLISH,
    visibility: true,
    endpoint: {
      storyPreview: getRuntimeEnv('NEXT_PUBLIC_EN_PREVIEW_API_BASE_URL')
    },
    storyWriting: {
      breakingBannerImage: {
        "_id": "66c459598b61c8685f01fef2",
        "title": "Republic world breaking news",
        "alt": "Republic world breaking news",
        "caption": "Republic world breaking news",
        "source": "Republic world breaking news",
        "keyword": "Republic world breaking news",
        "fileName": "english-169-1724143961562.jpeg",
        "filePath": "all_images/english-169-1724143961562.jpeg",
        "size": 2914375,
        "type": "image/jpeg",
        "hidden": false,
        "createdBy": "664c5ddec624c86200c0c981",
        "versions": {
          "4_3": {
            "title": "Republic world breaking news",
            "alt": "Republic world breaking news",
            "caption": "Republic world breaking news",
            "source": "Republic world breaking news",
            "keyword": "Republic world breaking news",
            "fileName": "R_BREAKING_NEWS_BANNER_THUMBNAIL_SIZE12160x2160.jpg",
            "aspectRatio": "4_3",
            "filePath": "all_images/Breaking/R_BREAKING_NEWS_BANNER_THUMBNAIL_SIZE12160x2160.jpg",
            "size": 106603,
            "type": "image/jpg"
          },
          "3_4": {
            "title": "Republic world breaking news",
            "alt": "Republic world breaking news",
            "caption": "Republic world breaking news",
            "source": "Republic world breaking news",
            "keyword": "Republic world breaking news",
            "fileName": "R_BREAKING_NEWS_BANNER_THUMBNAIL_SIZE2_2160x2880.jpg",
            "aspectRatio": "3_4",
            "filePath": "all_images/Breaking/R_BREAKING_NEWS_BANNER_THUMBNAIL_SIZE2_2160x2880.jpg",
            "size": 443284,
            "type": "image/jpg"
          },
          "1_1": {
            "title": "Republic world breaking news",
            "alt": "Republic world breaking news",
            "caption": "Republic world breaking news",
            "source": "Republic world breaking news",
            "keyword": "Republic world breaking news",
            "fileName": "R_BREAKING_NEWS_BANNER_THUMBNAIL_SIZE12160x2160.jpg",
            "aspectRatio": "1_1",
            "filePath": "all_images/Breaking/R_BREAKING_NEWS_BANNER_THUMBNAIL_SIZE12160x2160.jpg",
            "size": 582942,
            "type": "image/jpg"
          },
          "16_9": {
            "title": "Republic world breaking news",
            "alt": "Republic world breaking news",
            "caption": "Republic world breaking news",
            "source": "Republic world breaking news",
            "keyword": "Republic world breaking news",
            "fileName": "R_BREAKING_NEWS_BANNER_THUMBNAIL_SIZE3_3840x2160.jpg",
            "aspectRatio": "16_9",
            "filePath": "all_images/Breaking/R_BREAKING_NEWS_BANNER_THUMBNAIL_SIZE3_3840x2160.jpg",
            "size": 130249,
            "type": "image/jpg"
          },
          "9_16": {
            "title": "Republic world breaking news",
            "alt": "Republic world breaking news",
            "caption": "Republic world breaking news",
            "source": "Republic world breaking news",
            "keyword": "Republic world breaking news",
            "fileName": "R_BREAKING_NEWS_BANNER_THUMBNAIL_SIZE4_2160x3840.jpg",
            "aspectRatio": "9_16",
            "filePath": "all_images/Breaking/R_BREAKING_NEWS_BANNER_THUMBNAIL_SIZE4_2160x3840.jpg",
            "size": 353470,
            "type": "image/jpg"
          },
          "file": {
            "title": "Republic world breaking news",
            "alt": "Republic world breaking news",
            "caption": "Republic world breaking news",
            "source": "Republic world breaking news",
            "keyword": "Republic world breaking news",
            "fileName": "R_BREAKING_NEWS_BANNER_THUMBNAIL_SIZE3_3840x2160.jpg",
            "aspectRatio": "file",
            "filePath": "all_images/Breaking/R_BREAKING_NEWS_BANNER_THUMBNAIL_SIZE3_3840x2160.jpg",
            "size": 130249,
            "type": "image/jpg"
          }
        },
        "createdAt": "2024-08-20T08:52:41.828Z",
        "updatedAt": "2024-08-20T08:52:41.828Z",
        "__v": 0,
        "url": "https://storage.googleapis.com/vision-prod/all_images/english-169-1724143961562.jpeg",
        "id": "66c459598b61c8685f01fef2"
      }
    }
  },
  HINDI: {
    key: 'HINDI',
    value: 'H',
    display: 'Republic Bharat',
    translations: HINDI,
    visibility: true,
    endpoint: {
      storyPreview: getRuntimeEnv('NEXT_PUBLIC_HI_PREVIEW_API_BASE_URL')
    },
    storyWriting: {
      breakingBannerImage: {
        "_id": "66c461a48b61c8685f0200c9",
        "title": "Republic Bharat Breaking News",
        "alt": "Republic Bharat Breaking News",
        "caption": "इस वक़्त की बड़ी ख़बर",
        "source": "Republic Bharat Breaking News",
        "keyword": "Republic Bharat Breaking News",
        "fileName": "hindi16-91-1724146084114.jpeg",
        "filePath": "all_images/hindi16-91-1724146084114.jpeg",
        "size": 2889444,
        "type": "image/jpeg",
        "hidden": false,
        "createdBy": "664c5ddec624c86200c0c981",
        "versions": {
          "16_9": {
            "title": "Republic Bharat Breaking News",
            "alt": "Republic Bharat Breaking News",
            "caption": "इस वक़्त की बड़ी ख़बर",
            "source": "Republic Bharat Breaking News",
            "keyword": "Republic Bharat Breaking News",
            "fileName": "republic-bharat-breaking-news-1724146084230-16_9.webp",
            "aspectRatio": "16_9",
            "filePath": "all_images/republic-bharat-breaking-news-1724146084230-16_9.webp",
            "size": 578260,
            "type": "image/webp"
          },
          "9_16": {
            "title": "Republic Bharat Breaking News",
            "alt": "Republic Bharat Breaking News",
            "caption": "इस वक़्त की बड़ी ख़बर",
            "source": "Republic Bharat Breaking News",
            "keyword": "Republic Bharat Breaking News",
            "fileName": "republic-bharat-breaking-news-1724146084231-9_16.webp",
            "aspectRatio": "9_16",
            "filePath": "all_images/republic-bharat-breaking-news-1724146084231-9_16.webp",
            "size": 513480,
            "type": "image/webp"
          },
          "1_1": {
            "title": "Republic Bharat Breaking News",
            "alt": "Republic Bharat Breaking News",
            "caption": "इस वक़्त की बड़ी ख़बर",
            "source": "Republic Bharat Breaking News",
            "keyword": "Republic Bharat Breaking News",
            "fileName": "republic-bharat-breaking-news-1724146084231-1_1.webp",
            "aspectRatio": "1_1",
            "filePath": "all_images/republic-bharat-breaking-news-1724146084231-1_1.webp",
            "size": 359873,
            "type": "image/webp"
          },
          "3_4": {
            "title": "Republic Bharat Breaking News",
            "alt": "Republic Bharat Breaking News",
            "caption": "इस वक़्त की बड़ी ख़बर",
            "source": "Republic Bharat Breaking News",
            "keyword": "Republic Bharat Breaking News",
            "fileName": "republic-bharat-breaking-news-1724146084231-3_4.webp",
            "aspectRatio": "3_4",
            "filePath": "all_images/republic-bharat-breaking-news-1724146084231-3_4.webp",
            "size": 434186,
            "type": "image/webp"
          },
          "4_3": {
            "title": "Republic Bharat Breaking News",
            "alt": "Republic Bharat Breaking News",
            "caption": "इस वक़्त की बड़ी ख़बर",
            "source": "Republic Bharat Breaking News",
            "keyword": "Republic Bharat Breaking News",
            "fileName": "republic-bharat-breaking-news-1724146084231-4_3.webp",
            "aspectRatio": "4_3",
            "filePath": "all_images/republic-bharat-breaking-news-1724146084231-4_3.webp",
            "size": 293535,
            "type": "image/webp"
          },
          "file": {
            "title": "Republic Bharat Breaking News",
            "alt": "Republic Bharat Breaking News",
            "caption": "इस वक़्त की बड़ी ख़बर",
            "source": "Republic Bharat Breaking News",
            "keyword": "Republic Bharat Breaking News",
            "fileName": "hindi16-91-1724146084231-file.jpeg",
            "aspectRatio": "file",
            "filePath": "all_images/hindi16-91-1724146084231-file.jpeg",
            "size": 2889444,
            "type": "image/jpeg"
          }
        },
        "createdAt": "2024-08-20T09:28:04.400Z",
        "updatedAt": "2024-08-20T09:28:04.400Z",
        "__v": 0,
        "url": "https://storage.googleapis.com/vision-prod/all_images/hindi16-91-1724146084114.jpeg",
        "id": "66c461a48b61c8685f0200c9"
      }
    }
  },
  RBUSINESS: {
    key: 'RBUSINESS',
    value: 'RB',
    display: 'Republic Business',
    translations: ENGLISH,
    visibility: true,
    endpoint: {
      storyPreview: getRuntimeEnv('NEXT_PUBLIC_EN_PREVIEW_API_BASE_URL')
    },
    storyWriting: {
      breakingBannerImage: {
        "_id": "66c45c3e8b61c8685f01ff9e",
        "title": "Republic Business Breaking News",
        "alt": "Republic Business Breaking News",
        "caption": "Republic Business Breaking News",
        "source": "Republic Business Breaking News",
        "keyword": "Republic Business Breaking News",
        "fileName": "business-169-1724144702155.jpeg",
        "filePath": "all_images/business-169-1724144702155.jpeg",
        "size": 2919060,
        "type": "image/jpeg",
        "hidden": false,
        "createdBy": "664c5ddec624c86200c0c981",
        "versions": {
          "16_9": {
            "title": "Republic Business Breaking News",
            "alt": "Republic Business Breaking News",
            "caption": "Republic Business Breaking News",
            "source": "Republic Business Breaking News",
            "keyword": "Republic Business Breaking News",
            "fileName": "R_BREAKING_NEWS_BANNER_THUMBNAIL_SIZE3_3840x2160.jpg",
            "aspectRatio": "16_9",
            "filePath": "all_images/Breaking/R_BREAKING_NEWS_BANNER_THUMBNAIL_SIZE3_3840x2160.jpg",
            "size": 130249,
            "type": "image/jpg"
          },
          "4_3": {
            "title": "Republic Business Breaking News",
            "alt": "Republic Business Breaking News",
            "caption": "Republic Business Breaking News",
            "source": "Republic Business Breaking News",
            "keyword": "Republic Business Breaking News",
            "fileName": "R_BREAKING_NEWS_BANNER_THUMBNAIL_SIZE12160x2160.jpg",
            "aspectRatio": "4_3",
            "filePath": "all_images/Breaking/R_BREAKING_NEWS_BANNER_THUMBNAIL_SIZE12160x2160.jpg",
            "size": 106603,
            "type": "image/jpg"
          },
          "9_16": {
            "title": "Republic Business Breaking News",
            "alt": "Republic Business Breaking News",
            "caption": "Republic Business Breaking News",
            "source": "Republic Business Breaking News",
            "keyword": "Republic Business Breaking News",
            "fileName": "R_BREAKING_NEWS_BANNER_THUMBNAIL_SIZE4_2160x3840.jpg",
            "aspectRatio": "9_16",
            "filePath": "all_images/Breaking/R_BREAKING_NEWS_BANNER_THUMBNAIL_SIZE4_2160x3840.jpg",
            "size": 353470,
            "type": "image/jpg"
          },
          "3_4": {
            "title": "Republic Business Breaking News",
            "alt": "Republic Business Breaking News",
            "caption": "Republic Business Breaking News",
            "source": "Republic Business Breaking News",
            "keyword": "Republic Business Breaking News",
            "fileName": "R_BREAKING_NEWS_BANNER_THUMBNAIL_SIZE2_2160x2880.jpg",
            "aspectRatio": "3_4",
            "filePath": "all_images/Breaking/R_BREAKING_NEWS_BANNER_THUMBNAIL_SIZE2_2160x2880.jpg",
            "size": 443284,
            "type": "image/jpg"
          },
          "1_1": {
            "title": "Republic Business Breaking News",
            "alt": "Republic Business Breaking News",
            "caption": "Republic Business Breaking News",
            "source": "Republic Business Breaking News",
            "keyword": "Republic Business Breaking News",
            "fileName": "R_BREAKING_NEWS_BANNER_THUMBNAIL_SIZE12160x2160.jpg",
            "aspectRatio": "1_1",
            "filePath": "all_images/Breaking/R_BREAKING_NEWS_BANNER_THUMBNAIL_SIZE12160x2160.jpg",
            "size": 582942,
            "type": "image/jpg"
          },
          "file": {
            "title": "Republic Business Breaking News",
            "alt": "Republic Business Breaking News",
            "caption": "Republic Business Breaking News",
            "source": "Republic Business Breaking News",
            "keyword": "Republic Business Breaking News",
            "fileName": "R_BREAKING_NEWS_BANNER_THUMBNAIL_SIZE3_3840x2160.jpg",
            "aspectRatio": "file",
            "filePath": "all_images/Breaking/R_BREAKING_NEWS_BANNER_THUMBNAIL_SIZE3_3840x2160.jpg",
            "size": 130249,
            "type": "image/jpg"
          }
        },
        "createdAt": "2024-08-20T09:05:02.401Z",
        "updatedAt": "2024-08-20T09:05:02.401Z",
        "__v": 0,
        "url": "https://storage.googleapis.com/vision-prod/all_images/business-169-1724144702155.jpeg",
        "id": "66c45c3e8b61c8685f01ff9e"
      }
    }
  },
  RBANGLA: {
    key: 'RBANGLA',
    value: 'B',
    display: 'Republic Bangla',
    translations: ENGLISH,
    visibility: true,
    endpoint: {
      storyPreview: getRuntimeEnv('NEXT_PUBLIC_EN_PREVIEW_API_BASE_URL')
    },
    storyWriting: {
      breakingBannerImage: { versions: {} }
    }
  },
    RBRAND: {
    key: 'RBRAND',
    value: 'RBRAND',
    display: 'Republic Brand Studio',
    translations: ENGLISH,
    visibility: true,
    endpoint: {
      storyPreview: getRuntimeEnv('NEXT_PUBLIC_EN_PREVIEW_API_BASE_URL')
    },
    storyWriting: {
      breakingBannerImage: { versions: {} }
    }
  },
      RDIGITAL: {
    key: 'RDIGITAL',
    value: 'RDIGITAL',
    display: 'Republic Digital',
    translations: ENGLISH,
    visibility: true,
    endpoint: {
      storyPreview: getRuntimeEnv('NEXT_PUBLIC_EN_PREVIEW_API_BASE_URL')
    },
    storyWriting: {
      breakingBannerImage: { versions: {} }
    }
  },
  RPUNJABI: {
    key: 'RPUNJABI',
    value: 'PB',
    display: 'Republic Punjabi',
    translations: ENGLISH,
    visibility: true,
    endpoint: {
      storyPreview: getRuntimeEnv('NEXT_PUBLIC_EN_PREVIEW_API_BASE_URL')
    },
    storyWriting: {
      breakingBannerImage: { versions: {} }
    }
  },
  RGUJRATI: {
    key: 'RGUJRATI',
    value: 'GJ',
    display: 'Republic Gujarati',
    translations: ENGLISH,
    visibility: true,
    endpoint: {
      storyPreview: getRuntimeEnv('NEXT_PUBLIC_EN_PREVIEW_API_BASE_URL')
    },
    storyWriting: {
      breakingBannerImage: { versions: {} }
    }
  },
  RKANNADA: {
    key: 'RKANNADA',
    value: 'KA',
    display: 'Republic Kannada',
    translations: ENGLISH,
    visibility: true,
    endpoint: {
      storyPreview: getRuntimeEnv('NEXT_PUBLIC_EN_PREVIEW_API_BASE_URL')
    },
    storyWriting: {
      breakingBannerImage: {
        "_id": "673481a161d445061b45002f",
        "title": "Kannada Breaking News",
        "alt": "Kannada Breaking News",
        "caption": "Kannada Breaking News",
        "source": "Kannada Breaking News",
        "keyword": "Kannada Breaking News",
        "fileName": "kannada-1111zon-1731494305011.webp",
        "filePath": "all_images/kannada-1111zon-1731494305011.webp",
        "size": 190486,
        "type": "image/webp",
        "hidden": false,
        "createdBy": "666a8fa7bce8f147312f7f33",
        "imageType": "VERSION",
        "versions": {
          "file": {
            "title": "Republic Kannada Breaking News",
            "alt": "Republic Kannada Breaking News",
            "caption": "Republic Kannada Breaking News",
            "source": "Republic Kannada Breaking News",
            "keyword": "Republic Kannada Breaking News",
            "fileName": "kannada-1111zon-1731494305056-file.webp",
            "aspectRatio": "file",
            "filePath": "all_images/kannada-1111zon-1731494305056-file.webp",
            "size": 190486,
            "type": "image/webp"
          },
          "4_3": {
            "title": "Republic Kannada Breaking News",
            "alt": "Republic Kannada Breaking News",
            "caption": "Republic Kannada Breaking News",
            "source": "Republic Kannada Breaking News",
            "keyword": "Republic Kannada Breaking News",
            "fileName": "kannada-breaking-news-1731494305055-4_3.webp",
            "aspectRatio": "4_3",
            "filePath": "all_images/kannada-breaking-news-1731494305055-4_3.webp",
            "size": 287086,
            "type": "image/webp"
          },
          "9_16": {
            "title": "Republic Kannada Breaking News",
            "alt": "Republic Kannada Breaking News",
            "caption": "Republic Kannada Breaking News",
            "source": "Republic Kannada Breaking News",
            "keyword": "Republic Kannada Breaking News",
            "fileName": "kannada-breaking-news-1731494305056-9_16.webp",
            "aspectRatio": "9_16",
            "filePath": "all_images/kannada-breaking-news-1731494305056-9_16.webp",
            "size": 334765,
            "type": "image/webp"
          },
          "1_1": {
            "title": "Republic Kannada Breaking News",
            "alt": "Republic Kannada Breaking News",
            "caption": "Republic Kannada Breaking News",
            "source": "Republic Kannada Breaking News",
            "keyword": "Republic Kannada Breaking News",
            "fileName": "kannada-breaking-news-1731494305055-1_1.webp",
            "aspectRatio": "1_1",
            "filePath": "all_images/kannada-breaking-news-1731494305055-1_1.webp",
            "size": 355648,
            "type": "image/webp"
          },
          "16_9": {
            "title": "Republic Kannada Breaking News",
            "alt": "Republic Kannada Breaking News",
            "caption": "Republic Kannada Breaking News",
            "source": "Republic Kannada Breaking News",
            "keyword": "Republic Kannada Breaking News",
            "fileName": "kannada-breaking-news-1731494305055-16_9.webp",
            "aspectRatio": "16_9",
            "filePath": "all_images/kannada-breaking-news-1731494305055-16_9.webp",
            "size": 376728,
            "type": "image/webp"
          },
          "3_4": {
            "title": "Republic Kannada Breaking News",
            "alt": "Republic Kannada Breaking News",
            "caption": "Republic Kannada Breaking News",
            "source": "Republic Kannada Breaking News",
            "keyword": "Republic Kannada Breaking News",
            "fileName": "kannada-breaking-news-1731494305055-3_4.webp",
            "aspectRatio": "3_4",
            "filePath": "all_images/kannada-breaking-news-1731494305055-3_4.webp",
            "size": 425216,
            "type": "image/webp"
          }
        },
        "createdAt": "2024-11-13T10:38:25.122Z",
        "updatedAt": "2024-11-13T10:38:25.122Z",
        "__v": 0,
        "url": "https://storage.googleapis.com/vision-prod/all_images/kannada-1111zon-1731494305011.webp",
        "id": "673481a161d445061b45002f"
      }
    }
  },
  RMARATHI: {
    key: 'RMARATHI',
    value: 'MH',
    display: 'Republic Marathi',
    translations: ENGLISH,
    visibility: true,
    endpoint: {
      storyPreview: getRuntimeEnv('NEXT_PUBLIC_EN_PREVIEW_API_BASE_URL')
    },
    storyWriting: {
      breakingBannerImage: {
        "_id": "66c459ea8b61c8685f01ff23",
        "title": "Republic Marathi Breaking News",
        "alt": "Republic Marathi Breaking News",
        "caption": "Republic Marathi Breaking News",
        "source": "Republic Marathi Breaking News",
        "keyword": "Republic Marathi Breaking News",
        "fileName": "marathi-916-1724144106094.jpeg",
        "filePath": "all_images/marathi-916-1724144106094.jpeg",
        "size": 2417541,
        "type": "image/jpeg",
        "hidden": false,
        "createdBy": "664c5ddec624c86200c0c981",
        "versions": {
          "1_1": {
            "title": "Republic Marathi Breaking News",
            "alt": "Republic Marathi Breaking News",
            "caption": "Republic Marathi Breaking News",
            "source": "Republic Marathi Breaking News",
            "keyword": "Republic Marathi Breaking News",
            "fileName": "republic-marathi-breaking-news-1724144106212-1_1.webp",
            "aspectRatio": "1_1",
            "filePath": "all_images/republic-marathi-breaking-news-1724144106212-1_1.webp",
            "size": 360668,
            "type": "image/webp"
          },
          "3_4": {
            "title": "Republic Marathi Breaking News",
            "alt": "Republic Marathi Breaking News",
            "caption": "Republic Marathi Breaking News",
            "source": "Republic Marathi Breaking News",
            "keyword": "Republic Marathi Breaking News",
            "fileName": "republic-marathi-breaking-news-1724144106212-3_4.webp",
            "aspectRatio": "3_4",
            "filePath": "all_images/republic-marathi-breaking-news-1724144106212-3_4.webp",
            "size": 433630,
            "type": "image/webp"
          },
          "4_3": {
            "title": "Republic Marathi Breaking News",
            "alt": "Republic Marathi Breaking News",
            "caption": "Republic Marathi Breaking News",
            "source": "Republic Marathi Breaking News",
            "keyword": "Republic Marathi Breaking News",
            "fileName": "republic-marathi-breaking-news-1724144106212-4_3.webp",
            "aspectRatio": "4_3",
            "filePath": "all_images/republic-marathi-breaking-news-1724144106212-4_3.webp",
            "size": 291692,
            "type": "image/webp"
          },
          "16_9": {
            "title": "Republic Marathi Breaking News",
            "alt": "Republic Marathi Breaking News",
            "caption": "Republic Marathi Breaking News",
            "source": "Republic Marathi Breaking News",
            "keyword": "Republic Marathi Breaking News",
            "fileName": "republic-marathi-breaking-news-1724144106211-16_9.webp",
            "aspectRatio": "16_9",
            "filePath": "all_images/republic-marathi-breaking-news-1724144106211-16_9.webp",
            "size": 579232,
            "type": "image/webp"
          },
          "9_16": {
            "title": "Republic Marathi Breaking News",
            "alt": "Republic Marathi Breaking News",
            "caption": "Republic Marathi Breaking News",
            "source": "Republic Marathi Breaking News",
            "keyword": "Republic Marathi Breaking News",
            "fileName": "republic-marathi-breaking-news-1724144106212-9_16.webp",
            "aspectRatio": "9_16",
            "filePath": "all_images/republic-marathi-breaking-news-1724144106212-9_16.webp",
            "size": 508003,
            "type": "image/webp"
          },
          "file": {
            "title": "Republic Marathi Breaking News",
            "alt": "Republic Marathi Breaking News",
            "caption": "Republic Marathi Breaking News",
            "source": "Republic Marathi Breaking News",
            "keyword": "Republic Marathi Breaking News",
            "fileName": "marathi-916-1724144106212-file.jpeg",
            "aspectRatio": "file",
            "filePath": "all_images/marathi-916-1724144106212-file.jpeg",
            "size": 2417541,
            "type": "image/jpeg"
          }
        },
        "createdAt": "2024-08-20T08:55:06.333Z",
        "updatedAt": "2024-08-20T08:55:06.333Z",
        "__v": 0,
        "url": "https://storage.googleapis.com/vision-prod/all_images/marathi-916-1724144106094.jpeg",
        "id": "66c459ea8b61c8685f01ff23"
      }
    }
  }
}

export const FILTERED_LANGUAGE = {
  ENGLISH: LANGUAGE.ENGLISH,
  HINDI: LANGUAGE.HINDI,
  RKANNADA: LANGUAGE.RKANNADA,
  RBANGLA: LANGUAGE.RBANGLA,
  RBRAND: LANGUAGE.RBRAND,
  RDIGITAL: LANGUAGE.RDIGITAL
}

export const DASHBOARD = {
  EDITOR: 'EDITOR',
  WRITER: 'WRITER'
}

export const ERROR_CODE = {
  ERR_NETWORK: {
    value: 'ERR_NETWORK',
    message: `Oops! There's a network problem. Check your internet, and try again.`
  },
  ECONNABORTED: {
    value: 'ECONNABORTED',
    message: 'Oops! Your request took too long. Check your internet and give it another shot'
  },
  ERR_INTERNET_DISCONNECTED: {
    value: 'ERR_INTERNET_DISCONNECTED',
    message: `Uh-oh! It seems like you're not connected to the internet. Check your connection and try again.`
  },
  ERR_NAME_NOT_RESOLVED: {
    value: 'ERR_NAME_NOT_RESOLVED',
    message: `Oops! We couldn't find the address. Double-check the website URL or try again later.`
  },
  ERR_BAD_REQUEST: {
    value: 'ERR_BAD_REQUEST',
    message: 'Oops! Bad request. Please try again.'
  },
  DEFAULT: {
    value: 'SOMETHING_WENT_WRONG',
    message: 'Something went wrong!'
  }
}

export const ImageTypes = {
  JPEG: 'jpeg',
  PNG: 'png',
  WEBP: 'webp'

  // Add more types as needed
}


export const InputTypes = {
  TEXT: 'TEXT',
  IMAGE: 'IMAGE',
  VIDEO: 'VIDEO',
  AUDIO: 'AUDIO',
  SELECT: 'SELECT',
  TEXTAREA: 'TEXTAREA',
  CHECKBOX: 'CHECKBOX',
  RADIO: 'RADIO',
  DATE: 'DATE',
  TIME: 'TIME',
  DATETIME: 'DATETIME',
  NUMBER: 'NUMBER',
  TEXTEDITOR: 'TEXTEDITOR'
}

export const HTTP_STATUS_CODE = {
  CONTINUE: { visibleInStory: false, visibleInCategory: false, value: 100, display: 'Continue' },
  SWITCHING_PROTOCOLS: { visibleInStory: false, visibleInCategory: false, value: 101, display: 'Switching Protocols' },
  PROCESSING: { visibleInStory: false, visibleInCategory: false, value: 102, display: 'Processing' },

  OK: { visibleInStory: false, visibleInCategory: false, value: 200, display: 'OK' },
  CREATED: { visibleInStory: false, visibleInCategory: false, value: 201, display: 'Created' },
  ACCEPTED: { visibleInStory: false, visibleInCategory: false, value: 202, display: 'Accepted' },
  NON_AUTHORITATIVE_INFORMATION: { visibleInStory: false, visibleInCategory: false, value: 203, display: 'Non-Authoritative Information' },
  NO_CONTENT: { visibleInStory: false, visibleInCategory: false, value: 204, display: 'No Content' },
  RESET_CONTENT: { visibleInStory: false, visibleInCategory: false, value: 205, display: 'Reset Content' },
  PARTIAL_CONTENT: { visibleInStory: false, visibleInCategory: false, value: 206, display: 'Partial Content' },
  MULTI_STATUS: { visibleInStory: false, visibleInCategory: false, value: 207, display: 'Multi-Status' },
  ALREADY_REPORTED: { visibleInStory: false, visibleInCategory: false, value: 208, display: 'Already Reported' },
  IM_USED: { visibleInStory: false, visibleInCategory: false, value: 226, display: 'IM Used' },

  MULTIPLE_CHOICES: { visibleInStory: false, visibleInCategory: false, value: 300, display: 'Multiple Choices' },
  MOVED_PERMANENTLY: { visibleInStory: true, visibleInCategory: true, value: 301, display: 'Moved Permanently' },
  FOUND: { visibleInStory: true, visibleInCategory: true, value: 302, display: 'Found' },
  SEE_OTHER: { visibleInStory: false, visibleInCategory: false, value: 303, display: 'See Other' },
  NOT_MODIFIED: { visibleInStory: false, visibleInCategory: false, value: 304, display: 'Not Modified' },
  USE_PROXY: { visibleInStory: false, visibleInCategory: false, value: 305, display: 'Use Proxy' },
  TEMPORARY_REDIRECT: { visibleInStory: false, visibleInCategory: false, value: 307, display: 'Temporary Redirect' },
  PERMANENT_REDIRECT: { visibleInStory: false, visibleInCategory: false, value: 308, display: 'Permanent Redirect' },

  BAD_REQUEST: { visibleInStory: false, visibleInCategory: false, value: 400, display: 'Bad Request' },
  UNAUTHORIZED: { visibleInStory: false, visibleInCategory: false, value: 401, display: 'Unauthorized' },
  PAYMENT_REQUIRED: { visibleInStory: false, visibleInCategory: false, value: 402, display: 'Payment Required' },
  FORBIDDEN: { visibleInStory: false, visibleInCategory: false, value: 403, display: 'Forbidden' },
  NOT_FOUND: { visibleInStory: true, visibleInCategory: true, value: 404, display: 'Not Found' },
  METHOD_NOT_ALLOWED: { visibleInStory: false, visibleInCategory: false, value: 405, display: 'Method Not Allowed' },
  NOT_ACCEPTABLE: { visibleInStory: false, visibleInCategory: false, value: 406, display: 'Not Acceptable' },
  PROXY_AUTHENTICATION_REQUIRED: { visibleInStory: false, visibleInCategory: false, value: 407, display: 'Proxy Authentication Required' },
  REQUEST_TIMEOUT: { visibleInStory: false, visibleInCategory: false, value: 408, display: 'Request Timeout' },
  CONFLICT: { visibleInStory: false, visibleInCategory: false, value: 409, display: 'Conflict' },
  GONE: { visibleInStory: true, visibleInCategory: true, value: 410, display: 'Gone' },
  LENGTH_REQUIRED: { visibleInStory: false, visibleInCategory: false, value: 411, display: 'Length Required' },
  PRECONDITION_FAILED: { visibleInStory: false, visibleInCategory: false, value: 412, display: 'Precondition Failed' },
  REQUEST_ENTITY_TOO_LARGE: { visibleInStory: false, visibleInCategory: false, value: 413, display: 'Payload Too Large' },
  REQUEST_URI_TOO_LONG: { visibleInStory: false, visibleInCategory: false, value: 414, display: 'URI Too Long' },
  UNSUPPORTED_MEDIA_TYPE: { visibleInStory: false, visibleInCategory: false, value: 415, display: 'Unsupported Media Type' },
  REQUESTED_RANGE_NOT_SATISFIABLE: { visibleInStory: false, visibleInCategory: false, value: 416, display: 'Range Not Satisfiable' },
  EXPECTATION_FAILED: { visibleInStory: false, visibleInCategory: false, value: 417, display: 'Expectation Failed' },
  I_AM_A_TEAPOT: { visibleInStory: false, visibleInCategory: false, value: 418, display: "I'm a Teapot" },
  UNPROCESSABLE_ENTITY: { visibleInStory: false, visibleInCategory: false, value: 422, display: 'Unprocessable Entity' },
  LOCKED: { visibleInStory: false, visibleInCategory: false, value: 423, display: 'Locked' },
  FAILED_DEPENDENCY: { visibleInStory: false, visibleInCategory: false, value: 424, display: 'Failed Dependency' },
  TOO_EARLY: { visibleInStory: false, visibleInCategory: false, value: 425, display: 'Too Early' },
  UPGRADE_REQUIRED: { visibleInStory: false, visibleInCategory: false, value: 426, display: 'Upgrade Required' },
  PRECONDITION_REQUIRED: { visibleInStory: false, visibleInCategory: false, value: 428, display: 'Precondition Required' },
  TOO_MANY_REQUESTS: { visibleInStory: false, visibleInCategory: false, value: 429, display: 'Too Many Requests' },
  REQUEST_HEADER_FIELDS_TOO_LARGE: { visibleInStory: false, visibleInCategory: false, value: 431, display: 'Request Header Fields Too Large' },
  UNAVAILABLE_FOR_LEGAL_REASONS: { visibleInStory: false, visibleInCategory: false, value: 451, display: 'Unavailable for Legal Reasons' },

  INTERNAL_SERVER_ERROR: { visibleInStory: false, visibleInCategory: true, value: 500, display: 'Internal Server Error' },
  NOT_IMPLEMENTED: { visibleInStory: false, visibleInCategory: false, value: 501, display: 'Not Implemented' },
  BAD_GATEWAY: { visibleInStory: false, visibleInCategory: false, value: 502, display: 'Bad Gateway' },
  SERVICE_UNAVAILABLE: { visibleInStory: false, visibleInCategory: false, value: 503, display: 'Service Unavailable' },
  GATEWAY_TIMEOUT: { visibleInStory: false, visibleInCategory: false, value: 504, display: 'Gateway Timeout' },
  HTTP_VERSION_NOT_SUPPORTED: { visibleInStory: false, visibleInCategory: false, value: 505, display: 'HTTP Version Not Supported' },
  VARIANT_ALSO_NEGOTIATES: { visibleInStory: false, visibleInCategory: false, value: 506, display: 'Variant Also Negotiates' },
  INSUFFICIENT_STORAGE: { visibleInStory: false, visibleInCategory: false, value: 507, display: 'Insufficient Storage' },
  LOOP_DETECTED: { visibleInStory: false, visibleInCategory: false, value: 508, display: 'Loop Detected' },
  NOT_EXTENDED: { visibleInStory: false, visibleInCategory: false, value: 510, display: 'Not Extended' },
  NETWORK_AUTHENTICATION_REQUIRED: { visibleInStory: false, visibleInCategory: false, value: 511, display: 'Network Authentication Required' },

  NETWORK_ERROR: { visibleInStory: false, visibleInCategory: false, value: 600, display: 'Network Error' },
  UNKNOWN_ERROR: { visibleInStory: false, visibleInCategory: false, value: 999, display: 'Unknown Error' },
};

export const UPLOAD_TYPE = {
  IMAGES: 'IMAGES',
  IMAGE_DETAILS: 'IMAGE_DETAILS'
}

export const REQUEST_TYPE = {
  SAVE: 'SAVE',
  UPDATE: 'UPDATE'
}

export const CAREER_TYPE = {
  JOB: {
    key: 'JOB',
    value: 'JOB',
    display: 'Job'
  },
  INTERNSHIP: {
    key: 'INTERNSHIP',
    value: 'INTERNSHIP',
    display: 'Internship'
  }
}

// Local storage keys
export const WEBSOCKET_CONNECTION_STATUS_KEY = 'socketConnectionStatus'

export const WEBSOCKET_CONNECTION_ID_KEY = 'socketConnectionID'

export const WEBSOCKET_CONNECTION_STATUS = {
  CONNECTED: 'CONNECTED',
  DISCONNECTED: 'DISCONNECTED'
}

export const WEBSOCKET_EVENT = {
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  OPEN_STORY: 'joinRoom',
  STORY_MODE: 'editing_status',
  STORY_EDIT_START: 'start_edit',
  ERROR_EDITING: 'error_editing',
  STORY_EDIT_STOP: 'stop_edit'
}

export const STATIC_DOMAINS = [
  'https://webstory.republicworld.com/'
]
