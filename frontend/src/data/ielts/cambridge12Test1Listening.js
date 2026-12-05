import { listeningParts12 } from "./cambridge12Test1ListeningParts12.js";
import { listeningParts34 } from "./cambridge12Test1ListeningParts34.js";

export const cambridge12Test1Listening = {
  testId: "cambridge-12-test-1",
  title: "Cambridge IELTS 12 - Test 1 - Listening",
  audioUrl: "/audio/Cambridge 12 - Test 1.mp3",
  fallbackAudioUrl: "/audio/cambridge12/split/Test1 Part1.mp3",
  parts: [...listeningParts12, ...listeningParts34]
};
