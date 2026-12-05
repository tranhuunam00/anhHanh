import { listeningParts12 } from "./cambridge12Test2ListeningParts12.js";
import { listeningParts34 } from "./cambridge12Test2ListeningParts34.js";

export const cambridge12Test2Listening = {
  testId: "cambridge-12-test-2",
  title: "Cambridge IELTS 12 - Test 2 - Listening",
  audioUrl: "/audio/Cambridge 12 - Test 2.mp3",
  fallbackAudioUrl: "/audio/cambridge12/split/Test2 Part1.mp3",
  parts: [...listeningParts12, ...listeningParts34]
};
