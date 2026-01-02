export interface ServiceItem {
  name: string;
  price: string;
  description?: string;
}

export interface ServiceCategory {
  title: string;
  image: string;
  items: ServiceItem[];
}

export interface Review {
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface ContentIdea {
  title: string;
  description: string;
  reason: string;
}

export interface BusinessBenefit {
  title: string;
  description: string;
}