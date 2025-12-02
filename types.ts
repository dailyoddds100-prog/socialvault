export type Platform = 'Facebook' | 'Instagram' | 'TikTok' | 'Snapchat' | 'Discord';

export type AccountAge = '3y' | '5y' | '7y' | '10y';

export type Country = 'US' | 'UK' | 'CA' | 'AU' | 'DE';

export interface Account {
  id: string;
  platform: Platform;
  name: string; // Full name for FB, username for others
  age: AccountAge;
  country: Country;
  price: number;
  followers: number;
  verified: boolean;
  avatarUrl: string;
}

export interface FilterState {
  platform: Platform | 'All';
  age: AccountAge | 'All';
  country: Country | 'All';
}

export const COUNTRY_LABELS: Record<Country, string> = {
  US: 'United States',
  UK: 'United Kingdom',
  CA: 'Canada',
  AU: 'Australia',
  DE: 'Germany',
};

export const AGE_PRICES: Record<AccountAge, number> = {
  '3y': 5,
  '5y': 7,
  '7y': 10,
  '10y': 15,
};
