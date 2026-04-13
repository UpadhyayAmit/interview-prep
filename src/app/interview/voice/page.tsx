import { VoiceRecorder } from "@/components/voice/recorder";

export default function VoiceInterviewPage() {
  return (
    <div className="pt-8 flex flex-col items-center">
      <div className="mb-8 w-full max-w-2xl px-4 text-center">
        <h1 className="text-3xl font-bold text-white tracking-tight">Voice Mock Interview</h1>
        <p className="text-slate-400 mt-2">Practice speaking out loud. Your recordings are saved for self-review.</p>
      </div>
      <VoiceRecorder />
    </div>
  );
}
