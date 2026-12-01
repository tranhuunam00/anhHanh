import { cambridge14Test1Listening } from "./cambridge14Test1Listening.js";
import { cambridge14Test1Reading } from "./cambridge14Test1Reading.js";
import { cambridge14Test1Writing } from "./cambridge14Test1Writing.js";
import { cambridge14Test1Speaking } from "./cambridge14Test1Speaking.js";

export const cambridge14Test1 = {
  id: "cambridge-14-test-1",
  title: "Cambridge IELTS 14 - Test 1",
  book: "Cambridge IELTS 14",
  testNumber: 1,
  pages: "10-31",
  skills: {
    listening: cambridge14Test1Listening,
    reading: cambridge14Test1Reading,
    writing: cambridge14Test1Writing,
    speaking: cambridge14Test1Speaking
  }
};
