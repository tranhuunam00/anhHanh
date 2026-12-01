/**
 * IELTS Speaking Module Utilities
 * Provides data normalization, time formatting, and progress tracking for the
 * interactive IELTS Computer-Delivered Speaking simulator across Cambridge 16–21.
 */

/**
 * Parses a Cue Card string or object into { topic, prompts }.
 * Handles Cam 16 string cueCard, Cam 17 { topic, bulletPoints, followUp },
 * Cam 18-20 part.prompt string, and Cam 21 { topic, prompts }.
 *
 * @param {object} part
 * @returns {{ topic: string, prompts: string[] }}
 */
export const parseSpeakingCueCard = (part) => {
  if (!part || typeof part !== "object") {
    return { topic: "", prompts: [] };
  }

  const rawCue = part.cueCard ?? part.prompt;
  if (!rawCue) {
    return { topic: part.topic || "", prompts: [] };
  }

  if (typeof rawCue === "string") {
    const lines = rawCue
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    const youShouldSayIdx = lines.findIndex((l) => /^you should say\s*:?$/i.test(l));
    let topic = "";
    const prompts = [];

    if (youShouldSayIdx >= 0) {
      topic = lines.slice(0, youShouldSayIdx).join(" ").trim();
      for (let i = youShouldSayIdx + 1; i < lines.length; i++) {
        prompts.push(lines[i].replace(/^[-•–]\s*/, "").trim());
      }
    } else {
      topic = lines[0] || part.topic || "";
      for (let i = 1; i < lines.length; i++) {
        prompts.push(lines[i].replace(/^[-•–]\s*/, "").trim());
      }
    }

    return {
      topic: topic || part.topic || "",
      prompts: prompts.filter(Boolean)
    };
  }

  if (typeof rawCue === "object") {
    const prompts = Array.isArray(rawCue.prompts)
      ? rawCue.prompts
      : [
          ...(Array.isArray(rawCue.bulletPoints) ? rawCue.bulletPoints : []),
          ...(Array.isArray(rawCue.bullets) ? rawCue.bullets : []),
          ...(rawCue.followUp ? [rawCue.followUp] : [])
        ];
    return {
      topic: rawCue.topic || part.topic || "",
      prompts: prompts.filter(Boolean)
    };
  }

  return { topic: part.topic || "", prompts: [] };
};

/**
 * Normalizes a single Speaking question entry (string or object).
 * @param {string|object} q
 * @param {number} id
 * @param {string} theme
 * @returns {{ id: number, originalId: number|string, text: string, theme?: string }}
 */
const normalizeSpeakingQuestion = (q, id, theme = "") => {
  if (typeof q === "string") {
    return {
      id,
      originalId: id,
      text: q.trim(),
      ...(theme ? { theme } : {})
    };
  }
  const obj = q && typeof q === "object" ? q : {};
  return {
    id,
    originalId: obj.id ?? obj.number ?? id,
    text: obj.text || obj.question || "",
    ...(theme ? { theme } : {})
  };
};

/**
 * Returns a normalized flat array of questions for any IELTS Speaking part.
 * - Part 1: list of interview questions (string[] or object[]).
 * - Part 2: returns a single Cue Card item.
 * - Part 3: flattens sections / subTopics / topics, or returns questions list.
 */
export const getPartQuestions = (part) => {
  if (!part) return [];
  if (part.partNumber === 2) {
    if (part.cueCard || part.prompt) {
      const { topic, prompts } = parseSpeakingCueCard(part);
      return [
        {
          id: 1,
          topic,
          prompts,
          isCueCard: true,
          prepTimeSeconds: part.prepTimeSeconds || 60,
          speakingTimeSeconds: part.speakingTimeSeconds || 120
        }
      ];
    }
    return [];
  }

  if (part.partNumber === 3) {
    const groupList =
      (Array.isArray(part.sections) && part.sections.length > 0 && part.sections) ||
      (Array.isArray(part.subTopics) && part.subTopics.length > 0 && part.subTopics) ||
      (Array.isArray(part.topics) && part.topics.length > 0 && part.topics) ||
      null;

    if (groupList) {
      const flattened = [];
      let counter = 1;
      groupList.forEach((sec) => {
        const theme = sec.theme || sec.name || sec.title || "";
        (sec.questions || []).forEach((q) => {
          flattened.push(normalizeSpeakingQuestion(q, counter++, theme));
        });
      });
      return flattened;
    }

    return (part.questions || []).map((q, idx) => normalizeSpeakingQuestion(q, idx + 1));
  }

  // Part 1
  return (part.questions || []).map((q, idx) => normalizeSpeakingQuestion(q, idx + 1));
};

/**
 * Returns default answering time limit in seconds according to official IELTS standards:
 * - Part 1: 45s per response
 * - Part 2: 120s (2 minutes speaking)
 * - Part 3: 60s per response
 */
export const getDefaultQuestionTimeLimit = (partNumber) => {
  if (partNumber === 1) return 45;
  if (partNumber === 2) return 120;
  if (partNumber === 3) return 60;
  return 45;
};

/**
 * Formats seconds into MM:SS display
 */
export const formatSpeakingTimer = (seconds) => {
  const s = Math.max(0, Math.floor(Number(seconds) || 0));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${mins < 10 ? "0" : ""}${mins}:${secs < 10 ? "0" : ""}${secs}`;
};

/**
 * Computes overall completion statistics across all Speaking parts
 */
export const computeSpeakingProgress = (parts = [], answeredMap = {}) => {
  let total = 0;
  let answered = 0;

  (parts || []).forEach((p) => {
    const pNumber = p.partNumber;
    const questions = getPartQuestions(p);
    total += questions.length;
    questions.forEach((q) => {
      const key = `p${pNumber}_q${q.id}`;
      if (answeredMap[key]) {
        answered++;
      }
    });
  });

  const percentage = total > 0 ? Math.round((answered / total) * 100) : 0;
  return { total, answered, percentage };
};
