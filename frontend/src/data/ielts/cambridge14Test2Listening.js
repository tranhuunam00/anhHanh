import { listeningParts12 } from "./cambridge14Test2ListeningParts12.js";
import { listeningParts34 } from "./cambridge14Test2ListeningParts34.js";

export const cambridge14Test2Listening = {
  testId: "cambridge-14-test-2",
  title: "Cambridge IELTS 14 - Test 2 - Listening",
  audioUrl: "/audio/Cambridge 14 - Test 2.mp3",
  fallbackAudioUrl: "/audio/cambridge14/split/Test2 Part1.mp3",
  parts: [...listeningParts12, ...listeningParts34]
};
