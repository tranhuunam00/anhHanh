import { listeningParts12 } from "./cambridge13Test2ListeningParts12.js";
import { listeningParts34 } from "./cambridge13Test2ListeningParts34.js";

export const cambridge13Test2Listening = {
  testId: "cambridge-13-test-2",
  title: "Cambridge IELTS 13 - Test 2 - Listening",
  audioUrl: "/audio/Cambridge 13 - Test 2.mp3",
  fallbackAudioUrl: "/audio/cambridge13/split/Test2 Part1.mp3",
  parts: [...listeningParts12, ...listeningParts34]
};
