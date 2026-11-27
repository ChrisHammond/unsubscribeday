import test from 'node:test';
import assert from 'node:assert/strict';
import { blackFriday, nextObservance } from '../src/lib/dates.mjs';
import { createQueries, decide } from '../src/lib/tools.mjs';

test('Black Friday follows the fourth Thursday in November', () => {
  for (let year = 2000; year <= 2100; year++) {
    const day = blackFriday(year);
    assert.equal(day.getMonth(), 10);
    assert.equal(day.getDay(), 5);
    const thursdays = Array.from({ length: day.getDate() - 1 }, (_, i) => new Date(year, 10, i + 1)).filter((date) => date.getDay() === 4);
    assert.equal(thursdays.length, 4);
    assert.equal(day.getDate(), thursdays[3].getDate() + 1);
  }
});

test('observance uses local midnight and rolls over the following day', () => {
  assert.equal(nextObservance(new Date(2026, 10, 26, 23, 59)).today, false);
  assert.equal(nextObservance(new Date(2026, 10, 27)).today, true);
  assert.equal(nextObservance(new Date(2026, 10, 27, 23, 59)).today, true);
  assert.deepEqual(nextObservance(new Date(2026, 10, 28)), { date: new Date(2027, 10, 26), today: false });
});

test('search syntax is scoped to the provider with an address validated as one value', () => {
  assert.equal(createQueries('gmail', ' sender@example.com ')[2][1], 'from:sender@example.com');
  assert.equal(createQueries('gmail', 'sender@example.com is:read')[2][1], '');
  assert.match(createQueries('outlook', '', new Date(2026, 10, 27))[1][1], /01\/01\/2025\.\.12\/31\/2025/);
  assert.deepEqual(createQueries('proton-mail', 'sender@example.com'), [['Find mailing lists by keyword', 'unsubscribe']]);
});

test('decision prioritizes phishing and spam signals', () => {
  assert.equal(decide({ phishing: true, known: true, repeated: true, preference: true }), 'phishing');
  assert.equal(decide({ known: false, repeated: true }), 'spam');
  assert.equal(decide({ known: true, repeated: true, preference: true }), 'preferences');
  assert.equal(decide({ known: true, repeated: true }), 'block');
  assert.equal(decide({ known: true }), 'unsubscribe');
});
