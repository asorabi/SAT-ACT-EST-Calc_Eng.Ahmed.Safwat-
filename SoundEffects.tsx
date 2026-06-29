import { useEffect, useRef } from 'react';
import { Howl } from 'howler';

interface SoundEffectsProps {
  trigger: boolean;
}

export function SoundEffects({ trigger }: SoundEffectsProps) {
  const soundRef = useRef<Howl | null>(null);

  useEffect(() => {
    soundRef.current = new Howl({
      src: ['https://uppbeat.io/sfx/crowd-clapping-cheering-in-stadium/4168/17732'],
      volume: 0.5,
    });

    return () => {
      if (soundRef.current) {
        soundRef.current.unload();
      }
    };
  }, []);

  useEffect(() => {
    if (trigger && soundRef.current) {
      soundRef.current.play();
    }
  }, [trigger]);

  return null;
}