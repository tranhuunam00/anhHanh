import { listeningParts12 } from "./cambridge15Test2ListeningParts12.js";
import { listeningParts34 } from "./cambridge15Test2ListeningParts34.js";

export const cambridge15Test2Listening = {
  testId: "cambridge-15-test-2",
  title: "Cambridge IELTS 15 - Test 2 - Listening",
  audioUrl: "/audio/Cambridge 15 - Test 2.mp3",
  fallbackAudioUrl: "/audio/cambridge15/split/Test2 Part1.mp3",
  parts: [...listeningParts12, ...listeningParts34]
};
