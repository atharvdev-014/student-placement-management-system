import { useState, useEffect } from 'react';
import api from '../../services/api';
import Navbar from '../../components/Navbar';
import Alert from '../../components/Alert';

const StudentDrives = () => {
  const [drives, setDrives] = useState([]);
  const [profile, setProfile] = useState([]);
  const [appliedDriveIds, setAppliedDriveIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionMessage, setActionMessage] = useState({ type: '', text: '' });
  const [applyingId, setApplyingId] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [drivesRes, profileRes, appsRes] = await Promise.all([
          api.get('/drives'),
          api.get('/students/profile'),
          api.get('/applications/my'),
        ]);
        setDrives(drivesRes.data.drives);
        setProfile(profileRes.data.student);
        setAppliedDriveIds(new Set(appsRes.data.applications.map((a) => a.drive?._id)));
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load drives');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Eligibility check helper (mirrors backend logic for UI feedback)
  const checkEligibility = (drive) => {
    if (!profile) return { eligible: false, reason: 'Profile not loaded' };
    const now = new Date();
    const deadline = new Date(drive.applicationDeadline);
    if (deadline < now) {
      return { eligible: false, reason: 'Application deadline has passed' };
    }
    if (drive.minCgpa && profile.cgpa < drive.minCgpa) {
      return {
        eligible: false,
        reason: `Your CGPA (${profile.cgpa}) is below the minimum (${drive.minCgpa})`,
      };
    }
    if (drive.eligibleDepartment && drive.eligibleDepartment.trim() !== '') {
      if (
        !profile.department ||
        profile.department.trim().toLowerCase() !== drive.eligibleDepartment.trim().toLowerCase()
      ) {
        return {
          eligible: false,
          reason: `This drive is for ${drive.eligibleDepartment} department only`,
        };
      }
    }
    return { eligible: true, reason: '' };
  };

  const handleApply = async (driveId) => {
    setApplyingId(driveId);
    setActionMessage({ type: '', text: '' });
    try {
      await api.post('/applications', { driveId });
      setAppliedDriveIds((prev) => new Set([...prev, driveId]));
      setActionMessage({ type: 'success', text: 'Application submitted successfully!' });
    } catch (err) {
      setActionMessage({
        type: 'error',
        text: err.response?.data?.message || 'Failed to apply',
      });
    } finally {
      setApplyingId(null);
    }
  };

  if (loading) {
    return (
      <Navbar>
        <div className="text-gray-500">Loading placement drives...</div>
      </Navbar>
    );
  }

  return (
    <Navbar>
      <h1 className="text-2xl font-bold mb-1">Placement Drives</h1>
      <p className="text-gray-500 mb-6">
        Browse available placement drives and apply if you meet the eligibility criteria.
      </p>

      {error && <Alert type="error" message={error} />}
      {actionMessage.text && (
        <Alert
          type={actionMessage.type}
          message={actionMessage.text}
          onClose={() => setActionMessage({ type: '', text: '' })}
        />
      )}

      {drives.length === 0 ? (
        <div className="card text-center text-gray-500">No placement drives available right now.</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {drives.map((drive) => {
            const eligibility = checkEligibility(drive);
            const alreadyApplied = appliedDriveIds.has(drive._id);
            const deadlinePassed = new Date(drive.applicationDeadline) < new Date();

            return (
              <div key={drive._id} className="card">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-semibold">{drive.jobTitle}</h3>
                    <p className="text-sm text-gray-500">
                      {drive.company?.companyName} · {drive.location}
                    </p>
                  </div>
                  <span className="badge bg-brand-100 text-brand-700">{drive.salary}</span>
                </div>

                <p className="text-sm text-gray-600 mb-3">
                  {drive.jobDescription || 'No description provided.'}
                </p>

                <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                  <div>
                    <span className="text-gray-500">Min CGPA:</span>{' '}
                    <span className="font-medium">{drive.minCgpa}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Eligible Dept:</span>{' '}
                    <span className="font-medium">{drive.eligibleDepartment || 'Any'}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Openings:</span>{' '}
                    <span className="font-medium">{drive.openings}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Deadline:</span>{' '}
                    <span className="font-medium">
                      {new Date(drive.applicationDeadline).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t pt-3">
                  {alreadyApplied ? (
                    <span className="badge bg-green-100 text-green-800">✓ Already Applied</span>
                  ) : deadlinePassed ? (
                    <span className="badge bg-gray-100 text-gray-600">Deadline Passed</span>
                  ) : eligibility.eligible ? (
                    <span className="badge bg-green-100 text-green-800">Eligible</span>
                  ) : (
                    <span className="badge bg-red-100 text-red-700">Not Eligible</span>
                  )}

                  {!alreadyApplied && (
                    <button
                      onClick={() => handleApply(drive._id)}
                      disabled={!eligibility.eligible || deadlinePassed || applyingId === drive._id}
                      className="btn-primary btn-sm"
                      title={eligibility.reason}
                    >
                      {applyingId === drive._id ? 'Applying...' : 'Apply Now'}
                    </button>
                  )}
                </div>

                {!eligibility.eligible && !alreadyApplied && !deadlinePassed && (
                  <p className="text-xs text-red-600 mt-2">⚠ {eligibility.reason}</p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </Navbar>
  );
};

export default StudentDrives;
