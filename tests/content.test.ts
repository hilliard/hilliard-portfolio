import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { careerItems, featuredJobs, findJob } from '../src/data/career.ts';
import {
  certifications,
  certificationYears,
  featuredCertifications,
  findCertification,
} from '../src/data/certifications.ts';

const root = join(import.meta.dirname, '..');
const list = (dir: string) =>
  readdirSync(join(root, dir), { recursive: true, encoding: 'utf8' }).map((file) => file.replaceAll('\\', '/'));
const duplicates = (values: (string | undefined)[]) =>
  values.filter((value, i) => value && values.indexOf(value) !== i);

test('no certification is listed twice', () => {
  for (const key of ['id', 'slug', 'title', 'image', 'pdf'] as const) {
    assert.deepEqual(duplicates(certifications.map((cert) => cert[key])), [], `duplicate ${key}`);
  }
});

test('no job is listed twice', () => {
  for (const key of ['id', 'slug'] as const) {
    assert.deepEqual(duplicates(careerItems.map((job) => job[key])), [], `duplicate ${key}`);
  }
});

test('job years are written consistently and run forwards', () => {
  const written = careerItems.filter((job) => job.period && job.period !== '20+ Years');
  for (const { company, period } of written) {
    const years = period!.match(/^(\d{4})(?:–(\d{4}|Present))?$/);
    assert.ok(years, `${company}: ${period}`);
    const end = years[2] === 'Present' ? new Date().getFullYear() : Number(years[2] ?? years[1]);
    assert.ok(Number(years[1]) <= end && end <= new Date().getFullYear(), `${company}: ${period}`);
  }
});

test('every image and PDF exists, with matching upper and lower case', () => {
  const files = new Set(list('public').map((file) => `/${file}`));
  const used = [
    ...certifications.flatMap((cert) => [cert.image, cert.secondaryImage, cert.pdf]),
    ...careerItems.flatMap((job) => [job.image, job.heroImage, job.patent?.image]),
  ];
  assert.deepEqual(used.filter((file) => file && !files.has(file)), []);
});

test('every certification has a real completion date that is not in the future', () => {
  for (const { title, completed } of certifications) {
    const date = new Date(completed);
    assert.ok(!Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === completed, `${title}: ${completed}`);
    assert.ok(date.getTime() <= Date.now(), `${title} is dated in the future`);
  }
  assert.match(certificationYears, /^20\d\d(–20\d\d)?$/);
});

test('titles are written for people, not copied from file names', () => {
  const filenames = certifications.filter((cert) => /\.(html?|pdf|jpe?g|png)$/i.test(cert.title) || !/[A-Z ]/.test(cert.title));
  assert.deepEqual(filenames.map((cert) => cert.title), []);
});

test('no certification repeats its summary in the detail paragraphs', () => {
  const repeats = certifications.filter((cert) => cert.descriptions.includes(cert.summary));
  assert.deepEqual(repeats.map((cert) => cert.title), []);
});

test('featured entries exist, and previous/next wrap around', () => {
  assert.ok(featuredJobs.length > 0 && featuredCertifications.length > 0);
  const first = careerItems[0];
  const last = careerItems[careerItems.length - 1];
  assert.equal(findJob(first.slug)?.previous, last);
  assert.equal(findJob(last.slug)?.next, first);
  assert.equal(findJob('no-such-job'), undefined);
});

test('removed duplicates still resolve', () => {
  assert.equal(findCertification('learnmarkdown')?.entry.slug, 'learn-markdown');
  assert.equal(findCertification('intro-to-typescript')?.entry.slug, 'learn-typescript');
});

test('pages do not type counts or link to entries that do not exist', () => {
  const paths = new Set([...careerItems, ...certifications].map((entry) => entry.path));
  const problems = list('src')
    .filter((file) => file.endsWith('.astro'))
    .flatMap((file) => {
      const text = readFileSync(join(root, 'src', file), 'utf8');
      const counts = text.match(/\b\d+\+? (recent|cert|credential|milestone)\w*|\((19|49)\+?\)|last 2 years/gi) ?? [];
      const links = [...text.matchAll(/["'](\/(?:work|certifications)\/[\w-]+)["']/g)].map((match) => match[1]);
      return [...counts, ...links.filter((link) => !paths.has(link))].map((found) => `${file}: ${found}`);
    });
  assert.deepEqual(problems, []);
});
