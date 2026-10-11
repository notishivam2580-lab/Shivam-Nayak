import React, { useState, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export const AudioAmbience: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const osc1Ref = useRef<OscillatorNode | null>(null);
  const osc2Ref = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const toggleAudio = () => {
    if (!isPlaying) {
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        audioCtxRef.current = ctx;

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.04, ctx.currentTime);
        gainNode.connect(ctx.destination);
        gainRef.current = gainNode;

        // Sub low cyberpunk pad oscillator 1
        const osc1 = ctx.createOscillator();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(55, ctx.currentTime); // 55Hz (A1 drone)
        osc1.connect(gainNode);
        osc1.start();
        osc1Ref.current = osc1;

        // Soft fifth harmonic oscillator 2
        const osc2 = ctx.createOscillator();
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(82.4, ctx.currentTime); // E2 fifth
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(180, ctx.currentTime);
        osc2.connect(filter);
        filter.connect(gainNode);
        osc2.start();
        osc2Ref.current = osc2;

        setIsPlaying(true);
      } catch (err) {
        console.warn('Web Audio ambience failed:', err);
      }
    } else {
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
      setIsPlaying(false);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 50,
      }}
    >
      <button
        onClick={toggleAudio}
        className="btn-glass"
        style={{
          width: '42px',
          height: '42px',
          borderRadius: '50%',
          padding: 0,
          border: isPlaying ? '1px solid var(--neon-cyan)' : '1px solid var(--border-neon)',
          color: isPlaying ? 'var(--neon-cyan)' : 'var(--text-secondary)',
          boxShadow: isPlaying ? '0 0 15px rgba(37, 223, 255, 0.4)' : '0 4px 15px rgba(0, 0, 0, 0.4)',
        }}
        title={isPlaying ? 'Mute Cyberpunk Ambience' : 'Play Cyberpunk Ambience'}
        aria-label={isPlaying ? 'Mute Ambience' : 'Play Ambience'}
      >
        {isPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
      </button>
    </div>
  );
};
