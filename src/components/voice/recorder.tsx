"use client";

import { useState, useRef, useEffect } from "react";
import { Mic, Square, UploadCloud, RotateCcw } from "lucide-react";
import { createClient } from "@/utils/supabase/client";

export function VoiceRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const supabase = createClient();

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));
        // Stop all tracks to release microphone
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start(200);
      setIsRecording(true);
      setRecordingTime(0);
      
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } catch (err) {
      console.error("Microphone access denied or error:", err);
      alert("Please allow microphone access to use this feature.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  };

  const resetRecording = () => {
    setAudioBlob(null);
    setAudioUrl(null);
    setRecordingTime(0);
  };

  const submitRecording = async () => {
    if (!audioBlob) return;
    setIsUploading(true);
    
    try {
      const fileName = `mock-interview-${Date.now()}.webm`;
      const { data, error } = await supabase
        .storage
        .from('voice-interviews')
        .upload(fileName, audioBlob, { contentType: 'audio/webm' });

      if (error) {
        console.error("Upload error:", error);
        alert("Failed to upload recording. Did you set up the Supabase 'voice-interviews' bucket?");
      } else {
        alert("Recording submitted successfully!");
        resetRecording();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-[calc(100vh-12rem)] max-w-2xl mx-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 w-full flex flex-col items-center text-center shadow-xl">
        <h2 className="text-2xl font-bold text-white mb-2">System Design Explanation</h2>
        <p className="text-slate-400 mb-12">"Explain the trade-offs between SQL and NoSQL databases for a high-traffic messaging application."</p>
        
        {/* Visualization area */}
        <div className="h-32 flex items-center justify-center mb-8 w-full border border-slate-800 rounded-2xl bg-slate-950 overflow-hidden relative">
          {isRecording ? (
            <div className="flex items-center gap-1 h-12">
              {[...Array(12)].map((_, i) => (
                <div 
                  key={i} 
                  className="w-2 bg-cyan-400 rounded-full animate-pulse" 
                  style={{ 
                    height: `${Math.max(20, Math.random() * 100)}%`,
                    animationDelay: `${i * 0.1}s` 
                  }}
                />
              ))}
            </div>
          ) : audioUrl ? (
            <audio src={audioUrl} controls className="w-full max-w-md" />
          ) : (
            <div className="text-slate-600 font-medium">Ready to record</div>
          )}
        </div>

        <div className="text-3xl font-mono text-cyan-400 mb-12 font-bold tracking-widest">
          {formatTime(recordingTime)}
        </div>

        <div className="flex items-center gap-6">
          {!isRecording && !audioBlob && (
            <button 
              onClick={startRecording}
              className="flex items-center justify-center w-20 h-20 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-transform hover:scale-105 shadow-[0_0_30px_rgba(6,182,212,0.3)]"
            >
              <Mic size={32} />
            </button>
          )}

          {isRecording && (
            <button 
              onClick={stopRecording}
              className="flex items-center justify-center w-20 h-20 rounded-full bg-red-500 hover:bg-red-400 text-white transition-transform hover:scale-105 shadow-[0_0_30px_rgba(239,68,68,0.3)] animate-pulse"
            >
              <Square size={28} />
            </button>
          )}

          {audioBlob && !isRecording && (
            <>
              <button 
                onClick={resetRecording}
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
              >
                <RotateCcw size={18} /> Re-record
              </button>
              <button 
                onClick={submitRecording}
                disabled={isUploading}
                className="flex items-center gap-2 px-8 py-3 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold transition disabled:opacity-50"
              >
                {isUploading ? "Uploading..." : <><UploadCloud size={20} /> Submit Answer</>}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
