import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { profile } from '../src/data/profile.ts';
import { coFoundedJobs, patents } from '../src/data/career.ts';

const src = join(import.meta.dirname, '..', 'src');

test('social links point to a profile, not a bare homepage', () => {
  for (const { url } of [profile.linkedin, profile.github]) {
    const { protocol, pathname } = new URL(url);
    assert.equal(protocol, 'https:');
    assert.notEqual(pathname, '/', `${url} is a homepage`);
  }
});

test('no file retypes contact facts that belong to the Profile', () => {
  // career.ts records where each job was, which is a different fact.
  const owners = new Set([join('data', 'profile.ts'), join('data', 'career.ts')]);
  const city = profile.location.split(',')[0];
  const facts = [profile.email, city, 'linkedin.com', 'github.com'];

  const copies = readdirSync(src, { recursive: true, encoding: 'utf8' })
    .filter((file) => /\.(astro|ts)$/.test(file) && !owners.has(file))
    .flatMap((file) => {
      const text = readFileSync(join(src, file), 'utf8').toLowerCase();
      return facts.filter((fact) => text.includes(fact.toLowerCase())).map((fact) => `${file}: ${fact}`);
    });

  assert.deepEqual(copies, [], 'read these from src/data/profile.ts instead');
});

test('patents and co-founded ventures come from their jobs', () => {
  assert.deepEqual(patents.map((p) => [p.job.slug, p.number, p.year]), [['datasonix', '5,960,460', '1999']]);
  assert.deepEqual(coFoundedJobs.map((j) => j.slug), ['rebit', 'benchmark', 'datasonix']);
});
