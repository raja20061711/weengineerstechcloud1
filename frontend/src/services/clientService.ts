export interface PublicClientItem {
  id: string;
  name: string;
  category: string;
  logoUrl?: string;
  websiteUrl?: string;
  order?: number;
}

export const DEFAULT_PUBLIC_CLIENTS: PublicClientItem[] = [
  {
    id: 'client-multipliers',
    name: 'MultipliersKraft',
    category: 'Enterprise Transformation',
    logoUrl: '',
    websiteUrl: 'https://multiplierskraft.com',
    order: 1,
  },
  {
    id: 'client-greenestep',
    name: 'GreeneStep',
    category: 'Intelligent ERP Systems',
    logoUrl: '',
    websiteUrl: 'https://greenestep.com',
    order: 2,
  },
  {
    id: 'client-journey',
    name: 'Journey Analytics',
    category: 'Customer 360 Cloud',
    logoUrl: '',
    websiteUrl: 'https://journeyanalytics.io',
    order: 3,
  },
  {
    id: 'client-agr',
    name: 'AGR Gold',
    category: 'Bullion & FinTech',
    logoUrl: '',
    websiteUrl: 'https://agrgold.com',
    order: 4,
  },
  {
    id: 'client-manohar',
    name: 'Manohar Jewellery',
    category: 'Luxury E-Commerce',
    logoUrl: '',
    websiteUrl: 'https://manoharjewellery.com',
    order: 5,
  },
  {
    id: 'client-ponmayil',
    name: 'Ponmayil Jewellery',
    category: 'Digital Business Solution',
    logoUrl: '',
    websiteUrl: 'https://ponmayiljewellery.com',
    order: 6,
  },
];

const STORAGE_KEY = 'wet_public_clients';

export const getActiveClientsList = (): PublicClientItem[] => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Failed to parse saved public clients from localStorage', e);
  }
  return DEFAULT_PUBLIC_CLIENTS;
};

export const savePublicClientsList = (clients: PublicClientItem[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clients));
    window.dispatchEvent(new Event('wet-clients-updated'));
  } catch (e) {
    console.warn('Failed to save public clients to localStorage', e);
  }
};

export const resetPublicClientsList = (): PublicClientItem[] => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new Event('wet-clients-updated'));
  } catch (e) {
    console.warn('Failed to reset public clients', e);
  }
  return DEFAULT_PUBLIC_CLIENTS;
};
