
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Mic, MicOff, Volume2, Bot, Loader2, Info } from 'lucide-react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { encode, decode, decodeAudioData } from '../services/geminiService';

const VoiceInterface: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [status, setStatus] = useState<'idle' | 'connecting' | 'listening' | 'speaking'>('idle');
  const [transcription, setTranscription] = useState('');
  
  const sessionRef = useRef<any>(null);
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const streamRef = useRef<MediaStream | null>(null);
  const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);

  const cleanup = useCallback(() => {
    if (sessionRef.current) {
      // close session if needed
      sessionRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (scriptProcessorRef.current) {
      scriptProcessorRef.current.disconnect();
      scriptProcessorRef.current = null;
    }
    sourcesRef.current.forEach(source => source.stop());
    sourcesRef.current.clear();
    nextStartTimeRef.current = 0;
    setStatus('idle');
    setIsActive(false);
  }, []);

  const startVoice = async () => {
    setStatus('connecting');
    setIsActive(true);

    try {
      // Use direct process.env.API_KEY for initialization
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      inputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
          onopen: () => {
            console.log('Voice session opened');
            setStatus('listening');
            
            const source = inputAudioContextRef.current!.createMediaStreamSource(stream);
            const scriptProcessor = inputAudioContextRef.current!.createScriptProcessor(4096, 1, 1);
            scriptProcessorRef.current = scriptProcessor;

            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const l = inputData.length;
              const int16 = new Int16Array(l);
              for (let i = 0; i < l; i++) {
                int16[i] = inputData[i] * 32768;
              }
              const pcmBlob = {
                data: encode(new Uint8Array(int16.buffer)),
                mimeType: 'audio/pcm;rate=16000',
              };
              
              // CRITICAL: use sessionPromise.then to send data and avoid stale closures
              sessionPromise.then((session) => {
                session.sendRealtimeInput({ media: pcmBlob });
              });
            };

            source.connect(scriptProcessor);
            scriptProcessor.connect(inputAudioContextRef.current!.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            const audioData = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (audioData) {
              setStatus('speaking');
              const ctx = outputAudioContextRef.current!;
              // Continuous playback synchronization
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
              
              const buffer = await decodeAudioData(decode(audioData), ctx, 24000, 1);
              const source = ctx.createBufferSource();
              source.buffer = buffer;
              source.connect(ctx.destination);
              
              source.onended = () => {
                sourcesRef.current.delete(source);
                if (sourcesRef.current.size === 0) setStatus('listening');
              };

              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += buffer.duration;
              sourcesRef.current.add(source);
            }

            if (message.serverContent?.interrupted) {
              sourcesRef.current.forEach(s => s.stop());
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
            }

            if (message.serverContent?.outputTranscription) {
              setTranscription(prev => prev + message.serverContent?.outputTranscription?.text);
            }
            if (message.serverContent?.turnComplete) {
              setTranscription('');
            }
          },
          onerror: (e) => {
            console.error('Voice error', e);
            cleanup();
          },
          onclose: () => {
            console.log('Voice session closed');
            cleanup();
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          outputAudioTranscription: {},
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } }
          },
          systemInstruction: "You are KrishiSahay. Answer agricultural questions briefly and naturally as if in a spoken conversation. Use simple terms."
        }
      });

      sessionRef.current = await sessionPromise;

    } catch (err) {
      console.error(err);
      cleanup();
    }
  };

  useEffect(() => {
    return () => cleanup();
  }, [cleanup]);

  return (
    <div className="max-w-xl mx-auto p-4 flex flex-col items-center justify-center min-h-[60vh] space-y-8 animate-in zoom-in duration-300">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-green-900 mb-2">Voice Assistant</h2>
        <p className="text-green-700">Hands-free help while you are in the field.</p>
      </div>

      <div className="relative group">
        {/* Pulse Animations */}
        {isActive && (
          <>
            <div className={`absolute -inset-8 rounded-full opacity-20 blur-xl animate-pulse ${status === 'speaking' ? 'bg-blue-500' : 'bg-green-500'}`}></div>
            <div className={`absolute -inset-4 rounded-full opacity-30 animate-ping ${status === 'speaking' ? 'bg-blue-400' : 'bg-green-400'}`}></div>
          </>
        )}
        
        <button
          onClick={isActive ? cleanup : startVoice}
          disabled={status === 'connecting'}
          className={`relative z-10 w-48 h-48 rounded-full flex flex-col items-center justify-center shadow-2xl transition-all duration-500 transform ${
            isActive 
              ? status === 'speaking' ? 'bg-blue-600 scale-110' : 'bg-green-600'
              : 'bg-white hover:bg-green-50 text-green-600'
          } ${status === 'connecting' ? 'opacity-80' : 'active:scale-95'}`}
        >
          {status === 'connecting' ? (
            <Loader2 size={64} className="animate-spin text-green-600" />
          ) : isActive ? (
            status === 'speaking' ? <Volume2 size={64} className="text-white" /> : <Mic size={64} className="text-white" />
          ) : (
            <Mic size={64} />
          )}
          <span className={`mt-4 font-bold ${isActive ? 'text-white' : 'text-green-700'}`}>
            {status === 'idle' && 'Tap to Start'}
            {status === 'connecting' && 'Connecting...'}
            {status === 'listening' && 'I am Listening...'}
            {status === 'speaking' && 'Speaking...'}
          </span>
        </button>
      </div>

      <div className="w-full h-24 bg-white/50 backdrop-blur-sm rounded-2xl border border-green-100 flex items-center justify-center p-4">
        {isActive ? (
          <div className="flex flex-col items-center text-center">
            <div className="flex gap-1 mb-2">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className={`w-1 h-4 bg-green-500 rounded-full ${isActive ? 'animate-bounce' : ''}`} style={{ animationDelay: `${i * 0.1}s` }}></div>
              ))}
            </div>
            <p className="text-green-800 font-medium italic">{transcription || "Listening for your voice..."}</p>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-green-700/50">
            <Info size={18} />
            <p>Connect and start talking. I can understand Hindi, English, and more.</p>
          </div>
        )}
      </div>

      {isActive && (
        <button 
          onClick={cleanup}
          className="px-8 py-3 bg-red-100 text-red-700 font-bold rounded-xl hover:bg-red-200 transition-colors flex items-center gap-2"
        >
          <MicOff size={20} /> Stop Conversation
        </button>
      )}
    </div>
  );
};

export default VoiceInterface;
