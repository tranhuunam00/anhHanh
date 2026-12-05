import { cambridge13Test1Listening } from "./cambridge13Test1Listening.js";
import { cambridge13Test1Reading } from "./cambridge13Test1Reading.js";
import { cambridge13Test1Writing } from "./cambridge13Test1Writing.js";
import { cambridge13Test1Speaking } from "./cambridge13Test1Speaking.js";

export const cambridge13Test1 = {
  id: "cambridge-13-test-1",
  title: "Cambridge IELTS 13 - Test 1",
  book: "Cambridge IELTS 13",
  testNumber: 1,
  pages: "10-31",
  skills: {
    listening: cambridge13Test1Listening,
    reading: cambridge13Test1Reading,
    writing: cambridge13Test1Writing,
    speaking: cambridge13Test1Speaking
  }
};
