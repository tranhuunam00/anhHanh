import { listeningParts12 } from "./cambridge12Test4ListeningParts12.js";
import { listeningParts34 } from "./cambridge12Test4ListeningParts34.js";

export const cambridge12Test4Listening = {
  testId: "cambridge-12-test-4",
  title: "Cambridge IELTS 12 - Test 4 - Listening",
  audioUrl: "/audio/Cambridge 12 - Test 4.mp3",
  fallbackAudioUrl: "/audio/cambridge12/split/Test4 Part1.mp3",
  parts: [...listeningParts12, ...listeningParts34]
};
