import { cambridge11Test3Listening } from "./cambridge11Test3Listening.js";
import { cambridge11Test3Reading } from "./cambridge11Test3Reading.js";
import { cambridge11Test3Writing } from "./cambridge11Test3Writing.js";
import { cambridge11Test3Speaking } from "./cambridge11Test3Speaking.js";

export const cambridge11Test3 = {
  id: "cambridge-11-test-3",
  title: "Cambridge IELTS 11 - Test 3",
  sourceBook: "Cambridge IELTS 11 Academic",
  difficulty: "Academic",
  durationMinutes: 165,
  skills: {
    listening: cambridge11Test3Listening,
    reading: cambridge11Test3Reading,
    writing: cambridge11Test3Writing,
    speaking: cambridge11Test3Speaking
  }
};
