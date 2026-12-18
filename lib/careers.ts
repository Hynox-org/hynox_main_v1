import roleDetails from './career-details.json'

const entries = [
  { title: 'Graphic Design & Video Editing Intern', focus: 'Create posters, social media assets and high-quality video content.', fullTime: false, location: 'Hybrid', compensation: 'Performance-based' },
  { title: 'Business Development Executive (Internship)', focus: 'Identify business opportunities, generate B2B leads and gain hands-on experience in tech sales.', fullTime: false, location: 'Hybrid', compensation: 'Performance-based' },
  { title: 'Lead Generation Executive', focus: 'Identify and qualify prospects, build targeted B2B contact lists and initiate outbound communication.', fullTime: true, location: 'Hybrid', compensation: 'Competitive Salary + Performance Incentives' },
  { title: 'Content Creator', focus: 'Produce visual, video and written content for brand campaigns, social media and client marketing.', fullTime: true, location: 'Hybrid', compensation: 'Competitive Salary' },
  { title: 'Digital Marketing Executive', focus: 'Plan multi-channel digital campaigns and optimize paid advertising across Meta and Google.', fullTime: true, location: 'Hybrid', compensation: 'Competitive Salary + Performance Incentives' },
  { title: 'Business Development Executive (BDE)', focus: 'Build client relationships, identify B2B opportunities and drive revenue growth.', fullTime: true, location: 'Hybrid', compensation: 'Competitive Salary + Performance Incentives' },
  { title: 'Presenter (Male & Female)', focus: 'Present social media reels and product walkthroughs as the on-screen face and voice of Hynox and its brand partners.', fullTime: true, location: 'On-site / Hybrid', compensation: 'Competitive Salary' },
]

export const roles = entries.map((role, index) => ({ ...role, slug: role.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), ...roleDetails[index] }))
