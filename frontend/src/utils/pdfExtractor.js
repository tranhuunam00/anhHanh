import { loadPdfjs } from "./pdfjsLoader";

/**
 * Get total number of pages in a PDF file
 * @param {File} file
 * @returns {Promise<number>}
 */
export const getPdfPageCount = async (file) => {
  try {
    const [pdfjsLib, arrayBuffer] = await Promise.all([loadPdfjs(), file.arrayBuffer()]);
    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;
    return pdf.numPages;
  } catch (err) {
    console.warn("Could not read PDF page count on client:", err);
    return null;
  }
};
