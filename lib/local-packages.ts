import { Package } from "./packages";

export const localPackages: Record<string, Omit<Package, "id">> = {
  "adi-kailash-yatra": {
    "title": "Adi Kailash & Om Parvat Yatra from Delhi NCR",
    "description": "Sacred Adi Kailash & Om Parvat Yatra from Ghaziabad & Delhi NCR. Breathtaking Himalayan landscapes, the miraculous Om symbol on snow, and Parvati Sarovar. For devotees and adventurers from Indirapuram, Noida, Delhi.",
    "duration": "9 Nights / 10 Days",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Om_Parvat.jpg/1280px-Om_Parvat.jpg"
    ],
    "price": {
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 52000
      },
      "Tempo Traveller (12-seater)": {
        "capacity": 12,
        "total": 78000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "All toll taxes, parking & driver allowances",
      "9 nights hotel accommodation (twin sharing)",
      "Daily breakfast & dinner",
      "Inner Line Permit assistance",
      "Local sightseeing as per itinerary",
      "Experienced Himalayan driver"
    ],
    "exclusions": [
      "Lunch",
      "Personal expenses & tips",
      "Pony / porter charges",
      "Travel insurance"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Haldwani",
        "description": "Early morning pickup from Ghaziabad/Indirapuram. Drive to Haldwani (300 km, ~7 hrs). Overnight stay."
      },
      {
        "day": 2,
        "title": "Haldwani to Dharchula",
        "description": "Drive to Dharchula (295 km, ~10 hrs) via Almora, Bageshwar. Overnight stay."
      },
      {
        "day": 3,
        "title": "Dharchula to Gunji",
        "description": "Drive to Gunji (90 km, ~5 hrs) via Tawaghat and Narayan Ashram. Kali River valley views."
      },
      {
        "day": 4,
        "title": "Gunji to Adi Kailash Base",
        "description": "Trek/drive to Jolingkong. Witness Adi Kailash reflection in Parvati Sarovar. Return to Gunji."
      },
      {
        "day": 5,
        "title": "Om Parvat Viewpoint",
        "description": "Drive to Nabi Dang for views of Om Parvat — natural Om symbol on snow. Return to Gunji."
      },
      {
        "day": 6,
        "title": "Gunji to Budhi",
        "description": "Drive to Budhi. Enjoy Himalayan landscapes. Visit local temples."
      },
      {
        "day": 7,
        "title": "Budhi to Dharchula",
        "description": "Return to Dharchula. Evening free for local market."
      },
      {
        "day": 8,
        "title": "Dharchula to Almora",
        "description": "Drive to Almora (200 km). Visit Kasar Devi Temple, sunset views."
      },
      {
        "day": 9,
        "title": "Almora to Haldwani",
        "description": "Visit Jageshwar Dham (ancient Shiva temples). Drive to Haldwani."
      },
      {
        "day": 10,
        "title": "Haldwani to Delhi NCR",
        "description": "Return to Ghaziabad/Delhi NCR (300 km). Drop at doorstep."
      }
    ]
  },
  "gangotri-dham-yatra": {
    "title": "Gangotri Dham Yatra from Ghaziabad & Delhi NCR",
    "description": "Visit the sacred origin of River Ganga at Gangotri Dham from Delhi NCR. Stunning Himalayan terrain, one of the Char Dham destinations. For families and devotees from Indirapuram, Noida, Greater Noida.",
    "duration": "5 Nights / 6 Days",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Gangotri_Temple_2013-10-10_12-07.jpg/1280px-Gangotri_Temple_2013-10-10_12-07.jpg"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 18500
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 26000
      },
      "Tempo Traveller (12-seater)": {
        "capacity": 12,
        "total": 42000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "All toll taxes & parking",
      "5 nights hotel accommodation",
      "Daily breakfast & dinner",
      "Gangotri Temple darshan assistance"
    ],
    "exclusions": [
      "Lunch",
      "Personal expenses",
      "Puja donations",
      "Travel insurance"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Mussoorie",
        "description": "Pickup from Ghaziabad. Drive to Mussoorie (280 km). Evening Mall Road walk."
      },
      {
        "day": 2,
        "title": "Mussoorie to Uttarkashi",
        "description": "Drive to Uttarkashi (145 km). Visit Vishwanath Temple."
      },
      {
        "day": 3,
        "title": "Uttarkashi to Gangotri",
        "description": "Drive to Gangotri (100 km). Temple darshan, Surya Kund, Bhagirath Shila. Evening Ganga Aarti."
      },
      {
        "day": 4,
        "title": "Gaumukh Excursion",
        "description": "Optional trek to Gaumukh (18 km round) — actual source of Ganga at Gangotri Glacier."
      },
      {
        "day": 5,
        "title": "Gangotri to Haridwar",
        "description": "Drive to Haridwar (240 km). Famous Ganga Aarti at Har Ki Pauri."
      },
      {
        "day": 6,
        "title": "Haridwar to Delhi NCR",
        "description": "Visit Mansa Devi. Drive back to Ghaziabad/Delhi NCR (210 km)."
      }
    ]
  },
  "yamunotri-dham-yatra": {
    "title": "Yamunotri Dham Yatra from Ghaziabad & Delhi NCR",
    "description": "Sacred Yamunotri Dham Yatra — source of River Yamuna — from Delhi NCR. Garhwal Himalayas pilgrimage for devotees from Indirapuram, Noida, Greater Noida.",
    "duration": "5 Nights / 6 Days",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Yamunotri_temple.jpg/1280px-Yamunotri_temple.jpg"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 17500
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 25000
      },
      "Tempo Traveller (12-seater)": {
        "capacity": 12,
        "total": 40000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "All tolls & parking",
      "5 nights accommodation",
      "Daily breakfast & dinner",
      "Darshan assistance",
      "Pony/palki booking assistance"
    ],
    "exclusions": [
      "Lunch",
      "Pony/palki charges (₹2,500–4,000)",
      "Personal expenses",
      "Travel insurance"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Mussoorie",
        "description": "Pickup from Ghaziabad. Drive to Mussoorie (280 km)."
      },
      {
        "day": 2,
        "title": "Mussoorie to Barkot",
        "description": "Drive to Barkot (120 km) via Purola. Visit Lakhamandal Temple."
      },
      {
        "day": 3,
        "title": "Barkot to Yamunotri & back",
        "description": "Drive to Janki Chatti. Trek 6 km to Yamunotri Temple. Surya Kund hot spring. Return to Barkot."
      },
      {
        "day": 4,
        "title": "Barkot to Dehradun",
        "description": "Drive to Dehradun (180 km). Robber's Cave, Sahastradhara."
      },
      {
        "day": 5,
        "title": "Dehradun to Haridwar",
        "description": "Drive to Haridwar (55 km). Har Ki Pauri, Chandi Devi. Ganga Aarti."
      },
      {
        "day": 6,
        "title": "Haridwar to Delhi NCR",
        "description": "Drive back to Ghaziabad/Delhi NCR (210 km)."
      }
    ]
  },
  "char-dham-yatra": {
    "title": "Char Dham Yatra Complete Package from Delhi NCR",
    "description": "Complete Char Dham — Yamunotri, Gangotri, Kedarnath & Badrinath — from Ghaziabad & Delhi NCR. The ultimate Hindu pilgrimage. Comfortable transport from Indirapuram, Noida, Greater Noida.",
    "duration": "11 Nights / 12 Days",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Kedarnath_Temple_2019.jpg/1280px-Kedarnath_Temple_2019.jpg"
    ],
    "price": {
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 68000
      },
      "Tempo Traveller (12-seater)": {
        "capacity": 12,
        "total": 98000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "11 nights accommodation",
      "Daily breakfast & dinner",
      "All tolls, parking & driver charges",
      "Temple darshan assistance at all 4 dhams"
    ],
    "exclusions": [
      "Helicopter tickets for Kedarnath",
      "Pony/palki/doli charges",
      "Lunch & personal expenses",
      "Travel insurance"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Haridwar",
        "description": "Pickup from Ghaziabad. Drive to Haridwar (210 km). Ganga Aarti."
      },
      {
        "day": 2,
        "title": "Haridwar to Barkot",
        "description": "Drive to Barkot (215 km) via Dehradun & Mussoorie."
      },
      {
        "day": 3,
        "title": "Yamunotri Darshan",
        "description": "Drive to Janki Chatti. Trek to Yamunotri Temple. Darshan & Surya Kund."
      },
      {
        "day": 4,
        "title": "Barkot to Uttarkashi",
        "description": "Drive to Uttarkashi (100 km). Visit Vishwanath Temple."
      },
      {
        "day": 5,
        "title": "Gangotri Darshan",
        "description": "Drive to Gangotri (100 km). Temple darshan, Bhagirath Shila."
      },
      {
        "day": 6,
        "title": "Uttarkashi to Guptkashi",
        "description": "Drive to Guptkashi (220 km). Visit Ardh Narishwar Temple."
      },
      {
        "day": 7,
        "title": "Kedarnath Darshan",
        "description": "Drive to Sonprayag. Trek 16 km / helicopter to Kedarnath. Jyotirlinga darshan."
      },
      {
        "day": 8,
        "title": "Guptkashi to Badrinath",
        "description": "Drive to Badrinath (215 km). Evening darshan & Aarti."
      },
      {
        "day": 9,
        "title": "Badrinath to Rudraprayag",
        "description": "Morning darshan. Visit Mana Village. Drive to Rudraprayag (160 km)."
      },
      {
        "day": 10,
        "title": "Rudraprayag to Rishikesh",
        "description": "Drive to Rishikesh (140 km). Laxman Jhula, Triveni Ghat Aarti."
      },
      {
        "day": 11,
        "title": "Rishikesh to Haridwar",
        "description": "Morning yoga. Drive to Haridwar. Final Ganga Aarti."
      },
      {
        "day": 12,
        "title": "Haridwar to Delhi NCR",
        "description": "Drive back to Ghaziabad/Delhi NCR (210 km)."
      }
    ]
  },
  "kedarnath-badrinath-do-dham": {
    "title": "Kedarnath & Badrinath Do Dham Yatra from Delhi NCR",
    "description": "Do Dham Yatra — Kedarnath & Badrinath — from Ghaziabad & Delhi NCR. Shorter but deeply spiritual pilgrimage for devotees from Indirapuram, Noida, Greater Noida.",
    "duration": "7 Nights / 8 Days",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Kedarnath_Temple_2019.jpg/1280px-Kedarnath_Temple_2019.jpg"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 28000
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 42000
      },
      "Tempo Traveller (12-seater)": {
        "capacity": 12,
        "total": 65000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "7 nights accommodation",
      "Daily breakfast & dinner",
      "All tolls & parking",
      "Temple darshan assistance"
    ],
    "exclusions": [
      "Kedarnath helicopter tickets",
      "Pony/palki charges",
      "Lunch & personal expenses",
      "Travel insurance"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Haridwar",
        "description": "Pickup from Ghaziabad. Drive to Haridwar. Ganga Aarti."
      },
      {
        "day": 2,
        "title": "Haridwar to Guptkashi",
        "description": "Drive to Guptkashi (235 km). Visit Ardh Narishwar Temple."
      },
      {
        "day": 3,
        "title": "Kedarnath Darshan",
        "description": "Drive to Sonprayag. Trek/helicopter to Kedarnath. Evening darshan."
      },
      {
        "day": 4,
        "title": "Kedarnath to Guptkashi",
        "description": "Morning darshan. Return to Guptkashi."
      },
      {
        "day": 5,
        "title": "Guptkashi to Badrinath",
        "description": "Drive to Badrinath (215 km). Evening temple darshan."
      },
      {
        "day": 6,
        "title": "Badrinath to Rudraprayag",
        "description": "Morning darshan. Mana Village. Drive to Rudraprayag."
      },
      {
        "day": 7,
        "title": "Rudraprayag to Rishikesh",
        "description": "Drive to Rishikesh. Laxman Jhula, Ram Jhula. Evening Aarti."
      },
      {
        "day": 8,
        "title": "Rishikesh to Delhi NCR",
        "description": "Return to Ghaziabad/Delhi NCR."
      }
    ]
  },
  "rishikesh-adventure-weekend": {
    "title": "Rishikesh Adventure Weekend from Ghaziabad & Delhi NCR",
    "description": "Thrilling Rishikesh weekend from Delhi NCR. Rafting, camping by Ganga, bungee jumping. For groups and families from Indirapuram, Noida, Delhi.",
    "duration": "2 Nights / 3 Days",
    "images": [
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 7500
      },
      "Ertiga (6-seater)": {
        "capacity": 6,
        "total": 9500
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 11000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "2 nights riverside camping",
      "All meals",
      "White water rafting (16 km)",
      "Bonfire & music night",
      "All tolls & parking"
    ],
    "exclusions": [
      "Bungee jumping, zip-line (extra)",
      "Personal expenses",
      "Travel insurance"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Rishikesh",
        "description": "Pickup from Ghaziabad. Drive to Rishikesh (240 km). Riverside camp check-in. Bonfire."
      },
      {
        "day": 2,
        "title": "Adventure Day",
        "description": "White water rafting (16 km). Visit Laxman Jhula, Beatles Ashram. Ganga Aarti."
      },
      {
        "day": 3,
        "title": "Rishikesh to Delhi NCR",
        "description": "Morning yoga. Optional cliff jumping. Drive back."
      }
    ]
  },
  "haridwar-rishikesh-pilgrimage": {
    "title": "Haridwar & Rishikesh Spiritual Tour from Delhi NCR",
    "description": "Haridwar & Rishikesh pilgrimage from Ghaziabad & Delhi NCR. Ancient temples, Ganga Aarti, spiritual capital. For families from Indirapuram, Noida, Greater Noida.",
    "duration": "2 Nights / 3 Days",
    "images": [
      "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 6500
      },
      "Ertiga (6-seater)": {
        "capacity": 6,
        "total": 8500
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 10000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "2 nights accommodation",
      "Daily breakfast",
      "All tolls & parking",
      "Temple visits"
    ],
    "exclusions": [
      "Lunch & dinner",
      "Boat rides, puja charges",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Haridwar",
        "description": "Drive to Haridwar (210 km). Mansa Devi, Chandi Devi. Evening Ganga Aarti."
      },
      {
        "day": 2,
        "title": "Haridwar to Rishikesh",
        "description": "Drive to Rishikesh. Laxman Jhula, Neelkanth Mahadev. Evening Parmarth Aarti."
      },
      {
        "day": 3,
        "title": "Rishikesh to Delhi NCR",
        "description": "Morning yoga. Triveni Ghat. Drive back (240 km)."
      }
    ]
  },
  "nainital-family-trip": {
    "title": "Nainital Family Trip from Ghaziabad & Delhi NCR",
    "description": "Refreshing Nainital family getaway from Delhi NCR. Boating on Naini Lake, cable car, mountain views. For families from Indirapuram, Noida, Delhi.",
    "duration": "3 Nights / 4 Days",
    "images": [
      "https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 9000
      },
      "Ertiga (6-seater)": {
        "capacity": 6,
        "total": 12000
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 14500
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "3 nights accommodation",
      "Daily breakfast",
      "All tolls & parking",
      "Nainital sightseeing"
    ],
    "exclusions": [
      "Lunch & dinner",
      "Boating, cable car tickets",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Nainital",
        "description": "Drive to Nainital (310 km). Evening boating on Naini Lake."
      },
      {
        "day": 2,
        "title": "Nainital Sightseeing",
        "description": "Snow View Point, Naina Devi Temple, Tiffin Top, Eco Cave Gardens, Mall Road."
      },
      {
        "day": 3,
        "title": "Bhimtal & Sattal",
        "description": "Day trip to Bhimtal, Sattal, Naukuchiatal. Return to Nainital."
      },
      {
        "day": 4,
        "title": "Nainital to Delhi NCR",
        "description": "Drive back to Ghaziabad/Delhi NCR (310 km)."
      }
    ]
  },
  "mussoorie-weekend": {
    "title": "Mussoorie Weekend Getaway from Ghaziabad & Delhi NCR",
    "description": "Queen of Hills — Mussoorie — weekend from Delhi NCR. Mall Road, Kempty Falls, Himalayan views. Quick getaway from Indirapuram, Noida, Delhi.",
    "duration": "2 Nights / 3 Days",
    "images": [
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 7000
      },
      "Ertiga (6-seater)": {
        "capacity": 6,
        "total": 9000
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 11000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "2 nights accommodation",
      "Daily breakfast",
      "All tolls & parking"
    ],
    "exclusions": [
      "Lunch & dinner",
      "Entry tickets",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Mussoorie",
        "description": "Drive to Mussoorie (280 km). Evening Mall Road stroll."
      },
      {
        "day": 2,
        "title": "Mussoorie Sightseeing",
        "description": "Kempty Falls, Gun Hill, Company Garden, Camel's Back Road, Cloud's End."
      },
      {
        "day": 3,
        "title": "Mussoorie to Delhi NCR",
        "description": "Visit Lal Tibba. Drive back to Ghaziabad/Delhi NCR."
      }
    ]
  },
  "auli-skiing": {
    "title": "Auli Skiing & Snow Trip from Delhi NCR",
    "description": "India's premier skiing destination — Auli — from Ghaziabad & Delhi NCR. Asia's longest cable car, snow peaks, skiing slopes. For adventurers from Indirapuram, Noida, Delhi.",
    "duration": "4 Nights / 5 Days",
    "images": [
      "https://images.unsplash.com/photo-1551524559-8af4e6624178?w=1280"
    ],
    "price": {
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 22000
      },
      "Tempo Traveller (12-seater)": {
        "capacity": 12,
        "total": 35000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "4 nights accommodation",
      "Daily breakfast & dinner",
      "All tolls & parking",
      "Auli cable car ride"
    ],
    "exclusions": [
      "Skiing equipment rental",
      "Lunch & personal expenses",
      "Travel insurance"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Rishikesh",
        "description": "Drive to Rishikesh (240 km)."
      },
      {
        "day": 2,
        "title": "Rishikesh to Joshimath",
        "description": "Drive to Joshimath (255 km) via Devprayag, Rudraprayag."
      },
      {
        "day": 3,
        "title": "Joshimath to Auli",
        "description": "Cable car to Auli (4 km). Skiing, snow activities, Nanda Devi views."
      },
      {
        "day": 4,
        "title": "Auli to Rishikesh",
        "description": "Morning skiing. Return to Rishikesh."
      },
      {
        "day": 5,
        "title": "Rishikesh to Delhi NCR",
        "description": "Drive back to Ghaziabad/Delhi NCR."
      }
    ]
  },
  "chopta-tungnath-trek": {
    "title": "Chopta Tungnath Chandrashila Trek from Delhi NCR",
    "description": "Trek to Tungnath — world's highest Shiva temple — and Chandrashila summit from Ghaziabad & Delhi NCR. 360° Himalayan views. For trekkers from Indirapuram, Noida, Delhi.",
    "duration": "3 Nights / 4 Days",
    "images": [
      "https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 10000
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 15000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "3 nights accommodation",
      "All meals during trek",
      "All tolls & parking",
      "Trek guide"
    ],
    "exclusions": [
      "Personal trekking gear",
      "Personal expenses",
      "Travel insurance"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Chopta",
        "description": "Drive to Chopta (400 km) via Rishikesh & Rudraprayag."
      },
      {
        "day": 2,
        "title": "Tungnath & Chandrashila",
        "description": "Trek 3.5 km to Tungnath (3,680m). Continue 1.5 km to Chandrashila summit (4,000m). 360° panorama."
      },
      {
        "day": 3,
        "title": "Chopta to Rishikesh",
        "description": "Drive to Rishikesh (170 km). Laxman Jhula."
      },
      {
        "day": 4,
        "title": "Rishikesh to Delhi NCR",
        "description": "Drive back to Ghaziabad/Delhi NCR."
      }
    ]
  },
  "jim-corbett-safari": {
    "title": "Jim Corbett National Park Safari from Delhi NCR",
    "description": "Wildlife safari at Jim Corbett from Ghaziabad & Delhi NCR. Royal Bengal Tigers, elephants, exotic birds. For nature lovers from Indirapuram, Noida, Delhi.",
    "duration": "2 Nights / 3 Days",
    "images": [
      "https://images.unsplash.com/photo-1535338454528-1b5a4f159ef0?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 8500
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 12000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "2 nights resort",
      "All meals",
      "1 Jeep Safari",
      "All tolls & parking"
    ],
    "exclusions": [
      "Additional safaris",
      "Elephant rides",
      "Camera fees",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Corbett",
        "description": "Drive to Jim Corbett (260 km). Jungle resort check-in. Bonfire."
      },
      {
        "day": 2,
        "title": "Jungle Safari",
        "description": "Morning jeep safari. Afternoon Corbett Museum & Garjia Temple."
      },
      {
        "day": 3,
        "title": "Corbett to Delhi NCR",
        "description": "Morning bird watching. Drive back to Ghaziabad/Delhi NCR."
      }
    ]
  },
  "valley-of-flowers": {
    "title": "Valley of Flowers Trek from Ghaziabad & Delhi NCR",
    "description": "UNESCO World Heritage Valley of Flowers trek from Delhi NCR. Alpine flowers, glacial valleys, Hemkund Sahib. For nature lovers from Indirapuram, Ghaziabad, Noida.",
    "duration": "6 Nights / 7 Days",
    "images": [
      "https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=1280"
    ],
    "price": {
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 28000
      },
      "Tempo Traveller (12-seater)": {
        "capacity": 12,
        "total": 42000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "6 nights accommodation",
      "All meals during trek",
      "Trek guide & permits",
      "All tolls & parking"
    ],
    "exclusions": [
      "Personal trekking gear",
      "Mules/porters",
      "Personal expenses",
      "Travel insurance"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Rishikesh",
        "description": "Drive to Rishikesh (240 km)."
      },
      {
        "day": 2,
        "title": "Rishikesh to Joshimath",
        "description": "Drive to Joshimath (255 km)."
      },
      {
        "day": 3,
        "title": "Govindghat to Ghangaria",
        "description": "Drive to Govindghat. Trek 10 km to Ghangaria."
      },
      {
        "day": 4,
        "title": "Valley of Flowers",
        "description": "Trek 4 km to Valley of Flowers. 600+ flower species. Return to Ghangaria."
      },
      {
        "day": 5,
        "title": "Hemkund Sahib",
        "description": "Trek 6 km to Hemkund Sahib (4,329m). Glacial lake. Return."
      },
      {
        "day": 6,
        "title": "Ghangaria to Joshimath",
        "description": "Trek back. Drive to Joshimath."
      },
      {
        "day": 7,
        "title": "Joshimath to Delhi NCR",
        "description": "Drive back to Ghaziabad/Delhi NCR (495 km)."
      }
    ]
  },
  "bir-billing-paragliding": {
    "title": "Bir Billing Paragliding Trip from Delhi NCR",
    "description": "Soar over Himalayan valleys at Bir Billing — India's paragliding capital — from Ghaziabad & Delhi NCR. World-class paragliding, Tibetan monasteries, mountain cafes. For thrill-seekers from Indirapuram, Noida, Delhi.",
    "duration": "3 Nights / 4 Days",
    "images": [
      "https://images.unsplash.com/photo-1503220317266-8c3444e87e78?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 10500
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 15000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "3 nights homestay/hotel",
      "Daily breakfast",
      "All tolls & parking"
    ],
    "exclusions": [
      "Paragliding charges (₹2,500–3,500)",
      "Lunch & dinner",
      "GoPro video",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Bir",
        "description": "Drive from Ghaziabad to Bir (510 km). Evening Tibetan colony & cafes."
      },
      {
        "day": 2,
        "title": "Paragliding at Billing",
        "description": "Drive to Billing takeoff (2,400m). Tandem paragliding 20-30 min over Kangra Valley. Chokling & Sherabling Monasteries."
      },
      {
        "day": 3,
        "title": "Bir Exploration",
        "description": "Bir Tea Factory, Tibetan handicrafts, Gunehar waterfall. Optional 2nd flight."
      },
      {
        "day": 4,
        "title": "Bir to Delhi NCR",
        "description": "Drive back to Ghaziabad/Delhi NCR (510 km)."
      }
    ]
  },
  "dharamshala-mcleodganj": {
    "title": "Dharamshala & McLeodganj Trip from Ghaziabad & Delhi NCR",
    "description": "Explore Dharamshala & McLeodganj — home of Dalai Lama — from Delhi NCR. Tibetan culture, Triund trek, Bhagsu waterfall, Kangra Valley. For travelers from Indirapuram, Ghaziabad, Noida.",
    "duration": "3 Nights / 4 Days",
    "images": [
      "https://images.unsplash.com/photo-1573408259889-e93bed8d0d27?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 11000
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 16000
      },
      "Tempo Traveller (12-seater)": {
        "capacity": 12,
        "total": 25000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "3 nights accommodation",
      "Daily breakfast",
      "All tolls & parking",
      "Dharamshala & McLeodganj sightseeing"
    ],
    "exclusions": [
      "Lunch & dinner",
      "Triund trek guide",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Dharamshala",
        "description": "Drive from Ghaziabad to Dharamshala (480 km). Evening HPCA Stadium."
      },
      {
        "day": 2,
        "title": "McLeodganj Exploration",
        "description": "Dalai Lama Temple, Namgyal Monastery, Bhagsu Waterfall, Bhagsu Nag Temple. McLeodganj market."
      },
      {
        "day": 3,
        "title": "Triund / Kangra Valley",
        "description": "Option A: Triund trek (9 km, 360° views). Option B: Kangra Fort, Norbulingka Institute."
      },
      {
        "day": 4,
        "title": "Dharamshala to Delhi NCR",
        "description": "Drive back to Ghaziabad/Delhi NCR (480 km)."
      }
    ]
  },
  "manali-adventure": {
    "title": "Manali Adventure Trip from Ghaziabad & Delhi NCR",
    "description": "Adventure-packed Manali from Delhi NCR. Solang Valley, Rohtang Pass, Old Manali, Hadimba Temple. For couples, families, groups from Indirapuram, Ghaziabad, Noida.",
    "duration": "4 Nights / 5 Days",
    "images": [
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 13000
      },
      "Ertiga (6-seater)": {
        "capacity": 6,
        "total": 16000
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 19000
      },
      "Tempo Traveller (12-seater)": {
        "capacity": 12,
        "total": 30000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "4 nights accommodation",
      "Daily breakfast",
      "All tolls & parking",
      "Solang Valley & Manali sightseeing"
    ],
    "exclusions": [
      "Rohtang Pass permit",
      "Adventure activity charges",
      "Lunch & dinner",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Manali",
        "description": "Drive from Ghaziabad to Manali (540 km) via Chandigarh."
      },
      {
        "day": 2,
        "title": "Manali Sightseeing",
        "description": "Hadimba Temple, Vashisht Hot Springs, Old Manali, Manu Temple, Club House. Mall Road."
      },
      {
        "day": 3,
        "title": "Solang Valley",
        "description": "Paragliding, zorbing, zip-line, horse riding. Snow-capped peak views."
      },
      {
        "day": 4,
        "title": "Rohtang / Atal Tunnel",
        "description": "Day trip to Rohtang Pass or Atal Tunnel. Snow activities."
      },
      {
        "day": 5,
        "title": "Manali to Delhi NCR",
        "description": "Drive back to Ghaziabad/Delhi NCR (540 km)."
      }
    ]
  },
  "shimla-family": {
    "title": "Shimla Family Trip from Ghaziabad & Delhi NCR",
    "description": "Classic Shimla holiday from Delhi NCR. Colonial architecture, Mall Road, Kufri, toy train. Timeless hill station for families from Indirapuram, Ghaziabad, Noida, Greater Noida.",
    "duration": "3 Nights / 4 Days",
    "images": [
      "https://images.unsplash.com/photo-1597074866923-dc0589150234?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 10000
      },
      "Ertiga (6-seater)": {
        "capacity": 6,
        "total": 13000
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 16000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "3 nights accommodation",
      "Daily breakfast",
      "All tolls & parking",
      "Shimla & Kufri sightseeing"
    ],
    "exclusions": [
      "Lunch & dinner",
      "Toy train tickets",
      "Horse riding at Kufri",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Shimla",
        "description": "Drive to Shimla (350 km). Evening Mall Road, Ridge."
      },
      {
        "day": 2,
        "title": "Shimla Sightseeing",
        "description": "Jakhoo Temple, Christ Church, Viceregal Lodge, State Museum."
      },
      {
        "day": 3,
        "title": "Kufri Excursion",
        "description": "Kufri horse riding, Himalayan Nature Park. Optional toy train."
      },
      {
        "day": 4,
        "title": "Shimla to Delhi NCR",
        "description": "Drive back to Ghaziabad/Delhi NCR (350 km)."
      }
    ]
  },
  "kasol-kheerganga": {
    "title": "Kasol & Kheerganga Trek from Delhi NCR",
    "description": "Backpacker's paradise — Kasol & Kheerganga — from Ghaziabad & Delhi NCR. Hot springs at 3,050m, Parvati Valley, Israeli cafes. For youth from Indirapuram, Noida, Delhi.",
    "duration": "3 Nights / 4 Days",
    "images": [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 10500
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 15500
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "3 nights accommodation (hotel + camp)",
      "Daily breakfast",
      "All tolls & parking"
    ],
    "exclusions": [
      "Kheerganga trek guide",
      "Lunch & dinner",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Kasol",
        "description": "Drive from Ghaziabad to Kasol (510 km) via Chandigarh. Riverside overnight."
      },
      {
        "day": 2,
        "title": "Kheerganga Trek",
        "description": "Trek from Barshaini to Kheerganga (12 km). Hot springs at 3,050m. Camp under stars."
      },
      {
        "day": 3,
        "title": "Kheerganga to Kasol",
        "description": "Trek back. Visit Manikaran Sahib. Explore Kasol cafes."
      },
      {
        "day": 4,
        "title": "Kasol to Delhi NCR",
        "description": "Drive back to Ghaziabad/Delhi NCR (510 km)."
      }
    ]
  },
  "spiti-valley-expedition": {
    "title": "Spiti Valley Road Trip from Delhi NCR",
    "description": "Epic Spiti Valley circuit from Ghaziabad & Delhi NCR. Moonscapes, ancient monasteries, Key Gompa, Chandratal Lake, highest villages. Bucket-list adventure from Indirapuram, Noida, Delhi.",
    "duration": "8 Nights / 9 Days",
    "images": [
      "https://images.unsplash.com/photo-1573408259889-e93bed8d0d27?w=1280"
    ],
    "price": {
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 45000
      },
      "Tempo Traveller (12-seater)": {
        "capacity": 12,
        "total": 68000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "8 nights accommodation",
      "Daily breakfast & dinner",
      "All tolls, parking & permits",
      "Experienced mountain driver"
    ],
    "exclusions": [
      "Lunch & personal expenses",
      "Inner Line Permits (if applicable)",
      "Travel insurance"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Shimla",
        "description": "Drive to Shimla (350 km)."
      },
      {
        "day": 2,
        "title": "Shimla to Sangla",
        "description": "Drive to Sangla Valley (220 km). Kamru Fort."
      },
      {
        "day": 3,
        "title": "Chitkul & Kalpa",
        "description": "Chitkul (last village on Indo-Tibet border). Drive to Kalpa. Kinner Kailash views."
      },
      {
        "day": 4,
        "title": "Kalpa to Tabo",
        "description": "Enter Spiti. Tabo Monastery (1,000 years old, Ajanta of Himalayas)."
      },
      {
        "day": 5,
        "title": "Tabo to Kaza",
        "description": "Dhankar Monastery. Key Monastery. Kaza — Spiti's capital."
      },
      {
        "day": 6,
        "title": "Hikkim, Komic, Langza",
        "description": "World's highest post office. Highest motorable village. Langza Buddha statue."
      },
      {
        "day": 7,
        "title": "Chandratal Lake",
        "description": "Drive to Chandratal (Moon Lake, 4,300m). Turquoise glacial lake. Camp."
      },
      {
        "day": 8,
        "title": "Chandratal to Manali",
        "description": "Cross Kunzum Pass (4,590m). Drive to Manali via Atal Tunnel."
      },
      {
        "day": 9,
        "title": "Manali to Delhi NCR",
        "description": "Drive back to Ghaziabad/Delhi NCR (540 km)."
      }
    ]
  },
  "dalhousie-khajjiar": {
    "title": "Dalhousie & Khajjiar Trip from Delhi NCR",
    "description": "Mini Switzerland of India — Khajjiar — with charming Dalhousie from Ghaziabad & Delhi NCR. Pine forests, meadows, colonial churches. Peaceful retreat from Indirapuram, Noida, Delhi.",
    "duration": "3 Nights / 4 Days",
    "images": [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 11500
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 16500
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "3 nights accommodation",
      "Daily breakfast",
      "All tolls & parking",
      "Dalhousie & Khajjiar sightseeing"
    ],
    "exclusions": [
      "Lunch & dinner",
      "Adventure charges",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Dalhousie",
        "description": "Drive from Ghaziabad to Dalhousie (560 km). Evening Gandhi Chowk."
      },
      {
        "day": 2,
        "title": "Dalhousie Sightseeing",
        "description": "St. John's Church, Subhash Baoli, Panchpula, Dainkund Peak trek."
      },
      {
        "day": 3,
        "title": "Khajjiar Excursion",
        "description": "Khajjiar meadow (Mini Switzerland). Horse riding, zorbing. Khajji Nag Temple."
      },
      {
        "day": 4,
        "title": "Dalhousie to Delhi NCR",
        "description": "Drive back to Ghaziabad/Delhi NCR (560 km)."
      }
    ]
  },
  "shimla-manali-combo": {
    "title": "Shimla & Manali Combo from Delhi NCR",
    "description": "Classic Shimla-Manali combo from Ghaziabad & Delhi NCR. Two iconic hill stations in one trip. Best honeymoon & family package from Indirapuram, Noida, Delhi.",
    "duration": "6 Nights / 7 Days",
    "images": [
      "https://images.unsplash.com/photo-1597074866923-dc0589150234?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 19000
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 28000
      },
      "Tempo Traveller (12-seater)": {
        "capacity": 12,
        "total": 42000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "6 nights accommodation",
      "Daily breakfast",
      "All tolls & parking",
      "Shimla, Kufri, Manali, Solang sightseeing"
    ],
    "exclusions": [
      "Lunch & dinner",
      "Rohtang permit",
      "Adventure charges",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Shimla",
        "description": "Drive to Shimla (350 km). Evening Mall Road."
      },
      {
        "day": 2,
        "title": "Shimla & Kufri",
        "description": "Jakhoo, Christ Church, Ridge. Afternoon Kufri."
      },
      {
        "day": 3,
        "title": "Shimla to Manali",
        "description": "Scenic drive to Manali (260 km) via Kullu Valley."
      },
      {
        "day": 4,
        "title": "Manali Sightseeing",
        "description": "Hadimba Temple, Vashisht, Old Manali, Mall Road."
      },
      {
        "day": 5,
        "title": "Solang Valley",
        "description": "Full day — paragliding, skiing (winter), zorbing."
      },
      {
        "day": 6,
        "title": "Rohtang / Atal Tunnel",
        "description": "Day trip to Rohtang Pass or Atal Tunnel. Snow activities."
      },
      {
        "day": 7,
        "title": "Manali to Delhi NCR",
        "description": "Drive back to Ghaziabad/Delhi NCR (540 km)."
      }
    ]
  },
  "kullu-manali-honeymoon": {
    "title": "Kullu Manali Honeymoon Package from Delhi NCR",
    "description": "Romantic Kullu-Manali honeymoon from Ghaziabad & Delhi NCR. Snow-capped peaks, riverside walks, candlelight dinners. Perfect for newlyweds from Indirapuram, Noida, Delhi.",
    "duration": "5 Nights / 6 Days",
    "images": [
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 15000
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 22000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "5 nights deluxe accommodation",
      "Daily breakfast & dinner",
      "All tolls & parking",
      "Honeymoon room decoration",
      "Kullu & Manali sightseeing"
    ],
    "exclusions": [
      "Adventure activities",
      "Lunch",
      "Rohtang permit",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Manali",
        "description": "Drive from Ghaziabad to Manali (540 km). Room decorated for arrival."
      },
      {
        "day": 2,
        "title": "Manali Local",
        "description": "Hadimba Temple, Van Vihar, Old Manali cafes, riverside walk."
      },
      {
        "day": 3,
        "title": "Solang Valley",
        "description": "Adventure & snow activities. Couple photos with mountain backdrop."
      },
      {
        "day": 4,
        "title": "Kullu Day",
        "description": "Kullu Valley, Manikaran Sahib, Great Himalayan National Park viewpoint."
      },
      {
        "day": 5,
        "title": "Rohtang / Atal Tunnel",
        "description": "Day trip to Rohtang or Atal Tunnel. Snow point."
      },
      {
        "day": 6,
        "title": "Manali to Delhi NCR",
        "description": "Drive back to Ghaziabad/Delhi NCR (540 km)."
      }
    ]
  },
  "jaipur-pink-city": {
    "title": "Jaipur Pink City Tour from Ghaziabad & Delhi NCR",
    "description": "Magnificent Pink City — Jaipur — from Delhi NCR. Amber Fort, Hawa Mahal, City Palace, vibrant bazaars. Royal Rajasthani experience from Indirapuram, Ghaziabad, Noida.",
    "duration": "2 Nights / 3 Days",
    "images": [
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 7500
      },
      "Ertiga (6-seater)": {
        "capacity": 6,
        "total": 9500
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 11500
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "2 nights accommodation",
      "Daily breakfast",
      "All tolls & parking",
      "Jaipur sightseeing"
    ],
    "exclusions": [
      "Monument entry tickets",
      "Lunch & dinner",
      "Elephant ride",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Jaipur",
        "description": "Drive from Ghaziabad to Jaipur (280 km). Birla Mandir, Albert Hall Museum. Johari Bazaar."
      },
      {
        "day": 2,
        "title": "Jaipur Sightseeing",
        "description": "Amber Fort, Jal Mahal, Nahargarh Fort, Hawa Mahal, City Palace, Jantar Mantar. Light & sound show."
      },
      {
        "day": 3,
        "title": "Jaipur to Delhi NCR",
        "description": "Galtaji Temple (Monkey Temple). Drive back to Ghaziabad/Delhi NCR."
      }
    ]
  },
  "khatu-shyam-darshan": {
    "title": "Khatu Shyam Ji Darshan from Ghaziabad & Delhi NCR",
    "description": "Sacred pilgrimage to Khatu Shyam Ji Temple from Delhi NCR. Visit Barbarik temple with Salasar Balaji & Rani Sati Dadi. Devotional trip from Indirapuram, Ghaziabad, Noida.",
    "duration": "2 Nights / 3 Days",
    "images": [
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 8000
      },
      "Ertiga (6-seater)": {
        "capacity": 6,
        "total": 10000
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 12000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "2 nights accommodation",
      "Daily breakfast",
      "All tolls & parking",
      "Temple darshan assistance"
    ],
    "exclusions": [
      "Lunch & dinner",
      "Puja donations",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Khatu Shyam",
        "description": "Drive from Ghaziabad to Khatu Shyam Ji (330 km). Evening darshan & Aarti."
      },
      {
        "day": 2,
        "title": "Salasar Balaji & Rani Sati",
        "description": "Morning darshan. Drive to Salasar Balaji (80 km). Visit Rani Sati Dadi Temple in Jhunjhunu."
      },
      {
        "day": 3,
        "title": "Return to Delhi NCR",
        "description": "Morning at leisure. Drive back to Ghaziabad/Delhi NCR (330 km)."
      }
    ]
  },
  "udaipur-city-of-lakes": {
    "title": "Udaipur City of Lakes Tour from Delhi NCR",
    "description": "Romantic Udaipur — City of Lakes — from Ghaziabad & Delhi NCR. Lake Pichola, City Palace, Jag Mandir. Perfect honeymoon & couple trip from Indirapuram, Noida, Delhi.",
    "duration": "3 Nights / 4 Days",
    "images": [
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 14000
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 20000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "3 nights accommodation",
      "Daily breakfast",
      "All tolls & parking",
      "Udaipur sightseeing"
    ],
    "exclusions": [
      "Lunch & dinner",
      "Boat rides",
      "Entry tickets",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Udaipur",
        "description": "Drive/fly to Udaipur. Evening Lake Pichola sunset boat ride."
      },
      {
        "day": 2,
        "title": "Udaipur Sightseeing",
        "description": "City Palace, Jagdish Temple, Saheliyon Ki Bari, Fateh Sagar Lake, Sajjangarh Palace."
      },
      {
        "day": 3,
        "title": "Day Trip — Chittorgarh / Kumbhalgarh",
        "description": "Visit Chittorgarh Fort or Kumbhalgarh Fort & Ranakpur Jain Temples."
      },
      {
        "day": 4,
        "title": "Udaipur to Delhi NCR",
        "description": "Return to Ghaziabad/Delhi NCR."
      }
    ]
  },
  "jaisalmer-desert-safari": {
    "title": "Jaisalmer Desert Safari from Delhi NCR",
    "description": "Golden City — Jaisalmer — desert safari from Ghaziabad & Delhi NCR. Camel rides, sand dunes, Sonar Qila, Patwon Ki Haveli. Rajasthani adventure from Indirapuram, Noida, Delhi.",
    "duration": "3 Nights / 4 Days",
    "images": [
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1280"
    ],
    "price": {
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 24000
      },
      "Tempo Traveller (12-seater)": {
        "capacity": 12,
        "total": 38000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "3 nights accommodation (1 night desert camp)",
      "Daily breakfast & dinner",
      "Desert safari with camel ride",
      "All tolls & parking"
    ],
    "exclusions": [
      "Lunch",
      "Jeep safari (extra)",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Jaisalmer",
        "description": "Drive/train to Jaisalmer. Evening Gadisar Lake."
      },
      {
        "day": 2,
        "title": "Jaisalmer Sightseeing",
        "description": "Sonar Qila (Golden Fort), Patwon Ki Haveli, Salim Singh Ki Haveli, Nathmal Ki Haveli."
      },
      {
        "day": 3,
        "title": "Sam Sand Dunes Safari",
        "description": "Drive to Sam Sand Dunes. Camel safari, desert sunset. Rajasthani folk music & dance. Desert camp overnight."
      },
      {
        "day": 4,
        "title": "Jaisalmer to Delhi NCR",
        "description": "Sunrise on dunes. Return to Ghaziabad/Delhi NCR."
      }
    ]
  },
  "jodhpur-blue-city": {
    "title": "Jodhpur Blue City Tour from Delhi NCR",
    "description": "Majestic Jodhpur — Blue City — from Ghaziabad & Delhi NCR. Mehrangarh Fort, Umaid Bhawan, blue-painted old city. For history lovers from Indirapuram, Noida, Delhi.",
    "duration": "2 Nights / 3 Days",
    "images": [
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 11000
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 16000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "2 nights accommodation",
      "Daily breakfast",
      "All tolls & parking"
    ],
    "exclusions": [
      "Fort entry tickets",
      "Lunch & dinner",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Jodhpur",
        "description": "Drive from Ghaziabad to Jodhpur (600 km). Evening Sardar Market."
      },
      {
        "day": 2,
        "title": "Jodhpur Sightseeing",
        "description": "Mehrangarh Fort, Jaswant Thada, Umaid Bhawan Palace, Mandore Gardens, Clock Tower. Blue city walk."
      },
      {
        "day": 3,
        "title": "Jodhpur to Delhi NCR",
        "description": "Return to Ghaziabad/Delhi NCR."
      }
    ]
  },
  "pushkar-ajmer": {
    "title": "Pushkar & Ajmer Spiritual Tour from Delhi NCR",
    "description": "Sacred Pushkar & Ajmer from Ghaziabad & Delhi NCR. Brahma Temple, Pushkar Lake, Ajmer Sharif Dargah. Spiritual journey from Indirapuram, Noida, Delhi.",
    "duration": "2 Nights / 3 Days",
    "images": [
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 8500
      },
      "Ertiga (6-seater)": {
        "capacity": 6,
        "total": 10500
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 12500
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "2 nights accommodation",
      "Daily breakfast",
      "All tolls & parking"
    ],
    "exclusions": [
      "Lunch & dinner",
      "Puja donations",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Ajmer/Pushkar",
        "description": "Drive from Ghaziabad to Pushkar (400 km). Evening Pushkar Lake Aarti."
      },
      {
        "day": 2,
        "title": "Pushkar & Ajmer",
        "description": "Brahma Temple, Pushkar Lake, Savitri Temple. Drive to Ajmer — Ajmer Sharif Dargah, Ana Sagar Lake."
      },
      {
        "day": 3,
        "title": "Return to Delhi NCR",
        "description": "Drive back to Ghaziabad/Delhi NCR (400 km)."
      }
    ]
  },
  "mount-abu-retreat": {
    "title": "Mount Abu Hill Station from Delhi NCR",
    "description": "Rajasthan's only hill station — Mount Abu — from Ghaziabad & Delhi NCR. Dilwara Jain Temples, Nakki Lake, sunset point. Cool escape from Indirapuram, Noida, Delhi.",
    "duration": "3 Nights / 4 Days",
    "images": [
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 13000
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 19000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "3 nights accommodation",
      "Daily breakfast",
      "All tolls & parking",
      "Mount Abu sightseeing"
    ],
    "exclusions": [
      "Lunch & dinner",
      "Boat rides",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Mount Abu",
        "description": "Drive from Ghaziabad to Mount Abu (750 km). Evening Nakki Lake."
      },
      {
        "day": 2,
        "title": "Mount Abu Sightseeing",
        "description": "Dilwara Jain Temples, Guru Shikhar, Sunset Point, Achalgarh Fort, Trevor's Tank."
      },
      {
        "day": 3,
        "title": "Leisure / Wildlife",
        "description": "Mount Abu Wildlife Sanctuary. Nakki Lake boating. Peace Park."
      },
      {
        "day": 4,
        "title": "Mount Abu to Delhi NCR",
        "description": "Return to Ghaziabad/Delhi NCR."
      }
    ]
  },
  "golden-triangle": {
    "title": "Golden Triangle Tour (Delhi-Agra-Jaipur) from Delhi NCR",
    "description": "India's iconic Golden Triangle — Delhi, Agra & Jaipur — from Ghaziabad & Delhi NCR. Taj Mahal, Amber Fort, Red Fort. Must-do circuit for tourists from Indirapuram, Noida, Delhi.",
    "duration": "4 Nights / 5 Days",
    "images": [
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 12000
      },
      "Ertiga (6-seater)": {
        "capacity": 6,
        "total": 15000
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 18000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "4 nights accommodation",
      "Daily breakfast",
      "All tolls & parking",
      "Delhi, Agra & Jaipur sightseeing"
    ],
    "exclusions": [
      "Monument entry tickets",
      "Lunch & dinner",
      "Guide charges",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi Sightseeing",
        "description": "Pickup from Ghaziabad. Red Fort, Jama Masjid, Chandni Chowk, India Gate, Qutub Minar."
      },
      {
        "day": 2,
        "title": "Delhi to Agra",
        "description": "Drive to Agra (210 km). Taj Mahal at sunset. Evening Mehtab Bagh."
      },
      {
        "day": 3,
        "title": "Agra to Jaipur",
        "description": "Agra Fort, Itmad-ud-Daulah. Drive to Jaipur (240 km) via Fatehpur Sikri."
      },
      {
        "day": 4,
        "title": "Jaipur Sightseeing",
        "description": "Amber Fort, Hawa Mahal, City Palace, Jantar Mantar, Nahargarh Fort."
      },
      {
        "day": 5,
        "title": "Jaipur to Delhi NCR",
        "description": "Drive back to Ghaziabad/Delhi NCR (280 km)."
      }
    ]
  },
  "agra-taj-mahal-weekend": {
    "title": "Agra Taj Mahal Weekend from Ghaziabad & Delhi NCR",
    "description": "Visit the Taj Mahal on a quick Agra weekend from Ghaziabad & Delhi NCR. Agra Fort, Fatehpur Sikri, Mehtab Bagh. Perfect day/weekend trip from Indirapuram, Noida, Delhi.",
    "duration": "1 Night / 2 Days",
    "images": [
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 4500
      },
      "Ertiga (6-seater)": {
        "capacity": 6,
        "total": 5500
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 7000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "1 night accommodation",
      "Breakfast",
      "All tolls & parking",
      "Agra sightseeing"
    ],
    "exclusions": [
      "Monument entry tickets (Taj ₹50 Indian)",
      "Lunch & dinner",
      "Guide charges",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Agra",
        "description": "Drive from Ghaziabad to Agra (210 km, ~3.5 hrs via Yamuna Expressway). Taj Mahal visit. Evening Mehtab Bagh sunset view."
      },
      {
        "day": 2,
        "title": "Agra Fort & Return",
        "description": "Morning Agra Fort, Itmad-ud-Daulah (Baby Taj). Optional Fatehpur Sikri. Drive back to Ghaziabad/Delhi NCR."
      }
    ]
  },
  "mathura-vrindavan-darshan": {
    "title": "Mathura & Vrindavan Darshan from Ghaziabad & Delhi NCR",
    "description": "Sacred Mathura & Vrindavan pilgrimage from Delhi NCR. Birthplace of Lord Krishna. Banke Bihari, Prem Mandir, Krishna Janmabhoomi. For devotees from Indirapuram, Ghaziabad, Noida.",
    "duration": "1 Night / 2 Days",
    "images": [
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 4000
      },
      "Ertiga (6-seater)": {
        "capacity": 6,
        "total": 5000
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 6500
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "1 night accommodation",
      "Breakfast",
      "All tolls & parking",
      "Temple visit assistance"
    ],
    "exclusions": [
      "Lunch & dinner",
      "Puja donations",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Mathura-Vrindavan",
        "description": "Drive from Ghaziabad to Mathura (160 km). Krishna Janmabhoomi, Dwarkadhish Temple. Drive to Vrindavan — Banke Bihari, ISKCON Temple, Prem Mandir evening light show."
      },
      {
        "day": 2,
        "title": "Vrindavan & Return",
        "description": "Morning Radha Vallabh Temple, Govind Dev Ji. Visit Goverdhaan Parvat. Drive back to Ghaziabad/Delhi NCR."
      }
    ]
  },
  "agra-mathura-vrindavan-combo": {
    "title": "Agra, Mathura & Vrindavan Combo from Delhi NCR",
    "description": "Taj Mahal + Krishna's birthplace in one trip from Ghaziabad & Delhi NCR. Agra, Mathura & Vrindavan heritage-spiritual combo. From Indirapuram, Noida, Delhi.",
    "duration": "2 Nights / 3 Days",
    "images": [
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 7000
      },
      "Ertiga (6-seater)": {
        "capacity": 6,
        "total": 8500
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 10500
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "2 nights accommodation",
      "Daily breakfast",
      "All tolls & parking",
      "Agra, Mathura & Vrindavan sightseeing"
    ],
    "exclusions": [
      "Monument entry tickets",
      "Lunch & dinner",
      "Guide charges",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Agra",
        "description": "Drive to Agra (210 km). Taj Mahal, Mehtab Bagh sunset. Overnight Agra."
      },
      {
        "day": 2,
        "title": "Agra to Mathura-Vrindavan",
        "description": "Agra Fort morning. Drive to Mathura (60 km). Krishna Janmabhoomi. Vrindavan — Banke Bihari, Prem Mandir."
      },
      {
        "day": 3,
        "title": "Vrindavan & Return",
        "description": "ISKCON Temple, Govind Dev Ji. Goverdhaan Parvat. Drive back to Ghaziabad/Delhi NCR."
      }
    ]
  },
  "varanasi-spiritual": {
    "title": "Varanasi Spiritual Tour from Ghaziabad & Delhi NCR",
    "description": "Kashi — the oldest living city — from Delhi NCR. Ganga Aarti, Kashi Vishwanath, boat ride at sunrise. Deep spiritual experience from Indirapuram, Ghaziabad, Noida.",
    "duration": "3 Nights / 4 Days",
    "images": [
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 14000
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 20000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "3 nights accommodation",
      "Daily breakfast",
      "All tolls & parking",
      "Varanasi & Sarnath sightseeing",
      "Boat ride on Ganga"
    ],
    "exclusions": [
      "Lunch & dinner",
      "Puja charges",
      "Personal expenses",
      "Flight tickets (if flying)"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Varanasi",
        "description": "Drive/fly from Ghaziabad to Varanasi (820 km). Evening Ganga Aarti at Dashashwamedh Ghat."
      },
      {
        "day": 2,
        "title": "Varanasi Temples",
        "description": "Sunrise boat ride. Kashi Vishwanath Temple, Sankat Mochan, Tulsi Manas Mandir, Durga Temple. Ganga Aarti."
      },
      {
        "day": 3,
        "title": "Sarnath Excursion",
        "description": "Visit Sarnath — where Buddha gave first sermon. Dhamek Stupa, Ashoka Pillar, museum. Afternoon silk weaving center."
      },
      {
        "day": 4,
        "title": "Varanasi to Delhi NCR",
        "description": "Morning walk on ghats. Return to Ghaziabad/Delhi NCR."
      }
    ]
  },
  "ayodhya-ram-mandir": {
    "title": "Ayodhya Ram Mandir Darshan from Delhi NCR",
    "description": "Visit the magnificent Ram Mandir in Ayodhya from Ghaziabad & Delhi NCR. Sacred birthplace of Lord Ram. Pilgrimage for devotees from Indirapuram, Noida, Greater Noida, Delhi.",
    "duration": "2 Nights / 3 Days",
    "images": [
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 10000
      },
      "Ertiga (6-seater)": {
        "capacity": 6,
        "total": 12500
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 15000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "2 nights accommodation",
      "Daily breakfast",
      "All tolls & parking",
      "Temple darshan assistance"
    ],
    "exclusions": [
      "Lunch & dinner",
      "Puja donations",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Ayodhya",
        "description": "Drive from Ghaziabad to Ayodhya (640 km). Evening Saryu Ghat Aarti."
      },
      {
        "day": 2,
        "title": "Ayodhya Darshan",
        "description": "Ram Mandir darshan. Visit Hanuman Garhi, Kanak Bhawan, Nageshwarnath Temple, Treta Ke Thakur. Saryu boat ride."
      },
      {
        "day": 3,
        "title": "Ayodhya to Delhi NCR",
        "description": "Morning at Saryu Ghat. Drive back to Ghaziabad/Delhi NCR (640 km)."
      }
    ]
  },
  "prayagraj-triveni-sangam": {
    "title": "Prayagraj Triveni Sangam Tour from Delhi NCR",
    "description": "Visit the sacred Triveni Sangam in Prayagraj from Ghaziabad & Delhi NCR. Confluence of Ganga, Yamuna & Saraswati. Spiritual journey from Indirapuram, Noida, Delhi.",
    "duration": "2 Nights / 3 Days",
    "images": [
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 11000
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 16000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "2 nights accommodation",
      "Daily breakfast",
      "All tolls & parking",
      "Boat ride at Sangam"
    ],
    "exclusions": [
      "Lunch & dinner",
      "Puja charges",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Prayagraj",
        "description": "Drive from Ghaziabad to Prayagraj (640 km). Evening river walk."
      },
      {
        "day": 2,
        "title": "Prayagraj Darshan",
        "description": "Boat ride at Triveni Sangam. Allahabad Fort, Anand Bhawan (Nehru Museum), Hanuman Mandir, Patalpuri Temple."
      },
      {
        "day": 3,
        "title": "Prayagraj to Delhi NCR",
        "description": "Morning Sangam dip. Drive back to Ghaziabad/Delhi NCR."
      }
    ]
  },
  "varanasi-ayodhya-prayagraj": {
    "title": "Varanasi, Ayodhya & Prayagraj Combo from Delhi NCR",
    "description": "Ultimate spiritual circuit — Varanasi, Ayodhya & Prayagraj — from Ghaziabad & Delhi NCR. Three holiest cities in one trip. For devotees from Indirapuram, Noida, Delhi.",
    "duration": "5 Nights / 6 Days",
    "images": [
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=1280"
    ],
    "price": {
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 30000
      },
      "Tempo Traveller (12-seater)": {
        "capacity": 12,
        "total": 45000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "5 nights accommodation",
      "Daily breakfast",
      "All tolls & parking",
      "Boat rides",
      "Temple assistance"
    ],
    "exclusions": [
      "Lunch & dinner",
      "Puja donations",
      "Personal expenses",
      "Travel insurance"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Varanasi",
        "description": "Drive/fly to Varanasi. Evening Ganga Aarti."
      },
      {
        "day": 2,
        "title": "Varanasi Darshan",
        "description": "Sunrise boat ride. Kashi Vishwanath, Sankat Mochan. Sarnath."
      },
      {
        "day": 3,
        "title": "Varanasi to Prayagraj",
        "description": "Drive to Prayagraj (130 km). Triveni Sangam boat ride. Anand Bhawan."
      },
      {
        "day": 4,
        "title": "Prayagraj to Ayodhya",
        "description": "Drive to Ayodhya (170 km). Evening Saryu Ghat Aarti."
      },
      {
        "day": 5,
        "title": "Ayodhya Darshan",
        "description": "Ram Mandir, Hanuman Garhi, Kanak Bhawan. Saryu boat ride."
      },
      {
        "day": 6,
        "title": "Ayodhya to Delhi NCR",
        "description": "Drive back to Ghaziabad/Delhi NCR (640 km)."
      }
    ]
  },
  "goa-beach-holiday": {
    "title": "Goa Beach Holiday from Ghaziabad & Delhi NCR",
    "description": "Sun, sand & sea in Goa from Delhi NCR. Beaches, nightlife, water sports, Portuguese heritage. Perfect vacation from Indirapuram, Ghaziabad, Noida.",
    "duration": "4 Nights / 5 Days",
    "images": [
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1280"
    ],
    "price": {
      "Flight + Sedan": {
        "capacity": 4,
        "total": 18000
      },
      "Flight + Innova": {
        "capacity": 6,
        "total": 24000
      }
    },
    "inclusions": [
      "Airport transfers in Goa",
      "4 nights beachside hotel",
      "Daily breakfast",
      "North & South Goa sightseeing",
      "All local transport"
    ],
    "exclusions": [
      "Delhi-Goa flights (book separately)",
      "Water sports",
      "Lunch & dinner",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Arrive Goa",
        "description": "Arrive Goa airport. Transfer to hotel. Evening Calangute/Baga beach sunset."
      },
      {
        "day": 2,
        "title": "North Goa",
        "description": "Aguada Fort, Chapora Fort, Vagator Beach, Anjuna Flea Market, Baga nightlife."
      },
      {
        "day": 3,
        "title": "South Goa",
        "description": "Basilica of Bom Jesus, Se Cathedral, Palolem Beach, Colva Beach, Dudhsagar Falls viewpoint."
      },
      {
        "day": 4,
        "title": "Water Sports & Leisure",
        "description": "Parasailing, jet ski, banana ride at Calangute. Afternoon cruise on Mandovi River."
      },
      {
        "day": 5,
        "title": "Depart Goa",
        "description": "Morning leisure. Transfer to airport. Fly back to Delhi."
      }
    ]
  },
  "kerala-backwaters": {
    "title": "Kerala Backwaters & Hill Station from Delhi NCR",
    "description": "God's Own Country — Kerala — from Ghaziabad & Delhi NCR. Alleppey houseboat, Munnar tea gardens, Cochin heritage. Dream vacation from Indirapuram, Noida, Delhi.",
    "duration": "5 Nights / 6 Days",
    "images": [
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1280"
    ],
    "price": {
      "Flight + Sedan": {
        "capacity": 4,
        "total": 25000
      },
      "Flight + Innova": {
        "capacity": 6,
        "total": 32000
      }
    },
    "inclusions": [
      "Airport transfers in Kerala",
      "5 nights accommodation (1 night houseboat)",
      "Daily breakfast",
      "Houseboat with all meals",
      "Munnar, Alleppey, Cochin sightseeing"
    ],
    "exclusions": [
      "Delhi-Cochin flights",
      "Lunch & dinner (except houseboat)",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Arrive Cochin",
        "description": "Arrive Cochin. Fort Kochi walk, Chinese Fishing Nets, St. Francis Church. Kathakali show."
      },
      {
        "day": 2,
        "title": "Cochin to Munnar",
        "description": "Drive to Munnar (130 km). Tea gardens, Eravikulam National Park, Mattupetty Dam."
      },
      {
        "day": 3,
        "title": "Munnar Exploration",
        "description": "Top Station, Kundala Lake, Tea Museum, Echo Point, Flower Garden."
      },
      {
        "day": 4,
        "title": "Munnar to Alleppey",
        "description": "Drive to Alleppey (170 km). Board houseboat. Backwater cruise with Kerala meals."
      },
      {
        "day": 5,
        "title": "Alleppey to Cochin",
        "description": "Morning backwater views. Drive to Cochin. Lulu Mall, Marine Drive."
      },
      {
        "day": 6,
        "title": "Depart Cochin",
        "description": "Transfer to airport. Fly back to Delhi."
      }
    ]
  },
  "kashmir-paradise": {
    "title": "Kashmir Paradise Tour from Delhi NCR",
    "description": "Paradise on Earth — Kashmir — from Ghaziabad & Delhi NCR. Dal Lake shikara, Gulmarg gondola, Pahalgam valleys. Dream trip from Indirapuram, Noida, Delhi.",
    "duration": "5 Nights / 6 Days",
    "images": [
      "https://images.unsplash.com/photo-1566837945700-30057527ade0?w=1280"
    ],
    "price": {
      "Flight + Innova": {
        "capacity": 6,
        "total": 32000
      },
      "Flight + Tempo": {
        "capacity": 12,
        "total": 48000
      }
    },
    "inclusions": [
      "Airport transfers in Kashmir",
      "5 nights (hotel + 1 night houseboat)",
      "Daily breakfast & dinner",
      "Srinagar, Gulmarg, Pahalgam sightseeing",
      "Shikara ride on Dal Lake"
    ],
    "exclusions": [
      "Delhi-Srinagar flights",
      "Gondola tickets",
      "Pony rides",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Arrive Srinagar",
        "description": "Arrive Srinagar. Mughal Gardens — Nishat, Shalimar, Chashme Shahi. Evening shikara on Dal Lake."
      },
      {
        "day": 2,
        "title": "Gulmarg Day Trip",
        "description": "Drive to Gulmarg (50 km). Gondola ride (Asia's highest). Skiing (winter), meadow walks (summer)."
      },
      {
        "day": 3,
        "title": "Pahalgam Day Trip",
        "description": "Drive to Pahalgam (95 km). Aru Valley, Betaab Valley, Chandanwari. Lidder River walk."
      },
      {
        "day": 4,
        "title": "Sonmarg Day Trip",
        "description": "Drive to Sonmarg (80 km). Thajiwas Glacier, gold meadows. Stunning Sindh Valley drive."
      },
      {
        "day": 5,
        "title": "Dal Lake Houseboat",
        "description": "Houseboat stay. Floating market visit. Local Wazwan dinner. Evening on the lake."
      },
      {
        "day": 6,
        "title": "Depart Srinagar",
        "description": "Morning shopping — pashmina, saffron, dry fruits. Transfer to airport."
      }
    ]
  },
  "ladakh-adventure": {
    "title": "Ladakh Road Trip from Delhi NCR",
    "description": "Epic Ladakh road trip from Ghaziabad & Delhi NCR. Pangong Lake, Nubra Valley, Khardung La, monasteries. Ultimate adventure from Indirapuram, Noida, Delhi.",
    "duration": "8 Nights / 9 Days",
    "images": [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1280"
    ],
    "price": {
      "Flight + Innova": {
        "capacity": 6,
        "total": 48000
      },
      "Flight + Tempo": {
        "capacity": 12,
        "total": 72000
      }
    },
    "inclusions": [
      "Airport transfers in Leh",
      "8 nights accommodation",
      "Daily breakfast & dinner",
      "All permits",
      "Leh, Pangong, Nubra sightseeing",
      "Oxygen cylinder in vehicle"
    ],
    "exclusions": [
      "Delhi-Leh flights",
      "Lunch",
      "ATV/bike rentals",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Arrive Leh",
        "description": "Arrive Leh airport. Rest & acclimatize (3,500m altitude). Evening Leh Market walk."
      },
      {
        "day": 2,
        "title": "Leh Local",
        "description": "Leh Palace, Shanti Stupa, Hall of Fame, Sangam (Indus-Zanskar confluence)."
      },
      {
        "day": 3,
        "title": "Leh to Nubra Valley",
        "description": "Drive over Khardung La (5,359m — world's highest motorable pass). Diskit Monastery, Hunder sand dunes, double-hump camel ride."
      },
      {
        "day": 4,
        "title": "Nubra to Pangong",
        "description": "Drive to Pangong Lake via Shyok route. Stunning blue lake at 4,350m. Overnight lakeside."
      },
      {
        "day": 5,
        "title": "Pangong to Leh",
        "description": "Sunrise at Pangong. Drive back to Leh via Chang La (5,360m)."
      },
      {
        "day": 6,
        "title": "Hemis & Thiksey",
        "description": "Hemis Monastery, Thiksey Monastery, Stok Palace, Shey Palace."
      },
      {
        "day": 7,
        "title": "Sham Valley",
        "description": "Magnetic Hill, Gurudwara Pathar Sahib, Alchi Monastery, Likir Monastery."
      },
      {
        "day": 8,
        "title": "Tso Moriri Lake",
        "description": "Day trip to Tso Moriri Lake (4,522m). Remote high-altitude lake. Return to Leh."
      },
      {
        "day": 9,
        "title": "Depart Leh",
        "description": "Transfer to Leh airport. Fly back to Delhi."
      }
    ]
  },
  "amritsar-golden-temple": {
    "title": "Amritsar Golden Temple Tour from Delhi NCR",
    "description": "Sacred Golden Temple & Wagah Border from Ghaziabad & Delhi NCR. Harmandir Sahib, Jallianwala Bagh, Wagah ceremony. Spiritual trip from Indirapuram, Noida, Delhi.",
    "duration": "2 Nights / 3 Days",
    "images": [
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 10000
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 15000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "2 nights accommodation",
      "Daily breakfast",
      "All tolls & parking",
      "Amritsar sightseeing"
    ],
    "exclusions": [
      "Lunch & dinner",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi NCR to Amritsar",
        "description": "Drive from Ghaziabad to Amritsar (470 km). Evening Golden Temple darshan. Langar."
      },
      {
        "day": 2,
        "title": "Amritsar Sightseeing",
        "description": "Jallianwala Bagh, Partition Museum, Durgiana Temple. Afternoon Wagah Border ceremony. Night Golden Temple."
      },
      {
        "day": 3,
        "title": "Amritsar to Delhi NCR",
        "description": "Morning shopping — phulkari, jutis. Drive back to Ghaziabad/Delhi NCR."
      }
    ]
  },
  "darjeeling-gangtok": {
    "title": "Darjeeling & Gangtok Tour from Delhi NCR",
    "description": "Queen of Hills — Darjeeling — with Gangtok from Ghaziabad & Delhi NCR. Kanchenjunga sunrise, tea gardens, monasteries. For travelers from Indirapuram, Noida, Delhi.",
    "duration": "6 Nights / 7 Days",
    "images": [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1280"
    ],
    "price": {
      "Flight + Innova": {
        "capacity": 6,
        "total": 35000
      },
      "Flight + Tempo": {
        "capacity": 12,
        "total": 52000
      }
    },
    "inclusions": [
      "Airport transfers",
      "6 nights accommodation",
      "Daily breakfast",
      "All permits",
      "Darjeeling & Gangtok sightseeing"
    ],
    "exclusions": [
      "Delhi-Bagdogra flights",
      "Lunch & dinner",
      "Ropeway/toy train tickets",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Arrive Darjeeling",
        "description": "Fly to Bagdogra. Drive to Darjeeling (70 km). Evening Mall Road."
      },
      {
        "day": 2,
        "title": "Darjeeling Sightseeing",
        "description": "Tiger Hill sunrise (Kanchenjunga view), Batasia Loop, Ghoom Monastery, Tea Garden visit, Toy Train ride."
      },
      {
        "day": 3,
        "title": "Darjeeling Day 2",
        "description": "Himalayan Mountaineering Institute, Padmaja Naidu Zoo, Peace Pagoda, Rock Garden."
      },
      {
        "day": 4,
        "title": "Darjeeling to Gangtok",
        "description": "Drive to Gangtok (100 km). Evening MG Marg walk."
      },
      {
        "day": 5,
        "title": "Gangtok Sightseeing",
        "description": "Rumtek Monastery, Enchey Monastery, Ganesh Tok, Tashi Viewpoint, Flower Exhibition."
      },
      {
        "day": 6,
        "title": "Tsomgo Lake & Baba Mandir",
        "description": "Day trip to Tsomgo Lake (3,753m) and Baba Harbhajan Singh Mandir. Yak rides."
      },
      {
        "day": 7,
        "title": "Depart Gangtok",
        "description": "Drive to Bagdogra. Fly back to Delhi."
      }
    ]
  },
  "meghalaya-shillong-cherrapunji": {
    "title": "Meghalaya Shillong & Cherrapunji from Delhi NCR",
    "description": "Scotland of the East — Meghalaya — from Ghaziabad & Delhi NCR. Living root bridges, wettest place on earth, crystal caves. Offbeat adventure from Indirapuram, Noida, Delhi.",
    "duration": "5 Nights / 6 Days",
    "images": [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1280"
    ],
    "price": {
      "Flight + Innova": {
        "capacity": 6,
        "total": 32000
      },
      "Flight + Tempo": {
        "capacity": 12,
        "total": 48000
      }
    },
    "inclusions": [
      "Airport transfers",
      "5 nights accommodation",
      "Daily breakfast",
      "All permits",
      "Shillong, Cherrapunji, Dawki sightseeing"
    ],
    "exclusions": [
      "Delhi-Guwahati flights",
      "Lunch & dinner",
      "Boating charges",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Arrive Shillong",
        "description": "Fly to Guwahati. Drive to Shillong (100 km). Evening Police Bazaar."
      },
      {
        "day": 2,
        "title": "Shillong Sightseeing",
        "description": "Elephant Falls, Shillong Peak, Don Bosco Museum, Ward's Lake, Cathedral."
      },
      {
        "day": 3,
        "title": "Cherrapunji",
        "description": "Drive to Cherrapunji (60 km). Nohkalikai Falls, Seven Sisters Falls, Mawsmai Cave, Eco Park."
      },
      {
        "day": 4,
        "title": "Living Root Bridges",
        "description": "Trek to Double Decker Living Root Bridge (Nongriat). Natural wonders. Return to Cherrapunji."
      },
      {
        "day": 5,
        "title": "Dawki & Mawlynnong",
        "description": "Crystal-clear Umngot River at Dawki. Boating. Mawlynnong — Asia's cleanest village. Return to Shillong."
      },
      {
        "day": 6,
        "title": "Depart Shillong",
        "description": "Drive to Guwahati. Fly back to Delhi."
      }
    ]
  },
  "delhi-sightseeing-day": {
    "title": "Delhi Sightseeing Day Tour from Ghaziabad",
    "description": "Full day Delhi sightseeing from Ghaziabad & Indirapuram. Red Fort, India Gate, Qutub Minar, Lotus Temple, Akshardham. For visitors and families from Noida, Greater Noida, Delhi NCR.",
    "duration": "1 Day",
    "images": [
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 2500
      },
      "Ertiga (6-seater)": {
        "capacity": 6,
        "total": 3200
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 4000
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "Full day AC cab",
      "All tolls & parking",
      "Delhi circuit sightseeing"
    ],
    "exclusions": [
      "Monument entry tickets",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Delhi Full Day",
        "description": "Pickup from Ghaziabad. Red Fort, Jama Masjid, Chandni Chowk, Raj Ghat, India Gate, Parliament House, Rashtrapati Bhavan, Lotus Temple, Qutub Minar, Akshardham Temple. Drop back."
      }
    ]
  },
  "same-day-agra": {
    "title": "Same Day Agra Trip from Ghaziabad & Delhi NCR",
    "description": "Taj Mahal same-day trip from Ghaziabad & Delhi NCR. See the wonder of the world and return by evening. Quick trip from Indirapuram, Noida, Delhi.",
    "duration": "1 Day",
    "images": [
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 3500
      },
      "Ertiga (6-seater)": {
        "capacity": 6,
        "total": 4500
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 5500
      }
    },
    "inclusions": [
      "Pickup & drop from Ghaziabad / Delhi NCR",
      "Full day AC cab",
      "All tolls & parking (Yamuna Expressway)"
    ],
    "exclusions": [
      "Taj Mahal entry ticket (₹50 Indian)",
      "Meals",
      "Guide charges",
      "Personal expenses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Ghaziabad — Agra — Ghaziabad",
        "description": "Early morning pickup from Ghaziabad. Drive to Agra via Yamuna Expressway (210 km, ~3 hrs). Taj Mahal, Agra Fort, Itmad-ud-Daulah. Drive back by evening."
      }
    ]
  },
  "airport-transfer-igi": {
    "title": "Airport Transfer — IGI Airport from Ghaziabad & Indirapuram",
    "description": "Reliable 24/7 airport pickup & drop service from Indirapuram, Ghaziabad, Noida to IGI Airport Delhi. Professional drivers, clean AC cars, on-time guaranteed. Book Rio Travels India.",
    "duration": "One Way / Round Trip",
    "images": [
      "https://images.unsplash.com/photo-1436491865332-7a61a109db05?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 1200
      },
      "Ertiga (6-seater)": {
        "capacity": 6,
        "total": 1500
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 1800
      }
    },
    "inclusions": [
      "Door-to-door pickup & drop",
      "AC vehicle",
      "Professional driver",
      "Flight tracking for pickups",
      "All tolls included",
      "24/7 availability"
    ],
    "exclusions": [
      "Waiting charges beyond 30 min",
      "Extra stops"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Airport Transfer",
        "description": "Pickup from your doorstep in Indirapuram/Ghaziabad/Noida. Comfortable AC ride to IGI Airport Terminal 1/2/3. Flight tracking for airport pickups — driver arrives before you land."
      }
    ]
  },
  "marriage-doli-service": {
    "title": "Marriage Doli & Wedding Car Service in Delhi NCR",
    "description": "Premium decorated wedding cars & marriage doli service across Indirapuram, Ghaziabad, Noida & Delhi NCR. Beautifully decorated vehicles, punctual service, ceremony-ready. Rio Travels India.",
    "duration": "As per event",
    "images": [
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=1280"
    ],
    "price": {
      "Decorated Sedan": {
        "capacity": 2,
        "total": 5000
      },
      "Decorated SUV": {
        "capacity": 6,
        "total": 8000
      },
      "Luxury Car (Mercedes-BMW)": {
        "capacity": 4,
        "total": 15000
      }
    },
    "inclusions": [
      "Beautifully decorated vehicle",
      "Professional uniformed driver",
      "Flower decoration",
      "Red carpet service",
      "Doli pickup & drop",
      "All areas in Delhi NCR"
    ],
    "exclusions": [
      "Extra decoration (custom)",
      "Waiting beyond 4 hours",
      "Outstation travel"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Wedding Day",
        "description": "Decorated car arrives at venue on time. Doli service for bride/groom. Photography-ready vehicle. Drop to wedding venue/airport/hotel. Covers all of Indirapuram, Ghaziabad, Noida, Delhi NCR."
      }
    ]
  },
  "corporate-cab-monthly": {
    "title": "Corporate Cab Service in Ghaziabad, Noida & Delhi NCR",
    "description": "Monthly corporate cab service for offices in Ghaziabad, Noida & Delhi NCR. Dedicated fleet, monthly billing, employee transport. Hassle-free corporate travel from Indirapuram. Rio Travels India.",
    "duration": "Monthly Contract",
    "images": [
      "https://images.unsplash.com/photo-1436491865332-7a61a109db05?w=1280"
    ],
    "price": {
      "Swift Dzire (4-seater)": {
        "capacity": 4,
        "total": 25000
      },
      "Ertiga (6-seater)": {
        "capacity": 6,
        "total": 32000
      },
      "Innova Crysta (6-seater)": {
        "capacity": 6,
        "total": 40000
      }
    },
    "inclusions": [
      "Dedicated vehicle & driver",
      "Monthly billing",
      "Employee pickup & drop",
      "Airport transfers",
      "All fuel & maintenance",
      "24/7 support"
    ],
    "exclusions": [
      "Outstation trips (extra)",
      "Overtime beyond 10 hrs/day",
      "Toll charges outside NCR"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Corporate Service",
        "description": "Dedicated cab assigned to your company. Daily employee pickup from Indirapuram, Ghaziabad, Noida. Office drop & return. Monthly invoice. Covers all corporate travel needs in Delhi NCR."
      }
    ]
  }
} as unknown as Record<string, Omit<Package, "id">>;
