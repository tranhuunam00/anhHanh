/**
 * Normalizes IELTS Listening Part data structures into the canonical shape
 * consumed by IeltsListeningCam19PartsView and ieltsCopyUtils.
 *
 * Bridges Cambridge 16 Parts 2 & 3 group-based schemas (`multiple_choice`,
 * `pick_multiple`, `matching`, `matching_map`, `flowchart`) and legacy
 * `matchingOptions` into flat typed `items`, `boxOptions`, `flowchartBlock`,
 * and `mapImage`/`mapLetters` without mutating the original data.
 */

const QUESTION_LETTER_LINE_RE = /^([A-Z])(?:[.):\-]\s*|\s+)(.+)$/;
const LETTER_RANGE_RE = /\b([A-Z])\s*[–\-]\s*([A-Z])\b/;

/**
 * Formats a Cambridge-style question range heading like "Questions 21–22".
 * @param {number[]|undefined} numbers
 * @param {string|undefined} instructions
 * @returns {string}
 */
export function formatListeningGroupHeader(numbers, instructions = "") {
  const cleanInst = typeof instructions === "string" ? instructions.trim() : "";
  if (!Array.isArray(numbers) || numbers.length === 0) {
    return cleanInst;
  }
  const sorted = [...numbers].filter((n) => typeof n === "number").sort((a, b) => a - b);
  if (sorted.length === 0) return cleanInst;

  const rangeLabel =
    sorted.length === 1
      ? `Question ${sorted[0]}`
      : sorted.length === 2 && sorted[1] === sorted[0] + 1
        ? `Questions ${sorted[0]} and ${sorted[1]}`
        : `Questions ${sorted[0]}–${sorted[sorted.length - 1]}`;

  if (!cleanInst) return rangeLabel;
  if (/^questions?\s+\d+/i.test(cleanInst)) return cleanInst;
  return `${rangeLabel}: ${cleanInst}`;
}

/**
 * Extracts a letter range (e.g. A-I) from instructions text.
 * @param {string} instructions
 * @param {string[]} fallback
 * @returns {string[]}
 */
export function extractLetterRange(instructions, fallback = ["A", "B", "C", "D", "E", "F", "G", "H"]) {
  if (typeof instructions !== "string" || !instructions) return fallback;
  const match = instructions.match(LETTER_RANGE_RE);
  if (!match) return fallback;

  const startCode = match[1].charCodeAt(0);
  const endCode = match[2].charCodeAt(0);
  if (endCode < startCode || endCode - startCode > 25) return fallback;

  const letters = [];
  for (let code = startCode; code <= endCode; code++) {
    letters.push(String.fromCharCode(code));
  }
  return letters;
}

/**
 * Splits an embedded reference box (e.g. "Opinions:\nA ...\nB ...") out of
 * matching instructions so it renders as a structured option box & dropdown list.
 * @param {string} instructions
 * @returns {{ cleanInstructions: string, boxTitle: string, boxOptions: string[] }}
 */
export function extractMatchingBoxFromInstructions(instructions) {
  if (typeof instructions !== "string" || !instructions.trim()) {
    return { cleanInstructions: "", boxTitle: "", boxOptions: [] };
  }

  const lines = instructions.split(/\r?\n/);
  const firstOptionIdx = lines.findIndex((line) => QUESTION_LETTER_LINE_RE.test(line.trim()));
  if (firstOptionIdx === -1) {
    return { cleanInstructions: instructions.trim(), boxTitle: "", boxOptions: [] };
  }

  const boxOptions = [];
  for (let i = firstOptionIdx; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (!trimmed) continue;
    if (QUESTION_LETTER_LINE_RE.test(trimmed)) {
      boxOptions.push(trimmed);
    } else if (boxOptions.length > 0) {
      break;
    }
  }

  if (boxOptions.length < 2) {
    return { cleanInstructions: instructions.trim(), boxTitle: "", boxOptions: [] };
  }

  let headerCutIdx = firstOptionIdx;
  let boxTitle = "";
  for (let i = firstOptionIdx - 1; i >= 0; i--) {
    const prev = lines[i].trim();
    if (!prev) {
      headerCutIdx = i;
      continue;
    }
    const isShortColonHeader = /^[A-Za-z][^.\n]{0,60}:$/.test(prev);
    const isStandaloneBoxHeader =
      i > 0 &&
      !lines[i - 1].trim() &&
      /^[A-Za-z][^.\n?!]{0,60}$/.test(prev) &&
      !/^(?:Write|Choose)\b/i.test(prev);
    if (isShortColonHeader || isStandaloneBoxHeader) {
      boxTitle = prev.replace(/:$/, "").trim();
      headerCutIdx = i;
    }
    break;
  }

  const cleanInstructions = lines
    .slice(0, headerCutIdx)
    .join("\n")
    .trim();

  return { cleanInstructions, boxTitle, boxOptions };
}

/**
 * Cleans pick-multiple question prompt and separates header vs actual question text.
 * @param {string} instructions
 * @param {string} rawItemQuestion
 * @returns {{ headerInst: string, questionText: string }}
 */
function splitPickMultiplePrompt(instructions = "", rawItemQuestion = "") {
  const cleanItemQ = typeof rawItemQuestion === "string"
    ? rawItemQuestion.replace(/\s*\((?:second choice|\d+\s+of\s+\d+)\)\s*$/i, "").trim()
    : "";

  const lines = typeof instructions === "string"
    ? instructions.split(/\r?\n/).map((l) => l.trim()).filter(Boolean)
    : [];

  if (lines.length >= 2) {
    return {
      headerInst: lines[0],
      questionText: lines.slice(1).join(" ")
    };
  }
  return {
    headerInst: lines[0] || "",
    questionText: cleanItemQ || lines[0] || ""
  };
}

/**
 * Normalizes a single group object into typed items / blocks.
 * @param {object} group
 * @param {object} ctx
 */
function processGroup(group, ctx) {
  if (!group || typeof group !== "object") return;
  const gt = String(group.groupType || "").toLowerCase();
  const groupItems = Array.isArray(group.items) ? group.items : [];

  if (gt === "multiple_choice") {
    const header = formatListeningGroupHeader(group.numbers, group.instructions);
    groupItems.forEach((it, idx) => {
      ctx.items.push({
        ...it,
        type: it.type || "multiple_choice",
        groupHeader: it.groupHeader || (idx === 0 ? header : undefined)
      });
    });
    return;
  }

  if (gt === "pick_multiple" || gt === "choose_two") {
    const nums = Array.isArray(group.numbers) && group.numbers.length >= 2
      ? group.numbers
      : groupItems.map((it) => it.number).filter((n) => typeof n === "number");
    if (nums.length < 2) return;

    const [q1, q2] = nums;
    const firstRaw = groupItems.find((it) => it.number === q1) || groupItems[0] || {};
    const secondRaw = groupItems.find((it) => it.number === q2) || groupItems[1] || {};
    const { headerInst, questionText } = splitPickMultiplePrompt(group.instructions, firstRaw.question);
    const options = group.options || firstRaw.options || [];
    const answers = firstRaw.answers || group.answers || [];
    const header = formatListeningGroupHeader([q1, q2], headerInst);

    ctx.items.push({
      ...firstRaw,
      number: q1,
      type: "choose_two",
      pairNumber: q2,
      groupHeader: header,
      question: questionText,
      options,
      answers,
      acceptedAnswers: firstRaw.acceptedAnswers || answers
    });
    ctx.items.push({
      ...secondRaw,
      number: q2,
      type: "choose_two",
      pairNumber: q1,
      question: questionText,
      options,
      answers,
      acceptedAnswers: secondRaw.acceptedAnswers || answers
    });
    return;
  }

  if (gt === "matching") {
    const { cleanInstructions, boxTitle, boxOptions: parsedBox } = extractMatchingBoxFromInstructions(group.instructions);
    const resolvedBoxOptions =
      group.boxOptions ||
      group.matchingOptions ||
      (parsedBox.length > 0 ? parsedBox : null) ||
      group.options ||
      extractLetterRange(group.instructions);

    if (!ctx.boxOptions && resolvedBoxOptions.length > 0) {
      ctx.boxOptions = resolvedBoxOptions;
    }
    if (!ctx.boxTitle && (group.boxTitle || boxTitle)) {
      ctx.boxTitle = group.boxTitle || boxTitle;
    }

    const header = formatListeningGroupHeader(group.numbers, cleanInstructions);
    groupItems.forEach((it, idx) => {
      ctx.items.push({
        ...it,
        type: it.type || "matching",
        question: it.question || it.statement || it.title || "",
        options: it.options || resolvedBoxOptions,
        groupHeader: it.groupHeader || (idx === 0 ? header : undefined)
      });
    });
    return;
  }

  if (gt === "matching_map" || gt === "map_labeling") {
    if (group.imageUrl && !ctx.mapImage) {
      ctx.mapImage = group.imageUrl;
    }
    const letters = group.mapLetters || extractLetterRange(group.instructions);
    if (!ctx.mapLetters) {
      ctx.mapLetters = letters;
    }
    if (!ctx.mapTitle && group.title) {
      ctx.mapTitle = group.title;
    }
    if (!ctx.mapInstructions && group.instructions) {
      ctx.mapInstructions = group.instructions;
    }

    groupItems.forEach((it) => {
      ctx.items.push({
        ...it,
        type: "map_labeling",
        question: it.question || it.statement || it.feature || "",
        options: it.options || letters
      });
    });
    return;
  }

  if (gt === "flowchart" || gt === "flow_chart" || gt === "flowchart_completion") {
    const stepNumbers = Array.isArray(group.steps)
      ? group.steps.map((s) => s?.number).filter((n) => typeof n === "number")
      : [];
    const nums = group.numbers || stepNumbers;
    ctx.flowchartBlock = {
      groupTitle: formatListeningGroupHeader(nums, ""),
      instructions: group.instructions || "",
      title: group.title || "",
      boxTitle: group.boxTitle || "",
      boxOptions: group.boxOptions || [],
      steps: Array.isArray(group.steps) ? group.steps : []
    };
    return;
  }

  // Fallback for unexpected typed group items
  groupItems.forEach((it) => {
    if (it && typeof it === "object") {
      ctx.items.push(it);
    }
  });
}

/**
 * Returns a normalized copy of an IELTS Listening part ready for data-driven rendering.
 * Preserves parts that already follow the Cam 17-19 schema.
 * @param {object|null|undefined} part
 * @returns {object|null}
 */
export function normalizeListeningPart(part) {
  if (!part || typeof part !== "object") return null;

  const hasGroups = Array.isArray(part.groups) && part.groups.length > 0;
  if (!hasGroups) {
    if (Array.isArray(part.matchingOptions)) {
      const boxOptions = Array.isArray(part.boxOptions) ? part.boxOptions : part.matchingOptions;
      const items = Array.isArray(part.items)
        ? part.items.map((it) =>
            it?.type === "matching"
              ? {
                  ...it,
                  question: it.question || it.statement || it.title || "",
                  options: it.options || boxOptions
                }
              : it
          )
        : part.items;
      return {
        ...part,
        boxOptions,
        ...(items ? { items } : {})
      };
    }
    return part;
  }

  const ctx = {
    items: [],
    boxOptions: part.boxOptions || part.matchingOptions || null,
    boxTitle: part.boxTitle || "",
    mapImage: part.mapImage || "",
    mapLetters: part.mapLetters || null,
    mapTitle: part.mapTitle || "",
    mapInstructions: part.mapInstructions || "",
    flowchartBlock: part.flowchartBlock || null
  };

  part.groups.forEach((g) => processGroup(g, ctx));

  const fallbackBoxOptions = Array.isArray(ctx.boxOptions) ? ctx.boxOptions : undefined;

  return {
    ...part,
    ...(ctx.mapImage ? { mapImage: ctx.mapImage } : {}),
    ...(ctx.mapLetters ? { mapLetters: ctx.mapLetters } : {}),
    ...(ctx.mapTitle ? { mapTitle: ctx.mapTitle } : {}),
    ...(ctx.mapInstructions ? { mapInstructions: ctx.mapInstructions } : {}),
    ...(fallbackBoxOptions ? { boxOptions: fallbackBoxOptions } : {}),
    ...(ctx.boxTitle ? { boxTitle: ctx.boxTitle } : {}),
    ...(ctx.flowchartBlock ? { flowchartBlock: ctx.flowchartBlock } : {}),
    items: ctx.items
  };
}
