import { cambridge12Test2Listening } from "./cambridge12Test2Listening.js";
import { cambridge12Test2Reading } from "./cambridge12Test2Reading.js";
import { cambridge12Test2Writing } from "./cambridge12Test2Writing.js";
import { cambridge12Test2Speaking } from "./cambridge12Test2Speaking.js";

export const cambridge12Test2 = {
  id: "cambridge-12-test-2",
  title: "Cambridge IELTS 12 - Test 2",
  sourceBook: "Cambridge IELTS 12 Academic",
  difficulty: "Academic",
  durationMinutes: 165,
  skills: {
    listening: cambridge12Test2Listening,
    reading: cambridge12Test2Reading,
    writing: cambridge12Test2Writing,
    speaking: cambridge12Test2Speaking
  }
};
