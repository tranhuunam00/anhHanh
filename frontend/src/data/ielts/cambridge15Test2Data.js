import { cambridge15Test2Listening } from "./cambridge15Test2Listening.js";
import { cambridge15Test2Reading } from "./cambridge15Test2Reading.js";
import { cambridge15Test2Writing } from "./cambridge15Test2Writing.js";
import { cambridge15Test2Speaking } from "./cambridge15Test2Speaking.js";

export const cambridge15Test2 = {
  id: "cambridge-15-test-2",
  title: "Cambridge IELTS 15 - Test 2",
  book: "Cambridge IELTS 15",
  testNumber: 2,
  pages: "31-51",
  skills: {
    listening: cambridge15Test2Listening,
    reading: cambridge15Test2Reading,
    writing: cambridge15Test2Writing,
    speaking: cambridge15Test2Speaking
  }
};
