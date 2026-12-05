import { cambridge12Test1Listening } from "./cambridge12Test1Listening.js";
import { cambridge12Test1Reading } from "./cambridge12Test1Reading.js";
import { cambridge12Test1Writing } from "./cambridge12Test1Writing.js";
import { cambridge12Test1Speaking } from "./cambridge12Test1Speaking.js";

export const cambridge12Test1 = {
  id: "cambridge-12-test-1",
  title: "Cambridge IELTS 12 - Test 1",
  sourceBook: "Cambridge IELTS 12 Academic",
  difficulty: "Academic",
  durationMinutes: 165,
  skills: {
    listening: cambridge12Test1Listening,
    reading: cambridge12Test1Reading,
    writing: cambridge12Test1Writing,
    speaking: cambridge12Test1Speaking
  }
};
