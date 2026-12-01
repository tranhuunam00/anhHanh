import { cambridge14Test2Listening } from "./cambridge14Test2Listening.js";
import { cambridge14Test2Reading } from "./cambridge14Test2Reading.js";
import { cambridge14Test2Writing } from "./cambridge14Test2Writing.js";
import { cambridge14Test2Speaking } from "./cambridge14Test2Speaking.js";

export const cambridge14Test2 = {
  id: "cambridge-14-test-2",
  title: "Cambridge IELTS 14 - Test 2",
  book: "Cambridge IELTS 14",
  testNumber: 2,
  pages: "32-52",
  skills: {
    listening: cambridge14Test2Listening,
    reading: cambridge14Test2Reading,
    writing: cambridge14Test2Writing,
    speaking: cambridge14Test2Speaking
  }
};
