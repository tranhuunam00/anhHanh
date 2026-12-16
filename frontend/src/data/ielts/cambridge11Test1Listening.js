import { listeningParts12 } from "./cambridge11Test1ListeningParts12.js";
import { listeningParts34 } from "./cambridge11Test1ListeningParts34.js";

export const cambridge11Test1Listening = {
  testId: "cambridge-11-test-1",
  title: "Cambridge IELTS 11 - Test 1 - Listening",
  audioUrl: "/audio/Cambridge 11 - Test 1.mp3",
  fallbackAudioUrl: "/audio/cambridge11/split/Test1 Part1.mp3",
  parts: [...listeningParts12, ...listeningParts34]
};
