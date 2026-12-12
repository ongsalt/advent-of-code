const input = await Bun.file("./input.txt").text();
// const input = "vrvbvg";

// const seq = "roygbv"
const seqMap: Record<string, number> = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
};

function part1() {
  let current = 0;
  let distance = 0;

  for (const c of input) {
    const target = seqMap[c];
    let diff = target - current;
    if (diff <= 0) {
      diff += 6;
    }
    //   console.log({ diff, current, target });
    distance += diff;
    current = target;
  }
  console.log({ distance });
}

// rearrange to get max distance
// literally spam v -> spam b -> ... -> spam r
function part2() {
  const counts = new Map<string, number>();

  for (const c of input) {
    const prev = counts.getOrInsert(c, 0);
    counts.set(c, prev + 1);
  }

  let distance = 0;

//   "rvvvbg" -> "vvvbgr"
  let prev: string | null = null;
  for (const c of "rvbgyo") {
    const count = counts.get(c);
    if (count) {
      if (prev) {
        distance += 6 - seqMap[prev] + seqMap[c];
      }
      prev = c;

      distance += 6 * (count - 1);
    }
  }

  console.log({ distance })
}

part2()