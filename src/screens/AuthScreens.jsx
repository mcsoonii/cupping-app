import { profileOptions } from '../data/mockData.js';

const countries = ['United States', 'South Korea', 'United Kingdom', 'Colombia', 'Japan', 'Brazil'];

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
      <FormField label="Email or phone" error={fieldErrors.emailOrPhone}>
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
      <FormField label="Email or phone" error={fieldErrors.emailOrPhone}>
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
  return (
    <AuthForm title="Profile setup" eyebrow="Keep it lightweight" action="Complete profile" className="profile-auth-form" error={error} onSubmit={onSubmit}>
      <FormField label="Display name" error={fieldErrors.displayName}>
        <input value={form.displayName} aria-invalid={Boolean(fieldErrors.displayName)} onChange={(event) => onChange('displayName', event.target.value)} placeholder="Your cupping name" />
      </FormField>
      <FormField label="Country" error={fieldErrors.country}>
        <select value={form.country} aria-invalid={Boolean(fieldErrors.country)} onChange={(event) => onChange('country', event.target.value)}>
          {countries.map((country) => <option key={country}>{country}</option>)}
        </select>
      </FormField>
      <FormField label="Experience level">
        <select value={form.experienceLevel} onChange={(event) => onChange('experienceLevel', event.target.value)}>
          {profileOptions.experienceLevels.map((level) => <option key={level}>{level}</option>)}
        </select>
      </FormField>
      <div className="profile-grid">
        <FormField label="Role">
          <select value={form.role} onChange={(event) => onChange('role', event.target.value)}>
            {profileOptions.roles.map((role) => <option key={role}>{role}</option>)}
          </select>
        </FormField>
        <FormField label="Training">
          <select value={form.certification} onChange={(event) => onChange('certification', event.target.value)}>
            {profileOptions.certifications.map((item) => <option key={item}>{item}</option>)}
          </select>
        </FormField>
      </div>
      <div className="profile-grid">
        <FormField label="Age band">
          <select value={form.ageBand} onChange={(event) => onChange('ageBand', event.target.value)}>
            {profileOptions.ageBands.map((item) => <option key={item}>{item}</option>)}
          </select>
        </FormField>
        <FormField label="Gender">
          <select value={form.genderIdentity} onChange={(event) => onChange('genderIdentity', event.target.value)}>
            {profileOptions.genderIdentities.map((item) => <option key={item}>{item}</option>)}
          </select>
        </FormField>
      </div>
      <FormField label="Region / city">
        <input value={form.regionCity} onChange={(event) => onChange('regionCity', event.target.value)} placeholder="City or region" />
      </FormField>
      <FormField label="Language">
        <select value={form.language} onChange={(event) => onChange('language', event.target.value)}>
          {profileOptions.languages.map((item) => <option key={item}>{item}</option>)}
        </select>
      </FormField>
    </AuthForm>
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
