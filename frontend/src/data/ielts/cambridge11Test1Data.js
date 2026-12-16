import { cambridge11Test1Listening } from "./cambridge11Test1Listening.js";
import { cambridge11Test1Reading } from "./cambridge11Test1Reading.js";
import { cambridge11Test1Writing } from "./cambridge11Test1Writing.js";
import { cambridge11Test1Speaking } from "./cambridge11Test1Speaking.js";

export const cambridge11Test1 = {
  id: "cambridge-11-test-1",
  title: "Cambridge IELTS 11 - Test 1",
  sourceBook: "Cambridge IELTS 11 Academic",
  difficulty: "Academic",
  durationMinutes: 165,
  skills: {
    listening: cambridge11Test1Listening,
    reading: cambridge11Test1Reading,
    writing: cambridge11Test1Writing,
    speaking: cambridge11Test1Speaking
  }
};
