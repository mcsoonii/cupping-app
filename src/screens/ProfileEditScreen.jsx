import { useState } from 'react';
import { profileOptions, setupOptions } from '../data/mockData.js';

const customValue = 'Add custom';

const defaultPreferences = {
  grinderBrand: 'Comandante',
  grinderModel: 'C40',
  burrType: 'Conical',
  waterType: 'Bottled',
  waterBrandRecipe: 'Evian',
  coffeeDose: 10.5,
  waterAmount: 150,
  waterTemperature: 93,
  cupCount: 5,
  cupMaterial: 'Ceramic',
  cupVolume: 200,
};

function ChipSelect({ label, value, options, onChange, allowCustom = true }) {
  const normalizedOptions = [...new Set(options.filter(Boolean))];
  const isCustom = value && !normalizedOptions.includes(value);
  const [customOpen, setCustomOpen] = useState(Boolean(isCustom));

  return (
    <div className="profile-choice">
      <div className="profile-choice-head">
        <span>{label}</span>
        {value && <em>{value}</em>}
      </div>
      <div className="h-scroll compact">
        {normalizedOptions.map((option) => (
          <button key={option} className={value === option ? 'selected' : ''} type="button" onClick={() => {
            setCustomOpen(false);
            onChange(option);
          }}>
            {option}
          </button>
        ))}
        {allowCustom && (
          <button className={customOpen || isCustom ? 'selected amber' : ''} type="button" onClick={() => setCustomOpen(true)}>
            {customValue}
          </button>
        )}
      </div>
      {allowCustom && customOpen && (
        <input value={isCustom ? value : ''} onChange={(event) => onChange(event.target.value)} placeholder={`Custom ${label.toLowerCase()}`} />
      )}
    </div>
  );
}

function TextField({ label, value, error, onChange }) {
  return (
    <label className={`setup-field ${error ? 'field-error' : ''}`}>
      <span>{label}</span>
      <div>
        <input value={value ?? ''} aria-invalid={Boolean(error)} onChange={(event) => onChange(event.target.value)} />
      </div>
      {error && <small>{error}</small>}
    </label>
  );
}

function StepperField({ label, value, unit, min = 0, max = 999, step = 1, presets = [], onChange }) {
  const numeric = Number(value) || 0;
  const update = (next) => onChange(parseFloat(Math.min(max, Math.max(min, next)).toFixed(step < 1 ? 2 : 0)));

  return (
    <div className="setup-picker">
      <div className="setup-stepper">
        <span>{label}</span>
        <div>
          <button type="button" onClick={() => update(numeric - step)}>-</button>
          <strong>{value || 0}{unit && <em>{unit}</em>}</strong>
          <button type="button" onClick={() => update(numeric + step)}>+</button>
        </div>
      </div>
      {presets.length > 0 && (
        <div className="h-scroll compact">
          {presets.map((preset) => (
            <button key={preset} className={String(value) === String(preset) ? 'selected' : ''} type="button" onClick={() => onChange(preset)}>
              {preset}{unit}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="setup-section">
      <div className="section-label">{title}</div>
      <div className="panel no-margin">{children}</div>
    </section>
  );
}

export function ProfileEditScreen({ currentUser, saveStatus, onSave }) {
  const [form, setForm] = useState(() => ({
    displayName: currentUser.displayName || '',
    country: currentUser.country || 'United States',
    regionCity: currentUser.regionCity || '',
    genderIdentity: currentUser.genderIdentity || 'Prefer not to say',
    ageBand: currentUser.ageBand || 'Prefer not to say',
    language: currentUser.language || 'English',
    role: currentUser.role || 'Enthusiast',
    experienceLevel: currentUser.experienceLevel || '1-3 years',
    certification: currentUser.certification || 'None',
    setupPreferences: {
      ...defaultPreferences,
      ...(currentUser.setupPreferences || {}),
    },
  }));
  const [fieldErrors, setFieldErrors] = useState({});
  const regionOptions = profileOptions.regionsByCountry[form.country] || [];
  const grinderModels = setupOptions.grinderModelsByBrand?.[form.setupPreferences.grinderBrand] || Object.values(setupOptions.grinderModelsByBrand || {}).flat();

  function updateProfile(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => {
      if (!current[field]) return current;
      const { [field]: _removed, ...rest } = current;
      return rest;
    });
  }

  function updatePreference(field, value) {
    setForm((current) => ({
      ...current,
      setupPreferences: {
        ...current.setupPreferences,
        [field]: value,
      },
    }));
  }

  function submit(event) {
    event.preventDefault();
    if (!form.displayName.trim()) {
      setFieldErrors({ displayName: 'Display name is required.' });
      return;
    }

    onSave({
      ...form,
      displayName: form.displayName.trim(),
    });
  }

  return (
    <form className="scroll-page padded" onSubmit={submit}>
      {saveStatus && <div className={`profile-save-status ${saveStatus.startsWith('Could not') ? 'error' : ''}`}>{saveStatus}</div>}

      <Section title="Profile">
        <TextField label="Display name" value={form.displayName} error={fieldErrors.displayName} onChange={(value) => updateProfile('displayName', value)} />
        <ChipSelect label="Country" value={form.country} options={profileOptions.countries} onChange={(value) => {
          updateProfile('country', value);
          updateProfile('regionCity', '');
        }} />
        <ChipSelect label="Region / city" value={form.regionCity} options={regionOptions} onChange={(value) => updateProfile('regionCity', value)} />
        <ChipSelect label="Gender" value={form.genderIdentity} options={profileOptions.genderIdentities} onChange={(value) => updateProfile('genderIdentity', value)} />
        <ChipSelect label="Age band" value={form.ageBand} options={profileOptions.ageBands} onChange={(value) => updateProfile('ageBand', value)} />
        <ChipSelect label="Language" value={form.language} options={profileOptions.languages} allowCustom={false} onChange={(value) => updateProfile('language', value)} />
        <ChipSelect label="Role" value={form.role} options={profileOptions.roles} onChange={(value) => updateProfile('role', value)} />
        <ChipSelect label="Experience" value={form.experienceLevel} options={profileOptions.experienceLevels} onChange={(value) => updateProfile('experienceLevel', value)} />
        <ChipSelect label="Training" value={form.certification} options={profileOptions.certifications} onChange={(value) => updateProfile('certification', value)} />
      </Section>

      <Section title="Setup preferences">
        <ChipSelect label="Grinder brand" value={form.setupPreferences.grinderBrand} options={setupOptions.grinderBrands} onChange={(value) => {
          updatePreference('grinderBrand', value);
          updatePreference('grinderModel', '');
        }} />
        <ChipSelect label="Grinder model" value={form.setupPreferences.grinderModel} options={grinderModels} onChange={(value) => updatePreference('grinderModel', value)} />
        <ChipSelect label="Burr type" value={form.setupPreferences.burrType} options={setupOptions.burrTypes} allowCustom={false} onChange={(value) => updatePreference('burrType', value)} />
        <ChipSelect label="Water type" value={form.setupPreferences.waterType} options={setupOptions.waterTypes} allowCustom={false} onChange={(value) => updatePreference('waterType', value)} />
        <ChipSelect label="Water recipe" value={form.setupPreferences.waterBrandRecipe} options={setupOptions.waterRecipes} onChange={(value) => updatePreference('waterBrandRecipe', value)} />
        <StepperField label="Coffee dose" value={form.setupPreferences.coffeeDose} unit="g" min={5} max={20} step={0.5} presets={setupOptions.dosePresets} onChange={(value) => updatePreference('coffeeDose', value)} />
        <StepperField label="Water amount" value={form.setupPreferences.waterAmount} unit="ml" min={50} max={300} step={5} presets={setupOptions.waterAmountPresets} onChange={(value) => updatePreference('waterAmount', value)} />
        <StepperField label="Water temp" value={form.setupPreferences.waterTemperature} unit=" C" min={80} max={100} step={1} presets={setupOptions.waterTemperaturePresets} onChange={(value) => updatePreference('waterTemperature', value)} />
        <ChipSelect label="Cup count" value={form.setupPreferences.cupCount} options={setupOptions.cupCountOptions} allowCustom={false} onChange={(value) => updatePreference('cupCount', value)} />
        <ChipSelect label="Cup material" value={form.setupPreferences.cupMaterial} options={setupOptions.cupMaterials} allowCustom={false} onChange={(value) => updatePreference('cupMaterial', value)} />
        <StepperField label="Cup volume" value={form.setupPreferences.cupVolume} unit="ml" min={100} max={300} step={10} presets={setupOptions.cupVolumes} onChange={(value) => updatePreference('cupVolume', value)} />
      </Section>

      <button className="primary-action full" type="submit">Save Profile</button>
    </form>
  );
}
