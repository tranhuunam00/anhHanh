import { cambridge15Test4Listening } from "./cambridge15Test4Listening.js";
import { cambridge15Test4Reading } from "./cambridge15Test4Reading.js";
import { cambridge15Test4Writing } from "./cambridge15Test4Writing.js";
import { cambridge15Test4Speaking } from "./cambridge15Test4Speaking.js";

export const cambridge15Test4 = {
  id: "cambridge-15-test-4",
  title: "Cambridge IELTS 15 - Test 4",
  book: "Cambridge IELTS 15",
  testNumber: 4,
  pages: "74-95",
  skills: {
    listening: cambridge15Test4Listening,
    reading: cambridge15Test4Reading,
    writing: cambridge15Test4Writing,
    speaking: cambridge15Test4Speaking
  }
};
