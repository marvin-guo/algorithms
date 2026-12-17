
function numDecodings(s) {
  if (s.length === 0 || s[0] === '0') {
    return 0
  }
  const n = s.length
  const dp = Array(n).fill(0)

  dp[0] = 1
  dp[1] = 1

  let prevDigit = s[0]
  let prevPlus = false

  for (let i = 1; i < s.length; i++) {
    const cur = s[i]
    // 00 or 30, return 0
    if ((cur === '0' && prevDigit === '0') || (cur === '0' && parseInt(`${prevDigit}${cur}`) > 26)) {
      return 0
    } else if (cur === '0' && prevPlus) { // **1210, dp[i] = dp[i - 1]
      dp[i + 1] = dp[i - 1]
      prevPlus = false
    } else if (cur !== '0' && prevDigit !== '0' && parseInt(`${prevDigit}${cur}`) <= 26) { // *312
      dp[i + 1] = dp[i] + dp[i - 1]
      prevPlus = true
    } else { // **131 or **101
      dp[i + 1] = dp[i]
      prevPlus = false
    }
    prevDigit = cur
  }
  return dp[n]
}

function numDecodingsSpaceOptimal(s) {
  if (s.length === 0 || s[0] === '0') {
    return 0
  }
  const n = s.length

  let first = 1
  let second = 1

  let prevDigit = s[0]
  let prevPlus = false

  for (let i = 1; i < n; i++) {
    const cur = s[i]
    // 00 or 30, return 0
    if ((cur === '0' && prevDigit === '0') || (cur === '0' && parseInt(`${prevDigit}${cur}`) > 26)) {
      return 0
    } else if (cur === '0' && prevPlus) { // **1210, dp[i] = dp[i - 1]
      const temp = first
      first = second
      second = temp
      prevPlus = false
    } else if (cur !== '0' && prevDigit !== '0' && parseInt(`${prevDigit}${cur}`) <= 26) { // *312
      const temp = second
      second = first + second
      first = temp
      prevPlus = true
    } else { // **131 or **101
      first = second
      prevPlus = false
    }
    prevDigit = cur
  }
  return second
}

// Recursion, take one digit or take two digit from each index i
// T O(2^n), S O(n)
function numDecodingsRecur(s) {
  const dfs = (i) => {
    if (i === s.length) return 1
    if (s[i] === '0') return 0
    let res = dfs(i + 1)
    if (i < s.length - 1) {
      if (s[i] === '1' || (s[i] === '2' && s[i + 1] < '7')) {
        res += dfs(i + 2)
      }
    }
    return res
  }
  return dfs(0)
}

// Recursion optimize with dp memoization (Top-Down)
// T O(n), S O(n)
function numDecodingsRecurDp(s) {
  const dp = new Map()
  const n = s.length
  dp.set(n, 1)

  const dfs = (i) => {
    if (dp.has(i)) {
      return dp.get(i)
    }
    if (s[i] === '0') {
      return 0
    }
    let res = dfs(i + 1)
    if (i < n - 1) {
      if (s[i] === '1' || (s[i] === '2' && s[i + 1] < '7')) {
        res += dfs(i + 2)
      }
    }
    dp.set(i, res)
    return res
  }

  return dfs(0)
}

// Iterative, DP, bottom-up
// T O(n), S O(n)
function numDecodingsIterativeDp(s) {
  const n = s.length
  const dp = Array(n).fill(0)
  dp[n] = 1
  for (let i = n - 1; i >= 0; i--) {
    if (s[i] === '0') {
      dp[i] = 0
    } else {
      dp[i] = dp[i + 1]
      if (
        i < n - 1 &&
        (s[i] === '1' ||
          (s[i] === '2' && s[i + 1] < '7'))
      ) {
        dp[i] += dp[i + 2]
      }
    }
  }
  return dp[0]
}

// Iterative, DP, bottom-up with Space optimal
// T O(n), S O(1)
function numDecodingsIterativeDpSpaceOptimal(s) {
  const n = s.length
  let dp1 = 1
  let dp2 = 0
  let dp = 0
  for (let i = n - 1; i >= 0; i--) {
    if (s[i] === '0') {
      dp = 0
    } else {
      dp = dp1
      if (
        i < n - 1 &&
        (s[i] === '1' ||
          (s[i] === '2' && s[i + 1] < '7'))
      ) {
        dp += dp2
      }
    }
    dp2 = dp1
    dp1 = dp
    dp = 0
  }
  return dp1
}
