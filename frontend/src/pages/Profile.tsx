import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useLocation, useNavigate } from 'react-router-dom';

export function ProfilePage() {
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [saved, setSaved] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Load any route params / pre-fill
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    // Could pre-fill from onboarding steps etc.
  }, [location.search]);

  // Unified autosave: debounced save on blur or interval
  const saveForm = useCallback(async () => {
    try {
      await fetch('/api/profile/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      setSaved(true);
    } catch (error) {
      console.error('Profile autosave failed', error);
    }
  }, [formData]);

  useEffect(() => {
    const handler = saveForm;
    return handler;
  }, [saveForm]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Autosave on every change (simplified; real impl would debounce)
    saveForm();
  }, [saveForm]);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    // POST /api/profile/save
    setSaved(false);
  }, [saveForm]);

  const completeness = Object.keys(formData).length / Math.max(1, 8); // 8 sections worth

  return (
    <divstyle={{ minHeight: '100vh', background: 'var(--color-background)', color: 'var(--color-text)' }}>
      <header style={{ padding: '1rem 1.5rem', background: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 600, margin: 0 }}>Candidate Profile</h1>
      </header>

      <main style={{ padding: '1.5rem' }}>
        {/* Profile completeness indicator at top */}
        <div data-testid="completeness-bar" style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
          padding: '1rem',
          marginBottom: '1.5rem',
        }}>
          <divstyle={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontWeight: 500 }}>Profile Completeness</span>
            <divstyle={{
              flex: 1,
              height: '0.5rem',
              background: 'var(--color-input-background)',
              borderRadius: 'var(--radius-sm)',
              overflow: 'hidden',
            }}>
              <divstyle={{
                height: '100%',
                width: `${Math.min(completeness * 100, 100)}%`,
                background: completeness > 0.8 ? 'var(--color-success)' : completeness > 0.5 ? 'var(--color-warning)' : 'var(--color-text-muted)',
                transition: 'width 0.3s ease',
              }}></div>
            </div>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
              {Math.round(completeness * 100)}%
            </span>
          </div>
        </div>

        {/* Form sections - single scrolling page replaces 8 tabs */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Section 1: Basic Info */}
          <divstyle={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem', marginBottom: '0.75rem' }}>
            <h3 style={{ margin: 0, fontSize: '0.875rem' }}>Basic Information</h3>
            <divstyle={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
              <label style={{ fontSize: '0.75rem' }}>Name</label>
              <input
                name="full_name"
                type="text"
                value={formData.full_name || ''}
                onChange={handleChange}
                placeholder="Full name" aria-label="Full name"
                style={{ flex: 1, padding: '0.25rem' }}
                autoComplete="name"
              />
            </div>
            <divstyle={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
              <label style={{ fontSize: '0.75rem' }}>Email</label>
              <input
                name="email"
                type="email"
                value={formData.email || ''}
                onChange={handleChange}
                placeholder="email@example.com" aria-label="Email"
                style={{ flex: 1, padding: '0.25rem' }}
                autoComplete="email"
              />
            </div>
          </div>

          {/* Section 2: Skills */}
          <divstyle={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem', marginBottom: '0.75rem' }}>
            <h3 style={{ margin: 0, fontSize: '0.875rem' }}>Skills</h3>
            <divstyle={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', marginTop: '0.5rem' }}>
              {['python', 'javascript', 'typescript', 'react', 'aws', 'docker', 'kubernetes'].map(skill => (
                <span
                  key={skill}
                  style={{
                    display: 'inline-block',
                    background: 'var(--color-input-background)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '0.125rem 0.5rem',
                    fontSize: '0.75rem',
                  }}
                >{skill}</span>
              ))}
              <input
                name="skill_input"
                type="text"
                placeholder="Add a skill..." aria-label="Skill input"
                onChange={handleChange}
                style={{ flex: 1, padding: '0.25rem', fontSize: '0.75rem' }}
                autoComplete="off"
              />
            </div>
          </div>

          {/* Section 3: Experience */}
          <divstyle={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem', marginBottom: '0.75rem' }}>
            <h3 style={{ margin: 0, fontSize: '0.875rem' }}>Experience</h3>
            <textarea
              name="experience_years"
              rows={2}
              value={formData.experience_years || ''}
              onChange={handleChange}
              placeholder="Years of experience (e.g., 3+)" aria-label="Experience years"
              style={{ width: '100%', padding: '0.25rem', fontSize: '0.875rem' }}
              autoComplete="off"
            /></textarea>
          </div>

          {/* Section 4: Education */}
          <divstyle={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem', marginBottom: '0.75rem' }}>
            <h3 style={{ margin: 0, fontSize: '0.875rem' }}>Education</h3>
            <input
              name="education_degree"
              type="text"
              value={formData.education_degree || ''}
              onChange={handleChange}
              placeholder="Degree (e.g., MS Computer Science)" aria-label="Education degree"
              style={{ width: '100%', padding: '0.25rem', fontSize: '0.875rem' }}
              autoComplete="off"
            />
          </div>

          {/* Section 5: Certifications */}
          <divstyle={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem', marginBottom: '0.75rem' }}>
            <h3 style={{ margin: 0, fontSize: '0.875rem' }}>Certifications</h3>
            <input
              name="certifications"
              type="text"
              value={formData.certifications || ''}
              onChange={handleChange}
              placeholder="e.g., AWS Certified Solutions Architect" aria-label="Certifications"
              style={{ width: '100%', padding: '0.25rem', fontSize: '0.875rem' }}
              autoComplete="off"
            />
          </div>

          {/* Section 6: Availability */}
          <divstyle={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem', marginBottom: '0.75rem' }}>
            <h3 style={{ margin: 0, fontSize: '0.875rem' }}>Availability</h3>
            <select
              name="availability"
              onChange={handleChange}
              style={{ width: '100%', padding: '0.25rem', fontSize: '0.875rem' }}
            >
              <option value="">Select availability</option>
              <option value="immediate">Immediate</option>
              <option value="2-weeks">2 weeks notice</option>
              <option value="1-month">1 month notice</option>
            </select>
          </div>

          {/* Section 7: Resume */}
          <divstyle={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem', marginBottom: '0.75rem' }}>
            <h3 style={{ margin: 0, fontSize: '0.875rem' }}>Resume</h3>
            <input
              name="resume_url"
              type="url"
              value={formData.resume_url || ''}
              onChange={handleChange}
              placeholder="Resume URL or paste summary" aria-label="Resume URL"
              style={{ width: '100%', padding: '0.25rem', fontSize: '0.875rem' }}
              autoComplete="url"
            />
          </div>

          {/* Section 8: Preferences */}
          <divstyle={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem', marginBottom: '0.75rem' }}>
            <h3 style={{ margin: 0, fontSize: '0.875rem' }}>Preferences</h3>
            <select
              name="preferred_locations"
              multiple
              style={{ width: '100%', padding: '0.25rem', fontSize: '0.875rem', height: '6rem' }}
            >
              <option value="remote">Remote</option>
              <option value="san-francisco">San Francisco</option>
              <option value="new-york">New York</option>
              <option value="austin">Austin</option>
              <option value="boston">Boston</option>
            </select>
          </div>

          <button
            type="submit"
            style={{
              marginTop: '1rem',
              padding: '0.5rem 1rem',
              background: 'var(--color-primary)',
              color: 'white',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.875rem',
              cursor: 'pointer',
            }}
          >
            Save Profile
          </button>
        </form>
      </main>
    </div>
  );
}
