import { useEffect, useState } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/router';
import { userApi } from '@/lib/api';
import styles from '@/styles/Profile.module.css';

interface ProfileData {
  id: string;
  email: string;
  name?: string;
  bio?: string;
  homeCity?: string;
  skillLevel?: string;
  preferredPlayTimes?: string;
  avatar?: string;
}

export default function Profile() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<ProfileData>>({});
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login');
    } else if (status === 'authenticated' && session?.accessToken) {
      loadProfile();
    }
  }, [status, session, router]);

  const loadProfile = async () => {
    if (!session?.accessToken) return;

    try {
      const data = await userApi.getProfile(session.accessToken);
      setProfile(data);
      setFormData(data);
    } catch (err) {
      setError('Failed to load profile');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session?.accessToken) return;

    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const updated = await userApi.updateProfile(session.accessToken, formData);
      setProfile(updated);
      setFormData(updated);
      setSuccess('Profile updated successfully!');
      setIsEditing(false);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut({ callbackUrl: '/auth/login' });
  };

  if (status === 'loading' || !profile) {
    return (
      <div className={styles.container}>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h1 className={styles.title}>Profile Settings</h1>
          <button onClick={handleLogout} className={styles.logoutButton}>
            Logout
          </button>
        </div>

        {error && <div className={styles.error}>{error}</div>}
        {success && <div className={styles.success}>{success}</div>}

        {!isEditing ? (
          <div className={styles.viewMode}>
            <div className={styles.infoRow}>
              <span className={styles.label}>Email:</span>
              <span>{profile.email}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.label}>Name:</span>
              <span>{profile.name || 'Not set'}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.label}>Bio:</span>
              <span>{profile.bio || 'Not set'}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.label}>Home City:</span>
              <span>{profile.homeCity || 'Not set'}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.label}>Skill Level:</span>
              <span>{profile.skillLevel || 'Not set'}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.label}>Preferred Play Times:</span>
              <span>{profile.preferredPlayTimes || 'Not set'}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.label}>Avatar URL:</span>
              <span>{profile.avatar || 'Not set'}</span>
            </div>

            <button onClick={() => setIsEditing(true)} className={styles.button}>
              Edit Profile
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.field}>
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name || ''}
                onChange={handleChange}
                placeholder="Your name"
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="bio">Bio</label>
              <textarea
                id="bio"
                name="bio"
                value={formData.bio || ''}
                onChange={handleChange}
                placeholder="Tell us about yourself"
                rows={4}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="homeCity">Home City</label>
              <input
                id="homeCity"
                name="homeCity"
                type="text"
                value={formData.homeCity || ''}
                onChange={handleChange}
                placeholder="e.g., New York, NY"
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="skillLevel">Skill Level</label>
              <select
                id="skillLevel"
                name="skillLevel"
                value={formData.skillLevel || ''}
                onChange={handleChange}
              >
                <option value="">Select skill level</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
                <option value="expert">Expert</option>
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="preferredPlayTimes">Preferred Play Times</label>
              <input
                id="preferredPlayTimes"
                name="preferredPlayTimes"
                type="text"
                value={formData.preferredPlayTimes || ''}
                onChange={handleChange}
                placeholder="e.g., Evenings, Weekends"
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="avatar">Avatar URL</label>
              <input
                id="avatar"
                name="avatar"
                type="url"
                value={formData.avatar || ''}
                onChange={handleChange}
                placeholder="https://example.com/avatar.jpg"
              />
            </div>

            <div className={styles.buttonGroup}>
              <button type="submit" className={styles.button} disabled={loading}>
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsEditing(false);
                  setFormData(profile);
                  setError('');
                  setSuccess('');
                }}
                className={styles.cancelButton}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
