function isBlank(value) {
  return String(value ?? '').trim().length === 0;
}

function isValidContact(value) {
  const contact = String(value ?? '').trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneDigits = contact.replace(/\D/g, '');

  return emailPattern.test(contact) || phoneDigits.length >= 7;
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

export function validateSignup(form) {
  const fieldErrors = {};

  if (isBlank(form.emailOrPhone)) {
    fieldErrors.emailOrPhone = 'Email or phone is required.';
  } else if (!isValidContact(form.emailOrPhone)) {
    fieldErrors.emailOrPhone = 'Use a valid email or phone.';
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
    fieldErrors.emailOrPhone = 'Email or phone is required.';
  } else if (!isValidContact(form.emailOrPhone)) {
    fieldErrors.emailOrPhone = 'Use a valid email or phone.';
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

export function validateSessionSetup(setup) {
  const fieldErrors = {};
  const chemistry = setup.waterChemistry || {};
  const timing = setup.timing || {};

  if (isBlank(setup.grinderBrand) && isBlank(setup.grinderModel)) {
    fieldErrors.grinderBrand = 'Brand or model required.';
    fieldErrors.grinderModel = 'Brand or model required.';
  }

  if (isBlank(setup.grindSetting)) fieldErrors.grindSetting = 'Required.';
  if (isBlank(setup.waterType)) fieldErrors.waterType = 'Select water type.';
  if (!positiveNumber(setup.coffeeDose)) fieldErrors.coffeeDose = 'Enter a positive dose.';
  if (!positiveNumber(setup.waterAmount)) fieldErrors.waterAmount = 'Enter positive water amount.';
  if (!positiveNumber(setup.cupCount)) fieldErrors.cupCount = 'Enter at least 1 cup.';
  if (!inRange(setup.waterTemperature, 80, 100)) fieldErrors.waterTemperature = 'Use 80-100 C.';

  if (!optionalPositiveNumber(chemistry.tds)) fieldErrors.tds = 'Use a positive value.';
  if (!optionalPositiveNumber(chemistry.hardness)) fieldErrors.hardness = 'Use a positive value.';
  if (!optionalPositiveNumber(chemistry.alkalinity)) fieldErrors.alkalinity = 'Use a positive value.';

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
