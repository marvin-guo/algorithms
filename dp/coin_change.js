import Queue from '../queue'

// n is length of array coins, t is the given amount
// brute force, recursion, T O(n^t), S O(t)
function coinChange(coins, amount) {
  const dfs = (total) => {
    if (total === 0) return 0

    let res = Infinity
    for (let coin of coins) {
      if (amount - coin >= 0) {
        res = Math.min(res, 1 + dfs(amount - coin))
      }
    }
    return res
  }

  const minCoins = dfs(amount)
  return minCoins === Infinity ? -1 : minCoins
}

// memoization, top-down, T O(n*t), S O(t)
function coinChangeMemo(coins, amount) {
  const memo = {}

  const dfs = (total) => {
    if (total === 0) return 0
    if (memo[total]) {
      return memo[total]
    }

    let res = Infinity
    for (let coin of coins) {
      if (amount - coin >= 0) {
        res = Math.min(res, 1 + dfs(amount - coin))
      }
    }
    memo[total] = res
    return res
  }

  const minCoins = dfs(amount)
  return minCoins === Infinity ? -1 : minCoins
}

// memoization, bottom-up, T O(n*t), S O(t)
function coinChangeDp(coins, amount) {
  const dp = new Array(amount + 1).fill(amount + 1)
  dp[0] = 0
  for (let i = 1; i <= amount; i++) {
    for (let coin of coins) {
      if (i >= coin) {
        dp[i] = Math.min(dp[i], 1 + dp[i - coin])
      }
    }
  }
  return dp[amount] > amount ? -1 : dp[amount]
}

// bfs, T O(n*t), S O(t)
function coinChangeBfs(coins, amount) {
  if (amount === 0) return 0

  const seen = new Array(amount + 1).fill(false)
  const q = new Queue()
  q.push(0)
  let res = 0

  while (!q.isEmpty()) {
    res++
    const size = q.size()
    for (let i = 0; i < size; i++) {
      const cur = q.pop()
      for (const coin of coins) {
        const nxt = cur + coin
        if (nxt === amount) return res
        if (nxt > amount || seen[nxt]) continue
        seen[nxt] = true
        q.push(nxt)
      }
    }
  }

  return -1
}
