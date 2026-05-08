import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { preferences } from '../services/api';
import StepContentType from '../components/onboarding/StepContentType';
import StepGenres from '../components/onboarding/StepGenres';
import StepLanguages from '../components/onboarding/StepLanguages';
import '../components/onboarding/Onboarding.css';

const TOTAL_STEPS = 3;

export default function OnboardingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // Preference state
  const [contentType, setContentType] = useState('both');
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [selectedLanguages, setSelectedLanguages] = useState([]);

  const canGoNext = () => {
    if (step === 1) return !!contentType;
    if (step === 2) return selectedGenres.length >= 3;
    if (step === 3) return selectedLanguages.length >= 1;
    return false;
  };

  const handleNext = () => {
    if (step < TOTAL_STEPS) {
      setStep((s) => s + 1);
    } else {
      handleSave();
    }
  };

  const handleBack = () => {
    if (step > 1) setStep((s) => s - 1);
  };

  const handleSkip = () => {
    navigate('/', { replace: true });
  };

  const handleSave = async () => {
    setSaving(true);
    setError('');

    try {
      // Try PUT first (update existing), fall back to POST (create)
      try {
        await preferences.update({
          content_type: contentType,
          preferred_genres: selectedGenres,
          preferred_languages: selectedLanguages,
        });
      } catch (err) {
        if (err.response?.status === 404) {
          await preferences.create({
            content_type: contentType,
            preferred_genres: selectedGenres,
            preferred_languages: selectedLanguages,
          });
        } else {
          throw err;
        }
      }
      navigate('/', { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          err.response?.data?.error ||
          'Failed to save preferences. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <StepContentType value={contentType} onChange={setContentType} />
        );
      case 2:
        return (
          <StepGenres selected={selectedGenres} onChange={setSelectedGenres} />
        );
      case 3:
        return (
          <StepLanguages
            selected={selectedLanguages}
            onChange={setSelectedLanguages}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="onboarding-page" style={{ position: 'relative' }}>
      {/* Skip button */}
      <button
        className="onboarding-skip"
        onClick={handleSkip}
        type="button"
        id="onboarding-skip"
      >
        Skip →
      </button>

      {/* Header */}
      <div className="onboarding-header">
        <div className="onboarding-logo">
          <div className="onboarding-logo-icon">W</div>
          <span className="onboarding-logo-text">WhatToWatch</span>
        </div>
        <p className="onboarding-welcome">Let's personalise your experience</p>
      </div>

      {/* Progress bar */}
      <div className="onboarding-progress">
        {Array.from({ length: TOTAL_STEPS }, (_, i) => (
          <div
            key={i}
            className={`onboarding-progress-step ${
              i + 1 === step
                ? 'onboarding-progress-step--active'
                : i + 1 < step
                ? 'onboarding-progress-step--done'
                : ''
            }`}
          />
        ))}
      </div>

      {/* Current step */}
      {renderStep()}

      {/* Error */}
      {error && (
        <div
          className="auth-error"
          style={{ maxWidth: 420, marginTop: 'var(--space-md)' }}
        >
          {error}
        </div>
      )}

      {/* Navigation controls */}
      <div className="onboarding-controls">
        {step > 1 && (
          <button
            className="btn btn-secondary"
            onClick={handleBack}
            type="button"
            id="onboarding-back"
          >
            Back
          </button>
        )}
        <button
          className="btn btn-primary"
          onClick={handleNext}
          disabled={!canGoNext() || saving}
          type="button"
          id="onboarding-next"
        >
          {saving
            ? 'Saving…'
            : step === TOTAL_STEPS
            ? 'Finish Setup'
            : 'Continue'}
        </button>
      </div>
    </div>
  );
}
