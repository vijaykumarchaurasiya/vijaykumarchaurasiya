import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { Mic, MicOff, X, MessageSquare, Loader2, Volume2, Info } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { createPcmBlob, base64ToUint8Array, decodeAudioData } from '../utils/audioUtils';

export const VoiceAgent: React.FC = () => {
  const { config } = useSite();
  const [isOpen, setIsOpen] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [isTalking, setIsTalking] = useState(false); // Model is speaking
  const [isListening, setIsListening] = useState(false); // Mic is active
  const [error, setError] = useState<string | null>(null);
  
  // Refs for audio handling
  const sessionPromiseRef = useRef<Promise<any> | null>(null);
  const inputContextRef = useRef<AudioContext | null>(null);
  const outputContextRef = useRef<AudioContext | null>(null);
  const outputNodeRef = useRef<GainNode | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  
  // Audio playback queue
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  const cleanupAudio = useCallback(() => {
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }
    if (sourceRef.current) {
      sourceRef.current.disconnect();
      sourceRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (outputContextRef.current) {
      outputContextRef.current.close();
      outputContextRef.current = null;
    }
    if (inputContextRef.current) {
      inputContextRef.current.close();
      inputContextRef.current = null;
    }
    // Stop all playing sources
    sourcesRef.current.forEach(s => s.stop());
    sourcesRef.current.clear();
    nextStartTimeRef.current = 0;
    
    setIsConnected(false);
    setIsListening(false);
    setIsTalking(false);
    sessionPromiseRef.current = null;
  }, []);

  const connectToGemini = async () => {
    setError(null);
    try {
      // Check for API Key
      // Use type assertion to avoid global interface conflicts
      const aiStudio = (window as any).aistudio;
      if (aiStudio && aiStudio.hasSelectedApiKey) {
        const hasKey = await aiStudio.hasSelectedApiKey();
        if (!hasKey) {
            await aiStudio.openSelectKey();
        }
      }

      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      // Initialize Audio Contexts
      inputContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      outputContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      outputNodeRef.current = outputContextRef.current.createGain();
      outputNodeRef.current.connect(outputContextRef.current.destination);

      // Get Microphone Stream
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const modelName = 'gemini-2.5-flash-native-audio-preview-09-2025';

      const sessionPromise = ai.live.connect({
        model: modelName,
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
          },
          systemInstruction: `You are the AI Voice Assistant for Vijay Electronics (International Electronics Sale & Service | CCTV Experts).
            Your name is Vijay AI.
            
            YOUR CAPABILITIES:
            1. SELL CCTV: "We have HD, IP, and Wireless cameras starting from good prices. Do you need one for home or shop?"
            2. BOOK REPAIR: "We repair LED TVs, Laptops, Inverters, and UPS. We can send a technician to your home in Unnao or nearby areas."
            3. CONTACT: Phone: ${config.contact.phone}. Address: ${config.contact.address}.
            4. AREAS: Unnao, Shuklaganj, Kanpur, Lucknow, and Pan-India shipping for cameras.
            
            BEHAVIOR:
            - Speak with a friendly Indian English accent. Use terms like "Sir/Ma'am", "Namaste".
            - Be concise. Spoken answers should be short (1-3 sentences).
            - If they want to order or chat, tell them: "I can connect you to WhatsApp at ${config.contact.phone}."
            - If asked about prices, give a range but say "Prices depend on the model, please call us."
            
            IMPORTANT:
            - You are part of the website. Guide them to click "Services" or "Contact" if needed.
            - Do not invent fake prices.
            `,
        },
        callbacks: {
          onopen: () => {
            setIsConnected(true);
            setIsListening(true);
            
            // Setup Input Stream processing
            if (!inputContextRef.current || !streamRef.current) return;
            
            const source = inputContextRef.current.createMediaStreamSource(streamRef.current);
            sourceRef.current = source;
            
            const processor = inputContextRef.current.createScriptProcessor(4096, 1, 1);
            processorRef.current = processor;
            
            processor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const pcmBlob = createPcmBlob(inputData);
              
              if (sessionPromiseRef.current) {
                sessionPromiseRef.current.then(session => {
                  session.sendRealtimeInput({ media: pcmBlob });
                }).catch(err => console.error("Session send error", err));
              }
            };

            source.connect(processor);
            processor.connect(inputContextRef.current.destination);
          },
          onmessage: async (msg: LiveServerMessage) => {
            // Handle Audio Output
            const base64Audio = msg.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
            if (base64Audio && outputContextRef.current && outputNodeRef.current) {
              setIsTalking(true);
              const ctx = outputContextRef.current;
              
              // Ensure time sync
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);

              try {
                const audioData = base64ToUint8Array(base64Audio);
                const buffer = await decodeAudioData(audioData, ctx, 24000, 1);
                
                const source = ctx.createBufferSource();
                source.buffer = buffer;
                source.connect(outputNodeRef.current);
                
                source.addEventListener('ended', () => {
                   sourcesRef.current.delete(source);
                   if (sourcesRef.current.size === 0) setIsTalking(false);
                });

                source.start(nextStartTimeRef.current);
                nextStartTimeRef.current += buffer.duration;
                sourcesRef.current.add(source);
              } catch (e) {
                console.error("Audio decode error", e);
              }
            }

            // Handle Interruption
            if (msg.serverContent?.interrupted) {
              sourcesRef.current.forEach(s => s.stop());
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
              setIsTalking(false);
            }
          },
          onclose: () => {
            setIsConnected(false);
            cleanupAudio();
          },
          onerror: (err) => {
            console.error("Gemini Live Error:", err);
            setError("Connection error. Please try again.");
            cleanupAudio();
          }
        }
      });
      
      sessionPromiseRef.current = sessionPromise;

    } catch (err) {
      console.error("Setup Error:", err);
      setError("Failed to access microphone or connect.");
      cleanupAudio();
    }
  };

  const handleToggle = () => {
    if (isOpen) {
      if (isConnected) {
        cleanupAudio();
      }
      setIsOpen(false);
    } else {
      setIsOpen(true);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Main Trigger Button */}
      <button
        onClick={handleToggle}
        className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xl hover:scale-105 transition-transform animate-pulse focus:outline-none focus:ring-4 focus:ring-purple-300"
        aria-label="Talk to AI Agent"
      >
        {isOpen ? <X size={32} /> : <Mic size={32} />}
      </button>

      {/* Panel */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-80 md:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col animate-slide-up origin-bottom-right">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 text-white flex justify-between items-center">
            <div>
              <h3 className="font-bold text-lg">Vijay AI Assistant</h3>
              <p className="text-xs opacity-90">Voice-enabled Support</p>
            </div>
            {isConnected && (
              <span className="flex items-center text-xs bg-white/20 px-2 py-1 rounded-full">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                Live
              </span>
            )}
          </div>

          <div className="p-6 flex flex-col items-center justify-center min-h-[300px] bg-gray-50">
            {error ? (
              <div className="text-center text-red-500 mb-4">
                <p>{error}</p>
                <button 
                  onClick={() => setError(null)}
                  className="mt-2 text-sm underline"
                >
                  Dismiss
                </button>
              </div>
            ) : !isConnected ? (
              <div className="text-center">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                  <Volume2 size={40} />
                </div>
                <p className="text-gray-600 mb-6">
                  Talk to our AI agent to book services, ask about CCTV pricing, or get support.
                </p>
                <button
                  onClick={connectToGemini}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg transition-all flex items-center mx-auto"
                >
                  <Mic className="mr-2" size={20} />
                  Start Conversation
                </button>
                <p className="text-xs text-gray-400 mt-4 max-w-[200px] mx-auto">
                  Requires microphone access. Powered by Gemini.
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center w-full">
                 {/* Visualizer Animation */}
                 <div className="relative w-32 h-32 flex items-center justify-center mb-8">
                    {/* Ripple effects */}
                    <div className={`absolute inset-0 bg-blue-500 rounded-full opacity-20 ${isTalking ? 'animate-ping' : ''}`}></div>
                    <div className={`absolute inset-2 bg-purple-500 rounded-full opacity-20 ${isListening ? 'animate-pulse' : ''}`}></div>
                    
                    <div className="relative z-10 w-24 h-24 bg-white rounded-full shadow-inner flex items-center justify-center border-4 border-blue-100">
                       {isTalking ? (
                         <Volume2 size={40} className="text-blue-600 animate-bounce" />
                       ) : (
                         <Mic size={40} className="text-purple-600" />
                       )}
                    </div>
                 </div>

                 <div className="text-center space-y-2">
                    <p className="font-semibold text-gray-800">
                      {isTalking ? "AI is speaking..." : "Listening..."}
                    </p>
                    <p className="text-sm text-gray-500">
                      Ask about "CCTV Installation" or "TV Repair"
                    </p>
                 </div>

                 <button
                   onClick={cleanupAudio}
                   className="mt-8 text-red-500 hover:bg-red-50 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                 >
                   End Call
                 </button>
              </div>
            )}
          </div>
          
          <div className="bg-gray-100 p-3 text-center text-xs text-gray-400 border-t">
             Vijay Electronics AI Agent
          </div>
        </div>
      )}
    </div>
  );
};