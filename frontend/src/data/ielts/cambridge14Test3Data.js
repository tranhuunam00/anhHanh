import { cambridge14Test3Listening } from "./cambridge14Test3Listening.js";
import { cambridge14Test3Reading } from "./cambridge14Test3Reading.js";
import { cambridge14Test3Writing } from "./cambridge14Test3Writing.js";
import { cambridge14Test3Speaking } from "./cambridge14Test3Speaking.js";

export const cambridge14Test3 = {
  id: "cambridge-14-test-3",
  title: "Cambridge IELTS 14 - Test 3",
  book: "Cambridge IELTS 14",
  testNumber: 3,
  pages: "53-74",
  skills: {
    listening: cambridge14Test3Listening,
    reading: cambridge14Test3Reading,
    writing: cambridge14Test3Writing,
    speaking: cambridge14Test3Speaking
  }
};
