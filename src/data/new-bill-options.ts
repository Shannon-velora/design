export const CATEGORIES = [
  'Rent',
  'Utilities',
  'Supplies',
  'Services',
  'Equipment',
  'Other',
];

export const TERMS = [
  'No terms (manual)',
  'Net 15',
  'Net 30',
  'Net 60',
  'Due on receipt',
];

export const RECURRING_NAMES = [
  'Monthly Operations',
  'Quarterly Rent',
  'Annual Subscription',
];

export const SCHEDULES = ['Weekly', 'Bi-Weekly', 'Monthly', 'Quarterly', 'Annually'];

export const SCHEDULE_DETAILS: Record<string, string[]> = {
  weekly: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  'bi-weekly': ['Every 2 weeks'],
  monthly: ['1st', '15th', 'Last day of month'],
  quarterly: ['Jan/Apr/Jul/Oct', 'Feb/May/Aug/Nov', 'Mar/Jun/Sep/Dec'],
  annually: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};

export const APPROVAL_WORKFLOWS = [
  'No approval Required',
  'Standard Approval',
  'Manager Approval',
];
