import { listeningParts12 } from "./cambridge13Test1ListeningParts12.js";
import { listeningParts34 } from "./cambridge13Test1ListeningParts34.js";

export const cambridge13Test1Listening = {
  testId: "cambridge-13-test-1",
  title: "Cambridge IELTS 13 - Test 1 - Listening",
  audioUrl: "/audio/Cambridge 13 - Test 1.mp3",
  fallbackAudioUrl: "/audio/cambridge13/split/Test1 Part1.mp3",
  parts: [...listeningParts12, ...listeningParts34]
};
