import { servicePages } from './servicePages.js'

export const serviceOptions = [
  ...servicePages.map((p) => p.name),
  'Family Counselling & Coaching',
  'Combo Package',
  'Vastu Course / Certification',
  'Other',
]

export const propertyTypes = ['Flat', 'Bungalow / Row house', 'Office / Shop', 'Factory / Industrial', 'Plot', 'Not applicable']

export const modeOptions = ['Site visit', 'Online (video call)', 'Not sure yet']

export const timeOptions = ['Morning', 'Afternoon', 'Evening', 'Any time']
