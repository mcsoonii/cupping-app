import { SETUP_LEVEL_CONFIG } from './setupLevelConfig.js';

function isBlank(value) {
  return String(value ?? '').trim().length === 0;
}

function isUnknown(value) {
  return ["i don't know", 'unknown'].includes(String(value ?? '').trim().toLowerCase());
}

function isValidEmail(value) {
  const email = String(value ?? '').trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return emailPattern.test(email);
}

function positiveNumber(value) {
  if (isBlank(value)) return false;
  const number = Number(value);
  return Number.isFinite(number) && number > 0;
}

function optionalPositiveNumber(value) {
  return isBlank(value) || positiveNumber(value);
}

function inRange(value, min, max) {
  if (isBlank(value)) return false;
  const number = Number(value);
  return Number.isFinite(number) && number >= min && number <= max;
}

function valueAtPath(source, path) {
  return path.split('.').reduce((value, key) => value?.[key], source);
}

function errorKeyFor(path) {
  return path.split('.').at(-1);
}

function setupLevelConfig(level = 'standard') {
  return SETUP_LEVEL_CONFIG[level] || SETUP_LEVEL_CONFIG.standard;
}

export function getSetupRequiredFields(level = 'standard') {
  return setupLevelConfig(level).requiredFields;
}

export function validateSignup(form) {
  const fieldErrors = {};

  if (isBlank(form.emailOrPhone)) {
    fieldErrors.emailOrPhone = 'Email is required.';
  } else if (!isValidEmail(form.emailOrPhone)) {
    fieldErrors.emailOrPhone = 'Use a valid email.';
  }

  if (isBlank(form.password)) {
    fieldErrors.password = 'Password is required.';
  } else if (form.password.length < 8) {
    fieldErrors.password = 'Use at least 8 characters.';
  }

  return fieldErrors;
}

export function validateLogin(form) {
  const fieldErrors = {};

  if (isBlank(form.emailOrPhone)) {
    fieldErrors.emailOrPhone = 'Email is required.';
  } else if (!isValidEmail(form.emailOrPhone)) {
    fieldErrors.emailOrPhone = 'Use a valid email.';
  }

  if (isBlank(form.password)) {
    fieldErrors.password = 'Password is required.';
  }

  return fieldErrors;
}

export function validateProfile(form) {
  const fieldErrors = {};

  if (isBlank(form.displayName)) {
    fieldErrors.displayName = 'Display name is required.';
  }

  if (isBlank(form.country)) {
    fieldErrors.country = 'Country is required.';
  }

  return fieldErrors;
}

export function validateInvite(input, classes, currentUser) {
  const normalized = String(input ?? '').trim().toUpperCase();

  if (!normalized) {
    return { fieldError: 'Enter an invite code or link.' };
  }

  const match = classes.find((cls) => normalized.includes(cls.inviteCode));

  if (!match) {
    return { fieldError: 'Invite not found.' };
  }

  if (match.participants.includes(currentUser.id)) {
    return { match, alreadyJoined: true };
  }

  return { match };
}

export function validateSessionSetup(setup, level = 'standard') {
  const config = setupLevelConfig(level);
  const fieldErrors = {};
  const chemistry = setup.waterChemistry || {};
  const timing = setup.timing || {};
  const requiredFields = new Set(config.requiredFields);
  const unknownAllowedFields = new Set(config.unknownAllowedFields);

  function allowsUnknown(field) {
    return unknownAllowedFields.has(field);
  }

  function isMissing(field) {
    const value = valueAtPath(setup, field);
    return isBlank(value) || (isUnknown(value) && !allowsUnknown(field));
  }

  function requireField(field, message = 'Required.') {
    if (!requiredFields.has(field)) return;
    if (isMissing(field)) fieldErrors[errorKeyFor(field)] = message;
  }

  if (requiredFields.has('grinderBrandOrModel') && isMissing('grinderBrand') && isMissing('grinderModel')) {
    fieldErrors.grinderBrand = 'Brand or model required.';
    fieldErrors.grinderModel = 'Brand or model required.';
  }

  requireField('grinderBrand');
  requireField('grinderModel');
  requireField('burrType');
  requireField('grindSetting');
  if (requiredFields.has('waterType') && isMissing('waterType')) fieldErrors.waterType = 'Select water type.';
  requireField('waterBrandRecipe');
  if (requiredFields.has('coffeeDose') && !positiveNumber(setup.coffeeDose)) fieldErrors.coffeeDose = 'Enter a positive dose.';
  if (requiredFields.has('waterAmount') && !positiveNumber(setup.waterAmount)) fieldErrors.waterAmount = 'Enter positive water amount.';
  if (requiredFields.has('cupCount') && !positiveNumber(setup.cupCount)) fieldErrors.cupCount = 'Enter at least 1 cup.';
  if (requiredFields.has('waterTemperature') && !allowsUnknown('waterTemperature') && !inRange(setup.waterTemperature, 80, 100)) fieldErrors.waterTemperature = 'Use 80-100 C.';
  requireField('cupMaterial');
  if (requiredFields.has('cupVolume') && !positiveNumber(setup.cupVolume)) fieldErrors.cupVolume = 'Enter a positive value.';
  if (requiredFields.has('roomTemperature') && !positiveNumber(setup.roomTemperature)) fieldErrors.roomTemperature = 'Enter a positive value.';
  if (requiredFields.has('roomHumidity') && !positiveNumber(setup.roomHumidity)) fieldErrors.roomHumidity = 'Enter a positive value.';

  if (requiredFields.has('waterChemistry.tds') ? !positiveNumber(chemistry.tds) : !optionalPositiveNumber(chemistry.tds)) fieldErrors.tds = 'Use a positive value.';
  if (requiredFields.has('waterChemistry.hardness') ? !positiveNumber(chemistry.hardness) : !optionalPositiveNumber(chemistry.hardness)) fieldErrors.hardness = 'Use a positive value.';
  if (requiredFields.has('waterChemistry.alkalinity') ? !positiveNumber(chemistry.alkalinity) : !optionalPositiveNumber(chemistry.alkalinity)) fieldErrors.alkalinity = 'Use a positive value.';

  if (!requiredFields.has('waterTemperature') && !isBlank(setup.waterTemperature) && !isUnknown(setup.waterTemperature) && !inRange(setup.waterTemperature, 80, 100)) {
    fieldErrors.waterTemperature = 'Use 80-100 C.';
  }

  if (!isBlank(timing.breakTime) && isBlank(timing.pourStartTime)) {
    fieldErrors.pourStartTime = 'Add pour start first.';
  }

  if (!isBlank(timing.firstTastingTime) && isBlank(timing.breakTime)) {
    fieldErrors.breakTime = 'Add break time first.';
  }

  return fieldErrors;
}

export function hasErrors(fieldErrors) {
  return Object.keys(fieldErrors).length > 0;
}
