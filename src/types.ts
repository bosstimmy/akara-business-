export interface AkaraVariant {
  id: string;
  name: string;
  description: string;
  price: number; // in Naira (₦)
  tags: string[];
  spiciness: 'None' | 'Mild' | 'Spicy' | 'Extra Hot';
  funFact: string;
  imageSeed: string; // for high-quality custom seeded visuals
}

export interface SideItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'bread' | 'dip' | 'drink' | 'traditional';
}

export interface BoxSize {
  id: string;
  name: string;
  capacity: string;
  basePrice: number;
  description: string;
  maxSides: number;
}

export interface AreaOption {
  name: string;
  deliveryFee: number;
}

export interface OrderDetails {
  name: string;
  phone: string;
  address: string;
  area: string;
  specialNotes: string;
  selectedBoxSize: string;
  akaraSelections: { [variantId: string]: number };
  sideSelections: { [sideId: string]: number };
  totalPrice: number;
}
