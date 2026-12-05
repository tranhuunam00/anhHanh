import { listeningParts12 } from "./cambridge12Test3ListeningParts12.js";
import { listeningParts34 } from "./cambridge12Test3ListeningParts34.js";

export const cambridge12Test3Listening = {
  testId: "cambridge-12-test-3",
  title: "Cambridge IELTS 12 - Test 3 - Listening",
  audioUrl: "/audio/Cambridge 12 - Test 3.mp3",
  fallbackAudioUrl: "/audio/cambridge12/split/Test3 Part1.mp3",
  parts: [...listeningParts12, ...listeningParts34]
};
