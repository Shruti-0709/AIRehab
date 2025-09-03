import React, { useState, useEffect } from 'react';

function ProgressTracker() {
  const [challengeDays, setChallengeDays] = useState(30); // Default 30-day challenge
  const [entries, setEntries] = useState([]);
  const [completedCount, setCompletedCount] = useState(0);

  // Initialize entries for selected challenge
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('progress-entries')) || {};
    const init = Array.from({ length: challengeDays }, (_, i) => ({
      day: i + 1,
      checked: saved[i + 1]?.checked || false,
      note: saved[i + 1]?.note || '',
    }));
    setEntries(init);
  }, [challengeDays]);

  // Update completed count
  useEffect(() => {
    const count = entries.filter(e => e.checked).length;
    setCompletedCount(count);
  }, [entries]);

  // Save to localStorage
  const saveEntries = (updated) => {
    const map = {};
    updated.forEach(e => {
      map[e.day] = { checked: e.checked, note: e.note };
    });
    localStorage.setItem('progress-entries', JSON.stringify(map));
  };

  const handleCheckboxChange = (index) => {
    const updated = [...entries];
    updated[index].checked = !updated[index].checked;
    setEntries(updated);
    saveEntries(updated);
  };

  const handleNoteChange = (index, value) => {
    const updated = [...entries];
    updated[index].note = value;
    setEntries(updated);
    saveEntries(updated);
  };

  const progressPercent = Math.round((completedCount / challengeDays) * 100);

  return (
    <div style={{ padding: '20px', maxWidth: '700px', margin: '0 auto' }}>
      {/* Challenge Selector */}
      <div style={{ marginBottom: '20px' }}>
        <label>Choose your challenge:&nbsp;</label>
        <select value={challengeDays} onChange={(e) => setChallengeDays(parseInt(e.target.value))}>
          <option value={15}>15 Days</option>
          <option value={30}>30 Days</option>
          <option value={60}>60 Days</option>
        </select>
      </div>

      {/* Progress Bar */}
      <div style={{ marginBottom: '20px', position: 'relative' }}>
        <div style={{
          background: '#e0e0e0',
          borderRadius: '10px',
          height: '25px',
          width: '100%',
        }}>
          <div style={{
            height: '100%',
            width: `${progressPercent}%`,
            background: '#4caf50',
            borderRadius: '10px',
            transition: 'width 0.3s',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
          }}>
            {progressPercent}% 😊
          </div>
        </div>
      </div>

      {/* Daily Entries */}
      <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
        {entries.map((entry, index) => (
          <div key={entry.day} style={{
            border: '1px solid #ccc',
            borderRadius: '8px',
            padding: '10px',
            marginBottom: '10px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <input
                type="checkbox"
                checked={entry.checked}
                onChange={() => handleCheckboxChange(index)}
              />
              <strong style={{ marginLeft: '10px' }}>Day {entry.day}</strong>
            </div>
            <textarea
              rows={2}
              value={entry.note}
              onChange={(e) => handleNoteChange(index, e.target.value)}
              placeholder="What did you do today to improve your mental health?"
              style={{
                width: '100%',
                marginTop: '8px',
                borderRadius: '5px',
                padding: '8px',
                resize: 'vertical',
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProgressTracker;
