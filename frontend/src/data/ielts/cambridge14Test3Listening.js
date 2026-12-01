import { listeningParts12 } from "./cambridge14Test3ListeningParts12.js";
import { listeningParts34 } from "./cambridge14Test3ListeningParts34.js";

export const cambridge14Test3Listening = {
  testId: "cambridge-14-test-3",
  title: "Cambridge IELTS 14 - Test 3 - Listening",
  audioUrl: "/audio/Cambridge 14 - Test 3.mp3",
  fallbackAudioUrl: "/audio/cambridge14/split/Test3 Part1.mp3",
  parts: [...listeningParts12, ...listeningParts34]
};
