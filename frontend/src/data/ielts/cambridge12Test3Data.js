import { cambridge12Test3Listening } from "./cambridge12Test3Listening.js";
import { cambridge12Test3Reading } from "./cambridge12Test3Reading.js";
import { cambridge12Test3Writing } from "./cambridge12Test3Writing.js";
import { cambridge12Test3Speaking } from "./cambridge12Test3Speaking.js";

export const cambridge12Test3 = {
  id: "cambridge-12-test-3",
  title: "Cambridge IELTS 12 - Test 3",
  sourceBook: "Cambridge IELTS 12 Academic",
  difficulty: "Academic",
  durationMinutes: 165,
  skills: {
    listening: cambridge12Test3Listening,
    reading: cambridge12Test3Reading,
    writing: cambridge12Test3Writing,
    speaking: cambridge12Test3Speaking
  }
};
