import { listeningParts12 } from "./cambridge13Test4ListeningParts12.js";
import { listeningParts34 } from "./cambridge13Test4ListeningParts34.js";

export const cambridge13Test4Listening = {
  testId: "cambridge-13-test-4",
  title: "Cambridge IELTS 13 - Test 4 - Listening",
  audioUrl: "/audio/Cambridge 13 - Test 4.mp3",
  fallbackAudioUrl: "/audio/cambridge13/split/Test4 Part1.mp3",
  parts: [...listeningParts12, ...listeningParts34]
};
