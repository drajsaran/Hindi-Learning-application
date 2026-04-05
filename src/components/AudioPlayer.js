// AudioPlayer component with Web Speech API TTS integration
import React, { useEffect } from 'react';

const AudioPlayer = ({ text }) => {
    useEffect(() => {
        const speech = new SpeechSynthesisUtterance(text);
        window.speechSynthesis.speak(speech);
    }, [text]);

    return <div>Playing pronunciation...</div>;
};

export default AudioPlayer;