import { listeningParts12 } from "./cambridge14Test1ListeningParts12.js";
import { listeningParts34 } from "./cambridge14Test1ListeningParts34.js";

export const cambridge14Test1Listening = {
  testId: "cambridge-14-test-1",
  title: "Cambridge IELTS 14 - Test 1 - Listening",
  audioUrl: "/audio/Cambridge 14 - Test 1.mp3",
  fallbackAudioUrl: "/audio/cambridge14/split/Test1 Part1.mp3",
  parts: [...listeningParts12, ...listeningParts34]
};
