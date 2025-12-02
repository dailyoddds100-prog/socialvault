import { Account, AccountAge, AGE_PRICES, Country, Platform } from './types';

const FIRST_NAMES = ['James', 'Mary', 'Robert', 'Patricia', 'John', 'Jennifer', 'Michael', 'Linda', 'David', 'Elizabeth', 'William', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah', 'Charles', 'Karen'];
const LAST_NAMES = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];
const USERNAME_PREFIXES = ['cool', 'real', 'official', 'the', 'its', 'just', 'only', 'meta', 'social', 'cyber'];
const USERNAME_SUFFIXES = ['_xo', '99', 'official', '_vibe', '_hub', 'ify', 'zone', 'box', 'flow', 'wave'];

const PLATFORMS: Platform[] = ['Facebook', 'Instagram', 'TikTok', 'Snapchat', 'Discord'];
const AGES: AccountAge[] = ['3y', '5y', '7y', '10y'];
const COUNTRIES: Country[] = ['US', 'UK', 'CA', 'AU', 'DE'];

const getRandomItem = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const getRandomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

const generateName = (platform: Platform): string => {
  if (platform === 'Facebook') {
    return `${getRandomItem(FIRST_NAMES)} ${getRandomItem(LAST_NAMES)}`;
  } else {
    const base = getRandomItem(FIRST_NAMES).toLowerCase();
    const suffix = getRandomItem(USERNAME_SUFFIXES);
    const num = getRandomInt(10, 999);
    return `${base}${suffix}${num}`;
  }
};

export const generateAccounts = (count: number): Account[] => {
  return Array.from({ length: count }).map((_, i) => {
    const age = getRandomItem(AGES);
    const platform = getRandomItem(PLATFORMS);
    
    // Adjust logic: Older accounts are rarer
    let followers = 0;
    if (age === '3y') followers = getRandomInt(50, 500);
    if (age === '5y') followers = getRandomInt(200, 1500);
    if (age === '7y') followers = getRandomInt(1000, 5000);
    if (age === '10y') followers = getRandomInt(3000, 15000);

    // Remove followers for Discord
    if (platform === 'Discord' ) {
      followers = 0;
    }

    // Randomize avatar slightly based on ID to get consistent placeholders
    const avatarId = getRandomInt(1, 70);

    return {
      id: `acc_${i}_${Date.now()}`,
      platform,
      name: generateName(platform),
      age,
      country: getRandomItem(COUNTRIES),
      price: AGE_PRICES[age],
      followers,
      verified: Math.random() > 0.9, // 10% chance of being "verified" (fake/legacy verified)
      avatarUrl: `https://i.pravatar.cc/150?img=${avatarId}`,
    };
  });
};

export const MOCK_ACCOUNTS = generateAccounts(120); // Generate 120 mock accounts