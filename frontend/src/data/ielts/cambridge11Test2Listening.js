import { listeningParts12 } from "./cambridge11Test2ListeningParts12.js";
import { listeningParts34 } from "./cambridge11Test2ListeningParts34.js";

export const cambridge11Test2Listening = {
  testId: "cambridge-11-test-2",
  title: "Cambridge IELTS 11 - Test 2 - Listening",
  audioUrl: "/audio/Cambridge 11 - Test 2.mp3",
  fallbackAudioUrl: "/audio/cambridge11/split/Test2 Part1.mp3",
  parts: [...listeningParts12, ...listeningParts34]
};
