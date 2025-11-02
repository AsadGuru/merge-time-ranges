# Merge Time Ranges Utility (NodeJS Module)

Merge Time Ranges that may overlap or be separated by small gaps. Gaps smaller than a given threshold (milliseconds) are treated as continuous.

## Usage

```js
const { mergeTimeRanges } = require('./mergeTimeRanges.js);

const ranges = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500]
];
const threshold = 200;

console.log(mergeTimeRanges(ranges, threshold));
```
### Initialize npm by using npm init -y

#### Run it by using :- node test.js