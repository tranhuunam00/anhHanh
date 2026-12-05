import { listeningParts12 } from "./cambridge13Test3ListeningParts12.js";
import { listeningParts34 } from "./cambridge13Test3ListeningParts34.js";

export const cambridge13Test3Listening = {
  testId: "cambridge-13-test-3",
  title: "Cambridge IELTS 13 - Test 3 - Listening",
  audioUrl: "/audio/Cambridge 13 - Test 3.mp3",
  fallbackAudioUrl: "/audio/cambridge13/split/Test3 Part1.mp3",
  parts: [...listeningParts12, ...listeningParts34]
};
