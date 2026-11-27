export function createQueries(provider, sender, now = new Date()) {
  const address = sender.trim();
  const validSender = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(address);
  const currentYear = now.getFullYear();
  const priorYear = currentYear - 1;
  if (provider === 'gmail') {
    return [
      ['Marketing email', '"unsubscribe" category:promotions'],
      ['Older promotional email', 'category:promotions older_than:1y'],
      ['Specific sender', validSender ? 'from:' + address : ''],
      ['Large email', 'larger:10M'],
      ['Unread mailing lists', 'is:unread "unsubscribe"'],
    ];
  }
  if (provider === 'outlook') {
    return [
      ['Marketing email', 'Body:unsubscribe'],
      ['Last calendar year’s promotions', 'Body:unsubscribe Received:01/01/' + priorYear + '..12/31/' + priorYear],
      ['Specific sender', validSender ? 'From:' + address : ''],
    ];
  }
  return [['Find mailing lists by keyword', 'unsubscribe']];
}

export function decide({ phishing, known, repeated, preference }) {
  if (phishing) return 'phishing';
  if (!known) return 'spam';
  if (preference) return 'preferences';
  if (repeated) return 'block';
  return 'unsubscribe';
}
