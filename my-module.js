/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
  // Handle edge cases
  if (!ranges || ranges.length === 0) {
    return [];
  }

  if (ranges.length === 1) {
    return [[ranges[0][0], ranges[0][1]]];
  }

  // Sort ranges by start time
  const sortedRanges = [...ranges].sort((a, b) => a[0] - b[0]);

  // Initialize merged array with the first range
  const merged = [[sortedRanges[0][0], sortedRanges[0][1]]];

  // Iterate through sorted ranges and merge when appropriate
  for (let i = 1; i < sortedRanges.length; i++) {
    const currentRange = sortedRanges[i];
    const lastMerged = merged[merged.length - 1];

    // Calculate the gap between the end of the last merged range and the start of current range
    const gap = currentRange[0] - lastMerged[1];

    // If gap is within threshold (or ranges overlap), merge them
    if (gap <= threshold) {
      // Extend the last merged range to include the current range
      lastMerged[1] = Math.max(lastMerged[1], currentRange[1]);
    } else {
      // Gap is too large, add current range as a new separate range
      merged.push([currentRange[0], currentRange[1]]);
    }
  }

  return merged;
}

module.exports = {
  mergeTimeRanges
}
