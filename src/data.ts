import { MachineProduct, ServiceItem, Testimonial, OfficeLocation, GalleryItem, GalleryVideo } from './types';
import sugarcaneBg from './assets/images/kartar_sugarcane_sch36.jpeg';
import mayuraaImg from './assets/images/kartar_36_mayuraa.jpeg';
import kartar3500gImg from './assets/images/kartar_3500g.jpeg';
import kartarMaizeImg from './assets/images/kartar_4000_maize.jpeg';
import kartar3500Img from './assets/images/kartar_3500.jpeg';
import kartar4000DlxImg from './assets/images/kartar_4000_dlx.jpeg';
import kartar4000AcImg from './assets/images/kartar_4000_ac.jpeg';
import kartar4000SvImg from './assets/images/kartar_4000sv.jpeg';
import nvBackThresherImg from './assets/images/nv_back_tokri.jpg';
import nvSideThresherImg from './assets/images/nv_side_tokri.jpg';

export const PRODUCTS_DATA: MachineProduct[] = [
  {
    id: 'kartar-sugarcane-harvester',
    name: 'Kartar Sugarcane Harvester',
    category: 'sugarcane',
    subCategory: 'Heavy Duty Self-Propelled Sugarcane Harvester',
    tagline: 'Ashok Leyland H6 225 HP (5.8L) engine, hydrostatic transmission, 11 feed rollers & 150° slewing elevator.',
    description: 'The Kartar Sugarcane Harvester is engineered for continuous high-tonnage cane harvesting across Maharashtra and Karnataka sugar mills. Driven by a 225 HP Ashok Leyland H6 6-cylinder diesel engine (5.8L cylinder volume), it features hydrostatic transmission (23 km/h transport speed), 11-feed roller system, 3-knife chopper drum with adjustable deflector plates, 57° adjustable knock down roller, 3-blade independent directional extractor hood, 150° hydraulic slewing elevator, and hydraulic crop dividers with hardened shoes.',
    image: sugarcaneBg,
    specs: {
      enginePower: '225 HP (Ashok Leyland H6, 6-Cylinder Diesel, 5.8L Volume)',
      cuttingWidth: 'Single Row with Spiral Crop Dividers (1090 mm Tip Distance)',
      grainTankOrOutput: '30 to 50 Tonnes of Cane per Hour (Continuous Billet Output)',
      fuelConsumption: '12.5 – 15.0 Litres / Hour',
      transmission: 'Hydrostatic Transmission (23 Km/hr @ 2000 RPM)',
      groundClearance: '430 mm High Under-Chassis Ground Clearance',
      suitableCrops: ['Sugarcane (Co 86032, CoM 0265, Co 8005, All Plant & Ratoon Cane)'],
      warranty: '2 Years Comprehensive Warranty on Engine & Hydraulics'
    },
    fullSpecs: [
      {
        category: 'Engine & Transmission',
        items: [
          { label: 'Engine Model', value: 'Ashok Leyland H6, 6 Cylinder Diesel Engine' },
          { label: 'Engine Power', value: '225 HP' },
          { label: 'Cylinder Volume', value: '5.8 LTR' },
          { label: 'Transmission', value: 'Hydrostatic Transmission' },
          { label: 'Transport Mode Speed', value: '23 Km/hr @ 2000 RPM' }
        ]
      },
      {
        category: 'Fuel & Tyres',
        items: [
          { label: 'Fuel Tank', value: '250 LTR' },
          { label: 'Oil Tank', value: '175 LTR' },
          { label: 'Front Tyres', value: '7.50-16, 8PR' },
          { label: 'Rear Tyres', value: '16.9-28, 12PR' }
        ]
      },
      {
        category: 'Feed Roller & Chopper System',
        items: [
          { label: 'Total Rollers', value: '11' },
          { label: 'Rollers on Roller Train', value: '8' },
          { label: 'Drive', value: 'Hydraulic & Reversible' },
          { label: 'Upper Rollers', value: 'Floating' },
          { label: 'Knife Drum (Chopper)', value: '3' },
          { label: 'Deflector Plates', value: 'Adjustable' },
          { label: 'Knock Down Roller Height', value: 'Adjustable' },
          { label: 'Knock Down Roller Angle', value: '57°' }
        ]
      },
      {
        category: 'Extractor & Elevator',
        items: [
          { label: 'Number of Blades (Extractor)', value: '3' },
          { label: 'Hood', value: 'Independent Directional' },
          { label: 'Elevator Drive', value: 'Hydraulic & Reversible' },
          { label: 'Elevator Turning Angle', value: '150°' },
          { label: 'Topper Height Variation', value: '1060 – 3990 mm (41.7 – 157 inch)' }
        ]
      },
      {
        category: 'Crop Divider & Gross Weight',
        items: [
          { label: 'Distance Between Tips', value: '1090 mm' },
          { label: 'Spiral Angle', value: '22° – 24°' },
          { label: 'Height Adjustment', value: 'Hydraulic' },
          { label: 'Lower Section', value: 'Hardened Shoe' },
          { label: 'Gross Weight', value: '8350 KGS' }
        ]
      }
    ],
    highlights: [
      'Ashok Leyland H6 6-cylinder 225 HP engine (5.8L displacement)',
      'Full hydrostatic transmission with 23 km/h transport speed',
      '11-Feed roller system (8 on roller train, reversible hydraulic drive)',
      '3-Knife chopper drum with adjustable deflector plates',
      '3-Blade extractor with independent directional hood',
      '150° hydraulic slewing reversible elevator for continuous truck loading',
      'Hydraulic topper (1060–3990 mm) and hardened shoe spiral crop dividers',
      '250 L fuel tank, 175 L oil tank, and 8350 kg heavy-duty build'
    ],
    inStock: true,
    featured: true
  },
  {
    id: 'kartar-4000',
    name: 'KARTAR 4000 Deluxe Model',
    category: 'combine',
    subCategory: 'Deluxe Multi-Crop Wheel Combine',
    tagline: 'Ashok Leyland H6 133 HP @ 2200 RPM 6-cylinder engine with 4200mm cutter bar & 5 Ac/hr capacity.',
    description: 'The KARTAR 4000 Deluxe Model is India’s benchmark multi-crop combine harvester built for custom hiring contractors and large farm holdings. Powered by an Ashok Leyland H6 6-cylinder water-cooled engine producing 133 HP @ 2200 RPM, it features a 4200 mm wide hydraulic cutter bar (100–1400 mm cutting height), 610 × 1270 mm thresher drum with 8 rasp bars and 128 spikes, and harvesting capacities up to 5 Acres/hr in soybean and 4.5 Acres/hr in wheat.',
    image: kartar4000DlxImg,
    specs: {
      enginePower: '133 HP @ 2200 RPM (Ashok Leyland H6, 6 Cylinder)',
      cuttingWidth: '4200 mm (13.78 Ft) Hydraulically Adjustable',
      grainTankOrOutput: 'Wheat 3.5–4.5 Ac/hr | Paddy 3–4 Ac/hr | Soyabean 5 Ac/hr',
      fuelConsumption: '7.5 – 9.0 Litres / Hour',
      transmission: 'Heavy Duty 4-Forward + 1-Reverse Synchromesh Gearbox',
      groundClearance: '460 mm High Ground Clearance',
      suitableCrops: ['Wheat', 'Paddy (Rice)', 'Soybean', 'Mustard', 'Gram', 'Sunflower'],
      warranty: '2 Years Comprehensive Kartar Factory Warranty'
    },
    fullSpecs: [
      {
        category: 'Engine',
        items: [
          { label: 'Engine Model', value: 'Ashok Leyland H6' },
          { label: 'Engine Power', value: '133 HP @ 2200 RPM' },
          { label: 'No. of Cylinders', value: '6 Cylinder' },
          { label: 'Cooling System', value: 'Water Cooled System' }
        ]
      },
      {
        category: 'Cutter Bar',
        items: [
          { label: 'Cutter Bar Width', value: '4200 mm' },
          { label: 'Height Adjustment', value: 'Hydraulically' },
          { label: 'Minimum Cutting Height', value: '100 mm' },
          { label: 'Maximum Cutting Height', value: '1400 mm' }
        ]
      },
      {
        category: 'Working Capacity',
        items: [
          { label: 'Wheat Capacity', value: '3.5 – 4.5 Acres/hr (Approx)' },
          { label: 'Paddy Capacity', value: '3.0 – 4.0 Acres/hr (Approx)' },
          { label: 'Soyabean Capacity', value: '5.0 Acres/hr (Approx)' }
        ]
      },
      {
        category: 'Thresher Drum System',
        items: [
          { label: 'Dia of Drum (Wheat / Paddy)', value: '610 mm / 610 mm' },
          { label: 'Length of Drum', value: '1270 mm' },
          { label: 'Speed of Drum', value: '550 to 1000 RPM' },
          { label: 'Adjustment', value: 'Mechanically' },
          { label: 'No. of Rasp Bars', value: '8 (Eight)' },
          { label: 'No. of Spikes', value: '128' }
        ]
      }
    ],
    highlights: [
      'Ashok Leyland H6 6-cylinder 133 HP water-cooled high-torque engine',
      '4200 mm wide cutter bar with hydraulic height range from 100 mm to 1400 mm',
      'Massive 610 × 1270 mm drum (550–1000 RPM) with 8 rasp bars and 128 spikes',
      'Industry-leading output: 5 Ac/hr in Soyabean, 3.5–4.5 Ac/hr in Wheat, 3–4 Ac/hr in Paddy'
    ],
    inStock: true,
    featured: true
  },
  {
    id: 'kartar-4000-deluxe-ac-cabin',
    name: 'KARTAR 4000 Deluxe AC Cabin Model',
    category: 'combine',
    subCategory: 'Deluxe Multi-Crop Wheel Combine with AC Cabin',
    tagline: 'Ashok Leyland 133 HP 6-Cylinder Engine, Climate-Controlled AC Cabin & 5 Forward + 1 Reverse Transmission.',
    description: 'The KARTAR 4000 Deluxe AC Cabin Model combines premium operator comfort with unmatched multi-crop harvesting throughput. Powered by an Ashok Leyland 6-cylinder water-cooled 133 HP diesel engine with a noise-optimized 5 Forward + 1 Reverse transmission, it features an all-weather climate-controlled AC cabin with tilt/telescopic steering, 4267 mm heavy-duty stainless steel cutter bar, 610 × 1260 mm thresher drum (535–1210 RPM), power disc brakes, built-in air compressor, and 2WD/4WD options.',
    image: kartar4000AcImg,
    specs: {
      enginePower: '133 HP @ 2200 RPM (Ashok Leyland 6-Cylinder Water Cooled)',
      cuttingWidth: '4267 mm (Heavy Duty Stainless Steel Cutter Bar)',
      grainTankOrOutput: 'Wheat 3.5–4.5 Ac/hr | Paddy 3–4 Ac/hr | Soyabean 5 Ac/hr',
      fuelConsumption: '7.5 – 9.0 Litres / Hour',
      transmission: '5 Forward + 1 Reverse with Noise-Optimized Gear Technology',
      groundClearance: '460 mm High Ground Clearance',
      suitableCrops: ['Wheat', 'Rice (Paddy)', 'Soybean', 'Millets', 'Lentils', 'Sesame', 'Gram', 'Mustard', 'Peas'],
      warranty: '2 Years Comprehensive Kartar Factory Warranty'
    },
    fullSpecs: [
      {
        category: 'Engine & Transmission',
        items: [
          { label: 'Engine Model & Type', value: 'Ashok Leyland 6 Cylinder Water Cooled Diesel Engine' },
          { label: 'Engine Power', value: '133 HP @ 2200 RPM' },
          { label: 'No. of Cylinders', value: '6 Cylinder' },
          { label: 'Cooling System', value: 'Water Cooled System' },
          { label: 'Transmission', value: '5 Forward + 1 Reverse Transmission with Noise-Optimized Gear Technology' },
          { label: 'Rear Drive', value: '2WD Standard / 4WD (Optional)' },
          { label: 'Brakes', value: 'Power Disc Brakes' }
        ]
      },
      {
        category: 'Cutter Bar',
        items: [
          { label: 'Cutter Bar Width', value: '4267 mm' },
          { label: 'Height Adjustment', value: '100 mm to 1400 mm Hydraulically Adjustable' },
          { label: 'Cutter Bar Material', value: 'Heavy Duty Stainless Steel Cutter Bar' }
        ]
      },
      {
        category: 'Working Capacity',
        items: [
          { label: 'Wheat Capacity', value: '3.5 – 4.5 Acres/hr (Approx)' },
          { label: 'Paddy Capacity', value: '3.0 – 4.0 Acres/hr (Approx)' },
          { label: 'Soyabean Capacity', value: '5.0 Acres/hr (Approx)' }
        ]
      },
      {
        category: 'Thresher Drum & Discharge',
        items: [
          { label: 'Drum Diameter', value: '610 mm' },
          { label: 'Drum Length', value: '1260 mm' },
          { label: 'Drum Speed', value: '535 to 1210 RPM' },
          { label: 'No. of Rasp Bars', value: '8 (Eight)' },
          { label: 'Discharge Auger', value: 'Mechanical Discharge Auger (Optional Hydraulic Discharge Auger)' }
        ]
      },
      {
        category: 'Cabin & Operator Comfort',
        items: [
          { label: 'Cabin Type', value: 'Climate-Controlled All-Weather AC Cabin' },
          { label: 'Steering Adjustment', value: 'Telescopic and Tilt Steering Adjustment' },
          { label: 'Operator Environment', value: 'Vibration & Noise-Optimized Enclosure' }
        ]
      },
      {
        category: 'Supported Crops & Special Features',
        items: [
          { label: 'Supported Crops', value: 'Wheat, Rice, Soybean, Millets, Lentils, Sesame, Gram, Mustard, Peas' },
          { label: 'Air Compressor', value: 'Built-in Air Compressor' },
          { label: 'Cut-off System', value: 'Electrical Cut-off System' },
          { label: 'Lighting', value: 'Crystal Head Lights' }
        ]
      }
    ],
    highlights: [
      'Ashok Leyland 6-cylinder 133 HP @ 2200 RPM water-cooled diesel engine',
      'Factory-fitted all-weather AC cabin with telescopic & tilt steering adjustment',
      '5 Forward + 1 Reverse transmission with noise-optimized gear technology',
      '4267 mm heavy-duty stainless steel cutter bar (100–1400 mm hydraulic range)',
      'High-capacity 610 × 1260 mm thresher drum (535–1210 RPM) with 8 rasp bars',
      'High harvest output: 5 Ac/hr Soybean, 3.5–4.5 Ac/hr Wheat, 3–4 Ac/hr Paddy',
      'Power disc brakes with standard 2WD and optional 4WD configuration',
      'Built-in air compressor, electrical cut-off system & crystal headlights'
    ],
    inStock: true,
    featured: false
  },
  {
    id: 'kartar-4000sv',
    name: 'KARTAR 4000sv Multi Crop Combine Harvester',
    category: 'combine',
    subCategory: 'Multi-Crop Super Velocity Harvester',
    tagline: 'Super velocity 133 HP Ashok Leyland H6 engine with 4200mm cutter bar & 5 Acres/hr soybean capacity.',
    description: 'The KARTAR 4000sv Multi Crop Combine Harvester is engineered for maximum throughput and rapid acreage completion. Equipped with an Ashok Leyland H6 6-cylinder water-cooled engine delivering 133 HP @ 2200 RPM, 4200mm hydraulic cutter bar (100–1400 mm cutting height range), and 610 × 1270mm threshing drum with 8 rasp bars and 128 spikes, it achieves extraordinary harvesting productivity across all major grain crops.',
    image: kartar4000SvImg,
    specs: {
      enginePower: '133 HP @ 2200 RPM (Ashok Leyland H6, 6 Cylinder)',
      cuttingWidth: '4200 mm Extra-Wide Heavy Duty Cutter Bar',
      grainTankOrOutput: 'Wheat 3.5–4.5 Ac/hr | Paddy 3–4 Ac/hr | Soyabean 5 Ac/hr',
      fuelConsumption: '7.8 – 9.2 Litres / Hour',
      transmission: 'Reinforced Heavy Transmission with High Torque Final Drives',
      groundClearance: '470 mm High Clearance Chassis',
      suitableCrops: ['Wheat', 'Paddy', 'Soybean', 'Mustard', 'Gram', 'Pulses'],
      warranty: '2 Years Comprehensive Kartar Warranty'
    },
    fullSpecs: [
      {
        category: 'Engine',
        items: [
          { label: 'Engine Model', value: 'Ashok Leyland H6' },
          { label: 'Engine Power', value: '133 HP @ 2200 RPM' },
          { label: 'No. of Cylinders', value: '6 Cylinder' },
          { label: 'Cooling System', value: 'Water Cooled System' }
        ]
      },
      {
        category: 'Cutter Bar',
        items: [
          { label: 'Cutter Bar Width', value: '4200 mm' },
          { label: 'Height Adjustment', value: 'Hydraulically' },
          { label: 'Minimum Cutting Height', value: '100 mm' },
          { label: 'Maximum Cutting Height', value: '1400 mm' }
        ]
      },
      {
        category: 'Working Capacity',
        items: [
          { label: 'Wheat Capacity', value: '3.5 – 4.5 Acres/hr (Approx)' },
          { label: 'Paddy Capacity', value: '3.0 – 4.0 Acres/hr (Approx)' },
          { label: 'Soyabean Capacity', value: '5.0 Acres/hr (Approx)' }
        ]
      },
      {
        category: 'Thresher Drum System',
        items: [
          { label: 'Dia of Drum (Wheat / Paddy)', value: '610 mm / 610 mm' },
          { label: 'Length of Drum', value: '1270 mm' },
          { label: 'Speed of Drum', value: '550 to 1000 RPM' },
          { label: 'Adjustment', value: 'Mechanically' },
          { label: 'No. of Rasp Bars', value: '8 (Eight)' },
          { label: 'No. of Spikes', value: '128' }
        ]
      }
    ],
    highlights: [
      '133 HP Ashok Leyland H6 6-cylinder engine with massive reserve torque',
      '4200 mm hydraulically adjustable cutter bar with 100 mm to 1400 mm cutting height',
      'Threshing drum 610 × 1270 mm with 8 rasp bars and 128 spikes',
      'Rapid multi-crop harvesting: Wheat 3.5–4.5 Ac/hr, Paddy 3–4 Ac/hr, Soyabean 5 Ac/hr'
    ],
    inStock: true,
    featured: false
  },
  {
    id: 'kartar-3500-harvester',
    name: 'Kartar 3500 Harvester',
    category: 'combine',
    subCategory: 'Wheel Type Multi-Crop Combine',
    tagline: 'Ashok Leyland H4CTCRN 75 HP 4-cylinder engine, 2740/3040 mm cutter bar & 4 straw walkers.',
    description: 'The Kartar 3500 Harvester is an agile, economical wheel combine harvester powered by an Ashok Leyland H4CTCRN 4-cylinder water-cooled engine producing 75 HP @ 2200 RPM. Features dual cutting width options (2740 mm / 3040 mm), 600 × 890 mm threshing drum (535–1210 RPM), 4 straw walkers with 17,640 sq cm cleaning area, and 24.5 cu.ft grain tank.',
    image: kartar3500Img,
    specs: {
      enginePower: '75 HP @ 2200 RPM (Ashok Leyland H4CTCRN, 4 Cylinders)',
      cuttingWidth: '2740 mm / 3040 mm (Hydraulically Adjustable)',
      grainTankOrOutput: '24.5 Cu.Ft Grain Tank (140 L Fuel Tank)',
      fuelConsumption: '5.5 – 6.8 Litres / Hour',
      transmission: 'Heavy Duty Synchromesh Gearbox (Front: 16.9/28, Rear: 7.50/16)',
      groundClearance: '440 mm High Ground Clearance',
      suitableCrops: ['Wheat', 'Paddy (Rice)', 'Soybean', 'Grains & Pulses'],
      warranty: '2 Years Manufacturer Warranty'
    },
    fullSpecs: [
      {
        category: 'Engine',
        items: [
          { label: 'Engine Make', value: 'Ashok Leyland' },
          { label: 'Engine Model', value: 'H4CTCRN' },
          { label: 'No. of Cylinders', value: '4 Cylinders' },
          { label: 'Engine Power', value: '75 HP @ 2200 RPM' },
          { label: 'Cooling System', value: 'Water Cooled' }
        ]
      },
      {
        category: 'Cutting System',
        items: [
          { label: 'Cutting Width', value: '2740 mm / 3040 mm' },
          { label: 'Cutting Height', value: 'Hydraulically Adjustable' },
          { label: 'Minimum Cutting Height', value: '100 mm' },
          { label: 'Maximum Cutting Height', value: '700 mm' }
        ]
      },
      {
        category: 'Threshing System',
        items: [
          { label: 'Drum Diameter', value: '600 mm' },
          { label: 'Drum Length', value: '890 mm' },
          { label: 'Drum Speed', value: '535 – 1210 RPM' },
          { label: 'No. of Rasp Bars', value: '8' }
        ]
      },
      {
        category: 'Cleaning System',
        items: [
          { label: 'No. of Straw Walkers', value: '4' },
          { label: 'Cleaning Area', value: '17640 sq cm' },
          { label: 'Concave Clearance', value: '16 – 39 mm' }
        ]
      },
      {
        category: 'Capacity & Tyres',
        items: [
          { label: 'Grain Tank', value: '24.5 Cubic Feet' },
          { label: 'Fuel Tank', value: '140 Litres' },
          { label: 'Hydraulic Tank', value: '35 Litres' },
          { label: 'Front Tyres', value: '16.9 / 28' },
          { label: 'Rear Tyres', value: '7.50 / 16' }
        ]
      },
      {
        category: 'Dimensions & Performance',
        items: [
          { label: 'Length', value: '8135 mm' },
          { label: 'Width', value: '2050 mm' },
          { label: 'Height', value: '3355 mm' },
          { label: 'Working Capacity', value: 'Wheat: 2 – 2.5 Acres/hr | Paddy: 1.9 – 2 Acres/hr' },
          { label: 'Crop Compatibility', value: 'Wheat, Paddy and other grains' }
        ]
      }
    ],
    highlights: [
      'Ashok Leyland H4CTCRN 4-cylinder 75 HP water-cooled engine',
      '2740 mm / 3040 mm cutting width with hydraulic height from 100 to 700 mm',
      '600 × 890 mm drum with 8 rasp bars and 535–1210 RPM range',
      '4 Straw Walkers with 17,640 sq cm cleaning area and 24.5 cu.ft grain tank',
      'Heavy-duty tyres: Front 16.9/28 and Rear 7.50/16'
    ],
    inStock: true,
    featured: true
  },
  {
    id: 'kartar-4000-maize',
    name: 'KARTAR 4000 MAIZE',
    category: 'combine',
    subCategory: 'Specialized Maize & Multi-Crop',
    tagline: 'Ashok Leyland 133 HP 6-cylinder diesel engine with 5 to 7 row hydraulic snapping maize header.',
    description: 'KARTAR 4000 MAIZE is purpose-built for high-speed corn harvesting. Driven by an Ashok Leyland 6-cylinder water-cooled 133 HP diesel engine with 4 Forward + 1 Reverse transmission, it features a 5 to 7 row hydraulically adjustable maize header (row spacing 460–610 mm), 610 × 1260 mm threshing drum (8 rasp bars), built-in air compressor, crystal headlights, and electrical cut-off system.',
    image: kartarMaizeImg,
    specs: {
      enginePower: '133 HP @ 2200 RPM (Ashok Leyland 6-Cylinder Diesel)',
      cuttingWidth: '5 to 7 Rows Maize Header (Row Spacing: 460 mm – 610 mm)',
      grainTankOrOutput: '1.5 – 2 Acres/hr (Approx) High Corn Throughput',
      fuelConsumption: '8.0 – 9.5 Litres / Hour',
      transmission: '4 Forward + 1 Reverse (2WD Standard / 4WD Optional)',
      groundClearance: '460 mm High Ground Clearance',
      suitableCrops: ['Maize (Corn)', 'Soybean', 'Wheat', 'Sunflower'],
      warranty: '2 Years Manufacturer Warranty'
    },
    fullSpecs: [
      {
        category: 'Engine & Transmission',
        items: [
          { label: 'Engine Make & Type', value: 'Ashok Leyland 6 Cylinder Water Cooled Diesel Engine' },
          { label: 'Engine Power', value: '133 HP @ 2200 RPM' },
          { label: 'Transmission', value: '4 Forward + 1 Reverse Transmission' },
          { label: 'Rear Drive', value: '2WD Standard / 4WD (Optional)' },
          { label: 'Brakes', value: 'Oil Immersed Brakes / Disc Brakes (Optional)' }
        ]
      },
      {
        category: 'Maize Header System',
        items: [
          { label: 'Number of Rows', value: '5 to 7 (Depends on row spacing)' },
          { label: 'Row Spacing', value: '460 mm – 610 mm' },
          { label: 'Cutting Height Adjustment', value: 'Hydraulically Adjustable' },
          { label: 'Minimum Cutting Height', value: '200 mm' },
          { label: 'Maximum Cutting Height', value: '800 mm' }
        ]
      },
      {
        category: 'Threshing & Performance',
        items: [
          { label: 'Drum Diameter', value: '610 mm' },
          { label: 'Drum Length', value: '1260 mm' },
          { label: 'Speed', value: '535 to 1210 RPM' },
          { label: 'No. of Rasp Bars', value: '8' },
          { label: 'Working Capacity', value: '1.5 – 2 Acres/hr (Approx)' },
          { label: 'Target Crop', value: 'Maize' }
        ]
      },
      {
        category: 'Special Features',
        items: [
          { label: 'Cutter Bar', value: 'Heavy Duty Cutter Bar' },
          { label: 'Compressor', value: 'Built-in Air Compressor' },
          { label: 'Electrical System', value: 'Electrical Cut-off System' },
          { label: 'Lighting', value: 'Crystal Head Lights' }
        ]
      }
    ],
    highlights: [
      'Ashok Leyland 6-cylinder 133 HP water-cooled diesel engine',
      'Hydraulically adjustable 5 to 7 row maize header (460–610 mm row spacing)',
      '610 × 1260 mm thresher drum (535–1210 RPM) with 8 rasp bars',
      'Built-in air compressor, electrical cut-off system & crystal head lights',
      'Oil immersed brakes with optional 4WD capability'
    ],
    inStock: true,
    featured: false
  },
  {
    id: 'kartar-36-mayuraa',
    name: 'KARTAR 36 Mayuraa',
    category: 'combine',
    subCategory: 'Rubber Track Combine Harvester',
    tagline: '76 PS Ashok Leyland H4CTIC3N water-cooled engine, full hydrostatic 2-lever control & forced air cleaning.',
    description: 'The KARTAR 36 Mayuraa is a dedicated rubber track combine harvester engineered for exceptional performance in wet paddy and waterlogged soil. Powered by an Ashok Leyland H4CTIC3N 4-cylinder water-cooled engine delivering 76 PS @ 2200 RPM, it features dual-lever independent hydrostatic control (0–10 km/hr), a 2185 mm hydraulic cutter bar, 650 × 1950 mm thresher drum with 6 spike bars (87 spikes), forced air mechanical cleaning, and a 1.30 m³ grain tank.',
    image: mayuraaImg,
    specs: {
      enginePower: '76 PS @ 2200 RPM (Ashok Leyland H4CTIC3N, 4 Cylinder)',
      cuttingWidth: '2185 mm (Hydraulically Adjustable)',
      grainTankOrOutput: '1.30 m³ Grain Tank (100 L Fuel Tank)',
      fuelConsumption: '5.8 – 7.0 Litres / Hour',
      transmission: 'Full Hydrostatic Control (2 Levers, 0–10 km/hr)',
      groundClearance: '380 mm Track Ground Clearance',
      suitableCrops: ['Paddy (Rice)', 'Soybean', 'Wetland Crops'],
      warranty: '2 Years Comprehensive Kartar Factory Warranty'
    },
    fullSpecs: [
      {
        category: 'Engine',
        items: [
          { label: 'Engine Model', value: 'Ashok Leyland H4CTIC3N' },
          { label: 'No. of Cylinders', value: '4 Cylinders' },
          { label: 'Engine Power', value: '76 PS @ 2200 RPM' },
          { label: 'Cooling System', value: 'Water Cooled System' }
        ]
      },
      {
        category: 'Cutting System & Reel',
        items: [
          { label: 'Cutter Bar Width', value: '2185 mm' },
          { label: 'Cutter Bar Height', value: 'Hydraulically Adjustable' },
          { label: 'Reel Height', value: 'Hydraulically Adjustable' }
        ]
      },
      {
        category: 'Threshing Drum & Concave',
        items: [
          { label: 'Drum Diameter', value: '650 mm' },
          { label: 'Drum Length', value: '1950 mm' },
          { label: 'Drum Speed', value: '700 – 750 RPM' },
          { label: 'No. of Spike Bars', value: '6 Spike Bars' },
          { label: 'No. of Spikes', value: '87 Spikes' },
          { label: 'Concave Overall (L × W)', value: '1470 × 1340 mm' }
        ]
      },
      {
        category: 'Cleaning & Transmission',
        items: [
          { label: 'Cleaning System', value: 'Forced Air Cleaning' },
          { label: 'Cleaning Adjustment', value: 'Mechanical' },
          { label: 'Transmission', value: 'Full Hydro Static Control' },
          { label: 'Transmission Control', value: 'Independently by two Levers' },
          { label: 'Operating Speed', value: '0 – 10 Km/hr' }
        ]
      },
      {
        category: 'Capacities & Dimensions',
        items: [
          { label: 'Grain Tank Capacity', value: '1.30 m³' },
          { label: 'Fuel Tank Capacity', value: '100 Litres' },
          { label: 'Hydraulic Tank Capacity', value: '34.5 Litres' },
          { label: 'Overall Length', value: '5060 mm' },
          { label: 'Overall Height', value: '2950 mm' },
          { label: 'Overall Width', value: '2470 mm' },
          { label: 'Gross Weight', value: '4390 Kgs (Approx)' }
        ]
      }
    ],
    highlights: [
      'Ashok Leyland H4CTIC3N 4-cylinder water cooled 76 PS engine',
      'Full hydrostatic dual-lever independent track crawler drive (0–10 km/hr)',
      'Hydraulically adjustable 2185 mm cutter bar and hydraulic reel height',
      'Heavy-duty 650 × 1950 mm drum (700–750 RPM) with 6 spike bars & 87 spikes',
      'Forced air cleaning with 1.30 m³ grain tank & 100 L fuel tank',
      'Compact footprint (5060 × 2470 × 2950 mm) weighing 4390 kg'
    ],
    inStock: true,
    featured: false
  },
  {
    id: 'kartar-3500-g',
    name: 'KARTAR 3500 (G)',
    category: 'combine',
    subCategory: 'Track Combine Harvester',
    tagline: 'Track combine harvester with Ashok Leyland ALU04WD 76 PS engine & 1.5–2 Acres/hr paddy capacity.',
    description: 'KARTAR 3500 (G) is a heavy-duty track combine harvester specially engineered for marshy conditions and water-submerged paddy fields. Powered by an Ashok Leyland ALU04WD 4-cylinder water-cooled engine (76 PS @ 2200 RPM), it features a 2300 mm hydraulically adjustable cutter bar (cutting height 35 mm to 610 mm), 4 straw walkers, 605 × 765 mm thresher drum (72 spikes), and 1.5 to 2 Acres/hr paddy harvesting output.',
    image: kartar3500gImg,
    specs: {
      enginePower: '76 PS @ 2200 RPM (Ashok Leyland ALU04WD, 4 Cylinder)',
      cuttingWidth: '2300 mm (Cutting Height: 35 mm – 610 mm)',
      grainTankOrOutput: 'Paddy 1.5 – 2 Acres/hr | 1.5 m³ Grain Tank',
      fuelConsumption: '6.0 – 7.5 Litres / Hour',
      transmission: 'Hydrostatic Track Drive',
      groundClearance: '380 mm High Track Clearance',
      suitableCrops: ['Paddy (Rice)', 'Soybean', 'Wetland Wheat'],
      warranty: '2 Years Manufacturer Warranty'
    },
    fullSpecs: [
      {
        category: 'Engine',
        items: [
          { label: 'Engine Model', value: 'Ashok Leyland ALU04WD' },
          { label: 'Engine Power', value: '76 PS @ 2200 RPM' },
          { label: 'No. of Cylinders', value: '4 Cylinder' },
          { label: 'Cooling System', value: 'Water Cooled System' }
        ]
      },
      {
        category: 'Cutter Bar',
        items: [
          { label: 'Cutter Bar Width', value: '2300 mm' },
          { label: 'Height Adjustment', value: 'Hydraulically' },
          { label: 'Minimum Cutting Height', value: '50 mm - 35 mm' },
          { label: 'Maximum Cutting Height', value: '610 mm' }
        ]
      },
      {
        category: 'Working Capacity & Tanks',
        items: [
          { label: 'Working Capacity (Paddy)', value: '1.5 – 2 Acres/hr (Approx)' },
          { label: 'Grain Tank Capacity', value: '1.5 m³' },
          { label: 'Fuel Tank Capacity', value: '110 Litres' },
          { label: 'Hydraulic Tank Capacity', value: '35 Litres' }
        ]
      },
      {
        category: 'Thresher Drum & Separation',
        items: [
          { label: 'Diameter of Drum', value: '605 mm' },
          { label: 'Length of Drum', value: '765 mm' },
          { label: 'Speed of Drum', value: '600 – 950 RPM' },
          { label: 'Adjustment', value: 'Mechanically' },
          { label: 'No. of Straw Walkers', value: '4' },
          { label: 'No. of Spikes', value: '72' }
        ]
      }
    ],
    highlights: [
      'Ashok Leyland ALU04WD 4-cylinder 76 PS water cooled diesel engine',
      '2300 mm cutter bar with hydraulic adjustment from 35mm to 610mm',
      'High paddy harvesting output: 1.5 – 2 Acres/hour',
      '605 × 765 mm thresher drum (600–950 RPM) with 4 straw walkers & 72 spikes',
      '1.5 m³ grain tank with 110 L fuel tank and 35 L hydraulic tank'
    ],
    inStock: true,
    featured: false
  },
  {
    id: 'nv-back-tokri-nvt-multicrop-thresher',
    name: 'NV Back Tokri NVT MULTICROP THRESHER',
    category: 'thresher',
    subCategory: 'Multi-Crop Thresher with Elevator (New Vishwakarma Agri)',
    tagline: '4-Fan Separation System, 3-Pulley RPM Control, 5.5" Heavy Elevator & Only 2-Person Operation by NEW VISHWAKARMA AGRI.',
    description: 'The NV Back Tokri NVT MULTICROP THRESHER is a highly developed multi-crop thresher manufactured by NEW VISHWAKARMA AGRI. ENGG. WORKS, built to cover all requirements of modern farmers. Requiring only 2 persons to operate, it features an advanced 4-fan cleaning system (2 pull fans from jharna, 3rd filter fan, and 4th air cleaning fan) configured in pairs with independent RPM ratios, ensuring fan and filter speeds remain constant whether the tractor runs at 500 RPM or 800 RPM. Features 3 side pulleys to adjust drum rounds according to dry or wet crop conditions to minimize tractor diesel consumption, a 5.5-inch heavy katori elevator with up to 40 Quintal/hour trolley loading capacity, and drum size choices of 38", 42", 45", and 48" to match any tractor. Government subsidy is available in applicable states, and All-India delivery is offered at ~₹12/km.',
    image: nvBackThresherImg,
    specs: {
      enginePower: 'Tractor PTO Driven (Compatible with 25 HP – 75 HP Tractors)',
      cuttingWidth: 'Drum Sizes Available: 38", 42", 45", and 48" Models',
      grainTankOrOutput: 'Wheat 15 Q/hr | Maize 35 Q/hr | Chana 20 Q/hr | Elevator 40 Q/hr',
      fuelConsumption: 'Low Diesel Consumption (3-Pulley Dry/Wet Crop Optimization)',
      transmission: '3 Side Adjustable Pulleys + Dual-Pair Independent Fan Drive',
      groundClearance: 'Heavy-Duty Reinforced High-Axle Chassis with Trolley Tow Hook',
      suitableCrops: ['Wheat (Gehu)', 'Maize (Makka)', 'Soybean', 'Chana / Chole', 'Mustard (Sarso/Raira)', 'Moong (Mungi)', 'Moth', 'Guar (Gvar)', 'Bajra (Bajri)', 'Methi (Fenugreek)', 'Tuar', 'Coriander (Dhania)', 'Isabgol'],
      warranty: 'Official Factory Warranty by NEW VISHWAKARMA AGRI. ENGG. WORKS | Subsidy Approved'
    },
    fullSpecs: [
      {
        category: 'General & Manufacturer Information',
        items: [
          { label: 'Manufacturer', value: 'NEW VISHWAKARMA AGRI. ENGG. WORKS' },
          { label: 'Model Series', value: 'NVT MULTICROP THRESHER (Back Tokri Model)' },
          { label: 'Operating Manpower', value: 'Only 2 Persons Required to Operate' },
          { label: 'Government Subsidy', value: 'Subsidy Available in Applicable States' },
          { label: 'Pan-India Delivery', value: 'All India Delivery Available (~₹12 per km)' },
          { label: 'Tractor Compatibility', value: 'Works seamlessly on 500 RPM to 800 RPM Tractor PTO' }
        ]
      },
      {
        category: '4-Fan Separation & Cleaning Technology',
        items: [
          { label: 'Total Fan Count', value: '4 High-Efficiency Fans' },
          { label: 'Fan Distribution', value: 'Divided into 2 Pairs with Independent RPM Ratios' },
          { label: 'Pull Fans (Fan 1 & 2)', value: '2 Fans pull crop directly from the Jharna' },
          { label: 'Filter Fan (Fan 3)', value: 'Filters and screens crop thoroughly' },
          { label: 'Air Cleaning Fan (Fan 4)', value: 'High-velocity air blower to clean dust and chaff' },
          { label: 'Constant Speed Benefit', value: 'Slow tractor speeds do not drop cleaning and filter fan performance' }
        ]
      },
      {
        category: 'Thresher Drum & 3-Pulley Speed Adjustment',
        items: [
          { label: 'Available Drum Sizes', value: '38 Inch, 42 Inch, 45 Inch, and 48 Inch' },
          { label: 'Side Pulley Mechanism', value: '3 Pulleys fitted on side for quick round adjustments' },
          { label: 'Crop Condition Tuning', value: 'Easily configured for Dry or Wet crop conditions' },
          { label: 'Fuel Saving Technology', value: 'Optimized RPM reduces tractor diesel consumption significantly' }
        ]
      },
      {
        category: 'Elevator (Aliwator) Automatic Trolley Loading',
        items: [
          { label: 'Elevator Type', value: 'Automatic Elevator (Aliwator) Direct-to-Trolley Loading' },
          { label: 'Katori Specification', value: '5.5 Inch Heavy-Duty Premium Katori' },
          { label: 'Elevator Carrying Capacity', value: 'Up to 40 Quintals / Hour' },
          { label: 'Discharge Convenience', value: 'Eliminates manual bagging; direct tractor trolley loading' }
        ]
      },
      {
        category: 'Tested Hourly Output & Crop Capabilities',
        items: [
          { label: 'Maize (Makka)', value: 'Up to 35 Quintals / Hour' },
          { label: 'Chana / Chole (Chickpea)', value: 'Up to 20 Quintals / Hour' },
          { label: 'Wheat (Gehu)', value: 'Up to 15 Quintals / Hour' },
          { label: 'Soybean', value: '8 to 15 Quintals / Hour' },
          { label: 'Mustard / Sarso / Raira', value: '8 to 12 Bori / Hour' },
          { label: 'Methi (Fenugreek)', value: '8 to 12 Quintals / Hour' },
          { label: 'Moth', value: '8 to 10 Quintals / Hour' },
          { label: 'Moong (Mungi)', value: 'Up to 8 Quintals / Hour' },
          { label: 'Other Supported Crops', value: 'Guar (Gvar), Bajra (Bajri), Tuar, Dhania (Coriander), Isabgol' }
        ]
      }
    ],
    highlights: [
      'Manufactured by NEW VISHWAKARMA AGRI. ENGG. WORKS with state subsidy eligibility',
      'Requires only 2 operators for high-speed continuous threshing',
      '4-Fan cleaning system (2 pull fans from jharna + 1 filter fan + 1 air cleaning fan)',
      'Dual-pair fan speed engineering keeps filter & cleaning fans running at constant RPM regardless of tractor speed (500–800 RPM)',
      '3-pulley side adjustment for dry/wet crop situations to minimize tractor diesel consumption',
      '5.5-inch heavy katori elevator (Aliwator) loads up to 40 Quintal/hr directly into trolleys',
      'Available in 38", 42", 45", and 48" drum sizes to suit all tractor sizes',
      'All India delivery available at approx ₹12 per km'
    ],
    inStock: true,
    featured: true
  },
  {
    id: 'nv-side-tokri-nvt-cutter-tokri-thresher',
    name: 'NV Side Tokri NVT CUTTER TOKRI THRESHER',
    category: 'thresher',
    subCategory: 'Side Tokri Cutter Power Thresher (NVT / New Vishwakarma)',
    tagline: 'Newly Launched 6-Fan Spindle Drive System, Paddy & Wet Groundnut Capability with Rapid Tappa Grid Adjustment.',
    description: 'The NV Side Tokri NVT CUTTER TOKRI THRESHER is a newly launched, high-demand power thresher manufactured by NVT (NEW VISHWAKARMA THRESHER / NEW VISHWAKARMA AGRI. ENGG. WORKS). Highly intuitive and easy to control, it requires only 2 persons to operate while providing the rare specialization of threshing Paddy (Dhan) and Wet Groundnut (Moongfali) with maximum recovery and purity. It features a high-performance 6-Fan separation system with fan speeds calibrated precisely on the spindle shaft, high-grade drum blades and long bolts for spotlessly clean output, effortless grid line changeover by simply opening the tappa and loosening the bolts, and standard multi-crop sieves included with optional crop-specific custom sieves on demand.',
    image: nvSideThresherImg,
    specs: {
      enginePower: 'Tractor PTO Driven (35 HP – 75 HP Tractors)',
      cuttingWidth: 'Side Tokri Cutter Drum with Heavy-Duty Feeding Chute',
      grainTankOrOutput: 'Paddy, Wet Groundnut, Wheat, Soybean, Mustard, Gram & Maize',
      fuelConsumption: 'Spindle-Shaft Low-Drag Fuel Efficient Design',
      transmission: 'Precision Spindle Shaft with High-Grade Bearings',
      groundClearance: 'Heavy Reinforced Wide-Track Axle with Sturdy Tow Frame',
      suitableCrops: ['Paddy (Dhan)', 'Wet Groundnut (Moongfali)', 'Soybean', 'Wheat (Gehu)', 'Maize (Makka)', 'Chana / Chole', 'Mustard / Sarso', 'Moong', 'Moth', 'Guar', 'Bajra', 'Tuar'],
      warranty: 'Official Factory Warranty by NVT (New Vishwakarma Thresher)'
    },
    fullSpecs: [
      {
        category: 'General & Manufacturer Details',
        items: [
          { label: 'Manufacturer', value: 'NVT (NEW VISHWAKARMA THRESHER / AGRI. ENGG. WORKS)' },
          { label: 'Model Name', value: 'NV Side Tokri NVT CUTTER TOKRI THRESHER' },
          { label: 'Operational Control', value: 'Exceptionally Easy to Control; Requires Only 2 Persons' },
          { label: 'Specialized Capabilities', value: 'Specially Engineered for Paddy (Dhan) & Wet Groundnut (Moongfali)' },
          { label: 'Crop Versatility', value: 'Multi-crop compatible across all Kharif & Rabi pulses and grains' }
        ]
      },
      {
        category: '6-Fan Separation & Cleaning Architecture',
        items: [
          { label: 'Total Fan Assembly', value: '6 High-Power Blowers & Suction Fans' },
          { label: 'Drive Mechanism', value: 'Fan Speed is Synchronized and Set Directly on Spindle Shaft' },
          { label: 'Grain Purity', value: 'Multi-stage dust, chaff and straw extraction for 100% clean grain' },
          { label: 'Air Flow Stability', value: 'Balanced spindle rotation prevents grain throwing or choking' }
        ]
      },
      {
        category: 'Drum System, Blades & Grid Line Adjustment',
        items: [
          { label: 'Drum Internal Fittings', value: 'Heavy-Duty Reversible Blades with Hardened Long Bolts' },
          { label: 'Cleaning Purity', value: 'Blades & long bolts deliver unbroken, polished, clean grain output' },
          { label: 'Grid Line Replacement', value: 'Easy adjustment by opening the Tappa and loosening bolts only' },
          { label: 'Maintenance Speed', value: 'Fast turnaround when switching between different crops' }
        ]
      },
      {
        category: 'Sieves (Jaali) & Customization Options',
        items: [
          { label: 'Included Sieves', value: 'Standard multi-crop sieves provided with machine' },
          { label: 'Custom Sieve Ordering', value: 'Crop-specific customized sieves available on demand (extra charge)' },
          { label: 'Sieve Locking System', value: 'Anti-vibration quick lock mechanism' }
        ]
      }
    ],
    highlights: [
      'Newly launched power thresher by NVT (New Vishwakarma Thresher) with high farmer acclaim',
      'Requires only 2 persons to operate with intuitive, easy controls',
      'Rare specialization: Can thresh Paddy (Dhan) and Wet Groundnut (Moongfali) smoothly',
      '6 high-efficiency fans with speeds calibrated on the central spindle shaft',
      'Heavy drum blades and long bolts ensure pristine, undamaged, pure grain separation',
      'Easy grid line changes: Simply open the tappa and loosen the bolts',
      'Standard multi-crop sieves included; custom single-crop sieves available on special order',
      'Pan-India availability with manufacturer backing and support'
    ],
    inStock: true,
    featured: true
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'service-sales',
    title: 'New Machinery Sales & Demonstration',
    iconName: 'Tractor',
    shortDesc: 'Official dealership sales of Combine & Sugarcane harvesters with on-farm live demo sessions.',
    fullDesc: 'We provide end-to-end guidance to help you select the exact machinery tailored to your land topography, soil type, and cropping patterns in Maharashtra & Karnataka. Get transparent pricing, official manufacturer warranty, and free pre-delivery inspection.',
    benefits: [
      'Free on-field machine demonstration before purchase',
      'Custom crop configuration (Paddy, Soybean, Wheat, or Sugarcane)',
      'Government approval certificates for all models',
      'Transparent on-road & ex-dealership quotation'
    ],
    turnaroundTime: 'Immediate Delivery from Stock'
  },
  {
    id: 'service-doorstep-maintenance',
    title: 'On-Field Mobile Service Vans',
    iconName: 'Wrench',
    shortDesc: 'Rapid 24/7 breakdown assistance during critical peak harvest seasons directly at your farm.',
    fullDesc: 'During harvesting, every hour lost costs money. Our dedicated mobile service fleet operates out of Dharashiv and Vijapur, stocked with emergency spares, hydraulic diagnostic gear, and certified service engineers who reach your field fast.',
    benefits: [
      'Dedicated emergency helpline active 24/7 during harvest season',
      'Factory-trained mechanics with specialized diagnostic tools',
      'Mobile hydraulic hose crimping and welding on site',
      'Scheduled preventive maintenance packages (300h, 600h, 1200h)'
    ],
    turnaroundTime: 'Under 2-4 Hours in Covered Districts'
  },
  {
    id: 'service-spare-parts',
    title: '100% Genuine Spare Parts Depot',
    iconName: 'Cog',
    shortDesc: 'Massive stock of genuine blades, belts, filters, bearings, cutter bars, and hydraulic pumps.',
    fullDesc: 'We maintain over 3,500+ active SKU parts at our central Dharashiv warehouse and Vijapur regional hub. Never risk counterfeit parts that wear down prematurely or void your manufacturer warranty.',
    benefits: [
      '100% Original OEM parts with warranty guarantee',
      'Next-day bus/courier delivery to remote talukas',
      'Special discounted seasonal overhaul kits (pre-season)',
      'Digital parts lookup and WhatsApp ordering assistance'
    ],
    turnaroundTime: 'Over-the-counter or Same-Day Dispatch'
  },
  {
    id: 'service-financing-subsidy',
    title: 'Bank Loan & Government Subsidy Assistance',
    iconName: 'Banknote',
    shortDesc: 'Tie-ups with SBI, HDFC, Mahabank, Karnataka Bank, and state agriculture subsidy schemes (SMAM / MahaDBT).',
    fullDesc: 'Buying a harvester is a major capital investment. Our in-house documentation desk handles your loan application from paperwork to disbursement, assisting you in unlocking government capital subsidies (up to 40-50% for eligible farmer categories).',
    benefits: [
      'Low down-payment financing options with harvest-linked repayment cycles',
      'MahaDBT (Maharashtra) & Krishi Yantra (Karnataka) subsidy portal filing',
      'Fast sanction through partner nationalised and regional rural banks',
      'Complete documentation support (7/12 extract, 8A, quotation, bills)'
    ],
    turnaroundTime: 'Loan Approval in 5-7 Working Days'
  },
  {
    id: 'service-refurbish-exchange',
    title: 'Machine Exchange & Certified Used Harvesters',
    iconName: 'RefreshCw',
    shortDesc: 'Upgrade your old machine or purchase thoroughly inspected, certified pre-owned harvesters.',
    fullDesc: 'Looking to upgrade your existing 3-year-old combine to a new 110HP track model? We provide fair valuation for your old harvester and offer certified pre-owned machines that have passed our strict 65-point inspection.',
    benefits: [
      'Transparent valuation based on engine health and wear testing',
      'Certified pre-owned units with 6-month dealer warranty',
      'Complete mechanical refurbishing and fresh paint treatment',
      'Easy handover and ownership transfer documentation'
    ],
    turnaroundTime: 'Instant Valuation within 24 Hours'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't-1',
    farmerName: 'Balasaheb Shinde',
    location: 'Kallam, Dist. Dharashiv',
    state: 'Maharashtra',
    cropType: 'Soybean & Gram (180 Acres Custom Hiring)',
    machinePurchased: 'Kartar 4000 Multicrop Combine Harvester',
    quote: 'I purchased the Kartar 4000 Multicrop last year from Pratishtha Agro Sales Dharashiv. During the peak soybean harvest when rain clouds were gathering, the Ashok Leyland engine worked 18 hours daily without a single hiccup. Their mobile service team visited once at midnight just to check the hydraulic line pressure. Outstanding support from an official Kartar dealer!',
    rating: 5,
    year: 'Customer since 2023',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 't-2',
    farmerName: 'Basavaraj Patil',
    location: 'Indi Taluka, Dist. Vijapur',
    state: 'Karnataka',
    cropType: 'Sugarcane & Wheat (250 Acres)',
    machinePurchased: 'Kartar Sugarcane Harvester Solution',
    quote: 'Sugarcane labor shortage was our biggest headache every crushing season in Vijapur. Pratishtha Agro Sales helped us get bank financing within 6 days and delivered the Kartar harvester right to our field with full operator training. The trash extraction is so clean that the local sugar mill gave us top grade recovery rates.',
    rating: 5,
    year: 'Customer since 2022',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 't-3',
    farmerName: 'Sambhaji Gaikwad',
    location: 'Tuljapur, Dist. Dharashiv',
    state: 'Maharashtra',
    cropType: 'Paddy & Wheat Farming Group',
    machinePurchased: 'Kartar 360 TAF Track Combine Harvester',
    quote: 'In our wet black soil near the reservoir backwaters, ordinary wheel machines would get bogged down. The Kartar 360 TAF rubber tracks floated over the mud like a boat. Grain breakage was below 0.5%. Pratishtha Agro Sales is the most trusted Kartar dealer in Marathwada.',
    rating: 5,
    year: 'Customer since 2021',
    photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 't-4',
    farmerName: 'Mallikarjun Biradar',
    location: 'Sindagi, Dist. Vijapur',
    state: 'Karnataka',
    cropType: 'Multi-Crop Custom Hiring Contractor',
    machinePurchased: 'Kartar 4000 DLX AC Cabin Multicrop Harvester',
    quote: 'In two harvest seasons, my Kartar 4000 DLX AC machine has paid for itself through custom hiring contracts across Vijapur, Bagalkot, and Solapur border areas. Operating in the AC cabin during 42°C April heat kept my driver fresh, and genuine Kartar parts at their Vijapur showroom gave me 100% peace of mind.',
    rating: 5,
    year: 'Customer since 2024',
    photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80'
  }
];

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    type: 'Head Office',
    city: 'Dharashiv (Osmanabad)',
    state: 'Maharashtra',
    address: 'Plot No. B-4, M.I.D.C., Near Dr. Babasaheb Ambedkar Marathwada University Sub-Campus',
    landmark: 'MIDC Industrial Area, Osmanabad (Dharashiv) - 413501, Maharashtra',
    phoneNumbers: ['+91 86980 15972', '+91 89990 24800', '+91 92701 03636'],
    email: 'pratishthaagro@rediffmail.com',
    timings: 'Monday to Saturday: 8:30 AM – 7:30 PM (24/7 on-call during harvest season)',
    serviceRadius: 'Dharashiv, Solapur, Latur, Beed, Nanded, Ahmednagar, Parbhani, Kolhapur',
    coordinates: {
      lat: 18.2314925,
      lng: 76.0425663
    },
    mapEmbedQuery: 'Pratishtha+Agro+Sales+MIDC+Osmanabad',
    googleMapsUrl: 'https://maps.app.goo.gl/11YsVvr6sThrtnNE8'
  },
  {
    type: 'Regional Office',
    city: 'Vijapur (Bijapur)',
    state: 'Karnataka',
    address: 'Honmute Complex, Shop No. 04, Bagalkot Road Bypass, Hubli Road',
    landmark: 'Near New Ring Road Junction, Vijayapura (Bijapur) - 586102, Karnataka',
    phoneNumbers: ['+91 86980 15972', '+91 89990 24800', '+91 98450 67890'],
    email: 'pratishthaagro@rediffmail.com',
    timings: 'Monday to Saturday: 8:30 AM – 7:30 PM (24/7 on-call during harvest season)',
    serviceRadius: 'Vijapur, Bagalkot, Belagavi, Kalaburagi, Raichur, Yadgir, Koppal',
    coordinates: {
      lat: 16.8302,
      lng: 75.7100
    },
    mapEmbedQuery: 'Vijayapura+Karnataka+Honmute+Complex',
    googleMapsUrl: 'https://maps.google.com/?q=Vijayapura+Karnataka+Honmute+Complex'
  }
];

export const SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/p/Pratishtha-Agro-Sales-Dharashiv-61575475910374/',
  youtube: 'https://youtube.com/@pratishthaagrosales5563?si=4cjeUA295eQ5eo68',
  instagram: 'https://www.instagram.com/pratishtha_agro_sales/',
  whatsapp: 'https://wa.me/918999024800?text=Namaskar%20Pratishtha%20Agro%20Sales%2C%20I%20would%20like%20to%20get%20more%20information%20regarding%20Kartar%20Harvesters.',
  email: 'pratishthaagro@rediffmail.com'
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'Kartar 4000 Multicrop Harvesting Golden Wheat at Sunset',
    category: 'field-work',
    imageUrl: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=1000&q=80',
    location: 'Tuljapur, Dharashiv (MH)',
    description: 'High-speed wheat harvesting with Ashok Leyland 101 HP engine & rapid grain tank discharge in 85 seconds.',
    date: 'March 2025'
  },
  {
    id: 'g-2',
    title: 'Kartar Sugarcane Harvester in 60-Tonne Yield Plot',
    category: 'field-work',
    imageUrl: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=1000&q=80',
    location: 'Indi, Vijapur (KA)',
    description: 'Continuous billet cutting and direct tractor trolley loading in Co 86032 cane variety.',
    date: 'January 2025'
  },
  {
    id: 'g-3',
    title: 'Festive Delivery to Farmer Family at Dharashiv Head Office',
    category: 'delivery',
    imageUrl: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=1000&q=80',
    location: 'Dharashiv Head Office Yard (MH)',
    description: 'Traditional Pooja and key handover ceremony for a brand new Kartar 4000 DLX AC Cabin.',
    date: 'October 2024'
  },
  {
    id: 'g-4',
    title: 'Kartar 360 TAF Rubber Track Navigating Heavy Wetland Paddy',
    category: 'field-work',
    imageUrl: 'https://images.unsplash.com/photo-1595838729592-747d70425712?auto=format&fit=crop&w=1000&q=80',
    location: 'Sindhanur, Raichur (KA)',
    description: 'Paddy harvesting in 6-inch wet standing water with zero track bogging.',
    date: 'November 2024'
  },
  {
    id: 'g-5',
    title: 'Mobile Service Van Performing On-Field Inspection',
    category: 'service',
    imageUrl: 'https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&w=1000&q=80',
    location: 'Kallam, Dharashiv (MH)',
    description: 'Our mobile certified technicians performing scheduled pre-season inspection for Kartar Combine owners.',
    date: 'September 2024'
  },
  {
    id: 'g-6',
    title: 'Spacious Genuine Kartar Spare Parts Depot at Vijapur Hub',
    category: 'machinery',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
    location: 'Vijapur Regional Depot (KA)',
    description: 'Over 3,500+ genuine OEM Kartar belts, bearings, cutter bars, and hydraulic spares in stock.',
    date: 'December 2024'
  },
  {
    id: 'g-7',
    title: 'Kartar Operator Training Workshop for 45 Rural Youths',
    category: 'service',
    imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=80',
    location: 'Pratishtha Training Ground, Dharashiv',
    description: 'Practical training session on Kartar combine electronics, grain loss tuning, and field safety.',
    date: 'August 2024'
  },
  {
    id: 'g-8',
    title: 'Kartar Combine Fleet Ready for Mega Season Dispatch',
    category: 'machinery',
    imageUrl: 'https://images.unsplash.com/photo-1530267981375-f0de937f5f13?auto=format&fit=crop&w=1000&q=80',
    location: 'Central Stockyard, Dharashiv',
    description: 'Brand new Kartar 4000, 360 TAF, and 3500 combines pre-inspected and ready for dispatch.',
    date: 'January 2025'
  }
];

export const GALLERY_VIDEOS: GalleryVideo[] = [
  {
    id: 'v-1',
    title: 'Kartar Harvester Field Demo & Grain Separation in Action',
    youtubeId: '6ZV5FIvmfN0',
    url: 'https://youtu.be/6ZV5FIvmfN0?si=BxHuwGSv3sabAwXA',
    category: 'harvester',
    description: 'High performance harvesting demonstration showing zero grain loss and high throughput cutting.'
  },
  {
    id: 'v-2',
    title: 'Kartar Combine Harvester Field Harvesting & Performance',
    youtubeId: 'zd6__i9y6Y0',
    url: 'https://youtu.be/zd6__i9y6Y0?si=TT0hZ9teX_LfC-GM',
    category: 'field-demo',
    description: 'Live field review of Kartar harvester delivering rapid acreage coverage in Maharashtra & Karnataka.'
  },
  {
    id: 'v-3',
    title: 'Kartar Sugarcane & Multicrop Harvester Field Operation',
    youtubeId: 'hrrKYxwvHTU',
    url: 'https://youtu.be/hrrKYxwvHTU?si=3EUV1TJv9piuTDdb',
    category: 'sugarcane',
    description: 'Heavy duty cutting, continuous billet conveying, and direct trolley loading in high-yield cane fields.'
  },
  {
    id: 'v-4',
    title: 'Kartar 4000 Multicrop Harvester In-Field Review & Farmer Experience',
    youtubeId: 'HOb7mxrF8Aw',
    url: 'https://youtu.be/HOb7mxrF8Aw?si=3tLdOJMKSCiCRA51',
    category: 'harvester',
    description: 'Farmers experience power, low diesel consumption, and clean grain separation with Kartar 4000.'
  },
  {
    id: 'v-5',
    title: 'Kartar Combine Delivery & Customer Handover Walkthrough',
    youtubeId: '_gj8yIqiEqI',
    url: 'https://youtu.be/_gj8yIqiEqI?si=TVtjexP7Qaljlkwd',
    category: 'delivery',
    description: 'Pratishtha Agro Sales delivery celebration, machine inspection, and operator orientation.'
  },
  {
    id: 'v-6',
    title: 'Kartar Harvester Working in Tough Field Topography',
    youtubeId: 'ypM6zaTmDZw',
    url: 'https://youtu.be/ypM6zaTmDZw?si=LpbE717psStFXdp2',
    category: 'field-demo',
    description: 'Smooth maneuvering, high ground clearance, and steady traction across uneven soil.'
  },
  {
    id: 'v-7',
    title: 'NV Multi-Crop Thresher / Harvester Machine Walkaround & Features',
    youtubeId: 'HfXPLsUeGAM',
    url: 'https://youtu.be/HfXPLsUeGAM?si=MCO9VxBU-Ocr4E8B',
    category: 'thresher',
    description: 'Detailed overview of 4-fan / 6-fan separation system, heavy elevator, and robust chassis design.'
  },
  {
    id: 'v-8',
    title: 'Kartar Combine Harvester Working at High Speed',
    youtubeId: 'D_NeBrE4XzY',
    url: 'https://youtu.be/D_NeBrE4XzY?si=YUuR8vHqAfSAFNaV',
    category: 'harvester',
    description: 'Continuous harvesting and unloading performance with Ashok Leyland engine power.'
  },
  {
    id: 'v-9',
    title: 'Sugarcane Harvester Billet Chopping & Field Efficiency',
    youtubeId: 'hT9LGH45vPs',
    url: 'https://youtu.be/hT9LGH45vPs?si=-OK6KDYOn18-5iy8',
    category: 'sugarcane',
    description: 'Billet harvester cutting sugar cane with clean base cutting and automated extractor cleaning.'
  },
  {
    id: 'v-10',
    title: 'Multi-Crop Threshing Demonstration & Grain Purity Test',
    youtubeId: '5FHKzfmWSR0',
    url: 'https://youtu.be/5FHKzfmWSR0?si=St-1emwg7Tf3gt-L',
    category: 'thresher',
    description: 'Spotless grain output with 2-person operation and quick screen adjustment.'
  },
  {
    id: 'v-11',
    title: 'Kartar Harvester Operations & Farmer Testimonials',
    youtubeId: 'UPYpee_j5cU',
    url: 'https://youtu.be/_xSQ6jTGVsB4Ejtk',
    category: 'field-demo',
    description: 'Real feedback from machine owners and operators on service support and seasonal earnings.'
  },
  {
    id: 'v-12',
    title: 'Field Live Action: Multi-Crop Harvesting & Fast Unloading',
    youtubeId: '1yOuddFGECw',
    url: 'https://youtu.be/1yOuddFGECw?si=v5ocfe-LgJ93FBDL',
    category: 'harvester',
    description: 'Rapid harvesting of Soyabean, Wheat, Gram, and Paddy with quick turnaround.'
  },
  {
    id: 'v-13',
    title: 'Kartar Agricultural Machinery Field Demonstration & Review',
    youtubeId: 'JaqCxA1mE_A',
    url: 'https://youtu.be/JaqCxA1mE_A?si=iXF19pTlHry1IRTK',
    category: 'field-demo',
    description: 'Experience precision engineering, cutting-edge hydraulic mechanisms, and official Pratishtha Agro support.'
  }
];

export const MAHARASHTRA_DISTRICTS = [
  'Dharashiv (Osmanabad)',
  'Solapur',
  'Latur',
  'Beed',
  'Nanded',
  'Kolhapur',
  'Sangli',
  'Satara',
  'Pune',
  'Ahmednagar',
  'Parbhani',
  'Jalna',
  'Chhatrapati Sambhajinagar (Aurangabad)',
  'Yavatmal',
  'Washim',
  'Other Maharashtra District'
];

export const KARNATAKA_DISTRICTS = [
  'Vijapur (Vijayapura)',
  'Bagalkot',
  'Belagavi (Belgaum)',
  'Kalaburagi (Gulbarga)',
  'Raichur',
  'Yadgir',
  'Koppal',
  'Gadag',
  'Dharwad',
  'Haveri',
  'Ballari (Bellary)',
  'Bidar',
  'Other Karnataka District'
];
