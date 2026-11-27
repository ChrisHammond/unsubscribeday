export const providers = [
  ['gmail','Gmail','G','#ffd167'],
  ['outlook','Microsoft Outlook','O','#81baff'],
  ['yahoo','Yahoo Mail','Y','#d6a4ff'],
  ['apple-mail','Apple Mail','A','#a5dfff'],
  ['icloud','iCloud Mail','iC','#a2d6ff'],
  ['aol','AOL Mail','AOL','#f5f5f0'],
  ['proton-mail','Proton Mail','P','#c0adff'],
  ['thunderbird','Thunderbird','T','#8ad5ff'],
] as const;

export const actions = [
  { path: 'unsubscribe', title: 'Unsubscribe', desc: 'For legitimate companies and newsletters you no longer want.' },
  { path: 'block-emails', title: 'Block a sender', desc: 'For a specific address you want out of your inbox.' },
  { path: 'report-spam', title: 'Report spam', desc: 'For unsolicited junk and suspicious bulk messages.' },
  { path: 'report-phishing', title: 'Report phishing', desc: 'For attempts to steal credentials, money, or personal information.' },
];
