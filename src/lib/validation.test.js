import assert from 'node:assert/strict';
import { getSetupRequiredFields, validateSessionSetup } from './validation.js';

const minimalSetup = {
  coffeeDose: 10,
  waterAmount: 150,
  cupCount: 5,
};

assert.deepEqual(getSetupRequiredFields('basic'), ['coffeeDose', 'waterAmount', 'cupCount']);
assert.deepEqual(getSetupRequiredFields('missing-level'), getSetupRequiredFields('standard'));

assert.deepEqual(validateSessionSetup(minimalSetup, 'basic'), {});

assert.equal(validateSessionSetup(minimalSetup, 'standard').grindSetting, 'Required.');
assert.equal(validateSessionSetup({
  ...minimalSetup,
  grinderBrand: "I don't know",
  grindSetting: "I don't know",
  waterType: "I don't know",
  waterTemperature: "I don't know",
}, 'basic').grindSetting, undefined);

assert.equal(validateSessionSetup({
  ...minimalSetup,
  grinderBrand: "I don't know",
  grindSetting: '8.5',
  waterType: 'Filtered',
  waterTemperature: 93,
}, 'standard').grinderBrand, 'Brand or model required.');

assert.equal(validateSessionSetup({
  ...minimalSetup,
  grinderBrand: 'Mahlkonig',
  grindSetting: '8.5',
  waterType: 'Filtered',
  waterTemperature: 93,
}, 'research').burrType, 'Required.');
