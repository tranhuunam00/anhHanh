/**
 * IELTS Listening Block Helpers & Question Number Extractors
 */

/**
 * Extract question numbers from a single note/flowchart line descriptor,
 * supporting either a single `{ number }` or inline multi-gap `{ segments }`.
 * @param {Object} line
 * @returns {number[]}
 */
export function extractLineQuestionNumbers(line) {
  const nums = [];
  if (!line || typeof line !== "object") return nums;
  if (typeof line.number === "number") {
    nums.push(line.number);
  }
  if (Array.isArray(line.segments)) {
    for (const seg of line.segments) {
      if (seg && typeof seg === "object" && typeof seg.number === "number") {
        nums.push(seg.number);
      }
    }
  }
  return nums;
}

/**
 * Extract all question numbers handled inside a single block
 * @param {Object} block - noteBlock, formBlock, or tableBlock
 * @returns {number[]} Array of question numbers
 */
export function extractQuestionNumbersFromBlock(block) {
  const nums = [];
  if (!block || typeof block !== "object") return nums;

  if (Array.isArray(block.sections)) {
    for (const sec of block.sections) {
      if (Array.isArray(sec.lines)) {
        for (const line of sec.lines) {
          nums.push(...extractLineQuestionNumbers(line));
        }
      }
    }
  }

  if (Array.isArray(block.fields)) {
    for (const f of block.fields) {
      if (f && typeof f.number === "number") {
        nums.push(f.number);
      }
    }
  }

  if (Array.isArray(block.rows)) {
    for (const r of block.rows) {
      const cells = Array.isArray(r) ? r : Array.isArray(r?.cols) ? r.cols : [];
      for (const cell of cells) {
        const subCells = Array.isArray(cell) ? cell : Array.isArray(cell?.lines) ? cell.lines : [cell];
        for (const item of subCells) {
          if (item && typeof item === "object" && typeof item.number === "number") {
            nums.push(item.number);
          }
        }
      }
    }
  }

  if (Array.isArray(block.steps)) {
    for (const s of block.steps) {
      nums.push(...extractLineQuestionNumbers(s));
      if (Array.isArray(s?.lines)) {
        for (const ln of s.lines) {
          nums.push(...extractLineQuestionNumbers(ln));
        }
      }
    }
  }

  if (nums.length === 0 && Array.isArray(block.questionsRange) && typeof block.questionsRange[0] === "number") {
    nums.push(block.questionsRange[0]);
  }

  return nums;
}

/**
 * Extract all question numbers handled across all blocks in a part
 * @param {Object} part - IELTS part object
 * @returns {Set<number>} Set of handled question numbers
 */
export function extractAllHandledQuestionNumbers(part) {
  const handled = new Set();
  if (!part || typeof part !== "object") return handled;

  if (part.noteBlock) {
    extractQuestionNumbersFromBlock(part.noteBlock).forEach((n) => handled.add(n));
  }
  if (part.formBlock) {
    extractQuestionNumbersFromBlock(part.formBlock).forEach((n) => handled.add(n));
  }
  if (part.tableBlock) {
    extractQuestionNumbersFromBlock(part.tableBlock).forEach((n) => handled.add(n));
  }
  if (part.flowchartBlock) {
    extractQuestionNumbersFromBlock(part.flowchartBlock).forEach((n) => handled.add(n));
  }
  if (Array.isArray(part.contentBlocks)) {
    for (const b of part.contentBlocks) {
      extractQuestionNumbersFromBlock(b).forEach((n) => handled.add(n));
    }
  }
  return handled;
}

/**
 * Computes layout flags, cleaned prefix, and left padding for a listening note-block question line.
 * Supports subheadings, en-dash sub-items, and continuation indents (`noMarker` / `indent`).
 * @param {Object|null|undefined} line - Note line descriptor
 * @param {boolean} [hasNoBullets=false] - Whether section/block hides outer bullets
 * @returns {{ isSubheadingInput: boolean, isSubDash: boolean, isContinuationIndent: boolean, cleanPrefix: string, padLeft: string }}
 */
export function getNoteLinePresentation(line, hasNoBullets = false) {
  if (!line || typeof line !== "object") {
    return {
      isSubheadingInput: false,
      isSubDash: false,
      isContinuationIndent: false,
      cleanPrefix: "",
      padLeft: hasNoBullets ? "4px" : "18px"
    };
  }
  const rawPrefix = typeof line.prefix === "string" ? line.prefix : "";
  const isSubheadingInput = Boolean(line.isSubheading || line.subheading);
  const isSubDash =
    !isSubheadingInput &&
    !line.noMarker &&
    (Boolean(line.isSubItem || line.indent) || /^[–—−\-]/.test(rawPrefix.trim()));
  const isContinuationIndent = !isSubheadingInput && !isSubDash && Boolean(line.indent || line.noMarker);
  const cleanPrefix = rawPrefix.replace(/^[•\-\*–—−]\s*/, "");
  const padLeft = isSubheadingInput
    ? "0"
    : isSubDash || isContinuationIndent
      ? "34px"
      : hasNoBullets || line.noBullet
        ? "4px"
        : "18px";
  return { isSubheadingInput, isSubDash, isContinuationIndent, cleanPrefix, padLeft };
}

/**
 * Normalizes a tableBlock cell into a flat array of renderable line descriptors
 * so single-entry cells and multi-bullet cells share one uniform rendering path.
 * @param {string|object|Array|null|undefined} cell
 * @returns {Array<object|string>}
 */
export function normalizeTableCellLines(cell) {
  if (cell === null || cell === undefined || cell === "-") {
    return [];
  }
  if (Array.isArray(cell)) {
    return cell.filter((entry) => entry !== null && entry !== undefined);
  }
  if (typeof cell === "object" && Array.isArray(cell.lines)) {
    return cell.lines.filter((entry) => entry !== null && entry !== undefined);
  }
  return [cell];
}

