// ⚠️ TODO চিহ্নিত জায়গাগুলো তোমার আসল তথ্য দিয়ে বদলাও।
// - liveUrl / githubUrl: null থাকলে button disabled দেখাবে (broken link হবে না)
// - image: public/images/ এ screenshot রাখার পর পথ দাও, যেমন '/images/skillbridge.png'
// - description/details/technologies: আমি অনুমান করে বানাইনি, নিজের project অনুযায়ী লেখো
export const projects = [
  {
    title: 'Smart Rent',
    description: 'A full-stack academic rental-management platform focused on secure property leases.',
    details:
      'Lead Developer & Architecture Designer (January 2026–Present). Conceptualized and engineered the Smart Rent System via GitHub. Designed database relationships and backend access controls, added automated verification and input sanitization, and used Git for version control and deployment coordination.',
    technologies: ['MySQL', 'Git', 'GitHub'],
    highlights: [
      'Designed structured database relationships and backend access controls.',
      'Added automated verification and input sanitization for web inputs.',
      'Used Git version control to track changes and coordinate deployment.',
    ],
    image: null, // TODO: '/images/smart-rent.png'
    liveUrl: null,
    githubUrl: null,
  },
  {
    title: 'Automated Packet-Level Network Security System',
    description: 'An independent research project for monitoring network traffic and flagging simulated anomalies.',
    details:
      'Deployed an isolated traffic-filtering setup using Wireshark to capture, log, and parse live packets, then configured Snort as a signature-based alert engine. Custom alert strings identified simulated network anomalies and reduced manual inspection delay by over 80%.',
    technologies: ['Wireshark', 'Snort (IDS)'],
    highlights: [
      'Captured, logged, and parsed live network packets in an isolated setup.',
      'Configured Snort signature alerts and custom strings for simulated anomalies.',
      'Reduced manual inspection delay by over 80% in simulations.',
    ],
    image: null,
    liveUrl: null,
    githubUrl: null,
  },
  {
    title: 'Smart Ferry Car Loading Monitoring System',
    description: 'TODO: Write 1-2 lines about this project.',
    details: 'TODO: Describe the problem, your solution and your role.',
    technologies: [], // TODO
    highlights: [],
    image: null, // TODO: '/images/ferry-monitoring.png'
    liveUrl: null,
    githubUrl: null,
  },
]