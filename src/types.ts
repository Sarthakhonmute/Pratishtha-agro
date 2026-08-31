export interface MachineSpecificationGroup {
  category: string;
  items: { label: string; value: string }[];
}

export interface MachineProduct {
  id: string;
  name: string;
  category: 'combine' | 'sugarcane' | 'thresher';
  subCategory: string; // 'Wheel Type' | 'Track Type' | 'Multi-Crop' | 'Heavy Duty' | 'Multi-Crop Thresher'
  tagline: string;
  description: string;
  image: string;
  specs: {
    enginePower: string;
    cuttingWidth: string;
    grainTankOrOutput: string;
    fuelConsumption: string;
    transmission: string;
    groundClearance: string;
    suitableCrops: string[];
    warranty: string;
  };
  fullSpecs?: MachineSpecificationGroup[];
  highlights: string[];
  inStock: boolean;
  featured?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  iconName: string;
  shortDesc: string;
  fullDesc: string;
  benefits: string[];
  turnaroundTime: string;
}

export interface Testimonial {
  id: string;
  farmerName: string;
  location: string;
  state: 'Maharashtra' | 'Karnataka';
  cropType: string;
  machinePurchased: string;
  quote: string;
  rating: number;
  year: string;
  photoUrl: string;
}

export interface OfficeLocation {
  type: 'Head Office' | 'Regional Office';
  city: string;
  state: string;
  address: string;
  landmark: string;
  phoneNumbers: string[];
  email: string;
  timings: string;
  serviceRadius: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  mapEmbedQuery: string;
  googleMapsUrl?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'field-work' | 'delivery' | 'service' | 'machinery';
  imageUrl: string;
  location: string;
  description: string;
  date: string;
}

export interface GalleryVideo {
  id: string;
  title: string;
  youtubeId: string;
  url: string;
  category?: 'harvester' | 'sugarcane' | 'thresher' | 'field-demo' | 'delivery';
  description?: string;
}
