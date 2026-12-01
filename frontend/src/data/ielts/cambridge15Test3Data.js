import { cambridge15Test3Listening } from "./cambridge15Test3Listening.js";
import { cambridge15Test3Reading } from "./cambridge15Test3Reading.js";
import { cambridge15Test3Writing } from "./cambridge15Test3Writing.js";
import { cambridge15Test3Speaking } from "./cambridge15Test3Speaking.js";

export const cambridge15Test3 = {
  id: "cambridge-15-test-3",
  title: "Cambridge IELTS 15 - Test 3",
  book: "Cambridge IELTS 15",
  testNumber: 3,
  pages: "52-73",
  skills: {
    listening: cambridge15Test3Listening,
    reading: cambridge15Test3Reading,
    writing: cambridge15Test3Writing,
    speaking: cambridge15Test3Speaking
  }
};
