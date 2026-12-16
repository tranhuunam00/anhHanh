import { listeningParts12 } from "./cambridge11Test4ListeningParts12.js";
import { listeningParts34 } from "./cambridge11Test4ListeningParts34.js";

export const cambridge11Test4Listening = {
  testId: "cambridge-11-test-4",
  title: "Cambridge IELTS 11 - Test 4 - Listening",
  audioUrl: "/audio/Cambridge 11 - Test 4.mp3",
  fallbackAudioUrl: "/audio/cambridge11/split/Test4 Part1.mp3",
  parts: [...listeningParts12, ...listeningParts34]
};
