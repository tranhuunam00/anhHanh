import { listeningParts12 } from "./cambridge15Test4ListeningParts12.js";
import { listeningParts34 } from "./cambridge15Test4ListeningParts34.js";

export const cambridge15Test4Listening = {
  testId: "cambridge-15-test-4",
  title: "Cambridge IELTS 15 - Test 4 - Listening",
  audioUrl: "/audio/Cambridge 15 - Test 4.mp3",
  fallbackAudioUrl: "/audio/cambridge15/split/Test4 Part1.mp3",
  parts: [...listeningParts12, ...listeningParts34]
};
