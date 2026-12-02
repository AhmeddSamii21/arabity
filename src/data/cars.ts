export type CarType = "economy" | "sedan" | "SUV" | "luxury";
export type Transmission = "automatic" | "manual";
export type Fuel = "petrol" | "diesel" | "hybrid";
export type City = "Cairo" | "Giza" | "Alexandria";

export interface Car {
  id: string;
  name: string;
  brand: string;
  year: number;
  type: CarType;
  seats: number;
  transmission: Transmission;
  fuel: Fuel;
  pricePerDay: number;
  city: City;
  rating: number;
  features: string[];
}

export const carTypeLabels: Record<CarType, string> = {
  economy: "اقتصادية",
  sedan: "سيدان",
  SUV: "SUV",
  luxury: "فاخرة",
};

export const transmissionLabels: Record<Transmission, string> = {
  automatic: "أوتوماتيك",
  manual: "مانيوال",
};

export const fuelLabels: Record<Fuel, string> = {
  petrol: "بنزين",
  diesel: "ديزل",
  hybrid: "هجين",
};

export const cityLabels: Record<City, string> = {
  Cairo: "القاهرة",
  Giza: "الجيزة",
  Alexandria: "الإسكندرية",
};

export const carTypes: CarType[] = ["economy", "sedan", "SUV", "luxury"];
export const cities: City[] = ["Cairo", "Giza", "Alexandria"];

export const cars: Car[] = [
  {
    id: "toyota-corolla",
    name: "Toyota Corolla",
    brand: "Toyota",
    year: 2024,
    type: "sedan",
    seats: 5,
    transmission: "automatic",
    fuel: "petrol",
    pricePerDay: 1800,
    city: "Cairo",
    rating: 4.8,
    features: [
      "مكيف هواء",
      "شاشة لمس",
      "كاميرا خلفية",
      "بلوتوث",
      "حساسات ركن",
      "مثبت سرعة",
    ],
  },
  {
    id: "hyundai-elantra",
    name: "Hyundai Elantra",
    brand: "Hyundai",
    year: 2024,
    type: "sedan",
    seats: 5,
    transmission: "automatic",
    fuel: "petrol",
    pricePerDay: 1700,
    city: "Cairo",
    rating: 4.7,
    features: [
      "مكيف هواء",
      "شاشة لمس",
      "كاميرا خلفية",
      "CarPlay",
      "حساسات ركن",
      "مثبت سرعة",
    ],
  },
  {
    id: "kia-cerato",
    name: "Kia Cerato",
    brand: "Kia",
    year: 2023,
    type: "sedan",
    seats: 5,
    transmission: "automatic",
    fuel: "petrol",
    pricePerDay: 1600,
    city: "Giza",
    rating: 4.6,
    features: [
      "مكيف هواء",
      "شاشة لمس",
      "كاميرا خلفية",
      "بلوتوث",
      "حساسات ركن",
      "عجلة قيادة متعددة الوظائف",
    ],
  },
  {
    id: "nissan-sunny",
    name: "Nissan Sunny",
    brand: "Nissan",
    year: 2023,
    type: "economy",
    seats: 5,
    transmission: "automatic",
    fuel: "petrol",
    pricePerDay: 1200,
    city: "Cairo",
    rating: 4.4,
    features: [
      "مكيف هواء",
      "شاشة لمس",
      "كاميرا خلفية",
      "بلوتوث",
      "USB",
      "اقتصادية في الوقود",
    ],
  },
  {
    id: "mg-5",
    name: "MG 5",
    brand: "MG",
    year: 2023,
    type: "sedan",
    seats: 5,
    transmission: "automatic",
    fuel: "petrol",
    pricePerDay: 1400,
    city: "Alexandria",
    rating: 4.5,
    features: [
      "مكيف هواء",
      "شاشة لمس",
      "كاميرا خلفية",
      "بلوتوث",
      "حساسات ركن",
      "فتحة سقف",
    ],
  },
  {
    id: "chery-tiggo",
    name: "Chery Tiggo",
    brand: "Chery",
    year: 2024,
    type: "SUV",
    seats: 5,
    transmission: "automatic",
    fuel: "petrol",
    pricePerDay: 1900,
    city: "Cairo",
    rating: 4.5,
    features: [
      "مكيف هواء",
      "شاشة لمس كبيرة",
      "كاميرا 360",
      "بلوتوث",
      "حساسات ركن",
      "فتحة سقف بانوراما",
    ],
  },
  {
    id: "hyundai-tucson",
    name: "Hyundai Tucson",
    brand: "Hyundai",
    year: 2024,
    type: "SUV",
    seats: 5,
    transmission: "automatic",
    fuel: "petrol",
    pricePerDay: 2600,
    city: "Giza",
    rating: 4.8,
    features: [
      "مكيف هواء",
      "شاشة لمس",
      "كاميرا خلفية",
      "CarPlay",
      "حساسات ركن",
      "فتحة سقف بانوراما",
      "مقاعد جلد",
    ],
  },
  {
    id: "kia-sportage",
    name: "Kia Sportage",
    brand: "Kia",
    year: 2024,
    type: "SUV",
    seats: 5,
    transmission: "automatic",
    fuel: "petrol",
    pricePerDay: 2500,
    city: "Alexandria",
    rating: 4.7,
    features: [
      "مكيف هواء",
      "شاشة لمس",
      "كاميرا خلفية",
      "Apple CarPlay",
      "حساسات ركن",
      "مقاعد جلد",
      "مثبت سرعة",
    ],
  },
  {
    id: "toyota-fortuner",
    name: "Toyota Fortuner",
    brand: "Toyota",
    year: 2023,
    type: "SUV",
    seats: 7,
    transmission: "automatic",
    fuel: "diesel",
    pricePerDay: 3500,
    city: "Cairo",
    rating: 4.9,
    features: [
      "مكيف هواء",
      "شاشة لمس",
      "كاميرا خلفية",
      "بلوتوث",
      "حساسات ركن",
      "7 مقاعد",
      "نظام دفع رباعي",
    ],
  },
  {
    id: "mercedes-c180",
    name: "Mercedes C180",
    brand: "Mercedes-Benz",
    year: 2023,
    type: "luxury",
    seats: 5,
    transmission: "automatic",
    fuel: "petrol",
    pricePerDay: 4500,
    city: "Cairo",
    rating: 4.9,
    features: [
      "مكيف هواء",
      "شاشة لمس",
      "كاميرا خلفية",
      "مقاعد جلد",
      "فتحة سقف بانوراما",
      "نظام صوتي فاخر",
      "إضاءة داخلية",
    ],
  },
  {
    id: "hyundai-creta",
    name: "Hyundai Creta",
    brand: "Hyundai",
    year: 2024,
    type: "SUV",
    seats: 5,
    transmission: "automatic",
    fuel: "petrol",
    pricePerDay: 2100,
    city: "Giza",
    rating: 4.6,
    features: [
      "مكيف هواء",
      "شاشة لمس",
      "كاميرا خلفية",
      "بلوتوث",
      "حساسات ركن",
      "مثبت سرعة",
    ],
  },
  {
    id: "kia-pegas",
    name: "Kia Pegas",
    brand: "Kia",
    year: 2023,
    type: "economy",
    seats: 5,
    transmission: "manual",
    fuel: "petrol",
    pricePerDay: 1100,
    city: "Alexandria",
    rating: 4.3,
    features: [
      "مكيف هواء",
      "شاشة لمس",
      "كاميرا خلفية",
      "بلوتوث",
      "USB",
      "اقتصادية في الوقود",
    ],
  },
];

export const featuredCars = cars.filter((car) =>
  ["toyota-corolla", "hyundai-tucson", "mercedes-c180", "kia-sportage"].includes(
    car.id,
  ),
);

export function getCarById(id: string | undefined): Car | undefined {
  return cars.find((car) => car.id === id);
}
