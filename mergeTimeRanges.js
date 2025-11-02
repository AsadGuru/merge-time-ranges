/* 
  * Merge discontinuous time ranges based on a threshold

  * @param {Array<[number, number]>} ranges]
  * @param {number} threshold
  * @returns {Array<[number, number]>}
*/

const mergeTimeRanges = (ranges, threshold) => {
  //validate input
  if(!Array.isArray(ranges) || ranges.length === 0) return [];

  const gapThreshold = Number.isFinite(threshold) ? Math.max(0, threshold) : 0;

  const sorted = [...ranges].sort((a,b) => a[0] - b[0]);

  const merged = [];
  let current = [...sorted[0]];

  for (let i = 1; i < sorted.length; i++) {
    const [nextStart, nextEnd] = sorted[i];
    const [curStart, curEnd] = current;

    if(nextStart <= curEnd || (nextStart - curEnd) <= gapThreshold) {
      current[1] = Math.max(curEnd, nextEnd)
    } else {
      merged.push(current);
      current = [nextStart, nextEnd];
    }
  }
  merged.push(current);
  return merged;
};

module.exports = {
  mergeTimeRanges
};