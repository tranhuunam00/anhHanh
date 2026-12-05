import { cambridge12Test4Listening } from "./cambridge12Test4Listening.js";
import { cambridge12Test4Reading } from "./cambridge12Test4Reading.js";
import { cambridge12Test4Writing } from "./cambridge12Test4Writing.js";
import { cambridge12Test4Speaking } from "./cambridge12Test4Speaking.js";

export const cambridge12Test4 = {
  id: "cambridge-12-test-4",
  title: "Cambridge IELTS 12 - Test 4",
  sourceBook: "Cambridge IELTS 12 Academic",
  difficulty: "Academic",
  durationMinutes: 165,
  skills: {
    listening: cambridge12Test4Listening,
    reading: cambridge12Test4Reading,
    writing: cambridge12Test4Writing,
    speaking: cambridge12Test4Speaking
  }
};
