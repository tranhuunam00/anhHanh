import { cambridge11Test2Listening } from "./cambridge11Test2Listening.js";
import { cambridge11Test2Reading } from "./cambridge11Test2Reading.js";
import { cambridge11Test2Writing } from "./cambridge11Test2Writing.js";
import { cambridge11Test2Speaking } from "./cambridge11Test2Speaking.js";

export const cambridge11Test2 = {
  id: "cambridge-11-test-2",
  title: "Cambridge IELTS 11 - Test 2",
  sourceBook: "Cambridge IELTS 11 Academic",
  difficulty: "Academic",
  durationMinutes: 165,
  skills: {
    listening: cambridge11Test2Listening,
    reading: cambridge11Test2Reading,
    writing: cambridge11Test2Writing,
    speaking: cambridge11Test2Speaking
  }
};
