export const SITE_DATA = {
  brand: {
    name: "Bold Heart Bullies",
    tagline: "Quality American Bullies and Frenchie Bulldogs • Structure • Color • Temperament",
    location: "Wichita, Kansas",
    phone: "316-288-3306",
    email: "info@boldheartbullies.com",
    instagram: "https://instagram.com/boldheart_bullies",
  },

  ownedStuds: [
    {
      id: "Melo",
      name: "BHB's Melo",
      breed: "American Bully",
      class: "Pocket",
      registry: "ABKC",
      dob: "2025-03-17",
      color: "Blue Tri",
      height: "13 in",
      studFee: "$1000 ($500 Deposit)",
      owner: "Bold Heart Bullies",
      status: "Owned and Standing Stud",
      hero: "/assets/dogs/studs/melo/hero.png",
      dna: "/assets/dogs/dams/espie/dna.png",
      glallery: 
      ["/assets/dogs/studs/melo/hero.jpg", 
       "/assets/dogs/studs/melo/1.jpg",
      ]
    }
  ],

  dams: [
    {
      id: "dolla",
      name: "Dolla of Bold Heart Bullies",
      breed: "American Bully",
      class: "Pocket",
      registry: "ABKC",
      dob: "2024-07-28",
      color: "Lilac Tri",
      owner: "Bold Heart Bullies",
      status: "Proven Producer",
      hero: "/assets/dogs/dams/dolla/hero.jpg",
      dna: "/assets/dogs/dams/dolla/dna.png",
      gallery: ["/assets/dogs/dams/dolla/hero.jpg"],
      plannedBreeding: {
        stud: "Ch PBK Ghost (Outside stud — owned by Production Bully Kennels)",
        timing: "Late 2026, Early 2027",
        studHero: "/assets/dogs/outside/ghost/1.JPG",
        matingSimulator: [
          "/assets/breedings/dolla_ghost/simulator.png",
          "/assets/breedings/dolla_ghost/1.jpg",
        ],
        
        note: "Planned pairing. No stud page (outside stud).",
      },

      // ✅ UPDATED: BOTH Dolla + Geronimo images here
      pastLitter: {
        title: "Dolla x CLB’s Geronimo (Outside Stud — owned by Cel’s Legacy Bullies)",
        heroes: [
          "/assets/dogs/dams/dolla/hero.jpg", // Dolla
          "/assets/past_litters/dolla_geronimo_2025/9.jpg", // Geronimo / litter hero
        ],
        count: 8,
        males: 3,
        females: 5,
        gallery: [
          "/assets/past_litters/dolla_geronimo_2025/1.jpg",
          "/assets/past_litters/dolla_geronimo_2025/2.jpg",
          "/assets/past_litters/dolla_geronimo_2025/3.jpg",
          "/assets/past_litters/dolla_geronimo_2025/4.jpg",
          "/assets/past_litters/dolla_geronimo_2025/5.jpg",
          "/assets/past_litters/dolla_geronimo_2025/6.jpg",
          "/assets/past_litters/dolla_geronimo_2025/7.jpg",
          "/assets/past_litters/dolla_geronimo_2025/8.jpg",
        ],
    },
  },
    
    {
      id: "remi",
      name: "CLB's Remi of Bold Heart Bullies",
      breed: "American Bully",
      class: "Pocket",
      registry: "ABKC",
      dob: "2025-03-13",
      color: "Blue Tri",
      owner: "Bold Heart Bullies",
      status: "Young Prospect",
      hero: "/assets/dogs/dams/remi/REM.jpg",
      dna: "/assets/dogs/dams/remi/dna.png",
      gallery: ["/assets/dogs/dams/remi/hero.jpg", "/assets/dogs/dams/remi/2.jpg", "/assets/dogs/dams/remi/3.jpg", "assets/dogs/dams/remi/1.jpg"],
      plannedBreeding: {
        stud: "Ch Fire Line Aegon (Outside stud — owned by Fire Line)",
        timing: "Late 2026, Early 2027",
        studHero: "/assets/dogs/outside/aegon/hero.png",
        matingSimulator: [
          "/assets/breedings/remi_aegon/simulator.png",
          "/assets/breedings/remi_aegon/1.jpg",
        ],
        note: "Planned pairing. No stud page (outside stud).",
      },
    },

    {
      id: "brookie",
      name: "Brookie of Bold Heart Bullies",
      breed: "American Bully",
      class: "Pocket",
      registry: "ABKC",
      dob: "2025-04-13",
      color: "Black Tri-Color Merle",
      owner: "Bold Heart Bullies",
      status: "Young Prospect",
      hero: "/assets/dogs/dams/brookie/hero.jpg",
      dna: "/assets/dogs/dams/brookie/dna.PNG",
      note: "Brookie has not had any previous litters.",
      gallery: ["/assets/dogs/dams/brookie/hero.jpg"],
},

    {
      id: "espie",
      name: "Espie of Bold Heart Bullies",
      breed: "American Bully",
      class: "Pocket",
      registry: "ABKC",
      dob: "2025-03-17",
      color: "Blue Tri",
      owner: "Bold Heart Bullies",
      status: "Proven Producer",
      hero: "/assets/dogs/dams/espie/heroo.jpg",
      dna: "/assets/dogs/dams/espie/dna.png",
      
      gallery: ["/assets/dogs/dams/espie/1.jpg",
        "/assets/dogs/dams/espie/2.jpg",
      ],
      whelpedBreeding: {
  stud: "Shooter (Outside stud — owned by Indian Creek Kennels)",
  method: "Artificial Insemination (AI)",
  dates: ["2026-10-07", "2026-10-08"],
  whelpedDate: "2026-12-07",
  status: "Puppies Delivered",
  litterSize: "7 Puppies (3 Males, 4 Females)",
  price: "Males: $3,000 | Females: $4,000",
  picks: "3rd, 5th and 7th picks Available",
  depositNote: "$500 non-refundable deposit required to reserve a pick. Remaining balance due before puppy pickup.",
  studHero: "/assets/dogs/outside/shooter/hero.jpeg",
  matingSimulator: [
    "/assets/breedings/espie_shooter/1.png",
    "/assets/breedings/espie_shooter/2.jpg",
  ],
  reserveSubject: "Puppy Reservation Inquiry",
},
  },

  {
      id: "Millie",
      name: "Millie of Bold Heart Bullies",
      breed: "American Bully",
      class: "Pocket",
      registry: "ABKC",
      dob: "2025-03-17",
      color: "Black Tri Pied",
      owner: "Bold Heart Bullies",
      status: "Young Prospect",
      hero: "/assets/dogs/dams/millie/hero.jpg",
      dna: "/assets/dogs/dams/espie/dna.png",
      note: "Millie has not had any previous litters.",
      gallery: ["/assets/dogs/dams/millie/hero.jpg",
      ],
        whelpedBreeding: {
  stud: "Hank (Outside stud — owned by Stay Fresh Bullyz)",
  method: "Artificial Insemination (AI)",
  dates: ["2026-10-14", "2026-10-15"],
  whelpedDate: "2026-12-12",
  status: "Puppies Delivered",
  litterSize: "10 Puppies (5 Males, 5 Females)",
  price: "Males: $3,000 | Females: $4,000",
  picks: "1st, 3rd picks Available",
  depositNote: "$500 non-refundable deposit required to reserve a pick. Remaining balance due before puppy pickup.",
  studHero: "/assets/dogs/outside/hank/hank.jpg",
  matingSimulator: [
    "/assets/breedings/millie_hank/simulator.png",
          "/assets/breedings/millie_hank/1.JPEG",
  ],
        reserveSubjest: "Puppy Reservation Inquiry",
    },
  },
  { 
      id: "lotty",
      name: "BHB Lotty",
      breed: "French Bulldog",
      registry: "AKC",
      dob: "2023-04-28",
      owner: "Bold Heart Bullies",
      status: "Proven Dam",
      hideFromDams: true,
      hero: "/assets/dogs/dams/lotty/hero.jpg",

      pastLitter: {
        title: "Lotty x Mr. Banks (Outside Stud)",
        heroes: [
          "/assets/dogs/dams/lotty/hero.jpg",
          "/assets/dogs/outside/banks/hero.jpg", 
        ],
        count: 8,
        males: 2,
        females: 6,
        gallery: [
          "/assets/past_litters/lotty_litter_1/1.jpeg",
          "/assets/past_litters/lotty_litter_1/2.jpeg",
          "/assets/past_litters/lotty_litter_1/3.jpeg",
          "/assets/past_litters/lotty_litter_1/4.jpeg",
          "/assets/past_litters/lotty_litter_1/5.jpeg",
          "/assets/past_litters/lotty_litter_1/6.jpeg",
          "/assets/past_litters/lotty_litter_1/7.jpeg",
          "/assets/past_litters/lotty_litter_1/8.jpeg",
        ],
      },
      gallery: ["/assets/dogs/dams/lotty/hero.jpg"],
    },

    {
      id: "stormi",
      name: "BHB Stormi",
      breed: "French Bulldog",
      registry: "AKC",
      dob: "2025-08-13",
      owner: "Bold Heart Bullies",
      status: "Young Prospect",
      hero: "/assets/dogs/dams/stromi/hero.jpg",
      gallery: [
        "/assets/dogs/dams/stromi/1.jpg", 
        "/assets/dogs/dams/stromi/2.jpg",
        
        "/assets/dogs/dams/stromi/5.jpg",


      ],
      whelpedBreeding: {
  stud: "Gizmo (Outside stud — owned by Central Frenchie Haven)",
  method: "Artificial Insemination (AI)",
  dates: ["2026-10-06", "2026-10-07"],
  whelpedDate: "2026-12-09",
  status: "Puppies Delivered",
  litterSize: "4 Puppies (2 Males, 2 Females)",
  price: "Males: $2,500 | Females: $3,000",
  picks: "All picks are Available",
  depositNote: "$500 non-refundable deposit required to reserve a pick. Remaining balance due before puppy pickup.",
  studHero: "/assets/dogs/outside/gizmo/hero.JPEG",
  matingSimulator: [
    "/assets/breedings/stormi_gizmo/1.PNG",
  ],
  
  reserveSubject: "Puppy Reservation Inquiry",
      },
    },
  ],

  puppies: [
    {
      id: "Espie-Shooter-2026",
      title: "BHB's Espie x DHK Shooter of ICKKS",
      birthDate: "2026-12-07",
      count: "7",
      price: "Males: $3000 | Females: $4000",
      description: "Now accepting deposits and reservations",

      featuredImage:
      "/assets/breedings/espie_shooter/2.jpg",

      parents: {
        sire: { name: "Shooter", hero: "/assets/dogs/outside/shooter/hero.jpeg" },
        dam: { name: "Espie", hero: "/assets/dogs/dams/espie/hero.jpg" },
      },
      pedigree: {
        name: "Pedigree",
        photos: [
          "/assets/breedings/espie_shooter/2.jpg",
        ],
      },
      available: [
        { id: "male1", sex: "Male", status: "Reserved", price: "Reserved", photo: "/assets/available_puppies/espie_shooter/1.1.jpg" },
        { id: "male2", sex: "Male", status: "Available", price: "$3000", photo: "/assets/available_puppies/espie_shooter/2.1.jpg", },
        { id: "male3", sex: "Male", status: "Available", price: "$3000", photo: "/assets/available_puppies/espie_shooter/3.1.jpg", },
        { id: "Famale1", sex: "Female", status: "Available", price: "$4000", photo: "/assets/available_puppies/espie_shooter/4.1.jpg", },
        { id: "Famale2", sex: "Female", status: "Available", price: "$4000", photo: "/assets/available_puppies/espie_shooter/5.1.jpg", },
        { id: "Famale3", sex: "Female", status: "Available", price: "$4000", photo: "/assets/available_puppies/espie_shooter/6.1.jpg", },
        { id: "Famale4", sex: "Female", status: "Available", price: "$4000", photo: "/assets/available_puppies/espie_shooter/7.1.jpg", },
      ],
    },
    {
      id: "Stormi-Gizmo-2026",
      title: "Stormi x Gizmo",
      birthDate: "2026-12-09",
      count: "4",
      price: "Males: $2500 | Females: $3000",
      description: "Now accepting deposits and reservations",

      featuredImage:
      "/assets/breedings/stormi_gizmo/1.PNG",

      parents: {
        sire: { name: "Gizmo", hero: "/assets/dogs/outside/gizmo/hero.JPEG" },
        dam: { name: "Stormi", hero: "/assets/dogs/dams/stromi/hero.jpg" },
      },
      pedigree: {
        name: "Pedigree",
        photos: [
          "/assets/breedings/stormi_gizmo/1.PNG",
        ],
      },
      available: [
        { id: "male1", sex: "Male", status: "Available", price: "$2500", photo: "/assets/available_puppies/stormi_gizmo/1.1.jpg" },
        { id: "male2", sex: "Male", status: "Available", price: "$2500", photo: "/assets/available_puppies/stormi_gizmo/2.1.jpg", },
        { id: "Famale1", sex: "Female", status: "Available", price: "$3000", photo: "/assets/available_puppies/stormi_gizmo/3.1.jpg", },
        { id: "Famale2", sex: "Female", status: "Available", price: "$3000", photo: "/assets/available_puppies/stormi_gizmo/4.1.jpg", },
      ],
    },
    {
      id: "Millie-Hank-2026",
      title: "BHB's Millie x QGB's Hank the Tank of Stay Fresh Bullyz",
      birthDate: "2026-12-12",
      count: "10",
      price: "Males: $3000 | Females: $4000",
      description: "Now accepting deposits and reservations",

      featuredImage:
      "/assets/breedings/millie_hank/1.JPEG",

      parents: {
        sire: { name: "Hank", hero: "/assets/dogs/outside/hank/hank.jpg" },
        dam: { name: "Millie", hero: "/assets/dogs/dams/millie/hero.jpg" },
      },
      pedigree: {
        name: "Pedigree",
        photos: [
          "/assets/breedings/millie_hank/1.JPEG",
        ],
      },
      available: [
        { id: "male1", sex: "Male", status: "Available", price: "3000", photo: "/assets/available_puppies/millie_hank/mock.png" },
        { id: "male2", sex: "Male", status: "Available", price: "$3000", photo: "/assets/available_puppies/millie_hank/mock.png", },
        { id: "male3", sex: "Male", status: "Available", price: "$3000", photo: "/assets/available_puppies/millie_hank/mock.png", },
        { id: "male4", sex: "Male", status: "Available", price: "$3000", photo: "/assets/available_puppies/millie_hank/mock.png", },
        { id: "male5", sex: "Male", status: "Available", price: "$3000", photo: "/assets/available_puppies/millie_hank/mock.png", },
        { id: "Famale1", sex: "Female", status: "Available", price: "$4000", photo: "/assets/available_puppies/millie_hank/mock.png", },
        { id: "Famale2", sex: "Female", status: "Available", price: "$4000", photo: "/assets/available_puppies/millie_hank/mock.png", },
        { id: "Famale3", sex: "Female", status: "Available", price: "$4000", photo: "/assets/available_puppies/millie_hank/mock.png", },
        { id: "Famale4", sex: "Female", status: "Available", price: "$4000", photo: "/assets/available_puppies/millie_hank/mock.png", },
        { id: "Famale5", sex: "Female", status: "Available", price: "$4000", photo: "/assets/available_puppies/millie_hank/mock.png", },
      ],
    },
  ],
  contracts: [],
  
contractsImportant: [
  "Deposits are non-refundable under any circumstances, but may be transferable to a future puppy's deposit if the breeder agrees.",
  "All sales and services are governed by signed contracts. Website content is informational and may change.",
  "Outside studs referenced for planned/past breedings are not owned by Bold Heart Bullies and do not imply availability for stud services.",
  "For purchases, payments, or contracts: please contact Bold Heart Bullies directly at the email/phone listed on the Contact page.",
],
};

