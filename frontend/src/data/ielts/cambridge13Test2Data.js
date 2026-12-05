import { cambridge13Test2Listening } from "./cambridge13Test2Listening.js";
import { cambridge13Test2Reading } from "./cambridge13Test2Reading.js";
import { cambridge13Test2Writing } from "./cambridge13Test2Writing.js";
import { cambridge13Test2Speaking } from "./cambridge13Test2Speaking.js";

export const cambridge13Test2 = {
  id: "cambridge-13-test-2",
  title: "Cambridge IELTS 13 - Test 2",
  book: "Cambridge IELTS 13",
  testNumber: 2,
  pages: "32-53",
  skills: {
    listening: cambridge13Test2Listening,
    reading: cambridge13Test2Reading,
    writing: cambridge13Test2Writing,
    speaking: cambridge13Test2Speaking
  }
};
