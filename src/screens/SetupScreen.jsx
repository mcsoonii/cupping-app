import { useState } from 'react';

const customValue = 'Add custom';

function Row({ label, value, unit }) {
  return (
    <div className="setup-row">
      <span>{label}</span>
      <strong>{value}{unit && <em>{unit}</em>}</strong>
    </div>
  );
}

function Field({ label, value, unit, error, onChange, inputMode = 'text' }) {
  return (
    <label className={`setup-field ${error ? 'field-error' : ''}`}>
      <span>{label}</span>
      <div>
        <input value={value ?? ''} inputMode={inputMode} aria-invalid={Boolean(error)} onChange={(event) => onChange(event.target.value)} />
        {unit && <em>{unit}</em>}
      </div>
      {error && <small>{error}</small>}
    </label>
  );
}

function ChipSelect({ label, value, options, featuredOptions = [], recentOptions = [], error, onChange, allowCustom = true }) {
  const normalizedOptions = [...new Set(options.filter(Boolean))];
  const featured = featuredOptions.filter((option) => normalizedOptions.includes(option));
  const recent = recentOptions.filter((option) => normalizedOptions.includes(option) && !featured.includes(option));
  const standard = normalizedOptions.filter((option) => !featured.includes(option) && !recent.includes(option));
  const isCustom = value && !normalizedOptions.includes(value);
  const [customOpen, setCustomOpen] = useState(Boolean(isCustom));

  return (
    <div className={`setup-picker ${error ? 'field-error' : ''}`}>
      <div className="setup-picker-head">
        <span>{label}</span>
        {value && <em>{value}</em>}
      </div>
      <div className="h-scroll compact">
        {featured.map((option) => (
          <button key={option} className={`featured ${value === option ? 'selected' : ''}`} type="button" onClick={() => {
            setCustomOpen(false);
            onChange(option);
          }}>
            {option}
          </button>
        ))}
        {recent.map((option) => (
          <button key={option} className={`recent ${value === option ? 'selected' : ''}`} type="button" onClick={() => {
            setCustomOpen(false);
            onChange(option);
          }}>
            {option}
          </button>
        ))}
        {standard.map((option) => (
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
        <Field label="Custom" value={isCustom ? value : ''} error={error} onChange={onChange} />
      )}
      {error && !isCustom && value !== '' && <small>{error}</small>}
    </div>
  );
}

function SegmentedSelect({ label, value, options, error, onChange }) {
  return (
    <div className={`setup-picker ${error ? 'field-error' : ''}`}>
      <div className="setup-picker-head">
        <span>{label}</span>
      </div>
      <div className="segmented no-margin">
        {options.map((item) => (
          <button key={item} className={String(value) === String(item) ? 'selected' : ''} type="button" onClick={() => onChange(item)}>
            {item}
          </button>
        ))}
      </div>
      {error && <small>{error}</small>}
    </div>
  );
}

function StepperField({ label, value, unit, min = 0, max = 999, step = 1, presets = [], error, onChange }) {
  const numeric = Number(value) || 0;
  const update = (next) => onChange(parseFloat(Math.min(max, Math.max(min, next)).toFixed(step < 1 ? 2 : 0)));

  return (
    <div className={`setup-picker ${error ? 'field-error' : ''}`}>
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
      {error && <small>{error}</small>}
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

function currentTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
}

export function SetupScreen({ setup, setupOptions, errors = {}, formError, onSetupChange, onNestedChange, onSubmit }) {
  const timing = setup.timing || {};
  const chemistry = setup.waterChemistry || {};
  const modelOptions = setupOptions.grinderModelsByBrand?.[setup.grinderBrand] || Object.values(setupOptions.grinderModelsByBrand || {}).flat();

  function applyProfile(profile) {
    Object.entries(profile).forEach(([key, value]) => {
      if (key === 'id' || key === 'label') return;
      if (key === 'waterChemistry') {
        Object.entries(value).forEach(([nestedKey, nestedValue]) => onNestedChange('waterChemistry', nestedKey, nestedValue));
        return;
      }
      onSetupChange(key, value);
    });
  }

  return (
    <div className="scroll-page padded">
      {formError && <div className="setup-form-error">{formError}</div>}

      <section className="setup-section">
        <div className="section-label">Saved setup</div>
        <div className="h-scroll setup-presets">
          {setupOptions.setupProfiles.map((profile) => (
            <button key={profile.id} type="button" onClick={() => applyProfile(profile)}>
              <strong>{profile.label}</strong>
              <span>{profile.grinderBrand} · {profile.waterBrandRecipe}</span>
            </button>
          ))}
        </div>
      </section>

      <Section title="Grinder">
        <ChipSelect label="Brand" value={setup.grinderBrand} options={setupOptions.grinderBrands} error={errors.grinderBrand} onChange={(value) => onSetupChange('grinderBrand', value)} />
        <ChipSelect label="Model" value={setup.grinderModel} options={modelOptions} error={errors.grinderModel} onChange={(value) => onSetupChange('grinderModel', value)} />
        <SegmentedSelect label="Burr type" value={setup.burrType} options={setupOptions.burrTypes} error={errors.burrType} onChange={(value) => onSetupChange('burrType', value)} />
        <ChipSelect label="Setting" value={setup.grindSetting} options={['8.5', '25 clicks', 'Medium-fine', 'Table reference']} recentOptions={setupOptions.recentGrindSettings} error={errors.grindSetting} onChange={(value) => onSetupChange('grindSetting', value)} />
      </Section>

      <section className="setup-section">
        <div className="section-label">Water</div>
        <div className={`segmented ${errors.waterType ? 'field-error' : ''}`}>
          {setupOptions.waterTypes.map((item) => <button key={item} className={setup.waterType === item ? 'selected' : ''} type="button" onClick={() => onSetupChange('waterType', item)}>{item}</button>)}
        </div>
        {errors.waterType && <small className="segment-error">{errors.waterType}</small>}
        <div className="panel no-margin">
          <ChipSelect label="Brand / recipe" value={setup.waterBrandRecipe} options={setupOptions.waterRecipes} featuredOptions={setupOptions.favoriteWaterRecipes} recentOptions={setupOptions.recentWaterRecipes} error={errors.waterBrandRecipe} onChange={(value) => onSetupChange('waterBrandRecipe', value)} />
          <StepperField label="TDS" value={chemistry.tds} unit="ppm" min={0} max={600} step={5} error={errors.tds} onChange={(value) => onNestedChange('waterChemistry', 'tds', value)} />
          <StepperField label="Hardness" value={chemistry.hardness} unit="ppm" min={0} max={400} step={5} error={errors.hardness} onChange={(value) => onNestedChange('waterChemistry', 'hardness', value)} />
          <StepperField label="Alkalinity" value={chemistry.alkalinity} unit="ppm" min={0} max={300} step={5} error={errors.alkalinity} onChange={(value) => onNestedChange('waterChemistry', 'alkalinity', value)} />
          <StepperField label="Temperature" value={setup.waterTemperature} unit=" C" min={80} max={100} step={1} presets={setupOptions.waterTemperaturePresets} error={errors.waterTemperature} onChange={(value) => onSetupChange('waterTemperature', value)} />
        </div>
      </section>

      <Section title="Dose">
        <StepperField label="Coffee" value={setup.coffeeDose} unit="g" min={5} max={20} step={0.5} presets={setupOptions.dosePresets} error={errors.coffeeDose} onChange={(value) => onSetupChange('coffeeDose', value)} />
        <StepperField label="Water" value={setup.waterAmount} unit="ml" min={50} max={300} step={5} presets={setupOptions.waterAmountPresets} error={errors.waterAmount} onChange={(value) => onSetupChange('waterAmount', value)} />
        <SegmentedSelect label="Cups per sample" value={setup.cupCount} options={setupOptions.cupCountOptions} error={errors.cupCount} onChange={(value) => onSetupChange('cupCount', value)} />
        <ChipSelect label="Cup material" value={setup.cupMaterial} options={setupOptions.cupMaterials} allowCustom={false} error={errors.cupMaterial} onChange={(value) => onSetupChange('cupMaterial', value)} />
        <StepperField label="Cup volume" value={setup.cupVolume} unit="ml" min={100} max={300} step={10} presets={setupOptions.cupVolumes} error={errors.cupVolume} onChange={(value) => onSetupChange('cupVolume', value)} />
      </Section>

      <Section title="Room & timing">
        <StepperField label="Room temp" value={setup.roomTemperature} unit=" C" min={10} max={35} step={1} presets={setupOptions.roomTemperaturePresets} error={errors.roomTemperature} onChange={(value) => onSetupChange('roomTemperature', value)} />
        <StepperField label="Humidity" value={setup.roomHumidity} unit="%" min={10} max={90} step={5} presets={setupOptions.humidityPresets} error={errors.roomHumidity} onChange={(value) => onSetupChange('roomHumidity', value)} />
        <div className="setup-time-row">
          <Field label="Pour start" value={timing.pourStartTime} error={errors.pourStartTime} onChange={(value) => onNestedChange('timing', 'pourStartTime', value)} />
          <button type="button" onClick={() => onNestedChange('timing', 'pourStartTime', currentTime())}>Now</button>
        </div>
        <ChipSelect label="Break time" value={timing.breakTime} options={setupOptions.timingPresets.breakTime} error={errors.breakTime} onChange={(value) => onNestedChange('timing', 'breakTime', value)} />
        <ChipSelect label="First tasting" value={timing.firstTastingTime} options={setupOptions.timingPresets.firstTastingTime} onChange={(value) => onNestedChange('timing', 'firstTastingTime', value)} />
        <Row label="Later checks" value={(timing.laterTastingCheckpoints || setupOptions.timingPresets.laterTastingCheckpoints).join(' / ') || 'Not set'} />
      </Section>

      <button className="primary-action full" type="button" onClick={onSubmit}>Join Class -&gt;</button>
    </div>
  );
}
