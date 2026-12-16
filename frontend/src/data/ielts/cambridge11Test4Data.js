import { cambridge11Test4Listening } from "./cambridge11Test4Listening.js";
import { cambridge11Test4Reading } from "./cambridge11Test4Reading.js";
import { cambridge11Test4Writing } from "./cambridge11Test4Writing.js";
import { cambridge11Test4Speaking } from "./cambridge11Test4Speaking.js";

export const cambridge11Test4 = {
  id: "cambridge-11-test-4",
  title: "Cambridge IELTS 11 - Test 4",
  sourceBook: "Cambridge IELTS 11 Academic",
  difficulty: "Academic",
  durationMinutes: 165,
  skills: {
    listening: cambridge11Test4Listening,
    reading: cambridge11Test4Reading,
    writing: cambridge11Test4Writing,
    speaking: cambridge11Test4Speaking
  }
};
