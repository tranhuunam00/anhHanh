import { cambridge11Test1 } from "./cambridge11Test1Data.js";
import { cambridge11Test2 } from "./cambridge11Test2Data.js";
import { cambridge11Test3 } from "./cambridge11Test3Data.js";
import { cambridge11Test4 } from "./cambridge11Test4Data.js";
import { cambridge12Test1 } from "./cambridge12Test1Data.js";
import { cambridge12Test2 } from "./cambridge12Test2Data.js";
import { cambridge12Test3 } from "./cambridge12Test3Data.js";
import { cambridge12Test4 } from "./cambridge12Test4Data.js";
import { cambridge13Test1 } from "./cambridge13Test1Data.js";
import { cambridge13Test2 } from "./cambridge13Test2Data.js";
import { cambridge13Test3 } from "./cambridge13Test3Data.js";
import { cambridge13Test4 } from "./cambridge13Test4Data.js";
import { cambridge14Test1 } from "./cambridge14Test1Data.js";
import { cambridge14Test2 } from "./cambridge14Test2Data.js";
import { cambridge14Test3 } from "./cambridge14Test3Data.js";
import { cambridge14Test4 } from "./cambridge14Test4Data.js";
import { cambridge15Test1 } from "./cambridge15Test1Data.js";
import { cambridge15Test2 } from "./cambridge15Test2Data.js";
import { cambridge15Test3 } from "./cambridge15Test3Data.js";
import { cambridge15Test4 } from "./cambridge15Test4Data.js";
import { cambridge16Test1 } from "./cambridge16Test1Data.js";
import { cambridge16Test2 } from "./cambridge16Test2Data.js";
import { cambridge16Test3 } from "./cambridge16Test3Data.js";
import { cambridge16Test4 } from "./cambridge16Test4Data.js";
import { cambridge17Test1 } from "./cambridge17Test1Data.js";
import { cambridge17Test2 } from "./cambridge17Test2Data.js";
import { cambridge17Test3 } from "./cambridge17Test3Data.js";
import { cambridge17Test4 } from "./cambridge17Test4Data.js";
import { cambridge18Test1 } from "./cambridge18Test1Data.js";
import { cambridge18Test2 } from "./cambridge18Test2Data.js";
import { cambridge18Test3 } from "./cambridge18Test3Data.js";
import { cambridge18Test4 } from "./cambridge18Test4Data.js";
import { cambridge19Test1 } from "./cambridge19Test1Data.js";
import { cambridge19Test2 } from "./cambridge19Test2Data.js";
import { cambridge19Test3 } from "./cambridge19Test3Data.js";
import { cambridge19Test4 } from "./cambridge19Test4Data.js";
import { cambridge20Test1 } from "./cambridge20Test1Data.js";
import { cambridge20Test2 } from "./cambridge20Test2Data.js";
import { cambridge20Test3 } from "./cambridge20Test3Data.js";
import { cambridge20Test4 } from "./cambridge20Test4Data.js";
import { cambridge21Test1 } from "./cambridge21Test1Data.js";
import { cambridge21Test2 } from "./cambridge21Test2Data.js";
import { cambridge21Test3 } from "./cambridge21Test3Data.js";
import { cambridge21Test4 } from "./cambridge21Test4Data.js";

/**
 * Builds the 4 catalogue entries for a Cambridge IELTS Academic book.
 * @param {number} bookNumber - Cambridge book number (e.g. 11..21)
 * @param {Array<[string, object]>} entries - Array of [pages, testData] pairs for Tests 1..4
 * @returns {Array<object>}
 */
export function createCambridgeBookTests(bookNumber, entries) {
  if (!Number.isInteger(bookNumber) || bookNumber <= 0) {
    throw new RangeError("bookNumber must be a positive integer");
  }
  if (!Array.isArray(entries)) {
    throw new TypeError("entries must be an array of [pages, data] tuples");
  }
  return entries.map(([pages, data], idx) => {
    const testNumber = idx + 1;
    return {
      id: `cambridge-${bookNumber}-test-${testNumber}`,
      title: `Cambridge IELTS ${bookNumber} - Test ${testNumber}`,
      badge: "Đầy đủ 4 kỹ năng",
      book: `Cambridge ${bookNumber}`,
      testNumber,
      pages,
      audioAvailable: true,
      data
    };
  });
}

export const IELTS_TESTS = [
  ...createCambridgeBookTests(11, [
    ["Trang 10 - 32", cambridge11Test1],
    ["Trang 33 - 56", cambridge11Test2],
    ["Trang 57 - 79", cambridge11Test3],
    ["Trang 80 - 102", cambridge11Test4]
  ]),
  ...createCambridgeBookTests(12, [
    ["Trang 10 - 29", cambridge12Test1],
    ["Trang 30 - 52", cambridge12Test2],
    ["Trang 53 - 73", cambridge12Test3],
    ["Trang 74 - 93", cambridge12Test4]
  ]),
  ...createCambridgeBookTests(13, [
    ["Trang 10 - 31", cambridge13Test1],
    ["Trang 32 - 53", cambridge13Test2],
    ["Trang 54 - 75", cambridge13Test3],
    ["Trang 76 - 96", cambridge13Test4]
  ]),
  ...createCambridgeBookTests(14, [
    ["Trang 10 - 31", cambridge14Test1],
    ["Trang 32 - 52", cambridge14Test2],
    ["Trang 53 - 74", cambridge14Test3],
    ["Trang 75 - 96", cambridge14Test4]
  ]),
  ...createCambridgeBookTests(15, [
    ["Trang 10 - 30", cambridge15Test1],
    ["Trang 31 - 51", cambridge15Test2],
    ["Trang 52 - 73", cambridge15Test3],
    ["Trang 74 - 95", cambridge15Test4]
  ]),
  ...createCambridgeBookTests(16, [
    ["Trang 10 - 32", cambridge16Test1],
    ["Trang 33 - 55", cambridge16Test2],
    ["Trang 56 - 76", cambridge16Test3],
    ["Trang 77 - 98", cambridge16Test4]
  ]),
  ...createCambridgeBookTests(17, [
    ["Trang 10 - 30", cambridge17Test1],
    ["Trang 31 - 52", cambridge17Test2],
    ["Trang 53 - 74", cambridge17Test3],
    ["Trang 75 - 95", cambridge17Test4]
  ]),
  ...createCambridgeBookTests(18, [
    ["Trang 10 - 33", cambridge18Test1],
    ["Trang 34 - 56", cambridge18Test2],
    ["Trang 57 - 79", cambridge18Test3],
    ["Trang 80 - 100", cambridge18Test4]
  ]),
  ...createCambridgeBookTests(19, [
    ["Trang 10 - 32", cambridge19Test1],
    ["Trang 33 - 55", cambridge19Test2],
    ["Trang 56 - 78", cambridge19Test3],
    ["Trang 79 - 102", cambridge19Test4]
  ]),
  ...createCambridgeBookTests(20, [
    ["Trang 10 - 33", cambridge20Test1],
    ["Trang 34 - 58", cambridge20Test2],
    ["Trang 79 - 110", cambridge20Test3],
    ["Trang 116 - 145", cambridge20Test4]
  ]),
  ...createCambridgeBookTests(21, [
    ["Trang 10 - 31", cambridge21Test1],
    ["Trang 32 - 53", cambridge21Test2],
    ["Trang 54 - 74", cambridge21Test3],
    ["Trang 75 - 96", cambridge21Test4]
  ])
];

export const getDefaultIeltsTest = () => IELTS_TESTS[0];

export const getIeltsTestById = (id) => {
  return IELTS_TESTS.find((t) => t.id === id) || IELTS_TESTS[0];
};
