const countries = ['United States', 'South Korea', 'United Kingdom', 'Colombia', 'Japan', 'Brazil'];
const levels = ['New to cupping', 'Intermediate', 'Advanced', 'Q Grader'];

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

export function SignupScreen({ form, onChange, onSubmit, onNavigate }) {
  return (
    <AuthForm title="Create account" eyebrow="Start with one contact method" action="Continue" onSubmit={onSubmit}>
      <label>
        <span>Email or phone</span>
        <input value={form.emailOrPhone} onChange={(event) => onChange('emailOrPhone', event.target.value)} placeholder="you@example.com" />
      </label>
      <label>
        <span>Password</span>
        <input type="password" value={form.password} onChange={(event) => onChange('password', event.target.value)} placeholder="8+ characters" />
      </label>
      <button className="text-action" type="button" onClick={() => onNavigate('login')}>Already have an account?</button>
    </AuthForm>
  );
}

export function LoginScreen({ form, onChange, onSubmit, onNavigate }) {
  return (
    <AuthForm title="Log in" eyebrow="Return to your cupping rooms" action="Log in" onSubmit={onSubmit}>
      <label>
        <span>Email or phone</span>
        <input value={form.emailOrPhone} onChange={(event) => onChange('emailOrPhone', event.target.value)} placeholder="you@example.com" />
      </label>
      <label>
        <span>Password</span>
        <input type="password" value={form.password} onChange={(event) => onChange('password', event.target.value)} placeholder="Password" />
      </label>
      <button className="text-action" type="button" onClick={() => onNavigate('signup')}>Create a new account</button>
    </AuthForm>
  );
}

export function ProfileSetupScreen({ form, onChange, onSubmit }) {
  return (
    <AuthForm title="Profile setup" eyebrow="Keep it lightweight" action="Enter CUPR" onSubmit={onSubmit}>
      <label>
        <span>Display name</span>
        <input value={form.displayName} onChange={(event) => onChange('displayName', event.target.value)} placeholder="Your cupping name" />
      </label>
      <label>
        <span>Country</span>
        <select value={form.country} onChange={(event) => onChange('country', event.target.value)}>
          {countries.map((country) => <option key={country}>{country}</option>)}
        </select>
      </label>
      <label>
        <span>Experience level</span>
        <select value={form.experienceLevel} onChange={(event) => onChange('experienceLevel', event.target.value)}>
          {levels.map((level) => <option key={level}>{level}</option>)}
        </select>
      </label>
    </AuthForm>
  );
}

function AuthForm({ title, eyebrow, action, onSubmit, children }) {
  return (
    <form className="auth-screen auth-form" onSubmit={(event) => {
      event.preventDefault();
      onSubmit();
    }}>
      <div className="auth-form-head">
        <span>{eyebrow}</span>
        <h1>{title}</h1>
      </div>
      <div className="auth-fields">{children}</div>
      <button className="primary-action full" type="submit">{action}</button>
    </form>
  );
}
