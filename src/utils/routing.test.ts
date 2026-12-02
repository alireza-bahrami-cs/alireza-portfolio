import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterProjects,
  getAlternateLanguagePath,
  parseRoute,
  stripBasePath,
  withBasePath,
} from './routing';
import { projects } from '../data/projects';

test('stripBasePath handles root and repository subpaths cleanly', () => {
  assert.equal(stripBasePath('/en/', '/'), '/en/');
  assert.equal(stripBasePath('/my-portfolio/en/', '/my-portfolio/'), '/en/');
  assert.equal(stripBasePath('/my-portfolio', '/my-portfolio/'), '/');
  assert.equal(stripBasePath('/my-portfolio/cv/fa/', '/my-portfolio'), '/cv/fa/');
});

test('parseRoute resolves Persian, English, CV, and Project routes', () => {
  assert.deepEqual(parseRoute('/', '/'), { kind: 'home', locale: 'fa' });
  assert.deepEqual(parseRoute('/en/', '/'), { kind: 'home', locale: 'en' });
  assert.deepEqual(parseRoute('/cv/fa/', '/'), { kind: 'cv', locale: 'fa' });
  assert.deepEqual(parseRoute('/cv/en/', '/'), { kind: 'cv', locale: 'en' });
  assert.deepEqual(parseRoute('/projects/student-task-rest-api/', '/'), {
    kind: 'project',
    locale: 'fa',
    slug: 'student-task-rest-api',
  });
  assert.deepEqual(parseRoute('/repo/en/projects/student-task-rest-api/', '/repo/'), {
    kind: 'project',
    locale: 'en',
    slug: 'student-task-rest-api',
  });
});

test('getAlternateLanguagePath preserves equivalent page and section hash across languages', () => {
  assert.equal(
    getAlternateLanguagePath({ kind: 'home', locale: 'fa' }, 'en', '/', '#projects'),
    '/en/#projects',
  );
  assert.equal(
    getAlternateLanguagePath({ kind: 'cv', locale: 'en' }, 'fa', '/my-repo/'),
    '/my-repo/cv/fa/',
  );
  assert.equal(
    getAlternateLanguagePath(
      { kind: 'project', locale: 'fa', slug: 'student-task-rest-api' },
      'en',
      '/',
    ),
    '/en/projects/student-task-rest-api/',
  );
});

test('withBasePath handles root and repo base paths without double slashes', () => {
  assert.equal(withBasePath('/cv/en/', '/'), '/cv/en/');
  assert.equal(withBasePath('/cv/en/', '/portfolio/'), '/portfolio/cv/en/');
});

test('filterProjects filters accurately by category and keyword query', () => {
  assert.equal(filterProjects(projects, 'All').length, projects.length);
  const networking = filterProjects(projects, 'Networking');
  assert.equal(networking.length, 1);
  assert.equal(networking[0].slug, 'network-subnetting-study-workbench');

  const other = filterProjects(projects, 'Other');
  assert.equal(other.length, 0);

  const searchExpress = filterProjects(projects, 'All', 'express', 'en');
  assert.equal(searchExpress.length, 1);
  assert.equal(searchExpress[0].slug, 'student-task-rest-api');
});
