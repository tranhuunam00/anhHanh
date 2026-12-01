import { cambridge15Test1Listening } from "./cambridge15Test1Listening.js";
import { cambridge15Test1Reading } from "./cambridge15Test1Reading.js";
import { cambridge15Test1Writing } from "./cambridge15Test1Writing.js";
import { cambridge15Test1Speaking } from "./cambridge15Test1Speaking.js";

export const cambridge15Test1 = {
  id: "cambridge-15-test-1",
  title: "Cambridge IELTS 15 - Test 1",
  book: "Cambridge IELTS 15",
  testNumber: 1,
  pages: "10-30",
  skills: {
    listening: cambridge15Test1Listening,
    reading: cambridge15Test1Reading,
    writing: cambridge15Test1Writing,
    speaking: cambridge15Test1Speaking
  }
};
