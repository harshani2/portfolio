// Edit this file whenever you want to update your portfolio.
export const profile = {
  name: 'Harshani Jayarathne',
  status: 'Currently working on a web app design',
  photo: 'images/profile.png',
  email: 'harshanijayarathne55@gmail.com',
  linkedin: 'https://www.linkedin.com/in/harshanijayarathne/',
  behance: 'https://www.behance.net/harshanijayarat',
}

export const categories = [
  { id: 'ux', label: 'UX Case Studies' },
  { id: 'business', label: 'Business Analysis' },
  { id: 'creative', label: 'Creative Gallery' },
]

// Add a new object for each project. Paths are relative to the public folder.
// Optional fields: cover, metric, metricLabel, prototypeUrl, pdf,
// sections: [{ heading: 'The challenge', text: 'Your case study text', image: 'images/research.png' }]
export const projects = [
  {
    id: 'digitized-credit', category: 'ux', title: 'Digitized Credit Management',
    description: 'Transforming a paper-based ledger of a wholesale shop into a user-centered web platform for efficient credit tracking and payment management.',
    cover: '', metric: '', metricLabel: '', prototypeUrl: '', sections: [],
  },
  {
    id: 'dialog', category: 'ux', title: 'Redesign of Dialog.lk',
    description: 'Reimagining the bill payment journey through usability analysis, improved user flows and interactive prototypes.',
    cover: '', prototypeUrl: '', sections: [],
  },
  {
    id: 'yaya', category: 'ux', title: 'Yaya Mobile Application',
    description: 'Designing an agriculture platform informed by user research, stakeholder requirements and journey mapping.',
    cover: '', prototypeUrl: '', sections: [],
  },
  {
    id: 'inventory', category: 'business', title: 'Blueprint for Smarter Inventory',
    description: 'An end-to-end SRS defining business processes, user requirements and system functionality for a retail stock management platform.',
    cover: '', pdf: '', sections: [],
  },
]

// Example: { id: 'poster', title: 'Poster design', image: 'images/poster.jpg', description: 'Visual exploration' }
export const gallery = []
