/* Business data (fleet, prices, destinations). Edit prices here AND in the page HTML, or re-run build/build.py. */
window.CATCHRIDE={
 "waNumber": "6281586187875",
 "helloMsg": "Hello CatchRide, I'd like to book a vehicle in Bali. Please share availability and rates.",
 "fleet": [
  {
   "id": "city-cars",
   "t": "City Cars",
   "icon": "car",
   "svc": "Self Drive",
   "d": "Nimble hatchbacks and practical MPVs for getting around Canggu, Seminyak and beyond.",
   "p": "IDR 250,000",
   "per": "24 hrs",
   "units": [
    {
     "id": "toyota-agya-21-24",
     "n": "Toyota Agya 21'-24'",
     "price": "IDR 250,000",
     "per": "24 hrs",
     "spec": "5 Seats · Automatic · Petrol",
     "img": ""
    },
    {
     "id": "honda-brio-satya-21-26",
     "n": "Honda Brio Satya 21'-26'",
     "price": "IDR 275,000",
     "per": "24 hrs",
     "spec": "5 Seats · Automatic · Petrol",
     "img": "assets/images/fleet/honda-brio-satya.webp"
    },
    {
     "id": "all-new-xenia-22-25",
     "n": "All New Xenia 22'-25'",
     "price": "IDR 325,000",
     "per": "24 hrs",
     "spec": "7 Seats · Automatic · Petrol",
     "img": ""
    },
    {
     "id": "toyota-veloz-hybrid-26",
     "n": "Toyota Veloz Hybrid 26'",
     "price": "IDR 375,000",
     "per": "24 hrs",
     "spec": "7 Seats · Automatic · Hybrid",
     "img": "assets/images/fleet/toyota-veloz-hybrid.webp"
    },
    {
     "id": "mitsubishi-new-xpander",
     "n": "Mitsubishi New Xpander",
     "price": "IDR 400,000",
     "per": "24 hrs",
     "spec": "7 Seats · Automatic · Petrol",
     "img": "assets/images/fleet/mitsubishi-new-xpander.webp"
    }
   ]
  },
  {
   "id": "compact-suvs",
   "t": "Compact SUVs",
   "icon": "mountain",
   "svc": "Self Drive",
   "d": "Extra power and a high seating position for Ubud hills and long-distance tours.",
   "p": "IDR 500,000",
   "per": "24 hrs",
   "units": [
    {
     "id": "honda-hr-v-21",
     "n": "Honda HR-V 21'",
     "price": "IDR 500,000",
     "per": "24 hrs",
     "spec": "5 Seats · Automatic · Petrol",
     "img": "assets/images/fleet/honda-hr-v.webp"
    },
    {
     "id": "hyundai-creta-prime-22",
     "n": "Hyundai Creta Prime 22'",
     "price": "IDR 550,000",
     "per": "24 hrs",
     "spec": "5 Seats · Automatic · Petrol",
     "img": ""
    },
    {
     "id": "toyota-innova-reborn-g",
     "n": "Toyota Innova Reborn G",
     "price": "IDR 550,000",
     "per": "24 hrs",
     "spec": "7 Seats · Automatic · Diesel",
     "img": ""
    }
   ]
  },
  {
   "id": "premium-cars",
   "t": "Premium Cars",
   "icon": "crown",
   "svc": "Self Drive",
   "d": "Comfortable and classy for executive trips, weddings and VIP tours.",
   "p": "IDR 700,000",
   "per": "calendar day",
   "units": [
    {
     "id": "toyota-innova-zenix-g",
     "n": "Toyota Innova Zenix G",
     "price": "IDR 700,000",
     "per": "calendar day",
     "spec": "7 Seats · Automatic · Hybrid",
     "img": "assets/images/fleet/toyota-innova-zenix-g.webp"
    },
    {
     "id": "toyota-innova-zenix-q",
     "n": "Toyota Innova Zenix Q",
     "price": "IDR 850,000",
     "per": "calendar day",
     "spec": "7 Seats Captain · Automatic · Hybrid",
     "img": ""
    },
    {
     "id": "toyota-fortuner-gr-sport-22-24",
     "n": "Toyota Fortuner GR Sport 22'-24'",
     "price": "IDR 1,000,000",
     "per": "calendar day",
     "spec": "7 Seats · Automatic · Petrol",
     "img": ""
    },
    {
     "id": "mitsubishi-pajero-sport-22-23",
     "n": "Mitsubishi Pajero Sport 22'-23'",
     "price": "IDR 1,000,000",
     "per": "calendar day",
     "spec": "7 Seats · Automatic · Petrol",
     "img": "assets/images/fleet/mitsubishi-pajero-sport.webp"
    },
    {
     "id": "toyota-alphard-facelift-23",
     "n": "Toyota Alphard Facelift 23'",
     "price": "IDR 2,000,000*",
     "per": "10 hrs",
     "spec": "7 Seats VIP · Automatic · Petrol",
     "img": ""
    }
   ]
  },
  {
   "id": "private-charter",
   "t": "Private Charter",
   "icon": "bus",
   "svc": "With Driver",
   "d": "Driver included. Spacious Hiace vans for big families and groups.",
   "p": "IDR 1,200,000",
   "per": "10 hrs",
   "units": [
    {
     "id": "toyota-hiace-commuter",
     "n": "Toyota Hiace Commuter",
     "price": "IDR 1,200,000",
     "per": "10 hrs",
     "spec": "14–15 Seats · Manual · Diesel · Driver included",
     "img": ""
    },
    {
     "id": "toyota-hiace-premio",
     "n": "Toyota Hiace Premio",
     "price": "IDR 1,500,000",
     "per": "10 hrs",
     "spec": "12–14 Seats · Manual · Diesel · Driver included",
     "img": "assets/images/fleet/toyota-hiace-premio.webp"
    }
   ]
  }
 ],
 "destinations": [
  {
   "k": "beaches",
   "t": "Beaches",
   "s": "White sand, cliffs and the best sunsets.",
   "i": "waves",
   "g": "g1",
   "items": [
    [
     "Pandawa Beach",
     "Kutuh",
     "White sand tucked behind limestone cliffs.",
     "Relax",
     "sun"
    ],
    [
     "Melasti Beach",
     "Ungasan",
     "Turquoise water and dramatic cliffs.",
     "Photo",
     "camera"
    ],
    [
     "Padang Padang",
     "Uluwatu",
     "A hidden cove loved by surfers.",
     "Surf",
     "waves"
    ],
    [
     "Sanur Beach",
     "Sanur",
     "Calm sunrise and gentle waves.",
     "Sunrise",
     "sunrise"
    ]
   ]
  },
  {
   "k": "mountains",
   "t": "Mountains & Highlands",
   "s": "Cool air, lakes and sweeping green.",
   "i": "mountain",
   "g": "g2",
   "items": [
    [
     "Mount Batur",
     "Kintamani",
     "Pre-dawn trek, sunrise above the clouds.",
     "Trek",
     "mountain-snow"
    ],
    [
     "Ulun Danu Beratan",
     "Bedugul",
     "A temple on a misty lake.",
     "Culture",
     "landmark"
    ],
    [
     "Jatiluwih",
     "Tabanan",
     "UNESCO-listed terraced rice fields.",
     "Scenic",
     "trees"
    ],
    [
     "Munduk",
     "Buleleng",
     "Waterfalls and cool coffee gardens.",
     "Nature",
     "droplets"
    ]
   ]
  },
  {
   "k": "activities",
   "t": "Activities",
   "s": "Adrenaline, culture and big moments.",
   "i": "compass",
   "g": "g3",
   "items": [
    [
     "Kecak Fire Dance",
     "Uluwatu",
     "Fire dance at sunset on the cliffs.",
     "Culture",
     "flame"
    ],
    [
     "ATV Adventure",
     "Ubud",
     "Ride through rice fields and rivers.",
     "Adrenaline",
     "bike"
    ],
    [
     "Dolphin Sunrise",
     "Lovina",
     "Dawn boat trip to see dolphins.",
     "Sunrise",
     "fish"
    ],
    [
     "River Rafting",
     "Ayung, Ubud",
     "White-water rafting in a green valley.",
     "Adrenaline",
     "life-buoy"
    ]
   ]
  },
  {
   "k": "urban",
   "t": "Urban Lifestyle",
   "s": "Cafes, beach clubs, galleries and lively nights.",
   "i": "martini",
   "g": "g4",
   "items": [
    [
     "Canggu",
     "Badung",
     "Cafes, surf and a creative crowd.",
     "Cafes",
     "coffee"
    ],
    [
     "Seminyak",
     "Badung",
     "Dining, boutiques and beach clubs.",
     "Dining",
     "shopping-bag"
    ],
    [
     "Ubud Centre",
     "Gianyar",
     "Galleries, art markets and yoga.",
     "Art",
     "palette"
    ],
    [
     "Uluwatu Cliff Clubs",
     "Pecatu",
     "Sunset cocktails on the cliff edge.",
     "Sunset",
     "sunset"
    ]
   ]
  }
 ]
};
