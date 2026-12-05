import { cambridge13Test3Listening } from "./cambridge13Test3Listening.js";
import { cambridge13Test3Reading } from "./cambridge13Test3Reading.js";
import { cambridge13Test3Writing } from "./cambridge13Test3Writing.js";
import { cambridge13Test3Speaking } from "./cambridge13Test3Speaking.js";

export const cambridge13Test3 = {
  id: "cambridge-13-test-3",
  title: "Cambridge IELTS 13 - Test 3",
  book: "Cambridge IELTS 13",
  testNumber: 3,
  pages: "54-75",
  skills: {
    listening: cambridge13Test3Listening,
    reading: cambridge13Test3Reading,
    writing: cambridge13Test3Writing,
    speaking: cambridge13Test3Speaking
  }
};
