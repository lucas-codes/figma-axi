import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
test('dependency closure is development-only, exact, and has no install scripts', () => {
  const pkg = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8'));
  for (const key of ['dependencies', 'optionalDependencies', 'peerDependencies']) assert.equal(Object.hasOwn(pkg, key), false);
  assert.deepEqual(Object.keys(pkg.devDependencies).sort(), ['@figma/rest-api-spec', '@toon-format/toon', '@types/node', 'axi-axi', 'typescript']);
  for (const [name, version] of Object.entries(pkg.devDependencies) as [string, string][]) assert.match(version, /^\d+\.\d+\.\d+$/, name);
  const lock = JSON.parse(readFileSync(new URL('../../package-lock.json', import.meta.url), 'utf8'));
  for (const [name, value] of Object.entries(lock.packages) as [string, {hasInstallScript?: boolean}][]) assert.equal(!!value.hasInstallScript, false, name);
});
