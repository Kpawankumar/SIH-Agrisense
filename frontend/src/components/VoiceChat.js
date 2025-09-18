import React, { useEffect, useRef, useState } from 'react';

export function VoiceChat({ onTranscript }) {
  const [recording, setRecording] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recog = new SpeechRecognition();
      recog.lang = 'en-IN';
      recog.continuous = true;
      recog.onresult = (e) => {
        const t = e.results[e.results.length - 1][0].transcript;
        if (onTranscript) onTranscript(t);
      };
      recognitionRef.current = recog;
    }
  }, [onTranscript]);

  function toggle() {
    const recog = recognitionRef.current;
    if (!recog) return;
    if (recording) {
      recog.stop();
      setRecording(false);
    } else {
      recog.start();
      setRecording(true);
    }
  }

  return <button onClick={toggle}>{recording ? 'Stop' : 'Speak'}</button>;
}


