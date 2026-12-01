import { listeningParts12 } from "./cambridge15Test1ListeningParts12.js";
import { listeningParts34 } from "./cambridge15Test1ListeningParts34.js";

export const cambridge15Test1Listening = {
  testId: "cambridge-15-test-1",
  title: "Cambridge IELTS 15 - Test 1 - Listening",
  audioUrl: "/audio/Cambridge 15 - Test 1.mp3",
  fallbackAudioUrl: "/audio/cambridge15/split/Test1 Part1.mp3",
  parts: [...listeningParts12, ...listeningParts34]
};
