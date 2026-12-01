import { listeningParts12 } from "./cambridge15Test3ListeningParts12.js";
import { listeningParts34 } from "./cambridge15Test3ListeningParts34.js";

export const cambridge15Test3Listening = {
  testId: "cambridge-15-test-3",
  title: "Cambridge IELTS 15 - Test 3 - Listening",
  audioUrl: "/audio/Cambridge 15 - Test 3.mp3",
  fallbackAudioUrl: "/audio/cambridge15/split/Test3 Part1.mp3",
  parts: [...listeningParts12, ...listeningParts34]
};
