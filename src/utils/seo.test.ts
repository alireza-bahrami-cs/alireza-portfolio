import test from 'node:test';
import assert from 'node:assert/strict';
import { getSeoForRoute } from './seo';

test('getSeoForRoute emits absolute production URLs and bilingual hreflang alternates', () => {
  const faHome = getSeoForRoute({ kind: 'home', locale: 'fa' }, 'https://example.github.io/site');
  assert.equal(faHome.lang, 'fa');
  assert.equal(faHome.dir, 'rtl');
  assert.equal(faHome.canonicalUrl, 'https://example.github.io/site/');
  assert.equal(faHome.alternates.faIr, 'https://example.github.io/site/');
  assert.equal(faHome.alternates.en, 'https://example.github.io/site/en/');
  assert.equal(faHome.canonicalUrl.includes('localhost'), false);

  const enCv = getSeoForRoute({ kind: 'cv', locale: 'en' }, 'https://example.github.io');
  assert.equal(enCv.lang, 'en');
  assert.equal(enCv.dir, 'ltr');
  assert.equal(enCv.canonicalUrl, 'https://example.github.io/cv/en/');
  assert.equal(enCv.alternates.faIr, 'https://example.github.io/cv/fa/');
  assert.equal((enCv.jsonLd as { '@type': string })['@type'], 'Person');
});

test('getSeoForRoute generates unique metadata for project detail routes', () => {
  const projSeo = getSeoForRoute(
    { kind: 'project', locale: 'en', slug: 'student-task-rest-api' },
    'https://example.github.io',
  );
  assert.match(projSeo.title, /Student Task Tracker REST API/);
  assert.equal(projSeo.canonicalUrl, 'https://example.github.io/en/projects/student-task-rest-api/');
  assert.equal((projSeo.jsonLd as { '@type': string })['@type'], 'CreativeWork');
});
