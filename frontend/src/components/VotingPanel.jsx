import React, { useEffect, useState } from 'react';
import { addCandidate, deleteCandidate, getCandidates, vote } from '../services/candidateService';
import { useAuth } from '../context/AuthContext';

const VotingPanel = () => {
  const { user } = useAuth();
  const [candidates, setCandidates] = useState([]);
  const [voted, setVoted] = useState(false);
  const [votedId, setVotedId] = useState(null);
  const [candidateForm, setCandidateForm] = useState({ name: '', party: '' });
  const [isSavingCandidate, setIsSavingCandidate] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '' });
  const isAdmin = user?.role === 'ADMIN';

  const fetchCandidates = async () => {
    const res = await getCandidates();
    setCandidates(res.data);
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  const showToast = (message) => {
    setToast({ visible: true, message });
    setTimeout(() => setToast({ visible: false, message: '' }), 2800);
  };

  const handleVote = async (id) => {
    try {
      const res = await vote(id);
      setVotedId(id);
      setVoted(true);
      showToast(typeof res.data === 'string' ? res.data : 'Your vote has been recorded');
      fetchCandidates();
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data ||
        'You already voted';
      showToast(typeof msg === 'object' ? JSON.stringify(msg) : msg);
      setVoted(true);
    }
  };

  const handleCandidateSubmit = async (event) => {
    event.preventDefault();
    setIsSavingCandidate(true);

    try {
      await addCandidate({
        name: candidateForm.name.trim(),
        party: candidateForm.party.trim(),
      });
      setCandidateForm({ name: '', party: '' });
      showToast('Candidate added successfully');
      fetchCandidates();
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data ||
        'Failed to add candidate';
      showToast(typeof msg === 'object' ? JSON.stringify(msg) : msg);
    } finally {
      setIsSavingCandidate(false);
    }
  };

  const handleCandidateDelete = async (id) => {
    if (!window.confirm('Delete this candidate?')) {
      return;
    }

    try {
      await deleteCandidate(id);
      showToast('Candidate deleted');
      fetchCandidates();
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data ||
        'Failed to delete candidate';
      showToast(typeof msg === 'object' ? JSON.stringify(msg) : msg);
    }
  };

  const totalVotes = candidates.reduce((sum, c) => sum + c.voteCount, 0);
  const maxVotes = Math.max(...candidates.map((c) => c.voteCount), 1);

  const getInitials = (name) =>
    name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

  return (
    <section className="voting-section">
      <div className="section-heading">
        <p className="eyebrow">Ballot</p>
        <h2>Choose your candidate</h2>
        <p>Select once. Your submitted vote cannot be changed.</p>
      </div>

      {isAdmin && (
        <form className="candidate-admin-form" onSubmit={handleCandidateSubmit}>
          <div>
            <p className="eyebrow">Candidate setup</p>
            <h3>Add Candidate</h3>
          </div>
          <label>
            Candidate name
            <input
              type="text"
              placeholder="Enter candidate name"
              value={candidateForm.name}
              required
              onChange={(event) =>
                setCandidateForm({ ...candidateForm, name: event.target.value })
              }
            />
          </label>
          <label>
            Party
            <input
              type="text"
              placeholder="Enter party name"
              value={candidateForm.party}
              required
              onChange={(event) =>
                setCandidateForm({ ...candidateForm, party: event.target.value })
              }
            />
          </label>
          <button
            type="submit"
            className="btn-primary"
            disabled={isSavingCandidate}
          >
            {isSavingCandidate ? 'Adding...' : 'Add Candidate'}
          </button>
        </form>
      )}

      <div className="candidate-grid">
        {candidates.map((candidate, index) => {
          const pct = totalVotes ? Math.round((candidate.voteCount / totalVotes) * 100) : 0;
          const barWidth = Math.round((candidate.voteCount / maxVotes) * 100);
          const isLeader = candidate.voteCount === maxVotes && candidates.length > 0;
          const isVoted = votedId === candidate.id;

          return (
            <article
              key={candidate.id}
              className={`candidate-card${isLeader ? ' is-leading' : ''}${isVoted ? ' is-selected' : ''}`}
            >
              <div className="candidate-topline">
                <span>#{index + 1}</span>
                {isLeader && <strong>Leading</strong>}
              </div>

              <div className="candidate-main">
                <div className="candidate-avatar">{getInitials(candidate.name)}</div>
                <div>
                  <h3>{candidate.name}</h3>
                  <p>{candidate.party}</p>
                </div>
              </div>

              <div className="vote-meter">
                <div className="vote-meter-track">
                  <span style={{ width: `${barWidth}%` }} />
                </div>
                <div className="vote-meta">
                  <span>{candidate.voteCount.toLocaleString()} votes</span>
                  <strong>{pct}%</strong>
                </div>
              </div>

              <button
                className={isVoted ? 'btn-primary is-complete' : 'btn-primary'}
                disabled={voted}
                onClick={() => handleVote(candidate.id)}
              >
                {isVoted ? 'Voted' : 'Cast Vote'}
              </button>

              {isAdmin && (
                <button
                  type="button"
                  className="btn-danger candidate-delete"
                  onClick={() => handleCandidateDelete(candidate.id)}
                >
                  Delete Candidate
                </button>
              )}
            </article>
          );
        })}
      </div>

      <div className={`toast${toast.visible ? ' show' : ''}`}>
        {toast.message}
      </div>
    </section>
  );
};

export default VotingPanel;
