import type { Fund, Tag } from './types';

export const VENDORS = [
  'ABC Agency',
  'Amazon',
  'Walmart',
  'Costco',
  'Office Depot',
  'USPS',
  'FedEx',
  'Staples',
  'Home Depot',
  'Best Buy',
  'Target',
  'Benny Blue',
  'ABC Fire Door',
  'Comcast/Xfinity',
  'City Water Utility',
];

export const ACCOUNTS = [
  '3000 - General Fund',
  '1000.1 - Register A',
  '1000.2 - Register B',
  '1000.3 - Register C',
  '1000.4 - Register D',
  '1000.5 - Register E',
  '1000.6 - Register F',
  '1000.7 - Register G',
];

export const FUNDS: Fund[] = [
  { id: 'f1', name: 'General Fund' },
  { id: 'f2', name: 'Building Fund' },
  { id: 'f3', name: 'Electrical Fund' },
  { id: 'f4', name: 'Business Fund' },
  { id: 'f5', name: 'Allocate Fund' },
  { id: 'f6', name: 'Equity' },
  { id: 'f7', name: 'Building' },
  { id: 'f8', name: 'Operations' },
  { id: 'f9', name: 'Business 2+' },
  { id: 'f10', name: 'Services' },
];

export const TAGS: Tag[] = [
  { id: 't1', name: '100 - Art for Youth' },
  { id: 't2', name: '101 - Community Project' },
  { id: 't3', name: '102 - City Hall' },
  { id: 't4', name: '103 - Missions' },
  { id: 't5', name: '104 - Worship' },
  { id: 't6', name: '105 - Music Therapy' },
  { id: 't7', name: '990 - Administrative' },
  { id: 't8', name: '102 - Summer Camp' },
  { id: 't9', name: '105 - Education' },
];
