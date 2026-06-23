function Row({ label, value, unit }) {
  return (
    <div className="setup-row">
      <span>{label}</span>
      <strong>{value}{unit && <em>{unit}</em>}</strong>
    </div>
  );
}

function Field({ label, value, unit, error, onChange }) {
  return (
    <label className={`setup-field ${error ? 'field-error' : ''}`}>
      <span>{label}</span>
      <div>
        <input value={value ?? ''} aria-invalid={Boolean(error)} onChange={(event) => onChange(event.target.value)} />
        {unit && <em>{unit}</em>}
      </div>
      {error && <small>{error}</small>}
    </label>
  );
}

function SelectField({ label, value, options, error, onChange }) {
  return (
    <label className={`setup-field ${error ? 'field-error' : ''}`}>
      <span>{label}</span>
      <select value={value || options[0]} aria-invalid={Boolean(error)} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
      {error && <small>{error}</small>}
    </label>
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

export function SetupScreen({ setup, setupOptions, errors = {}, formError, onSetupChange, onNestedChange, onSubmit }) {
  const timing = setup.timing || {};
  const chemistry = setup.waterChemistry || {};

  return (
    <div className="scroll-page padded">
      {formError && <div className="setup-form-error">{formError}</div>}
      <Section title="Grinder">
        <Field label="Brand" value={setup.grinderBrand} error={errors.grinderBrand} onChange={(value) => onSetupChange('grinderBrand', value)} />
        <Field label="Model" value={setup.grinderModel} error={errors.grinderModel} onChange={(value) => onSetupChange('grinderModel', value)} />
        <SelectField label="Burr type" value={setup.burrType} options={setupOptions.burrTypes} onChange={(value) => onSetupChange('burrType', value)} />
        <Field label="Setting" value={setup.grindSetting} error={errors.grindSetting} onChange={(value) => onSetupChange('grindSetting', value)} />
      </Section>
      <section className="setup-section">
        <div className="section-label">Water</div>
        <div className={`segmented ${errors.waterType ? 'field-error' : ''}`}>
          {setupOptions.waterTypes.map((item) => <button key={item} className={setup.waterType === item ? 'selected' : ''} type="button" onClick={() => onSetupChange('waterType', item)}>{item}</button>)}
        </div>
        {errors.waterType && <small className="segment-error">{errors.waterType}</small>}
        <div className="panel no-margin">
          <Field label="Brand / recipe" value={setup.waterBrandRecipe} onChange={(value) => onSetupChange('waterBrandRecipe', value)} />
          <Field label="TDS" value={chemistry.tds} unit="ppm" error={errors.tds} onChange={(value) => onNestedChange('waterChemistry', 'tds', value)} />
          <Field label="Hardness" value={chemistry.hardness} unit="ppm" error={errors.hardness} onChange={(value) => onNestedChange('waterChemistry', 'hardness', value)} />
          <Field label="Alkalinity" value={chemistry.alkalinity} unit="ppm" error={errors.alkalinity} onChange={(value) => onNestedChange('waterChemistry', 'alkalinity', value)} />
          <Field label="Temperature" value={setup.waterTemperature} unit="deg C" error={errors.waterTemperature} onChange={(value) => onSetupChange('waterTemperature', value)} />
        </div>
      </section>
      <Section title="Dose">
        <Field label="Coffee" value={setup.coffeeDose} unit="g / cup" error={errors.coffeeDose} onChange={(value) => onSetupChange('coffeeDose', value)} />
        <Field label="Water" value={setup.waterAmount} unit="ml / cup" error={errors.waterAmount} onChange={(value) => onSetupChange('waterAmount', value)} />
        <Field label="Cups" value={setup.cupCount} unit="per sample" error={errors.cupCount} onChange={(value) => onSetupChange('cupCount', value)} />
        <SelectField label="Cup material" value={setup.cupMaterial} options={setupOptions.cupMaterials} onChange={(value) => onSetupChange('cupMaterial', value)} />
        <Field label="Cup volume" value={setup.cupVolume} unit="ml" onChange={(value) => onSetupChange('cupVolume', value)} />
      </Section>
      <Section title="Room & timing">
        <Field label="Room temp" value={setup.roomTemperature} unit="deg C" onChange={(value) => onSetupChange('roomTemperature', value)} />
        <Field label="Humidity" value={setup.roomHumidity} unit="%" onChange={(value) => onSetupChange('roomHumidity', value)} />
        <Field label="Pour start" value={timing.pourStartTime} error={errors.pourStartTime} onChange={(value) => onNestedChange('timing', 'pourStartTime', value)} />
        <Field label="Break time" value={timing.breakTime} error={errors.breakTime} onChange={(value) => onNestedChange('timing', 'breakTime', value)} />
        <Field label="First tasting" value={timing.firstTastingTime} onChange={(value) => onNestedChange('timing', 'firstTastingTime', value)} />
        <Row label="Later checks" value={(timing.laterTastingCheckpoints || []).join(' / ') || 'Not set'} />
      </Section>
      <button className="primary-action full" type="button" onClick={onSubmit}>Join Class -&gt;</button>
    </div>
  );
}
