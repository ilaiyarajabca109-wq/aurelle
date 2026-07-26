export interface PopularPlace {
  name: string;
  description: string;
  images: string[];
  keywords?: string[];
}

export interface DistrictInfo {
  id: string;
  name: string;
  region: string;
  tagline: string;
  famousFor: string;
  landmarkName: string;
  heroImage: string;
  seoKeywords?: string[];
  /** Supports both legacy string[] and rich PopularPlace[] */
  popularPlaces: (PopularPlace | string)[];
}



export const TN_DISTRICTS_DATA: DistrictInfo[] = [
  {
    id: "tiruvannamalai",
    name: "Tiruvannamalai",
    region: "Northern Pilgrimage",
    tagline: "Holy Mountain of Agni & Spiritual Capital",
    famousFor: "Annamalaiyar Temple, Girivalam Path & Sri Ramana Maharshi Ashram",
    landmarkName: "Arulmigu Annamalaiyar Temple Gopuram & Holy Hill",
    heroImage: "https://images.unsplash.com/photo-1600100397608-f090742f4955?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Arulmigu Annamalaiyar Temple", "Sri Ramana Maharshi Ashram", "Girivalam 14km Holy Path", "Sathanur Dam & Crocodile Park"]
  },
  {
    id: "madurai",
    name: "Madurai",
    region: "Southern Region",
    tagline: "Cultural Capital & Temple City of Tamil Nadu",
    famousFor: "Meenakshi Amman Temple, Jasmine Flowers & Night Markets",
    landmarkName: "Sri Meenakshi Amman Temple Golden Towers",
    heroImage: "https://images.unsplash.com/photo-1621831954497-6a100a7b458b?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Meenakshi Amman Temple", "Thirumalai Nayakkar Palace", "Alagar Kovil Temple", "Gandhi Memorial Museum", "Vandiyur Mariamman Teppakulam"]
  },
  {
    id: "thanjavur",
    name: "Thanjavur",
    region: "Central Delta",
    tagline: "Rice Bowl of Tamil Nadu & Chola Empire Capital",
    famousFor: "Brihadeeswarar UNESCO Temple, Tanjore Paintings & Royal Palace",
    landmarkName: "UNESCO World Heritage Brihadeeswarar Big Temple",
    heroImage: "https://images.unsplash.com/photo-1600100397608-f090742f4955?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Brihadeeswarar Temple (Big Temple)", "Thanjavur Maratha Palace & Museum", "Saraswathi Mahal Library", "Schwartz Church", "Royal Art Gallery"]
  },
  {
    id: "kanyakumari",
    name: "Kanyakumari (Nagercoil)",
    region: "Southernmost Tip",
    tagline: "Southernmost Tip of Indian Subcontinent & Ocean Confluence",
    famousFor: "Triveni Sangam Sunset, Thiruvalluvar Statue & Vivekananda Rock",
    landmarkName: "Vivekananda Rock Memorial & 133ft Thiruvalluvar Statue",
    heroImage: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Vivekananda Rock Memorial", "133ft Thiruvalluvar Statue", "Kanyakumari Sunset Point", "Padmanabhapuram Palace", "Thiruparrapu Waterfalls"]
  },
  {
    id: "nilgiris",
    name: "Nilgiris (Ooty)",
    region: "Western Hill Zone",
    tagline: "Queen of Hill Stations & Blue Mountains",
    famousFor: "Nilgiri Mountain Railway, Tea Plantations & Botanical Gardens",
    landmarkName: "Ooty Lake & Nilgiri Mountain Tea Gardens",
    heroImage: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Ooty Lake & Boating", "Government Botanical Garden", "Doddabetta Peak", "Nilgiri Mountain Toy Train", "Coonoor Tea Estates"]
  },
  {
    id: "chennai",
    name: "Chennai",
    region: "Capital Region",
    tagline: "Capital City & Gateway of South India",
    famousFor: "Marina Beach, Heritage Architecture & IT Corridors",
    landmarkName: "Marina Beach Promenade & Kapaleeshwarar Temple",
    heroImage: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Marina Beach", "Kapaleeshwarar Temple", "Fort St. George", "Santhome Cathedral", "Elliot's Beach"]
  },
  {
    id: "ramanathapuram",
    name: "Ramanathapuram",
    region: "Southern Coastal",
    tagline: "Sacred Coral Coast & Pamban Island Gateway",
    famousFor: "Rameswaram Temple, Pamban Sea Bridge & Kalam Memorial",
    landmarkName: "Pamban Sea Bridge & Rameswaram Ramanathaswamy Temple",
    heroImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Rameswaram Ramanathaswamy Temple", "Pamban Bridge", "Dr. A.P.J. Abdul Kalam Memorial", "Dhanushkodi Ghost Town & Beach"]
  },
  {
    id: "coimbatore",
    name: "Coimbatore",
    region: "Western Kongu",
    tagline: "Manchester of South India & Foothills of Nilgiris",
    famousFor: "Adiyogi Shiva, Marudamalai & Textile Industries",
    landmarkName: "Adiyogi 112ft Shiva Statue & Velliangiri Foothills",
    heroImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Adiyogi 112ft Shiva Statue", "Marudamalai Murugan Temple", "Velliangiri Mountains", "Siruvani Waterfalls"]
  },
  {
    id: "tiruchirappalli",
    name: "Tiruchirappalli (Trichy)",
    region: "Central Delta",
    tagline: "Central Hub & Rockfort Heritage City",
    famousFor: "Rockfort Temple, Srirangam Ranganathaswamy & Kaveri Riverfront",
    landmarkName: "Srirangam Ranganathaswamy Temple & Rockfort Ucchi Pillayar",
    heroImage: "https://images.unsplash.com/photo-1621831954497-6a100a7b458b?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Srirangam Ranganathaswamy Temple", "Rockfort Ucchi Pillayar Temple", "Jambukeswarar Temple Thiruvanaikaval", "Kallanai Grand Anicut Dam"]
  },
  {
    id: "dindigul",
    name: "Dindigul",
    region: "Southern Region",
    tagline: "City of Locks, Biryani & Kodaikanal Gateway",
    famousFor: "Kodaikanal Hill Station, Dindigul Rock Fort & Thalappakatti Biryani",
    landmarkName: "Kodaikanal Lake & Pillar Rocks",
    heroImage: "https://images.unsplash.com/photo-1546484475-7f7bd55792da?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Kodaikanal Lake & Coaker's Walk", "Pillar Rocks", "Dindigul Rock Fort", "Sirumalai Hill Station", "Abirami Amman Temple"]
  },
  {
    id: "chengalpattu",
    name: "Chengalpattu",
    region: "Capital Region",
    tagline: "Mahabalipuram UNESCO World Heritage Gateway",
    famousFor: "Shore Temple, Pancha Rathas & Coastal Resorts",
    landmarkName: "UNESCO Shore Temple Mahabalipuram",
    heroImage: "https://images.unsplash.com/photo-1627894483216-2138af692e32?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Shore Temple Mahabalipuram", "Arignar Anna Zoological Park", "Mudaliarkuppam Boat House", "Vedanthangal Bird Sanctuary"]
  },
  {
    id: "kanchipuram",
    name: "Kanchipuram",
    region: "Capital Region",
    tagline: "City of a Thousand Temples & Mulberry Silk",
    famousFor: "Kanchipuram Silk Sarees & Pallava Architecture",
    landmarkName: "Sri Ekambareswarar Temple & Silk Weaving Centers",
    heroImage: "https://images.unsplash.com/photo-1600100397608-f090742f4955?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Ekambareswarar Temple", "Kailasanathar Temple", "Varadharaja Perumal Temple", "Silk Weaving Centers"]
  },
  {
    id: "salem",
    name: "Salem",
    region: "Western Kongu",
    tagline: "Mango City & Yercaud Hill Station Gateway",
    famousFor: "Shevaroy Hills, Steel Plant & Malgova Mangoes",
    landmarkName: "Yercaud Lake & Shevaroy Hill Station",
    heroImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Yercaud Lake & Pagoda Point", "Mettur Dam Park", "Sugavaneshwarar Temple", "Kurumbapatti Zoological Park"]
  },
  {
    id: "tenkasi",
    name: "Tenkasi",
    region: "Deep South",
    tagline: "Spa City of South India & Western Ghats Gateway",
    famousFor: "Courtallam Main Waterfalls & Kasi Viswanathar Temple",
    landmarkName: "Courtallam Main Waterfalls (Spa of South India)",
    heroImage: "https://images.unsplash.com/photo-1546484475-7f7bd55792da?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Courtallam Main Waterfalls", "Five Falls (Aintharuvi)", "Kasi Viswanathar Temple", "Gundar Dam", "Thirumalai Kovil"]
  },
  {
    id: "dharmapuri",
    name: "Dharmapuri",
    region: "North-Western Region",
    tagline: "Niagara of India - Hogenakkal Gateway",
    famousFor: "Hogenakkal Waterfalls Coracle Rides & Mulberry Sericulture",
    landmarkName: "Hogenakkal Waterfalls Coracle Rides",
    heroImage: "https://images.unsplash.com/photo-1546484475-7f7bd55792da?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Hogenakkal Waterfalls & Coracle Rides", "Subramanya Siva Memorial", "Theerthamalai Temple", "Adiyamankottai Ancient Fort"]
  },
  {
    id: "vellore",
    name: "Vellore",
    region: "Northern Region",
    tagline: "Fort City & Golden Temple Haven",
    famousFor: "Vellore Stone Fort, Sripuram Mahalaxmi Golden Temple & CMC Hospital",
    landmarkName: "Sripuram Mahalaxmi Golden Temple & Stone Fort",
    heroImage: "https://images.unsplash.com/photo-1600100397608-f090742f4955?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Sripuram Golden Temple", "Vellore Fort & Jalakanteswarar Temple", "State Government Museum", "Amirthi Zoological Park"]
  },
  {
    id: "nagapattinam",
    name: "Nagapattinam",
    region: "Central Coastal",
    tagline: "Coastal Delta Shrine Haven",
    famousFor: "Velankanni Church, Nagore Dargah Shrine & Coastal Ports",
    landmarkName: "Basilica of Our Lady of Good Health Velankanni",
    heroImage: "https://images.unsplash.com/photo-1548625361-1858c2c8f8b8?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Basilica of Our Lady of Good Health Velankanni", "Nagore Dargah Holy Shrine", "Soundararaja Perumal Temple", "Nagapattinam Port Beach"]
  },
  {
    id: "cuddalore",
    name: "Cuddalore",
    region: "Northern Coastal",
    tagline: "Second Largest Mangrove Forest in the World",
    famousFor: "Pichavaram Mangrove Boating, Silver Beach & Nataraja Temple Gateway",
    landmarkName: "Pichavaram World Second Largest Mangrove Forest",
    heroImage: "https://images.unsplash.com/photo-1511497584788-876761c11969?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Pichavaram Mangrove Forest Boating", "Silver Beach Cuddalore", "Padaleeswarar Temple", "Neyveli Lignite Township Park"]
  },
  {
    id: "theni",
    name: "Theni",
    region: "Southern Region",
    tagline: "Nature's Paradise & Cardamom Hills Gateway",
    famousFor: "Megamalai Cloud Land, Suruli Waterfalls & Vaigai Dam",
    landmarkName: "Megamalai Tea Estates & Cloud Land",
    heroImage: "https://images.unsplash.com/photo-1511497584788-876761c11969?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Megamalai Tea Plantations", "Suruli Waterfalls", "Vaigai Dam & Garden", "Kumbakarai Falls", "Bodi West Hills"]
  },
  {
    id: "sivaganga",
    name: "Sivaganga",
    region: "Southern Region",
    tagline: "Land of Chettinad Heritage & Palatial Mansions",
    famousFor: "Chettinad Cuisine, Palatial Architecture & Karaikudi Handlooms",
    landmarkName: "Karaikudi Chettinad Palace & Heritage Architecture",
    heroImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Karaikudi Chettinad Palace", "Pillayarpatti Karpaga Vinayagar Temple", "Vettangudi Bird Sanctuary", "Sivaganga Palace"]
  },
  {
    id: "virudhunagar",
    name: "Virudhunagar",
    region: "Southern Region",
    tagline: "Birthplace of Karma Veerar Kamarajar",
    famousFor: "Srivilliputhur Andal Temple Tower, Kamarajar Memorial & Spices Market",
    landmarkName: "Srivilliputhur Andal Temple Tower (TN State Emblem)",
    heroImage: "https://images.unsplash.com/photo-1600100397608-f090742f4955?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Srivilliputhur Andal Temple (TN Emblem)", "Kamarajar Memorial House", "Ayyanar Falls", "Satur Kara Chidambaram Temple"]
  },
  {
    id: "tirunelveli",
    name: "Tirunelveli",
    region: "Deep South",
    tagline: "Land of Tamirabarani & Halwa Capital",
    famousFor: "Nellaiappar Temple, Iruttukadai Halwa & Manimuthar Waterfalls",
    landmarkName: "Swami Nellaiappar & Gandhimathi Ambal Temple",
    heroImage: "https://images.unsplash.com/photo-1519817650390-64a93db51149?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Swami Nellaiappar & Gandhimathi Temple", "Manimuthar Dam & Waterfalls", "Kalakkad Mundanthurai Tiger Reserve", "Iruttukadai Halwa Market"]
  },
  {
    id: "thoothukudi",
    name: "Thoothukudi (Tuticorin)",
    region: "Southern Port Zone",
    tagline: "Pearl City & Major Deepsea Port",
    famousFor: "Pearl Fishing Heritage, Our Lady of Snows Basilica & Tuticorin Macaroon",
    landmarkName: "Tiruchendur Murugan Sea Temple & Pearl Harbour",
    heroImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Tiruchendur Murugan Temple", "Our Lady of Snows Basilica", "Roche Park Beach", "Hare Island", "Kottaivelipatti Fort"]
  },
  {
    id: "erode",
    name: "Erode",
    region: "Western Kongu",
    tagline: "Turmeric City & Kaveri River Confluence",
    famousFor: "Bhavani Kooduthurai, Turmeric Markets & Handlooms",
    landmarkName: "Bhavani Sangameshwarar Kaveri River Confluence",
    heroImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Bhavani Sangameshwarar Temple", "Vellode Bird Sanctuary", "Kodiveri Dam", "Bannari Amman Temple"]
  },
  {
    id: "namakkal",
    name: "Namakkal",
    region: "Western Kongu",
    tagline: "Egg City & Fortress of Single-Rock Anjaneyar",
    famousFor: "18ft Monolithic Anjaneyar, Namakkal Fort & Lorry Industry",
    landmarkName: "Namakkal Monolithic Rock Fort & 18ft Anjaneyar",
    heroImage: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Namakkal Anjaneyar Temple", "Namakkal Rock Fort", "Kolli Hills & Agaya Gangai Waterfalls", "Narasimha Swamy Cave Temple"]
  },
  {
    id: "villupuram",
    name: "Villupuram",
    region: "Northern Region",
    tagline: "Gateway of Troy of the East Forts",
    famousFor: "Gingee Fort, Auroville Coastal Border & Mailam Temple",
    landmarkName: "Gingee Fort Citadel (Troy of the East)",
    heroImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Gingee Fort (Troy of the East)", "Mailam Murugan Temple", "Tiruvakkarai Wood Fossil Park", "Thirukoilur Ulagalantha Perumal Temple"]
  },
  {
    id: "tiruppur",
    name: "Tiruppur",
    region: "Western Kongu",
    tagline: "Knitwear Capital of India",
    famousFor: "Cotton Apparel Exports, Noyyal River & Ancient Temples",
    landmarkName: "Avinashi Lingeshwarar Temple & Knitwear Hub",
    heroImage: "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Avinashi Lingeshwarar Temple", "Tiruppur Kumaran Memorial", "Nanjarayan Tank Bird Sanctuary", "Uthukuli Butter Hub"]
  },
  {
    id: "karur",
    name: "Karur",
    region: "Western Kongu",
    tagline: "Home Textile Capital & Ancient Chera Port",
    famousFor: "Pasupatheeswarar Temple, Textile Manufacturing & Amaravathi River",
    landmarkName: "Sri Pasupatheeswarar Temple & Amaravathi Riverfront",
    heroImage: "https://images.unsplash.com/photo-1519817650390-64a93db51149?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Pasupatheeswarar Temple", "Maya Noor Barrage", "Pugazhimalai Murugan Temple", "Chettipalayam Park"]
  },
  {
    id: "krishnagiri",
    name: "Krishnagiri",
    region: "North-Western Border",
    tagline: "Mango Capital of Tamil Nadu & Border Fortress",
    famousFor: "Krishnagiri Dam, Mango Orchards & Syed Basha Hill Fort",
    landmarkName: "Krishnagiri Reservoir Dam (KRP Dam) & Fort Hill",
    heroImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Krishnagiri Reservoir Dam (KRP)", "Krishnagiri Fort Hill", "Rayakottai Fort", "Kaveripattinam Heritage Town"]
  },
  {
    id: "tirupathur",
    name: "Tirupathur",
    region: "Northern Region",
    tagline: "Gateway of Yelagiri Hills",
    famousFor: "Yelagiri Hill Station, Palamathi Hills & Nature Parks",
    landmarkName: "Yelagiri Hill Station & Boating Lake",
    heroImage: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Yelagiri Lake & Boating", "Fundera Park Yelagiri", "Swamimalai Hills Trekking", "Jalagamparai Waterfalls"]
  },
  {
    id: "tiruvarur",
    name: "Tiruvarur",
    region: "Central Delta",
    tagline: "Birthplace of Carnatic Music Trinity & Giant Chariot",
    famousFor: "Thyagaraja Temple Kamalalayam Tank & Asia's Largest Temple Car",
    landmarkName: "Sri Thyagarajaswamy Temple & Kamalalayam Tank",
    heroImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Thyagarajaswamy Temple", "Kamalalayam Temple Tank", "Muthupet Mangrove Lagoon", "Carnatic Music Trinity Memorial"]
  },
  {
    id: "mayiladuthurai",
    name: "Mayiladuthurai",
    region: "Central Coastal",
    tagline: "Land of Peacock Temples & Kaveri Pushkaram",
    famousFor: "Mayuranathaswamy Temple, Poompuhar Ancient Port & Thirukadaiyur",
    landmarkName: "Mayuranathaswamy Temple & Thirukadaiyur Abirami Temple",
    heroImage: "https://images.unsplash.com/photo-1600100397608-f090742f4955?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Mayuranathaswamy Temple", "Thirukadaiyur Abirami Temple", "Poompuhar Beach & Art Gallery", "Vaitheeswaran Kovil"]
  },
  {
    id: "pudukkottai",
    name: "Pudukkottai",
    region: "Central Delta",
    tagline: "Princely State Heritage & Cave Art",
    famousFor: "Sithannavasal Jain Rock Cave Paintings, Viralimalai Sanctuary & Forts",
    landmarkName: "Sithannavasal Jain Rock Cut Caves & Thirumayam Fort",
    heroImage: "https://images.unsplash.com/photo-1519817650390-64a93db51149?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Sithannavasal Rock Cut Caves", "Thirumayam Fort", "Viralimalai Peacock Sanctuary", "Avudaiyarkoil Temple"]
  },
  {
    id: "ariyalur",
    name: "Ariyalur",
    region: "Central Zone",
    tagline: "Chola Capital Architecture & Fossil Capital",
    famousFor: "Gangaikonda Cholapuram Temple & Prehistoric Fossil Reserves",
    landmarkName: "Gangaikonda Cholapuram Chola UNESCO Temple",
    heroImage: "https://images.unsplash.com/photo-1600100397608-f090742f4955?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Gangaikonda Cholapuram UNESCO Temple", "Karaivetti Bird Sanctuary", "Ariyalur Prehistoric Fossil Park", "Elakurichi Church"]
  },
  {
    id: "perambalur",
    name: "Perambalur",
    region: "Central Zone",
    tagline: "Heartland of Central Tamil Nadu",
    famousFor: "Ranjankudi Historic Fort & Siruvachur Mathura Kali Amman Temple",
    landmarkName: "Ranjankudi Historic Fort Ramparts",
    heroImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Ranjankudi Fort", "Siruvachur Mathurakali Amman Temple", "Vayalur Murugan Temple (Border)", "Perambalur Sugar Mills"]
  },
  {
    id: "kallakurichi",
    name: "Kallakurichi",
    region: "Northern Region",
    tagline: "Foot of Kalvarayan Hills",
    famousFor: "Kalvarayan Mountain Ranges, Periyar Falls & Gomukhi Dam",
    landmarkName: "Kalvarayan Mountain Range & Gomukhi Dam",
    heroImage: "https://images.unsplash.com/photo-1511497584788-876761c11969?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Kalvarayan Hills Trekking", "Gomukhi Dam", "Periyar Falls", "Megam Falls"]
  },
  {
    id: "ranipet",
    name: "Ranipet",
    region: "Northern Region",
    tagline: "Industrial Leather Belt & Palar River Heritage",
    famousFor: "Arcot Nawab Forts, Leather Craftsmanship & Mahendravadi Rock Temple",
    landmarkName: "Arcot Nawab Clock Tower & Palar Heritage",
    heroImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Arcot Nawab Fort & Clock Tower", "Mahendravadi Rock-cut Cave Temple", "Ratnagiri Murugan Temple", "Palar Riverfront"]
  },
  {
    id: "tiruvallur",
    name: "Tiruvallur",
    region: "Capital Region",
    tagline: "Ancient Temple Town & Industrial Hub",
    famousFor: "Veeraraghavaswamy Temple & Poondi Dam Reservoir",
    landmarkName: "Sri Veeraraghavaswamy Temple & Poondi Reservoir",
    heroImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=800&auto=format&fit=crop",
    popularPlaces: ["Sri Veeraraghavaswamy Temple", "Poondi Lake", "Puzhal Reservoir", "Pulicat Lake & Bird Sanctuary"]
  }
];

export const REGIONS_LIST = [
  "All 38 Districts",
  "Capital Region",
  "Western Kongu",
  "Southern Region",
  "Central Delta",
  "Deep South",
  "Western Hill Zone",
  "Northern Region"
];
