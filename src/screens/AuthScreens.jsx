import { useState } from 'react';
import { profileOptions } from '../data/mockData.js';

const customValue = 'Add custom';

export function WelcomeScreen({ onNavigate }) {
  return (
    <div className="auth-screen">
      <div className="auth-hero">
        <span>CUPR</span>
        <h1>Collaborative cupping, tied to your table.</h1>
        <p>Join classes, evaluate samples, and keep chat identity consistent across every session.</p>
      </div>
      <div className="auth-actions">
        <button className="primary-action full" type="button" onClick={() => onNavigate('signup')}>Create account</button>
        <button className="secondary-action full" type="button" onClick={() => onNavigate('login')}>Log in</button>
      </div>
    </div>
  );
}

export function SignupScreen({ form, error, fieldErrors = {}, onChange, onSubmit, onNavigate }) {
  return (
    <AuthForm title="Create account" eyebrow="Start with one contact method" action="Continue" error={error} onSubmit={onSubmit}>
      <FormField label="Email" error={fieldErrors.emailOrPhone}>
        <input value={form.emailOrPhone} aria-invalid={Boolean(fieldErrors.emailOrPhone)} onChange={(event) => onChange('emailOrPhone', event.target.value)} placeholder="you@example.com" />
      </FormField>
      <FormField label="Password" error={fieldErrors.password}>
        <input type="password" value={form.password} aria-invalid={Boolean(fieldErrors.password)} onChange={(event) => onChange('password', event.target.value)} placeholder="8+ characters" />
      </FormField>
      <button className="text-action" type="button" onClick={() => onNavigate('login')}>Already have an account?</button>
    </AuthForm>
  );
}

export function LoginScreen({ form, error, fieldErrors = {}, onChange, onSubmit, onNavigate }) {
  return (
    <AuthForm title="Log in" eyebrow="Return to your cupping rooms" action="Log in" error={error} onSubmit={onSubmit}>
      <FormField label="Email" error={fieldErrors.emailOrPhone}>
        <input value={form.emailOrPhone} aria-invalid={Boolean(fieldErrors.emailOrPhone)} onChange={(event) => onChange('emailOrPhone', event.target.value)} placeholder="you@example.com" />
      </FormField>
      <FormField label="Password" error={fieldErrors.password}>
        <input type="password" value={form.password} aria-invalid={Boolean(fieldErrors.password)} onChange={(event) => onChange('password', event.target.value)} placeholder="Password" />
      </FormField>
      <button className="text-action" type="button" onClick={() => onNavigate('signup')}>Create a new account</button>
    </AuthForm>
  );
}

export function ProfileSetupScreen({ form, error, fieldErrors = {}, onChange, onSubmit }) {
  const regionOptions = profileOptions.regionsByCountry[form.country] || [];

  return (
    <AuthForm title="Profile setup" eyebrow="Keep it lightweight" action="Complete profile" className="profile-auth-form" error={error} onSubmit={onSubmit}>
      <FormField label="Display name" error={fieldErrors.displayName}>
        <input value={form.displayName} aria-invalid={Boolean(fieldErrors.displayName)} onChange={(event) => onChange('displayName', event.target.value)} placeholder="Your cupping name" />
      </FormField>
      <ProfileChips label="Country" value={form.country} options={profileOptions.countries} error={fieldErrors.country} onChange={(value) => {
        onChange('country', value);
        onChange('regionCity', '');
      }} />
      <ProfileChips label="Experience" value={form.experienceLevel} options={profileOptions.experienceLevels} onChange={(value) => onChange('experienceLevel', value)} />
      <div className="profile-grid">
        <ProfileChips label="Role" value={form.role} options={profileOptions.roles} onChange={(value) => onChange('role', value)} />
        <ProfileChips label="Training" value={form.certification} options={profileOptions.certifications} onChange={(value) => onChange('certification', value)} />
      </div>
      <div className="profile-grid">
        <ProfileChips label="Age band" value={form.ageBand} options={profileOptions.ageBands} onChange={(value) => onChange('ageBand', value)} />
        <ProfileChips label="Gender" value={form.genderIdentity} options={profileOptions.genderIdentities} onChange={(value) => onChange('genderIdentity', value)} />
      </div>
      <ProfileChips label="Region / city" value={form.regionCity} options={regionOptions} onChange={(value) => onChange('regionCity', value)} />
      <ProfileChips label="Language" value={form.language} options={profileOptions.languages} onChange={(value) => onChange('language', value)} allowCustom={false} />
    </AuthForm>
  );
}

function ProfileChips({ label, value, options, error, onChange, allowCustom = true }) {
  const normalizedOptions = [...new Set(options.filter(Boolean))];
  const isCustom = value && !normalizedOptions.includes(value);
  const [customOpen, setCustomOpen] = useState(Boolean(isCustom));

  return (
    <div className={`profile-choice ${error ? 'field-error' : ''}`}>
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
      {error && <small>{error}</small>}
    </div>
  );
}

function FormField({ label, error, children }) {
  return (
    <label className={error ? 'field-error' : ''}>
      <span>{label}</span>
      {children}
      {error && <small>{error}</small>}
    </label>
  );
}

function AuthForm({ title, eyebrow, action, className = '', error, onSubmit, children }) {
  return (
    <form className={`auth-screen auth-form ${className}`} onSubmit={(event) => {
      event.preventDefault();
      onSubmit();
    }}>
      <div className="auth-form-head">
        <span>{eyebrow}</span>
        <h1>{title}</h1>
      </div>
      {error && <div className="auth-error">{error}</div>}
      <div className="auth-fields">{children}</div>
      <button className="primary-action full" type="submit">{action}</button>
    </form>
  );
}
